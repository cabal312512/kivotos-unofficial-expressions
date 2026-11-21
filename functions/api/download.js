// Cloudflare Pages Function — Safe Read-Only Sprite Attachment Proxy for In-App WebViews
import { isValidSpritePath } from "../../shared/valid_sprites.js";

const UPSTREAM_BASES = [
  "https://ba-cdn.somethingnicehere.com",
  "https://cdn.jsdelivr.net/gh/cabal312512/kivotos-expressions-mirror@main",
  "https://raw.githubusercontent.com/cabal312512/kivotos-expressions-mirror/main",
  "https://cdn.jsdelivr.net/gh/ggg555ttt/MoeTalk@main/GameData/BLDA/CharFace",
  "https://raw.githubusercontent.com/ggg555ttt/MoeTalk/main/GameData/BLDA/CharFace",
];
const RATE_WINDOW_SEC = 60;
const MAX_REQUESTS_PER_IP_WINDOW = 600;
const UPSTREAM_TIMEOUT_MS = 8000;
const MAX_FILENAME_LENGTH = 200;

function sanitizeDownloadName(rawName, fallbackName) {
  const cleaned = String(rawName || fallbackName)
    .replace(/[\r\n\x00-\x1f"\\;/]+/g, "_")
    .trim();
  const base = cleaned || fallbackName;
  return base.toLowerCase().endsWith(".webp") ? base : `${base}.webp`;
}

// Cross-site browser requests are rejected; requests without Sec-Fetch-Site
// (some in-app WebViews) are still allowed for compatibility.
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

async function isRateLimited(request) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const bucket = Math.floor(Date.now() / (RATE_WINDOW_SEC * 1000));
    const key = new Request(`https://rate.local/dl-proxy/${encodeURIComponent(ip)}/${bucket}`);
    const hit = await cache.match(key);
    let count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= MAX_REQUESTS_PER_IP_WINDOW) return true;
    await cache.put(
      key,
      new Response(String(count + 1), { headers: { "Cache-Control": `public, max-age=${RATE_WINDOW_SEC}` } })
    );
  } catch {
    // Graceful pass if edge cache API is unavailable
  }
  return false;
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== "GET") {
    return new Response("Method not allowed", { status: 405, headers: { Allow: "GET" } });
  }
  if (isCrossSiteRequest(request)) {
    return new Response("Forbidden", { status: 403 });
  }

  const reqUrl = new URL(request.url);
  for (const key of reqUrl.searchParams.keys()) {
    if (key !== "path" && key !== "name") {
      return new Response("Invalid query", { status: 400 });
    }
  }
  if (reqUrl.searchParams.getAll("path").length > 1 || reqUrl.searchParams.getAll("name").length > 1) {
    return new Response("Invalid query", { status: 400 });
  }
  const relPath = (reqUrl.searchParams.get("path") || "").replace(/^\/+/, "");
  if (!isValidSpritePath(relPath)) {
    return new Response("Invalid sprite path", { status: 400 });
  }

  const rawName = String(reqUrl.searchParams.get("name") || "").trim();
  if (rawName.length > MAX_FILENAME_LENGTH) {
    return new Response("Invalid filename", { status: 400 });
  }

  if (await isRateLimited(request)) {
    return new Response("Too Many Requests", { status: 429, headers: { "Retry-After": String(RATE_WINDOW_SEC) } });
  }

  const defaultName = relPath.split("/").pop() || "sprite.webp";
  const finalName = sanitizeDownloadName(rawName, defaultName);
  const asciiFallback = finalName.replace(/[^\x20-\x7e]+/g, "_") || defaultName;

  let upstream = null;
  for (const base of UPSTREAM_BASES) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), UPSTREAM_TIMEOUT_MS) : 0;
    try {
      const resp = await fetch(`${base}/${relPath}`, {
        headers: {
          "User-Agent": "KivotosArchive-DownloadProxy/1.0 (+https://kivotos-unofficial-expressions.pages.dev)",
          Referer: "https://kivotos-unofficial-expressions.pages.dev/",
        },
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (resp.ok) {
        upstream = resp;
        break;
      }
    } catch {
      // Try next upstream mirror
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  if (!upstream) {
    return new Response("Sprite not found", { status: 404 });
  }

  const headers = new Headers();
  headers.set("Content-Type", "image/webp");
  headers.set(
    "Content-Disposition",
    `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodeURIComponent(finalName)}`
  );
  headers.set("Cache-Control", "public, max-age=86400, s-maxage=604800");
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(upstream.body, {
    status: 200,
    headers,
  });
}
