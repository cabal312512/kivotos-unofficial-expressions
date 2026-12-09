import { isValidSpritePath } from "../../shared/valid_sprites.js";
import {
  jsonResponse,
  corsPreflightResponse,
  isAuthorizedOrigin,
  readBoundedJson,
  cacheOriginFor,
  runInBackground,
} from "./cors.js";

const COOLDOWN_SEC = 20;
const IP_WINDOW_SEC = 60;
const MAX_LIKES_PER_IP_WINDOW = 25;

let tableReady = false;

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
  const row = await db.prepare("SELECT likes FROM sprite_likes WHERE key = ?1").bind(relPath).first();
  return row && typeof row.likes === "number" ? Math.max(0, row.likes) : 0;
}

function getCacheKey(request, relPath) {
  return new Request(`${cacheOriginFor(request)}/__cache/api/likes?path=${encodeURIComponent(relPath)}`);
}

async function checkEdgeRateLimit(request, relPath, ctx) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const origin = cacheOriginFor(request);
    const ip = request.headers.get("CF-Connecting-IP") || "anon";

    const spriteCacheKey = new Request(`${origin}/__rate/like-cd/${encodeURIComponent(ip)}/${encodeURIComponent(relPath)}`);
    const hitSprite = await cache.match(spriteCacheKey);
    if (hitSprite) return true;

    const bucket = Math.floor(Date.now() / (IP_WINDOW_SEC * 1000));
    const bucketKey = new Request(`${origin}/__rate/like-win/${encodeURIComponent(ip)}/${bucket}`);
    const hitBucket = await cache.match(bucketKey);
    const count = hitBucket ? parseInt(await hitBucket.text(), 10) || 0 : 0;
    if (count >= MAX_LIKES_PER_IP_WINDOW) return true;

    const putOp = Promise.all([
      cache.put(spriteCacheKey, new Response("1", { headers: { "Cache-Control": `public, max-age=${COOLDOWN_SEC}` } })),
      cache.put(bucketKey, new Response(String(count + 1), { headers: { "Cache-Control": `public, max-age=${IP_WINDOW_SEC}` } })),
    ]);
    if (ctx && typeof ctx.waitUntil === "function") {
      runInBackground(ctx, putOp);
    } else {
      await putOp;
    }
  } catch (err) {
    console.error("[likes] edge rate limit error:", err);
  }
  return false;
}

export async function handleLikes(request, env, ctx) {
  if (request.method === "OPTIONS") {
    return corsPreflightResponse(request, "GET, POST, OPTIONS");
  }

  if (request.method !== "GET" && request.method !== "POST") {
    return jsonResponse(request, { ok: false, error: "Method not allowed" }, 405);
  }

  const db = env && env.STATS_DB;

  try {
    const reqUrl = new URL(request.url);

    if (request.method === "GET") {
      if (!isAuthorizedOrigin(request, false)) {
        return jsonResponse(request, { ok: false, error: "Forbidden" }, 403);
      }
      for (const key of reqUrl.searchParams.keys()) {
        if (key !== "path") {
          return jsonResponse(request, { ok: false, error: "Invalid query" }, 400);
        }
      }
      if (reqUrl.searchParams.getAll("path").length > 1) {
        return jsonResponse(request, { ok: false, error: "Invalid query" }, 400);
      }
      const relPath = (reqUrl.searchParams.get("path") || "").replace(/^\/+/, "");
      if (!isValidSpritePath(relPath)) {
        return jsonResponse(request, { ok: false, error: "Invalid sprite path" }, 400);
      }
      if (!db) {
        return jsonResponse(
          request,
          { ok: true, likes: 0, persisted: false, source: "unconfigured" },
          200,
          "no-store"
        );
      }

      const cacheKey = getCacheKey(request, relPath);
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const hit = await caches.default.match(cacheKey);
          if (hit) {
            const payload = await hit.json();
            return jsonResponse(request, payload, 200, "public, max-age=15, s-maxage=30, stale-while-revalidate=60");
          }
        }
      } catch (err) {
        console.error("[likes] cache match error:", err);
      }

      const likes = await withLikesTable(db, () => readSpriteLikes(db, relPath));
      const payload = { ok: true, likes, persisted: true, source: "d1" };
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const putOp = caches.default.put(
            cacheKey,
            new Response(JSON.stringify(payload), {
              headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=20" },
            })
          );
          if (ctx && typeof ctx.waitUntil === "function") {
            runInBackground(ctx, putOp);
          } else {
            await putOp;
          }
        }
      } catch (err) {
        console.error("[likes] cache put error:", err);
      }
      return jsonResponse(request, payload, 200, "public, max-age=15, s-maxage=30, stale-while-revalidate=60");
    }

    // POST
    if (!isAuthorizedOrigin(request, true)) {
      return jsonResponse(request, { ok: false, error: "Forbidden" }, 403);
    }
    if (reqUrl.search) {
      return jsonResponse(request, { ok: false, error: "Invalid query" }, 400);
    }
    let relPath = "";
    const body = await readBoundedJson(request, 1024);
    if (body && typeof body.path === "string") {
      relPath = body.path.replace(/^\/+/, "");
    }
    if (!isValidSpritePath(relPath)) {
      return jsonResponse(request, { ok: false, error: "Invalid sprite path" }, 400);
    }
    if (!db) {
      return jsonResponse(request, { ok: true, likes: 1, persisted: false, source: "unconfigured" });
    }

    const cacheKey = getCacheKey(request, relPath);
    const throttled = await checkEdgeRateLimit(request, relPath, ctx);
    if (throttled) {
      try {
        if (typeof caches !== "undefined" && caches.default) {
          const hit = await caches.default.match(cacheKey);
          if (hit) {
            const cached = await hit.json();
            if (cached && typeof cached.likes === "number") {
              return jsonResponse(request, { ok: true, likes: Math.max(0, cached.likes), persisted: true, throttled: true, source: "cache" });
            }
          }
        }
      } catch (err) {
        console.error("[likes] throttled cache read error:", err);
      }
      const likes = await withLikesTable(db, () => readSpriteLikes(db, relPath));
      return jsonResponse(request, { ok: true, likes, persisted: true, throttled: true, source: "d1" });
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
    try {
      if (typeof caches !== "undefined" && caches.default && typeof caches.default.delete === "function") {
        const delOp = caches.default.delete(cacheKey);
        if (ctx && typeof ctx.waitUntil === "function") {
          runInBackground(ctx, delOp);
        } else {
          await delOp;
        }
      }
    } catch (err) {
      console.error("[likes] cache delete error:", err);
    }
    return jsonResponse(request, { ok: true, likes, persisted: true, source: "d1" });
  } catch (err) {
    console.error("[likes] unhandled error:", err);
    return jsonResponse(request, { ok: false, likes: 0, persisted: false, error: "internal" }, 500);
  }
}
