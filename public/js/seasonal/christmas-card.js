/* Kivotos Seasonal Module — Dec 25 Translucent 3-Band Interactive Christmas Modal
 * Loaded exclusively on December 25–26 (or via ?xmas=25 / ?xmasday=1 preview).
 * Architecture:
 *   - Compact 3-band translucent blue-and-white chamfered HUD modal (tinted textured header + ultra-sheer
 *     middle stage + compact tinted textured footer) refracting the live page underneath.
 *   - Visible rhythmic breathing aurora wave bands & falling snow on a lightweight card-scoped Canvas.
 *   - Social-messenger style center stage: compact circular star-eyed avatar with mirrored Santa hat,
 *     sender & "25日 00:00" metadata header above a recessed semi-transparent white dialog box with
 *     upward-shifted seamless left pointer and localized official Sensei greeting.
 *   - Interactive right-side crystal snow globe: click/tap to shake, swirl internal snow, trigger
 *     card-wide wind gusts & star sparks, play Jingle Bells notes via lightweight WebAudio celesta,
 *     and bob the avatar's Santa hat in sync.
 */
(() => {
  "use strict";

  const STYLE_ID = "xmas-card-style";
  const MODAL_ID = "xmas-card-modal";
  const AVATAR_SRC = "js/seasonal/xmas-card-avatar.webp?v=20261225-01";
  const HAT_SRC = "js/seasonal/xmas-green-hat.webp?v=20261209-01";

  // Complete "We Wish You a Merry Christmas" (traditional 3/4 carol, Chorus + Bridge) in C Major.
  // Each click plays one complete, rhythmically authentic multi-note phrase (Q = 0.28s, E = 0.14s)
  // with soft celesta/music-box harmonic accompaniment on downbeats.
  const N = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
    A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
    F5: 698.46, G5: 783.99,
  };
  const Q = 0.28; // quarter beat (3/4 sparkling music-box waltz)
  const E = 0.14; // eighth beat
  const WISH_PHRASES = [
    // 1. "We wish you a Mer-ry Christ-mas" (G4 | C5 C5 D5 C5 B4 | A4 A4)
    {
      milestone: false,
      notes: [
        [0, N.G4, 0.36],
        [Q, N.C5, 0.42, [N.E4]],
        [Q * 2, N.C5, 0.22],
        [Q * 2 + E, N.D5, 0.22],
        [Q * 3, N.C5, 0.22],
        [Q * 3 + E, N.B4, 0.24],
        [Q * 4, N.A4, 0.40, [N.F4]],
        [Q * 5, N.A4, 0.56],
      ],
    },
    // 2. "We wish you a Mer-ry Christ-mas" (A4 | D5 D5 E5 D5 C5 | B4 G4)
    {
      milestone: false,
      notes: [
        [0, N.A4, 0.36],
        [Q, N.D5, 0.42, [N.F4]],
        [Q * 2, N.D5, 0.22],
        [Q * 2 + E, N.E5, 0.22],
        [Q * 3, N.D5, 0.22],
        [Q * 3 + E, N.C5, 0.24],
        [Q * 4, N.B4, 0.40, [N.D4]],
        [Q * 5, N.G4, 0.56],
      ],
    },
    // 3. "We wish you a Mer-ry Christ-mas" (G4 | E5 E5 F5 E5 D5 | C5 A4)
    {
      milestone: false,
      notes: [
        [0, N.G4, 0.36],
        [Q, N.E5, 0.42, [N.G4]],
        [Q * 2, N.E5, 0.22],
        [Q * 2 + E, N.F5, 0.22],
        [Q * 3, N.E5, 0.22],
        [Q * 3 + E, N.D5, 0.24],
        [Q * 4, N.C5, 0.40, [N.E4]],
        [Q * 5, N.A4, 0.56],
      ],
    },
    // 4. "And a Hap-py New Year!" (G4 G4 | A4 D5 B4 | C5 —)
    {
      milestone: true,
      notes: [
        [0, N.G4, 0.22],
        [E, N.G4, 0.24],
        [Q, N.A4, 0.38, [N.F4]],
        [Q * 2, N.D5, 0.38, [N.F4]],
        [Q * 3, N.B4, 0.38, [N.G4]],
        [Q * 4, N.C5, 0.85, [N.E4, N.G4]],
        [Q * 4 + 0.055, N.E5, 0.72],
      ],
    },
    // 5. "Good ti-dings we bring" (G4 | C5 C5 C5 | B4 —)
    {
      milestone: false,
      notes: [
        [0, N.G4, 0.34],
        [Q, N.C5, 0.38, [N.E4]],
        [Q * 2, N.C5, 0.36],
        [Q * 3, N.C5, 0.36],
        [Q * 4, N.B4, 0.76, [N.D4, N.G4]],
      ],
    },
    // 6. "to you and your kin;" (B4 | C5 B4 A4 | G4 —)
    {
      milestone: false,
      notes: [
        [0, N.B4, 0.34],
        [Q, N.C5, 0.38, [N.E4]],
        [Q * 2, N.B4, 0.36],
        [Q * 3, N.A4, 0.36, [N.F4]],
        [Q * 4, N.G4, 0.76, [N.E4]],
      ],
    },
    // 7. "Good ti-dings for Christ-mas" (D5 | E5 D5 C5 | G5 G4)
    {
      milestone: false,
      notes: [
        [0, N.D5, 0.34],
        [Q, N.E5, 0.38, [N.G4]],
        [Q * 2, N.D5, 0.36],
        [Q * 3, N.C5, 0.36, [N.E4]],
        [Q * 4, N.G5, 0.40, [N.B4]],
        [Q * 5, N.G4, 0.56, [N.D4]],
      ],
    },
    // 8. "and a Hap-py New Year!" (Grand cadence resolution with celesta arpeggio)
    {
      milestone: true,
      notes: [
        [0, N.G4, 0.22],
        [E, N.G4, 0.24],
        [Q, N.A4, 0.38, [N.F4]],
        [Q * 2, N.D5, 0.38, [N.F4]],
        [Q * 3, N.B4, 0.38, [N.G4]],
        [Q * 4, N.C5, 0.96, [N.C4, N.E4, N.G4]],
        [Q * 4 + 0.05, N.E5, 0.86],
        [Q * 4 + 0.10, N.G5, 0.78],
      ],
    },
  ];

  const CARD_I18N = {
    zh_cn: {
      sender: "KivotosUE",
      time: "25日 00:00",
      greeting: "老师，圣诞快乐！",
      wish: "感谢对 KivotosUE 的支持，祝你度过温暖愉快的圣诞节。",
      globeLabel: "摇一摇水晶雪球，奏响圣诞旋律",
      closeLabel: "关闭",
      avatarAlt: "圣诞祝福头像",
    },
    zh_tw: {
      sender: "KivotosUE",
      time: "25日 00:00",
      greeting: "老師，聖誕快樂！",
      wish: "感謝對 KivotosUE 的支持，祝你度過溫暖愉快的聖誕節。",
      globeLabel: "搖一搖水晶雪球，奏響聖誕旋律",
      closeLabel: "關閉",
      avatarAlt: "聖誕祝福頭像",
    },
    en: {
      sender: "KivotosUE",
      time: "Dec 25 · 00:00",
      greeting: "Merry Christmas, Sensei!",
      wish: "Thank you for supporting KivotosUE — wishing you a warm and joyful Christmas.",
      globeLabel: "Shake snow globe to play a holiday chime",
      closeLabel: "Close",
      avatarAlt: "Holiday greeting avatar",
    },
    jp: {
      sender: "KivotosUE",
      time: "25日 00:00",
      greeting: "先生、メリークリスマス！",
      wish: "いつも KivotosUE をご利用ありがとうございます。素敵なクリスマスを。",
      globeLabel: "スノードームを振ってクリスマスチャイムを鳴らす",
      closeLabel: "閉じる",
      avatarAlt: "クリスマスアバター",
    },
    kr: {
      sender: "KivotosUE",
      time: "25일 00:00",
      greeting: "선생님, 메리 크리스마스!",
      wish: "항상 KivotosUE를 이용해 주셔서 감사합니다. 즐거운 크리스마스 보내세요.",
      globeLabel: "스노우볼을 흔들어 크리스마스 멜로디 듣기",
      closeLabel: "닫기",
      avatarAlt: "크리스마스 아바타",
    },
    id: {
      sender: "KivotosUE",
      time: "25 Des · 00:00",
      greeting: "Selamat Natal, Sensei!",
      wish: "Terima kasih telah menggunakan KivotosUE. Selamat menikmati hari Natal!",
      globeLabel: "Goyangkan bola salju untuk memainkan melodi Natal",
      closeLabel: "Tutup",
      avatarAlt: "Avatar ucapan Natal",
    },
  };

  let overlayEl = null;
  let langObserver = null;
  let openState = false;
  let closeTimer = 0;
  let boopTimer = 0;
  let globeTimer = 0;
  let resizeTimer = 0;
  let audioCloseTimer = 0;

  // Interactive audio & snow-globe physics state
  let audioCtx = null;
  let activePhraseBus = null;
  let activePhraseOscs = [];
  let lastChimeAt = 0;
  let globeClicks = 0;
  let windGust = 0;
  let globeCanvas = null;
  let globeCtx = null;
  let globeMotes = [];
  let shakenFlakes = [];
  let bloomSprites = null;

  // 2D multi-node organic emerging/receding light blooms across the glass (drawn via pre-baked sprites)
  const RHYTHM_NODES = [
    { rx: 0.16, ry: 0.34, r: 0.22, speed: 1.15, phase: 0.0, sky: 0 },
    { rx: 0.44, ry: 0.28, r: 0.24, speed: 0.92, phase: 1.7, sky: 1 },
    { rx: 0.72, ry: 0.36, r: 0.22, speed: 1.28, phase: 3.1, sky: 0 },
    { rx: 0.28, ry: 0.68, r: 0.23, speed: 1.04, phase: 2.3, sky: 1 },
    { rx: 0.58, ry: 0.66, r: 0.25, speed: 0.86, phase: 4.5, sky: 0 },
    { rx: 0.86, ry: 0.62, r: 0.20, speed: 1.38, phase: 0.9, sky: 1 },
  ];

  // Lightweight card-scoped canvas state (cleaned up immediately on close)
  let fxRaf = 0;
  let fxCanvas = null;
  let fxCtx = null;
  let fxW = 0;
  let fxH = 0;
  let fxRectLeft = 0;
  let fxRectTop = 0;
  let fxParticles = [];
  let fxSparks = [];
  let fxLastTs = 0;
  let fxBurstUntil = 0;
  let globeFrameSkip = 0;
  let particleSprites = null;
  const IS_MOBILE_CARD =
    typeof window !== "undefined" &&
    ((window.innerWidth || 1280) <= 1024 ||
      !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches));
  const IS_LOW_CPU_CARD =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;
  // Only force software 2D on standalone Android Chrome (avoids Chrome Android 60Hz Accelerated 2D stall).
  // On desktop, hardware 2D canvas drops main-thread Paint from ~170ms/s down to <1ms/s.
  const USE_SOFT_2D_CARD = (() => {
    try {
      const ua = navigator.userAgent || "";
      return /Android/i.test(ua) && /Chrome\/\d+/i.test(ua) && !/;\s*wv\)/i.test(ua) && !/Firefox|FxiOS/i.test(ua);
    } catch (_) {
      return false;
    }
  })();
  const CANVAS_CTX_OPTS = USE_SOFT_2D_CARD ? { alpha: true, willReadFrequently: true } : { alpha: true };
  // Calm 30fps at rest (silky smooth for gentle snow & slow blooms), boosting to 60fps during interactive shakes/sparks
  const FX_IDLE_FRAME_MS = 32;
  const FX_ACTIVE_FRAME_MS = IS_LOW_CPU_CARD ? 24 : 16;
  let pointerX = -999;
  let pointerY = -999;
  let pointerActive = false;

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

  function normalizeLangCode(raw) {
    if (!raw) return "";
    const low = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (low === "zh-cn" || low === "zh-sg" || low.startsWith("zh-hans")) return "zh_cn";
    if (low === "zh-tw" || low === "zh-hk" || low === "zh-mo" || low.startsWith("zh-hant")) return "zh_tw";
    if (low === "zh") return "zh_cn";
    if (low === "jp" || low.startsWith("ja")) return "jp";
    if (low === "kr" || low.startsWith("ko")) return "kr";
    if (low === "id" || low.startsWith("id-") || low === "in" || low.startsWith("in-")) return "id";
    if (low.startsWith("en")) return "en";
    return "";
  }

  function resolveCurrentLang() {
    const docLang = normalizeLangCode(document.documentElement && document.documentElement.lang);
    try {
      const qs = new URLSearchParams(window.location.search);
      const qp = normalizeLangCode(qs.get("lang"));
      if (qp) return qp;
      const sel = document.getElementById("lang-select");
      if (sel && sel.value && sel.value !== "auto") {
        const mapped = normalizeLangCode(sel.value);
        if (mapped) return mapped;
      }
      const saved = localStorage.getItem("kivotos_lang");
      if (saved && saved !== "auto") {
        const mapped = normalizeLangCode(saved);
        if (mapped) return mapped;
      }
    } catch (_) {}
    if (docLang && docLang !== "en") return docLang;
    try {
      const langs = Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
      for (const l of langs) {
        const mapped = normalizeLangCode(l);
        if (mapped) return mapped;
      }
    } catch (_) {}
    return docLang || "en";
  }

  function syncCardCopy() {
    if (!overlayEl) return;
    const lang = resolveCurrentLang();
    const copy = CARD_I18N[lang] || CARD_I18N.en;
    const senderEl = overlayEl.querySelector("#xmas-msg-sender");
    const timeEl = overlayEl.querySelector("#xmas-msg-time");
    const greetingEl = overlayEl.querySelector("#xmas-card-greeting");
    const wishEl = overlayEl.querySelector("#xmas-card-wish");
    const closeBtn = overlayEl.querySelector("#close-xmas-card-btn");
    const globeBtn = overlayEl.querySelector("#xmas-snow-globe-btn");
    const avatarImg = overlayEl.querySelector(".xmas-card-avatar-img");
    if (senderEl) senderEl.textContent = copy.sender;
    if (timeEl) timeEl.textContent = copy.time;
    if (greetingEl) greetingEl.textContent = copy.greeting;
    if (wishEl) wishEl.textContent = copy.wish;
    if (closeBtn) closeBtn.setAttribute("aria-label", copy.closeLabel);
    if (globeBtn) {
      globeBtn.setAttribute("aria-label", copy.globeLabel);
      globeBtn.setAttribute("title", copy.globeLabel);
    }
    if (avatarImg) avatarImg.alt = copy.avatarAlt;
    overlayEl.setAttribute("aria-label", copy.greeting);
    overlayEl.dataset.cardLang = lang;
  }

  function stopActivePhrase(fadeSec) {
    if (!activePhraseBus || !audioCtx) return;
    const bus = activePhraseBus;
    const oscs = activePhraseOscs;
    activePhraseBus = null;
    activePhraseOscs = [];
    try {
      const now = audioCtx.currentTime;
      const dur = Math.max(0.02, fadeSec || 0.045);
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      const stopAt = now + dur + 0.02;
      for (let i = 0; i < oscs.length; i++) {
        try {
          oscs[i].stop(stopAt);
        } catch (_) {}
      }
    } catch (_) {}
  }

  function scheduleCelestaTone(dest, start, freq, dur, peakGain, oscList) {
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    const over = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, start);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(peakGain, start + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    over.gain.setValueAtTime(0.0001, start);
    over.gain.exponentialRampToValueAtTime(peakGain * 0.24, start + 0.007);
    over.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(0.18, dur * 0.45));

    osc1.connect(env);
    osc2.connect(over);
    over.connect(env);
    env.connect(dest);

    osc1.start(start);
    osc2.start(start);
    osc1.stop(start + dur + 0.04);
    osc2.stop(start + Math.min(0.22, dur * 0.52));
    oscList.push(osc1, osc2);
  }

  function playWishPhrase(phraseIdx) {
    const nowMs = performance.now();
    if (nowMs - lastChimeAt < 110) return;
    lastChimeAt = nowMs;
    if (audioCloseTimer) {
      window.clearTimeout(audioCloseTimer);
      audioCloseTimer = 0;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

      // Cleanly fade out previous phrase if user clicks briskly (zero overlap clutter, zero audio pop)
      stopActivePhrase(0.045);

      const phrase = WISH_PHRASES[phraseIdx % WISH_PHRASES.length];
      const bus = audioCtx.createGain();
      bus.gain.setValueAtTime(1.0, audioCtx.currentTime);
      const limiter = audioCtx.createDynamicsCompressor();
      limiter.threshold.setValueAtTime(-6, audioCtx.currentTime);
      limiter.knee.setValueAtTime(10, audioCtx.currentTime);
      limiter.ratio.setValueAtTime(8, audioCtx.currentTime);
      limiter.attack.setValueAtTime(0.003, audioCtx.currentTime);
      limiter.release.setValueAtTime(0.08, audioCtx.currentTime);
      bus.connect(limiter);
      limiter.connect(audioCtx.destination);
      const oscList = [];
      activePhraseBus = bus;
      activePhraseOscs = oscList;

      const t0 = audioCtx.currentTime + 0.012;
      for (let i = 0; i < phrase.notes.length; i++) {
        const entry = phrase.notes[i];
        const start = t0 + entry[0];
        const freq = entry[1];
        const dur = entry[2];
        const harmony = entry[3];
        scheduleCelestaTone(bus, start, freq, dur, 0.21, oscList);
        if (harmony && harmony.length) {
          const harmGain = harmony.length > 2 ? 0.065 : 0.088;
          for (let h = 0; h < harmony.length; h++) {
            scheduleCelestaTone(bus, start, harmony[h], dur + 0.14, harmGain, oscList);
          }
        }
      }
    } catch (_) {}
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      /* Keep outside backdrop unblurred so the translucent card visibly refracts the live page behind it */
      #${MODAL_ID} {
        z-index: 96;
        padding: 14px;
        background: rgba(12, 34, 68, 0.16);
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #${MODAL_ID}.is-closing {
        opacity: 0;
        pointer-events: none;
      }
      #${MODAL_ID}.is-closing .xmas-card-modal {
        transform: translate3d(0, 7px, 0) scale(0.975);
      }

      /* Compact chamfered 3-band translucent HUD modal.
         Hollow out opaque .hud-chassis/.hud-plate via evenodd bezel rings so backdrop-filter truly sees the page. */
      .xmas-card-modal {
        width: min(392px, calc(100vw - 28px));
        max-height: calc(100vh - 28px);
        max-height: calc(100dvh - 28px);
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
      }
      .xmas-card-modal::before {
        box-shadow:
          0 4px 14px rgba(10, 44, 96, 0.09),
          0 20px 44px -10px rgba(8, 32, 72, 0.24) !important;
      }
      .xmas-card-modal .hud-chassis {
        position: relative;
        z-index: 1;
        background: transparent !important;
        clip-path: none !important;
      }
      .xmas-card-modal .hud-chassis::before,
      .xmas-card-modal .hud-plate::before {
        display: none !important;
      }
      .xmas-card-modal .hud-plate {
        background: transparent !important;
        clip-path: none !important;
        overflow: visible !important;
      }

      /* Hollow 5px dual-track chamfered bezel rings matching site HUD modals */
      .xmas-bezel-rim,
      .xmas-bezel-lip,
      .xmas-bezel-seam {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 4;
      }
      .xmas-bezel-rim {
        background:
          radial-gradient(24px circle at 0% 0%, rgba(0, 174, 239, 0.96) 0%, transparent 100%),
          radial-gradient(24px circle at 100% 0%, rgba(56, 189, 248, 0.88) 0%, transparent 100%),
          radial-gradient(24px circle at 100% 100%, rgba(0, 174, 239, 0.92) 0%, transparent 100%),
          radial-gradient(24px circle at 0% 100%, rgba(56, 189, 248, 0.86) 0%, transparent 100%),
          linear-gradient(140deg, rgba(132, 206, 255, 0.95) 0%, rgba(56, 166, 244, 0.82) 50%, rgba(132, 206, 255, 0.94) 100%);
        clip-path: polygon(
          evenodd,
          14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px),
          calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px, 14px 0,
          14.41px 1px, 1px 14.41px, 1px calc(100% - 14.41px), 14.41px calc(100% - 1px),
          calc(100% - 14.41px) calc(100% - 1px), calc(100% - 1px) calc(100% - 14.41px),
          calc(100% - 1px) 14.41px, calc(100% - 14.41px) 1px, 14.41px 1px
        );
      }
      .xmas-bezel-lip {
        background: linear-gradient(148deg, rgba(255, 255, 255, 0.7) 0%, rgba(218, 242, 255, 0.54) 54%, rgba(242, 250, 255, 0.66) 100%);
        clip-path: polygon(
          evenodd,
          14.41px 1px, calc(100% - 14.41px) 1px, calc(100% - 1px) 14.41px, calc(100% - 1px) calc(100% - 14.41px),
          calc(100% - 14.41px) calc(100% - 1px), 14.41px calc(100% - 1px), 1px calc(100% - 14.41px), 1px 14.41px, 14.41px 1px,
          15.66px 4px, 4px 15.66px, 4px calc(100% - 15.66px), 15.66px calc(100% - 4px),
          calc(100% - 15.66px) calc(100% - 4px), calc(100% - 4px) calc(100% - 15.66px),
          calc(100% - 4px) 15.66px, calc(100% - 15.66px) 4px, 15.66px 4px
        );
      }
      .xmas-bezel-seam {
        background: linear-gradient(142deg, rgba(14, 148, 232, 0.36) 0%, rgba(255, 255, 255, 0.78) 50%, rgba(14, 148, 232, 0.34) 100%);
        clip-path: polygon(
          evenodd,
          15.66px 4px, calc(100% - 15.66px) 4px, calc(100% - 4px) 15.66px, calc(100% - 4px) calc(100% - 15.66px),
          calc(100% - 15.66px) calc(100% - 4px), 15.66px calc(100% - 4px), 4px calc(100% - 15.66px), 4px 15.66px, 15.66px 4px,
          16.07px 5px, 5px 16.07px, 5px calc(100% - 16.07px), 16.07px calc(100% - 5px),
          calc(100% - 16.07px) calc(100% - 5px), calc(100% - 5px) calc(100% - 16.07px),
          calc(100% - 5px) 16.07px, calc(100% - 16.07px) 5px, 16.07px 5px
        );
      }

      /* True sheer crystal-clear frosted-glass container; backdrop-filter lives on static sibling .xmas-glass-backdrop
         so animated canvas/SVG children never force per-frame backdrop blur re-evaluation on mobile GPUs */
      .xmas-card-modal .hud-stage {
        position: relative;
        overflow: hidden;
        background: transparent !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.85),
          inset 0 -1px 0 rgba(14, 116, 194, 0.12);
        clip-path: polygon(
          var(--hud-c-surface) 0,
          calc(100% - var(--hud-c-surface)) 0,
          100% var(--hud-c-surface),
          100% calc(100% - var(--hud-c-surface)),
          calc(100% - var(--hud-c-surface)) 100%,
          var(--hud-c-surface) 100%,
          0 calc(100% - var(--hud-c-surface)),
          0 var(--hud-c-surface)
        );
      }

      /* Dedicated static glass backdrop sibling OUTSIDE .hud-stage's clip-path (avoids Backdrop Root while
         keeping zero animated descendants so browser compositor caches the blur pass cleanly) */
      .xmas-card-modal > .xmas-glass-backdrop {
        position: absolute;
        inset: 5px;
        z-index: 0;
        pointer-events: none;
        background: rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(10px) saturate(135%);
        -webkit-backdrop-filter: blur(10px) saturate(135%);
        clip-path: polygon(
          var(--hud-c-surface) 0,
          calc(100% - var(--hud-c-surface)) 0,
          100% var(--hud-c-surface),
          100% calc(100% - var(--hud-c-surface)),
          calc(100% - var(--hud-c-surface)) 100%,
          var(--hud-c-surface) 100%,
          0 calc(100% - var(--hud-c-surface)),
          0 var(--hud-c-surface)
        );
      }

      /* Live canvas for 2D emerging rhythmic light blooms + falling snow + shaken-out flakes */
      .xmas-card-modal .hud-stage > .xmas-card-fx-canvas {
        position: absolute !important;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 0 !important;
        pointer-events: none;
      }

      /* ==================== BAND 1: TOP HEADER (PALE ICE-PORCELAIN TINT + CRYSTALLINE FILIGREE) ==================== */
      .xmas-card-header {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 11px 6px 12px;
        background:
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpath d='M10 1L19 10L10 19L1 10Z' fill='none' stroke='%23ffffff' stroke-opacity='0.34' stroke-width='0.75'/%3E%3Ccircle cx='10' cy='10' r='1.1' fill='%230284c7' fill-opacity='0.14'/%3E%3Cpath d='M10 7.5v5M7.5 10h5' stroke='%23ffffff' stroke-opacity='0.42' stroke-width='0.6'/%3E%3C/svg%3E"),
          linear-gradient(
            90deg,
            rgba(218, 237, 252, 0.52) 0%,
            rgba(238, 247, 255, 0.44) 52%,
            rgba(218, 237, 252, 0.52) 100%
          );
        background-size: 20px 20px, 100% 100%;
        border-bottom: 1px solid rgba(56, 152, 218, 0.22);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.78);
      }
      .xmas-card-brand {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .xmas-mini-prism {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 13px;
        flex-shrink: 0;
      }
      .xmas-mini-prism i {
        display: block;
        width: 2.8px;
        border-radius: 1.5px;
        transform: skewX(-18deg);
      }
      .xmas-mini-prism i:first-child {
        height: 12px;
        background: linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%);
        animation: xmasPrismPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.04s both;
      }
      .xmas-mini-prism i:last-child {
        height: 8px;
        margin-top: 3px;
        background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 100%);
        animation: xmasPrismPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both;
      }
      @keyframes xmasPrismPop {
        from { opacity: 0; transform: skewX(-18deg) translateY(3px) scaleY(0.6); }
        to { opacity: 1; transform: skewX(-18deg) translateY(0) scaleY(1); }
      }
      .xmas-brand-text {
        display: inline-flex;
        align-items: center;
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        line-height: 1;
        color: #0c3158;
      }
      .xmas-brand-text .brand-ue {
        color: #0099dc;
      }
      .xmas-date-tag {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 16px;
        padding: 0 6px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.62);
        border: 1px solid rgba(14, 152, 226, 0.3);
        font-size: 0.56rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        line-height: 1;
        color: #0369a1;
      }
      .xmas-date-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #00aeef;
        box-shadow: 0 0 4px rgba(0, 174, 239, 0.7);
        animation: xmasPulse 2.4s ease-in-out infinite;
      }
      @keyframes xmasPulse {
        0%, 100% { opacity: 0.5; transform: scale(0.85); }
        50% { opacity: 1; transform: scale(1.2); }
      }
      /* Crisp small header decorative icons (snowflake + tactical slashes) */
      .xmas-header-decor {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-left: auto;
        margin-right: 4px;
        color: rgba(10, 114, 184, 0.54);
        pointer-events: none;
      }
      .xmas-header-flake {
        width: 12px;
        height: 12px;
        color: #0284c7;
        opacity: 0.76;
      }
      .xmas-header-ticks {
        display: inline-flex;
        align-items: center;
        gap: 2.5px;
      }
      .xmas-header-ticks i {
        display: block;
        width: 2px;
        height: 7px;
        border-radius: 1px;
        transform: skewX(-22deg);
        background: rgba(2, 132, 199, 0.34);
      }
      .xmas-header-ticks i:nth-child(2) {
        background: rgba(2, 132, 199, 0.54);
      }
      .xmas-header-ticks i:nth-child(3) {
        background: rgba(2, 132, 199, 0.24);
      }
      .xmas-card-close {
        position: relative;
        width: 22px !important;
        height: 22px !important;
        background: rgba(255, 255, 255, 0.64) !important;
        border-color: rgba(14, 152, 226, 0.32) !important;
        flex-shrink: 0;
      }
      .xmas-card-close::after {
        content: "";
        position: absolute;
        inset: -7px;
      }

      /* ==================== BAND 2: COMPACT ULTRA-TRANSPARENT MIDDLE STAGE ==================== */
      .xmas-card-stage {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 10px 7px 12px;
        /* Ultra-transparent so the blurred live page behind is unmistakably visible */
        background: transparent;
      }

      /* Compact circular avatar with subtle orbital halo & mirrored Santa hat */
      .xmas-card-avatar-btn {
        position: relative;
        flex: 0 0 auto;
        align-self: flex-start;
        margin-top: 2px;
        width: 56px;
        height: 56px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        overflow: visible;
        -webkit-tap-highlight-color: transparent;
        animation: xmasAvatarIn 0.44s cubic-bezier(0.34, 1.56, 0.64, 1) 0.05s both;
      }
      @keyframes xmasAvatarIn {
        0% { opacity: 0; transform: scale(0.84) translateY(4px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }
      .xmas-avatar-orbit {
        position: absolute;
        inset: -4px;
        width: calc(100% + 8px);
        height: calc(100% + 8px);
        color: #0ea5e9;
        opacity: 0.46;
        pointer-events: none;
        transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
      }
      .xmas-card-avatar-btn:hover .xmas-avatar-orbit {
        transform: rotate(45deg);
        opacity: 0.72;
      }
      .xmas-card-avatar-btn.is-booping .xmas-avatar-orbit {
        transform: rotate(90deg);
        opacity: 0.85;
      }
      .xmas-avatar-ring {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        padding: 2px;
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(125, 211, 252, 0.92) 55%, rgba(2, 132, 199, 0.88) 100%);
        box-shadow:
          0 4px 12px rgba(14, 96, 174, 0.18),
          0 0 0 2px rgba(255, 255, 255, 0.42);
        transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .xmas-card-avatar-btn:hover .xmas-avatar-ring {
        transform: scale(1.05);
      }
      .xmas-card-avatar-img {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        background: #ffffff;
        border: 1.5px solid #ffffff;
        box-sizing: border-box;
        user-select: none;
        -webkit-user-drag: none;
      }
      /* Tiny bottom-right status sparkle badge on avatar */
      .xmas-avatar-badge {
        position: absolute;
        right: -1px;
        bottom: -1px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.92);
        border: 1px solid rgba(14, 165, 233, 0.46);
        box-shadow: 0 2px 5px rgba(10, 68, 130, 0.16);
        color: #00aeef;
        pointer-events: none;
        z-index: 3;
      }

      /* Mirrored Santa hat sitting snug on upper-left hair crown (keeps top-right halo clear) */
      .xmas-hat-enter {
        position: absolute;
        width: 68%;
        left: -3%;
        top: -3%;
        z-index: 4;
        pointer-events: none;
        transform-origin: 64% 66%;
        animation: xmasHatDrop 0.54s cubic-bezier(0.34, 1.56, 0.64, 1) 0.12s both;
      }
      .xmas-card-hat-wrap {
        display: block;
        width: 100%;
        transform-origin: 64% 66%;
      }
      .xmas-card-hat-img {
        display: block;
        width: 100%;
        height: auto;
        transform: scaleX(-1) rotate(3deg);
        filter: drop-shadow(0 2px 2.5px rgba(15, 36, 68, 0.2));
        user-select: none;
        -webkit-user-drag: none;
      }
      .xmas-card-avatar-btn:hover .xmas-card-hat-wrap {
        animation: xmasHatHover 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      .xmas-card-avatar-btn.is-booping .xmas-card-hat-wrap {
        animation: xmasHatBoop 0.52s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      @keyframes xmasHatDrop {
        0% { opacity: 0; transform: translate3d(0, -14px, 0) rotate(13deg) scale(0.84); }
        62% { opacity: 1; transform: translate3d(0, 2px, 0) rotate(-3deg) scale(1.04); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
      }
      @keyframes xmasHatWiggle {
        0%, 76%, 100% { transform: rotate(0deg) translateY(0); }
        82% { transform: rotate(-5deg) translateY(-1.5px); }
        88% { transform: rotate(2.8deg) translateY(0); }
        93% { transform: rotate(-1.4deg) translateY(-0.5px); }
      }
      @keyframes xmasHatHover {
        0% { transform: translateY(0) rotate(0deg) scale(1); }
        55% { transform: translateY(-2.5px) rotate(-4.5deg) scale(1.06); }
        100% { transform: translateY(-1px) rotate(-2deg) scale(1.03); }
      }
      @keyframes xmasHatBoop {
        0% { transform: translateY(0) rotate(0deg) scale(1); }
        30% { transform: translateY(-6px) rotate(-10deg) scale(1.1); }
        64% { transform: translateY(1.5px) rotate(4.5deg) scale(0.97); }
        100% { transform: translateY(0) rotate(0deg) scale(1); }
      }

      /* ==================== SOCIAL MESSENGER COLUMN: META HEADER + LOWER-LEFT RECESSED DIALOG ==================== */
      .xmas-dialog-col {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-end;
        gap: 4px;
        padding-top: 1px;
      }

      /* Authentic social-messenger header row directly above the dialog box */
      .xmas-msg-meta {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-left: 7px;
        max-width: calc(100% - 7px);
        line-height: 1;
        animation: xmasMetaIn 0.4s ease 0.1s both;
      }
      @keyframes xmasMetaIn {
        from { opacity: 0; transform: translate3d(-4px, 0, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }
      .xmas-msg-online {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #0ea5e9;
        box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.22);
        flex-shrink: 0;
      }
      .xmas-msg-sender {
        font-size: 0.62rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        color: #0e3d6b;
        white-space: nowrap;
      }
      .xmas-msg-time {
        display: inline-flex;
        align-items: center;
        height: 14px;
        padding: 0 5px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.52);
        border: 1px solid rgba(14, 152, 226, 0.22);
        font-size: 0.56rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.03em;
        color: #0b5d96;
        white-space: nowrap;
      }
      .xmas-msg-read {
        display: inline-flex;
        align-items: center;
        color: #00aeef;
        opacity: 0.85;
        flex-shrink: 0;
      }

      /* Compact, recessed semi-transparent white dialog box tucked to the lower-left */
      .xmas-bubble-enter {
        width: 100%;
        max-width: 100%;
        transform-origin: left 28%;
        animation: xmasBubblePop 0.46s cubic-bezier(0.34, 1.56, 0.64, 1) 0.14s both;
      }
      @keyframes xmasBubblePop {
        0% { opacity: 0; transform: translate3d(-6px, 0, 0) scale(0.94); }
        68% { opacity: 1; transform: translate3d(1px, 0, 0) scale(1.012); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }
      .xmas-speech-bubble {
        position: relative;
        box-sizing: border-box;
        margin-left: 7px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        max-width: calc(100% - 7px);
        min-height: 36px;
        padding: 7px 10px 7px 10px;
        border-radius: 2px;
        /* Deeper translucent porcelain-white than ultra-sheer middle stage, visibly recessed */
        background: linear-gradient(
          180deg,
          rgba(241, 248, 255, 0.72) 0%,
          rgba(255, 255, 255, 0.84) 38%,
          rgba(250, 253, 255, 0.78) 100%
        );
        border-top: 1px solid rgba(10, 118, 192, 0.46);
        border-right: 1px solid rgba(14, 136, 212, 0.44);
        border-bottom: 1px solid rgba(14, 136, 212, 0.42);
        border-left: none;
        /* Tangible debossed / recessed depth inside the glass panel */
        box-shadow:
          inset 0 2.5px 6px rgba(10, 62, 124, 0.22),
          inset 1.5px 1.5px 2.5px rgba(10, 62, 124, 0.14),
          inset 0 -1px 0 rgba(255, 255, 255, 0.92),
          0 1px 0 rgba(255, 255, 255, 0.84);
        transition: border-color 0.22s ease, box-shadow 0.22s ease;
      }
      /* Split left border leaving an exact gap for the upward-shifted seamless tail (zero alpha seam) */
      .xmas-bubble-left-edge {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 1px;
        pointer-events: none;
        background: linear-gradient(
          180deg,
          rgba(10, 118, 192, 0.42) 0px,
          rgba(10, 118, 192, 0.42) 7px,
          transparent 7px,
          transparent 17px,
          rgba(14, 148, 224, 0.34) 17px,
          rgba(14, 148, 224, 0.34) 100%
        );
      }
      .xmas-speech-bubble.is-booping {
        animation: xmasBubbleBoop 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .xmas-speech-bubble.is-chime-glow {
        box-shadow:
          inset 0 2px 5px rgba(10, 68, 130, 0.16),
          inset 0 0 10px rgba(56, 189, 248, 0.28),
          0 0 10px rgba(56, 189, 248, 0.32),
          0 1px 0 rgba(255, 255, 255, 0.9);
      }
      @keyframes xmasBubbleBoop {
        0% { transform: scale(1); }
        38% { transform: translateX(2.5px) scale(1.022); }
        100% { transform: scale(1); }
      }

      /* Upward-shifted seamless SVG pointer flush against the left edge gap */
      .xmas-dialog-tail {
        position: absolute;
        left: -7px;
        top: 6px;
        width: 7px;
        height: 12px;
        pointer-events: none;
        overflow: visible;
        z-index: 2;
      }

      /* Single crisp entrance optical sheen (no infinite 144Hz pseudo-element compositing loop) */
      .xmas-speech-bubble-gloss {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
      }
      .xmas-speech-bubble-gloss::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
          112deg,
          transparent 34%,
          rgba(255, 255, 255, 0.68) 50%,
          rgba(186, 230, 253, 0.22) 56%,
          transparent 68%
        );
        transform: translate3d(-135%, 0, 0);
        animation: xmasBubbleGloss 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.42s 1 forwards;
      }
      @keyframes xmasBubbleGloss {
        0% { transform: translate3d(-135%, 0, 0); }
        100% { transform: translate3d(140%, 0, 0); }
      }

      /* Crisp, light-weight greeting text (zero chunky bold weight) */
      .xmas-greeting-text {
        position: relative;
        z-index: 1;
        margin: 0;
        padding: 0;
        font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei Light", "DengXian Light", "Yu Gothic Medium", "Malgun Gothic Semilight", "Segoe UI Semilight", "Segoe UI Light", "Noto Sans SC", system-ui, sans-serif;
        font-size: 1.02rem;
        font-weight: 400;
        line-height: 1.15;
        letter-spacing: 0.04em;
        white-space: nowrap;
        color: #0b4a84;
        background: linear-gradient(104deg, #0b467e 0%, #027bc2 55%, #00a2e8 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      #${MODAL_ID}[data-card-lang="zh_cn"] .xmas-speech-bubble,
      #${MODAL_ID}[data-card-lang="zh_tw"] .xmas-speech-bubble,
      #${MODAL_ID}[data-card-lang="jp"] .xmas-speech-bubble {
        gap: 1px;
        padding-right: 11px;
      }
      #${MODAL_ID}[data-card-lang="zh_cn"] .xmas-greeting-text,
      #${MODAL_ID}[data-card-lang="zh_tw"] .xmas-greeting-text {
        font-weight: 300;
        font-size: 1.08rem;
        letter-spacing: 0.05em;
      }
      #${MODAL_ID}[data-card-lang="en"] .xmas-greeting-text,
      #${MODAL_ID}[data-card-lang="id"] .xmas-greeting-text {
        font-size: 0.84rem;
        letter-spacing: 0.01em;
      }
      #${MODAL_ID}[data-card-lang="jp"] .xmas-greeting-text,
      #${MODAL_ID}[data-card-lang="kr"] .xmas-greeting-text {
        font-size: 0.8rem;
        letter-spacing: 0.015em;
      }
      .xmas-bubble-emoji {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        font-size: 0.96rem;
        line-height: 1;
        flex-shrink: 0;
        transform-origin: bottom left;
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .xmas-speech-bubble.is-booping .xmas-bubble-emoji,
      .xmas-speech-bubble.is-chime-glow .xmas-bubble-emoji {
        transform: rotate(14deg) scale(1.18);
      }

      /* ==================== RIGHT INTERACTIVE WIDGET: PHYSICS CRYSTAL SNOW GLOBE ==================== */
      .xmas-globe-btn {
        position: relative;
        flex: 0 0 auto;
        align-self: flex-end;
        width: 68px;
        height: 74px;
        margin-left: -4px;
        margin-right: 4px;
        margin-bottom: -3px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        overflow: visible;
        -webkit-tap-highlight-color: transparent;
        animation: xmasGlobeIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both;
      }
      @keyframes xmasGlobeIn {
        0% { opacity: 0; transform: scale(0.8) translateY(5px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }
      .xmas-globe-shell {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
        transform-origin: 50% 82%;
        transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .xmas-globe-body {
        position: relative;
        z-index: 1;
        display: block;
        width: 100%;
        height: 100%;
      }
      .xmas-globe-canvas {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        z-index: 2;
        pointer-events: none;
      }
      .xmas-globe-gloss-overlay {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        z-index: 3;
        pointer-events: none;
      }
      .xmas-globe-btn:hover .xmas-globe-shell {
        transform: translateY(-2px) rotate(-4deg) scale(1.05);
      }
      .xmas-globe-btn:active .xmas-globe-shell {
        transform: scale(0.95);
      }
      .xmas-globe-btn.is-shaking .xmas-globe-shell {
        animation: xmasGlobeShake 0.56s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      @keyframes xmasGlobeShake {
        0% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
        16% { transform: rotate(-16deg) translate3d(-3px, -4px, 0) scale(1.08); }
        34% { transform: rotate(15deg) translate3d(3px, -3px, 0) scale(1.07); }
        54% { transform: rotate(-10deg) translate3d(-2px, -1px, 0) scale(1.03); }
        74% { transform: rotate(6deg) translate3d(1px, 0, 0) scale(1.01); }
        100% { transform: rotate(0deg) translate3d(0, 0, 0) scale(1); }
      }

      /* Pedestal engraved music-box plaque ornament gently pulses on chime */
      .xmas-plaque-bar {
        transform-box: fill-box;
        transform-origin: center bottom;
      }
      .xmas-globe-btn.is-shaking .xmas-plaque-bar-1 {
        animation: xmasPlaqueBounce 0.42s ease-in-out 0s 2;
      }
      .xmas-globe-btn.is-shaking .xmas-plaque-bar-2 {
        animation: xmasPlaqueBounce 0.42s ease-in-out 0.08s 2;
      }
      .xmas-globe-btn.is-shaking .xmas-plaque-bar-3 {
        animation: xmasPlaqueBounce 0.42s ease-in-out 0.16s 2;
      }
      @keyframes xmasPlaqueBounce {
        0%, 100% { transform: scaleY(1); }
        50% { transform: scaleY(1.45); }
      }

      /* Top star inside the crystal snow globe lights up on shake/hover (pure transform, zero GPU filter pass) */
      .xmas-globe-tree-star {
        transform-origin: 34px 12.6px;
        transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .xmas-globe-btn:hover .xmas-globe-tree-star,
      .xmas-globe-btn.is-shaking .xmas-globe-tree-star {
        transform: scale(1.3);
      }

      /* Crisp expanding ripple ring when clicked */
      .xmas-globe-pulse {
        position: absolute;
        left: 50%;
        top: 39%;
        width: 46px;
        height: 46px;
        margin: -23px 0 0 -23px;
        border-radius: 50%;
        border: 1.5px solid rgba(14, 165, 233, 0.72);
        opacity: 0;
        pointer-events: none;
      }
      .xmas-globe-btn.is-shaking .xmas-globe-pulse {
        animation: xmasGlobePulse 0.54s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes xmasGlobePulse {
        0% { opacity: 0.85; transform: scale(0.84); }
        100% { opacity: 0; transform: scale(1.7); }
      }

      /* Floating musical note / snowflake emitted from the snow globe */
      .xmas-globe-floaters {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: visible;
        z-index: 5;
      }
      .xmas-floater-glyph {
        position: absolute;
        left: 50%;
        top: 10px;
        font-size: 0.74rem;
        font-weight: 700;
        color: #0284c7;
        text-shadow: 0 1px 4px rgba(255, 255, 255, 0.95);
        pointer-events: none;
        animation: xmasFloaterRise 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes xmasFloaterRise {
        0% { opacity: 0; transform: translate3d(var(--fx0, 0px), 4px, 0) scale(0.65); }
        20% { opacity: 1; transform: translate3d(var(--fx1, -4px), -10px, 0) scale(1.08); }
        100% { opacity: 0; transform: translate3d(var(--fx2, 8px), -34px, 0) scale(0.88); }
      }

      /* ==================== BAND 3: REFINED LOW-PROFILE FOOTER (PALE FILIGREE + AIRY CAPTION) ==================== */
      .xmas-card-footer-wrap {
        position: relative;
        z-index: 2;
        padding: 5px 12px 6px;
        background:
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpath d='M10 1L19 10L10 19L1 10Z' fill='none' stroke='%23ffffff' stroke-opacity='0.3' stroke-width='0.75'/%3E%3Ccircle cx='10' cy='10' r='1.0' fill='%230284c7' fill-opacity='0.12'/%3E%3C/svg%3E"),
          linear-gradient(
            90deg,
            rgba(218, 237, 252, 0.5) 0%,
            rgba(238, 247, 255, 0.42) 52%,
            rgba(218, 237, 252, 0.5) 100%
          );
        background-size: 20px 20px, 100% 100%;
        border-top: 1px solid rgba(56, 152, 218, 0.2);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72);
        animation: xmasFooterIn 0.42s ease 0.2s both;
      }
      @keyframes xmasFooterIn {
        from { opacity: 0; transform: translate3d(0, 3px, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }
      .xmas-footer-inner {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
      }
      .xmas-footer-line {
        flex: 0 1 18px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(14, 132, 206, 0.32));
      }
      .xmas-footer-line.is-right {
        background: linear-gradient(90deg, rgba(14, 132, 206, 0.32), transparent);
      }
      .xmas-card-wish {
        margin: 0;
        text-align: center;
        text-wrap: balance;
        font-size: 0.60rem;
        font-weight: 400;
        line-height: 1.38;
        letter-spacing: 0.025em;
        color: rgba(24, 64, 106, 0.66);
      }

      @media (max-width: 679px) {
        #${MODAL_ID} {
          padding: 10px;
        }
        .xmas-card-modal {
          width: min(344px, calc(100vw - 20px));
        }
        .xmas-card-header {
          padding: 5px 9px 5px 10px;
        }
        .xmas-brand-text {
          font-size: 0.74rem;
        }
        .xmas-header-ticks {
          display: none;
        }
        .xmas-card-stage {
          gap: 7px;
          padding: 9px 9px 9px 10px;
        }
        .xmas-card-avatar-btn {
          width: 48px;
          height: 48px;
        }
        .xmas-avatar-badge {
          width: 13px;
          height: 13px;
        }
        .xmas-msg-meta {
          gap: 4px;
          margin-left: 6px;
        }
        .xmas-msg-sender {
          font-size: 0.58rem;
        }
        .xmas-msg-time {
          font-size: 0.53rem;
          padding: 0 4px;
        }
        .xmas-speech-bubble {
          margin-left: 6px;
          max-width: calc(100% - 6px);
          min-height: 32px;
          padding: 6px 9px 6px 9px;
          gap: 4px;
        }
        .xmas-dialog-tail {
          top: 5px;
        }
        .xmas-bubble-left-edge {
          background: linear-gradient(
            180deg,
            rgba(10, 118, 192, 0.42) 0px,
            rgba(10, 118, 192, 0.42) 6px,
            transparent 6px,
            transparent 16px,
            rgba(14, 148, 224, 0.34) 16px,
            rgba(14, 148, 224, 0.34) 100%
          );
        }
        .xmas-greeting-text {
          font-size: 0.92rem;
        }
        #${MODAL_ID}[data-card-lang="zh_cn"] .xmas-greeting-text,
        #${MODAL_ID}[data-card-lang="zh_tw"] .xmas-greeting-text {
          font-size: 0.96rem;
        }
        #${MODAL_ID}[data-card-lang="en"] .xmas-greeting-text,
        #${MODAL_ID}[data-card-lang="id"] .xmas-greeting-text {
          font-size: 0.78rem;
          letter-spacing: 0.01em;
        }
        #${MODAL_ID}[data-card-lang="jp"] .xmas-greeting-text,
        #${MODAL_ID}[data-card-lang="kr"] .xmas-greeting-text {
          font-size: 0.74rem;
          letter-spacing: 0.01em;
        }
        .xmas-card-modal > .xmas-glass-backdrop {
          inset: 4px;
          backdrop-filter: blur(7.5px);
          -webkit-backdrop-filter: blur(7.5px);
        }
        .xmas-speech-bubble-gloss::after {
          display: none;
        }
        .xmas-bubble-emoji {
          font-size: 0.82rem;
        }
        .xmas-globe-btn {
          width: 58px;
          height: 64px;
          margin-left: -3px;
          margin-right: 2px;
          margin-bottom: -3px;
        }
        .xmas-card-footer-wrap {
          padding: 4px 8px 5px;
        }
        .xmas-footer-inner {
          gap: 5px;
        }
        .xmas-footer-line {
          flex: 0 1 10px;
        }
        .xmas-card-wish {
          text-wrap: auto;
          font-size: 0.57rem;
          line-height: 1.32;
          letter-spacing: 0.005em;
        }
        #${MODAL_ID}[data-card-lang="zh_cn"] .xmas-card-wish,
        #${MODAL_ID}[data-card-lang="zh_tw"] .xmas-card-wish {
          white-space: nowrap;
        }
      }
      @media (max-width: 350px) {
        .xmas-greeting-text {
          white-space: normal;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .xmas-mini-prism i,
        .xmas-date-dot,
        .xmas-header-flake,
        .xmas-card-avatar-btn,
        .xmas-avatar-orbit,
        .xmas-hat-enter,
        .xmas-card-hat-wrap,
        .xmas-msg-meta,
        .xmas-bubble-enter,
        .xmas-speech-bubble,
        .xmas-speech-bubble-gloss::after,
        .xmas-bubble-star,
        .xmas-globe-btn,
        .xmas-globe-flakes,
        .xmas-plaque-bar,
        .xmas-card-footer-wrap {
          animation: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ==================== CARD-SCOPED RHYTHMIC AURORA WAVE & SNOW CANVAS ==================== */
  function initFxParticles(w, h) {
    fxParticles = [];
    const count = (window.innerWidth || 1280) <= 680 ? 20 : 30;
    for (let i = 0; i < count; i++) {
      const layer = i % 3;
      fxParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: layer === 0 ? 1.1 + Math.random() * 0.7 : layer === 1 ? 1.7 + Math.random() * 0.9 : 2.3 + Math.random() * 1.1,
        vy: (layer === 0 ? 9 : layer === 1 ? 16 : 24) + Math.random() * 8,
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        freq: 0.9 + Math.random() * 1.2,
        alpha: layer === 0 ? 0.45 : layer === 1 ? 0.72 : 0.94,
        star: layer === 2 && i % 3 === 0,
      });
    }
  }

  function initGlobePhysics() {
    globeMotes = [];
    const cx = 34;
    const cy = 28;
    const maxR = 19.5;
    for (let i = 0; i < 28; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * (maxR - 2);
      const kind = i % 7 === 0 ? "star" : i % 5 === 0 ? "gold" : i % 3 === 0 ? "ice" : "snow";
      globeMotes.push({
        x: cx + Math.cos(ang) * dist,
        y: cy + Math.sin(ang) * dist,
        vx: (Math.random() - 0.5) * 10,
        vy: 4 + Math.random() * 10,
        r: kind === "star" ? 1.7 : kind === "gold" ? 1.25 : 0.9 + Math.random() * 0.95,
        kind,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 4,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function resizeGlobeCanvas() {
    if (!globeCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, IS_MOBILE_CARD ? 1.5 : 1.75);
    const w = 68;
    const h = 74;
    if (globeCanvas.width !== Math.round(w * dpr) || globeCanvas.height !== Math.round(h * dpr)) {
      globeCanvas.width = Math.round(w * dpr);
      globeCanvas.height = Math.round(h * dpr);
    }
    if (globeCtx) globeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!globeMotes.length) initGlobePhysics();
  }

  function impulseGlobePhysics(power) {
    if (!globeMotes.length) initGlobePhysics();
    const cx = 34;
    const cy = 28;
    const swirlDir = globeClicks % 2 === 0 ? 1 : -1;
    for (let i = 0; i < globeMotes.length; i++) {
      const m = globeMotes[i];
      const dx = m.x - cx;
      const dy = m.y - cy;
      const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.9;
      const burst = (55 + Math.random() * 95) * power;
      // Tangential swirl + chaotic upward launch so particles bounce wildly off the glass dome
      m.vx += (-Math.sin(ang) * swirlDir * burst * 0.72) + (Math.random() - 0.5) * 90 * power;
      m.vy += (-Math.abs(Math.cos(ang)) * burst * 0.75) - (40 + Math.random() * 65) * power;
      m.vrot = (Math.random() - 0.5) * 16;
    }
  }

  function spawnShakenSnowflakes(gx, gy, count) {
    const n = count || 14;
    for (let i = 0; i < n; i++) {
      // Fan outward mainly leftward/upward into the open translucent card space
      const ang = -Math.PI * (0.15 + Math.random() * 1.15);
      const spd = 48 + Math.random() * 96;
      const type = i % 3 === 0 ? "flake" : i % 3 === 1 ? "crystal" : "dot";
      shakenFlakes.push({
        x: gx + (Math.random() - 0.5) * 18,
        y: gy + (Math.random() - 0.5) * 16,
        vx: Math.cos(ang) * spd - 18,
        vy: Math.sin(ang) * spd - 12,
        r: type === "flake" ? 3.8 + Math.random() * 2.4 : 2.0 + Math.random() * 1.8,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 7.5,
        life: 0,
        maxLife: 1.15 + Math.random() * 0.75,
        type,
      });
    }
    if (shakenFlakes.length > 56) shakenFlakes.splice(0, shakenFlakes.length - 56);
  }

  function drawCrispSnowflake(c, x, y, r, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.lineWidth = Math.max(0.8, r * 0.22);
    c.lineCap = "round";
    c.beginPath();
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      const dx = Math.cos(a) * r;
      const dy = Math.sin(a) * r;
      c.moveTo(-dx, -dy);
      c.lineTo(dx, dy);
    }
    c.stroke();
    c.restore();
  }

  function stepAndDrawGlobePhysics(dt, t) {
    if (!globeCtx || !globeMotes.length) return;
    const cx = 34;
    const cy = 28;
    const domeR = 20.6;
    const floorY = 42.5;
    globeCtx.clearRect(0, 0, 68, 74);
    globeCtx.save();
    globeCtx.beginPath();
    globeCtx.arc(cx, cy, domeR, 0, Math.PI * 2);
    globeCtx.clip();

    for (let i = 0; i < globeMotes.length; i++) {
      const m = globeMotes[i];
      // Viscous fluid drag + gentle snow gravity + subtle buoyant flutter
      const drag = Math.pow(0.28, dt);
      m.vx *= drag;
      m.vy = m.vy * drag + 16 * dt;
      m.x += (m.vx + Math.sin(t * 1.8 + m.phase) * 4.5) * dt;
      m.y += m.vy * dt;
      m.rot += m.vrot * dt;
      m.vrot *= Math.pow(0.4, dt);

      // Circular glass-dome wall elastic deflection
      const dx = m.x - cx;
      const dy = m.y - cy;
      const dist = Math.hypot(dx, dy);
      const limit = domeR - m.r - 0.6;
      if (dist > limit && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;
        m.x = cx + nx * limit;
        m.y = cy + ny * limit;
        const dot = m.vx * nx + m.vy * ny;
        if (dot > 0) {
          m.vx -= 1.62 * dot * nx;
          m.vy -= 1.62 * dot * ny;
        }
      }
      // Snowbed floor bounce or slow drift recycle
      if (m.y > floorY) {
        if (Math.abs(m.vy) > 18) {
          m.y = floorY;
          m.vy = -Math.abs(m.vy) * 0.48;
          m.vx *= 0.8;
        } else {
          m.y = cy - domeR + 2 + Math.random() * 4;
          m.x = cx + (Math.random() - 0.5) * 26;
          m.vy = 4 + Math.random() * 6;
        }
      }

      if (m.kind === "star") {
        globeCtx.fillStyle = "#ffffff";
        globeCtx.globalAlpha = 0.95;
        drawFourPointStar(globeCtx, m.x, m.y, m.r * 1.25);
      } else if (m.kind === "gold") {
        globeCtx.fillStyle = "#fef08a";
        globeCtx.globalAlpha = 0.92;
        globeCtx.beginPath();
        globeCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        globeCtx.fill();
      } else if (m.kind === "ice") {
        globeCtx.strokeStyle = "#e0f2fe";
        globeCtx.globalAlpha = 0.9;
        drawCrispSnowflake(globeCtx, m.x, m.y, m.r * 1.4, m.rot);
      } else {
        globeCtx.fillStyle = "#ffffff";
        globeCtx.globalAlpha = 0.92;
        globeCtx.beginPath();
        globeCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        globeCtx.fill();
      }
    }
    globeCtx.globalAlpha = 1;
    globeCtx.restore();
  }

  function ensureBloomSprites() {
    if (bloomSprites) return bloomSprites;
    const makeSprite = (innerColor) => {
      const c = document.createElement("canvas");
      c.width = 64;
      c.height = 64;
      const gctx = c.getContext("2d", CANVAS_CTX_OPTS);
      if (gctx) {
        const g = gctx.createRadialGradient(32, 32, 1, 32, 32, 31);
        g.addColorStop(0, innerColor);
        g.addColorStop(0.55, "rgba(255, 255, 255, 0.08)");
        g.addColorStop(1, "rgba(255, 255, 255, 0)");
        gctx.fillStyle = g;
        gctx.fillRect(0, 0, 64, 64);
      }
      return c;
    };
    bloomSprites = [makeSprite("rgba(255, 255, 255, 0.30)"), makeSprite("rgba(186, 230, 253, 0.23)")];
    return bloomSprites;
  }

  function ensureParticleSprites() {
    if (particleSprites) return particleSprites;
    const makeDot = (color) => {
      const c = document.createElement("canvas");
      c.width = 16;
      c.height = 16;
      const g = c.getContext("2d", CANVAS_CTX_OPTS);
      if (g) {
        g.fillStyle = color;
        g.beginPath();
        g.arc(8, 8, 6.5, 0, Math.PI * 2);
        g.fill();
      }
      return c;
    };
    const makeStar = (color) => {
      const c = document.createElement("canvas");
      c.width = 20;
      c.height = 20;
      const g = c.getContext("2d", CANVAS_CTX_OPTS);
      if (g) {
        g.fillStyle = color;
        drawFourPointStar(g, 10, 10, 8.8);
      }
      return c;
    };
    particleSprites = {
      whiteDot: makeDot("#ffffff"),
      iceDot: makeDot("#dbeafe"),
      whiteStar: makeStar("#ffffff"),
      cyanStar: makeStar("#00aeef"),
      skyStar: makeStar("#38bdf8"),
    };
    return particleSprites;
  }

  function resizeFxCanvas() {
    if (!fxCanvas || !overlayEl) return;
    const stage = overlayEl.querySelector(".hud-stage");
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, IS_MOBILE_CARD ? 1.5 : 1.75);
    fxW = rect.width;
    fxH = rect.height;
    fxRectLeft = rect.left;
    fxRectTop = rect.top;
    fxCanvas.width = Math.max(1, Math.round(fxW * dpr));
    fxCanvas.height = Math.max(1, Math.round(fxH * dpr));
    if (fxCtx) fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!fxParticles.length) {
      initFxParticles(fxW, fxH);
    } else {
      for (let i = 0; i < fxParticles.length; i++) {
        if (fxParticles[i].x > fxW) fxParticles[i].x = Math.random() * fxW;
        if (fxParticles[i].y > fxH) fxParticles[i].y = Math.random() * fxH;
      }
    }
    resizeGlobeCanvas();
  }

  function onCardResize() {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0;
      if (openState) resizeFxCanvas();
    }, 120);
  }

  function spawnCanvasSparks(cx, cy, count) {
    const n = count || 12;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.38;
      const spd = 44 + Math.random() * 78;
      fxSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 14,
        r: 2.2 + Math.random() * 2.3,
        life: 0,
        maxLife: 0.52 + Math.random() * 0.28,
        cyan: i % 2 === 0,
      });
    }
  }

  function drawFourPointStar(c, x, y, r) {
    c.beginPath();
    c.moveTo(x, y - r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r);
    c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r);
    c.closePath();
    c.fill();
  }

  function tickFx(ts) {
    if (!openState || !fxCtx || document.hidden) {
      fxRaf = 0;
      fxLastTs = 0;
      return;
    }
    fxRaf = window.requestAnimationFrame(tickFx);

    // Adaptive frame cap: desktop ~60fps, mobile ~30fps at rest boosting smoothly to ~60fps during shakes/bursts
    const burstHot = ts < fxBurstUntil || shakenFlakes.length > 0 || fxSparks.length > 0;
    const minFrameMs = burstHot ? FX_ACTIVE_FRAME_MS : FX_IDLE_FRAME_MS;
    if (fxLastTs && ts > fxLastTs && ts - fxLastTs < minFrameMs) {
      return;
    }
    const dt = fxLastTs ? Math.min(0.05, Math.max(0.001, (ts - fxLastTs) / 1000)) : 0.016;
    fxLastTs = ts;
    const t = ts * 0.001;

    if (!fxW || !fxH) {
      resizeFxCanvas();
      if (!fxW || !fxH) return;
    }

    if (windGust > 0.01) {
      windGust *= Math.pow(0.18, dt);
    } else {
      windGust = 0;
    }

    fxCtx.clearRect(0, 0, fxW, fxH);

    // 1. 2D multi-node organic emerging/receding light blooms via pre-baked sprites (zero per-frame gradient allocations)
    const blooms = ensureBloomSprites();
    const ps = ensureParticleSprites();
    for (let i = 0; i < RHYTHM_NODES.length; i++) {
      const n = RHYTHM_NODES[i];
      const wave = 0.5 + 0.5 * Math.sin(t * n.speed + n.phase);
      const ease = wave * wave * (3 - 2 * wave);
      if (ease < 0.04) continue;
      const nx = fxW * (n.rx + Math.cos(t * 0.45 + n.phase) * 0.035);
      const ny = fxH * (n.ry + Math.sin(t * 0.52 + n.phase) * 0.045);
      const rad = fxW * n.r * (0.52 + ease * 0.62);
      fxCtx.globalAlpha = ease;
      fxCtx.drawImage(blooms[n.sky], nx - rad, ny - rad, rad * 2, rad * 2);
    }
    fxCtx.globalAlpha = 1;

    // 2. Crisp falling snow particles via pre-baked sprites (zero per-particle path tessellation)
    for (let i = 0; i < fxParticles.length; i++) {
      const p = fxParticles[i];
      p.y += (p.vy + windGust * 26) * dt;
      p.x += (p.vx + Math.sin(t * p.freq + p.phase) * 11 - windGust * 52) * dt;

      if (pointerActive) {
        const dx = p.x - pointerX;
        const dy = p.y - pointerY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 > 1 && dist2 < 4225) {
          const dist = Math.sqrt(dist2);
          const push = ((65 - dist) / 65) * 60 * dt;
          p.x += (dx / dist) * push;
          p.y += (dy / dist) * push * 0.6;
        }
      }

      if (p.y > fxH + 6) {
        p.y = -5;
        p.x = Math.random() * fxW;
      }
      if (p.x < -8) p.x = fxW + 6;
      if (p.x > fxW + 8) p.x = -6;

      fxCtx.globalAlpha = p.alpha;
      if (p.star) {
        const sr = p.r * 1.65;
        fxCtx.drawImage(ps.whiteStar, p.x - sr, p.y - sr, sr * 2, sr * 2);
      } else {
        const dr = p.r * 1.15;
        fxCtx.drawImage(p.r > 1.8 ? ps.whiteDot : ps.iceDot, p.x - dr, p.y - dr, dr * 2, dr * 2);
      }
    }

    // 3. Shaken-out tumbling snowflakes & ice crystals ejected from the snow globe
    for (let i = shakenFlakes.length - 1; i >= 0; i--) {
      const f = shakenFlakes[i];
      f.life += dt;
      if (f.life >= f.maxLife) {
        shakenFlakes.splice(i, 1);
        continue;
      }
      const prog = f.life / f.maxLife;
      const airDrag = Math.pow(0.24, dt);
      f.vx *= airDrag;
      f.vy = f.vy * airDrag + 28 * dt;
      f.x += (f.vx + Math.sin(t * 5 + i) * 9) * dt;
      f.y += f.vy * dt;
      f.rot += f.vrot * dt;

      const fade = prog < 0.15 ? prog / 0.15 : 1 - Math.pow((prog - 0.15) / 0.85, 1.6);
      fxCtx.globalAlpha = Math.max(0, fade * 0.95);
      if (f.type === "flake") {
        fxCtx.strokeStyle = "#ffffff";
        drawCrispSnowflake(fxCtx, f.x, f.y, f.r, f.rot);
      } else if (f.type === "crystal") {
        const sr = f.r * 1.3;
        fxCtx.drawImage(ps.skyStar, f.x - sr, f.y - sr, sr * 2, sr * 2);
      } else {
        const dr = f.r * 0.85;
        fxCtx.drawImage(ps.whiteDot, f.x - dr, f.y - dr, dr * 2, dr * 2);
      }
    }

    // 4. Interactive sparks from avatar boops & snow-globe shakes
    for (let i = fxSparks.length - 1; i >= 0; i--) {
      const s = fxSparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        fxSparks.splice(i, 1);
        continue;
      }
      const prog = s.life / s.maxLife;
      s.vx *= 1 - 2.4 * dt;
      s.vy = s.vy * (1 - 2.2 * dt) + 26 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      fxCtx.globalAlpha = 1 - prog * prog;
      const sr = s.r * (1.4 - prog * 0.6);
      fxCtx.drawImage(s.cyan ? ps.cyanStar : ps.whiteStar, s.x - sr, s.y - sr, sr * 2, sr * 2);
    }
    fxCtx.globalAlpha = 1;

    // 5. Internal 2D snow-globe physics (full rate while shaking/settling, half-rate when calm to halve bitmap uploads)
    if (burstHot) {
      globeFrameSkip = 0;
      stepAndDrawGlobePhysics(dt, t);
    } else {
      globeFrameSkip = (globeFrameSkip + 1) & 1;
      if (globeFrameSkip === 0) {
        stepAndDrawGlobePhysics(Math.min(0.064, dt * 2), t);
      }
    }
  }

  function onCardVisibilityChange() {
    if (!openState) return;
    if (document.hidden) {
      if (fxRaf) {
        window.cancelAnimationFrame(fxRaf);
        fxRaf = 0;
      }
      fxLastTs = 0;
    } else {
      startFxLoop();
    }
  }

  function startFxLoop() {
    if (!openState || !fxCanvas) return;
    resizeFxCanvas();
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Still render one crisp static frame of snow inside the crystal globe
      stepAndDrawGlobePhysics(0.001, 0);
      return;
    }
    if (!fxRaf && !document.hidden) {
      fxLastTs = 0;
      fxRaf = window.requestAnimationFrame(tickFx);
    }
  }

  function stopFxLoop() {
    if (fxRaf) {
      window.cancelAnimationFrame(fxRaf);
      fxRaf = 0;
    }
    fxLastTs = 0;
    pointerActive = false;
    windGust = 0;
    fxSparks.length = 0;
    shakenFlakes.length = 0;
  }

  function onCardPointerMove(e) {
    if (!overlayEl || e.pointerType === "touch" || !fxW || !fxH) return;
    pointerX = e.clientX - fxRectLeft;
    pointerY = e.clientY - fxRectTop;
    pointerActive = true;
  }

  function onCardPointerLeave() {
    pointerActive = false;
  }

  function triggerAvatarBoop(quietBubble) {
    if (!overlayEl) return;
    const avatarBtn = overlayEl.querySelector(".xmas-card-avatar-btn");
    const bubble = overlayEl.querySelector(".xmas-speech-bubble");
    const stage = overlayEl.querySelector(".hud-stage");
    if (!avatarBtn) return;

    avatarBtn.classList.remove("is-booping");
    if (bubble && !quietBubble) bubble.classList.remove("is-booping");
    void avatarBtn.offsetWidth;
    avatarBtn.classList.add("is-booping");
    if (bubble && !quietBubble) bubble.classList.add("is-booping");

    if (stage && !quietBubble) {
      fxBurstUntil = performance.now() + 1200;
      const sRect = stage.getBoundingClientRect();
      const aRect = avatarBtn.getBoundingClientRect();
      spawnCanvasSparks(aRect.left - sRect.left + aRect.width * 0.5, aRect.top - sRect.top + aRect.height * 0.5, 11);
    }

    if (boopTimer) window.clearTimeout(boopTimer);
    boopTimer = window.setTimeout(() => {
      boopTimer = 0;
      if (avatarBtn) avatarBtn.classList.remove("is-booping");
      if (bubble) bubble.classList.remove("is-booping");
    }, 540);
  }

  function spawnGlobeFloater(globeBtn, isMilestone) {
    const host = globeBtn && globeBtn.querySelector(".xmas-globe-floaters");
    if (!host) return;
    const glyphs = isMilestone ? ["♪", "✦", "❄"] : [["♪", "♫", "✦", "❄"][globeClicks % 4]];
    glyphs.forEach((ch, idx) => {
      while (host.childElementCount >= 8 && host.firstElementChild) {
        host.removeChild(host.firstElementChild);
      }
      const el = document.createElement("span");
      el.className = "xmas-floater-glyph";
      el.textContent = ch;
      const spread = (idx - (glyphs.length - 1) / 2) * 14 + (Math.random() - 0.5) * 8;
      el.style.setProperty("--fx0", `${(spread * 0.3).toFixed(1)}px`);
      el.style.setProperty("--fx1", `${(spread * 0.7).toFixed(1)}px`);
      el.style.setProperty("--fx2", `${(spread * 1.4).toFixed(1)}px`);
      host.appendChild(el);
      window.setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 880);
    });
  }

  function triggerSnowGlobeShake() {
    if (!overlayEl) return;
    const globeBtn = overlayEl.querySelector("#xmas-snow-globe-btn");
    const bubble = overlayEl.querySelector(".xmas-speech-bubble");
    const stage = overlayEl.querySelector(".hud-stage");
    if (!globeBtn) return;

    const phraseIdx = globeClicks % WISH_PHRASES.length;
    globeClicks += 1;
    const isMilestone = !!(WISH_PHRASES[phraseIdx] && WISH_PHRASES[phraseIdx].milestone);

    globeBtn.classList.remove("is-shaking");
    void globeBtn.offsetWidth;
    globeBtn.classList.add("is-shaking");

    fxBurstUntil = performance.now() + 2400;
    windGust = Math.min(2.8, windGust + (isMilestone ? 2.2 : 1.25));
    impulseGlobePhysics(isMilestone ? 1.45 : 1.0);
    playWishPhrase(phraseIdx);
    spawnGlobeFloater(globeBtn, isMilestone);
    triggerAvatarBoop(true);

    if (stage) {
      const sRect = stage.getBoundingClientRect();
      const gRect = globeBtn.getBoundingClientRect();
      const gx = gRect.left - sRect.left + gRect.width * 0.5;
      const gy = gRect.top - sRect.top + gRect.height * 0.36;
      spawnShakenSnowflakes(gx, gy, isMilestone ? 22 : 13);
      spawnCanvasSparks(gx, gy, isMilestone ? 18 : 10);
      if (isMilestone) {
        spawnCanvasSparks(sRect.width * 0.42, sRect.height * 0.45, 14);
      }
    }

    if (bubble && isMilestone) {
      bubble.classList.add("is-chime-glow");
      window.setTimeout(() => {
        if (bubble) bubble.classList.remove("is-chime-glow");
      }, 650);
    }

    if (globeTimer) window.clearTimeout(globeTimer);
    globeTimer = window.setTimeout(() => {
      globeTimer = 0;
      if (globeBtn) globeBtn.classList.remove("is-shaking");
    }, 580);
  }

  function buildModalMarkup() {
    return `
      <div class="modal-card xmas-card-modal hud-modal">
        <div class="xmas-glass-backdrop" aria-hidden="true"></div>
        <span class="xmas-bezel-rim" aria-hidden="true"></span>
        <span class="xmas-bezel-lip" aria-hidden="true"></span>
        <span class="xmas-bezel-seam" aria-hidden="true"></span>
        <div class="hud-chassis">
          <div class="hud-plate">
            <div class="hud-stage">
              <canvas class="xmas-card-fx-canvas" aria-hidden="true"></canvas>

              <div class="xmas-card-header">
                <div class="xmas-card-brand">
                  <span class="xmas-mini-prism" aria-hidden="true"><i></i><i></i></span>
                  <span class="xmas-brand-text font-ba">KIVOTOS<span class="brand-ue">UE</span></span>
                </div>
                <div class="xmas-header-decor" aria-hidden="true">
                  <span class="xmas-header-ticks"><i></i><i></i><i></i></span>
                  <svg class="xmas-header-flake" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                    <path d="M12 2.5v19M3.77 7.25l16.46 9.5M20.23 7.25l-16.46 9.5"/>
                    <circle cx="12" cy="12" r="2.2" fill="rgba(255,255,255,0.85)" stroke="currentColor" stroke-width="1.4"/>
                    <circle cx="12" cy="3.2" r="1.05" fill="currentColor" stroke="none"/>
                    <circle cx="12" cy="20.8" r="1.05" fill="currentColor" stroke="none"/>
                    <circle cx="4.38" cy="7.6" r="1.05" fill="currentColor" stroke="none"/>
                    <circle cx="19.62" cy="16.4" r="1.05" fill="currentColor" stroke="none"/>
                    <circle cx="19.62" cy="7.6" r="1.05" fill="currentColor" stroke="none"/>
                    <circle cx="4.38" cy="16.4" r="1.05" fill="currentColor" stroke="none"/>
                  </svg>
                </div>
                <button type="button" class="close-modal-btn hud-close-btn xmas-card-close" id="close-xmas-card-btn" aria-label="Close">
                  <span class="hud-close-x" aria-hidden="true">
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5"/>
                    </svg>
                  </span>
                </button>
              </div>

              <div class="xmas-card-stage">
                <button type="button" class="xmas-card-avatar-btn" aria-label="Sparkle">
                  <svg class="xmas-avatar-orbit" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="47.5" stroke="currentColor" stroke-width="1.05" stroke-dasharray="3 5"/>
                    <circle cx="50" cy="2.5" r="2.2" fill="#00aeef"/>
                  </svg>
                  <div class="xmas-avatar-ring">
                    <img class="xmas-card-avatar-img" src="${AVATAR_SRC}" alt="Merry Christmas" width="220" height="220" decoding="async" draggable="false" />
                  </div>
                  <span class="xmas-avatar-badge" aria-hidden="true">
                    <svg width="8" height="8" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 0.8Q8 8 15.2 8Q8 8 8 15.2Q8 8 0.8 8Q8 8 8 0.8Z"/>
                    </svg>
                  </span>
                  <span class="xmas-hat-enter" aria-hidden="true">
                    <span class="xmas-card-hat-wrap">
                      <img class="xmas-card-hat-img" src="${HAT_SRC}" alt="" width="108" height="101" decoding="async" draggable="false" />
                    </span>
                  </span>
                </button>

                <div class="xmas-dialog-col">
                  <div class="xmas-msg-meta">
                    <span class="xmas-msg-online" aria-hidden="true"></span>
                    <span class="xmas-msg-sender" id="xmas-msg-sender">KivotosUE</span>
                    <span class="xmas-msg-time" id="xmas-msg-time">25日 00:00</span>
                    <span class="xmas-msg-read" aria-hidden="true">
                      <svg width="12" height="9" viewBox="0 0 14 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M1 5.4 3.5 8 8.2 2.2"/>
                        <path d="M5.4 5.4 7.9 8 12.8 2.2"/>
                      </svg>
                    </span>
                  </div>
                  <div class="xmas-bubble-enter">
                    <div class="xmas-speech-bubble">
                      <span class="xmas-bubble-left-edge" aria-hidden="true"></span>
                      <svg class="xmas-dialog-tail" viewBox="0 0 7 12" fill="none" aria-hidden="true">
                        <polygon points="7,1 0.8,6 7,11" fill="rgba(246,251,255,0.8)"/>
                        <line x1="1.8" y1="6" x2="7" y2="2" stroke="rgba(10,68,130,0.14)" stroke-width="1"/>
                        <polyline points="7,1 0.8,6 7,11" stroke="rgba(10,118,192,0.42)" stroke-width="1" stroke-linejoin="miter"/>
                      </svg>
                      <div class="xmas-speech-bubble-gloss" aria-hidden="true"></div>
                      <p class="xmas-greeting-text" id="xmas-card-greeting">老师，圣诞快乐！</p>
                      <span class="xmas-bubble-emoji" aria-hidden="true">🎉</span>
                    </div>
                  </div>
                </div>

                <button type="button" class="xmas-globe-btn" id="xmas-snow-globe-btn" aria-label="Shake snow globe">
                  <span class="xmas-globe-pulse" aria-hidden="true"></span>
                  <span class="xmas-globe-floaters" aria-hidden="true"></span>
                  <span class="xmas-globe-shell" aria-hidden="true">
                    <svg class="xmas-globe-body" viewBox="0 0 68 74" fill="none">
                      <defs>
                        <clipPath id="xmas-globe-clip">
                          <circle cx="34" cy="28" r="21"/>
                        </clipPath>
                        <radialGradient id="xmas-globe-glass" cx="36%" cy="28%" r="72%">
                          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.86"/>
                          <stop offset="52%" stop-color="#e8f5ff" stop-opacity="0.52"/>
                          <stop offset="86%" stop-color="#bae6fd" stop-opacity="0.58"/>
                          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.7"/>
                        </radialGradient>
                        <linearGradient id="xmas-globe-base" x1="14" y1="49" x2="54" y2="66" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#0369a1"/>
                          <stop offset="35%" stop-color="#0ea5e9"/>
                          <stop offset="68%" stop-color="#38bdf8"/>
                          <stop offset="100%" stop-color="#0369a1"/>
                        </linearGradient>
                        <linearGradient id="xmas-globe-collar" x1="16" y1="47" x2="52" y2="51" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#e0f2fe"/>
                          <stop offset="50%" stop-color="#ffffff"/>
                          <stop offset="100%" stop-color="#bae6fd"/>
                        </linearGradient>
                      </defs>
                      <ellipse cx="34" cy="69.5" rx="19.5" ry="2.8" fill="rgba(10,64,126,0.16)"/>
                      <circle cx="34" cy="28" r="22" fill="url(#xmas-globe-glass)" stroke="rgba(14,148,224,0.62)" stroke-width="1.2"/>
                      <g clip-path="url(#xmas-globe-clip)">
                        <path d="M11 43.5 Q22 39 34 40.8 Q45 42.6 57 42.8 L57 52 L11 52 Z" fill="rgba(255,255,255,0.95)"/>
                        <path d="M12 43.2 Q23 39 34 40.6 Q45 42.2 56 42.5" stroke="rgba(125,211,252,0.75)" stroke-width="0.9" fill="none"/>
                        <ellipse cx="34" cy="41.2" rx="9.5" ry="1.8" fill="rgba(14,132,206,0.12)"/>
                        <rect x="32.2" y="36" width="3.6" height="5.4" rx="0.8" fill="#0c4a6e" opacity="0.68"/>
                        <polygon points="34,27 22.8,37.8 45.2,37.8" fill="#0284c7" stroke="#ffffff" stroke-width="0.75" stroke-linejoin="round"/>
                        <polygon points="34,22 24.4,31.8 43.6,31.8" fill="#0ea5e9" stroke="#ffffff" stroke-width="0.75" stroke-linejoin="round"/>
                        <polygon points="34,17.4 26.4,25.6 41.6,25.6" fill="#38bdf8" stroke="#ffffff" stroke-width="0.75" stroke-linejoin="round"/>
                        <polygon points="34,13.6 28.6,20.2 39.4,20.2" fill="#7dd3fc" stroke="#ffffff" stroke-width="0.75" stroke-linejoin="round"/>
                        <circle cx="29.5" cy="34.2" r="1.25" fill="#fef08a"/>
                        <circle cx="38.2" cy="34.8" r="1.15" fill="#ffffff"/>
                        <circle cx="36.4" cy="28.4" r="1.2" fill="#fef08a"/>
                        <circle cx="30.2" cy="28.8" r="1.05" fill="#e0f2fe"/>
                        <circle cx="33.8" cy="22.8" r="1.1" fill="#ffffff"/>
                        <circle cx="36.2" cy="18.6" r="0.95" fill="#fef08a"/>
                        <path class="xmas-globe-tree-star" d="M34 8.8 Q34 12.6 37.8 12.6 Q34 12.6 34 16.4 Q34 12.6 30.2 12.6 Q34 12.6 34 8.8 Z" fill="#00aeef" stroke="#ffffff" stroke-width="0.7"/>
                      </g>
                      <rect x="17" y="47.2" width="34" height="3.6" rx="1.8" fill="url(#xmas-globe-collar)" stroke="rgba(14,148,224,0.48)" stroke-width="0.9"/>
                      <path d="M19 50.6 H49 L52.4 63.4 Q52.8 65.4 50.6 65.4 H17.4 Q15.2 65.4 15.6 63.4 Z" fill="url(#xmas-globe-base)" stroke="rgba(255,255,255,0.78)" stroke-width="0.95"/>
                      <path d="M18.6 63.2 H49.4" stroke="rgba(255,255,255,0.38)" stroke-width="0.9" stroke-linecap="round"/>
                      <rect x="22.5" y="53.6" width="23" height="8.2" rx="2" fill="rgba(255,255,255,0.92)" stroke="rgba(3,105,161,0.22)" stroke-width="0.7"/>
                      <path d="M26.2 57.7 L27.3 56.6 L28.4 57.7 L27.3 58.8 Z" fill="#7dd3fc"/>
                      <path d="M39.6 57.7 L40.7 56.6 L41.8 57.7 L40.7 58.8 Z" fill="#7dd3fc"/>
                      <rect class="xmas-plaque-bar xmas-plaque-bar-1" x="30.6" y="56.5" width="1.5" height="3.1" rx="0.75" fill="#38bdf8"/>
                      <rect class="xmas-plaque-bar xmas-plaque-bar-2" x="33.25" y="55.2" width="1.5" height="4.4" rx="0.75" fill="#0284c7"/>
                      <rect class="xmas-plaque-bar xmas-plaque-bar-3" x="35.9" y="56.1" width="1.5" height="3.5" rx="0.75" fill="#0ea5e9"/>
                    </svg>
                    <canvas class="xmas-globe-canvas" width="68" height="74"></canvas>
                    <svg class="xmas-globe-gloss-overlay" viewBox="0 0 68 74" fill="none">
                      <path d="M18.8 19.6 A18 18 0 0 1 30.4 10.2" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>
                      <circle cx="16.4" cy="24.2" r="1.2" fill="#ffffff" opacity="0.85"/>
                      <path d="M47.8 37.8 A18 18 0 0 1 41.6 43.4" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
                    </svg>
                  </span>
                </button>
              </div>

              <div class="xmas-card-footer-wrap">
                <div class="xmas-footer-inner">
                  <span class="xmas-footer-line" aria-hidden="true"></span>
                  <p class="xmas-card-wish" id="xmas-card-wish"></p>
                  <span class="xmas-footer-line is-right" aria-hidden="true"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function onKeyDown(e) {
    if (e.key === "Escape" && openState) {
      e.preventDefault();
      close();
    }
  }

  function close() {
    if (!openState || !overlayEl) return;
    openState = false;
    stopFxLoop();
    if (boopTimer) {
      window.clearTimeout(boopTimer);
      boopTimer = 0;
    }
    if (globeTimer) {
      window.clearTimeout(globeTimer);
      globeTimer = 0;
    }
    if (resizeTimer) {
      window.clearTimeout(resizeTimer);
      resizeTimer = 0;
    }
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("resize", onCardResize);
    document.removeEventListener("visibilitychange", onCardVisibilityChange);
    // Smoothly fade out any playing phrase and release WebAudio hardware stream on close
    if (audioCtx) {
      stopActivePhrase(0.14);
      if (audioCloseTimer) window.clearTimeout(audioCloseTimer);
      audioCloseTimer = window.setTimeout(() => {
        audioCloseTimer = 0;
        if (!openState && audioCtx) {
          const ctxToClose = audioCtx;
          audioCtx = null;
          ctxToClose.close().catch(() => {});
        }
      }, 220);
    }
    overlayEl.classList.add("is-closing");
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      closeTimer = 0;
      // Thoroughly destroy modal DOM, GPU canvas textures, sprites, observer & injected <style>
      // so zero residual layers, listeners, or memory remain once the greeting card closes.
      if (langObserver) {
        langObserver.disconnect();
        langObserver = null;
      }
      if (fxCanvas) {
        fxCanvas.width = 0;
        fxCanvas.height = 0;
      }
      if (globeCanvas) {
        globeCanvas.width = 0;
        globeCanvas.height = 0;
      }
      fxCanvas = null;
      fxCtx = null;
      globeCanvas = null;
      globeCtx = null;
      fxW = 0;
      fxH = 0;
      fxParticles = [];
      globeMotes = [];
      bloomSprites = null;
      particleSprites = null;
      if (overlayEl && overlayEl.parentNode) {
        overlayEl.parentNode.removeChild(overlayEl);
      }
      overlayEl = null;
      const styleEl = document.getElementById(STYLE_ID);
      if (styleEl && styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl);
      }
      window.dispatchEvent(new CustomEvent("kivotos:xmas-card-closed"));
    }, 190);
  }

  function open() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    if (audioCloseTimer) {
      window.clearTimeout(audioCloseTimer);
      audioCloseTimer = 0;
    }
    injectStyle();
    if (!overlayEl) {
      overlayEl = document.createElement("div");
      overlayEl.id = MODAL_ID;
      overlayEl.className = "modal-overlay";
      overlayEl.setAttribute("role", "dialog");
      overlayEl.setAttribute("aria-modal", "true");
      overlayEl.innerHTML = buildModalMarkup();
      overlayEl.addEventListener("click", (e) => {
        if (e.target === overlayEl) close();
      });
      const closeBtn = overlayEl.querySelector("#close-xmas-card-btn");
      if (closeBtn) closeBtn.addEventListener("click", close);
      const avatarBtn = overlayEl.querySelector(".xmas-card-avatar-btn");
      if (avatarBtn) avatarBtn.addEventListener("click", () => triggerAvatarBoop(false));
      const globeBtn = overlayEl.querySelector("#xmas-snow-globe-btn");
      if (globeBtn) globeBtn.addEventListener("click", triggerSnowGlobeShake);
      const cardEl = overlayEl.querySelector(".xmas-card-modal");
      if (cardEl) {
        cardEl.addEventListener("pointermove", onCardPointerMove);
        cardEl.addEventListener("pointerleave", onCardPointerLeave);
      }
      // Hardware-accelerated 2D contexts on desktop (<1ms/s Paint); software 2D only on standalone Android Chrome.
      fxCanvas = overlayEl.querySelector(".xmas-card-fx-canvas");
      fxCtx = fxCanvas ? fxCanvas.getContext("2d", CANVAS_CTX_OPTS) : null;
      globeCanvas = overlayEl.querySelector(".xmas-globe-canvas");
      globeCtx = globeCanvas ? globeCanvas.getContext("2d", CANVAS_CTX_OPTS) : null;
      document.body.appendChild(overlayEl);

      if (typeof MutationObserver !== "undefined" && !langObserver) {
        langObserver = new MutationObserver(syncCardCopy);
        langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }
    } else {
      overlayEl.classList.remove("hidden", "is-closing");
    }
    syncCardCopy();
    openState = true;
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onCardResize, { passive: true });
    document.addEventListener("visibilitychange", onCardVisibilityChange);
    window.requestAnimationFrame(startFxLoop);
  }

  window.KivotosChristmasCard = {
    isChristmasDay,
    isOpen: () => openState,
    open,
    close,
  };

  function boot() {
    if (!isChristmasDay(new Date())) return;
    open();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
