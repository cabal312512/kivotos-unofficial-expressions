/* Kivotos Seasonal Module — Christmas Falling Snow & Interactive Exploding Items
 * Completely isolated from app.js & style.css. Safe to remove by deleting public/js/seasonal/
 * and the <script defer> lines in public/index.html.
 *
 * Active window (local date, inclusive): 12-01 ~ 12-28
 * Query overrides for preview: ?xmas=1 (force on), ?xmas=0 (force off)
 */
(() => {
  "use strict";

  const CONFIG = {
    // Active Christmas window (local date, inclusive): Dec 1 – Dec 28
    startMonth: 12,
    startDay: 1,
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
    // Christmas Day (Dec 25) special boost: 3x falling density + 5 staggered random chain bursts per pop
    christmasDayMultiplier: 3,
    christmasDayChainBursts: 5,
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
    return dt.getMonth() === 11 && dt.getDate() === 25;
  }

  function shouldAutoStart(now) {
    try {
      const qs = new URLSearchParams(window.location.search);
      const p = (qs.get("xmas") || "").toLowerCase();
      if (p === "0" || p === "false" || p === "off") return false;
      if (p === "1" || p === "true" || p === "25" || p === "day" || p === "card") return true;
      const d = (qs.get("xmasday") || "").toLowerCase();
      if (d === "1" || d === "true") return true;
    } catch (_) {}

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
    const christmasDay = isChristmasDay(new Date());
    const dayMult = christmasDay ? CONFIG.christmasDayMultiplier : 1;

    if (isMobile) {
      const lowTier = lowMem || lowCpu;
      const scale = lowTier ? 0.78 : 1;
      // Mobile-only tuning: larger crisp items (38-52px), ~25% slower fall than desktop,
      // and Little's-Law matched cap/rate so items flow evenly without gaps (3x on Dec 25).
      return {
        isMobile: true,
        isLowTier: lowTier,
        useSoft2d: USE_SOFT_2D,
        christmasDay,
        dayMult,
        maxSnow: Math.round(32 * scale * dayMult),
        maxItems: Math.round(14 * scale * dayMult),
        snowRate: 4.0 * scale * dayMult,
        itemRate: 1.65 * scale * dayMult,
        seedCount: Math.round(8 * scale * dayMult),
        snowSize: [10, 22],
        itemSize: [38, 52],
        snowVyBase: [30, 62],
        snowVyDepth: [20, 44],
        itemVy: [54, 120],
        burstCount: lowTier ? 9 : 12,
        chainBurstParticles: lowTier ? 7 : 9,
        maxBurstCap: lowTier ? 11 : 16,
        dprCap: lowTier ? 1.5 : 2.0,
        // 10.2ms caps 120Hz at exact 60fps (2:1) & 144Hz at 72fps to keep CPU/GPU upload light,
        // while staying 1:1 on both 90Hz (11.1ms) and 60Hz (16.7ms); low-tier stays capped ~30fps.
        minFrameMs: lowTier ? 26 : 10.2,
      };
    }

    // Desktop: exact 7383f60 visual density, speed, rotation & rhythm (3x on Dec 25),
    // paired with 2.0x DPR cap + time-based <=60-72fps pacing for cool, silent GPU load.
    const scale = lowCpu ? 0.78 : 1;
    return {
      isMobile: false,
      isLowTier: lowCpu,
      useSoft2d: false,
      christmasDay,
      dayMult,
      maxSnow: Math.round(72 * scale * dayMult),
      maxItems: Math.round(24 * scale * dayMult),
      snowRate: 16.0 * scale * dayMult,
      itemRate: 4.8 * scale * dayMult,
      seedCount: Math.round(14 * scale * dayMult),
      snowSize: [12, 30],
      itemSize: [38, 54],
      snowVyBase: [40, 82],
      snowVyDepth: [28, 62],
      itemVy: [68, 168],
      burstCount: 22,
      chainBurstParticles: 15,
      maxBurstCap: 30,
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
  const pendingBursts = [];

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
    const minDist = size * (budget && budget.christmasDay ? 0.62 : 0.85);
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
    const hardCap = (budget && budget.maxBurstCap) ? budget.maxBurstCap : 24;
    if (bursts.length >= hardCap) bursts.shift();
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

  // Dec 25 special: popping any festive item launches 5 staggered random bursts across the viewport
  function queueChristmasChainBursts(originX, originY, originSize, originPalette) {
    if (!running || !budget || !budget.christmasDay || !viewW || !viewH) return;
    const count = CONFIG.christmasDayChainBursts || 5;
    const offsets = [0.068, 0.145, 0.228, 0.315, 0.405];
    // Spread horizontally across 5 shuffled viewport bands so echoes blossom cleanly across the screen
    const bands = [0, 1, 2, 3, 4];
    for (let i = bands.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = bands[i];
      bands[i] = bands[j];
      bands[j] = tmp;
    }
    const maxPending = budget.isMobile ? 25 : 45;
    for (let k = 0; k < count; k++) {
      if (pendingBursts.length >= maxPending) pendingBursts.shift();
      const b = bands[k % bands.length];
      const xMin = 0.09 + b * 0.164;
      const xMax = xMin + 0.145;
      let bx = viewW * rand(xMin, xMax);
      let by = viewH * rand(0.12, 0.78);
      // Avoid piling directly on top of the clicked item's own explosion
      if (Math.hypot(bx - originX, by - originY) < 68) {
        by = originY > viewH * 0.45 ? viewH * rand(0.14, 0.36) : viewH * rand(0.56, 0.78);
      }
      const pal =
        k === 0 && originPalette
          ? originPalette
          : FIREWORK_PALETTES[(fireworkCount + k) % FIREWORK_PALETTES.length];
      const baseDelay = offsets[k] !== undefined ? offsets[k] : 0.08 * (k + 1);
      pendingBursts.push({
        // Countdown by frame dt (independent of elapsedSec clamping during opening/finale music)
        delaySec: Math.max(0.035, baseDelay + rand(-0.016, 0.016)),
        x: bx,
        y: by,
        palette: pal,
        size: originSize * rand(0.84, 1.18),
        particles: budget.chainBurstParticles,
      });
    }
  }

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
    if (!running || !items.length || isModalOpen()) return;
    if (typeof e.button === "number" && e.button !== 0) return;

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
        if (budget && budget.christmasDay) {
          queueChristmasChainBursts(it.x, it.y, it.size, it.sprite.palette);
        }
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

    const snowCarryCap = 3 * (budget.dayMult || 1);
    if (snowMult > 0 && snow.length < budget.maxSnow) {
      snowSpawnCarry = Math.min(snowCarryCap, snowSpawnCarry + clockDt * budget.snowRate * snowMult);
      while (snowSpawnCarry >= 1 && snow.length < budget.maxSnow) {
        snowSpawnCarry -= 1;
        spawnSnowflake();
      }
    }

    const itemCarryCap = 2 * (budget.dayMult || 1);
    if (itemMult > 0 && items.length < budget.maxItems) {
      itemSpawnCarry = Math.min(itemCarryCap, itemSpawnCarry + clockDt * budget.itemRate * itemMult);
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
        const cascadeRatio = items.length > 24 ? 0.52 : 0.72;
        spawnBurst(it.x, it.y, it.sprite.palette, it.size * 1.04, Math.max(6, Math.round(budget.burstCount * cascadeRatio)));
        if (window.KivotosChristmasSound && window.KivotosChristmasSound.playCascadePop) {
          window.KivotosChristmasSound.playCascadePop();
        }
        continue;
      }
      if (it.y > viewH + it.size + 16 || it.x < -it.size - 50 || it.x > viewW + it.size + 50) {
        items.splice(i, 1);
      }
    }

    // Fire staggered Dec 25 chain bursts via independent dt countdown so they ALWAYS fire across all phases
    // (including when elapsedSec is clamped during opening phrases / auto-concert finale or late fade tail)
    if (pendingBursts.length) {
      for (let i = pendingBursts.length - 1; i >= 0; i--) {
        pendingBursts[i].delaySec -= dt;
        if (pendingBursts[i].delaySec <= 0) {
          const pb = pendingBursts[i];
          pendingBursts.splice(i, 1);
          fireworkCount += 1;
          spawnBurst(pb.x, pb.y, pb.palette, pb.size, pb.particles);
        }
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
      pendingBursts.length === 0 &&
      ((snow.length === 0 && items.length === 0) || elapsedSec >= CONFIG.fadeEndSec);

    if (finishedDrain) {
      stop();
    }
  }

  function start() {
    if (bootDelayTimer) {
      window.clearTimeout(bootDelayTimer);
      bootDelayTimer = 0;
    }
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
    pendingBursts.length = 0;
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

    // Begin with sparse snowflakes strictly above the top edge (zero mid-screen pop-in)
    const initialEdgeFlakes = budget.christmasDay ? (budget.isMobile ? 2 : 5) : (budget.isMobile ? 1 : 2);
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

    if (!document.hidden && !isModalOpen()) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (bootDelayTimer) {
      window.clearTimeout(bootDelayTimer);
      bootDelayTimer = 0;
    }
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
    pendingBursts.length = 0;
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
            christmasDay: budget.christmasDay,
            dayMult: budget.dayMult,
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
      pendingBurstCount: pendingBursts.length,
      explodedCount,
      fireworkCount,
      finalePlaying: !!(window.KivotosChristmasSound && window.KivotosChristmasSound.isFinalePlaying()),
      hapticSupported: typeof navigator !== "undefined" && typeof navigator.vibrate === "function",
    };
  }

  window.KivotosChristmasFx = {
    CONFIG,
    isWithinChristmasWindow,
    isChristmasDay,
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
    // On Dec 25, if the greeting card modal opens on entry, launch snowfall smoothly ~0.9s after the user closes it.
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
