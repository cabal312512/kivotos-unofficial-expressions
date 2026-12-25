/* Date-gated seasonal loader: skips fetching ~86 KB of Christmas scripts outside Dec 15–28. */
(() => {
  "use strict";
  const VER = "20261225-09";
  function getQueryFlags() {
    try {
      const qs = new URLSearchParams(window.location.search);
      return {
        xmas: (qs.get("xmas") || "").toLowerCase(),
        xmasday: (qs.get("xmasday") || "").toLowerCase(),
      };
    } catch (_) {
      return { xmas: "", xmasday: "" };
    }
  }

  function isChristmasDay(now) {
    const q = getQueryFlags();
    if (q.xmas === "0" || q.xmas === "false" || q.xmas === "off") return false;
    if (q.xmas === "25" || q.xmas === "day" || q.xmas === "card" || q.xmasday === "1" || q.xmasday === "true") {
      return true;
    }
    return now.getMonth() === 11 && (now.getDate() === 25 || now.getDate() === 26);
  }

  function shouldLoad(now) {
    const q = getQueryFlags();
    if (q.xmas === "0" || q.xmas === "false" || q.xmas === "off") return false;
    if (q.xmas === "1" || q.xmas === "true" || q.xmas === "25" || q.xmas === "day" || q.xmas === "card" || q.xmasday === "1" || q.xmasday === "true") {
      return true;
    }
    const mmdd = (now.getMonth() + 1) * 100 + now.getDate();
    return mmdd >= 1215 && mmdd <= 1228;
  }

  const now = new Date();
  if (!shouldLoad(now)) return;

  const files = [
    `js/seasonal/christmas-sprites.js?v=${VER}`,
    `js/seasonal/christmas-sound.js?v=${VER}`,
  ];
  if (isChristmasDay(now)) {
    files.push(`js/seasonal/christmas-card.js?v=${VER}`);
  }
  files.push(`js/seasonal/christmas-fx.js?v=${VER}`);
  for (const src of files) {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    document.head.appendChild(s);
  }
})();
