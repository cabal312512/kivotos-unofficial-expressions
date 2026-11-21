// Cloudflare Pages Function — Atomic Global Download Counter (D1-backed when bound)
const COUNTER_KEY = "downloads";
const MAX_DELTA_PER_REQUEST = 2000;
const RATE_WINDOW_SEC = 60;
const MAX_POSTS_PER_IP_WINDOW = 60;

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

// Edge-cache based anti-abuse guard. The counter page itself is public, but the
// POST endpoint was previously unauthenticated and unlimited. This caps write
// bursts per IP without touching normal usage (30+ export actions / minute is
// far above any real user's pace).
async function isPostRateLimited(request) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const bucket = Math.floor(Date.now() / (RATE_WINDOW_SEC * 1000));
    const key = new Request(`https://rate.local/dl-win/${encodeURIComponent(ip)}/${bucket}`);
    const hit = await cache.match(key);
    let count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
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

// Browser-side POSTs are same-origin. Requests without Origin (some in-app
// WebViews / non-browser clients) stay allowed for compatibility; a foreign
// Origin is rejected.
function isAllowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = new URL(request.url).host.toLowerCase();
    if (originHost === requestHost) return true;
    if (originHost === "localhost:8080" || originHost === "127.0.0.1:8080") return true;
    if (
      originHost === "kivotos-unofficial-expressions.pages.dev" ||
      originHost.endsWith(".kivotos-unofficial-expressions.pages.dev")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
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

  const reqUrl = new URL(request.url);
  if (reqUrl.search) {
    return jsonResponse({ ok: false, error: "Invalid query" }, 400);
  }

  const db = env && env.STATS_DB;
  if (!db) {
    return jsonResponse({ ok: true, total: 0, persisted: false, source: "unconfigured" });
  }

  try {
    if (request.method === "GET") {
      const row = await withCounterTable(db, () =>
        db
          .prepare("SELECT total FROM site_counters WHERE key = ?1")
          .bind(COUNTER_KEY)
          .first()
      );
      const total = row && typeof row.total === "number" ? row.total : 0;
      return jsonResponse(
        { ok: true, total, persisted: true, source: "d1" },
        200,
        "public, max-age=30, s-maxage=60, stale-while-revalidate=120"
      );
    }

    if (request.method === "POST") {
      if (!isAllowedOrigin(request) || isCrossSiteRequest(request)) {
        return jsonResponse({ ok: false, error: "Origin not allowed" }, 403);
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
        return jsonResponse({ ok: false, error: "Invalid delta" }, 400);
      }
      if (await isPostRateLimited(request)) {
        return jsonResponse(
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
      return jsonResponse({ ok: true, total, persisted: true, source: "d1" });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, total: 0, persisted: false, error: "internal" }, 500);
  }
}
