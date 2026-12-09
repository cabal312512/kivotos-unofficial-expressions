const PREVIEW_HOST_RE = /^[a-z0-9-]+\.kivotos-unofficial-expressions\.pages\.dev$/;
const ALLOWED_HTTPS_HOSTS = new Set([
  "kivotos-unofficial-expressions.pages.dev",
  "somethingnicehere.com",
  "www.somethingnicehere.com",
]);
const LOCAL_DEV_HOSTS = new Set(["localhost:8080", "127.0.0.1:8080"]);

function isAllowedEndpointUrl(parsed, reqHost) {
  const host = parsed.host.toLowerCase();
  const proto = parsed.protocol.toLowerCase();
  if (LOCAL_DEV_HOSTS.has(host)) {
    return proto === "http:" || proto === "https:";
  }
  return proto === "https:" && (host === reqHost || ALLOWED_HTTPS_HOSTS.has(host) || PREVIEW_HOST_RE.test(host));
}

export function getAllowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return "";
  try {
    const parsed = new URL(origin);
    const reqHost = new URL(request.url).host.toLowerCase();
    if (isAllowedEndpointUrl(parsed, reqHost)) {
      return parsed.origin;
    }
  } catch {
    return "";
  }
  return "";
}

export function applyCorsHeaders(headers, request, methods = "GET, POST, OPTIONS") {
  const allowedOrigin = getAllowedOrigin(request);
  if (allowedOrigin) {
    headers.set("Access-Control-Allow-Origin", allowedOrigin);
  }
  headers.append("Vary", "Origin");
  headers.set("Access-Control-Allow-Methods", methods);
  headers.set("Access-Control-Allow-Headers", "Content-Type");
  headers.set("Access-Control-Max-Age", "86400");
  return headers;
}

export function corsPreflightResponse(request, methods = "GET, POST, OPTIONS") {
  const origin = request.headers.get("Origin");
  if (origin && !getAllowedOrigin(request)) {
    return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), {
      status: 403,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  const headers = applyCorsHeaders(new Headers(), request, methods);
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(null, { status: 204, headers });
}

export function jsonResponse(request, data, status = 200, cacheControl = "no-store", methods = "GET, POST, OPTIONS") {
  const headers = applyCorsHeaders(new Headers(), request, methods);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", cacheControl);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  return new Response(JSON.stringify(data), { status, headers });
}

/**
 * Validate browser requests cleanly across both same-origin and cross-domain
 * (pages.dev -> ba-api.somethingnicehere.com).
 * - When `requireOriginForWrite` is true (POST mutations): Origin MUST be present
 *   and in our allowlist (or match requestHost). Scripts spoofing only UA cannot
 *   bypass without sending a valid Origin, and browsers never allow foreign sites
 *   to forge our Origin.
 * - On GET: if an Origin is supplied, it must be in our allowlist.
 */
export function isAuthorizedOrigin(request, requireOrigin = false) {
  const origin = request.headers.get("Origin");
  if (!origin) return !requireOrigin;
  return Boolean(getAllowedOrigin(request));
}

export function isAuthorizedReferer(request) {
  const ref = request.headers.get("Referer");
  if (!ref) return true;
  try {
    const parsed = new URL(ref);
    const reqHost = new URL(request.url).host.toLowerCase();
    return isAllowedEndpointUrl(parsed, reqHost);
  } catch {
    return false;
  }
}

export function cacheOriginFor(request) {
  try {
    const u = new URL(request.url);
    if (u.protocol === "https:" || u.protocol === "http:") {
      return u.origin;
    }
  } catch {
    // fallback below
  }
  return "https://ba-api.somethingnicehere.com";
}

export function runInBackground(ctx, promise) {
  if (ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(Promise.resolve(promise).catch((err) => console.error("[worker-bg]", err)));
    return;
  }
  Promise.resolve(promise).catch((err) => console.error("[worker-bg]", err));
}

export async function readBoundedJson(request, maxBytes = 2048) {
  const cl = parseInt(request.headers.get("content-length") || "", 10);
  if (Number.isFinite(cl) && cl > maxBytes) {
    return null;
  }
  let raw = "";
  if (request.body && typeof request.body.getReader === "function") {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          return null;
        }
        raw += decoder.decode(value, { stream: true });
      }
      raw += decoder.decode();
    } catch {
      return null;
    }
  } else {
    raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > maxBytes) {
      return null;
    }
  }
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
