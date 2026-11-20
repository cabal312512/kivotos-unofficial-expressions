// Cloudflare Pages Function — Atomic Global Download Counter (D1-backed when bound)
const COUNTER_KEY = "downloads";
const MAX_DELTA_PER_REQUEST = 2000;

function jsonResponse(data, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

async function ensureCounterTable(db) {
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS site_counters (key TEXT PRIMARY KEY, total INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL DEFAULT (datetime('now')))"
    )
    .run();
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
  if (!db) {
    return jsonResponse({ ok: true, total: 0, persisted: false, source: "unconfigured" });
  }

  try {
    await ensureCounterTable(db);

    if (request.method === "GET") {
      const row = await db
        .prepare("SELECT total FROM site_counters WHERE key = ?1")
        .bind(COUNTER_KEY)
        .first();
      const total = row && typeof row.total === "number" ? row.total : 0;
      return jsonResponse(
        { ok: true, total, persisted: true, source: "d1" },
        200,
        "public, max-age=30, s-maxage=60, stale-while-revalidate=120"
      );
    }

    if (request.method === "POST") {
      let delta = 1;
      try {
        const body = await request.json();
        const parsed = Number(body && body.delta);
        if (Number.isFinite(parsed)) {
          delta = Math.max(1, Math.min(MAX_DELTA_PER_REQUEST, Math.round(parsed)));
        }
      } catch {
        delta = 1;
      }

      const row = await db
        .prepare(
          "INSERT INTO site_counters (key, total, updated_at) VALUES (?1, ?2, datetime('now')) ON CONFLICT(key) DO UPDATE SET total = site_counters.total + excluded.total, updated_at = datetime('now') RETURNING total"
        )
        .bind(COUNTER_KEY, delta)
        .first();
      const total = row && typeof row.total === "number" ? row.total : delta;
      return jsonResponse({ ok: true, total, persisted: true, source: "d1" });
    }

    return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    return jsonResponse({ ok: false, total: 0, persisted: false, error: String(err && err.message ? err.message : err) }, 500);
  }
}
