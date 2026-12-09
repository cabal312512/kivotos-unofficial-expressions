import {
  jsonResponse,
  corsPreflightResponse,
  isAuthorizedOrigin,
  readBoundedJson,
  cacheOriginFor,
  runInBackground,
} from "./cors.js";

const COUNTER_KEY = "downloads";
const MAX_DELTA_PER_REQUEST = 5000;
const RATE_WINDOW_SEC = 60;
const MAX_POSTS_PER_IP_WINDOW = 60;

function getDownloadsCacheKey(request) {
  return new Request(`${cacheOriginFor(request)}/__cache/api/downloads`);
}

let tableReady = false;

async function ensureCounterTable(db) {
  if (tableReady) return;
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS site_counters (key TEXT PRIMARY KEY, total INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL DEFAULT (datetime('now')))"
    )
    .run();
  tableReady = true;
}

async function withCounterTable(db, fn) {
  try {
    const res = await fn();
    tableReady = true;
    return res;
  } catch (err) {
    const msg = String((err && err.message) || err || "");
    if (!tableReady && /no such table/i.test(msg)) {
      await ensureCounterTable(db);
      return await fn();
    }
    throw err;
  }
}

async function isPostRateLimited(request, ctx) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const bucket = Math.floor(Date.now() / (RATE_WINDOW_SEC * 1000));
    const key = new Request(`${cacheOriginFor(request)}/__rate/dl-win/${encodeURIComponent(ip)}/${bucket}`);
    const hit = await cache.match(key);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= MAX_POSTS_PER_IP_WINDOW) return true;
    const putOp = cache.put(
      key,
      new Response(String(count + 1), { headers: { "Cache-Control": `public, max-age=${RATE_WINDOW_SEC}` } })
    );
    if (ctx && typeof ctx.waitUntil === "function") {
      runInBackground(ctx, putOp);
    } else {
      await putOp;
    }
  } catch (err) {
    console.error("[downloads] edge rate limit error:", err);
  }
  return false;
}

export async function handleDownloads(request, env, ctx) {
  if (request.method === "OPTIONS") {
    return corsPreflightResponse(request, "GET, POST, OPTIONS");
  }

  if (request.method !== "GET" && request.method !== "POST") {
    return jsonResponse(request, { ok: false, error: "Method not allowed" }, 405);
  }

  const reqUrl = new URL(request.url);
  if (reqUrl.search) {
    return jsonResponse(request, { ok: false, error: "Invalid query" }, 400);
  }

  const db = env && env.STATS_DB;

  try {
    if (request.method === "GET") {
      if (!isAuthorizedOrigin(request, false)) {
        return jsonResponse(request, { ok: false, error: "Origin not allowed" }, 403);
      }
      if (!db) {
        return jsonResponse(request, { ok: true, total: 0, persisted: false, source: "unconfigured" });
      }
      const cacheKey = getDownloadsCacheKey(request);
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const hit = await caches.default.match(cacheKey);
          if (hit) {
            const payload = await hit.json();
            return jsonResponse(request, payload, 200, "public, max-age=30, s-maxage=30, stale-while-revalidate=60");
          }
        }
      } catch (err) {
        console.error("[downloads] cache match error:", err);
      }

      const row = await withCounterTable(db, () =>
        db.prepare("SELECT total FROM site_counters WHERE key = ?1").bind(COUNTER_KEY).first()
      );
      const total = row && typeof row.total === "number" ? row.total : 0;
      const payload = { ok: true, total, persisted: true, source: "d1" };
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const putOp = caches.default.put(
            cacheKey,
            new Response(JSON.stringify(payload), {
              headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=30" },
            })
          );
          if (ctx && typeof ctx.waitUntil === "function") {
            runInBackground(ctx, putOp);
          } else {
            await putOp;
          }
        }
      } catch (err) {
        console.error("[downloads] cache put error:", err);
      }
      return jsonResponse(request, payload, 200, "public, max-age=30, s-maxage=30, stale-while-revalidate=60");
    }

    // POST
    if (!isAuthorizedOrigin(request, true)) {
      return jsonResponse(request, { ok: false, error: "Origin not allowed" }, 403);
    }

    let delta = null;
    const body = await readBoundedJson(request, 1024);
    const rawDelta = body && body.delta;
    if (typeof rawDelta === "number" && Number.isFinite(rawDelta) && rawDelta >= 1) {
      delta = Math.max(1, Math.min(MAX_DELTA_PER_REQUEST, Math.round(rawDelta)));
    }
    if (delta === null) {
      return jsonResponse(request, { ok: false, error: "Invalid delta" }, 400);
    }

    if (!db) {
      return jsonResponse(request, { ok: true, total: 0, persisted: false, source: "unconfigured" });
    }

    if (await isPostRateLimited(request, ctx)) {
      return jsonResponse(
        request,
        { ok: true, total: 0, persisted: false, throttled: true, source: "rate-limited" },
        200,
        "no-store"
      );
    }

    const row = await withCounterTable(db, () =>
      db
        .prepare(
          "INSERT INTO site_counters (key, total, updated_at) VALUES (?1, ?2, datetime('now')) ON CONFLICT(key) DO UPDATE SET total = site_counters.total + excluded.total, updated_at = datetime('now') RETURNING total"
        )
        .bind(COUNTER_KEY, delta)
        .first()
    );
    const total = row && typeof row.total === "number" ? row.total : delta;
    try {
      if (typeof caches !== "undefined" && caches.default && typeof caches.default.delete === "function") {
        const delOp = caches.default.delete(getDownloadsCacheKey(request));
        if (ctx && typeof ctx.waitUntil === "function") {
          runInBackground(ctx, delOp);
        } else {
          await delOp;
        }
      }
    } catch (err) {
      console.error("[downloads] cache delete error:", err);
    }
    return jsonResponse(request, { ok: true, total, persisted: true, source: "d1" });
  } catch (err) {
    console.error("[downloads] unhandled error:", err);
    return jsonResponse(request, { ok: false, total: 0, persisted: false, error: "internal" }, 500);
  }
}
