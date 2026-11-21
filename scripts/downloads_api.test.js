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
      async delete() {
        return true;
      },
    },
  };
}

const API_HOST = "https://ba-api.somethingnicehere.com";
const SITE_ORIGIN = "https://kivotos-unofficial-expressions.pages.dev";

function makeRequest(method, body, headers = {}) {
  return new Request(`${API_HOST}/api/downloads`, {
    method,
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.9", "Content-Type": "text/plain;charset=UTF-8" }, headers),
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
}

async function main() {
  const mod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "downloads.js")).href);
  const handleDownloads = mod.handleDownloads;

  // GET with allowed Origin
  globalThis.caches = makeCaches(null);
  let res = await handleDownloads(makeRequest("GET", undefined, { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  let data = await res.json();
  check("GET status", res.status, 200);
  check("GET CORS allow-origin exact", res.headers.get("access-control-allow-origin"), SITE_ORIGIN);
  check("GET payload", { ok: data.ok, total: data.total, persisted: data.persisted, source: data.source }, { ok: true, total: 123, persisted: true, source: "d1" });

  // GET with foreign Origin -> 403
  res = await handleDownloads(makeRequest("GET", undefined, { Origin: "https://evil.example.com" }), { STATS_DB: makeDb() });
  check("GET foreign origin rejected", res.status, 403);

  // OPTIONS with allowed & disallowed origin
  res = await handleDownloads(makeRequest("OPTIONS", undefined, { Origin: SITE_ORIGIN }), {});
  check("OPTIONS status", res.status, 204);
  check("OPTIONS max-age 86400", res.headers.get("access-control-max-age"), "86400");
  check("OPTIONS allow-origin", res.headers.get("access-control-allow-origin"), SITE_ORIGIN);
  res = await handleDownloads(makeRequest("OPTIONS", undefined, { Origin: "https://evil.example.com" }), {});
  check("OPTIONS foreign origin 403", res.status, 403);

  // POST valid cross-origin from site (with Sec-Fetch-Site: cross-site just like real browsers!)
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(
    makeRequest("POST", { delta: 5 }, { Origin: SITE_ORIGIN, "Sec-Fetch-Site": "cross-site" }),
    { STATS_DB: makeDb() }
  );
  data = await res.json();
  check("POST allowed cross-domain origin status", res.status, 200);
  check("POST allowed origin total", data.total, 128);

  // POST preview deployment origin
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(
    makeRequest("POST", { delta: 2 }, { Origin: "https://493c7538.kivotos-unofficial-expressions.pages.dev" }),
    { STATS_DB: makeDb() }
  );
  check("POST preview origin status", res.status, 200);

  // POST without Origin rejected (blocked on standalone cross-origin Worker)
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(makeRequest("POST", { delta: 1 }), { STATS_DB: makeDb() });
  check("POST missing origin status", res.status, 403);

  // POST foreign origin rejected
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(makeRequest("POST", { delta: 1 }, { Origin: "https://evil.example.com" }), { STATS_DB: makeDb() });
  check("POST foreign origin status", res.status, 403);

  // POST invalid / empty body
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(makeRequest("POST", undefined, { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  check("POST empty body status", res.status, 400);

  globalThis.caches = makeCaches(null);
  res = await handleDownloads(makeRequest("POST", { delta: "abc" }, { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  check("POST bad delta status", res.status, 400);

  // POST delta clamp
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(makeRequest("POST", { delta: 999999 }, { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  data = await res.json();
  check("POST delta clamp", data.total, 123 + 2000);

  // POST rate limited
  globalThis.caches = makeCaches(60);
  res = await handleDownloads(makeRequest("POST", { delta: 1 }, { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  data = await res.json();
  check("POST rate-limit status", res.status, 200);
  check("POST rate-limit payload", { persisted: data.persisted, throttled: data.throttled, total: data.total }, { persisted: false, throttled: true, total: 0 });

  // GET & POST query rejection
  globalThis.caches = makeCaches(null);
  res = await handleDownloads(new Request(`${API_HOST}/api/downloads?x=123`, { method: "GET" }), { STATS_DB: makeDb() });
  check("GET extra query rejected", res.status, 400);

  res = await handleDownloads(
    new Request(`${API_HOST}/api/downloads?x=123`, {
      method: "POST",
      headers: { Origin: SITE_ORIGIN, "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ delta: 1 }),
    }),
    { STATS_DB: makeDb() }
  );
  check("POST extra query rejected", res.status, 400);

  // Lazy table creation avoids running CREATE TABLE on every request
  const executedSqls = [];
  const countingDb = {
    prepare(sql) {
      executedSqls.push(sql);
      return {
        args: [],
        bind(...args) { this.args = args; return this; },
        async run() { return {}; },
        async first() { return { total: 42 }; },
      };
    },
  };
  res = await handleDownloads(makeRequest("GET"), { STATS_DB: countingDb });
  check("lazy DDL skips CREATE TABLE on normal GET", executedSqls.length === 1 && !executedSqls.some((s) => /CREATE TABLE/i.test(s)), true);

  let missingOnce = true;
  const bootstrapSqls = [];
  const coldEmptyDb = {
    prepare(sql) {
      bootstrapSqls.push(sql);
      return {
        args: [],
        bind(...args) { this.args = args; return this; },
        async run() { missingOnce = false; return {}; },
        async first() {
          if (missingOnce && /SELECT/i.test(sql)) throw new Error("D1_ERROR: no such table: site_counters");
          return { total: 0 };
        },
      };
    },
  };
  const freshMod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "downloads.js")).href + "?cold=1");
  res = await freshMod.handleDownloads(makeRequest("GET"), { STATS_DB: coldEmptyDb });
  data = await res.json();
  check("cold no-such-table recovers cleanly", { status: res.status, total: data.total, created: bootstrapSqls.some((s) => /CREATE TABLE/i.test(s)) }, { status: 200, total: 0, created: true });

  // unconfigured DB fallback
  res = await handleDownloads(makeRequest("GET"), {});
  data = await res.json();
  check("GET unconfigured", { status: res.status, ok: data.ok, persisted: data.persisted, source: data.source }, { status: 200, ok: true, persisted: false, source: "unconfigured" });

  // http:// non-localhost Origin rejected; oversized body rejected
  res = await handleDownloads(makeRequest("POST", { delta: 1 }, { Origin: "http://kivotos-unofficial-expressions.pages.dev" }), { STATS_DB: makeDb() });
  check("POST http pages.dev Origin 403", res.status, 403);
  res = await handleDownloads(makeRequest("POST", JSON.stringify({ delta: 1, pad: "x".repeat(1200) }), { Origin: SITE_ORIGIN }), { STATS_DB: makeDb() });
  check("POST oversized body 400", res.status, 400);

  // static wiring: frontend sends delta + simple text/plain content-type via apiUrl()
  const app = fs.readFileSync(path.join(__dirname, "..", "public", "js", "app.js"), "utf8");
  check("frontend sends delta", app.includes("JSON.stringify({ delta: count })"), true);
  check("frontend uses text/plain zero-preflight POST", app.includes('headers: { "Content-Type": "text/plain;charset=UTF-8" }'), true);

  delete globalThis.caches;
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error("TEST CRASH:", e);
  process.exit(1);
});
