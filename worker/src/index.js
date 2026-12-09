import { handleDownloads } from "./downloads.js";
import { handleLikes } from "./likes.js";
import { handleDownloadProxy } from "./download.js";
import { handleGeo } from "./geo.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.protocol === "http:" && url.hostname.toLowerCase() === "ba-api.somethingnicehere.com") {
      return new Response(null, {
        status: 308,
        headers: {
          Location: `https://${url.host}${url.pathname}${url.search}`,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    switch (url.pathname) {
      case "/api/downloads":
        return handleDownloads(request, env, ctx);
      case "/api/likes":
        return handleLikes(request, env, ctx);
      case "/api/download":
        return handleDownloadProxy(request, env, ctx);
      case "/api/geo":
        return handleGeo(request, env, ctx);
      default:
        return new Response("Not found", {
          status: 404,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
          },
        });
    }
  },
};
