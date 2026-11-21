// Cloudflare Pages Function — Per-Sprite Heart Likes Counter (D1-backed + Edge Cache Rate Guard)
import { isValidSpritePath } from "../../shared/valid_sprites.js";

const COOLDOWN_SEC = 20;
const IP_WINDOW_SEC = 60;
const MAX_LIKES_PER_IP_WINDOW = 25;

let tableReady = false;

function jsonResponse(data, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
function isCrossSiteRequest(request) {
  const fetchSite = String(request.headers.get("sec-fetch-site") || "").toLowerCase();
  if (fetchSite === "cross-site") return true;
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = new URL(request.url).host.toLowerCase();
    return !(
      originHost === requestHost ||
      originHost === "localhost:8080" ||
      originHost === "127.0.0.1:8080" ||
      originHost === "kivotos-unofficial-expressions.pages.dev" ||
      originHost.endsWith(".kivotos-unofficial-expressions.pages.dev")
    );
  } catch {
    return true;
  }
}


async function ensureLikesTable(db) {
  if (tableReady) return;
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS sprite_likes (key TEXT PRIMARY KEY, likes INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL DEFAULT (datetime('now')))"
    )
    .run();
  tableReady = true;
}

async function withLikesTable(db, fn) {
  try {
    const res = await fn();
    tableReady = true;
    return res;
  } catch (err) {
    const msg = String((err && err.message) || err || "");
    if (!tableReady && /no such table/i.test(msg)) {
      await ensureLikesTable(db);
      return await fn();
    }
    throw err;
  }
}

async function readSpriteLikes(db, relPath) {
  const row = await db
    .prepare("SELECT likes FROM sprite_likes WHERE key = ?1")
    .bind(relPath)
    .first();
  return row && typeof row.likes === "number" ? Math.max(0, row.likes) : 0;
}

async function checkEdgeRateLimit(request, relPath) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";

    // 1. Short per-IP + sprite cooldown to guard against double-posts / simple loops without blocking refreshes later
    const spriteCacheKey = new Request(`https://rate.local/like-cd/${encodeURIComponent(ip)}/${encodeURIComponent(relPath)}`);
    const hitSprite = await cache.match(spriteCacheKey);
    if (hitSprite) return true;

    // 2. Per-IP sliding minute budget to keep D1 free write quota safe
    const bucket = Math.floor(Date.now() / (IP_WINDOW_SEC * 1000));
    const bucketKey = new Request(`https://rate.local/like-win/${encodeURIComponent(ip)}/${bucket}`);
    let count = 0;
    const hitBucket = await cache.match(bucketKey);
    if (hitBucket) {
      count = parseInt(await hitBucket.text(), 10) || 0;
    }
    if (count >= MAX_LIKES_PER_IP_WINDOW) return true;

    await Promise.all([
      cache.put(
        spriteCacheKey,
        new Response("1", { headers: { "Cache-Control": `public, max-age=${COOLDOWN_SEC}` } })
      ),
      cache.put(
        bucketKey,
        new Response(String(count + 1), { headers: { "Cache-Control": `public, max-age=${IP_WINDOW_SEC}` } })
      ),
    ]);
  } catch {
    // Graceful pass if edge cache API is unavailable
  }
  return false;
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  const db = env && env.STATS_DB;

  try {
    const reqUrl = new URL(request.url);

    if (request.method === "GET") {
      for (const key of reqUrl.searchParams.keys()) {
        if (key !== "path") {
          return jsonResponse({ ok: false, error: "Invalid query" }, 400);
        }
      }
      if (reqUrl.searchParams.getAll("path").length > 1) {
        return jsonResponse({ ok: false, error: "Invalid query" }, 400);
      }
      const relPath = (reqUrl.searchParams.get("path") || "").replace(/^\/+/, "");
      if (!isValidSpritePath(relPath)) {
        return jsonResponse({ ok: false, error: "Invalid sprite path" }, 400);
      }
      if (!db) {
        return jsonResponse(
          { ok: true, likes: 0, persisted: false, source: "unconfigured" },
          200,
          "public, max-age=15, s-maxage=60, stale-while-revalidate=120"
        );
      }
      const likes = await withLikesTable(db, () => readSpriteLikes(db, relPath));
      return jsonResponse(
        { ok: true, likes, persisted: true, source: "d1" },
        200,
        "public, max-age=15, s-maxage=60, stale-while-revalidate=120"
      );
    }

    if (request.method === "POST") {
      if (isCrossSiteRequest(request)) {
        return jsonResponse({ ok: false, error: "Forbidden" }, 403);
      }
      if (reqUrl.search) {
        return jsonResponse({ ok: false, error: "Invalid query" }, 400);
      }
      let relPath = "";
      try {
        const body = await request.json();
        relPath = String((body && body.path) || "").replace(/^\/+/, "");
      } catch {
        relPath = "";
      }
      if (!isValidSpritePath(relPath)) {
        return jsonResponse({ ok: false, error: "Invalid sprite path" }, 400);
      }
      if (!db) {
        return jsonResponse({ ok: true, likes: 1, persisted: false, source: "unconfigured" });
      }

      const throttled = await checkEdgeRateLimit(request, relPath);
      if (throttled) {
        const likes = await withLikesTable(db, () => readSpriteLikes(db, relPath));
        return jsonResponse({ ok: true, likes, persisted: true, throttled: true, source: "d1" });
      }

      const row = await withLikesTable(db, () =>
        db
          .prepare(
            "INSERT INTO sprite_likes (key, likes, updated_at) VALUES (?1, 1, datetime('now')) ON CONFLICT(key) DO UPDATE SET likes = sprite_likes.likes + 1, updated_at = datetime('now') RETURNING likes"
          )
          .bind(relPath)
          .first()
      );
      const likes = row && typeof row.likes === "number" ? Math.max(0, row.likes) : 1;
      return jsonResponse({ ok: true, likes, persisted: true, source: "d1" });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, likes: 0, persisted: false, error: "internal" }, 500);
  }
}
