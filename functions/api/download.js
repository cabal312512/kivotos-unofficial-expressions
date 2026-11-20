// Cloudflare Pages Function — Safe Read-Only Sprite Attachment Proxy for In-App WebViews
const SAFE_PATH_RE = /^CFID_\d+\/[A-Za-z0-9_-]+\/\d+\.webp$/;
const UPSTREAM_BASES = [
  "https://ba-cdn.somethingnicehere.com",
  "https://pub-dd7c68047288490aaed41bf7e8b16858.r2.dev",
  "https://cdn.jsdelivr.net/gh/cabal312512/kivotos-expressions-mirror@main",
  "https://raw.githubusercontent.com/cabal312512/kivotos-expressions-mirror/main",
  "https://cdn.jsdelivr.net/gh/ggg555ttt/MoeTalk@main/GameData/BLDA/CharFace",
  "https://raw.githubusercontent.com/ggg555ttt/MoeTalk/main/GameData/BLDA/CharFace",
];

function sanitizeDownloadName(rawName, fallbackName) {
  const cleaned = String(rawName || fallbackName)
    .replace(/[\r\n\x00-\x1f"\\;/]+/g, "_")
    .trim();
  const base = cleaned || fallbackName;
  return base.toLowerCase().endsWith(".webp") ? base : `${base}.webp`;
}

export async function onRequest(context) {
  const reqUrl = new URL(context.request.url);
  const relPath = (reqUrl.searchParams.get("path") || "").replace(/^\/+/, "");

  if (!SAFE_PATH_RE.test(relPath)) {
    return new Response("Invalid sprite path", { status: 400 });
  }

  const defaultName = relPath.split("/").pop() || "sprite.webp";
  const finalName = sanitizeDownloadName(reqUrl.searchParams.get("name"), defaultName);
  const asciiFallback = finalName.replace(/[^\x20-\x7e]+/g, "_") || defaultName;

  let upstream = null;
  for (const base of UPSTREAM_BASES) {
    try {
      const resp = await fetch(`${base}/${relPath}`, {
        headers: {
          "User-Agent": "KivotosArchive-DownloadProxy/1.0 (+https://kivotos-unofficial-expressions.pages.dev)",
          "Referer": "https://kivotos-unofficial-expressions.pages.dev/",
        },
      });
      if (resp.ok) {
        upstream = resp;
        break;
      }
    } catch {
      // Try next upstream mirror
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
