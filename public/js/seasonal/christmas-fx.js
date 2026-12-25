/* Kivotos Seasonal Module — Christmas Falling Snow & Interactive Exploding Items
 * Completely isolated from app.js & style.css. Safe to remove by deleting public/js/seasonal/
 * and the <script defer> lines in public/index.html.
 *
 * Active window (local date, inclusive): 12-15 ~ 12-28
 * Query overrides for preview: ?xmas=1 (preview on), ?xmas=force (bypass 1-day mute), ?xmas=0 (force off)
 */
(() => {
  "use strict";

  const MUTE_STORAGE_KEY = "kivotos_xmas_fx_mute_until";
  const MUTE_DURATION_MS = 24 * 60 * 60 * 1000;
  const MUTE_BTN_ID = "xmas-snow-mute-btn";
  const MUTE_STYLE_ID = "xmas-snow-mute-style";
  const MUTE_LABELS = {
    zh_cn: "关闭今日飘雪动画",
    zh_tw: "關閉今日飄雪動畫",
    en: "Hide snow animation for 24h",
    jp: "今日の雪エフェクトをオフ",
    kr: "오늘 눈 효과 끄기",
    id: "Matikan efek salju hari ini",
  };

  const CONFIG = {
    // Active Christmas window (local date, inclusive): Dec 15 – Dec 28
    startMonth: 12,
    startDay: 15,
    endMonth: 12,
    endDay: 28,
    // 3-phase choreography (starts 6s after site entry; long gentle snow-only ramp from off-screen top before stickers enter)
    startDelayMs: 6000,     // Wait 6s after entering the site before snowfall begins
    snowRampSec: 5.5,       // Gradual snow buildup (sparse -> lush) purely from above top edge
    itemsStartSec: 5.5,     // Phase 2 (5.5 -> 13.5s): Festive stickers softly join from above top edge
    itemsTaperStart: 13.5,
    itemsStopSec: 15.8,     // Phase 3a: Festive sticker spawn tapers smoothly to 0
    snowTaperStart: 14.5,   // Phase 3b: Snow spawn tapers smoothly to 0
    snowStopSec: 17.0,
    fadeStartSec: 18.5,     // Gentle fade tail for any remaining slow flakes
    fadeEndSec: 21.0,
    // Mobile haptic feedback on item pop (32ms crisp tap for Android motors; safe no-op on iOS Safari)
    hapticPopMs: 32,
    hapticCooldownMs: 55,
    // On Dec 25–26, launch snowfall smoothly after the user closes the entry greeting card
    christmasDayPostCardDelayMs: 900,
  };

  function isWithinChristmasWindow(now) {
    const cur = (now.getMonth() + 1) * 100 + now.getDate();
    const start = CONFIG.startMonth * 100 + CONFIG.startDay;
    const end = CONFIG.endMonth * 100 + CONFIG.endDay;
    return start <= end ? cur >= start && cur <= end : cur >= start || cur <= end;
  }

  function isChristmasDay(now) {
    try {
      const qs = new URLSearchParams(window.location.search);
      const p = (qs.get("xmas") || "").toLowerCase();
      if (p === "0" || p === "false" || p === "off") return false;
      if (p === "25" || p === "day" || p === "card") return true;
      const d = (qs.get("xmasday") || "").toLowerCase();
      if (d === "1" || d === "true") return true;
    } catch (_) {}
    const dt = now || new Date();
    return dt.getMonth() === 11 && (dt.getDate() === 25 || dt.getDate() === 26);
  }

  function isMuted() {
    try {
      const raw = window.localStorage.getItem(MUTE_STORAGE_KEY);
      if (!raw) return false;
      const until = Number(raw);
      if (!Number.isFinite(until) || Date.now() >= until) {
        window.localStorage.removeItem(MUTE_STORAGE_KEY);
        return false;
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function muteForOneDay() {
    const until = Date.now() + MUTE_DURATION_MS;
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, String(until));
    } catch (_) {}
    return until;
  }

  function clearMute() {
    try {
      window.localStorage.removeItem(MUTE_STORAGE_KEY);
    } catch (_) {}
  }

  function shouldAutoStart(now) {
    try {
      const qs = new URLSearchParams(window.location.search);
      const p = (qs.get("xmas") || "").toLowerCase();
      if (p === "0" || p === "false" || p === "off") return false;
      if (p === "force") return true;
      if (isMuted()) return false;
      if (p === "1" || p === "true" || p === "25" || p === "day" || p === "card") return true;
      const d = (qs.get("xmasday") || "").toLowerCase();
      if (d === "1" || d === "true") return true;
    } catch (_) {
      if (isMuted()) return false;
    }

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }

    return isWithinChristmasWindow(now || new Date());
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function isAndroidChrome() {
    try {
      const ua = navigator.userAgent || "";
      // Standalone Chrome on Android (excludes desktop, iOS, Firefox, and Android WebView "; wv)").
      return /Android/i.test(ua) && /Chrome\/\d+/i.test(ua) && !/;\s*wv\)/i.test(ua) && !/Firefox|FxiOS/i.test(ua);
    } catch (_) {
      return false;
    }
  }

  // Workaround for Chrome Android 60Hz Accelerated 2D canvas pipeline stalls:
  // force software 2D backing on both main canvas and pre-baked sprite canvases (Android Chrome only).
  const USE_SOFT_2D = isAndroidChrome();
  const SPRITE_BUILD_OPTS = USE_SOFT_2D ? { software: true } : undefined;

  function detectBudget() {
    const w = window.innerWidth || 1280;
    const coarse = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    const isMobile = w <= 1024 || coarse;
    const lowMem = typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 3;
    const lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;

    if (isMobile) {
      const lowTier = lowMem || lowCpu;
      const scale = lowTier ? 0.78 : 1;
      // Mobile-only tuning: larger crisp items (38-52px), ~25% slower fall than desktop,
      // and Little's-Law matched cap/rate so items flow evenly from 1.5s to 19.5s without gaps.
      return {
        isMobile: true,
        isLowTier: lowTier,
        useSoft2d: USE_SOFT_2D,
        maxSnow: Math.round(32 * scale),
        maxItems: Math.round(14 * scale),
        snowRate: 4.0 * scale,
        itemRate: 1.65 * scale,
        seedCount: Math.round(8 * scale),
        snowSize: [10, 22],
        itemSize: [38, 52],
        snowVyBase: [30, 62],
        snowVyDepth: [20, 44],
        itemVy: [54, 120],
        burstCount: lowTier ? 9 : 12,
        dprCap: lowTier ? 1.5 : 2.0,
        // 10.2ms caps 120Hz at exact 60fps (2:1) & 144Hz at 72fps to keep CPU/GPU upload light,
        // while staying 1:1 on both 90Hz (11.1ms) and 60Hz (16.7ms); low-tier stays capped ~30fps.
        minFrameMs: lowTier ? 26 : 10.2,
      };
    }

    // Desktop: exact 7383f60 visual density, speed, rotation & rhythm,
    // paired with 2.0x DPR cap + time-based <=60-72fps pacing for cool, silent GPU load.
    const scale = lowCpu ? 0.78 : 1;
    return {
      isMobile: false,
      isLowTier: lowCpu,
      useSoft2d: false,
      maxSnow: Math.round(72 * scale),
      maxItems: Math.round(24 * scale),
      snowRate: 16.0 * scale,
      itemRate: 4.8 * scale,
      seedCount: Math.round(14 * scale),
      snowSize: [12, 30],
      itemSize: [38, 54],
      snowVyBase: [40, 82],
      snowVyDepth: [28, 62],
      itemVy: [68, 168],
      burstCount: 22,
      dprCap: 2.0,
      minFrameMs: 12.8,
    };
  }

  // Runtime state
  let canvas = null;
  let ctx = null;
  let snowSprites = null;
  let itemSprites = null;
  let modalOverlays = null;
  let itemBag = [];
  let budget = null;
  let viewW = 0;
  let viewH = 0;
  let dpr = 1;

  let running = false;
  let rafId = 0;
  let bootDelayTimer = 0;
  let lastTs = 0;
  let elapsedSec = 0;
  let snowSpawnCarry = 0;
  let itemSpawnCarry = 0;
  let explodedCount = 0;
  let fireworkCount = 0;
  let lastBeatFired = -1;
  let lastBeatZone = -1;
  let cascadeActive = false;
  let lastVibrateAt = 0;

  let isScrolling = false;
  let scrollResumeTimer = 0;
  let resizeTimer = 0;
  let suppressClickUntil = 0;
  let suppressClickX = 0;
  let suppressClickY = 0;

  const snow = [];
  const items = [];
  const bursts = [];

  function isModalOpen() {
    if (!modalOverlays) return false;
    for (let i = 0; i < modalOverlays.length; i++) {
      if (!modalOverlays[i].classList.contains("hidden")) return true;
    }
    return false;
  }

  function triggerHapticPop(e) {
    if (!budget || !budget.isMobile) return;
    if (e && e.pointerType === "mouse") return;
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
    const now = performance.now();
    if (now - lastVibrateAt < CONFIG.hapticCooldownMs) return;
    lastVibrateAt = now;
    try {
      navigator.vibrate(CONFIG.hapticPopMs);
    } catch (_) {}
  }

  function nextItemSprite() {
    if (!itemBag.length) {
      itemBag = itemSprites.slice();
      for (let i = itemBag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = itemBag[i];
        itemBag[i] = itemBag[j];
        itemBag[j] = tmp;
      }
    }
    return itemBag.pop();
  }

  function spawnSnowflake() {
    const size = rand(budget.snowSize[0], budget.snowSize[1]);
    const depth = (size - budget.snowSize[0]) / Math.max(1, budget.snowSize[1] - budget.snowSize[0]);
    const vy =
      rand(budget.snowVyBase[0], budget.snowVyBase[1]) +
      depth * rand(budget.snowVyDepth[0], budget.snowVyDepth[1]);
    snow.push({
      sprite: snowSprites[Math.floor(Math.random() * snowSprites.length)],
      x: rand(-12, viewW + 12),
      // Strictly off-screen above the top edge so every flake drifts naturally into view
      y: -size * 1.15 - rand(4, 22),
      size,
      vy,
      vx: rand(-16, 16),
      swayAmp: rand(8, 26),
      swayFreq: rand(0.8, 2.1),
      swayPhase: rand(0, Math.PI * 2),
      rot: rand(0, Math.PI * 2),
      vrot: rand(-1.2, 1.2),
      alpha: rand(0.74, 0.98),
      age: 0,
    });
  }

  function pickUniformNonOverlappingX(minX, maxX, size) {
    // Pure uniform random across full width; only retries if literally overlapping an item still entering at top
    let x = rand(minX, maxX);
    const minDist = size * 0.85;
    for (let attempt = 0; attempt < 4; attempt++) {
      let overlap = false;
      for (let i = 0; i < items.length; i++) {
        if (items[i].y < size && Math.abs(items[i].x - x) < minDist) {
          overlap = true;
          break;
        }
      }
      if (!overlap) return x;
      x = rand(minX, maxX);
    }
    return x;
  }

  function spawnItem() {
    if (!ensureItemSpritesReady()) return;
    const sprite = nextItemSprite();
    const size = rand(budget.itemSize[0], budget.itemSize[1]);
    const margin = Math.max(28, size * 0.7);
    const minX = margin;
    const maxX = Math.max(margin + 10, viewW - margin);
    items.push({
      sprite,
      x: pickUniformNonOverlappingX(minX, maxX, size),
      y: -size - rand(6, 26),
      size,
      vy: rand(budget.itemVy[0], budget.itemVy[1]),
      vx: rand(-22, 22),
      swayAmp: rand(10, 32),
      swayFreq: rand(1.0, 2.4),
      swayPhase: rand(0, Math.PI * 2),
      rot: rand(-0.32, 0.32),
      vrot: rand(-1.25, 1.25),
      age: 0,
    });
  }

  function spawnBurst(x, y, palette, baseSize, customCount) {
    const particles = [];
    const count = customCount || budget.burstCount;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.22, 0.22);
      const speed = rand(95, 295) * (budget.isMobile ? 0.85 : 1);
      const kindRoll = Math.random();
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(25, 85),
        size: rand(3.2, 7.6),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-9, 9),
        color: palette[i % palette.length],
        kind: kindRoll < 0.45 ? "star" : kindRoll < 0.8 ? "diamond" : "dot",
        life: 0,
        maxLife: rand(0.42, 0.78),
      });
    }
    bursts.push({
      x,
      y,
      ringColor: palette[0] || "#fbbf24",
      ringRadius: baseSize * 0.25,
      ringMax: baseSize * 1.48,
      life: 0,
      maxLife: 0.78,
      particles,
    });
  }

  const FIREWORK_PALETTES = [
    ["#ef4444", "#fbbf24", "#ffffff", "#fda4af"],
    ["#38bdf8", "#fbbf24", "#ffffff", "#bae6fd"],
    ["#22c55e", "#facc15", "#ffffff", "#ef4444"],
    ["#f43f5e", "#f59e0b", "#38bdf8", "#ffffff"],
  ];

  function spawnCelebrationFirework(kind) {
    if (!running || document.hidden || isScrolling || isModalOpen() || !viewW || !viewH) return;
    const baseSize = budget.isMobile ? 46 : 58;
    const pal = FIREWORK_PALETTES[fireworkCount % FIREWORK_PALETTES.length];
    fireworkCount += 1;

    if (kind === "intro_left") {
      spawnBurst(viewW * rand(0.22, 0.38), viewH * rand(0.2, 0.36), pal, baseSize);
    } else if (kind === "intro_right") {
      spawnBurst(viewW * rand(0.62, 0.78), viewH * rand(0.18, 0.34), pal, baseSize);
    } else if (kind === "finale_grand") {
      const pal2 = FIREWORK_PALETTES[(fireworkCount + 1) % FIREWORK_PALETTES.length];
      const pal3 = FIREWORK_PALETTES[(fireworkCount + 2) % FIREWORK_PALETTES.length];
      spawnBurst(viewW * rand(0.2, 0.34), viewH * rand(0.2, 0.34), pal, baseSize * 1.12);
      spawnBurst(viewW * rand(0.66, 0.8), viewH * rand(0.2, 0.34), pal2, baseSize * 1.12);
      if (!budget.isMobile) {
        spawnBurst(viewW * rand(0.44, 0.56), viewH * rand(0.14, 0.26), pal3, baseSize * 1.18);
      }
    } else {
      const x = viewW * rand(0.14, 0.86);
      const y = viewH * rand(0.14, 0.62);
      spawnBurst(x, y, pal, baseSize * rand(0.84, 1.1));
    }
  }

  function spawnBeatFirework(beatInfo) {
    if (!running || document.hidden || isScrolling || isModalOpen() || !viewW || !viewH) return;
    const maxConcurrent = budget.isMobile ? (budget.isLowTier ? 4 : 6) : 10;
    if (bursts.length >= maxConcurrent) return;

    const { beatInBar, barIndex } = beatInfo;
    // 2/4 musical meter: 2 beats per bar (beatInBar 0 = downbeat "Jin-gle", 1 = upbeat "bells!")
    const isDownbeat = beatInBar === 0;
    const isPhraseAccent = isDownbeat && barIndex % 4 === 0;

    const baseSize = budget.isMobile ? 45 : 58;
    const normParticles = budget.isMobile ? (budget.isLowTier ? 7 : 10) : 16;
    const accentParticles = budget.isMobile ? (budget.isLowTier ? 9 : 11) : 18;

    // Pick contrasting palettes per burst so simultaneous explosions read vividly
    const palA = FIREWORK_PALETTES[fireworkCount % FIREWORK_PALETTES.length];
    const palB = FIREWORK_PALETTES[(fireworkCount + 1) % FIREWORK_PALETTES.length];
    const palC = FIREWORK_PALETTES[(fireworkCount + 2) % FIREWORK_PALETTES.length];

    if (isPhraseAccent && !budget.isMobile && bursts.length + 3 <= maxConcurrent) {
      // Every 4-bar musical phrase start: grand 3-point concurrent fan (left + high-center + right)
      fireworkCount += 3;
      spawnBurst(viewW * rand(0.14, 0.30), viewH * rand(0.20, 0.42), palA, baseSize * 1.06, accentParticles);
      spawnBurst(viewW * rand(0.43, 0.57), viewH * rand(0.13, 0.30), palB, baseSize * 1.14, accentParticles);
      spawnBurst(viewW * rand(0.70, 0.86), viewH * rand(0.20, 0.42), palC, baseSize * 1.06, accentParticles);
      lastBeatZone = 1;
      return;
    }

    if (isDownbeat && bursts.length + 2 <= maxConcurrent) {
      // Beat 1 of every 2/4 bar: twin simultaneous bursts on opposite sides of the viewport
      fireworkCount += 2;
      const leftHigh = (barIndex & 1) === 0;
      spawnBurst(
        viewW * rand(0.14, 0.40),
        viewH * (leftHigh ? rand(0.15, 0.36) : rand(0.36, 0.58)),
        palA,
        baseSize * rand(0.96, 1.08),
        accentParticles
      );
      spawnBurst(
        viewW * rand(0.60, 0.86),
        viewH * (leftHigh ? rand(0.34, 0.58) : rand(0.15, 0.36)),
        palB,
        baseSize * rand(0.96, 1.08),
        accentParticles
      );
      lastBeatZone = -1;
      return;
    }

    if (!budget.isLowTier && bursts.length + 2 <= maxConcurrent) {
      // Beat 2 of every 2/4 bar: twin concurrent diagonal bursts (reversed height vs Beat 1)
      fireworkCount += 2;
      const flip = (barIndex & 1) === 1;
      spawnBurst(
        viewW * rand(0.16, 0.44),
        viewH * (flip ? rand(0.18, 0.38) : rand(0.34, 0.56)),
        palA,
        baseSize * rand(0.86, 1.0),
        normParticles
      );
      spawnBurst(
        viewW * rand(0.56, 0.84),
        viewH * (flip ? rand(0.34, 0.56) : rand(0.18, 0.38)),
        palB,
        baseSize * rand(0.86, 1.0),
        normParticles
      );
      lastBeatZone = -1;
      return;
    }

    // Low-tier mobile fallback on Beat 2: crisp rotating burst across Left / Center / Right sky bands
    let zone = Math.floor(Math.random() * 3);
    if (zone === lastBeatZone) zone = (zone + 1 + Math.floor(Math.random() * 2)) % 3;
    lastBeatZone = zone;

    const xMin = zone === 0 ? 0.13 : zone === 1 ? 0.38 : 0.65;
    const xMax = zone === 0 ? 0.35 : zone === 1 ? 0.62 : 0.87;
    fireworkCount += 1;
    spawnBurst(
      viewW * rand(xMin, xMax),
      viewH * rand(0.15, 0.58),
      palA,
      baseSize * rand(0.84, 1.0),
      normParticles
    );
  }

  function triggerCascadePopAll() {
    if (!running) return;
    cascadeActive = true;
    // Stop spawning new items right as the concert finishes, while snow gently finishes fading out
    if (elapsedSec < CONFIG.itemsStopSec) {
      elapsedSec = CONFIG.itemsStopSec;
    }
    if (!items.length) return;
    // Shuffle order so all remaining items burst immediately in a tight, slightly staggered popcorn wave (~0.75s)
    const order = items.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    const stepSec = Math.min(0.055, 0.72 / Math.max(1, order.length));
    for (let k = 0; k < order.length; k++) {
      items[order[k]].cascadePopAt = elapsedSec + 0.015 + k * stepSec + rand(0, 0.02);
    }
  }

  function applyCanvasSize(force) {
    if (!canvas) return;
    const nextW = window.innerWidth || 1280;
    const nextH = window.innerHeight || 800;
    // Ignore minor vertical-only jitter from mobile URL bar show/hide to prevent GPU texture reallocation
    if (!force && budget && budget.isMobile && nextW === viewW && Math.abs(nextH - viewH) < 130) {
      return;
    }
    budget = detectBudget();
    viewW = nextW;
    viewH = nextH;
    dpr = Math.min(window.devicePixelRatio || 1, budget.dprCap);
    canvas.width = Math.max(1, Math.round(viewW * dpr));
    canvas.height = Math.max(1, Math.round(viewH * dpr));
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      // On CPU software canvas, "medium" uses fast SIMD bilinear (~3x faster than 16-tap "high" bicubic).
      ctx.imageSmoothingQuality = USE_SOFT_2D ? "medium" : "high";
    }
  }

  function onResize() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0;
      applyCanvasSize(false);
    }, 150);
  }

  function onPointerDown(e) {
    if (!running || muteDismissing || !items.length || isModalOpen()) return;
    if (typeof e.button === "number" && e.button !== 0) return;
    if (e.target && typeof e.target.closest === "function" && e.target.closest("#" + MUTE_BTN_ID)) return;

    const px = e.clientX;
    const py = e.clientY;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      const hitR = it.size * 0.56 + 10;
      const dx = px - it.x;
      const dy = py - it.y;
      if (dx * dx + dy * dy <= hitR * hitR) {
        items.splice(i, 1);
        explodedCount += 1;
        spawnBurst(it.x, it.y, it.sprite.palette, it.size);
        triggerHapticPop(e);
        if (window.KivotosChristmasSound) {
          window.KivotosChristmasSound.playPop(it.sprite.id);
        }
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntil = performance.now() + 360;
        suppressClickX = px;
        suppressClickY = py;
        return;
      }
    }
  }

  function onClickCapture(e) {
    if (performance.now() <= suppressClickUntil) {
      const dx = e.clientX - suppressClickX;
      const dy = e.clientY - suppressClickY;
      if (dx * dx + dy * dy <= 900) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntil = 0;
      }
    }
  }

  function onScroll() {
    isScrolling = true;
    if (scrollResumeTimer) window.clearTimeout(scrollResumeTimer);
    scrollResumeTimer = window.setTimeout(() => {
      isScrolling = false;
      lastTs = 0;
    }, 130);
  }

  function onVisibilityChange() {
    if (!running) return;
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (window.KivotosChristmasSound && window.KivotosChristmasSound.onVisibilityHidden) {
        window.KivotosChristmasSound.onVisibilityHidden();
      }
      lastTs = 0;
    } else if (!rafId) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function drawStar(c, r) {
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(0, 0, r, 0);
    c.quadraticCurveTo(0, 0, 0, r);
    c.quadraticCurveTo(0, 0, -r, 0);
    c.quadraticCurveTo(0, 0, 0, -r);
    c.closePath();
    c.fill();
  }

  function getPhaseName() {
    if (!running) return "stopped";
    if (elapsedSec < CONFIG.itemsStartSec) return "snow_intro";
    if (elapsedSec < CONFIG.itemsTaperStart) return "festive_peak";
    if (elapsedSec < CONFIG.snowStopSec) return "tapering";
    return "draining";
  }

  function step(dt, clockDt) {
    elapsedSec += clockDt;

    // Snow spawn multiplier: slow organic ease-in (0 -> 5.5s: sparse -> lush), steady, smooth taper
    let snowMult = 0;
    if (elapsedSec < CONFIG.snowStopSec) {
      const p = clamp01(elapsedSec / CONFIG.snowRampSec);
      const rampIn = 0.08 + 0.92 * (p * p);
      const rampOut =
        elapsedSec > CONFIG.snowTaperStart
          ? 1 - clamp01((elapsedSec - CONFIG.snowTaperStart) / (CONFIG.snowStopSec - CONFIG.snowTaperStart))
          : 1;
      snowMult = rampIn * rampOut;
    }

    // Item spawn multiplier: enters smoothly after snow builds up (5.5s), eases in over 2.2s, tapers smoothly out
    let itemMult = 0;
    if (elapsedSec >= CONFIG.itemsStartSec && elapsedSec < CONFIG.itemsStopSec) {
      const ip = clamp01((elapsedSec - CONFIG.itemsStartSec) / 2.2);
      const rampIn = 0.18 + 0.82 * (ip * ip);
      const rampOut =
        elapsedSec > CONFIG.itemsTaperStart
          ? 1 - clamp01((elapsedSec - CONFIG.itemsTaperStart) / (CONFIG.itemsStopSec - CONFIG.itemsTaperStart))
          : 1;
      itemMult = rampIn * rampOut;
    }

    if (snowMult > 0 && snow.length < budget.maxSnow) {
      snowSpawnCarry = Math.min(3, snowSpawnCarry + clockDt * budget.snowRate * snowMult);
      while (snowSpawnCarry >= 1 && snow.length < budget.maxSnow) {
        snowSpawnCarry -= 1;
        spawnSnowflake();
      }
    }

    if (itemMult > 0 && items.length < budget.maxItems) {
      itemSpawnCarry = Math.min(2, itemSpawnCarry + clockDt * budget.itemRate * itemMult);
      while (itemSpawnCarry >= 1 && items.length < budget.maxItems) {
        itemSpawnCarry -= 1;
        spawnItem();
      }
    }

    // Update snowflakes (O(1) swap-and-pop removal)
    for (let i = snow.length - 1; i >= 0; i--) {
      const f = snow[i];
      f.age += dt;
      f.y += f.vy * dt;
      f.x += (f.vx + Math.sin(f.age * f.swayFreq + f.swayPhase) * f.swayAmp) * dt;
      f.rot += f.vrot * dt;
      if (f.y > viewH + f.size + 12 || f.x < -f.size - 40 || f.x > viewW + f.size + 40) {
        const last = snow.pop();
        if (i < snow.length) snow[i] = last;
      }
    }

    // Update festive items (including staggered end-of-concert cascading bursts)
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.age += dt;
      it.y += it.vy * dt;
      it.x += (it.vx + Math.sin(it.age * it.swayFreq + it.swayPhase) * it.swayAmp) * dt;
      it.rot += it.vrot * dt;
      if (it.cascadePopAt && elapsedSec >= it.cascadePopAt) {
        items.splice(i, 1);
        fireworkCount += 1;
        spawnBurst(it.x, it.y, it.sprite.palette, it.size * 1.04, Math.max(7, Math.round(budget.burstCount * 0.72)));
        if (window.KivotosChristmasSound && window.KivotosChristmasSound.playCascadePop) {
          window.KivotosChristmasSound.playCascadePop();
        }
        continue;
      }
      if (it.y > viewH + it.size + 16 || it.x < -it.size - 50 || it.x > viewW + it.size + 50) {
        items.splice(i, 1);
      }
    }

    // Update explosion bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life += dt;
      let alive = 0;
      for (let j = 0; j < b.particles.length; j++) {
        const p = b.particles[j];
        p.life += dt;
        if (p.life < p.maxLife) {
          alive += 1;
          p.vy += 320 * dt;
          p.vx *= 1 - 1.9 * dt;
          p.vy *= 1 - 0.9 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
        }
      }
      if (b.life >= b.maxLife && alive === 0) {
        bursts.splice(i, 1);
      }
    }
  }

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, viewW, viewH);

    // Global gentle fade tail after fadeStartSec
    let tailFade = 1;
    if (elapsedSec > CONFIG.fadeStartSec) {
      tailFade = 1 - clamp01((elapsedSec - CONFIG.fadeStartSec) / (CONFIG.fadeEndSec - CONFIG.fadeStartSec));
    }

    // 1. Snowflakes (direct setTransform — zero ctx.save/restore state cloning per particle)
    if (tailFade > 0.01) {
      for (let i = 0; i < snow.length; i++) {
        const f = snow[i];
        const a = f.alpha * tailFade;
        if (a <= 0.01) continue;
        const c = Math.cos(f.rot) * dpr;
        const s = Math.sin(f.rot) * dpr;
        const half = f.size * 0.5;
        ctx.globalAlpha = a;
        ctx.setTransform(c, s, -s, c, f.x * dpr, f.y * dpr);
        ctx.drawImage(f.sprite, -half, -half, f.size, f.size);
      }

      // 2. Interactive festive items (foreground layer)
      if (items.length) {
        ctx.globalAlpha = tailFade;
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const enterScale = it.age < 0.25 ? 0.72 + (it.age / 0.25) * 0.28 : 1;
          const drawSize = it.size * enterScale;
          const half = drawSize * 0.5;
          const c = Math.cos(it.rot) * dpr;
          const s = Math.sin(it.rot) * dpr;
          ctx.setTransform(c, s, -s, c, it.x * dpr, it.y * dpr);
          ctx.drawImage(it.sprite.canvas, -half, -half, drawSize, drawSize);
        }
      }
    }

    // 3. Click explosion VFX (always stays full brightness even during tail fade)
    if (bursts.length) {
      for (let i = 0; i < bursts.length; i++) {
        const b = bursts[i];
        const ringProgress = clamp01(b.life / 0.34);
        if (ringProgress < 1) {
          const ease = 1 - Math.pow(1 - ringProgress, 3);
          const radius = b.ringRadius + (b.ringMax - b.ringRadius) * ease;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.globalAlpha = (1 - ringProgress) * 0.82;
          ctx.strokeStyle = b.ringColor;
          ctx.lineWidth = Math.max(1.2, 3.6 * (1 - ringProgress));
          ctx.beginPath();
          ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
          ctx.stroke();
          if (ringProgress < 0.45) {
            ctx.globalAlpha = (1 - ringProgress / 0.45) * 0.75;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(b.x, b.y, radius * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        let hasIdentityDotTransform = false;
        for (let j = 0; j < b.particles.length; j++) {
          const p = b.particles[j];
          if (p.life >= p.maxLife) continue;
          const progress = p.life / p.maxLife;
          const sc = 1 - progress * 0.35;
          ctx.globalAlpha = 1 - progress * progress;
          ctx.fillStyle = p.color;
          if (p.kind === "dot") {
            if (!hasIdentityDotTransform) {
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              hasIdentityDotTransform = true;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.55 * sc, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
          hasIdentityDotTransform = false;
          const c = Math.cos(p.rot) * dpr;
          const s = Math.sin(p.rot) * dpr;
          ctx.setTransform(c, s, -s, c, p.x * dpr, p.y * dpr);
          if (p.kind === "star") {
            drawStar(ctx, p.size * sc);
          } else {
            const sz = p.size * 0.72 * sc;
            ctx.fillRect(-sz, -sz * 0.65, sz * 2, sz * 1.3);
          }
        }
      }
    }
  }

  let modalObserver = null;
  let itemBakeTimer = 0;

  function ensureItemSpritesReady() {
    if (!itemSprites && window.KivotosChristmasSprites) {
      itemSprites = window.KivotosChristmasSprites.buildItemSprites(SPRITE_BUILD_OPTS);
    }
    return itemSprites;
  }

  function syncModalRafState() {
    if (!running) return;
    if (document.hidden || isModalOpen()) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    } else if (!rafId) {
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function tick(ts) {
    if (!running) return;
    if (document.hidden || isModalOpen()) {
      rafId = 0;
      lastTs = 0;
      return;
    }
    rafId = window.requestAnimationFrame(tick);

    if (isScrolling) {
      lastTs = 0;
      return;
    }

    // Time-based high-refresh cap (desktop & low-tier mobile); standard mobile renders 1:1 on every VSync.
    if (budget.minFrameMs > 0 && lastTs && ts > lastTs && ts - lastTs < budget.minFrameMs) {
      return;
    }

    const rawDt = lastTs ? Math.max(0.001, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    // Cap visual step at 50ms (smooth against GC hiccups) while timeline tracks real wall-clock so throttled runs end promptly
    const dt = Math.min(0.05, rawDt);
    const clockDt = Math.min(0.5, rawDt);

    const sound = window.KivotosChristmasSound;
    const finaleActive = !!(sound && sound.isFinalePlaying && sound.isFinalePlaying());
    const openingActive = !!(sound && sound.isActivelyPlayingOpening && sound.isActivelyPlayingOpening());

    step(dt, clockDt);

    // Keep snow & Christmas items falling continuously while the full concert is playing
    // (or while the user is actively popping through the 6 opening phrases), then smoothly
    // release the timeline once the end-of-concert cascade begins!
    if ((finaleActive || openingActive) && !cascadeActive) {
      if (elapsedSec > CONFIG.itemsTaperStart - 0.5) {
        elapsedSec = CONFIG.itemsTaperStart - 0.5;
      }
    }

    // Audio-clock-locked beat fireworks during the auto-concert:
    // Reads the live Web Audio hardware clock directly (never drifts if modals open or page scrolls!).
    // If beats were skipped while paused (modal open / scrolling), fast-forwards cleanly without
    // firing stale off-beat bursts, then snaps right back onto the very next exact beat!
    if (finaleActive && !cascadeActive) {
      const beatInfo = sound && sound.getFinaleBeatInfo ? sound.getFinaleBeatInfo() : null;
      if (beatInfo && beatInfo.beatIndex > lastBeatFired) {
        if (beatInfo.frac <= 0.16) {
          spawnBeatFirework(beatInfo);
        }
        lastBeatFired = beatInfo.beatIndex;
      }
    } else {
      lastBeatFired = -1;
    }

    render();

    let hasPendingCascade = false;
    for (let i = 0; i < items.length; i++) {
      if (items[i].cascadePopAt) {
        hasPendingCascade = true;
        break;
      }
    }

    const finishedDrain =
      !finaleActive &&
      !openingActive &&
      !hasPendingCascade &&
      elapsedSec >= CONFIG.snowStopSec &&
      bursts.length === 0 &&
      ((snow.length === 0 && items.length === 0) || elapsedSec >= CONFIG.fadeEndSec);

    if (finishedDrain) {
      stop();
    }
  }

  let muteBtn = null;
  let muteStyleEl = null;
  let muteCdnResizeObs = null;
  let muteLangObs = null;
  let muteDismissing = false;
  let muteDismissTimer = 0;
  let muteRemoveTimer = 0;

  function detectMuteLang() {
    const raw = (document.documentElement.getAttribute("lang") || navigator.language || "en")
      .trim()
      .toLowerCase()
      .replace(/_/g, "-");
    if (raw === "zh-tw" || raw === "zh-hk" || raw === "zh-mo" || raw.startsWith("zh-hant")) return "zh_tw";
    if (raw.startsWith("zh")) return "zh_cn";
    if (raw === "jp" || raw.startsWith("ja")) return "jp";
    if (raw === "kr" || raw.startsWith("ko")) return "kr";
    if (raw === "id" || raw.startsWith("id-") || raw === "in" || raw.startsWith("in-")) return "id";
    return "en";
  }

  function syncMuteButtonLabel() {
    if (!muteBtn) return;
    const text = MUTE_LABELS[detectMuteLang()] || MUTE_LABELS.en;
    muteBtn.setAttribute("aria-label", text);
    muteBtn.setAttribute("title", text);
  }

  function syncMuteBtnMobileOffset() {
    if (!muteBtn) return;
    const cdnBtn = document.getElementById("cdn-trigger-btn");
    if (!cdnBtn) return;
    const w = cdnBtn.offsetWidth;
    if (w > 0) {
      muteBtn.style.setProperty("--xmas-cdn-w", w + "px");
    }
  }

  function injectMuteStyles() {
    if (document.getElementById(MUTE_STYLE_ID)) {
      muteStyleEl = document.getElementById(MUTE_STYLE_ID);
      return;
    }
    const style = document.createElement("style");
    style.id = MUTE_STYLE_ID;
    style.textContent = `
      .xmas-snow-mute-btn {
        position: relative;
        flex: 0 0 auto;
        margin-right: auto;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 1px solid rgba(56, 166, 244, 0.36);
        border-radius: 9px;
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(235, 247, 255, 0.9) 100%);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.96),
          0 2px 7px -2px rgba(14, 165, 233, 0.24);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;
        color: #0ea5e9;
        -webkit-tap-highlight-color: transparent;
        animation: xmasMuteEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        transition:
          transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1),
          border-color 0.2s ease,
          box-shadow 0.22s ease,
          background 0.2s ease,
          opacity 0.26s ease;
      }

      /* One-shot porcelain frost sheen on entrance (0 idle GPU cost) */
      .xmas-snow-mute-btn::before {
        content: "";
        position: absolute;
        inset: -2px;
        pointer-events: none;
        background: linear-gradient(
          118deg,
          transparent 30%,
          rgba(255, 255, 255, 0.88) 48%,
          rgba(125, 211, 252, 0.28) 54%,
          transparent 70%
        );
        transform: translate3d(-130%, 0, 0);
        animation: xmasMuteSheen 0.56s cubic-bezier(0.22, 1, 0.36, 1) 0.1s 1 both;
      }

      /* Frost burst ring on click-dismiss */
      .xmas-snow-mute-btn::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        border: 1.5px solid rgba(0, 174, 239, 0.72);
        pointer-events: none;
        opacity: 0;
        transform: scale(0.86);
      }

      .xmas-snow-mute-btn svg {
        width: 19px;
        height: 19px;
        display: block;
        overflow: visible;
      }

      .xmas-mute-flake {
        transform-origin: 12px 12px;
        animation: xmasMuteFlakeIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        transition: transform 0.36s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.22s ease;
      }

      .xmas-mute-slash-bg,
      .xmas-mute-slash {
        stroke-dasharray: 24;
        stroke-dashoffset: 0;
        animation: xmasMuteSlashDraw 0.34s cubic-bezier(0.22, 1, 0.36, 1) 0.18s backwards;
        transition: stroke 0.2s ease, transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
        transform-origin: 12px 12px;
      }

      .xmas-snow-mute-btn:hover {
        transform: translateY(-1px);
        border-color: rgba(0, 174, 239, 0.72);
        background: linear-gradient(155deg, #ffffff 0%, #e4f5ff 100%);
        box-shadow:
          inset 0 1px 0 #ffffff,
          0 4px 12px -2px rgba(0, 174, 239, 0.36);
      }

      .xmas-snow-mute-btn:hover .xmas-mute-flake {
        transform: rotate(30deg) scale(0.96);
        opacity: 0.74;
      }

      .xmas-snow-mute-btn:hover .xmas-mute-slash {
        stroke: #0077cc;
        transform: scale(1.04);
      }

      .xmas-snow-mute-btn:active {
        transform: scale(0.9);
      }

      .xmas-snow-mute-btn:focus-visible {
        outline: 2px solid #00aeef;
        outline-offset: 2px;
      }

      .xmas-snow-mute-btn.is-dismissing {
        pointer-events: none;
        overflow: visible;
        animation: xmasMuteDismiss 0.34s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }

      .xmas-snow-mute-btn.is-dismissing::after {
        animation: xmasMuteRing 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      .xmas-snow-mute-btn.is-dismissing .xmas-mute-flake {
        transform: rotate(65deg) scale(0.45);
        opacity: 0;
      }

      .xmas-snow-mute-btn.is-exiting {
        pointer-events: none;
        opacity: 0;
        transform: scale(0.76);
      }

      @keyframes xmasMuteEnter {
        0% {
          opacity: 0;
          transform: scale(0.68) translateY(-2px);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }

      @keyframes xmasMuteFlakeIn {
        0% {
          opacity: 0.2;
          transform: rotate(-38deg) scale(0.72);
        }
        100% {
          opacity: 1;
          transform: rotate(0deg) scale(1);
        }
      }

      @keyframes xmasMuteSlashDraw {
        0% {
          stroke-dashoffset: 24;
        }
        100% {
          stroke-dashoffset: 0;
        }
      }

      @keyframes xmasMuteSheen {
        0% {
          transform: translate3d(-130%, 0, 0);
        }
        100% {
          transform: translate3d(130%, 0, 0);
        }
      }

      @keyframes xmasMuteDismiss {
        0% {
          opacity: 1;
          transform: scale(0.92);
        }
        40% {
          opacity: 0.92;
          transform: scale(1.04);
        }
        100% {
          opacity: 0;
          transform: scale(0.64);
        }
      }

      @keyframes xmasMuteRing {
        0% {
          opacity: 0.78;
          transform: scale(0.88);
        }
        100% {
          opacity: 0;
          transform: scale(1.48);
        }
      }

      @media (min-width: 761px) and (max-width: 1200px) {
        .xmas-snow-mute-btn {
          width: 26px;
          height: 26px;
          border-radius: 8px;
          margin-right: 0;
        }
        .xmas-snow-mute-btn svg {
          width: 17px;
          height: 17px;
        }
      }

      @media (max-width: 640px) {
        .xmas-snow-mute-btn {
          grid-column: 1 / 4;
          grid-row: 2;
          justify-self: end;
          margin-right: calc(var(--xmas-cdn-w, 138px) + 7px);
          width: 30px;
          height: 30px;
          border-radius: 9px;
          z-index: 2;
        }
        .xmas-snow-mute-btn:hover {
          transform: none;
        }
      }
    `;
    document.head.appendChild(style);
    muteStyleEl = style;
  }

  function mountMuteButton() {
    if (muteRemoveTimer) {
      window.clearTimeout(muteRemoveTimer);
      muteRemoveTimer = 0;
    }
    if (muteBtn && muteBtn.parentNode) {
      muteBtn.classList.remove("is-dismissing", "is-exiting");
      syncMuteBtnMobileOffset();
      syncMuteButtonLabel();
      return;
    }
    const navInner = document.querySelector(".top-nav .nav-inner");
    const brandCluster = navInner && navInner.querySelector(".brand-cluster");
    if (!navInner || !brandCluster) return;

    injectMuteStyles();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = MUTE_BTN_ID;
    btn.className = "xmas-snow-mute-btn";
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<g class="xmas-mute-flake" stroke="#0ea5e9" stroke-linecap="round" stroke-linejoin="round">' +
          '<g stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<g transform="rotate(60 12 12)" stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<g transform="rotate(120 12 12)" stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<g transform="rotate(180 12 12)" stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<g transform="rotate(240 12 12)" stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<g transform="rotate(300 12 12)" stroke-width="1.45">' +
            '<line x1="12" y1="3.7" x2="12" y2="9.7" />' +
            '<path d="M10.15 5.25 L12 6.85 L13.85 5.25" stroke-width="1.28" />' +
          '</g>' +
          '<polygon points="12,9.75 13.95,10.88 13.95,13.12 12,14.25 10.05,13.12 10.05,10.88" fill="#e0f4ff" stroke="#0284c7" stroke-width="1.22" />' +
        '</g>' +
        '<line class="xmas-mute-slash-bg" x1="4.4" y1="4.4" x2="19.6" y2="19.6" stroke="#f4faff" stroke-width="3.7" stroke-linecap="round" />' +
        '<line class="xmas-mute-slash" x1="4.7" y1="4.7" x2="19.3" y2="19.3" stroke="#0369a1" stroke-width="1.9" stroke-linecap="round" />' +
      '</svg>';

    btn.addEventListener("click", dismissForOneDay);
    brandCluster.insertAdjacentElement("afterend", btn);
    muteBtn = btn;
    syncMuteButtonLabel();
    syncMuteBtnMobileOffset();

    const cdnBtn = document.getElementById("cdn-trigger-btn");
    if (cdnBtn && typeof ResizeObserver !== "undefined") {
      muteCdnResizeObs = new ResizeObserver(syncMuteBtnMobileOffset);
      muteCdnResizeObs.observe(cdnBtn);
    }
    if (typeof MutationObserver !== "undefined") {
      muteLangObs = new MutationObserver(syncMuteButtonLabel);
      muteLangObs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  function cleanupMuteDom() {
    if (muteRemoveTimer) {
      window.clearTimeout(muteRemoveTimer);
      muteRemoveTimer = 0;
    }
    if (muteCdnResizeObs) {
      muteCdnResizeObs.disconnect();
      muteCdnResizeObs = null;
    }
    if (muteLangObs) {
      muteLangObs.disconnect();
      muteLangObs = null;
    }
    if (muteBtn) {
      muteBtn.removeEventListener("click", dismissForOneDay);
      if (muteBtn.parentNode) muteBtn.parentNode.removeChild(muteBtn);
      muteBtn = null;
    }
    if (muteStyleEl && muteStyleEl.parentNode) {
      muteStyleEl.parentNode.removeChild(muteStyleEl);
      muteStyleEl = null;
    }
  }

  function unmountMuteButton(animate) {
    if (!muteBtn) {
      cleanupMuteDom();
      return;
    }
    if (!animate) {
      cleanupMuteDom();
      return;
    }
    if (!muteBtn.classList.contains("is-dismissing")) {
      muteBtn.classList.add("is-exiting");
    }
    if (muteRemoveTimer) window.clearTimeout(muteRemoveTimer);
    muteRemoveTimer = window.setTimeout(cleanupMuteDom, 340);
  }

  function dismissForOneDay(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (muteDismissing) return;
    muteDismissing = true;
    muteForOneDay();
    if (muteBtn) {
      muteBtn.classList.add("is-dismissing");
    }
    if (window.KivotosChristmasSound) {
      window.KivotosChristmasSound.cleanup();
    }
    if (canvas) {
      canvas.style.transition = "opacity 0.42s ease-out";
      canvas.style.opacity = "0";
    }
    muteDismissTimer = window.setTimeout(() => {
      muteDismissTimer = 0;
      stop();
    }, 430);
  }

  function start() {
    if (bootDelayTimer) {
      window.clearTimeout(bootDelayTimer);
      bootDelayTimer = 0;
    }
    if (muteDismissTimer) {
      window.clearTimeout(muteDismissTimer);
      muteDismissTimer = 0;
    }
    muteDismissing = false;
    if (running) return;
    if (!window.KivotosChristmasSprites) return;

    if (!snowSprites) snowSprites = window.KivotosChristmasSprites.buildSnowSprites(SPRITE_BUILD_OPTS);
    // Defer baking the 10 item canvases cleanly into the 0 -> 5.5s snow-only intro window
    if (!itemSprites && !itemBakeTimer) {
      const scheduleBake = () => {
        itemBakeTimer = 0;
        if (running) ensureItemSpritesReady();
      };
      if (typeof window.requestIdleCallback === "function") {
        itemBakeTimer = window.setTimeout(() => {
          window.requestIdleCallback(scheduleBake, { timeout: 1200 });
        }, 650);
      } else {
        itemBakeTimer = window.setTimeout(scheduleBake, 800);
      }
    }
    modalOverlays = document.querySelectorAll(".modal-overlay");
    if (typeof MutationObserver !== "undefined" && modalOverlays.length) {
      modalObserver = new MutationObserver(syncModalRafState);
      for (let i = 0; i < modalOverlays.length; i++) {
        modalObserver.observe(modalOverlays[i], { attributes: true, attributeFilter: ["class"] });
      }
    }

    canvas = document.createElement("canvas");
    canvas.id = "xmas-fx-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;z-index:68;pointer-events:none;";
    document.body.appendChild(canvas);
    ctx = canvas.getContext(
      "2d",
      USE_SOFT_2D ? { alpha: true, willReadFrequently: true } : { alpha: true }
    );
    if (!ctx) {
      stop();
      return;
    }

    applyCanvasSize(true);

    snow.length = 0;
    items.length = 0;
    bursts.length = 0;
    itemBag = [];
    elapsedSec = 0;
    snowSpawnCarry = 0;
    itemSpawnCarry = 0;
    explodedCount = 0;
    fireworkCount = 0;
    lastBeatFired = -1;
    lastBeatZone = -1;
    cascadeActive = false;
    lastTs = 0;
    isScrolling = false;
    running = true;

    // Begin with just 1–2 sparse snowflakes strictly above the top edge (zero mid-screen pop-in)
    const initialEdgeFlakes = budget.isMobile ? 1 : 2;
    for (let i = 0; i < initialEdgeFlakes; i++) {
      spawnSnowflake();
    }

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("click", onClickCapture, true);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (window.KivotosChristmasSound) {
      if (window.KivotosChristmasSound.resetSession) window.KivotosChristmasSound.resetSession();
      if (window.KivotosChristmasSound.setFireworkHandler) {
        window.KivotosChristmasSound.setFireworkHandler(spawnCelebrationFirework);
      }
      if (window.KivotosChristmasSound.setFinaleEndHandler) {
        window.KivotosChristmasSound.setFinaleEndHandler(triggerCascadePopAll);
      }
    }

    mountMuteButton();

    if (!document.hidden && !isModalOpen()) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (bootDelayTimer) {
      window.clearTimeout(bootDelayTimer);
      bootDelayTimer = 0;
    }
    if (muteDismissTimer) {
      window.clearTimeout(muteDismissTimer);
      muteDismissTimer = 0;
    }
    const wasDismissing = muteDismissing;
    muteDismissing = false;
    unmountMuteButton(!wasDismissing);
    running = false;
    cascadeActive = false;
    lastBeatFired = -1;
    lastBeatZone = -1;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (itemBakeTimer) {
      window.clearTimeout(itemBakeTimer);
      itemBakeTimer = 0;
    }
    if (modalObserver) {
      modalObserver.disconnect();
      modalObserver = null;
    }
    if (scrollResumeTimer) {
      window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = 0;
    }
    if (resizeTimer) {
      window.clearTimeout(resizeTimer);
      resizeTimer = 0;
    }
    window.removeEventListener("pointerdown", onPointerDown, true);
    window.removeEventListener("click", onClickCapture, true);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    snow.length = 0;
    items.length = 0;
    bursts.length = 0;
    itemBag = [];
    modalOverlays = null;
    // Free offscreen sprite canvases from mobile RAM once seasonal animation completes
    snowSprites = null;
    itemSprites = null;
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    canvas = null;
    ctx = null;
    if (window.KivotosChristmasSound) {
      window.KivotosChristmasSound.cleanup();
    }
  }

  function replay() {
    stop();
    start();
  }

  function getDebugState() {
    return {
      running,
      phase: getPhaseName(),
      elapsedSec: Number(elapsedSec.toFixed(2)),
      isMobile: budget ? budget.isMobile : null,
      budget: budget
        ? {
            maxSnow: budget.maxSnow,
            maxItems: budget.maxItems,
            dprCap: budget.dprCap,
            minFrameMs: budget.minFrameMs,
            software2d: budget.useSoft2d,
          }
        : null,
      snowCount: snow.length,
      itemCount: items.length,
      burstCount: bursts.length,
      explodedCount,
      fireworkCount,
      finalePlaying: !!(window.KivotosChristmasSound && window.KivotosChristmasSound.isFinalePlaying()),
      hapticSupported: typeof navigator !== "undefined" && typeof navigator.vibrate === "function",
    };
  }

  window.KivotosChristmasFx = {
    CONFIG,
    MUTE_STORAGE_KEY,
    isWithinChristmasWindow,
    isChristmasDay,
    isMuted,
    muteForOneDay,
    clearMute,
    shouldAutoStart,
    start,
    stop,
    replay,
    isActive: () => running,
    getDebugState,
  };

  function shouldShowStaticSeasonal(now) {
    try {
      const qs = new URLSearchParams(window.location.search);
      const p = (qs.get("xmas") || "").toLowerCase();
      if (p === "0" || p === "false" || p === "off") return false;
      if (p === "1" || p === "true" || p === "25" || p === "day" || p === "card") return true;
      const d = (qs.get("xmasday") || "").toLowerCase();
      if (d === "1" || d === "true") return true;
    } catch (_) {}
    return isWithinChristmasWindow(now || new Date());
  }

  function mountGreenCardHat() {
    const slot = document.querySelector(".creator-news-banner .creator-news-avatar-slot");
    if (!slot || slot.querySelector(".xmas-green-hat")) return;

    if (!document.getElementById("xmas-green-hat-style")) {
      const style = document.createElement("style");
      style.id = "xmas-green-hat-style";
      style.textContent = `
        .xmas-green-hat {
          position: absolute;
          width: 72%;
          height: auto;
          left: 37%;
          top: -2%;
          pointer-events: none;
          user-select: none;
          z-index: 5;
          transform-origin: 18% 72%;
          transition: transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .creator-news-banner:hover .xmas-green-hat {
          transform: translateY(-2px) scale(1.06);
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-green-hat { transition: none; }
        }
      `;
      document.head.appendChild(style);
    }

    const hat = document.createElement("img");
    hat.className = "xmas-green-hat";
    hat.src = "js/seasonal/xmas-green-hat.webp?v=20261209-01";
    hat.width = 108;
    hat.height = 101;
    hat.alt = "";
    hat.setAttribute("aria-hidden", "true");
    hat.decoding = "async";
    hat.fetchPriority = "low";
    hat.draggable = false;
    slot.appendChild(hat);
  }

  function scheduleStart(delayMs) {
    if (bootDelayTimer) {
      window.clearTimeout(bootDelayTimer);
      bootDelayTimer = 0;
    }
    bootDelayTimer = window.setTimeout(() => {
      bootDelayTimer = 0;
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(start, { timeout: 650 });
      } else {
        start();
      }
    }, delayMs);
  }

  function boot() {
    const now = new Date();
    if (shouldShowStaticSeasonal(now)) {
      mountGreenCardHat();
    }
    if (!shouldAutoStart(now)) return;
    // On Dec 25–26, if the greeting card modal opens on entry, launch snowfall smoothly ~0.9s after the user closes it.
    if (isChristmasDay(now) && window.KivotosChristmasCard && window.KivotosChristmasCard.isOpen && window.KivotosChristmasCard.isOpen()) {
      window.addEventListener(
        "kivotos:xmas-card-closed",
        () => {
          scheduleStart(CONFIG.christmasDayPostCardDelayMs);
        },
        { once: true }
      );
      return;
    }
    // Wait 6s after entering the site before starting snowfall & falling items (no impact on choreography/audio)
    scheduleStart(CONFIG.startDelayMs);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
