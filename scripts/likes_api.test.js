const fs = require("fs");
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

function makeCaches(matchFn) {
  return {
    default: {
      async match(req) {
        return typeof matchFn === "function" ? matchFn(req) : matchFn || null;
      },
      async put() {
        return undefined;
      },
    },
  };
}

function makeLikesDb() {
  const store = new Map();
  const sqls = [];
  const db = {
    sqls,
    prepare(sql) {
      sqls.push(sql);
      return {
        args: [],
        bind(...args) { this.args = args; return this; },
        async run() { return {}; },
        async first() {
          const k = this.args[0];
          if (/INSERT/i.test(sql)) {
            const nxt = (store.get(k) || 0) + 1;
            store.set(k, nxt);
            return { likes: nxt };
          }
          if (/SELECT/i.test(sql)) {
            return store.has(k) ? { likes: store.get(k) } : null;
          }
          return null;
        },
      };
    },
  };
  return db;
}

const ORIGIN = "https://kivotos-unofficial-expressions.pages.dev";

function getReq(query, headers = {}) {
  return new Request(`${ORIGIN}/api/likes${query}`, {
    method: "GET",
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.10" }, headers),
  });
}

function postReq(body, headers = {}, query = "") {
  return new Request(`${ORIGIN}/api/likes${query}`, {
    method: "POST",
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.10", Origin: ORIGIN, "Content-Type": "application/json" }, headers),
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "data", "catalog.json"), "utf8"));
  const whitelistMod = await import(pathToFileURL(path.join(__dirname, "..", "shared", "valid_sprites.js")).href);
  const likesMod = await import(pathToFileURL(path.join(__dirname, "..", "functions", "api", "likes.js")).href);
  const geoMod = await import(pathToFileURL(path.join(__dirname, "..", "functions", "api", "geo.js")).href);

  // 1. Whitelist parity against catalog.json
  check("whitelist set count", whitelistMod.VALID_SPRITE_SET_COUNT, catalog.meta.totalSets);
  check("whitelist sprite total", whitelistMod.VALID_SPRITE_TOTAL, catalog.meta.totalSprites);
  check("colliding folder CFID_2 upper bound valid", whitelistMod.isValidSpritePath("CFID_2/CharID_93-246/52.webp"), true);
  check("colliding folder CFID_2 out of bounds", whitelistMod.isValidSpritePath("CFID_2/CharID_93-246/53.webp"), false);
  check("colliding folder CFID_6 valid", whitelistMod.isValidSpritePath("CFID_6/CharID_93-246/0.webp"), true);
  check("new Kei group 350 last valid", whitelistMod.isValidSpritePath("CFID_6/CharID_93-350/320.webp"), true);
  check("new Kei group 350 out of bounds", whitelistMod.isValidSpritePath("CFID_6/CharID_93-350/321.webp"), false);
  check("CFID_5 excluded", whitelistMod.isValidSpritePath("CFID_5/CharID_104/0.webp"), false);
  check("leading zero rejected", whitelistMod.isValidSpritePath("CFID_6/CharID_104/00.webp"), false);

  // 2. likes.js whitelist + query guards (0 D1 hits on invalid paths)
  globalThis.caches = makeCaches(null);
  const db = makeLikesDb();
  let res = await likesMod.onRequest({ request: getReq("?path=CFID_999/fake/0.webp"), env: { STATS_DB: db } });
  check("GET fake path 400", res.status, 400);
  res = await likesMod.onRequest({ request: postReq({ path: "CFID_999/fake/0.webp" }), env: { STATS_DB: db } });
  check("POST fake path 400", res.status, 400);
  res = await likesMod.onRequest({ request: getReq("?path=CFID_6/CharID_104/0.webp&rand=123"), env: { STATS_DB: db } });
  check("GET extra query 400", res.status, 400);
  res = await likesMod.onRequest({ request: getReq("?path=CFID_6/CharID_104/0.webp&path=CFID_6/CharID_104/1.webp"), env: { STATS_DB: db } });
  check("GET duplicate path 400", res.status, 400);
  res = await likesMod.onRequest({ request: postReq({ path: "CFID_6/CharID_104/0.webp" }, {}, "?x=1"), env: { STATS_DB: db } });
  check("POST query 400", res.status, 400);
  check("0 D1 queries for rejected calls", db.sqls.length, 0);

  // 3. Valid likes GET/POST + lazy table + cross-site guard + rate limit
  res = await likesMod.onRequest({ request: postReq({ path: "CFID_6/CharID_104/0.webp" }), env: { STATS_DB: db } });
  let data = await res.json();
  check("POST valid like status", res.status, 200);
  check("POST valid like count", data.likes, 1);
  check("lazy DDL skips CREATE TABLE on normal POST", db.sqls.some((s) => /CREATE TABLE/i.test(s)), false);

  res = await likesMod.onRequest({ request: getReq("?path=CFID_6/CharID_104/0.webp"), env: { STATS_DB: db } });
  data = await res.json();
  check("GET valid like count", { status: res.status, likes: data.likes }, { status: 200, likes: 1 });

  res = await likesMod.onRequest({
    request: postReq({ path: "CFID_6/CharID_104/0.webp" }, { "Sec-Fetch-Site": "cross-site" }),
    env: { STATS_DB: db },
  });
  check("POST cross-site 403", res.status, 403);

  globalThis.caches = makeCaches(new Response("1"));
  res = await likesMod.onRequest({ request: postReq({ path: "CFID_6/CharID_104/0.webp" }), env: { STATS_DB: db } });
  data = await res.json();
  check("POST throttled keeps existing likes", { status: res.status, throttled: data.throttled, likes: data.likes }, { status: 200, throttled: true, likes: 1 });

  // 4. Cold no-such-table bootstrap
  let missing = true;
  const coldSqls = [];
  const coldDb = {
    prepare(sql) {
      coldSqls.push(sql);
      return {
        args: [],
        bind(...args) { this.args = args; return this; },
        async run() { missing = false; return {}; },
        async first() {
          if (missing && /SELECT/i.test(sql)) throw new Error("D1_ERROR: no such table: sprite_likes");
          return null;
        },
      };
    },
  };
  const coldLikes = await import(pathToFileURL(path.join(__dirname, "..", "functions", "api", "likes.js")).href + "?cold=1");
  res = await coldLikes.onRequest({ request: getReq("?path=CFID_6/CharID_104/0.webp"), env: { STATS_DB: coldDb } });
  check("cold table bootstrap 200", res.status, 200);
  check("cold table issued CREATE TABLE", coldSqls.some((s) => /CREATE TABLE/i.test(s)), true);

  // 5. geo.js method & query guards
  res = await geoMod.onRequest({ request: new Request(`${ORIGIN}/api/geo`, { method: "GET" }) });
  check("geo GET 200", res.status, 200);
  res = await geoMod.onRequest({ request: new Request(`${ORIGIN}/api/geo`, { method: "HEAD" }) });
  check("geo HEAD 200", res.status, 200);
  res = await geoMod.onRequest({ request: new Request(`${ORIGIN}/api/geo?country=JP`, { method: "GET" }) });
  check("geo ?country=JP 200", res.status, 200);
  res = await geoMod.onRequest({ request: new Request(`${ORIGIN}/api/geo?junk=1`, { method: "GET" }) });
  check("geo extra query 400", res.status, 400);
  res = await geoMod.onRequest({ request: new Request(`${ORIGIN}/api/geo`, { method: "POST" }) });
  check("geo POST 405", res.status, 405);

  delete globalThis.caches;
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error("TEST CRASH:", e);
  process.exit(1);
});
