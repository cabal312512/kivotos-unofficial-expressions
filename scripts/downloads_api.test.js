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

function makeDb() {
  const holder = { total: 123 };
  return {
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...args) {
          stmt.args = args;
          return stmt;
        },
        async run() {
          return {};
        },
        async first() {
          if (/INSERT/i.test(sql)) {
            holder.total += Number(stmt.args[1]) || 0;
            return { total: holder.total };
          }
          if (/SELECT/i.test(sql)) return { total: holder.total };
          return null;
        },
      };
      return stmt;
    },
  };
}

function makeCaches(count) {
  return {
    default: {
      async match() {
        return count == null ? null : new Response(String(count));
      },
      async put() {
        return undefined;
      },
    },
  };
}

function makeRequest(method, body, headers = {}) {
  return new Request("https://kivotos-unofficial-expressions.pages.dev/api/downloads", {
    method,
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.9", "Content-Type": "application/json" }, headers),
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
}

const ORIGIN = "https://kivotos-unofficial-expressions.pages.dev";

async function main() {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "functions", "api", "downloads.js")).href);
  const onRequest = mod.onRequest;

  // GET
  globalThis.caches = makeCaches(null);
  let res = await onRequest({ request: makeRequest("GET"), env: { STATS_DB: makeDb() } });
  let data = await res.json();
  check("GET status", res.status, 200);
  check("GET payload", { ok: data.ok, total: data.total, persisted: data.persisted, source: data.source }, { ok: true, total: 123, persisted: true, source: "d1" });

  // OPTIONS
  res = await onRequest({ request: makeRequest("OPTIONS"), env: {} });
  check("OPTIONS status", res.status, 204);

  // POST valid same-origin
  globalThis.caches = makeCaches(null);
  res = await onRequest({
    request: makeRequest("POST", { delta: 5 }, { Origin: ORIGIN }),
    env: { STATS_DB: makeDb() },
  });
  data = await res.json();
  check("POST same-origin status", res.status, 200);
  check("POST same-origin total", data.total, 128);

  // POST preview deployment origin
  globalThis.caches = makeCaches(null);
  res = await onRequest({
    request: makeRequest("POST", { delta: 2 }, { Origin: "https://493c7538.kivotos-unofficial-expressions.pages.dev" }),
    env: { STATS_DB: makeDb() },
  });
  check("POST preview origin status", res.status, 200);

  // POST without Origin (in-app webview / non-browser)
  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("POST", { delta: 1 }), env: { STATS_DB: makeDb() } });
  check("POST no-origin status", res.status, 200);

  // POST foreign origin rejected
  globalThis.caches = makeCaches(null);
  res = await onRequest({
    request: makeRequest("POST", { delta: 1 }, { Origin: "https://evil.example.com" }),
    env: { STATS_DB: makeDb() },
  });
  check("POST foreign origin status", res.status, 403);

  // POST cross-site browser request rejected
  globalThis.caches = makeCaches(null);
  res = await onRequest({
    request: makeRequest("POST", { delta: 1 }, { "Sec-Fetch-Site": "cross-site" }),
    env: { STATS_DB: makeDb() },
  });
  check("POST cross-site status", res.status, 403);

  // POST invalid / empty body
  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("POST", undefined), env: { STATS_DB: makeDb() } });
  check("POST empty body status", res.status, 400);

  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("POST", { delta: "abc" }), env: { STATS_DB: makeDb() } });
  check("POST bad delta status", res.status, 400);

  // POST delta clamp
  globalThis.caches = makeCaches(null);
  res = await onRequest({ request: makeRequest("POST", { delta: 999999 }), env: { STATS_DB: makeDb() } });
  data = await res.json();
  check("POST delta clamp", data.total, 123 + 2000);

  // POST rate limited
  globalThis.caches = makeCaches(60);
  res = await onRequest({ request: makeRequest("POST", { delta: 1 }), env: { STATS_DB: makeDb() } });
  data = await res.json();
  check("POST rate-limit status", res.status, 200);
  check("POST rate-limit payload", { persisted: data.persisted, throttled: data.throttled, total: data.total }, { persisted: false, throttled: true, total: 0 });

  // unconfigured DB fallback
  res = await onRequest({ request: makeRequest("GET"), env: {} });
  data = await res.json();
  check("GET unconfigured", { status: res.status, ok: data.ok, persisted: data.persisted, source: data.source }, { status: 200, ok: true, persisted: false, source: "unconfigured" });

  // static wiring: frontend still sends delta + JSON
  const fs = require("fs");
  const app = fs.readFileSync(path.join(__dirname, "..", "public", "js", "app.js"), "utf8");
  check("frontend sends delta", app.includes('JSON.stringify({ delta: count })'), true);
  check("frontend sends JSON content-type", app.includes('headers: { "Content-Type": "application/json" }'), true);

  delete globalThis.caches;
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error("TEST CRASH:", e);
  process.exit(1);
});
