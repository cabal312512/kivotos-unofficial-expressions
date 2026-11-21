const path = require("path");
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

function makeRequest(method, query, headers = {}) {
  return new Request("https://kivotos-unofficial-expressions.pages.dev/api/download" + (query || ""), {
    method,
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.9" }, headers),
  });
}

const VALID = "?path=CFID_6/CharID_104/0.webp&name=test.webp";

async function main() {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "functions", "api", "download.js")).href);
  const onRequest = mod.onRequest;

  globalThis.fetch = async () => new Response(new Uint8Array([0x52, 0x49, 0x46, 0x46]), {
    status: 200,
    headers: { "Content-Type": "image/webp" },
  });
  globalThis.caches = makeCaches(null);

  // Normal browser/in-app GET
  let res = await onRequest({ request: makeRequest("GET", VALID) });
  check("GET status", res.status, 200);
  check("GET type", res.headers.get("content-type"), "image/webp");
  check("GET disposition", (res.headers.get("content-disposition") || "").includes("test.webp"), true);
  check("GET nosniff", res.headers.get("x-content-type-options"), "nosniff");

  res = await onRequest({ request: makeRequest("GET", VALID, { "Sec-Fetch-Site": "same-origin" }) });
  check("same-origin GET status", res.status, 200);

  res = await onRequest({ request: makeRequest("GET", VALID, { Origin: "https://kivotos-unofficial-expressions.pages.dev" }) });
  check("site-origin GET status", res.status, 200);

  // Cross-site browser requests
  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("GET", VALID, { "Sec-Fetch-Site": "cross-site" }) });
  check("cross-site GET status", res.status, 403);

  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("GET", VALID, { Origin: "https://evil.example.com" }) });
  check("foreign-origin GET status", res.status, 403);

  // Methods
  res = await onRequest({ request: makeRequest("POST", VALID) });
  check("POST status", res.status, 405);
  res = await onRequest({ request: makeRequest("OPTIONS", VALID) });
  check("OPTIONS status", res.status, 405);

  // Input & whitelist validation (0 upstream fetches on invalid/nonexistent paths)
  let badFetchCalls = 0;
  globalThis.fetch = async () => {
    badFetchCalls++;
    return new Response("unexpected", { status: 200 });
  };
  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("GET", "?path=../../etc/passwd") });
  check("traversal status", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", "?path=CFID_999/fake/0.webp") });
  check("nonexistent CFID rejected", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", "?path=CFID_5/CharID_104/0.webp") });
  check("excluded CFID_5 rejected", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", "?path=CFID_6/CharID_104/99999.webp") });
  check("out-of-bounds sprite idx rejected", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", "?path=CFID_6/CharID_104/00.webp") });
  check("leading-zero idx rejected", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", VALID + "&extra=1") });
  check("extra query param rejected", res.status, 400);
  res = await onRequest({ request: makeRequest("GET", VALID + "&path=CFID_6/CharID_104/1.webp") });
  check("duplicate path param rejected", res.status, 400);
  check("0 upstream fetches for rejected paths", badFetchCalls, 0);
  res = await onRequest({ request: makeRequest("GET", "?path=CFID_6/CharID_104/0.webp&name=" + "A".repeat(201)) });
  check("long name status", res.status, 400);

  // Rate limit
  globalThis.caches = makeCaches(new Response("600"));
  res = await onRequest({ request: makeRequest("GET", VALID) });
  check("rate limit status", res.status, 429);

  // Upstream fallback: first 404, second 200
  globalThis.caches = makeCaches(null);
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response(new Uint8Array([0x52, 0x49, 0x46, 0x46]), {
      status: calls === 1 ? 404 : 200,
      headers: { "Content-Type": "image/webp" },
    });
  };
  res = await onRequest({ request: makeRequest("GET", VALID) });
  check("upstream fallback status", res.status, 200);
  check("upstream fallback calls", calls, 2);

  // Static wiring: no r2.dev in proxy upstream list, timeout configured
  const fs = require("fs");
  const src = fs.readFileSync(path.join(__dirname, "..", "functions", "api", "download.js"), "utf8");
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
