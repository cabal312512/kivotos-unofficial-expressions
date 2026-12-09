/* Date-gated seasonal loader: skips fetching ~86 KB of Christmas scripts outside Dec 1–28. */
(() => {
  "use strict";
  const VER = "20261209-01";
  function shouldLoad(now) {
    try {
      const p = (new URLSearchParams(window.location.search).get("xmas") || "").toLowerCase();
      if (p === "0" || p === "false" || p === "off") return false;
      if (p === "1" || p === "true") return true;
    } catch (_) {}
    const mmdd = (now.getMonth() + 1) * 100 + now.getDate();
    return mmdd >= 1201 && mmdd <= 1228;
  }

  if (!shouldLoad(new Date())) return;

  const files = [
    `js/seasonal/christmas-sprites.js?v=${VER}`,
    `js/seasonal/christmas-sound.js?v=${VER}`,
    `js/seasonal/christmas-fx.js?v=${VER}`,
  ];
  for (const src of files) {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    document.head.appendChild(s);
  }
})();
