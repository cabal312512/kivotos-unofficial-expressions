const path = require("path");
const fs = require("fs");
const { pathToFileURL } = require("url");

let pass = 0;
let fail = 0;
function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) pass++;
  else {
    fail++;
    console.error(`FAIL ${name}\n  actual   = ${a}\n  expected = ${e}`);
  }
}

function makeCaches(matchResponse) {
  return {
    default: {
      async match() {
        return matchResponse || null;
      },
      async put() {
        return undefined;
      },
    },
  };
}

const API_HOST = "https://ba-api.somethingnicehere.com";
const SITE_ORIGIN = "https://kivotos-unofficial-expressions.pages.dev";

function makeRequest(method, query, headers = {}) {
  return new Request(`${API_HOST}/api/download${query || ""}`, {
    method,
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.9" }, headers),
  });
}

const VALID = "?path=CFID_6/CharID_104/0.webp&name=test.webp";

async function main() {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "download.js")).href);
  const handleDownloadProxy = mod.handleDownloadProxy;

  globalThis.fetch = async () => new Response(new Uint8Array([0x52, 0x49, 0x46, 0x46]), {
    status: 200,
    headers: { "Content-Type": "image/webp" },
  });
  globalThis.caches = makeCaches(null);

  // Normal WebView navigation / site-referer GETs
  let res = await handleDownloadProxy(makeRequest("GET", VALID, { Referer: `${SITE_ORIGIN}/`, "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "navigate" }));
  check("GET navigate from pages.dev", res.status, 200);
  check("GET type", res.headers.get("content-type"), "image/webp");
  check("GET disposition", (res.headers.get("content-disposition") || "").includes("test.webp"), true);
  check("GET nosniff", res.headers.get("x-content-type-options"), "nosniff");

  res = await handleDownloadProxy(makeRequest("GET", VALID, { "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "navigate" }));
  check("GET navigate with stripped referer (rel=noreferrer)", res.status, 200);

  res = await handleDownloadProxy(makeRequest("GET", VALID, { Origin: SITE_ORIGIN }));
  check("site-origin GET status", res.status, 200);

  // Disallowed callers
  globalThis.caches = makeCaches(null);
  res = await handleDownloadProxy(makeRequest("GET", VALID, { "Sec-Fetch-Site": "cross-site", "Sec-Fetch-Mode": "no-cors" }));
  check("cross-site non-navigate empty-ref GET 403", res.status, 403);

  res = await handleDownloadProxy(makeRequest("GET", VALID, { Origin: "https://evil.example.com" }));
  check("foreign-origin GET 403", res.status, 403);

  res = await handleDownloadProxy(makeRequest("GET", VALID, { Referer: "https://evil.example.com/" }));
  check("foreign-referer GET 403", res.status, 403);

  // Methods
  res = await handleDownloadProxy(makeRequest("POST", VALID));
  check("POST status", res.status, 405);
  res = await handleDownloadProxy(makeRequest("OPTIONS", VALID));
  check("OPTIONS status", res.status, 405);

  // Input & whitelist validation (0 upstream fetches on invalid/nonexistent paths)
  let badFetchCalls = 0;
  globalThis.fetch = async () => {
    badFetchCalls++;
    return new Response("unexpected", { status: 200 });
  };
  globalThis.caches = makeCaches(null);
  res = await handleDownloadProxy(makeRequest("GET", "?path=../../etc/passwd"));
  check("traversal status", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_999/fake/0.webp"));
  check("nonexistent CFID rejected", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_5/CharID_104/0.webp"));
  check("excluded CFID_5 rejected", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_6/CharID_104/99999.webp"));
  check("out-of-bounds sprite idx rejected", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_6/CharID_104/00.webp"));
  check("leading-zero idx rejected", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", VALID + "&extra=1"));
  check("extra query param rejected", res.status, 400);
  res = await handleDownloadProxy(makeRequest("GET", VALID + "&path=CFID_6/CharID_104/1.webp"));
  check("duplicate path param rejected", res.status, 400);
  check("0 upstream fetches for rejected paths", badFetchCalls, 0);
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_6/CharID_104/0.webp&name=" + "A".repeat(201)));
  check("long name status", res.status, 400);

  // Rate limit
  globalThis.caches = makeCaches(new Response("600"));
  res = await handleDownloadProxy(makeRequest("GET", VALID));
  check("rate limit status", res.status, 429);

  // Upstream fallback: first 404 (body cancelled), second 200 text/html (rejected & cancelled), third 200 image/webp
  globalThis.caches = makeCaches(null);
  let calls = 0;
  let canceled = 0;
  globalThis.fetch = async () => {
    calls++;
    const stream = new ReadableStream({
      start(controller) { controller.enqueue(new Uint8Array([0x52, 0x49, 0x46, 0x46])); controller.close(); },
      cancel() { canceled++; },
    });
    if (calls === 1) return new Response(stream, { status: 404, headers: { "Content-Type": "text/plain" } });
    if (calls === 2) return new Response(stream, { status: 200, headers: { "Content-Type": "text/html" } });
    return new Response(stream, { status: 200, headers: { "Content-Type": "image/webp", "Content-Length": "4" } });
  };
  res = await handleDownloadProxy(makeRequest("GET", "?path=CFID_6/CharID_104/0.webp&name=%E6%97%A5%E5%A5%88.webp"));
  check("upstream fallback status", res.status, 200);
  check("upstream fallback skips 404 & 200-HTML", calls, 3);
  check("failed upstream bodies canceled", canceled, 2);
  check("preserves Content-Length", res.headers.get("content-length"), "4");
  check("pure CJK filename falls back cleanly to ASCII default", (res.headers.get("content-disposition") || "").includes('filename="0.webp"'), true);

  // Static wiring: no r2.dev in proxy upstream list, timeout & rate limit configured
  const src = fs.readFileSync(path.join(__dirname, "..", "worker", "src", "download.js"), "utf8");
  check("no r2.dev upstream", src.includes("pub-dd7c68047288490aaed41bf7e8b16858.r2.dev"), false);
  check("has upstream timeout", src.includes("UPSTREAM_TIMEOUT_MS = 8000"), true);
  check("has rate limit", src.includes("MAX_REQUESTS_PER_IP_WINDOW = 600"), true);

  delete globalThis.fetch;
  delete globalThis.caches;
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error("TEST CRASH:", e);
  process.exit(1);
});
