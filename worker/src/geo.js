import { jsonResponse, corsPreflightResponse, isAuthorizedOrigin } from "./cors.js";

const COUNTRY_TO_LANG = {
  CN: "zh_cn",
  TW: "zh_tw",
  HK: "zh_tw",
  MO: "zh_tw",
  JP: "jp",
  KR: "kr",
  ID: "id",
};

export async function handleGeo(request) {
  if (request.method === "OPTIONS") {
    return corsPreflightResponse(request, "GET, HEAD, OPTIONS");
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse(request, { ok: false, error: "Method not allowed" }, 405, "no-store", "GET, HEAD, OPTIONS");
  }

  if (!isAuthorizedOrigin(request, false)) {
    return jsonResponse(request, { ok: false, error: "Origin not allowed" }, 403, "no-store", "GET, HEAD, OPTIONS");
  }

  try {
    const reqUrl = new URL(request.url);
    for (const key of reqUrl.searchParams.keys()) {
      if (key !== "country") {
        return jsonResponse(request, { ok: false, error: "Invalid query" }, 400, "no-store", "GET, HEAD, OPTIONS");
      }
    }

    const cf = request.cf || {};
    const country = (cf.country || "").toUpperCase();
    const acceptLang = (request.headers.get("accept-language") || "").toLowerCase();

    let lang = null;
    if (!country || country === "XX" || country === "T1") {
      // Unknown / undetectable IP country defaults to English per site preference
      lang = "en";
    } else if (COUNTRY_TO_LANG[country]) {
      lang = COUNTRY_TO_LANG[country];
    } else if (country === "SG" || country === "MY") {
      lang = acceptLang.includes("zh") ? "zh_cn" : "en";
    } else {
      lang = "en";
    }

    const res = jsonResponse(
      request,
      {
        country: country && country !== "XX" && country !== "T1" ? country : null,
        lang,
        source: "cloudflare-cf",
      },
      200,
      "private, max-age=300",
      "GET, HEAD, OPTIONS"
    );
    res.headers.append("Vary", "Accept-Language");
    return res;
  } catch (err) {
    console.error("[geo] unhandled error:", err);
    const res = jsonResponse(
      request,
      {
        country: null,
        lang: "en",
        source: "cloudflare-fallback",
      },
      200,
      "private, max-age=300",
      "GET, HEAD, OPTIONS"
    );
    res.headers.append("Vary", "Accept-Language");
    return res;
  }
}
