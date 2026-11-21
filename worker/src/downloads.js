import { jsonResponse, corsPreflightResponse, isAuthorizedOrigin } from "./cors.js";

const COUNTER_KEY = "downloads";
const MAX_DELTA_PER_REQUEST = 2000;
const RATE_WINDOW_SEC = 60;
const MAX_POSTS_PER_IP_WINDOW = 60;
const GET_CACHE_URL = "https://cache.local/api/downloads";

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

async function isPostRateLimited(request) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const bucket = Math.floor(Date.now() / (RATE_WINDOW_SEC * 1000));
    const key = new Request(`https://rate.local/dl-win/${encodeURIComponent(ip)}/${bucket}`);
    const hit = await cache.match(key);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= MAX_POSTS_PER_IP_WINDOW) return true;
    await cache.put(
      key,
      new Response(String(count + 1), { headers: { "Cache-Control": `public, max-age=${RATE_WINDOW_SEC}` } })
    );
  } catch {
    // Graceful pass if edge cache API is unavailable
  }
  return false;
}

export async function handleDownloads(request, env) {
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

  if (request.method === "GET" && !isAuthorizedOrigin(request, false)) {
    return jsonResponse(request, { ok: false, error: "Origin not allowed" }, 403);
  }

  const db = env && env.STATS_DB;
  if (!db) {
    return jsonResponse(request, { ok: true, total: 0, persisted: false, source: "unconfigured" });
  }

  try {
    if (request.method === "GET") {
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const hit = await caches.default.match(new Request(GET_CACHE_URL));
          if (hit) {
            const payload = await hit.json();
            return jsonResponse(request, payload, 200, "public, max-age=30, s-maxage=30, stale-while-revalidate=60");
          }
        }
      } catch {}

      const row = await withCounterTable(db, () =>
        db.prepare("SELECT total FROM site_counters WHERE key = ?1").bind(COUNTER_KEY).first()
      );
      const total = row && typeof row.total === "number" ? row.total : 0;
      const payload = { ok: true, total, persisted: true, source: "d1" };
      try {
        if (typeof caches !== "undefined" && caches.default) {
          await caches.default.put(
            new Request(GET_CACHE_URL),
            new Response(JSON.stringify(payload), {
              headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=30" },
            })
          );
        }
      } catch {}
      return jsonResponse(request, payload, 200, "public, max-age=30, s-maxage=30, stale-while-revalidate=60");
    }

    // POST
    if (!isAuthorizedOrigin(request, true)) {
      return jsonResponse(request, { ok: false, error: "Origin not allowed" }, 403);
    }

    let delta = null;
    try {
      const body = await request.json();
      const parsed = Number(body && body.delta);
      if (Number.isFinite(parsed) && parsed >= 1) {
        delta = Math.max(1, Math.min(MAX_DELTA_PER_REQUEST, Math.round(parsed)));
      }
    } catch {
      delta = null;
    }
    if (delta === null) {
      return jsonResponse(request, { ok: false, error: "Invalid delta" }, 400);
    }

    if (await isPostRateLimited(request)) {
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
        await caches.default.delete(new Request(GET_CACHE_URL));
      }
    } catch {}
    return jsonResponse(request, { ok: true, total, persisted: true, source: "d1" });
  } catch {
    return jsonResponse(request, { ok: false, total: 0, persisted: false, error: "internal" }, 500);
  }
}
