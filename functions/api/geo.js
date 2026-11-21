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
  try {
    const cf = context.request.cf || {};
    const country = (cf.country || "").toUpperCase();
    const acceptLang = (context.request.headers.get("accept-language") || "").toLowerCase();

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
        },
      }
    );
  }
}
