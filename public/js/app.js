/* Kivotos Expression Archive — Static Frontend (MIT License) */
import {
  I18N,
  MOOD_RULES,
  PLAT_LABELS,
  LATEST_CHANGELOG_META,
  mapCountryToLang,
  detectBrowserLanguage,
  escapeHtmlText,
  formatHeroTitle,
  formatNonCommercialHtml,
  computeCreatorSharePct,
  formatXBrandHtml,
  platformLabelHtml,
  platformBadgeHtml,
  formatCompactDownloadCount,
} from "./modules/i18n.js?v=20270102-06";
import {
  TELEMETRY_TTL_MS,
  TELEMETRY_RTT_OK_MS,
  TELEMETRY_RTT_WARN_MS,
  computeTelemetryLights,
  positionAnchoredPopover,
} from "./modules/telemetry.js?v=20270102-06";

const MODULE_VER = "20270102-06";

(() => {
  "use strict";

  const API_BASE = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || "")
    ? ""
    : "https://ba-api.somethingnicehere.com";

  function apiUrl(path) {
    return `${API_BASE}${path}`;
  }

  const state = {
    catalog: null,
    creatorById: new Map(),
    schoolById: new Map(),
    charByCid: new Map(),
    lang: "en",
    langMode: "auto",
    geoCountry: null,
    exportFormat: "png",
    cdnMode: "auto",
    autoTierIdx: 0,
    cdnInspectedTier: "r2_cdn",
    lastModalProbeAt: 0,
    searchQuery: "",
    activeSchool: "ALL",
    activeCreatorFilter: null,
    sortBy: "sprites",
    selectedCid: null,
    activeCreatorTab: null,
    activeSetIdx: 0,
    activeSpriteIdx: 0,
    basket: new Map(),
    visibleItems: [],
    isPageScrolling: false,
    basketShownOnce: false,
    modalTab: "en",
    totalDownloads: 0,
    downloadsSource: "init",
    downloadsPersisted: false,
    spriteLikesCache: new Map(),
    likedSpritesThisLoad: new Set(),
    likeBurstTimer: 0,
    likeFetchTimer: 0,
    likeClickTimestamps: [],
    telemetrySnapshot: null,
    cdnChainDown: false,
    downloadNoticeConfirmed: false,
  };

  const els = {};
  const preloadCache = new Map();
  let pendingDownloadAction = null;
  let lastGridSignature = "";
  let lastDatasetKey = "";
  let lastSpacerHeight = -1;
  let lastRenderedBottomPx = 0;
  let lastScrollTop = 0;
  let hasMoreRowsBelow = false;
  let vCols = 5;
  let vCellW = 100;
  let vCellH = 124;
  let vGap = 8;
  let vOffsetX = 0;
  let vPadX = 12;
  let vPadTop = 8;
  let vPadCached = false;
  let stageSwitchTimer = 0;
  let audioCtx = null;
  let labelsMap = null;
  let labelsLoadPromise = null;
  let fflateLoadPromise = null;
  let cdnMetaCache = null;
  let cdnMetaPromise = null;
  let changelogModCache = null;
  let changelogModPromise = null;
  let creditsModCache = null;
  let creditsModPromise = null;
  let celebrationModCache = null;
  let celebrationModPromise = null;
  let gachaModPromise = null;
  let gachaCtrl = null;
  let gachaVisible = false;
  let gachaCompact = false;
  let gachaSwapped = false;
  let gachaSyncRaf = 0;
  let gachaHeadRo = null;
  const pngCanvasPool = [];

  function ensureCdnMeta() {
    if (cdnMetaCache) return Promise.resolve(cdnMetaCache);
    if (!cdnMetaPromise) {
      cdnMetaPromise = import(`./modules/cdn-meta.js?v=${MODULE_VER}`)
        .then((m) => {
          cdnMetaCache = m.CDN_TIER_META;
          return cdnMetaCache;
        })
        .catch((err) => {
          cdnMetaPromise = null;
          throw err;
        });
    }
    return cdnMetaPromise;
  }

  function ensureChangelogMod() {
    if (changelogModCache) return Promise.resolve(changelogModCache);
    if (!changelogModPromise) {
      changelogModPromise = import(`./modules/changelog.js?v=${MODULE_VER}`)
        .then((m) => {
          changelogModCache = m;
          return m;
        })
        .catch((err) => {
          changelogModPromise = null;
          throw err;
        });
    }
    return changelogModPromise;
  }

  function ensureCreditsMod() {
    if (creditsModCache) return Promise.resolve(creditsModCache);
    if (!creditsModPromise) {
      creditsModPromise = import(`./modules/credits-content.js?v=${MODULE_VER}`)
        .then((m) => {
          creditsModCache = m;
          return m;
        })
        .catch((err) => {
          creditsModPromise = null;
          throw err;
        });
    }
    return creditsModPromise;
  }

  function ensureCelebrationMod() {
    if (celebrationModCache) return Promise.resolve(celebrationModCache);
    if (!celebrationModPromise) {
      celebrationModPromise = import(`./modules/celebration.js?v=${MODULE_VER}`)
        .then((m) => {
          celebrationModCache = m;
          return m;
        })
        .catch(() => {
          celebrationModPromise = null;
          return null;
        });
    }
    return celebrationModPromise;
  }

  function ensureMiniGacha() {
    if (gachaCtrl || !els.inspGachaBox) return Promise.resolve(gachaCtrl);
    if (!gachaModPromise) {
      gachaModPromise = import(`./modules/gacha-mini.js?v=${MODULE_VER}`)
        .then((m) => {
          if (!gachaCtrl && els.inspGachaBox && typeof m.createMiniGacha === "function") {
            gachaCtrl = m.createMiniGacha(els.inspGachaBox, {
              lang: state.lang || "en",
              getCelebrationMod: ensureCelebrationMod,
              getActiveSpriteUrl: () => (els.stageImg && (els.stageImg.currentSrc || els.stageImg.getAttribute("src"))) || "",
            });
          }
          return gachaCtrl;
        })
        .catch(() => {
          gachaModPromise = null;
          return null;
        });
    }
    return gachaModPromise;
  }

  function updateGachaCompactFit() {
    const headEl = els.inspectorHead;
    const boxEl = els.inspGachaBox;
    if (!headEl || !boxEl) return;
    if (!gachaCompact) {
      boxEl.style.removeProperty("--gacha-fit-scale");
      return;
    }
    const headW = headEl.clientWidth;
    if (!headW) return;
    const asideEl = headEl.querySelector(".insp-head-aside");
    const asideW = asideEl ? asideEl.offsetWidth : 68;
    const availW = headW - asideW - 8;
    let fitScale = availW < 142 ? Math.max(0.76, Math.min(1, availW / 142)) : 1;
    if (window.innerWidth <= 390) fitScale = Math.min(fitScale, 0.95);
    boxEl.style.setProperty("--gacha-fit-scale", fitScale < 0.995 ? fitScale.toFixed(3) : "1");
  }

  function setGachaSwapped(nextSwapped, opts = null) {
    const headEl = els.inspectorHead;
    const boxEl = els.inspGachaBox;
    const toggleBtn = els.inspGachaToggleBtn;
    if (!headEl || !boxEl) return;
    const target = Boolean(nextSwapped) && gachaCompact;
    const idCard = headEl.querySelector(".insp-identity-card");

    if (target) {
      const wasHidden = boxEl.hidden;
      if (wasHidden) boxEl.hidden = false;
      updateGachaCompactFit();
      ensureMiniGacha();
      if (wasHidden && !(opts && opts.immediate)) {
        // Flush initial off-state layout so first-ever open still plays the smooth cross-slide
        void boxEl.offsetWidth;
      }
    } else if (gachaCtrl && typeof gachaCtrl.hidePreview === "function") {
      gachaCtrl.hidePreview();
    }

    gachaSwapped = target;
    headEl.classList.toggle("is-gacha-swapped", target);
    if (idCard) {
      if (target) idCard.setAttribute("aria-hidden", "true");
      else idCard.removeAttribute("aria-hidden");
    }
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-active", target);
      toggleBtn.setAttribute("aria-pressed", target ? "true" : "false");
    }
  }

  function syncGachaVisibility() {
    gachaSyncRaf = 0;
    const headEl = els.inspectorHead;
    const boxEl = els.inspGachaBox;
    const toggleBtn = els.inspGachaToggleBtn;
    if (!headEl || !boxEl) return;

    const headW = headEl.clientWidth;
    if (!headW) return;

    const idCard = headEl.querySelector(".insp-identity-card");
    const avatarEl = headEl.querySelector(".insp-avatar-frame");
    const clubLine = headEl.querySelector(".insp-club-line");
    const asideEl = headEl.querySelector(".insp-head-aside");

    const headCs = getComputedStyle(headEl);
    const headGap = parseFloat(headCs.columnGap || headCs.gap) || 8;
    const cardCs = idCard ? getComputedStyle(idCard) : null;
    const cardChrome = cardCs
      ? (parseFloat(cardCs.paddingLeft) || 0)
        + (parseFloat(cardCs.paddingRight) || 0)
        + (parseFloat(cardCs.columnGap || cardCs.gap) || 0)
        + (avatarEl ? avatarEl.offsetWidth : 44)
        + 2
      : 72;
    const clubCs = clubLine ? getComputedStyle(clubLine) : null;
    const badgeEl = clubLine ? clubLine.querySelector(".mini-school-badge") : null;
    const clubChrome = clubCs
      ? (parseFloat(clubCs.paddingLeft) || 0)
        + (parseFloat(clubCs.paddingRight) || 0)
        + (parseFloat(clubCs.columnGap || clubCs.gap) || 4)
        + (badgeEl ? badgeEl.offsetWidth : 15)
        + 2
      : 26;
    const nameW = els.inspName ? els.inspName.scrollWidth : 0;
    const clubW = els.inspSchoolClub ? els.inspSchoolClub.scrollWidth + clubChrome : 0;
    // True un-truncated natural width of .insp-identity-card across desktop, tablet & phone
    const idNaturalW = Math.max(120, Math.ceil(cardChrome + Math.max(nameW, clubW)));
    const asideW = asideEl ? asideEl.offsetWidth : 68;
    const freeSpace = headW - idNaturalW - asideW - headGap * 2;
    const shouldInline = gachaVisible ? freeSpace >= 136 : freeSpace >= 142;

    const nextCompact = !shouldInline;
    gachaVisible = shouldInline;
    gachaCompact = nextCompact;
    headEl.classList.toggle("is-gacha-compact", nextCompact);

    const sheetVisible = window.innerWidth > 1024 || Boolean(els.inspectorPane && els.inspectorPane.classList.contains("sheet-open"));

    if (shouldInline) {
      if (gachaSwapped) setGachaSwapped(false, { immediate: true });
      if (toggleBtn) {
        toggleBtn.hidden = true;
        toggleBtn.classList.remove("is-active");
        toggleBtn.setAttribute("aria-pressed", "false");
      }
      boxEl.style.removeProperty("--gacha-fit-scale");
      boxEl.hidden = false;
      if (sheetVisible) ensureMiniGacha();
    } else {
      if (toggleBtn) toggleBtn.hidden = false;
      if (gachaSwapped) {
        boxEl.hidden = false;
        updateGachaCompactFit();
        if (sheetVisible) ensureMiniGacha();
      } else {
        // Keep gacha-mini lazy-unloaded on compact/mobile until first tap on Recruit button
        if (!gachaCtrl) boxEl.hidden = true;
        if (gachaCtrl && typeof gachaCtrl.hidePreview === "function") gachaCtrl.hidePreview();
      }
    }
  }

  function scheduleSyncGachaVisibility() {
    if (gachaSyncRaf) return;
    gachaSyncRaf = requestAnimationFrame(syncGachaVisibility);
  }

  function isAnyOverlayModalOpen() {
    return Boolean(
      (els.creditsModal && !els.creditsModal.classList.contains("hidden")) ||
      (els.cdnModal && !els.cdnModal.classList.contains("hidden")) ||
      (els.changelogModal && !els.changelogModal.classList.contains("hidden")) ||
      (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) ||
      (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) ||
      (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden")) ||
      (els.downloadConfirmModal && !els.downloadConfirmModal.classList.contains("hidden")) ||
      (window.KivotosChristmasCard && window.KivotosChristmasCard.isOpen && window.KivotosChristmasCard.isOpen())
    );
  }

  function ensureFflate() {
    if (window.fflate) return Promise.resolve(window.fflate);
    if (fflateLoadPromise) return fflateLoadPromise;
    fflateLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "vendor/fflate.min.js";
      s.onload = () => (window.fflate ? resolve(window.fflate) : reject(new Error("fflate unavailable")));
      s.onerror = () => {
        fflateLoadPromise = null;
        reject(new Error("Failed to load ZIP library"));
      };
      document.head.appendChild(s);
    });
    return fflateLoadPromise;
  }

  function ensureSetLabels(set) {
    if (!set || !set.hasLabels || set.labels) return Promise.resolve(set ? set.labels || {} : {});
    const key = `${set.cfid}/${set.folder}`;
    if (labelsMap) {
      set.labels = labelsMap[key] || {};
      return Promise.resolve(set.labels);
    }
    if (!labelsLoadPromise) {
      labelsLoadPromise = fetch("data/labels.json")
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then((data) => {
          labelsMap = data && typeof data === "object" ? data : {};
          return labelsMap;
        })
        .catch(() => {
          labelsLoadPromise = null;
          return null;
        });
    }
    return labelsLoadPromise.then((map) => {
      if (!map) return {};
      set.labels = map[key] || {};
      return set.labels;
    });
  }

  function hydrateActiveSetLabels(activeSet) {
    if (!activeSet || !activeSet.hasLabels || activeSet.labels) return;
    const targetKey = `${activeSet.cfid}/${activeSet.folder}`;
    ensureSetLabels(activeSet).then(() => {
      const cur = getActiveSet();
      if (cur && cur.labels && `${cur.cfid}/${cur.folder}` === targetKey) {
        rebuildVisibleItems(cur);
        renderVirtualGrid(false);
        updateStageSprite(state.activeSpriteIdx, false, false);
        refreshAllScrollAffordances();
      }
    });
  }

  function $(id) {
    return document.getElementById(id);
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  /* ==================== Browser/System Language Detection (EN Default Fallback) ==================== */
  function detectVisitorLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && I18N[paramLang]) {
      state.lang = paramLang;
      state.langMode = "manual";
      els.langSelect.value = paramLang;
      els.geoBadge.textContent = "URL";
      return;
    }

    const mockCountry = params.get("country");
    const saved = localStorage.getItem("kea_lang");
    if (!mockCountry && saved && saved !== "auto" && I18N[saved]) {
      state.lang = saved;
      state.langMode = "manual";
      els.langSelect.value = saved;
      els.geoBadge.textContent = "Manual";
      return;
    }

    state.langMode = "auto";
    els.langSelect.value = "auto";

    if (mockCountry) {
      const cc = mockCountry.toUpperCase();
      const mapped = mapCountryToLang(cc);
      if (mapped) {
        state.geoCountry = cc;
        state.lang = mapped;
        els.geoBadge.textContent = `IP: ${cc}`;
      } else {
        state.lang = "en";
        els.geoBadge.textContent = "EN";
      }
      return;
    }

    const detected = detectBrowserLanguage(navigator.languages, navigator.language);
    state.lang = detected || "en";
    els.geoBadge.textContent = state.lang === "zh_cn" ? "简" : state.lang === "zh_tw" ? "繁" : state.lang.toUpperCase();
  }

  function triggerLangAttention() {
    if (!els.langCluster) return;
    els.langCluster.classList.remove("lang-flash");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.langCluster.classList.add("lang-flash");
      });
    });
  }

  /* ==================== Confetti Cannon & Web Audio Sound Effect (Lazy) ==================== */
  function unlockAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      try {
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === "suspended") audioCtx.resume();
      } catch {
        // Ignore if blocked
      }
    }
    ensureCelebrationMod().then((m) => {
      if (m && audioCtx) m.preloadRareAudio(audioCtx);
    });
  }

  function celebrateDownload() {
    const run = (m) => {
      if (!m) return;
      try {
        m.celebrateDownload(audioCtx);
      } catch {
        // Non-critical celebration VFX/SFX must never fail a completed download
      }
    };
    if (celebrationModCache) {
      run(celebrationModCache);
      return;
    }
    ensureCelebrationMod().then(run).catch(() => {});
  }

  /* ==================== Localization & Data Helpers ==================== */
  function localizeGroup(rawGroup) {
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawGroup;
    if (rawGroup === "默认") return t("groupDefault");
    if (rawGroup === "旧版") return t("groupOld");
    if (rawGroup.startsWith("组")) return t("groupSetPrefix") + rawGroup.slice(1);
    return rawGroup;
  }

  function translateMoodCategory(rawCategory) {
    if (!rawCategory) return "";
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawCategory;
    for (const rule of MOOD_RULES) {
      if (rule.match.some((m) => rawCategory.includes(m))) {
        return rule[state.lang] || rule.en;
      }
    }
    return rawCategory;
  }

  function formatSpriteLabel(rawLabel) {
    if (!rawLabel) return "";
    if (state.lang === "zh_cn" || state.lang === "zh_tw") return rawLabel;
    const parts = rawLabel.split("/");
    if (parts.length > 1) {
      const cat = translateMoodCategory(parts[0]);
      return cat === parts[0] ? rawLabel : `${cat} · ${parts.slice(1).join("/")}`;
    }
    return rawLabel;
  }

  function getCharName(ch, lang = state.lang) {
    return ch.names[lang] || ch.names.en || ch.key;
  }

  function getSchoolName(schoolObj, lang = state.lang) {
    if (lang === "id" && schoolObj.id === "Extra") return "Lainnya";
    return schoolObj.names[lang] || schoolObj.names.en || schoolObj.id;
  }

  const R2_CUSTOM_BASE = "https://ba-cdn.somethingnicehere.com";
  const R2_PUBLIC_BASE = "";
  const JSDELIVR_BASE = "https://cdn.jsdelivr.net/gh/ggg555ttt/MoeTalk@main/GameData/BLDA/CharFace";
  const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/ggg555ttt/MoeTalk/main/GameData/BLDA/CharFace";
  const MIRROR_JSDELIVR_BASE = "https://cdn.jsdelivr.net/gh/cabal312512/kivotos-expressions-mirror@main";
  const MIRROR_GITHUB_RAW_BASE = "https://raw.githubusercontent.com/cabal312512/kivotos-expressions-mirror/main";
  const CDN_PROBE_REL = "CFID_6/CharID_104/0.webp";
  const AUTO_CDN_TIERS = ["r2_cdn", "r2", "mirror_jsdelivr", "mirror_github", "jsdelivr", "github"];
  // r2.dev 公共访问已于 2026-11-21 关闭（防刷加固）。该层仍保留在 CDN 控制台
  // 展示（外观不变），但不再参与任何自动降级/回退链路。
  const RETIRED_CDN_TIERS = new Set(["r2"]);
  const AUTO_FALLBACK_TIERS = AUTO_CDN_TIERS.filter((tier) => !RETIRED_CDN_TIERS.has(tier));
  const tierProbeInFlight = new Map();
  const tierLastOkAt = new Map();
  const tierErrBurst = new Map();
  const PROBE_COOLDOWN_MS = 3000;
  const PROBE_TIMEOUT_MS = 5000;
  const FETCH_TIMEOUT_MS = 15000;

  function getSpriteRel(cfid, folder, idx) {
    return `${cfid}/${folder}/${idx}.webp`;
  }

  function getUrlForTier(tier, rel) {
    if (tier === "r2_cdn") return `${R2_CUSTOM_BASE}/${rel}`;
    if (tier === "r2") {
      return R2_PUBLIC_BASE ? `${R2_PUBLIC_BASE}/${rel}` : "";
    }
    if (tier === "github") return `${GITHUB_RAW_BASE}/${rel}`;
    if (tier === "mirror_jsdelivr") return `${MIRROR_JSDELIVR_BASE}/${rel}`;
    if (tier === "mirror_github") return `${MIRROR_GITHUB_RAW_BASE}/${rel}`;
    return `${JSDELIVR_BASE}/${rel}`;
  }

  function getActiveEffectiveTier() {
    if (state.cdnMode !== "auto") return state.cdnMode;
    return AUTO_FALLBACK_TIERS[Math.min(state.autoTierIdx, AUTO_FALLBACK_TIERS.length - 1)];
  }

  function getSpriteUrl(cfid, folder, idx) {
    return getUrlForTier(getActiveEffectiveTier(), getSpriteRel(cfid, folder, idx));
  }

  const tierHealth = new Map();

  const CDN_TIER_NAMES = {
    r2_cdn: "Cloudflare CDN",
    r2: "Cloudflare ???",
    mirror_jsdelivr: "Backup · jsDelivr",
    mirror_github: "Backup · GitHub",
    jsdelivr: "MoeTalk · jsDelivr",
    github: "MoeTalk · GitHub",
  };

  function getTierHealth(tier) {
    return tierHealth.get(tier) || "unknown";
  }

  function updateCdnTriggerUI() {
    if (!els.cdnTriggerBtn || !els.cdnTriggerLed || !els.cdnTriggerLabel) return;
    const activeTier = getActiveEffectiveTier();
    const tierName = CDN_TIER_NAMES[activeTier] || CDN_TIER_NAMES.r2_cdn;
    const isDown = getTierHealth(activeTier) === "down";
    els.cdnTriggerBtn.className = `cdn-trigger-btn nav-cdn tier-${activeTier}${isDown ? " is-down" : ""}`;
    const bezel = els.cdnTriggerBtn.querySelector(".cdn-led-bezel");
    if (bezel) bezel.classList.toggle("is-down-bezel", isDown);
    els.cdnTriggerLed.className = `cdn-led tier-${activeTier} ${isDown ? "is-down" : "is-selected"}`;
    els.cdnTriggerLabel.textContent = tierName;
  }

  function formatCdnRedactedHtml(str) {
    return String(str || "").replace(/\?\?\?/g, '<span class="cdn-redacted-q">???</span>');
  }

  let lastRenderedCdnTier = "";

  // Ultra-lightweight single-canvas fixed-lattice halftone micro-dot tide (only on active .is-selected button while #cdn-modal is open)
  const CDN_TIDE_CONFIG = {
    r2_cdn: { rgb: "24, 206, 102", washRgb: "98, 250, 156", speed: 1.0 },
    r2: { rgb: "21, 128, 61", washRgb: "52, 211, 128", speed: 1.32 },
    mirror_jsdelivr: { rgb: "14, 165, 233", washRgb: "56, 202, 255", speed: 1.68 },
    mirror_github: { rgb: "37, 99, 235", washRgb: "96, 154, 255", speed: 2.25 },
    jsdelivr: { rgb: "249, 115, 22", washRgb: "255, 162, 74", speed: 3.05 },
    github: { rgb: "239, 68, 68", washRgb: "255, 118, 118", speed: 4.1 },
  };

  let cdnTideRaf = 0;
  let cdnTideState = null;

  function stopCdnDotTide() {
    if (cdnTideRaf) {
      cancelAnimationFrame(cdnTideRaf);
      cdnTideRaf = 0;
    }
    cdnTideState = null;
  }

  function drawRoundedSquarePath(ctx, half, rad) {
    const r = Math.max(0.2, Math.min(half, rad));
    const x0 = -half;
    const y0 = -half;
    const x1 = half;
    const y1 = half;
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0);
    ctx.lineTo(x1 - r, y0);
    ctx.quadraticCurveTo(x1, y0, x1, y0 + r);
    ctx.lineTo(x1, y1 - r);
    ctx.quadraticCurveTo(x1, y1, x1 - r, y1);
    ctx.lineTo(x0 + r, y1);
    ctx.quadraticCurveTo(x0, y1, x0, y1 - r);
    ctx.lineTo(x0, y0 + r);
    ctx.quadraticCurveTo(x0, y0, x0 + r, y0);
    ctx.closePath();
  }

  function startCdnDotTide(tier) {
    stopCdnDotTide();
    if (!els.cdnModal || els.cdnModal.classList.contains("hidden") || !els.cdnTierList) return;
    const fxHost = els.cdnTierList.querySelector(".cdn-tier-item.is-selected .cdn-tier-fx");
    if (!fxHost) return;

    const rect = fxHost.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (w < 40 || h < 16) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.className = "cdn-dot-canvas";
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    canvas.setAttribute("aria-hidden", "true");
    fxHost.innerHTML = "";
    fxHost.appendChild(canvas);

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isCompact = h <= 34;
    const rowCount = 5;
    const padY = isCompact ? 3.3 : 4.8;
    const stepY = (h - padY * 2) / (rowCount - 1);
    const stepX = isCompact ? 9.2 : 11.8;
    const ledX = isCompact ? 14.5 : 18.0;
    const ledY = h * 0.5;
    const ledClear = isCompact ? 8.2 : 10.4;
    const ledHalo = isCompact ? 14.8 : 19.0;
    const rMax = isCompact ? 1.48 : 2.18;
    const rDrop = isCompact ? 0.76 : 1.18;
    const maxX = Math.max(60, Math.min(w - (isCompact ? 56 : 58), w * (isCompact ? 0.82 : 0.84)));
    const spanX = Math.max(1, maxX - 5);

    const dots = [];
    for (let r = 0; r < rowCount; r++) {
      const cy = padY + r * stepY;
      const yNorm = r / (rowCount - 1);
      const stagger = r & 1 ? stepX * 0.5 : 0;
      let col = 0;
      for (let cx = 5.4 + stagger; cx <= maxX; cx += stepX, col++) {
        const dLed = Math.hypot(cx - ledX, cy - ledY);
        if (dLed < ledClear) continue;
        const ledAtten = dLed < ledHalo ? 0.52 + 0.48 * ((dLed - ledClear) / (ledHalo - ledClear)) : 1;
        const xNorm = Math.max(0, Math.min(1, (cx - 5) / spanX));
        const baseR = (rMax - rDrop * Math.pow(xNorm, 0.86)) * (0.88 + 0.12 * ledAtten);
        const baseAlpha = (0.86 - 0.78 * Math.pow(xNorm, 1.08)) * ledAtten;
        if (baseAlpha < 0.06) continue;
        dots.push({
          cx,
          cy,
          xNorm,
          yNorm,
          baseR,
          baseAlpha,
          kind: (r * 2 + col) % 3,
        });
      }
    }

    const cfg = CDN_TIDE_CONFIG[tier] || CDN_TIDE_CONFIG.r2_cdn;
    const fillRgb = `rgb(${cfg.rgb})`;
    const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const TWO_PI = Math.PI * 2;
    const startTs = performance.now();

    const drawAt = (ts) => {
      const t = reduced ? 1.2 : ((ts - startTs) * 0.001) * cfg.speed;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Animated translucent left-to-right tier wash (breathes & sweeps right in sync with dot tide)
      if (!reduced) {
        const breath = 0.5 + 0.5 * Math.sin(t * 1.15);
        const crest = ((t * 0.22) % 1.35) - 0.18;
        const c0 = Math.max(0.02, Math.min(0.86, crest - 0.2));
        const c1 = Math.max(c0 + 0.02, Math.min(0.9, crest));
        const c2 = Math.max(c1 + 0.02, Math.min(0.94, crest + 0.24));
        const crestFade = Math.max(0, 1 - Math.max(0, crest) * 0.85);
        const baseL = 0.055 + 0.055 * breath;
        const peak = 0.04 + 0.095 * crestFade;
        const washRgb = cfg.washRgb || cfg.rgb;
        const wash = ctx.createLinearGradient(0, 0, canvas.width, 0);
        wash.addColorStop(0, `rgba(${washRgb}, ${(baseL + peak * 0.45).toFixed(3)})`);
        wash.addColorStop(c0, `rgba(${washRgb}, ${(baseL * (1 - c0 * 0.72)).toFixed(3)})`);
        wash.addColorStop(c1, `rgba(${washRgb}, ${(baseL * (1 - c1 * 0.78) + peak * 1.15).toFixed(3)})`);
        wash.addColorStop(c2, `rgba(${washRgb}, ${(baseL * (1 - c2 * 0.86)).toFixed(3)})`);
        wash.addColorStop(1, `rgba(${washRgb}, 0)`);
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.fillStyle = fillRgb;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const w1 = Math.sin(d.xNorm * 8.2 - t * 2.55 + Math.sin(d.yNorm * 3.6 + t * 0.65) * 0.85);
        const w2 = Math.cos(d.xNorm * 4.9 + d.yNorm * 4.4 - t * 1.75);
        const w3 = Math.sin(d.xNorm * 11.4 - d.yNorm * 2.8 - t * 3.55);
        const energy = 0.5 + 0.5 * (0.48 * w1 + 0.3 * w2 + 0.22 * w3);
        const slope = 0.6 * Math.cos(d.xNorm * 8.2 - t * 2.55) + 0.4 * Math.sin(d.yNorm * 4.4 - t * 1.75);

        const r = d.baseR * (0.56 + 0.82 * energy);
        ctx.globalAlpha = d.baseAlpha * (0.28 + 0.72 * energy);

        let angle = 0;
        if (d.kind === 0) {
          // Circle <-> tilted micro-capsule along the local wave slope
          angle = slope * 0.42;
          const cos = Math.cos(angle) * dpr;
          const sin = Math.sin(angle) * dpr;
          const rx = r * (1 + 0.36 * Math.abs(slope));
          const ry = r * (1 - 0.2 * Math.abs(slope));
          ctx.setTransform(cos, sin, -sin, cos, d.cx * dpr, d.cy * dpr);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, TWO_PI);
          ctx.fill();
        } else if (d.kind === 1) {
          // Round orb in troughs <-> crisp rotated diamond gem on wave crests
          angle = 0.7854 * (0.3 + 0.7 * energy);
          const cos = Math.cos(angle) * dpr;
          const sin = Math.sin(angle) * dpr;
          const half = r * (0.94 + 0.14 * energy);
          const corner = half * (0.92 - 0.58 * energy);
          ctx.setTransform(cos, sin, -sin, cos, d.cx * dpr, d.cy * dpr);
          drawRoundedSquarePath(ctx, half, corner);
          ctx.fill();
        } else {
          // Breathing cross-axis micro-pill
          angle = -slope * 0.34;
          const cos = Math.cos(angle) * dpr;
          const sin = Math.sin(angle) * dpr;
          const rx = r * (1.22 - 0.34 * energy);
          const ry = r * (0.78 + 0.38 * energy);
          ctx.setTransform(cos, sin, -sin, cos, d.cx * dpr, d.cy * dpr);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, TWO_PI);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    drawAt(startTs);
    if (reduced) return;

    const token = { tier, w, h };
    cdnTideState = token;
    let lastFrameTs = startTs;
    const loop = (ts) => {
      if (cdnTideState !== token || document.hidden || !els.cdnModal || els.cdnModal.classList.contains("hidden")) {
        cdnTideRaf = 0;
        return;
      }
      if (ts - lastFrameTs >= 13.2) {
        lastFrameTs = ts;
        drawAt(ts);
      }
      cdnTideRaf = requestAnimationFrame(loop);
    };
    cdnTideRaf = requestAnimationFrame(loop);
  }

  function syncCdnCardTierClasses(inspectedTier, isDown) {
    if (!els.cdnRouteCard) return;
    const targetCls = `tier-${inspectedTier}`;
    for (const tier of AUTO_CDN_TIERS) {
      const cls = `tier-${tier}`;
      if (cls !== targetCls) els.cdnRouteCard.classList.remove(cls);
    }
    els.cdnRouteCard.classList.add(targetCls);
    els.cdnRouteCard.classList.toggle("is-inspected-down", Boolean(isDown));
  }

  function renderCdnModal({ animateDetail = false } = {}) {
    if (!els.cdnModal || !els.cdnTierList || !els.cdnDetailPanel) return;
    const CDN_TIER_META = cdnMetaCache;
    if (!CDN_TIER_META) {
      ensureCdnMeta().then(() => {
        if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) renderCdnModal();
      }).catch(() => {});
      return;
    }
    const activeTier = getActiveEffectiveTier();
    const inspectedTier = CDN_TIER_META[state.cdnInspectedTier] ? state.cdnInspectedTier : activeTier;
    const tierChanged = animateDetail && inspectedTier !== lastRenderedCdnTier;
    lastRenderedCdnTier = inspectedTier;

    const dHealthPre = getTierHealth(inspectedTier);
    const dRetiredPre = RETIRED_CDN_TIERS.has(inspectedTier);
    const dDownPre = dHealthPre === "down" || dRetiredPre;
    syncCdnCardTierClasses(inspectedTier, dDownPre);

    const downArrowSvg = `<svg width="10" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 1.5v8"/><path d="M2.8 6.8 6 10l3.2-3.2"/></svg>`;

    els.cdnTierList.innerHTML = AUTO_CDN_TIERS.map((tier, idx) => {
      const meta = CDN_TIER_META[tier];
      const health = getTierHealth(tier);
      const isSelected = tier === activeTier;
      const isInspected = tier === inspectedTier;
      const retired = RETIRED_CDN_TIERS.has(tier);
      // Retired tiers use the existing "unavailable" (down) visual state:
      // LED fully extinguished, grey bezel, unavailable badge.
      const isDown = health === "down" || retired;

      let badgeHtml = "";
      if (isDown) {
        badgeHtml = `<span class="cdn-tier-state state-down">${t("cdnStateDown")}</span>`;
      } else if (isSelected) {
        badgeHtml = `<span class="cdn-tier-state state-active">${t("cdnStateActive")}</span>`;
      }

      const ledCls = `cdn-led tier-${tier}${isDown ? " is-down" : isSelected ? " is-selected" : ""}`;
      const rowCls = [
        "cdn-tier-item",
        `tier-${tier}`,
        isSelected ? "is-selected" : "",
        isInspected ? "is-inspected" : "",
        isDown ? "is-down" : "",
      ].filter(Boolean).join(" ");

      const rowHtml = `
        <button type="button" class="${rowCls}" data-tier="${tier}" role="radio" aria-checked="${isSelected}" ${isDown ? 'aria-disabled="true"' : ""}>
          ${isSelected && !isDown ? '<span class="cdn-tier-fx" aria-hidden="true"></span>' : ""}
          <span class="cdn-led-bezel${isDown ? " is-down-bezel" : ""}"><span class="${ledCls}" aria-hidden="true"></span></span>
          <span class="cdn-tier-name">${formatCdnRedactedHtml(meta.name)}</span>
          ${badgeHtml}
        </button>`;

      if (idx < AUTO_CDN_TIERS.length - 1) {
        const nextDown = getTierHealth(AUTO_CDN_TIERS[idx + 1]) === "down" || isDown;
        return `${rowHtml}<div class="cdn-flow-arrow${nextDown ? " is-down-path" : ""}" aria-hidden="true">${downArrowSvg}</div>`;
      }
      return rowHtml;
    }).join("");

    // Render Right/Bottom Detail Panel for inspectedTier
    const dMeta = CDN_TIER_META[inspectedTier];
    const dHealth = getTierHealth(inspectedTier);
    const dSelected = inspectedTier === activeTier;
    const dRetired = RETIRED_CDN_TIERS.has(inspectedTier);
    const dDown = dHealth === "down" || dRetired;

    let dBadgeHtml = "";
    if (dDown) {
      dBadgeHtml = `<span class="cdn-tier-state state-down">${t("cdnStateDown")}</span>`;
    } else if (dSelected) {
      dBadgeHtml = `<span class="cdn-tier-state state-active">${t("cdnStateActive")}</span>`;
    }

    const dLedCls = `cdn-led tier-${inspectedTier}${dDown ? " is-down" : dSelected ? " is-selected" : ""}`;
    const whyText = formatCdnRedactedHtml(dMeta.why[state.lang] || dMeta.why.en);
    const riskText = formatCdnRedactedHtml(dMeta.risk[state.lang] || dMeta.risk.en);

    let noticeHtml = "";
    if (dRetired) {
      noticeHtml = `<div class="cdn-detail-notice notice-locked"><span>${formatCdnRedactedHtml(t("cdnLockedBanner"))}</span></div>`;
    } else if (dDown) {
      noticeHtml = `<div class="cdn-detail-notice notice-down"><span>${t("cdnDownBanner")}</span><button type="button" class="cdn-mini-action-btn" data-cdn-action="retry" data-tier="${inspectedTier}">${t("cdnRetryBtn")}</button></div>`;
    } else if (state.cdnMode !== "auto" && getTierHealth("r2_cdn") !== "down") {
      noticeHtml = `<div class="cdn-detail-notice notice-ok"><span>${t("cdnOkBanner")}</span><button type="button" class="cdn-mini-action-btn" data-cdn-action="restore">${t("cdnRestorePrimaryBtn")}</button></div>`;
    }

    els.cdnDetailPanel.innerHTML = `
      <div class="cdn-detail-top tier-${inspectedTier}">
        <div class="cdn-detail-heading">
          <span class="cdn-led-bezel${dDown ? " is-down-bezel" : ""}"><span class="${dLedCls}" aria-hidden="true"></span></span>
          <h3>${formatCdnRedactedHtml(dMeta.name)}</h3>
        </div>
        ${dBadgeHtml}
      </div>
      <div class="cdn-detail-points">
        <div class="cdn-point-row">
          <span class="cdn-point-tag">${t("cdnCauseLabel")}</span>
          <p>${whyText}</p>
        </div>
        <div class="cdn-point-row is-risk">
          <span class="cdn-point-tag">${t("cdnRiskLabel")}</span>
          <p>${riskText}</p>
        </div>
      </div>
      ${noticeHtml}`;

    if (tierChanged) {
      els.cdnDetailPanel.classList.remove("is-updating");
      void els.cdnDetailPanel.offsetWidth;
      els.cdnDetailPanel.classList.add("is-updating");
    }

    if (!els.cdnModal.classList.contains("hidden")) {
      startCdnDotTide(activeTier);
    }
  }

  function refreshCdnUi(opts) {
    updateCdnTriggerUI();
    if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
      renderCdnModal(opts);
    }
  }

  function markTierHealth(tier, status) {
    if (!tier || !CDN_TIER_NAMES[tier]) return;
    if (status === "ok") state.cdnChainDown = false;
    const prev = tierHealth.get(tier);
    if (prev === status) return;
    tierHealth.set(tier, status);
    const visualChanged = (prev === "down") !== (status === "down");
    if (visualChanged) refreshCdnUi();
    renderTelemetryLights();
  }

  async function probeTierHealth(tier) {
    const url = getUrlForTier(tier, CDN_PROBE_REL);
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS) : 0;
    try {
      const resp = await fetch(url, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (!resp.ok) {
        // HTTP 429 indicates temporary per-IP rate limiting rather than an origin outage
        if (resp.status !== 429) markTierHealth(tier, "down");
        return false;
      }
      if (resp.body && typeof resp.body.cancel === "function") {
        resp.body.cancel().catch(() => {});
      }
      markTierHealth(tier, "ok");
      return true;
    } catch {
      markTierHealth(tier, "down");
      return false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function probeAllModalTiers(force = false) {
    const now = Date.now();
    if (!force && now - state.lastModalProbeAt < 15000) return;
    state.lastModalProbeAt = now;
    await probeTierHealth("r2_cdn");
    // The retired r2.dev tier is intentionally never probed: it stays locked.
    const targets = ["mirror_jsdelivr", "mirror_github", "jsdelivr", "github"];
    await Promise.allSettled(targets.map((tier) => probeTierHealth(tier)));
  }

  let cdnOpenProbeTimer = 0;

  let cdnTideResizeTimer = 0;

  function onCdnModalVisibilityOrResize() {
    if (!els.cdnModal || els.cdnModal.classList.contains("hidden")) {
      stopCdnDotTide();
      return;
    }
    if (document.hidden) {
      stopCdnDotTide();
      return;
    }
    if (cdnTideResizeTimer) clearTimeout(cdnTideResizeTimer);
    cdnTideResizeTimer = setTimeout(() => {
      cdnTideResizeTimer = 0;
      if (els.cdnModal && !els.cdnModal.classList.contains("hidden") && !document.hidden) {
        startCdnDotTide(getActiveEffectiveTier());
      }
    }, 80);
  }

  async function openCdnModal() {
    if (!els.cdnModal) return;
    state.cdnInspectedTier = getActiveEffectiveTier();
    lastRenderedCdnTier = state.cdnInspectedTier;
    await ensureCdnMeta().catch(() => {});
    if (els.cdnDetailPanel) els.cdnDetailPanel.classList.remove("is-updating");
    renderCdnModal({ animateDetail: false });
    els.cdnModal.classList.remove("hidden");
    startCdnDotTide(getActiveEffectiveTier());
    document.addEventListener("visibilitychange", onCdnModalVisibilityOrResize);
    window.addEventListener("resize", onCdnModalVisibilityOrResize, { passive: true });
    if (els.cdnTriggerBtn) els.cdnTriggerBtn.setAttribute("aria-expanded", "true");
    if (cdnOpenProbeTimer) clearTimeout(cdnOpenProbeTimer);
    cdnOpenProbeTimer = setTimeout(() => {
      cdnOpenProbeTimer = 0;
      if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
        probeAllModalTiers(false);
      }
    }, 260);
  }

  function closeCdnModal() {
    if (!els.cdnModal) return;
    stopCdnDotTide();
    document.removeEventListener("visibilitychange", onCdnModalVisibilityOrResize);
    window.removeEventListener("resize", onCdnModalVisibilityOrResize);
    if (cdnTideResizeTimer) {
      clearTimeout(cdnTideResizeTimer);
      cdnTideResizeTimer = 0;
    }
    if (cdnOpenProbeTimer) {
      clearTimeout(cdnOpenProbeTimer);
      cdnOpenProbeTimer = 0;
    }
    els.cdnModal.classList.add("hidden");
    if (els.cdnTriggerBtn) els.cdnTriggerBtn.setAttribute("aria-expanded", "false");
  }

  function applyTierSelection(tier, rowEl = null) {
    if (!CDN_TIER_NAMES[tier]) return;
    const isDown = getTierHealth(tier) === "down";
    const retired = RETIRED_CDN_TIERS.has(tier);
    state.cdnInspectedTier = tier;

    if (isDown || retired) {
      renderCdnModal({ animateDetail: true });
      const targetRow = els.cdnTierList && els.cdnTierList.querySelector(`[data-tier="${tier}"]`);
      if (targetRow) {
        targetRow.classList.remove("is-denied-shake");
        void targetRow.offsetWidth;
        targetRow.classList.add("is-denied-shake");
      }
      return;
    }

    if (tier === "r2_cdn") {
      state.cdnMode = "auto";
      state.autoTierIdx = 0;
      tierLastOkAt.clear();
      tierErrBurst.clear();
    } else {
      state.cdnMode = tier;
    }

    preloadCache.clear();
    refreshCdnUi({ animateDetail: true });
    if (state.catalog) {
      updateStageSprite(state.activeSpriteIdx, false, false);
      renderVirtualGrid(false);
    }
  }

  function probeAndAdvanceTier(failedTier, force = false) {
    if (state.cdnMode !== "auto") return Promise.resolve(false);
    if (getActiveEffectiveTier() !== failedTier) return Promise.resolve(true);

    const failedIdx = AUTO_FALLBACK_TIERS.indexOf(failedTier);
    if (failedIdx < 0 || failedIdx >= AUTO_FALLBACK_TIERS.length - 1) return Promise.resolve(false);

    if (tierProbeInFlight.has(failedTier)) return tierProbeInFlight.get(failedTier);

    const lastOk = tierLastOkAt.get(failedTier) || 0;
    const burstCount = (tierErrBurst.get(failedTier) || 0) + 1;
    tierErrBurst.set(failedTier, burstCount);
    if (!force && burstCount < 2 && Date.now() - lastOk < PROBE_COOLDOWN_MS) return Promise.resolve(false);

    const job = (async () => {
      try {
        const stillAlive = await probeTierHealth(failedTier);
        if (stillAlive) {
          tierLastOkAt.set(failedTier, Date.now());
          tierErrBurst.set(failedTier, 0);
          return false;
        }
        if (state.cdnMode !== "auto" || getActiveEffectiveTier() !== failedTier) {
          return false;
        }
        for (let nextIdx = failedIdx + 1; nextIdx < AUTO_FALLBACK_TIERS.length; nextIdx++) {
          const cand = AUTO_FALLBACK_TIERS[nextIdx];
          if (await probeTierHealth(cand)) {
            state.cdnChainDown = false;
            if (state.cdnMode === "auto" && state.autoTierIdx < nextIdx) {
              state.autoTierIdx = nextIdx;
              tierErrBurst.clear();
              preloadCache.clear();
              refreshCdnUi();
              if (state.catalog) {
                updateStageSprite(state.activeSpriteIdx, false, false);
                renderVirtualGrid(false);
              }
            }
            return true;
          }
        }
        return false;
      } finally {
        tierProbeInFlight.delete(failedTier);
      }
    })();

    tierProbeInFlight.set(failedTier, job);
    return job;
  }

  function getActiveChar() {
    return state.charByCid.get(state.selectedCid) || state.catalog.characters[0];
  }

  function getSetsForActiveTab(ch) {
    if (!ch) return [];
    return ch.sets.filter((s) => s.cfid === state.activeCreatorTab);
  }

  function getActiveSet() {
    const ch = getActiveChar();
    const sets = getSetsForActiveTab(ch);
    return sets[state.activeSetIdx] || sets[0] || ch.sets[0];
  }

  function getSetIndices(set) {
    if (!set || !set.count) return [];
    if (set._indices) return set._indices;
    const skip = Array.isArray(set.skip) && set.skip.length ? new Set(set.skip) : null;
    const limit = skip ? set.count + skip.size : set.count;
    const indices = [];
    for (let i = 0; i < limit; i++) {
      if (!skip || !skip.has(i)) indices.push(i);
    }
    set._indices = indices;
    return indices;
  }

  function padIndex(n) {
    return String(n).padStart(3, "0");
  }

  function sanitizeFilename(s) {
    return String(s).replace(/[<>:"/\\|?*\s]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function getCreatorLinks(creator) {
    if (!creator) return [];
    if (Array.isArray(creator.links) && creator.links.length) return creator.links;
    return [{ platform: creator.platform, url: creator.link }];
  }

  function buildCreditSnippet(ch, creator) {
    const cname = ch ? `${ch.names.en} (${ch.names.zh_cn})` : "Blue Archive";
    const linksText = creator
      ? getCreatorLinks(creator)
          .map((l) => `${PLAT_LABELS[l.platform] || l.platform}: ${l.url}`)
          .join(" | ")
      : "";
    const authorLine = creator ? `${creator.name} (${linksText})` : "MoeTalk Community Creators";
    return [
      `Expression Sprites: ${cname}`,
      `Sprite Creator: ${authorLine}`,
      `Curated via MoeTalk: https://github.com/ggg555ttt/MoeTalk`,
      `Archive: ${window.location.origin}`,
    ].join("\n");
  }

  function updateCreatorNewsBanner() {
    const descEl = document.getElementById("creator-news-desc");
    if (!descEl) return;
    const creators = (state.catalog && state.catalog.creators) || [];
    const total = (state.catalog && state.catalog.meta && state.catalog.meta.totalSprites) || 0;
    const pct = computeCreatorSharePct(creators, total, "CFID_6", 90);
    descEl.textContent = t("creatorNewsDesc").replace("{pct}", String(pct));
  }

  let heroFitRo = null;

  function fitHeroHeading() {
    const el = document.querySelector(".hero-heading");
    if (!el) return;
    let inner = el.querySelector(".hero-heading-inner");
    if (!inner) {
      inner = document.createElement("span");
      inner.className = "hero-heading-inner";
      while (el.firstChild) inner.appendChild(el.firstChild);
      el.appendChild(inner);
    }
    el.style.fontSize = "";
    inner.style.transform = "";
    const avail = Math.floor(el.clientWidth);
    if (avail <= 0) return;
    const measure = () => inner.getBoundingClientRect().width;
    let needed = measure();
    if (needed > avail) {
      const basePx = parseFloat(window.getComputedStyle(el).fontSize) || 20;
      let size = Math.max(10, Math.floor((basePx * ((avail - 1) / needed)) * 100) / 100);
      el.style.fontSize = `${size}px`;
      for (let i = 0; i < 8 && measure() > avail && size > 10; i++) {
        const curW = measure();
        size = Math.max(10, Math.floor(Math.min(size - 0.35, size * ((avail - 1) / curW)) * 100) / 100);
        el.style.fontSize = `${size}px`;
      }
      const finalW = measure();
      if (finalW > avail) {
        const scale = Math.max(0.55, (avail - 1) / finalW);
        inner.style.transform = `scale(${scale.toFixed(4)})`;
      }
    }
  }

  let heroNcFitRaf = 0;
  function fitHeroNcCapsule() {
    const textEl = document.querySelector(".hero-noncommercial-note .hero-nc-text");
    if (!textEl) return;
    textEl.style.maxWidth = "";
    const boxRect = textEl.getBoundingClientRect();
    if (!boxRect.width || !boxRect.height) return;
    const range = document.createRange();
    range.selectNodeContents(textEl);
    const rangeRect = range.getBoundingClientRect();
    if (rangeRect.width > 36 && rangeRect.width < boxRect.width - 4) {
      const prevH = boxRect.height;
      const targetW = Math.ceil(rangeRect.width) + 3;
      textEl.style.maxWidth = `${targetW}px`;
      if (textEl.getBoundingClientRect().height > prevH + 4) {
        textEl.style.maxWidth = `${targetW + 10}px`;
      }
    }
  }

  function measureHeroChipsRowWidth(chips) {
    const children = chips.children;
    if (!children.length) return 0;
    const cs = window.getComputedStyle(chips);
    const gap = parseFloat(cs.columnGap || cs.gap) || 0;
    let total = 0;
    let count = 0;
    for (let i = 0; i < children.length; i++) {
      const w = children[i].offsetWidth;
      if (w > 0) {
        total += w;
        count++;
      }
    }
    return count > 1 ? total + gap * (count - 1) : total;
  }

  let lastHeroChipsFitKey = "";

  function fitHeroMetaChips(force = false) {
    const chips = document.querySelector(".hero-meta-chips");
    const statusBar = document.querySelector(".hero-status-bar");
    if (!chips || !statusBar) return;
    const isMobile = window.innerWidth <= 679;
    const banner = statusBar.closest(".hero-banner");
    // On mobile, chips stay centered inside hero-banner and may gently borrow from its 15px side padding while keeping >=8px clear inside the glass border on both sides; never distort via CSS transform scale
    const bannerSafe = banner ? Math.floor(banner.clientWidth - 16) : Math.floor(statusBar.clientWidth);
    const barW = Math.floor(statusBar.clientWidth);
    const avail = isMobile ? bannerSafe : barW;
    if (avail <= 0) return;

    const dlText = els.heroDownloadCount ? els.heroDownloadCount.textContent : "";
    const fontStatus = document.fonts ? document.fonts.status : "";
    const fitKey = `${avail}|${isMobile ? 1 : 0}|${state.lang}|${dlText}|${fontStatus}`;
    if (!force && fitKey === lastHeroChipsFitKey) return;
    lastHeroChipsFitKey = fitKey;

    const prevTight = chips.classList.contains("is-tight");
    const prevWrap = chips.classList.contains("is-wrap-fallback");

    chips.classList.remove("is-tight", "is-wrap-fallback");
    let needed = Math.ceil(measureHeroChipsRowWidth(chips));
    if (needed > avail) {
      // Step 1: natural tighter spacing/padding (still crisp 1:1 native typography, zero scaling distortion)
      chips.classList.add("is-tight");
      needed = Math.ceil(measureHeroChipsRowWidth(chips));
      if (needed > avail) {
        // Step 2: if still too wide for one comfortable row, wrap cleanly at full native size instead of squishing
        chips.classList.remove("is-tight");
        chips.classList.add("is-wrap-fallback");
      }
    }

    const modeChanged =
      prevTight !== chips.classList.contains("is-tight") ||
      prevWrap !== chips.classList.contains("is-wrap-fallback");
    if (modeChanged && els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
      positionDownloadsPopover();
    }
  }

  function scheduleFitHeroNcCapsule() {
    if (heroNcFitRaf) return;
    heroNcFitRaf = requestAnimationFrame(() => {
      heroNcFitRaf = 0;
      fitHeroHeading();
      fitHeroNcCapsule();
      fitHeroMetaChips();
    });
  }

  function applyI18n() {
    document.documentElement.lang = state.lang.replace("_", "-");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k === "heroTitle") {
        el.innerHTML = `<span class="hero-heading-inner">${formatHeroTitle(t(k))}</span>`;
      } else if (k === "heroNonCommercial") {
        el.innerHTML = formatNonCommercialHtml(t(k));
      } else if (k === "creatorNewsTitle" || k === "creatorNewsCta") {
        el.innerHTML = formatXBrandHtml(t(k));
      } else {
        el.textContent = t(k);
      }
    });
    els.searchInput.placeholder = t("searchPlaceholder");
    if (els.sortSeg) {
      const sprBtn = els.sortSeg.querySelector('[data-sort="sprites"]');
      const nameBtn = els.sortSeg.querySelector('[data-sort="name"]');
      if (sprBtn) {
        sprBtn.title = t("sortShortSprites");
        sprBtn.setAttribute("aria-label", t("sortShortSprites"));
      }
      if (nameBtn) {
        nameBtn.title = t("sortShortName");
        nameBtn.setAttribute("aria-label", t("sortShortName"));
      }
    }
    syncRosterCountTooltip();
    updateExportButtonLabels();
    syncSetZipControlUI();
    updateActiveCreatorChip();
    refreshCdnUi();
    updateChangelogStatsUI();
    updateActiveSpriteLikeUI();
    if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) {
      renderChangelogModal();
    }
    refreshAllScrollAffordances();
    applyChangelogPill();
    updateCreatorNewsBanner();
    if (els.heroFeedbackLink) {
      els.heroFeedbackLink.setAttribute("aria-label", `${t("heroFeedbackText")} (@cabal312512_)`);
    }
    fitHeroHeading();
    fitHeroNcCapsule();
    fitHeroMetaChips(true);
    if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
      positionDownloadsPopover();
    }
    if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) {
      positionNetStatusPopover();
    }
    if (gachaCtrl) gachaCtrl.setLang(state.lang || "en");
    if (els.inspGachaToggleBtn) {
      els.inspGachaToggleBtn.title = t("gachaToggleTitle");
      els.inspGachaToggleBtn.setAttribute("aria-label", t("gachaToggleTitle"));
    }
    scheduleSyncGachaVisibility();
  }

  function updateExportButtonLabels() {
    const isPng = state.exportFormat === "png";
    const fmt = isPng ? "PNG" : "WebP";
    const fullLabel = isPng ? t("downloadPng") : t("downloadWebp");
    els.downloadSingleLabel.textContent = fmt;
    if (els.downloadSingleBtn) {
      els.downloadSingleBtn.title = fullLabel;
      els.downloadSingleBtn.setAttribute("aria-label", fullLabel);
    }
    if (els.deckFmtSeg) {
      els.deckFmtSeg.dataset.formatActive = state.exportFormat;
    }
    if (els.basketDirectLabel) {
      els.basketDirectLabel.textContent = `${t("downloadDirect")} (${fmt})`;
    }
    els.basketZipLabel.textContent = `${t("downloadZip")} (${fmt})`;
  }

  function updateActiveCreatorChip() {
    if (!state.activeCreatorFilter) {
      if (!els.activeCreatorChip.classList.contains("hidden")) {
        els.activeCreatorChip.classList.add("hidden");
        requestAnimationFrame(refreshAllScrollAffordances);
      }
      return;
    }
    const cr = state.creatorById.get(state.activeCreatorFilter);
    const displayName = cr ? cr.name : state.activeCreatorFilter;
    const avatarSrc = (cr && cr.avatar) || "assets/creators/moetalk.jpg";
    if (els.activeCreatorAvatar && els.activeCreatorAvatar.getAttribute("src") !== avatarSrc) {
      els.activeCreatorAvatar.src = avatarSrc;
    }
    if (els.activeCreatorName) {
      els.activeCreatorName.textContent = displayName;
    }
    const tip = `${t("creatorFilterPrefix")}${displayName}`;
    els.activeCreatorChip.title = tip;
    els.activeCreatorChip.setAttribute("aria-label", `${tip} ✕`);
    const wasHidden = els.activeCreatorChip.classList.contains("hidden");
    els.activeCreatorChip.classList.remove("hidden");
    if (wasHidden) requestAnimationFrame(refreshAllScrollAffordances);
  }

  /* ==================== Creator Spotlight & Mobile Continuous Marquee ==================== */
  function creatorCardHtml(c, idx, isClone = false) {
    const active = state.activeCreatorFilter === c.id ? "active" : "";
    const cloneCls = isClone ? "creator-card-clone" : "";
    const isVipGold = c.id === "CFID_6";
    const goldCls = isVipGold ? "creator-vip-gold" : "";
    const avatarSrc = c.avatar || "assets/creators/moetalk.jpg";
    const links = getCreatorLinks(c);
    const linkPills = links
      .map(
        (l) =>
          `<a class="creator-home-link" href="${l.url}" target="_blank" rel="noopener noreferrer"${l.platform === "x" ? ' aria-label="X"' : ""}>${platformLabelHtml(l.platform)} ↗</a>`
      )
      .join("");
    const cardDeco = isVipGold
      ? `<svg class="creator-vip-sparkles" viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M56 12L57.7 16.5L62.2 18.2L57.7 19.9L56 24.4L54.3 19.9L49.8 18.2L54.3 16.5L56 12Z" fill="currentColor" opacity="0.9"/>
          <path d="M68 33L69.1 36L72.1 37.1L69.1 38.2L68 41.2L66.9 38.2L63.9 37.1L66.9 36L68 33Z" fill="currentColor" opacity="0.78"/>
          <path d="M36 9L36.8 11.2L39 12L36.8 12.8L36 15L35.2 12.8L33 12L35.2 11.2L36 9Z" fill="currentColor" opacity="0.62"/>
          <circle cx="48" cy="27" r="1.3" fill="currentColor" opacity="0.55"/>
          <circle cx="64" cy="23" r="1.05" fill="currentColor" opacity="0.5"/>
        </svg>
        <svg class="creator-vip-sparkles-bl" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <path d="M16 32L17.2 35.2L20.4 36.4L17.2 37.6L16 40.8L14.8 37.6L11.6 36.4L14.8 35.2L16 32Z" fill="currentColor" opacity="0.82"/>
          <circle cx="26" cy="43" r="1.2" fill="currentColor" opacity="0.52"/>
          <circle cx="10" cy="24" r="1" fill="currentColor" opacity="0.45"/>
        </svg>`
      : `<svg class="creator-card-sparkles" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <path d="M30 9L31.1 11.9L34 13L31.1 14.1L30 17L28.9 14.1L26 13L28.9 11.9L30 9Z" fill="currentColor" opacity="0.88"/>
          <path d="M18 6L18.6 7.5L20.1 8.1L18.6 8.7L18 10.2L17.4 8.7L15.9 8.1L17.4 7.5L18 6Z" fill="currentColor" opacity="0.58"/>
          <circle cx="35" cy="22" r="1.05" fill="currentColor" opacity="0.55"/>
        </svg>`;
    const crownSvg = isVipGold
      ? `<svg class="creator-vip-crown" viewBox="0 0 36 22" fill="none" aria-hidden="true">
          <path d="M5 17L3.2 8.2L10.4 11.8L18 3.6L25.6 11.8L32.8 8.2L31 17H5Z" fill="#b45309"/>
          <path d="M5.6 16.5L4.4 9.2L11.2 12.6L18 4.4L24.8 12.6L31.6 9.2L30.4 16.5H5.6Z" fill="#f59e0b"/>
          <path d="M18 4.4L11.2 12.6L14.2 16.5H21.8L24.8 12.6L18 4.4Z" fill="#fbbf24"/>
          <path d="M18 5.2L15.4 12.2L18 16.2L20.6 12.2L18 5.2Z" fill="#fde047"/>
          <rect x="4.8" y="16.5" width="26.4" height="3.2" rx="1.4" fill="#d97706"/>
          <rect x="5.6" y="16.9" width="24.8" height="1.1" rx="0.55" fill="#fef08a"/>
          <circle cx="3.8" cy="7.5" r="1.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="32.2" cy="7.5" r="1.5" fill="#fef3c7" stroke="#d97706" stroke-width="0.9"/>
          <circle cx="18" cy="2.9" r="1.8" fill="#fef08a" stroke="#b45309" stroke-width="0.9"/>
          <path d="M18 10.6L20.1 13.1L18 15.6L15.9 13.1L18 10.6Z" fill="#00aeef" stroke="#fffbeb" stroke-width="0.6"/>
          <path d="M18 11.2L19 12.8L18 13.4L17 12.8L18 11.2Z" fill="#bae6fd"/>
          <circle cx="10.4" cy="14" r="1.2" fill="#fb7185" stroke="#fffbeb" stroke-width="0.45"/>
          <circle cx="25.6" cy="14" r="1.2" fill="#fb7185" stroke="#fffbeb" stroke-width="0.45"/>
        </svg>`
      : "";
    const totalAll = (state.catalog && state.catalog.meta && state.catalog.meta.totalSprites) || 69986;
    const sharePct = Math.round((c.spriteCount / totalAll) * 100);
    const vipShareHtml = isVipGold
      ? `<div class="creator-vip-share"><span class="vip-star" aria-hidden="true">✦</span><span>${t("vipShareLine").replace("{pct}", String(sharePct))}</span><span class="vip-star" aria-hidden="true">✦</span></div>`
      : "";
    const formerHtml = c.formerName
      ? `<div class="creator-former" title="${escapeHtmlText(c.formerName)}"><span class="creator-former-tag">${t("akaLabel")}</span><span class="creator-former-text">${escapeHtmlText(c.formerName)}</span></div>`
      : "";
    const avatarDim = isVipGold ? 72 : 48;
    const avatarLoadAttr = isClone ? 'loading="lazy"' : "";
    return `
      <article class="creator-card ${active} ${goldCls} ${cloneCls}" data-cfid="${c.id}" style="animation-delay:${Math.min(idx * 24, 240)}ms" tabindex="${isClone ? "-1" : "0"}" role="button" aria-pressed="${Boolean(active)}" ${isClone ? 'aria-hidden="true"' : ""}>
        ${cardDeco}
        <div class="creator-card-row">
          <div class="creator-avatar-wrap">
            ${crownSvg}
            <img class="creator-avatar-img ring-${c.platform}" src="${avatarSrc}" alt="${c.name}" width="${avatarDim}" height="${avatarDim}" ${avatarLoadAttr} decoding="async" draggable="false" />
          </div>
          <div class="creator-info">
            <div class="creator-badges">
              ${links.map((l) => platformBadgeHtml(l.platform)).join("")}
            </div>
            <div class="creator-name" title="${c.name}">${c.name}</div>
            ${formerHtml}
          </div>
        </div>
        ${vipShareHtml}
        <div class="creator-bottom">
          <span class="creator-stat-pill">
            <svg class="cstat-icon" viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true"><rect x="1.5" y="2.8" width="6.8" height="6.8" rx="1.4" stroke="currentColor" stroke-width="1.2"/><path d="M4.2 1.3h5.1A1.4 1.4 0 0 1 10.7 2.7v5.1" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>
            <span class="cstat-pair"><strong class="cstat-num">${c.spriteCount.toLocaleString()}</strong><span class="cstat-unit">${t("spritesUnit")}</span></span>
            <span class="cstat-divider" aria-hidden="true"></span>
            <span class="cstat-pair"><strong class="cstat-num">${c.charCount}</strong><span class="cstat-unit">${t("charsUnit")}</span></span>
          </span>
          <div class="creator-links-row">${linkPills}</div>
        </div>
      </article>`;
  }

  const creatorMobileMq =
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(max-width: 640px)") : null;

  function renderCreators() {
    const primary = state.catalog.creators.map((c, idx) => creatorCardHtml(c, idx, false)).join("");
    const clones =
      creatorMobileMq && creatorMobileMq.matches
        ? state.catalog.creators.map((c, idx) => creatorCardHtml(c, idx, true)).join("")
        : "";
    els.creatorStrip.innerHTML = primary + clones;
    updateActiveCreatorChip();
  }

  function syncActiveCreatorCards() {
    const cards = els.creatorStrip ? els.creatorStrip.querySelectorAll(".creator-card") : null;
    if (!cards || !cards.length) {
      renderCreators();
      return;
    }
    const target = state.activeCreatorFilter;
    cards.forEach((card) => {
      const isActive = Boolean(target && card.dataset.cfid === target);
      card.classList.toggle("active", isActive);
      card.setAttribute("aria-pressed", String(isActive));
    });
    updateActiveCreatorChip();
  }

  function initCreatorMarquee() {
    const strip = els.creatorStrip;
    const mobileMq = window.matchMedia("(max-width: 640px)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pausedUntil = 0;
    let activeTouches = 0;
    let pointerActive = false;
    let floatPos = strip.scrollLeft || 0;
    let lastTs = 0;
    let marqueeVisible = true;
    let scrollingPageUntil = 0;
    let marqueeRaf = 0;

    if (typeof IntersectionObserver === "function") {
      new IntersectionObserver(
        (entries) => {
          marqueeVisible = Boolean(entries[0] && entries[0].isIntersecting);
        },
        { threshold: 0.02 }
      ).observe(strip);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (mobileMq.matches) scrollingPageUntil = performance.now() + 220;
      },
      { passive: true }
    );

    const pause = (ms = 1200) => {
      pausedUntil = performance.now() + ms;
      floatPos = strip.scrollLeft || 0;
    };

    strip.addEventListener(
      "touchstart",
      (e) => {
        activeTouches = e.touches ? e.touches.length : 1;
        pause(1600);
      },
      { passive: true }
    );
    strip.addEventListener(
      "touchend",
      (e) => {
        activeTouches = e.touches ? e.touches.length : 0;
        if (activeTouches === 0) pointerActive = false;
        pause(1100);
      },
      { passive: true }
    );
    strip.addEventListener(
      "touchcancel",
      () => {
        activeTouches = 0;
        pointerActive = false;
        pause(900);
      },
      { passive: true }
    );
    strip.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse") {
          pointerActive = true;
        }
        pause(1600);
      },
      { passive: true }
    );
    const clearPointer = () => {
      pointerActive = false;
      activeTouches = 0;
    };
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });
    window.addEventListener("blur", clearPointer);
    strip.addEventListener("wheel", () => pause(1300), { passive: true });
    strip.addEventListener(
      "scroll",
      () => {
        if (activeTouches > 0 || pointerActive || performance.now() < pausedUntil) {
          floatPos = strip.scrollLeft || 0;
        }
      },
      { passive: true }
    );

    function tick(ts) {
      marqueeRaf = 0;
      if (!mobileMq.matches || reducedMotionMq.matches || document.hidden) {
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(48, ts - lastTs);
      lastTs = ts;

      const sheetOpen = els.inspectorPane && els.inspectorPane.classList.contains("sheet-open");
      const modalOpen =
        (els.creditsModal && !els.creditsModal.classList.contains("hidden")) ||
        (els.cdnModal && !els.cdnModal.classList.contains("hidden")) ||
        (els.changelogModal && !els.changelogModal.classList.contains("hidden")) ||
        (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) ||
        (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden"));
      if (
        marqueeVisible &&
        ts >= scrollingPageUntil &&
        !sheetOpen &&
        !modalOpen &&
        activeTouches === 0 &&
        !pointerActive &&
        ts >= pausedUntil
      ) {
        const half = strip.scrollWidth / 2;
        if (half > strip.clientWidth) {
          // Brisk, silky subpixel accumulator (~96 px/sec) with seamless loop
          floatPos += dt * 0.096;
          if (floatPos >= half) {
            floatPos -= half;
          }
          strip.scrollLeft = floatPos;
        }
      } else {
        floatPos = strip.scrollLeft || 0;
      }
      marqueeRaf = requestAnimationFrame(tick);
    }

    function syncMarqueeLoop() {
      if (mobileMq.matches && !reducedMotionMq.matches && !document.hidden) {
        if (!marqueeRaf) marqueeRaf = requestAnimationFrame(tick);
      } else if (marqueeRaf) {
        cancelAnimationFrame(marqueeRaf);
        marqueeRaf = 0;
        lastTs = 0;
      }
    }

    const onCreatorBreakpointChange = () => {
      if (state.catalog) renderCreators();
      syncMarqueeLoop();
    };
    mobileMq.addEventListener?.("change", onCreatorBreakpointChange);
    reducedMotionMq.addEventListener?.("change", syncMarqueeLoop);
    document.addEventListener("visibilitychange", syncMarqueeLoop);
    syncMarqueeLoop();
  }

  /* ==================== Horizontal Scroll Edge Glow & Chevrons ==================== */
  let cachedHScrollWraps = null;
  let hScrollRefreshRaf = 0;

  function getHScrollTrack(wrap) {
    if (!wrap) return null;
    if (!wrap._hTrack) wrap._hTrack = wrap.querySelector(".h-scroll-track");
    return wrap._hTrack;
  }

  function applyHScrollWrapState(wrap, scrollable, hasLeft, hasRight) {
    wrap.classList.toggle("has-left", hasLeft);
    wrap.classList.toggle("has-right", hasRight);
  }

  function updateHScrollWrap(wrap) {
    if (!wrap) return;
    const track = getHScrollTrack(wrap);
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const scrollable = maxScroll > 6;
    const hasLeft = scrollable && track.scrollLeft > 4;
    const hasRight = scrollable && track.scrollLeft < maxScroll - 4;
    applyHScrollWrapState(wrap, scrollable, hasLeft, hasRight);
  }

  function refreshAllScrollAffordances() {
    if (hScrollRefreshRaf) return;
    hScrollRefreshRaf = requestAnimationFrame(() => {
      hScrollRefreshRaf = 0;
      const wraps = cachedHScrollWraps || document.querySelectorAll(".h-scroll-wrap");
      const batch = [];
      for (const wrap of wraps) {
        const track = getHScrollTrack(wrap);
        if (!track) continue;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const scrollable = maxScroll > 6;
        batch.push({
          wrap,
          scrollable,
          hasLeft: scrollable && track.scrollLeft > 4,
          hasRight: scrollable && track.scrollLeft < maxScroll - 4,
        });
      }
      for (const item of batch) {
        applyHScrollWrapState(item.wrap, item.scrollable, item.hasLeft, item.hasRight);
      }
    });
  }

  function initHScrollAffordances() {
    const rafMap = new WeakMap();
    const scheduleUpdate = (wrap) => {
      if (rafMap.get(wrap)) return;
      rafMap.set(
        wrap,
        requestAnimationFrame(() => {
          rafMap.delete(wrap);
          updateHScrollWrap(wrap);
        })
      );
    };

    cachedHScrollWraps = Array.from(document.querySelectorAll(".h-scroll-wrap"));
    const sharedRo =
      typeof ResizeObserver === "function"
        ? new ResizeObserver((entries) => {
            for (const entry of entries) {
              const wrap = entry.target._hWrap || (entry.target.classList.contains("h-scroll-wrap") ? entry.target : null);
              if (wrap) scheduleUpdate(wrap);
            }
          })
        : null;

    cachedHScrollWraps.forEach((wrap) => {
      const track = getHScrollTrack(wrap);
      const leftBtn = wrap.querySelector(".h-scroll-left");
      const rightBtn = wrap.querySelector(".h-scroll-right");
      if (!track) return;
      track._hWrap = wrap;

      track.addEventListener("scroll", () => scheduleUpdate(wrap), { passive: true });
      if (leftBtn) {
        leftBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (track.id === "insp-creator-tabs" || track.id === "insp-set-pills") {
            markMobileCtrlInteracted(track.id === "insp-creator-tabs" ? "artist" : "sets");
          }
          track.scrollBy({ left: -Math.max(150, Math.round(track.clientWidth * 0.65)), behavior: "smooth" });
        });
      }
      if (rightBtn) {
        rightBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (track.id === "insp-creator-tabs" || track.id === "insp-set-pills") {
            markMobileCtrlInteracted(track.id === "insp-creator-tabs" ? "artist" : "sets");
          }
          track.scrollBy({ left: Math.max(150, Math.round(track.clientWidth * 0.65)), behavior: "smooth" });
        });
      }
      if (sharedRo) {
        sharedRo.observe(wrap);
        sharedRo.observe(track);
      }

      if (
        track.id === "school-pills" ||
        track.id === "insp-creator-tabs" ||
        track.id === "insp-set-pills"
      ) {
        let activeDown = false;
        let dragging = false;
        let startX = 0;
        let startScroll = 0;
        let suppressClickUntil = 0;

        const onMouseMove = (e) => {
          if (!activeDown) return;
          const dx = e.clientX - startX;
          if (!dragging && Math.abs(dx) > 5) {
            dragging = true;
            track.classList.add("is-dragging");
          }
          if (dragging) {
            e.preventDefault();
            track.scrollLeft = startScroll - dx;
          }
        };

        const endDrag = () => {
          if (!activeDown) return;
          activeDown = false;
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseup", endDrag);
          window.removeEventListener("blur", endDrag);
          if (dragging) {
            dragging = false;
            track.classList.remove("is-dragging");
            suppressClickUntil = performance.now() + 90;
            scheduleUpdate(wrap);
          }
        };

        track.addEventListener("mousedown", (e) => {
          if (e.button !== 0 || track.scrollWidth <= track.clientWidth + 4) return;
          activeDown = true;
          dragging = false;
          startX = e.clientX;
          startScroll = track.scrollLeft;
          window.addEventListener("mousemove", onMouseMove);
          window.addEventListener("mouseup", endDrag);
          window.addEventListener("blur", endDrag);
        });

        track.addEventListener(
          "click",
          (e) => {
            if (performance.now() < suppressClickUntil) {
              e.preventDefault();
              e.stopPropagation();
              suppressClickUntil = 0;
            }
          },
          true
        );
      }
    });
    window.addEventListener("resize", refreshAllScrollAffordances, { passive: true });
  }

  /* ==================== School Pills & Roster Filtering ==================== */
  const defaultCharCollator =
    typeof Intl !== "undefined" && Intl.Collator ? new Intl.Collator() : null;

  function syncActiveSchoolPill() {
    const pills = els.schoolPills.querySelectorAll(".school-pill");
    if (!pills.length) return false;
    pills.forEach((btn) => {
      const isActive = btn.dataset.school === state.activeSchool;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    return true;
  }

  function renderSchools() {
    const prevScrollLeft = els.schoolPills.scrollLeft;
    const totalCount = state.catalog.characters.length;
    const allActive = state.activeSchool === "ALL";
    const pills = [
      `<button type="button" class="school-pill school-pill-all ${allActive ? "active" : ""}" data-school="ALL" role="tab" aria-selected="${allActive ? "true" : "false"}">
        <span>${t("allSchools")}</span>
        <span class="school-pill-count">${totalCount}</span>
      </button>`,
    ];
    for (const s of state.catalog.schools) {
      const isActive = state.activeSchool === s.id;
      pills.push(`
        <button type="button" class="school-pill ${isActive ? "active" : ""}" data-school="${s.id}" role="tab" aria-selected="${isActive ? "true" : "false"}">
          <span class="school-icon-badge"><img src="${s.icon}" alt="" loading="lazy" decoding="async" draggable="false" /></span>
          <span>${getSchoolName(s)}</span>
          <span class="school-pill-count">${s.count}</span>
        </button>`);
    }
    els.schoolPills.innerHTML = pills.join("");
    if (prevScrollLeft) els.schoolPills.scrollLeft = prevScrollLeft;
    refreshAllScrollAffordances();
  }

  function getFilteredCharacters() {
    const q = state.searchQuery.trim().toLowerCase();
    const creatorFilter = state.activeCreatorFilter;
    const list = state.catalog.characters.filter((ch) => {
      if (state.activeSchool !== "ALL" && ch.schoolId !== state.activeSchool) return false;
      if (creatorFilter && !(ch._creatorSet ? ch._creatorSet.has(creatorFilter) : ch.creatorIds.includes(creatorFilter))) {
        return false;
      }
      if (!q) return true;
      if (`charid_${ch.cid}` === q || String(ch.cid) === q) return true;
      if (ch._searchText !== undefined) return ch._searchText.includes(q);
      const fields = [
        ch.names.en,
        ch.names.jp,
        ch.names.kr,
        ch.names.zh_cn,
        ch.names.zh_tw,
        ch.names.pinyin,
        ch.clubNames.en,
        ch.clubNames.jp,
        ch.clubNames.zh_cn,
        ch.schoolId,
      ];
      return fields.some((v) => v && v.toLowerCase().includes(q));
    });

    if (state.sortBy === "name") {
      list.sort((a, b) =>
        defaultCharCollator
          ? defaultCharCollator.compare(getCharName(a), getCharName(b))
          : getCharName(a).localeCompare(getCharName(b))
      );
    } else {
      list.sort((a, b) => {
        const countA = creatorFilter
          ? ((a._creatorCounts && a._creatorCounts[creatorFilter]) || 0)
          : a.totalSprites;
        const countB = creatorFilter
          ? ((b._creatorCounts && b._creatorCounts[creatorFilter]) || 0)
          : b.totalSprites;
        return countB - countA || a.cid - b.cid;
      });
    }
    return list;
  }

  /* ==================== Animated Single-Number Roster Counter ==================== */
  const rosterCountCtrl = {
    shown: 145,
    total: 145,
    mode: "total",
    activeSlot: "a",
    timer: 0,
    initialized: false,
  };

  function isAnyModalOpen() {
    return Boolean(document.querySelector(".modal-overlay:not(.hidden)"));
  }

  function syncRosterCountTooltip() {
    const badge = els.rosterCountBadge;
    if (!badge) return;
    const { shown, total } = rosterCountCtrl;
    const isFiltered = shown !== total;
    const tpl = isFiltered ? t("countBadgeFilteredTitle") : t("countBadgeTotalTitle");
    const msg = String(tpl || "{shown} / {total}")
      .replace("{shown}", String(shown))
      .replace("{total}", String(total));
    badge.title = msg;
    badge.setAttribute("aria-label", msg);
  }

  function renderRosterCountFace(targetMode, animate = true) {
    const badge = els.rosterCountBadge;
    const slotA = els.rosterCountA;
    const slotB = els.rosterCountB;
    if (!badge || !slotA || !slotB) return;

    const { shown, total } = rosterCountCtrl;
    const isFiltered = targetMode === "filtered";
    const valueStr = String(isFiltered ? shown : total);
    const alternating = shown !== total;

    badge.classList.toggle("is-filtered", isFiltered);
    badge.classList.toggle("is-total", !isFiltered);
    badge.classList.toggle("is-empty", isFiltered && shown === 0);
    badge.classList.toggle("is-alternating", alternating);
    rosterCountCtrl.mode = targetMode;

    const curEl = rosterCountCtrl.activeSlot === "a" ? slotA : slotB;
    const nextEl = rosterCountCtrl.activeSlot === "a" ? slotB : slotA;
    const toneCls = isFiltered ? (shown === 0 ? "is-num-empty" : "is-num-filtered") : "is-num-total";

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || reduceMotion || curEl.textContent === valueStr) {
      curEl.textContent = valueStr;
      curEl.className = `rb-num ${toneCls} is-current`;
      curEl.removeAttribute("aria-hidden");
      nextEl.textContent = valueStr;
      nextEl.className = `rb-num ${toneCls} is-standby`;
      nextEl.setAttribute("aria-hidden", "true");
      return;
    }

    const prevToneCls = curEl.classList.contains("is-num-empty")
      ? "is-num-empty"
      : curEl.classList.contains("is-num-filtered")
        ? "is-num-filtered"
        : "is-num-total";

    nextEl.textContent = valueStr;
    nextEl.className = `rb-num ${toneCls} is-standby`;
    curEl.className = `rb-num ${prevToneCls} is-current`;
    void nextEl.offsetWidth;

    curEl.className = `rb-num ${prevToneCls} is-leaving`;
    curEl.setAttribute("aria-hidden", "true");
    nextEl.className = `rb-num ${toneCls} is-entering`;
    nextEl.removeAttribute("aria-hidden");
    rosterCountCtrl.activeSlot = rosterCountCtrl.activeSlot === "a" ? "b" : "a";
  }

  function scheduleRosterCountFlip() {
    clearTimeout(rosterCountCtrl.timer);
    rosterCountCtrl.timer = 0;
    if (rosterCountCtrl.shown === rosterCountCtrl.total) return;
    if (document.hidden) return;
    const delay = rosterCountCtrl.mode === "filtered" ? 3400 : 2200;
    rosterCountCtrl.timer = setTimeout(() => {
      rosterCountCtrl.timer = 0;
      if (rosterCountCtrl.shown === rosterCountCtrl.total || document.hidden) return;
      if (isAnyModalOpen() || state.isPageScrolling) {
        scheduleRosterCountFlip();
        return;
      }
      const nextMode = rosterCountCtrl.mode === "filtered" ? "total" : "filtered";
      renderRosterCountFace(nextMode, true);
      scheduleRosterCountFlip();
    }, delay);
  }

  function updateRosterCountBadge(shown, total) {
    const prevShown = rosterCountCtrl.shown;
    const prevTotal = rosterCountCtrl.total;
    const wasInit = rosterCountCtrl.initialized;
    rosterCountCtrl.shown = shown;
    rosterCountCtrl.total = total;
    rosterCountCtrl.initialized = true;
    syncRosterCountTooltip();

    clearTimeout(rosterCountCtrl.timer);
    rosterCountCtrl.timer = 0;

    const isFiltered = shown !== total;
    const targetMode = isFiltered ? "filtered" : "total";
    const changed =
      wasInit && (prevShown !== shown || prevTotal !== total || rosterCountCtrl.mode !== targetMode);
    renderRosterCountFace(targetMode, changed);
    if (isFiltered) {
      scheduleRosterCountFlip();
    }
  }

  function renderRoster() {
    const filtered = getFilteredCharacters();
    updateRosterCountBadge(filtered.length, state.catalog.characters.length);
    els.rosterEmpty.classList.toggle("hidden", filtered.length > 0);
    const creatorFilter = state.activeCreatorFilter;

    els.rosterGrid.innerHTML = filtered
      .map((ch, idx) => {
        const school = state.schoolById.get(ch.schoolId);
        const count = creatorFilter
          ? ((ch._creatorCounts && ch._creatorCounts[creatorFilter]) || 0)
          : ch.totalSprites;
        const mainName = getCharName(ch);
        const subName = state.lang === "en" || state.lang === "id" ? `${ch.names.jp} · ${ch.names.zh_cn}` : ch.names.en;
        const active = ch.cid === state.selectedCid ? "active" : "";
        const imgAttrs = idx < 12 ? (idx < 6 ? 'fetchpriority="high"' : "") : 'loading="lazy"';
        return `
        <article class="char-card ${active}" data-cid="${ch.cid}" tabindex="0">
          <div class="char-avatar-box">
            <img src="${ch.avatar}" alt="${mainName}" width="160" height="160" ${imgAttrs} decoding="async" draggable="false" />
            ${school ? `<div class="char-school-dot"><img src="${school.icon}" alt="" width="20" height="20" loading="lazy" decoding="async" draggable="false" /></div>` : ""}
            <div class="char-count-pill"><span>${count.toLocaleString()}</span></div>
          </div>
          <div class="char-meta">
            <div class="char-meta-top">
              <div class="char-name-main" title="${mainName}">${mainName}</div>
              <span class="char-meta-ticks" aria-hidden="true"><i></i><i></i></span>
            </div>
            <div class="char-meta-sub-band">
              <div class="char-name-sub" title="${subName}">${subName}</div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  /* ==================== 3D Tilt & Spotlight Pointer Effects ==================== */
  function attachTiltDelegate(container, selector) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let activeCard = null;
    let pendingEvent = null;
    let tiltRaf = 0;

    function resetCard(card) {
      if (!card) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    }

    function applyTiltFrame() {
      tiltRaf = 0;
      const ev = pendingEvent;
      if (!ev || state.isPageScrolling) return;
      const card = ev.card;
      if (!card || !card.isConnected) {
        activeCard = null;
        return;
      }
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
      }
      activeCard = card;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const rx = ((y / rect.height - 0.5) * -7).toFixed(2);
      const ry = ((x / rect.width - 0.5) * 7).toFixed(2);
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
    }

    container.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || state.isPageScrolling) return;
      const card = e.target.closest(selector);
      if (!card) return;
      pendingEvent = { card, clientX: e.clientX, clientY: e.clientY };
      if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTiltFrame);
    }, { passive: true });
    container.addEventListener("pointerleave", () => {
      pendingEvent = null;
      if (tiltRaf) {
        cancelAnimationFrame(tiltRaf);
        tiltRaf = 0;
      }
      resetCard(activeCard);
      activeCard = null;
    });
    container.addEventListener(
      "pointerout",
      (e) => {
        const card = e.target.closest(selector);
        if (card && !card.contains(e.relatedTarget)) {
          resetCard(card);
          if (activeCard === card) activeCard = null;
        }
      },
      true
    );
  }

  /* ==================== Mobile Artist & Type Sequenced Onboarding (Artist A -> Type A -> Type B) ==================== */
  const mobileCtrlGuideState = {
    peekArtistDone: false,
    peekSetsDone: false,
    shimmerSetsDone: false,
  };
  let mobileCtrlGuideToken = 0;
  let mobileCtrlGuideTimers = [];
  let mobileCtrlGuideCleanups = [];

  function clearMobileCtrlShimmerClasses() {
    if (!els.inspSetPills) return;
    els.inspSetPills.querySelectorAll(".is-hint-shimmer").forEach((el) => {
      el.classList.remove("is-hint-shimmer");
      el.style.removeProperty("--hint-delay");
    });
  }

  function cancelMobileCtrlGuide() {
    mobileCtrlGuideToken += 1;
    while (mobileCtrlGuideTimers.length) clearTimeout(mobileCtrlGuideTimers.pop());
    while (mobileCtrlGuideCleanups.length) {
      const fn = mobileCtrlGuideCleanups.pop();
      try {
        fn();
      } catch {}
    }
    [els.inspCreatorTabs, els.inspSetPills].forEach((track) => {
      if (!track) return;
      track.classList.remove("is-peeking");
      track.style.removeProperty("--peek-x");
      const wrap = track.closest(".h-scroll-wrap");
      if (wrap) wrap.classList.remove("is-peek-active");
    });
    clearMobileCtrlShimmerClasses();
  }

  function markMobileCtrlInteracted(which) {
    if (which === "artist") {
      mobileCtrlGuideState.peekArtistDone = true;
    } else if (which === "sets") {
      mobileCtrlGuideState.peekSetsDone = true;
      mobileCtrlGuideState.shimmerSetsDone = true;
    }
    cancelMobileCtrlGuide();
  }

  function runTrackPeekBounce(track, delayMs, token, onDone) {
    const startTimer = setTimeout(() => {
      if (token !== mobileCtrlGuideToken) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 12 || track.scrollLeft > 4) {
        onDone();
        return;
      }
      const wrap = track.closest(".h-scroll-wrap");
      const peekDist = Math.min(maxScroll, Math.max(28, Math.min(44, Math.round(track.clientWidth * 0.2))));
      track.style.setProperty("--peek-x", `-${peekDist}px`);
      track.classList.remove("is-peeking");
      if (wrap) wrap.classList.remove("is-peek-active");
      void track.offsetWidth;
      track.classList.add("is-peeking");
      if (wrap) wrap.classList.add("is-peek-active");

      const doneTimer = setTimeout(() => {
        if (token !== mobileCtrlGuideToken) return;
        track.classList.remove("is-peeking");
        track.style.removeProperty("--peek-x");
        if (wrap) wrap.classList.remove("is-peek-active");
        onDone();
      }, 1010);
      mobileCtrlGuideTimers.push(doneTimer);
    }, delayMs);
    mobileCtrlGuideTimers.push(startTimer);
  }

  function triggerMobileSetShimmer(setsTrack, token) {
    if (token !== mobileCtrlGuideToken || !setsTrack) return;
    const targets = Array.from(setsTrack.querySelectorAll(".set-pill:not(.active)")).slice(0, 4);
    if (!targets.length) return;
    mobileCtrlGuideState.shimmerSetsDone = true;
    let maxDelay = 0;
    targets.forEach((el, i) => {
      const delay = i * 70;
      if (delay > maxDelay) maxDelay = delay;
      el.style.setProperty("--hint-delay", `${delay}ms`);
      el.classList.remove("is-hint-shimmer");
      void el.offsetWidth;
      el.classList.add("is-hint-shimmer");
    });
    const cleanupTimer = setTimeout(() => {
      if (token !== mobileCtrlGuideToken) return;
      targets.forEach((el) => {
        el.classList.remove("is-hint-shimmer");
        el.style.removeProperty("--hint-delay");
      });
    }, maxDelay + 760);
    mobileCtrlGuideTimers.push(cleanupTimer);
  }

  function scheduleMobileCtrlGuide() {
    cancelMobileCtrlGuide();
    if (window.innerWidth > 1024) return;
    if (!els.inspectorPane || !els.inspectorPane.classList.contains("sheet-open")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const artistTrack = els.inspCreatorTabs;
    const setsTrack = els.inspSetPills;
    if (!artistTrack || !setsTrack) return;

    if (
      mobileCtrlGuideState.peekArtistDone &&
      mobileCtrlGuideState.peekSetsDone &&
      mobileCtrlGuideState.shimmerSetsDone
    ) {
      return;
    }

    const token = mobileCtrlGuideToken;
    const startTimer = setTimeout(() => {
      if (token !== mobileCtrlGuideToken) return;
      if (!els.inspectorPane || !els.inspectorPane.classList.contains("sheet-open")) return;

      const artistOverflow = artistTrack.scrollWidth - artistTrack.clientWidth > 12 && artistTrack.scrollLeft <= 4;
      const setsOverflow = setsTrack.scrollWidth - setsTrack.clientWidth > 12 && setsTrack.scrollLeft <= 4;
      const setsHasAlt = setsTrack.querySelectorAll(".set-pill:not(.active)").length > 0;

      const needPeekArtist = !mobileCtrlGuideState.peekArtistDone && artistOverflow;
      const needPeekSets = !mobileCtrlGuideState.peekSetsDone && setsOverflow;
      const needShimmerSets = !mobileCtrlGuideState.shimmerSetsDone && setsHasAlt;

      if (!needPeekArtist && !needPeekSets && !needShimmerSets) return;

      // Cancel immediately and never fight the user if they touch or scroll either rail
      const bindAbort = (track, which) => {
        const onUserTouch = () => markMobileCtrlInteracted(which);
        track.addEventListener("touchstart", onUserTouch, { passive: true, once: true });
        track.addEventListener("pointerdown", onUserTouch, { passive: true, once: true });
        track.addEventListener("wheel", onUserTouch, { passive: true, once: true });
        mobileCtrlGuideCleanups.push(() => {
          track.removeEventListener("touchstart", onUserTouch);
          track.removeEventListener("pointerdown", onUserTouch);
          track.removeEventListener("wheel", onUserTouch);
        });
      };
      bindAbort(artistTrack, "artist");
      bindAbort(setsTrack, "sets");

      // Streamlined 3-step sequence: Artist A -> Type A -> Type B
      const stepSetB = () => {
        if (token !== mobileCtrlGuideToken || !needShimmerSets) return;
        triggerMobileSetShimmer(setsTrack, token);
      };

      const stepSetA = () => {
        if (token !== mobileCtrlGuideToken) return;
        if (needPeekSets) {
          mobileCtrlGuideState.peekSetsDone = true;
          runTrackPeekBounce(setsTrack, 0, token, () => {
            if (token !== mobileCtrlGuideToken || !needShimmerSets) return;
            const beatTimer = setTimeout(stepSetB, 60);
            mobileCtrlGuideTimers.push(beatTimer);
          });
        } else {
          stepSetB();
        }
      };

      if (needPeekArtist) {
        mobileCtrlGuideState.peekArtistDone = true;
        runTrackPeekBounce(artistTrack, 0, token, () => {
          if (token !== mobileCtrlGuideToken) return;
          if (needPeekSets || needShimmerSets) {
            const handoffTimer = setTimeout(stepSetA, 70);
            mobileCtrlGuideTimers.push(handoffTimer);
          }
        });
      } else {
        stepSetA();
      }
    }, 380);
    mobileCtrlGuideTimers.push(startTimer);
  }

  /* ==================== Inspector & Virtual Thumbnail Grid ==================== */
  let mobileSheetHistoryPushed = false;
  let mobileSheetHistoryToken = 0;
  let pendingSheetHistoryBacks = 0;

  function openMobileInspectorSheet(cid) {
    const wasOpen = els.inspectorPane.classList.contains("sheet-open");
    els.inspectorPane.classList.add("sheet-open");
    els.inspectorBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    if (gachaSyncRaf) {
      cancelAnimationFrame(gachaSyncRaf);
      gachaSyncRaf = 0;
    }
    syncGachaVisibility();
    if (els.thumbGrid && els.thumbGrid.childElementCount === 0 && state.visibleItems.length > 0) {
      renderVirtualGrid(true);
    }
    if (!wasOpen) {
      scheduleMobileCtrlGuide();
    }
    if (!wasOpen && !mobileSheetHistoryPushed && typeof history !== "undefined" && history.pushState) {
      try {
        mobileSheetHistoryToken += 1;
        history.pushState({ kivotosSheet: true, cid, token: mobileSheetHistoryToken }, "");
        mobileSheetHistoryPushed = true;
      } catch {
        // Ignore history restrictions in sandboxed environments
      }
    }
  }

  function selectCharacter(cid, openMobileSheet = false, opts = null) {
    const ch = state.charByCid.get(cid);
    if (!ch) return;
    if (state.selectedCid !== cid) {
      cancelMobileCtrlGuide();
      if (gachaSwapped) setGachaSwapped(false);
    }
    state.selectedCid = cid;

    if (opts && opts.creatorTab && ch.creatorIds.includes(opts.creatorTab)) {
      state.activeCreatorTab = opts.creatorTab;
    } else if (state.activeCreatorFilter && ch.creatorIds.includes(state.activeCreatorFilter)) {
      state.activeCreatorTab = state.activeCreatorFilter;
    } else if (!ch.creatorIds.includes(state.activeCreatorTab)) {
      state.activeCreatorTab = ch.creatorIds[0];
    }
    const setsForTab = getSetsForActiveTab(ch);
    state.activeSetIdx = opts && Number.isFinite(opts.setIdx) && opts.setIdx < setsForTab.length ? opts.setIdx : 0;
    const targetSet = setsForTab[state.activeSetIdx] || ch.sets[0];
    const validIndices = getSetIndices(targetSet);
    state.activeSpriteIdx =
      opts && Number.isFinite(opts.spriteIdx) && validIndices.includes(opts.spriteIdx)
        ? opts.spriteIdx
        : validIndices[0] ?? 0;

    document.querySelectorAll(".char-card.active").forEach((el) => el.classList.remove("active"));
    const card = els.rosterGrid.querySelector(`.char-card[data-cid="${cid}"]`);
    if (card) card.classList.add("active");

    renderInspector();

    if (openMobileSheet && window.innerWidth <= 1024) {
      openMobileInspectorSheet(cid);
    }
  }

  function closeMobileSheet(opts = null) {
    const fromPopstate = Boolean(opts && opts.fromPopstate);
    const wasOpen = els.inspectorPane.classList.contains("sheet-open");
    cancelMobileCtrlGuide();
    if (gachaSwapped) setGachaSwapped(false, { immediate: true });
    els.inspectorPane.classList.remove("sheet-open");
    els.inspectorBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    if (fromPopstate) {
      mobileSheetHistoryPushed = false;
    } else if (wasOpen && mobileSheetHistoryPushed && typeof history !== "undefined" && history.back) {
      mobileSheetHistoryPushed = false;
      pendingSheetHistoryBacks += 1;
      try {
        history.back();
      } catch {
        pendingSheetHistoryBacks = Math.max(0, pendingSheetHistoryBacks - 1);
      }
    }
  }

  function renderInspector() {
    cancelMobileCtrlGuide();
    const ch = getActiveChar();
    if (!ch) return;
    const school = state.schoolById.get(ch.schoolId);

    els.inspAvatar.src = ch.avatar;
    els.inspAvatar.alt = getCharName(ch);
    els.inspName.textContent = getCharName(ch);
    if (school) {
      els.inspSchoolIcon.src = school.icon;
      els.inspSchoolClub.textContent = `${getSchoolName(school)} · ${ch.clubNames[state.lang] || ch.clubNames.en}`;
    }
    els.inspTotalCount.textContent = `${ch.totalSprites.toLocaleString()} ${t("spritesUnit")}`;
    scheduleSyncGachaVisibility();

    els.inspCreatorTabs.innerHTML = ch.creatorIds
      .map((cfid) => {
        const cr = state.creatorById.get(cfid);
        const sum = (ch._creatorCounts && ch._creatorCounts[cfid]) || ch.sets.filter((s) => s.cfid === cfid).reduce((a, s) => a + s.count, 0);
        const active = cfid === state.activeCreatorTab ? "active" : "";
        const avatarImg = cr && cr.avatar ? `<img class="creator-tab-avatar" src="${cr.avatar}" alt="" decoding="async" draggable="false" />` : "";
        return `
        <div class="creator-tab ${active}" data-cfid="${cfid}" role="tab" tabindex="0" aria-selected="${Boolean(active)}" title="${cr && cr.formerName ? cr.formerName : ""}">
          ${avatarImg}
          <span class="creator-tab-name">${cr ? cr.name : cfid}</span>
          <span class="creator-tab-count">${sum.toLocaleString()}</span>
        </div>`;
      })
      .join("");

    const sets = getSetsForActiveTab(ch);
    if (state.activeSetIdx >= sets.length) state.activeSetIdx = 0;
    if (els.setGroupLabel) {
      els.setGroupLabel.textContent = t("setsLabel");
    }
    els.inspSetPills.innerHTML = sets
      .map((s, idx) => {
        const active = idx === state.activeSetIdx ? "active" : "";
        return `<button type="button" class="set-pill ${active}" data-set-idx="${idx}" data-set-group="${escapeHtmlText(s.group)}"><span class="set-pill-idx">${idx + 1}</span><span class="set-pill-count">${s.count}</span></button>`;
      })
      .join("");

    const activeSet = getActiveSet();
    if (activeSetZipJob) {
      syncSetZipControlUI();
    } else {
      els.downloadSetZipLabel.textContent = t("downloadSetZip");
    }

    hydrateActiveSetLabels(activeSet);

    rebuildVisibleItems(activeSet);
    renderVirtualGrid(true);
    updateStageSprite(state.activeSpriteIdx, false, false);
    refreshAllScrollAffordances();
  }

  function rebuildVisibleItems(activeSet) {
    const labels = activeSet.labels || {};
    const items = [];
    for (const i of getSetIndices(activeSet)) {
      const rawLabel = labels[String(i)] || "";
      items.push({ index: i, rawLabel });
    }
    state.visibleItems = items;
    if (items.length > 0 && !items.some((x) => x.index === state.activeSpriteIdx)) {
      state.activeSpriteIdx = items[0].index;
    }
    updateSelectAllButton();
  }

  function updateStageSprite(spriteIndex, scrollThumb = false, animatePop = false) {
    const ch = getActiveChar();
    const set = getActiveSet();
    if (!ch || !set) return;
    state.activeSpriteIdx = spriteIndex;

    const rel = getSpriteRel(set.cfid, set.folder, spriteIndex);
    const activeTier = getActiveEffectiveTier();
    const url = getUrlForTier(activeTier, rel);
    const rawLabel = (set.labels && set.labels[String(spriteIndex)]) || "";
    const formattedMood = rawLabel ? formatSpriteLabel(rawLabel) : "";
    const altLabel = formattedMood || `#${padIndex(spriteIndex)}`;

    els.activeSpriteIdx.textContent = `#${padIndex(spriteIndex)}`;
    if (els.activeSpriteLabel) {
      els.activeSpriteLabel.textContent = formattedMood;
      els.activeSpriteLabel.title = rawLabel || formattedMood;
      els.activeSpriteLabel.classList.toggle("hidden", !formattedMood);
    }
    syncActiveSpriteLike(rel);

    const cached = preloadCache.get(url);
    if (cached) {
      preloadCache.delete(url);
      preloadCache.set(url, cached);
    }
    const alreadyShown = els.stageImg.src === url && els.stageImg.complete && els.stageImg.naturalWidth > 0;
    if ((!cached || !cached.complete) && !alreadyShown) {
      els.stageSpinner.classList.remove("hidden");
    }
    if (animatePop) {
      els.stageImg.classList.remove("stage-img-pop");
      if (els.stageViewport) els.stageViewport.classList.remove("is-switching");
      void els.stageImg.offsetWidth;
      els.stageImg.classList.add("stage-img-pop");
      if (els.stageViewport) {
        els.stageViewport.classList.add("is-switching");
        clearTimeout(stageSwitchTimer);
        stageSwitchTimer = setTimeout(() => {
          stageSwitchTimer = 0;
          if (els.stageViewport) els.stageViewport.classList.remove("is-switching");
        }, 440);
      }
    }
    els.stageImg.dataset.rel = rel;
    els.stageImg.dataset.tier = activeTier;
    els.stageImg.dataset.fbIdx = String(Math.max(0, AUTO_FALLBACK_TIERS.indexOf(activeTier)));
    els.stageImg.src = url;
    els.stageImg.alt = `${getCharName(ch)} ${altLabel}`;

    const pos = state.visibleItems.findIndex((x) => x.index === spriteIndex);
    for (const offset of [-1, 1, 2, 3]) {
      const adj = state.visibleItems[pos + offset];
      if (adj) {
        const adjUrl = getSpriteUrl(set.cfid, set.folder, adj.index);
        if (!preloadCache.has(adjUrl)) {
          const im = new Image();
          im.crossOrigin = "anonymous";
          im.decoding = "async";
          im.src = adjUrl;
          preloadCache.set(adjUrl, im);
          if (preloadCache.size > 48) {
            const oldest = preloadCache.keys().next().value;
            preloadCache.delete(oldest);
          }
        }
      }
    }

    const prevActive = els.thumbGrid.querySelector(".thumb-cell.active");
    if (prevActive && Number(prevActive.dataset.idx) !== spriteIndex) {
      prevActive.classList.remove("active");
    }
    const nextActive = els.thumbGrid.querySelector(`.thumb-cell[data-idx="${spriteIndex}"]`);
    if (nextActive) nextActive.classList.add("active");

    if (scrollThumb && pos >= 0) {
      const row = Math.floor(pos / vCols);
      const top = vPadTop + row * (vCellH + vGap);
      const bottom = top + vCellH;
      const vp = els.thumbViewport;
      if (top < vp.scrollTop) vp.scrollTop = Math.max(0, top - vPadTop);
      else if (bottom > vp.scrollTop + vp.clientHeight - 16) vp.scrollTop = bottom - vp.clientHeight + 24;
      renderVirtualGrid(false);
    }
  }

  /* ==================== Virtual Grid Engine (Pixel-Symmetrical) ==================== */
  function refreshVirtualPaddingCache() {
    const cs = window.getComputedStyle ? window.getComputedStyle(els.thumbViewport) : null;
    if (cs) {
      vPadX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      vPadTop = parseFloat(cs.paddingTop) || 0;
    }
    vPadCached = true;
  }

  function computeVirtualLayout(clientW = els.thumbViewport.clientWidth) {
    if (!vPadCached) refreshVirtualPaddingCache();
    const w = Math.max(220, clientW - vPadX);
    const minCard = window.innerWidth <= 640 ? 74 : 90;
    vGap = 8;
    vCols = Math.max(3, Math.floor((w + vGap) / (minCard + vGap)));
    vCellW = Math.floor((w - vGap * (vCols - 1)) / vCols);
    const usedW = vCols * vCellW + vGap * (vCols - 1);
    vOffsetX = Math.max(0, Math.floor((w - usedW) / 2));
    vCellH = Math.round(vCellW + 24);
  }

  function renderVirtualGrid(resetScroll = false, targetSpriteIdx = null) {
    const vp = els.thumbViewport;
    const vpWidth = vp.clientWidth;
    if (vpWidth <= 0) return;
    const vpHeight = vp.clientHeight || 360;

    computeVirtualLayout(vpWidth);
    const items = state.visibleItems;
    const totalRows = Math.ceil(items.length / vCols);
    const totalHeight = Math.max(120, totalRows * (vCellH + vGap) - vGap);

    if (resetScroll) {
      lastGridSignature = "";
      lastSpacerHeight = -1;
      if (targetSpriteIdx !== null && items.length > 0) {
        const pos = items.findIndex((x) => x.index === targetSpriteIdx);
        if (pos > 0) {
          els.thumbSpacer.style.height = `${totalHeight}px`;
          lastSpacerHeight = totalHeight;
          const row = Math.floor(pos / vCols);
          const rowTop = vPadTop + row * (vCellH + vGap);
          vp.scrollTop = Math.max(0, rowTop - Math.max(0, Math.floor((vpHeight - vCellH) / 2)));
        } else {
          vp.scrollTop = 0;
        }
      } else {
        vp.scrollTop = 0;
      }
    }

    const scrollTop = vp.scrollTop;

    const rowStep = vCellH + vGap;
    const startRow = Math.max(0, Math.floor(scrollTop / rowStep) - 2);
    const endRow = Math.min(totalRows - 1, Math.ceil((scrollTop + vpHeight) / rowStep) + 3);
    lastRenderedBottomPx = (endRow + 1) * rowStep;
    lastScrollTop = scrollTop;
    hasMoreRowsBelow = endRow < totalRows - 1;

    const ch = getActiveChar();
    const set = getActiveSet();
    const activeTier = getActiveEffectiveTier();
    const hasSetLabels = Boolean(set.hasLabels || (set.labels && Object.keys(set.labels).length > 0));
    const langKey = hasSetLabels ? state.lang : "_";
    const labelStateKey = set.labels ? "L1" : "L0";
    const datasetKey = `${ch.cid}|${set.cfid}|${set.folder}|${langKey}|${labelStateKey}|${state.cdnMode}|${activeTier}`;
    const sig = `${datasetKey}|${vCols}|${vCellW}|${vOffsetX}|${startRow}|${endRow}`;

    if (lastSpacerHeight !== totalHeight) {
      els.thumbSpacer.style.height = `${totalHeight}px`;
      lastSpacerHeight = totalHeight;
    }
    if (sig === lastGridSignature) return;
    lastGridSignature = sig;

    if (resetScroll || datasetKey !== lastDatasetKey) {
      for (const child of els.thumbGrid.children) {
        const img = child._imgEl;
        if (img) {
          img._evicted = true;
          img.removeAttribute("src");
        }
      }
      els.thumbGrid.innerHTML = "";
      lastDatasetKey = datasetKey;
    }

    const existing = new Map();
    for (const child of els.thumbGrid.children) {
      existing.set(Number(child.dataset.idx), child);
    }

    const needed = new Set();
    const frag = document.createDocumentFragment();
    for (let r = startRow; r <= endRow; r++) {
      for (let c = 0; c < vCols; c++) {
        const i = r * vCols + c;
        if (i >= items.length) break;
        const item = items[i];
        needed.add(item.index);

        const x = Math.round(vOffsetX + c * (vCellW + vGap));
        const y = Math.round(r * rowStep);
        const isActive = item.index === state.activeSpriteIdx;
        const bKey = basketKey(ch.cid, set.cfid, set.folder, item.index);
        const checked = state.basket.has(bKey);

        const prev = existing.get(item.index);
        const layoutSig = `${vCellW}x${vCellH}@${x},${y}`;
        if (prev) {
          if (prev.classList.contains("active") !== isActive) {
            prev.classList.toggle("active", isActive);
          }
          if (prev._layoutSig !== layoutSig) {
            prev.style.width = `${vCellW}px`;
            prev.style.height = `${vCellH}px`;
            prev.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            prev._layoutSig = layoutSig;
          }
          if (prev._chkBtn) {
            prev._chkBtn.classList.toggle("checked", checked);
            prev._chkBtn.setAttribute("aria-pressed", String(checked));
          }
          continue;
        }

        const cell = document.createElement("div");
        cell.className = "thumb-cell" + (isActive ? " active" : "");
        cell.dataset.idx = String(item.index);
        cell.style.width = `${vCellW}px`;
        cell.style.height = `${vCellH}px`;
        cell.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cell._layoutSig = layoutSig;

        const label = item.rawLabel ? formatSpriteLabel(item.rawLabel) : "";
        const itemRel = getSpriteRel(set.cfid, set.folder, item.index);
        cell.innerHTML = `
          <div class="thumb-img-wrap">
            <img src="${getUrlForTier(activeTier, itemRel)}" alt="#${padIndex(item.index)}" crossorigin="anonymous" loading="lazy" decoding="async" draggable="false" />
            <button type="button" class="thumb-check ${checked ? "checked" : ""}" data-check="${item.index}" aria-label="Select sprite" aria-pressed="${checked}"><svg class="thumb-check-svg" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path class="thumb-check-path" d="M2.2 6.3 4.85 8.9 9.85 3.35" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          </div>
          <div class="thumb-caption">
            <span>#${padIndex(item.index)}</span>
            ${label ? `<span class="thumb-caption-label" title="${label}">${label}</span>` : ""}
          </div>`;
        cell._chkBtn = cell.querySelector(".thumb-check");
        const imgWrap = cell.querySelector(".thumb-img-wrap");
        const imgEl = cell.querySelector("img");
        cell._imgEl = imgEl;
        imgEl.dataset.rel = itemRel;
        imgEl.dataset.tier = activeTier;
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          state.cdnChainDown = false;
          imgWrap.classList.add("loaded");
          if (imgEl.dataset.tier) markTierHealth(imgEl.dataset.tier, "ok");
        } else {
          imgEl.addEventListener("load", () => {
            if (imgEl._evicted) return;
            state.cdnChainDown = false;
            imgWrap.classList.add("loaded");
            if (imgEl.dataset.tier) markTierHealth(imgEl.dataset.tier, "ok");
          }, { once: true });
        }
        imgEl.addEventListener("error", () => {
          if (imgEl._evicted) return;
          const failedTier = imgEl.dataset.tier;
          if (state.cdnMode !== "auto") {
            if (failedTier) probeTierHealth(failedTier);
            imgWrap.classList.add("loaded");
            return;
          }
          const rel = imgEl.dataset.rel;
          probeAndAdvanceTier(failedTier);
          const startIdx = Math.max(0, AUTO_FALLBACK_TIERS.indexOf(failedTier));
          const step = imgEl.dataset.fbIdx !== undefined ? Number(imgEl.dataset.fbIdx) : startIdx;
          const nextIdx = step + 1;
          if (nextIdx >= 0 && nextIdx < AUTO_FALLBACK_TIERS.length && rel) {
            const nextTier = AUTO_FALLBACK_TIERS[nextIdx];
            imgEl.dataset.fbIdx = String(nextIdx);
            imgEl.dataset.tier = nextTier;
            imgEl.src = getUrlForTier(nextTier, rel);
          } else {
            state.cdnChainDown = true;
            imgWrap.classList.add("loaded");
            if (typeof renderTelemetryLights === "function") renderTelemetryLights();
          }
        });
        frag.appendChild(cell);
      }
    }

    for (const [idx, node] of existing.entries()) {
      if (!needed.has(idx)) {
        if (node._imgEl) {
          node._imgEl._evicted = true;
          node._imgEl.removeAttribute("src");
        }
        node.remove();
      }
    }
    if (frag.childNodes.length) {
      els.thumbGrid.appendChild(frag);
    }
  }

  /* ==================== Export, Canvas PNG & ZIP Packaging ==================== */
  function basketKey(cid, cfid, folder, idx) {
    return `${cid}|${cfid}|${folder}|${idx}`;
  }

  async function fetchBlob(url, timeoutMs = FETCH_TIMEOUT_MS) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : 0;
    try {
      const resp = await fetch(url, { mode: "cors", signal: ctrl ? ctrl.signal : undefined });
      if (!resp.ok) {
        const err = new Error(`HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      return await resp.blob();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function createBatchPacer(totalItems, minGapMs = 22) {
    let nextDispatchAt = 0;
    return async function paceBatchFetch() {
      if (totalItems <= 120 || getActiveEffectiveTier() !== "r2_cdn") return;
      const now = Date.now();
      const wait = Math.max(0, nextDispatchAt - now);
      nextDispatchAt = Math.max(now, nextDispatchAt) + minGapMs;
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    };
  }

  async function fetchSpriteBlob(cfid, folder, idx) {
    const rel = getSpriteRel(cfid, folder, idx);
    const activeTier = getActiveEffectiveTier();
    if (state.cdnMode !== "auto") {
      return await fetchBlob(getUrlForTier(activeTier, rel));
    }

    const startIdx = Math.max(0, AUTO_FALLBACK_TIERS.indexOf(activeTier));
    let lastErr = null;
    for (let i = startIdx; i < AUTO_FALLBACK_TIERS.length; i++) {
      const tier = AUTO_FALLBACK_TIERS[i];
      try {
        const blob = await fetchBlob(getUrlForTier(tier, rel));
        state.cdnChainDown = false;
        return blob;
      } catch (err) {
        lastErr = err;
        // On 429 rate-limit burst, fall back cleanly for this file without condemning r2_cdn
        if (i === startIdx && (!err || err.status !== 429)) {
          await probeAndAdvanceTier(tier, true);
        }
      }
    }
    state.cdnChainDown = true;
    throw lastErr || new Error("Failed to fetch sprite from all CDN tiers");
  }

  async function blobToPngBlob(webpBlob) {
    const bitmapUrl = URL.createObjectURL(webpBlob);
    const canvas = pngCanvasPool.pop() || document.createElement("canvas");
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = bitmapUrl;
      });
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      return await new Promise((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Canvas toBlob failed"))), "image/png")
      );
    } finally {
      canvas.width = 0;
      canvas.height = 0;
      if (pngCanvasPool.length < 4) pngCanvasPool.push(canvas);
      URL.revokeObjectURL(bitmapUrl);
    }
  }

  async function getSpriteExportBlob(cfid, folder, idx, format) {
    const rawBlob = await fetchSpriteBlob(cfid, folder, idx);
    if (format === "webp") return rawBlob;
    return await blobToPngBlob(rawBlob);
  }

  function isInAppWebView() {
    if (
      (location.hostname === "127.0.0.1" || location.hostname === "localhost") &&
      new URLSearchParams(location.search).get("inapp") === "1"
    ) {
      return true;
    }
    const ua = navigator.userAgent || "";
    if (/Twitter|MicroMessenger|WeChat|QQ\/|Weibo|FBAN|FBAV|Instagram|Line\/|TikTok|BytedanceWebview|\bwv\b/i.test(ua)) {
      return true;
    }
    if (/(iPhone|iPad|iPod).*AppleWebKit(?!.*Safari)/i.test(ua)) {
      return true;
    }
    return false;
  }

  function isTouchMobile() {
    return window.innerWidth <= 1024 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  }

  // The orange "in-app browser" notice is only meaningful inside WebViews,
  // exactly like the save helper sheet. Normal mobile/desktop browsers hide it.
  function syncMobileInAppTip() {
    const tip = els.mobileInappTip;
    if (!tip) return;
    tip.classList.toggle("hidden", !isInAppWebView());
  }

  async function copyTextSafely(text) {
    if (!text) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for restricted mobile WebViews
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      ta.setSelectionRange(0, text.length);
    } catch {
      // Ignore if input type doesn't support selection range
    }
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("FileReader failed"));
      reader.readAsDataURL(blob);
    });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  let activeSaveModalEntries = [];
  let activeZipContext = null;
  let inAppFallbackCheckTimer = null;

  function showSaveActionStatus(msg) {
    if (!els.saveActionStatus) return;
    els.saveActionStatus.textContent = msg;
    els.saveActionStatus.classList.remove("hidden");
  }

  function clearSaveActionStatus() {
    if (inAppFallbackCheckTimer) {
      clearTimeout(inAppFallbackCheckTimer);
      inAppFallbackCheckTimer = null;
    }
    if (els.saveActionStatus) {
      els.saveActionStatus.textContent = "";
      els.saveActionStatus.classList.add("hidden");
    }
    if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
    if (els.saveShareBtn) els.saveShareBtn.disabled = false;
  }

  function startInAppFallbackWatch(btn, blockedLabel, failMsg) {
    const span = btn ? btn.querySelector("span") : null;
    const onLeave = () => {
      if (document.visibilityState === "hidden" && inAppFallbackCheckTimer) {
        clearTimeout(inAppFallbackCheckTimer);
        inAppFallbackCheckTimer = null;
      }
    };
    document.addEventListener("visibilitychange", onLeave, { once: true });

    inAppFallbackCheckTimer = setTimeout(() => {
      inAppFallbackCheckTimer = null;
      document.removeEventListener("visibilitychange", onLeave);
      if (!els.saveSheetModal || els.saveSheetModal.classList.contains("hidden")) return;
      if (span) span.textContent = blockedLabel;
      if (btn) btn.disabled = false;
      if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
      if (els.saveShareBtn) els.saveShareBtn.disabled = false;
      showSaveActionStatus(failMsg);
      if (els.saveActionStatus && els.saveActionStatus.scrollIntoView) {
        els.saveActionStatus.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }, 900);
  }

  function closeSaveSheetModal() {
    clearSaveActionStatus();
    activeSaveModalEntries = [];
    activeZipContext = null;
    if (els.saveSheetImg) els.saveSheetImg.removeAttribute("src");
    if (els.saveSheetGallery) els.saveSheetGallery.innerHTML = "";
    if (els.saveSheetModal) els.saveSheetModal.classList.add("hidden");
  }

  async function openSaveSheetModal(entryOrEntries, opts = {}) {
    if (!els.saveSheetModal) return;
    clearSaveActionStatus();
    const { isInApp = false, zipWarning = false, zipContext = null } = opts;
    const entries = Array.isArray(entryOrEntries)
      ? entryOrEntries.filter(Boolean)
      : entryOrEntries
      ? [entryOrEntries]
      : [];
    activeSaveModalEntries = entries;
    activeZipContext = zipWarning ? zipContext : null;

    if (zipWarning) {
      els.saveSheetEyebrow.textContent = activeZipContext ? activeZipContext.zipFilename : "IN-APP BROWSER NOTICE";
      if (els.saveSheetTitle) els.saveSheetTitle.textContent = t("zipModalTitle");
      els.saveInappText.textContent = t("zipInAppNotice");
      els.saveInappBanner.classList.remove("hidden");
      els.saveSheetStage.classList.add("hidden");
      if (els.saveSheetGallery) els.saveSheetGallery.classList.add("hidden");
      els.saveLongpressTip.classList.add("hidden");

      const trySpan = els.saveTryDownloadBtn ? els.saveTryDownloadBtn.querySelector("span") : null;
      if (trySpan) trySpan.textContent = t("tryZipDownloadBtn");
      if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.classList.toggle("hidden", !activeZipContext);

      let canShareZip = false;
      try {
        if (activeZipContext && navigator.share && typeof File !== "undefined") {
          const testZip = new File([new Blob(["PK"], { type: "application/zip" })], "test.zip", { type: "application/zip" });
          canShareZip = !navigator.canShare || navigator.canShare({ files: [testZip] });
        }
      } catch {
        canShareZip = false;
      }
      const shareSpan = els.saveShareBtn ? els.saveShareBtn.querySelector("span") : null;
      if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
      if (els.saveShareBtn) els.saveShareBtn.classList.toggle("hidden", !canShareZip);

      els.saveSheetModal.classList.remove("hidden");
      return;
    }

    if (!entries.length) return;
    for (const item of entries) {
      if (!item.dataUrl) {
        item.dataUrl = await blobToDataUrl(item.blob);
      }
    }

    if (els.saveSheetTitle) els.saveSheetTitle.textContent = t("saveModalTitle");

    if (entries.length === 1) {
      const single = entries[0];
      els.saveSheetEyebrow.textContent = single.filename;
      els.saveSheetImg.src = single.mime === "image/webp" && single.httpsUrl ? single.httpsUrl : single.dataUrl;
      els.saveSheetImg.alt = single.filename;
      els.saveSheetStage.classList.remove("hidden");
      if (els.saveSheetGallery) {
        els.saveSheetGallery.classList.add("hidden");
        els.saveSheetGallery.innerHTML = "";
      }
    } else {
      els.saveSheetEyebrow.textContent = `${entries.length} IMAGES`;
      els.saveSheetStage.classList.add("hidden");
      if (els.saveSheetGallery) {
        els.saveSheetGallery.innerHTML = "";
        const frag = document.createDocumentFragment();
        for (const item of entries) {
          const card = document.createElement("div");
          card.className = "save-gallery-item";
          const img = document.createElement("img");
          img.className = "save-sheet-img";
          img.src = item.mime === "image/webp" && item.httpsUrl ? item.httpsUrl : item.dataUrl;
          img.alt = item.filename;
          const cap = document.createElement("span");
          cap.className = "save-gallery-name";
          cap.textContent = item.filename;
          card.appendChild(img);
          card.appendChild(cap);
          frag.appendChild(card);
        }
        els.saveSheetGallery.appendChild(frag);
        els.saveSheetGallery.classList.remove("hidden");
      }
    }

    // Always keep fallback button available in both single & multi-image modes when in-app
    const trySpan = els.saveTryDownloadBtn ? els.saveTryDownloadBtn.querySelector("span") : null;
    if (trySpan) {
      trySpan.textContent = isInApp ? t("saveDirectWebpBtn") : t("saveTryDownloadBtn");
    }
    if (els.saveTryDownloadBtn) {
      els.saveTryDownloadBtn.classList.toggle("hidden", !isInApp);
    }

    els.saveLongpressTip.classList.remove("hidden");
    els.saveInappText.textContent = t("saveInAppTip");
    els.saveInappBanner.classList.toggle("hidden", !isInApp);

    let canShareFiles = false;
    try {
      if (navigator.share && typeof File !== "undefined") {
        const testFiles = entries.map((item) => new File([item.blob], item.filename, { type: item.mime }));
        canShareFiles = !navigator.canShare || navigator.canShare({ files: testFiles });
      }
    } catch {
      canShareFiles = false;
    }
    const shareSpan = els.saveShareBtn ? els.saveShareBtn.querySelector("span") : null;
    if (shareSpan) shareSpan.textContent = t("saveShareBtn");
    els.saveShareBtn.classList.toggle("hidden", !canShareFiles);
    els.saveSheetModal.classList.remove("hidden");
  }

  function buildExportFilename(ch, set, idx, ext) {
    const creator = state.creatorById.get(set.cfid);
    const cname = sanitizeFilename(ch.names.en || `CharID_${ch.cid}`);
    const aname = sanitizeFilename(creator ? creator.name : set.cfid);
    const grp = sanitizeFilename(localizeGroup(set.group));
    const rawLabel = (set.labels && set.labels[String(idx)]) || "";
    const tag = rawLabel ? "_" + sanitizeFilename(rawLabel.split("/").pop()) : "";
    return `${cname}_${aname}_${grp}_${padIndex(idx)}${tag}.${ext}`;
  }

  function closeDownloadConfirmModal() {
    pendingDownloadAction = null;
    if (els.downloadConfirmModal) els.downloadConfirmModal.classList.add("hidden");
  }

  function openDownloadConfirmModal(actionFn) {
    pendingDownloadAction = actionFn;
    if (!els.downloadConfirmModal) {
      state.downloadNoticeConfirmed = true;
      const fn = pendingDownloadAction;
      pendingDownloadAction = null;
      if (typeof fn === "function") fn();
      return;
    }
    els.downloadConfirmModal.classList.remove("hidden");
    requestAnimationFrame(() => {
      if (els.confirmDownloadProceedBtn) els.confirmDownloadProceedBtn.focus();
    });
  }

  function confirmDownloadAndProceed() {
    const action = pendingDownloadAction;
    state.downloadNoticeConfirmed = true;
    closeDownloadConfirmModal();
    unlockAudio();
    if (typeof action === "function") action();
  }

  async function downloadCurrentSprite() {
    if (!state.downloadNoticeConfirmed) {
      openDownloadConfirmModal(() => downloadCurrentSprite());
      return;
    }
    unlockAudio();
    const ch = getActiveChar();
    const set = getActiveSet();
    const idx = state.activeSpriteIdx;
    const ext = state.exportFormat;
    const mime = ext === "png" ? "image/png" : "image/webp";
    const creator = state.creatorById.get(set.cfid);

    els.downloadSingleBtn.disabled = true;
    try {
      if (set.hasLabels && !set.labels) await ensureSetLabels(set);
      const filename = buildExportFilename(ch, set, idx, ext);
      const blob = await getSpriteExportBlob(set.cfid, set.folder, idx, ext);
      const rel = getSpriteRel(set.cfid, set.folder, idx);
      const httpsUrl = getUrlForTier(getActiveEffectiveTier(), rel);
      const entry = { blob, filename, mime, rel, httpsUrl, dataUrl: null, ch, creator };

      if (isInAppWebView()) {
        // In-app WebViews (X/Twitter, WeChat, etc.) silently drop <a download="blob:...">
        await openSaveSheetModal(entry, { isInApp: true });
        return;
      }

      triggerDownload(blob, filename);
      trackDownloadCount(1);
      celebrateDownload();
    } catch (err) {
      alert(`Download failed: ${err.message}`);
    } finally {
      els.downloadSingleBtn.disabled = false;
    }
  }

  async function buildZipBlob(items, progressCb, job = null, exportFormat = state.exportFormat) {
    if (!items.length) return null;
    const format = exportFormat;
    const fflate = await ensureFflate();
    if (!fflate || job?.cancelled) return null;
    const useStreaming = typeof fflate.Zip === "function" && typeof fflate.ZipPassThrough === "function";
    const zipChunks = [];
    const filesObj = useStreaming ? null : {};
    const zipper = useStreaming
      ? new fflate.Zip((err, chunk) => {
          if (!err && chunk && chunk.length) zipChunks.push(chunk);
        })
      : null;
    const usedCreators = new Map();
    const seenPaths = new Set();
    let done = 0;
    const concurrency = 4;
    const paceBatchFetch = createBatchPacer(items.length);
    let cursor = 0;

    async function worker() {
      while (cursor < items.length) {
        if (job?.cancelled) return;
        if (job?.paused) await job.waitIfPaused();
        if (job?.cancelled) return;
        const item = items[cursor++];
        if (!item) return;
        const ch = state.charByCid.get(item.cid);
        const set = item.set;
        const cr = state.creatorById.get(set.cfid);
        if (cr) usedCreators.set(cr.id, cr);
        if (set.hasLabels && !set.labels) await ensureSetLabels(set);
        if (job?.cancelled) return;
        await paceBatchFetch();
        if (job?.cancelled) return;
        if (job?.paused) await job.waitIfPaused();
        if (job?.cancelled) return;
        const blob = await getSpriteExportBlob(set.cfid, set.folder, item.index, format);
        if (job?.cancelled) return;
        const buf = new Uint8Array(await blob.arrayBuffer());
        if (job?.cancelled) return;
        const folderName = sanitizeFilename(ch.names.en || `CharID_${ch.cid}`);
        const fname = buildExportFilename(ch, set, item.index, format);
        const zipPath = `${folderName}/${fname}`;
        if (!seenPaths.has(zipPath)) {
          seenPaths.add(zipPath);
          if (zipper) {
            const entry = new fflate.ZipPassThrough(zipPath);
            zipper.add(entry);
            entry.push(buf, true);
          } else {
            filesObj[zipPath] = buf;
          }
        }
        done++;
        if (progressCb && !job?.cancelled) progressCb(done, items.length);
      }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
    if (job?.cancelled) return null;

    const creditsText = [
      "=== KIVOTOS EXPRESSION ARCHIVE · CREDITS & USAGE NOTICE ===",
      "",
      "Original Fan-Made Sprite Creators included in this pack:",
      ...Array.from(usedCreators.values()).map((c) => {
        const ls = getCreatorLinks(c).map((l) => `${PLAT_LABELS[l.platform] || l.platform}: ${l.url}`).join(" | ");
        return `- ${c.name}${c.formerName ? ` (${c.formerName})` : ""} -> ${ls}`;
      }),
      "",
      "Upstream Open-Source Project (Dataset & Metadata):",
      "- ggg555ttt/MoeTalk: https://github.com/ggg555ttt/MoeTalk",
      "- Derived from Raun0129/MolluTalk: https://github.com/Raun0129/MolluTalk",
      "",
      "Usage Terms:",
      "1. Fan-made expressions remain the work of the creators listed above.",
      "   Please credit them when sharing videos, memes, or edits!",
      "2. Strictly non-commercial. Do NOT resell or use for AI model training.",
      "3. Blue Archive characters & official IP belong to NEXON Games & Yostar.",
    ].join("\n");
    const creditsBytes = fflate.strToU8(creditsText);
    if (zipper) {
      const creditEntry = new fflate.ZipPassThrough("CREDITS.txt");
      zipper.add(creditEntry);
      creditEntry.push(creditsBytes, true);
      zipper.end();
      return new Blob(zipChunks, { type: "application/zip" });
    }
    filesObj["CREDITS.txt"] = creditsBytes;
    const zipped = fflate.zipSync(filesObj, { level: 0 });
    return new Blob([zipped], { type: "application/zip" });
  }

  let activeSetZipJob = null;

  function syncSetZipControlUI() {
    if (!els.downloadSetZipBtn || !els.downloadSetZipLabel) return;
    if (activeSetZipJob) {
      const { done, total, paused, label } = activeSetZipJob;
      els.downloadSetZipBtn.classList.add("is-zip-running");
      els.downloadSetZipBtn.classList.toggle("is-zip-paused", paused);
      els.downloadSetZipLabel.textContent = paused
        ? `▶ ${done}/${total}`
        : `⏸ ${done}/${total}`;
      const jobHint = label ? `${label} · ${done}/${total}` : `${done}/${total}`;
      els.downloadSetZipBtn.title = jobHint;
      els.downloadSetZipBtn.setAttribute("aria-label", jobHint);
      if (els.cancelSetZipBtn) {
        els.cancelSetZipBtn.classList.remove("hidden");
        els.cancelSetZipBtn.title = t("zipCancelTitle");
        els.cancelSetZipBtn.setAttribute("aria-label", t("zipCancelTitle"));
      }
    } else {
      els.downloadSetZipBtn.classList.remove("is-zip-running", "is-zip-paused");
      els.downloadSetZipBtn.removeAttribute("title");
      els.downloadSetZipBtn.removeAttribute("aria-label");
      if (els.cancelSetZipBtn) els.cancelSetZipBtn.classList.add("hidden");
      els.downloadSetZipLabel.textContent = t("downloadSetZip");
    }
  }

  function cancelActiveSetZip() {
    if (!activeSetZipJob) return;
    const job = activeSetZipJob;
    job.cancelled = true;
    job.paused = false;
    job.resume();
    activeSetZipJob = null;
    syncSetZipControlUI();
  }

  async function packAndDownloadZip(items, zipFilename, progressCb, primaryCh, primaryCreator, job = null, exportFormat = state.exportFormat) {
    const zipBlob = await buildZipBlob(items, progressCb, job, exportFormat);
    if (!zipBlob || job?.cancelled) return false;
    triggerDownload(zipBlob, zipFilename);
    trackDownloadCount(items.length);
    celebrateDownload();
    return true;
  }

  async function downloadActiveSetZip() {
    // Clicking the active Set ZIP button while packing toggles Pause / Resume
    if (activeSetZipJob) {
      activeSetZipJob.paused = !activeSetZipJob.paused;
      if (!activeSetZipJob.paused) activeSetZipJob.resume();
      syncSetZipControlUI();
      return;
    }
    if (!state.downloadNoticeConfirmed) {
      openDownloadConfirmModal(() => downloadActiveSetZip());
      return;
    }
    unlockAudio();
    const ch = getActiveChar();
    const set = getActiveSet();
    const cr = state.creatorById.get(set.cfid);
    const exportFormat = state.exportFormat;
    const items = [];
    for (const i of getSetIndices(set)) {
      items.push({ cid: ch.cid, set, index: i });
    }
    const zipName = `${sanitizeFilename(ch.names.en || `CharID_${ch.cid}`)}_${sanitizeFilename(cr ? cr.name : set.cfid)}_${sanitizeFilename(localizeGroup(set.group))}_${exportFormat.toUpperCase()}.zip`;
    if (isInAppWebView()) {
      openSaveSheetModal(null, {
        isInApp: true,
        zipWarning: true,
        zipContext: { items, zipFilename: zipName, primaryCh: ch, primaryCreator: cr, cachedBlob: null, exportFormat },
      });
      return;
    }
    const resolvers = [];
    const job = {
      paused: false,
      cancelled: false,
      done: 0,
      total: items.length,
      label: `${getCharName(ch)} · ${state.activeSetIdx + 1}`,
      waitIfPaused() {
        if (!this.paused || this.cancelled) return Promise.resolve();
        return new Promise((resolve) => resolvers.push(resolve));
      },
      resume() {
        while (resolvers.length) resolvers.shift()();
      },
    };
    activeSetZipJob = job;
    syncSetZipControlUI();
    try {
      await packAndDownloadZip(
        items,
        zipName,
        (done, total) => {
          job.done = done;
          job.total = total;
          if (activeSetZipJob === job) syncSetZipControlUI();
        },
        ch,
        cr,
        job,
        exportFormat
      );
    } catch (err) {
      if (!job.cancelled) alert(`ZIP export failed: ${err.message}`);
    } finally {
      if (activeSetZipJob === job) {
        activeSetZipJob = null;
        syncSetZipControlUI();
      }
    }
  }

  async function downloadBasketZip() {
    if (!state.basket.size) return;
    if (!state.downloadNoticeConfirmed) {
      openDownloadConfirmModal(() => downloadBasketZip());
      return;
    }
    unlockAudio();
    const items = Array.from(state.basket.values());
    if (!items.length) return;
    const first = items[0];
    const ch = state.charByCid.get(first.cid);
    const cr = state.creatorById.get(first.set.cfid);
    const exportFormat = state.exportFormat;
    const zipName = `Kivotos_Selected_${items.length}_${exportFormat.toUpperCase()}.zip`;
    if (isInAppWebView()) {
      openSaveSheetModal(null, {
        isInApp: true,
        zipWarning: true,
        zipContext: { items, zipFilename: zipName, primaryCh: ch, primaryCreator: cr, cachedBlob: null, exportFormat },
      });
      return;
    }
    els.basketZipBtn.disabled = true;
    if (els.basketDirectBtn) els.basketDirectBtn.disabled = true;
    try {
      await packAndDownloadZip(
        items,
        zipName,
        (done, total) => {
          els.basketZipLabel.textContent = `${done}/${total}`;
        },
        ch,
        cr,
        null,
        exportFormat
      );
    } catch (err) {
      alert(`ZIP export failed: ${err.message}`);
    } finally {
      els.basketZipBtn.disabled = false;
      if (els.basketDirectBtn) els.basketDirectBtn.disabled = false;
      updateExportButtonLabels();
    }
  }

  async function downloadBasketDirect() {
    if (!state.basket.size) return;
    if (!state.downloadNoticeConfirmed) {
      openDownloadConfirmModal(() => downloadBasketDirect());
      return;
    }
    unlockAudio();
    const items = Array.from(state.basket.values());
    if (!items.length) return;
    const format = state.exportFormat;
    const mime = format === "png" ? "image/png" : "image/webp";
    const first = items[0];
    const firstCh = state.charByCid.get(first.cid);
    const firstCr = state.creatorById.get(first.set.cfid);
    const inApp = isInAppWebView();

    els.basketDirectBtn.disabled = true;
    els.basketZipBtn.disabled = true;
    try {
      const prepared = [];
      let done = 0;
      const concurrency = 4;
      const paceBatchFetch = createBatchPacer(items.length);
      let cursor = 0;

      async function fetchWorker() {
        while (cursor < items.length) {
          const i = cursor++;
          const item = items[i];
          const ch = state.charByCid.get(item.cid);
          const set = item.set;
          if (set.hasLabels && !set.labels) await ensureSetLabels(set);
          await paceBatchFetch();
          const blob = await getSpriteExportBlob(set.cfid, set.folder, item.index, format);
          const rel = getSpriteRel(set.cfid, set.folder, item.index);
          const httpsUrl = getUrlForTier(getActiveEffectiveTier(), rel);
          const filename = buildExportFilename(ch, set, item.index, format);
          prepared[i] = { blob, filename, mime, rel, httpsUrl, dataUrl: null, ch, creator: state.creatorById.get(set.cfid) };
          done++;
          els.basketDirectLabel.textContent = `${done}/${items.length}`;
        }
      }

      await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, fetchWorker));

      if (inApp) {
        await openSaveSheetModal(prepared, { isInApp: true });
        return;
      }

      for (let i = 0; i < prepared.length; i++) {
        const entry = prepared[i];
        if (!entry) continue;
        triggerDownload(entry.blob, entry.filename);
        if (i < prepared.length - 1) {
          await new Promise((r) => setTimeout(r, 180));
        }
      }

      trackDownloadCount(prepared.length);
      celebrateDownload();
    } catch (err) {
      alert(`Batch download failed: ${err.message}`);
    } finally {
      els.basketDirectBtn.disabled = false;
      els.basketZipBtn.disabled = false;
      updateExportButtonLabels();
    }
  }

  /* ==================== Basket Selection Helpers ==================== */
  function toggleBasketItem(ch, set, idx) {
    const key = basketKey(ch.cid, set.cfid, set.folder, idx);
    if (state.basket.has(key)) state.basket.delete(key);
    else state.basket.set(key, { cid: ch.cid, set, index: idx });
    syncBasketUI();
  }

  function syncBasketUI() {
    const n = state.basket.size;
    els.basketCount.textContent = String(n);
    const wasHidden = els.basketDock.classList.contains("hidden");
    els.basketDock.classList.toggle("hidden", n === 0);
    if (n > 0 && wasHidden && !state.basketShownOnce) {
      state.basketShownOnce = true;
      els.basketDock.classList.remove("dock-flash");
      void els.basketDock.offsetWidth;
      els.basketDock.classList.add("dock-flash");
    } else if (n === 0) {
      els.basketDock.classList.remove("dock-flash");
    }

    const ch = getActiveChar();
    const set = getActiveSet();
    if (ch && set) {
      els.thumbGrid.querySelectorAll(".thumb-check").forEach((btn) => {
        const idx = Number(btn.dataset.check);
        const isChk = state.basket.has(basketKey(ch.cid, set.cfid, set.folder, idx));
        btn.classList.toggle("checked", isChk);
        btn.setAttribute("aria-pressed", String(isChk));
      });
    }
    updateSelectAllButton();
  }

  function updateSelectAllButton() {
    const ch = getActiveChar();
    const set = getActiveSet();
    if (!ch || !set || !state.visibleItems.length) return;
    const allChecked = state.visibleItems.every((it) =>
      state.basket.has(basketKey(ch.cid, set.cfid, set.folder, it.index))
    );
    const rawLabel = allChecked ? t("deselectAllVisible") : t("selectAllVisible");
    const cleanLabel = rawLabel.replace(/^[☑☐]\s*/, "");
    const span = els.selectVisibleBtn.querySelector(".action-sel-label");
    if (span) span.textContent = cleanLabel;
    else els.selectVisibleBtn.textContent = cleanLabel;
    els.selectVisibleBtn.title = cleanLabel;
    els.selectVisibleBtn.setAttribute("aria-label", cleanLabel);
    els.selectVisibleBtn.classList.toggle("is-all-selected", allChecked);
  }

  /* ==================== Credits & 3-Layer Disclaimer Modal (Lazy) ==================== */
  let lastCreditsRenderKey = "";
  async function renderModalContent() {
    if (!els.modalBody || !state.catalog) return;
    const renderKey = `${state.modalTab}:${state.catalog.creators ? state.catalog.creators.length : 0}`;
    if (lastCreditsRenderKey === renderKey && els.modalBody.childElementCount > 0) return;
    const mod = creditsModCache || (await ensureCreditsMod().catch(() => null));
    if (!mod) return;
    els.modalBody.innerHTML = mod.renderCreditsModalHtml({
      modalTab: state.modalTab,
      catalog: state.catalog,
      getCreatorLinks,
      platformLabelHtml,
    });
    lastCreditsRenderKey = renderKey;
  }

  /* ==================== Changelog & Cumulative Download Counter ==================== */
  const LOCAL_DOWNLOADS_KEY = "kea_local_downloads_v1";

  function applyChangelogPill() {
    const btn = els.openChangelogBtn;
    if (!btn) return;
    const verEl = btn.querySelector(".hero-mini-ver");
    if (verEl && LATEST_CHANGELOG_META.label) verEl.textContent = LATEST_CHANGELOG_META.label;
    btn.classList.toggle("has-new-sprites", Boolean(LATEST_CHANGELOG_META.hasNewSprites));
    if (LATEST_CHANGELOG_META.iso) {
      btn.title = t("changelogBtn") + " · " + LATEST_CHANGELOG_META.iso;
      btn.setAttribute("aria-label", t("changelogBtn") + " " + LATEST_CHANGELOG_META.label);
    }
  }

  function updateChangelogStatsUI() {
    const val = Math.max(0, Number(state.totalDownloads) || 0);
    const compact = formatCompactDownloadCount(val, state.lang || "en");
    const exactStr = val.toLocaleString();
    let compactChanged = false;
    if (els.heroDownloadCount) {
      if (els.heroDownloadCount.textContent !== compact) {
        els.heroDownloadCount.textContent = compact;
        compactChanged = true;
      }
    }
    if (els.heroDownloadsPill) {
      els.heroDownloadsPill.title = `${t("changelogTotalDownloads")}: ${exactStr}`;
    }
    if (els.downloadsExactNum) {
      els.downloadsExactNum.textContent = exactStr;
    }
    if (compactChanged) {
      fitHeroMetaChips();
      if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
        positionDownloadsPopover();
      }
    }
  }

  function positionDownloadsPopover() {
    positionAnchoredPopover(els.downloadsPopover, els.heroDownloadsPill, {
      fallbackWidth: 212,
      fallbackHeight: 114,
      onOutOfView: closeDownloadsPopover,
    });
  }

  function openDownloadsPopover() {
    if (!els.downloadsPopover) return;
    updateChangelogStatsUI();
    els.downloadsPopover.classList.remove("hidden");
    if (els.heroDownloadsPill) els.heroDownloadsPill.setAttribute("aria-expanded", "true");
    positionDownloadsPopover();
    fetchDownloadCount();
  }

  function closeDownloadsPopover() {
    if (!els.downloadsPopover) return;
    els.downloadsPopover.classList.add("hidden");
    if (els.heroDownloadsPill) els.heroDownloadsPill.setAttribute("aria-expanded", "false");
  }

  function toggleDownloadsPopover() {
    if (!els.downloadsPopover) return;
    if (els.downloadsPopover.classList.contains("hidden")) {
      openDownloadsPopover();
    } else {
      closeDownloadsPopover();
    }
  }

  /* ==================== Anchored System Telemetry Popover & Status Probe ==================== */
  function positionNetStatusPopover() {
    positionAnchoredPopover(els.netStatusPopover, els.netStatusBtn, {
      fallbackWidth: 206,
      fallbackHeight: 202,
      onOutOfView: closeNetStatusPopover,
    });
  }

  function applyTelemetryLights(lights) {
    ["fnc", "db", "cdn", "net"].forEach((key) => {
      const light = (lights && lights[key]) || { status: "standby", badge: "..." };
      const cell = document.getElementById("hud-cell-" + key);
      const badge = document.getElementById("telem-badge-" + key);
      if (cell) {
        cell.classList.remove("is-ok", "is-standby", "is-warn", "is-error");
        cell.classList.add("is-" + light.status);
      }
      if (badge) {
        badge.classList.remove("is-ok", "is-standby", "is-warn", "is-error");
        badge.classList.add("is-" + light.status);
        if (badge.textContent !== light.badge) badge.textContent = light.badge;
      }
    });
  }

  function collectTelemetryClientSignals() {
    const effectiveTier = getActiveEffectiveTier();
    const tierStates = AUTO_FALLBACK_TIERS.map((tier) => getTierHealth(tier));
    return {
      online: typeof navigator === "undefined" ? true : navigator.onLine !== false,
      tierStatus: getTierHealth(effectiveTier),
      fallbackActive: state.cdnMode === "auto" ? state.autoTierIdx > 0 : true,
      allTiersDown: tierStates.every((status) => status === "down"),
      cdnChainDown: Boolean(state.cdnChainDown),
    };
  }

  function renderTelemetryLights() {
    applyTelemetryLights(
      computeTelemetryLights(
        state.telemetrySnapshot || null,
        collectTelemetryClientSignals(),
        { rttOk: TELEMETRY_RTT_OK_MS, rttWarn: TELEMETRY_RTT_WARN_MS }
      )
    );
  }

  function updateTelemetryPingBadge(snapshot) {
    const badge = els.telemetryPingBadge;
    if (!badge) return;
    badge.classList.remove("is-warn", "is-error");
    if (!snapshot) {
      badge.textContent = "-- ms";
      return;
    }
    if (snapshot.error) {
      badge.textContent = "OFFLINE";
      badge.classList.add("is-error");
    } else if (snapshot.status === 429) {
      badge.textContent = "429";
      badge.classList.add("is-warn");
    } else if (snapshot.status !== 200 || !snapshot.ok) {
      badge.textContent = snapshot.status ? "ERR " + snapshot.status : "ERR";
      badge.classList.add("is-warn");
    } else {
      badge.textContent = snapshot.rtt + " ms";
    }
  }

  async function refreshDownloadsAndTelemetry(force) {
    const cached = state.telemetrySnapshot;
    if (!force && cached && Date.now() - cached.at < TELEMETRY_TTL_MS) {
      updateTelemetryPingBadge(cached);
      renderTelemetryLights();
      return;
    }
    const nowMs = () =>
      typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    const startedAt = nowMs();
    const outcome = { ok: false, status: 0, persisted: false, source: "", rtt: 0, error: "" };
    try {
      const resp = await fetch(apiUrl("/api/downloads"), {
        cache: force ? "no-store" : "default",
        headers: { Accept: "application/json" },
      });
      outcome.status = resp.status;
      outcome.ok = Boolean(resp.ok);
      outcome.rtt = Math.round(nowMs() - startedAt);
      if (resp.ok) {
        try {
          const data = await resp.json();
          outcome.persisted = Boolean(data && data.persisted);
          outcome.source = (data && data.source) || "";
          if (data && data.persisted && typeof data.total === "number") {
            state.totalDownloads = Math.max(state.totalDownloads, data.total);
            state.downloadsSource = data.source || "d1";
            state.downloadsPersisted = true;
          } else if (data && data.source) {
            state.downloadsSource = data.source;
          }
        } catch {
          outcome.error = "bad-json";
          outcome.ok = false;
        }
      }
    } catch {
      outcome.error = "network";
      outcome.rtt = Math.round(nowMs() - startedAt);
    }
    state.telemetrySnapshot = {
      at: Date.now(),
      ok: outcome.ok,
      status: Number(outcome.status) || 0,
      persisted: Boolean(outcome.persisted),
      source: outcome.source || "",
      rtt: Math.max(0, Math.round(Number(outcome.rtt) || 0)),
      error: outcome.error || "",
    };
    if (!state.telemetrySnapshot.persisted) {
      let localFallback = 0;
      try {
        localFallback = Math.max(0, parseInt(localStorage.getItem(LOCAL_DOWNLOADS_KEY) || "0", 10) || 0);
      } catch {
        localFallback = 0;
      }
      state.totalDownloads = Math.max(state.totalDownloads, localFallback);
      state.downloadsPersisted = false;
    }
    updateChangelogStatsUI();
    updateTelemetryPingBadge(state.telemetrySnapshot);
    renderTelemetryLights();
  }

  function probeTelemetryStatus(force) {
    return refreshDownloadsAndTelemetry(force === true);
  }

  function fetchDownloadCount() {
    return refreshDownloadsAndTelemetry(false);
  }

  function openNetStatusPopover() {
    if (!els.netStatusPopover) return;
    els.netStatusPopover.classList.remove("hidden");
    if (els.netStatusBtn) els.netStatusBtn.setAttribute("aria-expanded", "true");
    positionNetStatusPopover();
    probeTelemetryStatus(false);
  }

  function closeNetStatusPopover() {
    if (!els.netStatusPopover) return;
    els.netStatusPopover.classList.add("hidden");
    if (els.netStatusBtn) els.netStatusBtn.setAttribute("aria-expanded", "false");
  }

  function toggleNetStatusPopover() {
    if (!els.netStatusPopover) return;
    if (els.netStatusPopover.classList.contains("hidden")) {
      openNetStatusPopover();
    } else {
      closeNetStatusPopover();
    }
  }

  /* ==================== Per-Sprite Heart Likes (Session-Once + Rate-Guarded) ==================== */
  function getCurrentSpriteRel() {
    const set = getActiveSet();
    if (!set) return "";
    return getSpriteRel(set.cfid, set.folder, state.activeSpriteIdx);
  }

  function updateActiveSpriteLikeUI(rel = getCurrentSpriteRel()) {
    if (!els.spriteLikeBtn || !els.spriteLikeCount) return;
    const likes = Math.max(0, Number(state.spriteLikesCache.get(rel)) || 0);
    const liked = Boolean(rel && state.likedSpritesThisLoad.has(rel));
    els.spriteLikeBtn.classList.toggle("is-liked", liked);
    els.spriteLikeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
    els.spriteLikeCount.textContent = formatCompactDownloadCount(likes, state.lang || "en");
    els.spriteLikeBtn.title = `${t("likeTooltipPrefix")}: ${likes.toLocaleString()}`;
  }

  function syncActiveSpriteLike(rel) {
    updateActiveSpriteLikeUI(rel);
    if (!rel) return;
    if (state.likeFetchTimer) clearTimeout(state.likeFetchTimer);
    if (state.spriteLikesCache.has(rel)) return;
    state.likeFetchTimer = setTimeout(() => {
      state.likeFetchTimer = 0;
      fetchSpriteLikes(rel);
    }, 500);
  }

  async function fetchSpriteLikes(rel) {
    if (!rel) return;
    try {
      const resp = await fetch(apiUrl(`/api/likes?path=${encodeURIComponent(rel)}`));
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && typeof data.likes === "number") {
        const cur = Number(state.spriteLikesCache.get(rel)) || 0;
        state.spriteLikesCache.set(rel, Math.max(cur, data.likes));
        if (rel === getCurrentSpriteRel()) {
          updateActiveSpriteLikeUI(rel);
        }
      }
    } catch {
      // Offline / dev fallback
    }
  }

  function spawnLikeBurstParticles(anchorEl) {
    if (!anchorEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    anchorEl.classList.remove("is-popping");
    void anchorEl.offsetWidth;
    anchorEl.classList.add("is-popping");
    if (state.likeBurstTimer) clearTimeout(state.likeBurstTimer);
    state.likeBurstTimer = setTimeout(() => {
      anchorEl.classList.remove("is-popping");
    }, 540);

    const colors = ["#fb7185", "#f43f5e", "#fda4af", "#fbbf24", "#38bdf8", "#f472b6"];
    const vectors = [
      [-16, -20],
      [-5, -26],
      [9, -24],
      [18, -14],
      [-18, -6],
      [14, 12],
    ];
    vectors.forEach(([dx, dy], i) => {
      const dot = document.createElement("span");
      dot.className = "like-spark";
      dot.style.setProperty("--sx", `${dx}px`);
      dot.style.setProperty("--sy", `${dy}px`);
      dot.style.setProperty("--spark-color", colors[i % colors.length]);
      anchorEl.appendChild(dot);
      setTimeout(() => dot.remove(), 620);
    });
  }

  function handleSpriteLikeClick() {
    const rel = getCurrentSpriteRel();
    if (!rel || !els.spriteLikeBtn) return;

    // Allowed once per sprite per page load; refreshing resets in-memory Set
    if (state.likedSpritesThisLoad.has(rel)) {
      spawnLikeBurstParticles(els.spriteLikeBtn);
      return;
    }

    // Client burst guard: max 15 likes within 15s to prevent rapid hammering
    const now = Date.now();
    state.likeClickTimestamps = state.likeClickTimestamps.filter((ts) => now - ts < 15000);
    if (state.likeClickTimestamps.length >= 15) {
      spawnLikeBurstParticles(els.spriteLikeBtn);
      return;
    }
    state.likeClickTimestamps.push(now);

    state.likedSpritesThisLoad.add(rel);
    const nextLikes = (Number(state.spriteLikesCache.get(rel)) || 0) + 1;
    state.spriteLikesCache.set(rel, nextLikes);
    updateActiveSpriteLikeUI(rel);
    spawnLikeBurstParticles(els.spriteLikeBtn);

    fetch(apiUrl("/api/likes"), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ path: rel }),
      keepalive: true,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.persisted && typeof data.likes === "number") {
          const base = Number(state.spriteLikesCache.get(rel)) || 0;
          state.spriteLikesCache.set(rel, Math.max(base, data.likes));
          if (rel === getCurrentSpriteRel()) {
            updateActiveSpriteLikeUI(rel);
          }
        }
      })
      .catch(() => {});
  }

  let lastChangelogRenderLang = "";
  let changelogCountTimer = 0;

  async function renderChangelogModal() {
    updateChangelogStatsUI();
    if (!els.changelogList) return;
    const langKey = state.lang || "en";
    if (lastChangelogRenderLang === langKey && els.changelogList.childElementCount > 0) return;
    const mod = changelogModCache || (await ensureChangelogMod().catch(() => null));
    if (!mod) return;
    els.changelogList.innerHTML = mod.renderChangelogEntriesHtml(langKey, escapeHtmlText, formatXBrandHtml);
    if (typeof mod.bindChangelogInteractions === "function") {
      mod.bindChangelogInteractions(els.changelogList, ensureCelebrationMod);
    }
    lastChangelogRenderLang = langKey;
  }

  async function openChangelogModal() {
    if (!els.changelogModal) return;
    await renderChangelogModal();
    els.changelogModal.classList.remove("hidden");
    if (changelogCountTimer) clearTimeout(changelogCountTimer);
    changelogCountTimer = setTimeout(() => {
      changelogCountTimer = 0;
      if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) {
        fetchDownloadCount();
      }
    }, 200);
  }

  function closeChangelogModal() {
    if (!els.changelogModal) return;
    if (changelogCountTimer) {
      clearTimeout(changelogCountTimer);
      changelogCountTimer = 0;
    }
    els.changelogModal.classList.add("hidden");
  }

  function trackDownloadCount(delta = 1) {
    const count = Math.max(1, Math.round(Number(delta) || 1));
    state.totalDownloads = (Number(state.totalDownloads) || 0) + count;
    try {
      const prev = Math.max(0, parseInt(localStorage.getItem(LOCAL_DOWNLOADS_KEY) || "0", 10) || 0);
      localStorage.setItem(LOCAL_DOWNLOADS_KEY, String(prev + count));
    } catch {}
    updateChangelogStatsUI();

    fetch(apiUrl("/api/downloads"), {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ delta: count }),
      keepalive: true,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.persisted && typeof data.total === "number") {
          state.totalDownloads = Math.max(state.totalDownloads, data.total);
          state.downloadsSource = data.source || "d1";
          state.downloadsPersisted = true;
          updateChangelogStatsUI();
        }
      })
      .catch(() => {});
  }

  /* ==================== Passive Page Scroll Activity Guard ==================== */
  const scrollIdleCallbacks = [];
  let pageScrollIdleTimer = 0;
  let pageScrollWatcherBound = false;

  function initPageScrollGuard() {
    if (pageScrollWatcherBound) return;
    pageScrollWatcherBound = true;
    window.addEventListener(
      "scroll",
      () => {
        state.isPageScrolling = true;
        if (pageScrollIdleTimer) clearTimeout(pageScrollIdleTimer);
        pageScrollIdleTimer = setTimeout(() => {
          pageScrollIdleTimer = 0;
          state.isPageScrolling = false;
          for (let i = 0; i < scrollIdleCallbacks.length; i++) {
            scrollIdleCallbacks[i]();
          }
        }, 140);
      },
      { passive: true }
    );
  }

  /* ==================== Creative Sky Halos & Geometric Particle Canvas (Lazy) ==================== */
  function initParticles() {
    const canvas = $("bg-particles");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    import(`./modules/particles.js?v=${MODULE_VER}`)
      .then(({ initParticles: startParticles }) => {
        startParticles({
          canvas,
          isPageScrolling: () => state.isPageScrolling,
          isAnyOverlayModalOpen,
          onScrollIdle: (cb) => scrollIdleCallbacks.push(cb),
          modalNodes: [
            els.creditsModal,
            els.cdnModal,
            els.changelogModal,
            els.downloadsPopover,
            els.netStatusPopover,
            els.saveSheetModal,
            els.downloadConfirmModal,
          ],
        });
      })
      .catch(() => {});
  }

  /* ==================== Event Bindings & Bootstrap ==================== */
  function syncSearchClearBtn() {
    els.searchClearBtn.classList.toggle("hidden", !els.searchInput.value);
  }

  function bindEvents() {
    els.langSelect.addEventListener("change", () => {
      const val = els.langSelect.value;
      if (val === "auto") {
        localStorage.removeItem("kea_lang");
        detectVisitorLanguage();
      } else {
        localStorage.setItem("kea_lang", val);
        state.lang = val;
        state.langMode = "manual";
        els.geoBadge.textContent = "Manual";
      }
      applyI18n();
      renderCreators();
      renderSchools();
      renderRoster();
      renderInspector();
    });

    if (els.cdnTriggerBtn) {
      els.cdnTriggerBtn.addEventListener("click", () => {
        if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
          closeCdnModal();
        } else {
          openCdnModal();
        }
      });
    }
    if (els.closeCdnModalBtn) {
      els.closeCdnModalBtn.addEventListener("click", closeCdnModal);
    }
    if (els.cdnModal) {
      els.cdnModal.addEventListener("click", (e) => {
        if (e.target === els.cdnModal) closeCdnModal();
      });
    }
    if (els.cdnTierList) {
      els.cdnTierList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tier]");
        if (!btn) return;
        applyTierSelection(btn.dataset.tier, btn);
      });
    }
    if (els.cdnDetailPanel) {
      els.cdnDetailPanel.addEventListener("click", async (e) => {
        const actBtn = e.target.closest("[data-cdn-action]");
        if (!actBtn) return;
        const action = actBtn.dataset.cdnAction;
        if (action === "retry") {
          const tier = actBtn.dataset.tier;
          actBtn.disabled = true;
          const ok = await probeTierHealth(tier);
          if (ok && tier === "r2_cdn") {
            state.cdnMode = "auto";
            state.autoTierIdx = 0;
            tierLastOkAt.clear();
            tierErrBurst.clear();
            refreshCdnUi();
            if (state.catalog) {
              updateStageSprite(state.activeSpriteIdx, false, false);
              renderVirtualGrid(false);
            }
          } else {
            renderCdnModal();
          }
        } else if (action === "restore") {
          applyTierSelection("r2_cdn");
        }
      });
    }

    document.querySelectorAll("[data-format]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-format]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.exportFormat = btn.dataset.format;
        updateExportButtonLabels();
      });
    });

    els.sortSeg.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sort]");
      if (!btn) return;
      els.sortSeg.querySelectorAll("[data-sort]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.sortBy = btn.dataset.sort;
      els.sortSeg.dataset.active = state.sortBy;
      renderRoster();
    });

    if (els.rosterCountBadge) {
      els.rosterCountBadge.addEventListener("click", () => {
        if (rosterCountCtrl.shown === rosterCountCtrl.total) return;
        const nextMode = rosterCountCtrl.mode === "filtered" ? "total" : "filtered";
        renderRosterCountFace(nextMode, true);
        scheduleRosterCountFlip();
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearTimeout(rosterCountCtrl.timer);
        rosterCountCtrl.timer = 0;
      } else if (rosterCountCtrl.shown !== rosterCountCtrl.total) {
        scheduleRosterCountFlip();
      }
    });

    const clearCreatorFilter = () => {
      state.activeCreatorFilter = null;
      syncActiveCreatorCards();
      renderRoster();
    };

    els.creatorStrip.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const card = e.target.closest(".creator-card");
      if (!card) return;
      const cfid = card.dataset.cfid;
      state.activeCreatorFilter = state.activeCreatorFilter === cfid ? null : cfid;
      syncActiveCreatorCards();
      renderRoster();
      const filtered = getFilteredCharacters();
      if (filtered.length && !filtered.some((c) => c.cid === state.selectedCid)) {
        selectCharacter(filtered[0].cid, false);
      } else {
        selectCharacter(state.selectedCid, false);
      }
    });

    els.activeCreatorChip.addEventListener("click", clearCreatorFilter);

    els.schoolPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".school-pill");
      if (!pill) return;
      state.activeSchool = pill.dataset.school;
      if (!syncActiveSchoolPill()) renderSchools();
      const wrap = els.schoolPills.closest(".h-scroll-wrap");
      if (wrap) {
        const pillRect = pill.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        const edgePad = 36;
        if (pillRect.left < wrapRect.left + edgePad || pillRect.right > wrapRect.right - edgePad) {
          const pillCenterDelta =
            pillRect.left + pillRect.width * 0.5 - (wrapRect.left + wrapRect.width * 0.5);
          const maxScroll = Math.max(0, els.schoolPills.scrollWidth - els.schoolPills.clientWidth);
          const targetLeft = Math.max(0, Math.min(maxScroll, els.schoolPills.scrollLeft + pillCenterDelta));
          if (Math.abs(targetLeft - els.schoolPills.scrollLeft) >= 1) {
            els.schoolPills.scrollTo({ left: targetLeft, behavior: "smooth" });
          }
        }
      }
      renderRoster();
    });

    let searchDebounce = 0;
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      syncSearchClearBtn();
      clearTimeout(searchDebounce);
      if (!state.searchQuery) {
        renderRoster();
        return;
      }
      searchDebounce = setTimeout(() => renderRoster(), 65);
    });

    els.searchClearBtn.addEventListener("click", () => {
      clearTimeout(searchDebounce);
      els.searchInput.value = "";
      state.searchQuery = "";
      syncSearchClearBtn();
      renderRoster();
      els.searchInput.focus();
    });

    els.resetAllFilters.addEventListener("click", () => {
      state.searchQuery = "";
      state.activeSchool = "ALL";
      state.activeCreatorFilter = null;
      els.searchInput.value = "";
      syncSearchClearBtn();
      syncActiveCreatorCards();
      if (!syncActiveSchoolPill()) renderSchools();
      renderRoster();
    });

    els.rosterGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".char-card");
      if (!card) return;
      const cid = Number(card.dataset.cid);
      const keepInitial =
        cid === state.selectedCid &&
        (!state.activeCreatorFilter || state.activeCreatorFilter === state.activeCreatorTab);
      if (keepInitial && window.innerWidth <= 1024) {
        openMobileInspectorSheet(cid);
        return;
      }
      selectCharacter(cid, true);
    });

    els.inspCreatorTabs.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (window.getSelection && window.getSelection().toString().trim().length > 0) return;
      const tab = e.target.closest(".creator-tab");
      if (!tab) return;
      markMobileCtrlInteracted("artist");
      state.activeCreatorTab = tab.dataset.cfid;
      state.activeSetIdx = 0;
      renderInspector();
    });

    els.inspCreatorTabs.addEventListener("keydown", (e) => {
      if (e.target.closest("a")) return;
      if (e.key !== "Enter" && e.key !== " ") return;
      const tab = e.target.closest(".creator-tab");
      if (!tab) return;
      e.preventDefault();
      markMobileCtrlInteracted("artist");
      state.activeCreatorTab = tab.dataset.cfid;
      state.activeSetIdx = 0;
      renderInspector();
    });

    els.inspSetPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".set-pill");
      if (!pill) return;
      markMobileCtrlInteracted("sets");
      state.activeSetIdx = Number(pill.dataset.setIdx);
      const set = getActiveSet();
      state.activeSpriteIdx = getSetIndices(set)[0] ?? 0;
      if (activeSetZipJob) syncSetZipControlUI();
      else els.downloadSetZipLabel.textContent = t("downloadSetZip");
      document.querySelectorAll(".set-pill").forEach((p, idx) => p.classList.toggle("active", idx === state.activeSetIdx));
      hydrateActiveSetLabels(set);
      rebuildVisibleItems(set);
      updateStageSprite(state.activeSpriteIdx, false, true);
      renderVirtualGrid(true);
    });

    els.selectVisibleBtn.addEventListener("click", () => {
      const ch = getActiveChar();
      const set = getActiveSet();
      const allChecked = state.visibleItems.every((it) =>
        state.basket.has(basketKey(ch.cid, set.cfid, set.folder, it.index))
      );
      for (const it of state.visibleItems) {
        const k = basketKey(ch.cid, set.cfid, set.folder, it.index);
        if (allChecked) state.basket.delete(k);
        else state.basket.set(k, { cid: ch.cid, set, index: it.index });
      }
      syncBasketUI();
    });

    els.stageImg.addEventListener("load", () => {
      state.cdnChainDown = false;
      els.stageSpinner.classList.add("hidden");
      if (els.stageImg.dataset.tier) markTierHealth(els.stageImg.dataset.tier, "ok");
    });

    els.stageImg.addEventListener("error", () => {
      const failedTier = els.stageImg.dataset.tier;
      if (state.cdnMode !== "auto") {
        if (failedTier) probeTierHealth(failedTier);
        els.stageSpinner.classList.add("hidden");
        return;
      }
      const ch = getActiveChar();
      const set = getActiveSet();
      const currentRel = ch && set ? getSpriteRel(set.cfid, set.folder, state.activeSpriteIdx) : "";
      const imgRel = els.stageImg.dataset.rel;
      if (!imgRel || imgRel !== currentRel) return;

      probeAndAdvanceTier(failedTier);
      const step = Number(els.stageImg.dataset.fbIdx);
      const nextIdx = Number.isFinite(step) ? step + 1 : -1;
      if (nextIdx > 0 && nextIdx < AUTO_FALLBACK_TIERS.length) {
        const nextTier = AUTO_FALLBACK_TIERS[nextIdx];
        els.stageImg.dataset.fbIdx = String(nextIdx);
        els.stageImg.dataset.tier = nextTier;
        els.stageImg.src = getUrlForTier(nextTier, imgRel);
      } else {
        state.cdnChainDown = true;
        els.stageSpinner.classList.add("hidden");
      }
    });

    const stepSprite = (dir, pop = true) => {
      if (!state.visibleItems.length) return;
      const pos = state.visibleItems.findIndex((x) => x.index === state.activeSpriteIdx);
      const next = (pos + dir + state.visibleItems.length) % state.visibleItems.length;
      updateStageSprite(state.visibleItems[next].index, true, pop);
    };

    let scrollTicking = false;
    els.thumbViewport.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(() => {
            scrollTicking = false;
            renderVirtualGrid(false);
          });
        }
      },
      { passive: true }
    );

    let gridResizeRaf = 0;
    new ResizeObserver(() => {
      if (gridResizeRaf) return;
      gridResizeRaf = requestAnimationFrame(() => {
        gridResizeRaf = 0;
        refreshVirtualPaddingCache();
        if (els.thumbViewport.clientWidth > 0) {
          renderVirtualGrid(false);
        }
      });
    }).observe(els.thumbViewport);

    // Click-only thumbnail preview (hover no longer changes preview)
    els.thumbGrid.addEventListener("click", (e) => {
      const chk = e.target.closest(".thumb-check");
      if (chk) {
        e.stopPropagation();
        toggleBasketItem(getActiveChar(), getActiveSet(), Number(chk.dataset.check));
        return;
      }
      const cell = e.target.closest(".thumb-cell");
      if (!cell) return;
      updateStageSprite(Number(cell.dataset.idx), false, true);
    });

    els.downloadSingleBtn.addEventListener("click", downloadCurrentSprite);
    els.downloadSetZipBtn.addEventListener("click", downloadActiveSetZip);
    if (els.cancelSetZipBtn) els.cancelSetZipBtn.addEventListener("click", cancelActiveSetZip);
    els.basketDirectBtn.addEventListener("click", downloadBasketDirect);
    els.basketZipBtn.addEventListener("click", downloadBasketZip);
    els.basketClearBtn.addEventListener("click", () => {
      state.basket.clear();
      syncBasketUI();
    });

    let copyCreditTimer = 0;
    els.copyStudentCreditBtn.addEventListener("click", async () => {
      const ch = getActiveChar();
      const cr = state.creatorById.get(state.activeCreatorTab);
      await copyTextSafely(buildCreditSnippet(ch, cr));
      const span = els.copyStudentCreditBtn.querySelector("span");
      span.textContent = t("copied");
      els.copyStudentCreditBtn.classList.add("is-copied");
      if (copyCreditTimer) clearTimeout(copyCreditTimer);
      copyCreditTimer = setTimeout(() => {
        span.textContent = t("copyCreditShort");
        els.copyStudentCreditBtn.classList.remove("is-copied");
        copyCreditTimer = 0;
      }, 1400);
    });

    if (els.inspGachaToggleBtn) {
      els.inspGachaToggleBtn.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "touch" && gachaCompact) ensureMiniGacha();
      }, { passive: true });
      els.inspGachaToggleBtn.addEventListener("click", () => {
        if (!gachaCompact) return;
        setGachaSwapped(!gachaSwapped);
      });
    }

    if (els.closeSaveSheetBtn) {
      els.closeSaveSheetBtn.addEventListener("click", closeSaveSheetModal);
    }
    if (els.saveSheetModal) {
      els.saveSheetModal.addEventListener("click", (e) => {
        if (e.target === els.saveSheetModal) closeSaveSheetModal();
      });
    }
    if (els.saveCopyUrlBtn) {
      els.saveCopyUrlBtn.addEventListener("click", async () => {
        const copied = await copyTextSafely(window.location.href);
        const span = els.saveCopyUrlBtn.querySelector("span");
        if (copied) {
          span.textContent = t("copied");
          setTimeout(() => (span.textContent = t("saveCopyLinkBtn")), 1400);
        } else {
          window.prompt(t("copyManualPrompt"), window.location.href);
        }
      });
    }
    if (els.saveShareBtn) {
      els.saveShareBtn.addEventListener("click", async () => {
        if (activeZipContext) {
          clearSaveActionStatus();
          if (!navigator.share) {
            showSaveActionStatus(t("saveShareFailedTip"));
            return;
          }
          const shareSpan = els.saveShareBtn.querySelector("span");
          els.saveShareBtn.disabled = true;
          if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = true;
          try {
            if (!activeZipContext.cachedBlob) {
              activeZipContext.cachedBlob = await buildZipBlob(
                activeZipContext.items,
                (done, total) => {
                  if (shareSpan) shareSpan.textContent = `${t("packingZipBtn")} ${done}/${total}`;
                },
                null,
                activeZipContext.exportFormat || state.exportFormat
              );
            }
            if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
            const zipFile = new File([activeZipContext.cachedBlob], activeZipContext.zipFilename, {
              type: "application/zip",
            });
            await navigator.share({ files: [zipFile], title: activeZipContext.zipFilename });
            closeSaveSheetModal();
            celebrateDownload();
          } catch (err) {
            if (shareSpan) shareSpan.textContent = t("tryZipShareBtn");
            if (err && err.name === "AbortError") return;
            const reason = err && (err.message || err.name) ? ` (${err.name || "Error"}: ${err.message || "Blocked"})` : "";
            showSaveActionStatus(`${t("saveShareFailedTip")}${reason}`);
          } finally {
            els.saveShareBtn.disabled = false;
            if (els.saveTryDownloadBtn) els.saveTryDownloadBtn.disabled = false;
          }
          return;
        }

        const entries = activeSaveModalEntries;
        if (!entries.length) return;
        clearSaveActionStatus();
        if (!navigator.share) {
          showSaveActionStatus(t("saveShareFailedTip"));
          return;
        }
        els.saveShareBtn.disabled = true;
        try {
          const files = entries.map((item) => new File([item.blob], item.filename, { type: item.mime }));
          const title = entries.length === 1 ? entries[0].filename : `Kivotos_${entries.length}_Sprites`;
          await navigator.share({ files, title });
          closeSaveSheetModal();
          celebrateDownload();
        } catch (err) {
          if (err && err.name === "AbortError") return;
          const reason = err && (err.message || err.name) ? ` (${err.name || "Error"}: ${err.message || "Blocked"})` : "";
          showSaveActionStatus(`${t("saveShareFailedTip")}${reason}`);
        } finally {
          els.saveShareBtn.disabled = false;
        }
      });
    }
    if (els.saveTryDownloadBtn) {
      els.saveTryDownloadBtn.addEventListener("click", async () => {
        const trySpan = els.saveTryDownloadBtn.querySelector("span");
        if (activeZipContext) {
          clearSaveActionStatus();
          els.saveTryDownloadBtn.disabled = true;
          if (els.saveShareBtn) els.saveShareBtn.disabled = true;
          if (trySpan) trySpan.textContent = t("packingZipBtn");
          try {
            if (!activeZipContext.cachedBlob) {
              activeZipContext.cachedBlob = await buildZipBlob(
                activeZipContext.items,
                (done, total) => {
                  if (trySpan) trySpan.textContent = `${t("packingZipBtn")} ${done}/${total}`;
                },
                null,
                activeZipContext.exportFormat || state.exportFormat
              );
            }
            if (trySpan) trySpan.textContent = t("inappTryingBtn");
            triggerDownload(activeZipContext.cachedBlob, activeZipContext.zipFilename);
            startInAppFallbackWatch(els.saveTryDownloadBtn, t("inappBlockedBtn"), t("inappZipFailedTip"));
          } catch (err) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            if (els.saveShareBtn) els.saveShareBtn.disabled = false;
            showSaveActionStatus(`${t("inappZipFailedTip")} (${err && err.message ? err.message : "Error"})`);
          }
          return;
        }

        if (!activeSaveModalEntries.length) return;
        clearSaveActionStatus();
        const inApp = isInAppWebView();
        if (inApp) {
          els.saveTryDownloadBtn.disabled = true;
          if (trySpan) trySpan.textContent = t("inappTryingBtn");
          els.saveInappText.textContent = t("inappDownloadStartedTip");

          let triggered = false;
          try {
            for (let i = 0; i < activeSaveModalEntries.length; i++) {
              const item = activeSaveModalEntries[i];
              if (!item || !item.rel) continue;
              const webpName = item.filename.replace(/\.png$/i, ".webp");
              const dlHref = apiUrl(`/api/download?path=${encodeURIComponent(item.rel)}&name=${encodeURIComponent(webpName)}`);
              const a = document.createElement("a");
              a.href = dlHref;
              a.download = webpName;
              a.rel = "noopener noreferrer";
              document.body.appendChild(a);
              a.click();
              a.remove();
              triggered = true;
              if (i < activeSaveModalEntries.length - 1) {
                await new Promise((r) => setTimeout(r, 320));
              }
            }
          } catch (err) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            showSaveActionStatus(`${t("inappFallbackFailedTip")} (${err && err.message ? err.message : "Error"})`);
            return;
          }

          if (!triggered) {
            if (trySpan) trySpan.textContent = t("inappBlockedBtn");
            els.saveTryDownloadBtn.disabled = false;
            showSaveActionStatus(t("inappFallbackFailedTip"));
            return;
          }

          startInAppFallbackWatch(els.saveTryDownloadBtn, t("inappBlockedBtn"), t("inappFallbackFailedTip"));
        } else {
          for (let i = 0; i < activeSaveModalEntries.length; i++) {
            const item = activeSaveModalEntries[i];
            if (!item) continue;
            triggerDownload(item.blob, item.filename);
            if (i < activeSaveModalEntries.length - 1) {
              await new Promise((r) => setTimeout(r, 200));
            }
          }
        }
      });
    }
    if (els.spotlightCopyUrlBtn) {
      els.spotlightCopyUrlBtn.addEventListener("click", async () => {
        const copied = await copyTextSafely(window.location.href);
        const span = els.spotlightCopyUrlBtn.querySelector("span");
        if (copied) {
          span.textContent = t("copied");
          setTimeout(() => (span.textContent = t("copyLinkShort")), 1400);
        } else {
          window.prompt(t("copyManualPrompt"), window.location.href);
        }
      });
    }

    els.closeSheetBtn.addEventListener("click", () => closeMobileSheet());
    if (els.sheetBackBtn) {
      els.sheetBackBtn.addEventListener("click", () => closeMobileSheet());
    }
    els.inspectorBackdrop.addEventListener("click", () => closeMobileSheet());

    const closeTopmostOverlayModal = () => {
      if (els.downloadConfirmModal && !els.downloadConfirmModal.classList.contains("hidden")) {
        closeDownloadConfirmModal();
        return true;
      }
      if (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden")) {
        closeSaveSheetModal();
        return true;
      }
      if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) {
        closeCdnModal();
        return true;
      }
      if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) {
        closeChangelogModal();
        return true;
      }
      if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
        closeDownloadsPopover();
        return true;
      }
      if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) {
        closeNetStatusPopover();
        return true;
      }
      if (els.creditsModal && !els.creditsModal.classList.contains("hidden")) {
        els.creditsModal.classList.add("hidden");
        return true;
      }
      return false;
    };

    window.addEventListener("popstate", () => {
      if (pendingSheetHistoryBacks > 0) {
        pendingSheetHistoryBacks -= 1;
        return;
      }
      const sheetOpen = Boolean(els.inspectorPane && els.inspectorPane.classList.contains("sheet-open"));
      if (sheetOpen && closeTopmostOverlayModal()) {
        if (typeof history !== "undefined" && history.pushState) {
          try {
            mobileSheetHistoryToken += 1;
            history.pushState({ kivotosSheet: true, cid: state.selectedCid, token: mobileSheetHistoryToken }, "");
            mobileSheetHistoryPushed = true;
          } catch {
            mobileSheetHistoryPushed = false;
          }
        }
        return;
      }
      if (sheetOpen) {
        closeMobileSheet({ fromPopstate: true });
      } else {
        mobileSheetHistoryPushed = false;
      }
    });

    const mobileSheetMq = window.matchMedia("(max-width: 1024px)");
    const onSheetBreakpointChange = (e) => {
      if (!e.matches && els.inspectorPane && els.inspectorPane.classList.contains("sheet-open")) {
        closeMobileSheet();
      }
    };
    if (mobileSheetMq.addEventListener) mobileSheetMq.addEventListener("change", onSheetBreakpointChange);
    else if (mobileSheetMq.addListener) mobileSheetMq.addListener(onSheetBreakpointChange);

    let touchStartY = 0;
    els.sheetHandle.addEventListener(
      "touchstart",
      (e) => {
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    els.sheetHandle.addEventListener("touchend", (e) => {
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (dy > 60) closeMobileSheet();
    });

    const openModal = async () => {
      state.modalTab = state.lang.startsWith("zh")
        ? "zh"
        : state.lang === "id"
        ? "id"
        : state.lang === "jp"
        ? "jp"
        : state.lang === "kr"
        ? "kr"
        : "en";
      document.querySelectorAll(".modal-tab").forEach((b) => b.classList.toggle("active", b.dataset.mtab === state.modalTab));
      await renderModalContent();
      els.creditsModal.classList.remove("hidden");
    };
    const closeModal = () => els.creditsModal.classList.add("hidden");
    els.openCreditsBtn.addEventListener("click", openModal);
    els.footerCreditsBtn.addEventListener("click", openModal);
    els.closeModalBtn.addEventListener("click", closeModal);
    els.creditsModal.addEventListener("click", (e) => {
      if (e.target === els.creditsModal) closeModal();
    });
    if (els.confirmDownloadProceedBtn) {
      els.confirmDownloadProceedBtn.addEventListener("click", confirmDownloadAndProceed);
    }
    if (els.confirmDownloadCancelBtn) {
      els.confirmDownloadCancelBtn.addEventListener("click", closeDownloadConfirmModal);
    }
    if (els.closeDlConfirmBtn) {
      els.closeDlConfirmBtn.addEventListener("click", closeDownloadConfirmModal);
    }
    if (els.downloadConfirmModal) {
      els.downloadConfirmModal.addEventListener("click", (e) => {
        if (e.target === els.downloadConfirmModal) closeDownloadConfirmModal();
      });
    }
    if (els.confirmDownloadTermsBtn) {
      els.confirmDownloadTermsBtn.addEventListener("click", () => {
        closeDownloadConfirmModal();
        openModal();
      });
    }
    document.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalTab = btn.dataset.mtab;
        document.querySelectorAll(".modal-tab").forEach((b) => b.classList.toggle("active", b === btn));
        renderModalContent();
      });
    });

    if (els.openChangelogBtn) {
      els.openChangelogBtn.addEventListener("click", openChangelogModal);
    }
    if (els.closeChangelogModalBtn) {
      els.closeChangelogModalBtn.addEventListener("click", closeChangelogModal);
    }
    if (els.changelogModal) {
      els.changelogModal.addEventListener("click", (e) => {
        if (e.target === els.changelogModal) closeChangelogModal();
      });
    }
    if (els.heroDownloadsPill) {
      els.heroDownloadsPill.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleDownloadsPopover();
      });
    }
    if (els.netStatusBtn) {
      els.netStatusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleNetStatusPopover();
      });
    }
    if (els.closeNetStatusBtn) {
      els.closeNetStatusBtn.addEventListener("click", closeNetStatusPopover);
    }
    if (els.telemetryRecheckBtn) {
      els.telemetryRecheckBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        probeTelemetryStatus(true);
      });
    }
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("online", renderTelemetryLights);
      window.addEventListener("offline", renderTelemetryLights);
    }
    document.addEventListener("click", (e) => {
      if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) {
        if (
          !els.downloadsPopover.contains(e.target) &&
          (!els.heroDownloadsPill || !els.heroDownloadsPill.contains(e.target))
        ) {
          closeDownloadsPopover();
        }
      }
      if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) {
        if (
          !els.netStatusPopover.contains(e.target) &&
          (!els.netStatusBtn || !els.netStatusBtn.contains(e.target))
        ) {
          closeNetStatusPopover();
        }
      }
    });
    let popoverPosRaf = 0;
    const schedulePopoverReposition = () => {
      const dlOpen = els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden");
      const netOpen = els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden");
      if ((!dlOpen && !netOpen) || popoverPosRaf) return;
      popoverPosRaf = requestAnimationFrame(() => {
        popoverPosRaf = 0;
        positionDownloadsPopover();
        positionNetStatusPopover();
      });
    };
    window.addEventListener("resize", schedulePopoverReposition, { passive: true });
    window.addEventListener("scroll", schedulePopoverReposition, { passive: true });
    if (els.spriteLikeBtn) {
      els.spriteLikeBtn.addEventListener("click", handleSpriteLikeClick);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.downloadConfirmModal && !els.downloadConfirmModal.classList.contains("hidden")) closeDownloadConfirmModal();
        else if (els.saveSheetModal && !els.saveSheetModal.classList.contains("hidden")) closeSaveSheetModal();
        else if (els.cdnModal && !els.cdnModal.classList.contains("hidden")) closeCdnModal();
        else if (els.changelogModal && !els.changelogModal.classList.contains("hidden")) closeChangelogModal();
        else if (els.downloadsPopover && !els.downloadsPopover.classList.contains("hidden")) closeDownloadsPopover();
        else if (els.netStatusPopover && !els.netStatusPopover.classList.contains("hidden")) closeNetStatusPopover();
        else if (!els.creditsModal.classList.contains("hidden")) closeModal();
        else closeMobileSheet();
        return;
      }
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "SELECT" ||
        e.target.tagName === "TEXTAREA" ||
        e.target.isContentEditable
      ) {
        return;
      }
      // Never hijack system/browser modifier shortcuts like Ctrl+C / Cmd+C (text copy) or Ctrl+D.
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      if (isAnyOverlayModalOpen()) {
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepSprite(-1, true);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepSprite(1, true);
      } else if (e.key.toLowerCase() === "d") {
        downloadCurrentSprite();
      }
    });

    attachTiltDelegate(els.creatorStrip, ".creator-card");
    attachTiltDelegate(els.rosterGrid, ".char-card");
  }

  async function init() {
    Object.assign(els, {
      heroDesc: $("hero-desc"),
      heroDownloadsPill: $("hero-downloads-pill"),
      heroDownloadCount: $("hero-download-count"),
      heroFeedbackLink: $("hero-feedback-link"),
      downloadsPopover: $("downloads-popover"),
      downloadsExactNum: $("downloads-exact-num"),
        netStatusBtn: $("net-status-btn"),
      netStatusPopover: $("net-status-popover"),
      closeNetStatusBtn: $("close-net-status-btn"),
      telemetryPingBadge: $("telemetry-ping-badge"),
      telemetryRecheckBtn: $("telemetry-recheck-btn"),
      telemBadgeFnc: $("telem-badge-fnc"),
      telemBadgeDb: $("telem-badge-db"),
      telemBadgeCdn: $("telem-badge-cdn"),
      telemBadgeNet: $("telem-badge-net"),
      openChangelogBtn: $("open-changelog-btn"),
      changelogModal: $("changelog-modal"),
      closeChangelogModalBtn: $("close-changelog-modal-btn"),
      changelogList: $("changelog-list"),
      geoBadge: $("geo-badge"),
      langCluster: $("lang-cluster"),
      langSelect: $("lang-select"),
      cdnTriggerBtn: $("cdn-trigger-btn"),
      cdnTriggerLed: $("cdn-trigger-led"),
      cdnTriggerLabel: $("cdn-trigger-label"),
      cdnModal: $("cdn-modal"),
      cdnRouteCard: $("cdn-route-card"),
      closeCdnModalBtn: $("close-cdn-modal-btn"),
      cdnTierList: $("cdn-tier-list"),
      cdnDetailPanel: $("cdn-detail-panel"),
      openCreditsBtn: $("open-credits-btn"),
      footerCreditsBtn: $("footer-credits-btn"),
      upstreamAvatar: $("upstream-avatar"),
      creatorStrip: $("creator-strip"),
      spotlightCopyUrlBtn: $("spotlight-copy-url-btn"),
      searchInput: $("search-input"),
      searchClearBtn: $("search-clear-btn"),
      activeCreatorChip: $("active-creator-chip"),
      activeCreatorAvatar: $("active-creator-avatar"),
      activeCreatorName: $("active-creator-name"),
      sortSeg: $("sort-seg"),
      rosterCountBadge: $("roster-count-badge"),
      rosterCountA: $("roster-count-a"),
      rosterCountB: $("roster-count-b"),
      schoolPills: $("school-pills"),
      rosterGrid: $("roster-grid"),
      rosterEmpty: $("roster-empty"),
      resetAllFilters: $("reset-all-filters"),
      inspectorBackdrop: $("inspector-backdrop"),
      inspectorPane: $("inspector-pane"),
      inspectorHead: $("inspector-head"),
      inspGachaBox: $("insp-gacha-box"),
      inspGachaToggleBtn: $("insp-gacha-toggle-btn"),
      sheetHandle: $("sheet-handle"),
      sheetBackBtn: $("sheet-back-btn"),
      closeSheetBtn: $("close-sheet-btn"),
      inspAvatar: $("insp-avatar"),
      inspName: $("insp-name"),
      inspSchoolIcon: $("insp-school-icon"),
      inspSchoolClub: $("insp-school-club"),
      inspTotalCount: $("insp-total-count"),
      copyStudentCreditBtn: $("copy-student-credit-btn"),
      inspCreatorTabs: $("insp-creator-tabs"),
      setGroupLabel: $("set-group-label"),
      inspSetPills: $("insp-set-pills"),
      downloadSetZipBtn: $("download-set-zip-btn"),
      downloadSetZipLabel: $("download-set-zip-label"),
      cancelSetZipBtn: $("cancel-set-zip-btn"),
      deckFmtSeg: $("deck-fmt-seg"),
      stageViewport: $("stage-viewport"),
      stageImg: $("stage-img"),
      stageSpinner: $("stage-spinner"),
      activeSpriteIdx: $("active-sprite-idx"),
      activeSpriteLabel: $("active-sprite-label"),
      spriteLikeBtn: $("sprite-like-btn"),
      spriteLikeCount: $("sprite-like-count"),
      downloadSingleBtn: $("download-single-btn"),
      downloadSingleLabel: $("download-single-label"),
      selectVisibleBtn: $("select-visible-btn"),
      thumbViewport: $("thumb-viewport"),
      thumbSpacer: $("thumb-spacer"),
      thumbGrid: $("thumb-grid"),
      basketDock: $("basket-dock"),
      basketCount: $("basket-count"),
      basketClearBtn: $("basket-clear-btn"),
      basketDirectBtn: $("basket-direct-btn"),
      basketDirectLabel: $("basket-direct-label"),
      basketZipBtn: $("basket-zip-btn"),
      basketZipLabel: $("basket-zip-label"),
      mobileInappTip: $("mobile-inapp-tip"),
      saveSheetModal: $("save-sheet-modal"),
      closeSaveSheetBtn: $("close-save-sheet-btn"),
      saveSheetEyebrow: $("save-sheet-eyebrow"),
      saveSheetTitle: $("save-sheet-title"),
      saveInappBanner: $("save-inapp-banner"),
      saveInappText: $("save-inapp-text"),
      saveCopyUrlBtn: $("save-copy-url-btn"),
      saveSheetStage: $("save-sheet-stage"),
      saveSheetGallery: $("save-sheet-gallery"),
      saveSheetImg: $("save-sheet-img"),
      saveLongpressTip: $("save-longpress-tip"),
      saveActionStatus: $("save-action-status"),
      saveShareBtn: $("save-share-btn"),
      saveTryDownloadBtn: $("save-try-download-btn"),
      downloadConfirmModal: $("download-confirm-modal"),
      closeDlConfirmBtn: $("close-dl-confirm-btn"),
      confirmDownloadTermsBtn: $("confirm-download-terms-btn"),
      confirmDownloadCancelBtn: $("confirm-download-cancel-btn"),
      confirmDownloadProceedBtn: $("confirm-download-proceed-btn"),
      creditsModal: $("credits-modal"),
      closeModalBtn: $("close-modal-btn"),
      modalBody: $("modal-body"),
    });

    initPageScrollGuard();
    detectVisitorLanguage();
    fitHeroHeading();
    fitHeroMetaChips();

    const catalogData = await fetch("data/catalog.json").then((r) => r.json());

    state.catalog = catalogData;
    for (const cr of state.catalog.creators) state.creatorById.set(cr.id, cr);
    for (const sc of state.catalog.schools) state.schoolById.set(sc.id, sc);
    for (const ch of state.catalog.characters) {
      ch._creatorSet = new Set(ch.creatorIds);
      const counts = Object.create(null);
      for (const s of ch.sets) {
        counts[s.cfid] = (counts[s.cfid] || 0) + s.count;
      }
      ch._creatorCounts = counts;
      ch._searchText = [
        ch.names.en,
        ch.names.jp,
        ch.names.kr,
        ch.names.zh_cn,
        ch.names.zh_tw,
        ch.names.pinyin,
        ch.clubNames.en,
        ch.clubNames.jp,
        ch.clubNames.zh_cn,
        ch.schoolId,
      ]
        .filter(Boolean)
        .join("\0")
        .toLowerCase();
      state.charByCid.set(ch.cid, ch);
    }

    if (state.catalog.meta.upstream && state.catalog.meta.upstream.avatar) {
      els.upstreamAvatar.src = state.catalog.meta.upstream.avatar;
    }

    bindEvents();
    syncMobileInAppTip();
    initHScrollAffordances();
    applyI18n();
    if (typeof ResizeObserver === "function") {
      heroFitRo = new ResizeObserver(scheduleFitHeroNcCapsule);
      const heroBanner = document.querySelector(".hero-banner");
      const heroMain = document.querySelector(".hero-main");
      const heroBar = document.querySelector(".hero-status-bar");
      if (heroBanner) heroFitRo.observe(heroBanner);
      if (heroMain) heroFitRo.observe(heroMain);
      if (heroBar) heroFitRo.observe(heroBar);
      if (els.inspectorHead) {
        gachaHeadRo = new ResizeObserver(scheduleSyncGachaVisibility);
        gachaHeadRo.observe(els.inspectorHead);
      }
    }
    window.addEventListener("resize", scheduleFitHeroNcCapsule, { passive: true });
    window.addEventListener("resize", scheduleSyncGachaVisibility, { passive: true });
    window.addEventListener("orientationchange", scheduleSyncGachaVisibility, { passive: true });
    window.addEventListener("orientationchange", scheduleFitHeroNcCapsule, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", scheduleFitHeroNcCapsule, { passive: true });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fitHeroHeading();
        fitHeroNcCapsule();
        fitHeroMetaChips(true);
      }).catch(() => {});
    }
    renderCreators();
    renderSchools();
    renderRoster();
    if (state.catalog.characters.length) {
      const defaultCid = state.charByCid.has(76) ? 76 : state.catalog.characters[0].cid;
      selectCharacter(defaultCid, false, { creatorTab: "CFID_6", setIdx: 0, spriteIdx: 177 });
    }
    refreshAllScrollAffordances();
    triggerLangAttention();
    requestAnimationFrame(() => {
      initParticles();
      initCreatorMarquee();
      refreshDownloadsAndTelemetry(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
