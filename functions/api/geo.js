// Cloudflare Pages Function — Edge IP Country to Language Detection
const COUNTRY_TO_LANG = {
  CN: "zh_cn",
  TW: "zh_tw",
  HK: "zh_tw",
  MO: "zh_tw",
  JP: "jp",
  KR: "kr",
};

export async function onRequest(context) {
  const { request } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Allow": "GET, HEAD, OPTIONS",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }

  try {
    const reqUrl = new URL(request.url);
    for (const key of reqUrl.searchParams.keys()) {
      if (key !== "country") {
        return new Response(JSON.stringify({ ok: false, error: "Invalid query" }), {
          status: 400,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
    }

    const cf = request.cf || {};
    const country = (cf.country || "").toUpperCase();
    const acceptLang = (request.headers.get("accept-language") || "").toLowerCase();

    let lang = null;
    if (!country || country === "XX" || country === "T1") {
      // Unknown / undetectable IP country defaults to Japanese per site preference
      lang = "jp";
    } else if (COUNTRY_TO_LANG[country]) {
      lang = COUNTRY_TO_LANG[country];
    } else if (country === "SG" || country === "MY") {
      lang = acceptLang.includes("zh") ? "zh_cn" : "en";
    } else {
      lang = "en";
    }

    return new Response(
      JSON.stringify({
        country: country && country !== "XX" && country !== "T1" ? country : null,
        lang,
        source: "cloudflare-cf",
      }),
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "private, max-age=300, s-maxage=3600",
          "Access-Control-Allow-Origin": "*",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({
        country: null,
        lang: "jp",
        source: "cloudflare-fallback",
      }),
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "private, max-age=300, s-maxage=3600",
          "Access-Control-Allow-Origin": "*",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  }
}
