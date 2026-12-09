import { isValidSpritePath } from "../../shared/valid_sprites.js";
import { isAuthorizedOrigin, isAuthorizedReferer, cacheOriginFor, runInBackground } from "./cors.js";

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
    .replace(/^\.+/, "")
    .trim();
  const base = cleaned || fallbackName;
  const withExt = base.toLowerCase().endsWith(".webp") ? base : `${base}.webp`;
  return withExt === ".webp" ? fallbackName : withExt;
}

function buildAsciiFallback(finalName, defaultName) {
  const stem = finalName.replace(/\.webp$/i, "").replace(/[^\x20-\x7e]+/g, "_").replace(/^[_.\s]+|[_.\s]+$/g, "");
  if (!stem || !/[A-Za-z0-9]/.test(stem)) return defaultName;
  return `${stem}.webp`;
}

function isAllowedDownloadCaller(request) {
  if (!isAuthorizedOrigin(request, false)) return false;
  if (!isAuthorizedReferer(request)) return false;
  const fetchMode = String(request.headers.get("sec-fetch-mode") || "").toLowerCase();
  const fetchSite = String(request.headers.get("sec-fetch-site") || "").toLowerCase();
  const hasOriginOrReferer = Boolean(request.headers.get("Origin") || request.headers.get("Referer"));
  // Block cross-site subresource embedding (e.g. <img referrerpolicy="no-referrer">)
  if (!hasOriginOrReferer && fetchSite === "cross-site" && fetchMode !== "navigate") {
    return false;
  }
  return true;
}

async function isRateLimited(request, ctx) {
  try {
    if (typeof caches === "undefined" || !caches.default) return false;
    const cache = caches.default;
    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    const bucket = Math.floor(Date.now() / (RATE_WINDOW_SEC * 1000));
    const key = new Request(`${cacheOriginFor(request)}/__rate/dl-proxy/${encodeURIComponent(ip)}/${bucket}`);
    const hit = await cache.match(key);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= MAX_REQUESTS_PER_IP_WINDOW) return true;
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
    console.error("[download-proxy] edge rate limit error:", err);
  }
  return false;
}

function errorTextResponse(message, status, extraHeaders = {}) {
  return new Response(message, {
    status,
    headers: Object.assign(
      {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
      },
      extraHeaders
    ),
  });
}

export async function handleDownloadProxy(request, env, ctx) {
  if (request.method !== "GET") {
    return errorTextResponse("Method not allowed", 405, { Allow: "GET" });
  }
  if (!isAllowedDownloadCaller(request)) {
    return errorTextResponse("Forbidden", 403);
  }

  const reqUrl = new URL(request.url);
  for (const key of reqUrl.searchParams.keys()) {
    if (key !== "path" && key !== "name") {
      return errorTextResponse("Invalid query", 400);
    }
  }
  if (reqUrl.searchParams.getAll("path").length > 1 || reqUrl.searchParams.getAll("name").length > 1) {
    return errorTextResponse("Invalid query", 400);
  }
  const relPath = (reqUrl.searchParams.get("path") || "").replace(/^\/+/, "");
  if (!isValidSpritePath(relPath)) {
    return errorTextResponse("Invalid sprite path", 400);
  }

  const rawName = String(reqUrl.searchParams.get("name") || "").trim();
  if (rawName.length > MAX_FILENAME_LENGTH) {
    return errorTextResponse("Invalid filename", 400);
  }

  if (await isRateLimited(request, ctx)) {
    return errorTextResponse("Too Many Requests", 429, { "Retry-After": String(RATE_WINDOW_SEC) });
  }

  const defaultName = relPath.split("/").pop() || "sprite.webp";
  const finalName = sanitizeDownloadName(rawName, defaultName);
  const asciiFallback = buildAsciiFallback(finalName, defaultName);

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
        cf: {
          cacheEverything: true,
          cacheTtlByStatus: { "200-299": 604800, "404": 60, "500-599": 0 },
        },
        signal: ctrl ? ctrl.signal : undefined,
      });
      const ct = String(resp.headers.get("content-type") || "").toLowerCase();
      const validImageCt = !ct || ct.startsWith("image/") || ct.includes("octet-stream");
      if (resp.ok && validImageCt) {
        upstream = resp;
        break;
      }
      if (resp.body && typeof resp.body.cancel === "function") {
        await resp.body.cancel().catch(() => {});
      }
    } catch {
      // Try next upstream mirror
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  if (!upstream) {
    return errorTextResponse("Sprite not found", 404);
  }

  const headers = new Headers();
  headers.set("Content-Type", "image/webp");
  const cl = upstream.headers.get("content-length");
  if (cl && /^\d+$/.test(cl)) {
    headers.set("Content-Length", cl);
  }
  headers.set(
    "Content-Disposition",
    `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodeURIComponent(finalName)}`
  );
  headers.set("Cache-Control", "public, max-age=86400, s-maxage=604800");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");

  return new Response(upstream.body, {
    status: 200,
    headers,
  });
}
