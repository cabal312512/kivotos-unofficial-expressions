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
      async delete() {
        return true;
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

const API_HOST = "https://ba-api.somethingnicehere.com";
const SITE_ORIGIN = "https://kivotos-unofficial-expressions.pages.dev";

function getReq(query, headers = {}) {
  return new Request(`${API_HOST}/api/likes${query}`, {
    method: "GET",
    headers: Object.assign({ "CF-Connecting-IP": "203.0.113.10", Origin: SITE_ORIGIN }, headers),
  });
}

function postReq(body, headers = {}, query = "") {
  const merged = Object.assign(
    { "CF-Connecting-IP": "203.0.113.10", Origin: SITE_ORIGIN, "Content-Type": "text/plain;charset=UTF-8" },
    headers
  );
  if (merged.Origin === null) delete merged.Origin;
  return new Request(`${API_HOST}/api/likes${query}`, {
    method: "POST",
    headers: merged,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "public", "data", "catalog.json"), "utf8"));
  const whitelistMod = await import(pathToFileURL(path.join(__dirname, "..", "shared", "valid_sprites.js")).href);
  const likesMod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "likes.js")).href);
  const geoMod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "geo.js")).href);
  const workerMod = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "index.js")).href);
  const worker = workerMod.default;

  // 1. Whitelist parity against catalog.json
  check("whitelist set count", whitelistMod.VALID_SPRITE_SET_COUNT, catalog.meta.totalSets);
  check("whitelist sprite total", whitelistMod.VALID_SPRITE_TOTAL, catalog.meta.totalSprites);
  check("colliding folder CFID_2 upper bound valid", whitelistMod.isValidSpritePath("CFID_2/CharID_93-246/52.webp"), true);
  check("colliding folder CFID_2 out of bounds", whitelistMod.isValidSpritePath("CFID_2/CharID_93-246/53.webp"), false);
  check("colliding folder CFID_6 valid", whitelistMod.isValidSpritePath("CFID_6/CharID_93-246/0.webp"), true);
  check("new Kei group 350 last valid", whitelistMod.isValidSpritePath("CFID_6/CharID_93-350/320.webp"), true);
  check("new Kei group 350 out of bounds", whitelistMod.isValidSpritePath("CFID_6/CharID_93-350/321.webp"), false);
  check("sparse removed index rejected", whitelistMod.isValidSpritePath("CFID_6/CharID_10/2.webp"), false);
  check("sparse surviving index accepted", whitelistMod.isValidSpritePath("CFID_6/CharID_10/0.webp"), true);
  check("CFID_5 excluded", whitelistMod.isValidSpritePath("CFID_5/CharID_104/0.webp"), false);
  check("leading zero rejected", whitelistMod.isValidSpritePath("CFID_6/CharID_104/00.webp"), false);

  // 2. likes.js whitelist + query guards (0 D1 hits on invalid paths)
  globalThis.caches = makeCaches(null);
  const db = makeLikesDb();
  let res = await likesMod.handleLikes(getReq("?path=CFID_999/fake/0.webp"), { STATS_DB: db });
  check("GET fake path 400", res.status, 400);
  res = await likesMod.handleLikes(postReq({ path: "CFID_999/fake/0.webp" }), { STATS_DB: db });
  check("POST fake path 400", res.status, 400);
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_104/0.webp&rand=123"), { STATS_DB: db });
  check("GET extra query 400", res.status, 400);
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_104/0.webp&path=CFID_6/CharID_104/1.webp"), { STATS_DB: db });
  check("GET duplicate path 400", res.status, 400);
  res = await likesMod.handleLikes(postReq({ path: "CFID_6/CharID_104/0.webp" }, {}, "?x=1"), { STATS_DB: db });
  check("POST query 400", res.status, 400);
  check("0 D1 queries for rejected calls", db.sqls.length, 0);

  // 3. Valid cross-domain likes GET/POST + CORS headers + Origin guard + rate limit
  res = await likesMod.handleLikes(
    postReq({ path: "CFID_6/CharID_104/0.webp" }, { "Sec-Fetch-Site": "cross-site" }),
    { STATS_DB: db }
  );
  let data = await res.json();
  check("POST valid like cross-domain status", res.status, 200);
  check("POST CORS allow-origin", res.headers.get("access-control-allow-origin"), SITE_ORIGIN);
  check("POST valid like count", data.likes, 1);
  check("lazy DDL skips CREATE TABLE on normal POST", db.sqls.some((s) => /CREATE TABLE/i.test(s)), false);

  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_104/0.webp"), { STATS_DB: db });
  data = await res.json();
  check("GET valid like count", { status: res.status, likes: data.likes }, { status: 200, likes: 1 });

  res = await likesMod.handleLikes(postReq({ path: "CFID_6/CharID_104/0.webp" }, { Origin: "https://evil.example.com" }), { STATS_DB: db });
  check("POST foreign Origin 403", res.status, 403);

  res = await likesMod.handleLikes(postReq({ path: "CFID_6/CharID_104/0.webp" }, { Origin: null }), { STATS_DB: db });
  check("POST missing Origin 403", res.status, 403);

  globalThis.caches = makeCaches(new Response("1"));
  res = await likesMod.handleLikes(postReq({ path: "CFID_6/CharID_104/0.webp" }), { STATS_DB: db });
  data = await res.json();
  check("POST throttled keeps existing likes", { status: res.status, throttled: data.throttled, likes: data.likes }, { status: 200, throttled: true, likes: 1 });

  // 4. Cold no-such-table bootstrap
  globalThis.caches = makeCaches(null);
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
  const coldLikes = await import(pathToFileURL(path.join(__dirname, "..", "worker", "src", "likes.js")).href + "?cold=1");
  res = await coldLikes.handleLikes(getReq("?path=CFID_6/CharID_104/0.webp"), { STATS_DB: coldDb });
  check("cold table bootstrap 200", res.status, 200);
  check("cold table issued CREATE TABLE", coldSqls.some((s) => /CREATE TABLE/i.test(s)), true);

  // 4b. newly added Dec 9 Miyo (250-352) & Himari (99-353) sprites accepted by valid_sprites.js
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_250-352/181.webp"), { STATS_DB: db });
  check("new Miyo-352 max sprite 200", res.status, 200);
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_250-352/182.webp"), { STATS_DB: db });
  check("new Miyo-352 out-of-range 400", res.status, 400);
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_99-353/710.webp"), { STATS_DB: db });
  check("new Himari-353 max sprite 200", res.status, 200);
  res = await likesMod.handleLikes(getReq("?path=CFID_6/CharID_99-353/711.webp"), { STATS_DB: db });
  check("new Himari-353 out-of-range 400", res.status, 400);

  // 5. geo.js method, headers, country matrix & query guards
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo`, { method: "GET" }));
  check("geo GET 200", res.status, 200);
  check("geo Cache-Control private max-age=300 (no s-maxage)", res.headers.get("cache-control"), "private, max-age=300");
  check("geo Vary includes Origin & Accept-Language", (res.headers.get("vary") || "").includes("Origin") && (res.headers.get("vary") || "").includes("Accept-Language"), true);
  check("geo undetected IP defaults to en", await res.json(), { country: null, lang: "en", source: "cloudflare-cf" });
  const cfGeoReq = (cc, al = "") => {
    const r = new Request(`${API_HOST}/api/geo`, { method: "GET", headers: al ? { "Accept-Language": al } : {} });
    Object.defineProperty(r, "cf", { value: { country: cc } });
    return r;
  };
  check("geo cf.country=JP -> jp", (await (await geoMod.handleGeo(cfGeoReq("JP"))).json()).lang, "jp");
  check("geo cf.country=CN -> zh_cn", (await (await geoMod.handleGeo(cfGeoReq("CN"))).json()).lang, "zh_cn");
  check("geo cf.country=TW -> zh_tw", (await (await geoMod.handleGeo(cfGeoReq("TW"))).json()).lang, "zh_tw");
  check("geo cf.country=ID -> id", (await (await geoMod.handleGeo(cfGeoReq("ID"))).json()).lang, "id");
  check("geo cf.country=SG zh -> zh_cn", (await (await geoMod.handleGeo(cfGeoReq("SG", "zh-CN,zh;q=0.9"))).json()).lang, "zh_cn");
  check("geo cf.country=SG en -> en", (await (await geoMod.handleGeo(cfGeoReq("SG", "en-US"))).json()).lang, "en");
  check("geo cf.country=XX -> en", (await (await geoMod.handleGeo(cfGeoReq("XX"))).json()).lang, "en");
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo`, { method: "HEAD" }));
  check("geo HEAD 200", res.status, 200);
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo?country=JP`, { method: "GET" }));
  check("geo ?country=JP 200", res.status, 200);
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo?junk=1`, { method: "GET" }));
  check("geo extra query 400", res.status, 400);
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo`, { method: "POST" }));
  check("geo POST 405", res.status, 405);

  // 6. Worker router + strict HTTPS origin & geo Origin guards
  res = await geoMod.handleGeo(new Request(`${API_HOST}/api/geo`, { method: "GET", headers: { Origin: "https://evil.example.com" } }));
  check("geo foreign Origin 403", res.status, 403);
  res = await likesMod.handleLikes(postReq({ path: "CFID_6/CharID_104/0.webp" }, { Origin: "http://abc.kivotos-unofficial-expressions.pages.dev" }), { STATS_DB: db });
  check("likes POST http preview Origin 403", res.status, 403);
  res = await worker.fetch(new Request(`http://ba-api.somethingnicehere.com/api/downloads`, { method: "GET" }), {}, {});
  check("worker plain HTTP -> 308 HTTPS upgrade", { status: res.status, loc: res.headers.get("location") }, { status: 308, loc: "https://ba-api.somethingnicehere.com/api/downloads" });
  res = await worker.fetch(new Request(`${API_HOST}/unknown`, { method: "GET" }), {}, {});
  check("worker unknown path 404", res.status, 404);
  res = await worker.fetch(new Request(`${API_HOST}/api/geo`, { method: "GET" }), {}, {});
  check("worker /api/geo routed 200", res.status, 200);

  delete globalThis.caches;
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error("TEST CRASH:", e);
  process.exit(1);
});
