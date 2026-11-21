const PREVIEW_HOST_RE = /^[a-z0-9-]+\.kivotos-unofficial-expressions\.pages\.dev$/;
const ALLOWED_EXACT_HOSTS = new Set([
  "kivotos-unofficial-expressions.pages.dev",
  "somethingnicehere.com",
  "www.somethingnicehere.com",
  "localhost:8080",
  "127.0.0.1:8080",
]);

export function isAllowedHost(host) {
  const h = String(host || "").toLowerCase();
  return ALLOWED_EXACT_HOSTS.has(h) || PREVIEW_HOST_RE.test(h);
}

export function getAllowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return "";
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    const host = parsed.host.toLowerCase();
    const reqHost = new URL(request.url).host.toLowerCase();
    if (host === reqHost || isAllowedHost(host)) {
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
    headers.set("Vary", "Origin");
  }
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
    const refHost = new URL(ref).host.toLowerCase();
    const reqHost = new URL(request.url).host.toLowerCase();
    return refHost === reqHost || isAllowedHost(refHost);
  } catch {
    return false;
  }
}
