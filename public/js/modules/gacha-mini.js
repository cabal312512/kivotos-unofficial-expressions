/* Lazy-loaded miniature Blue Archive 10-Pull Recruitment Simulator
 * Clean elevated porcelain card (matching site cards) with faithful 5-stage BA flow:
 *   0. Cover (idle)       : Airy centered Schale envelope + minimal localized title (no Pyroxene)
 *   1. Sign (sign)        : Blue/Pink diamond + paper + own-color pulsing striped pad + top-right skip
 *   2. Dossiers (dossiers): Uninteractive 2x5 tilted portrait white dossiers, auto-transitions smoothly
 *   3. Results (result)   : 2x5 slanted portrait cards + dark slate star bar + single centered blue button
 *   4. Reward (reward)    : Soft cool translucent overlay over Stage 3 + Eleph strip + 2 centered buttons
 * Official standard rates:
 *   Slots 1-9 : 3★ (Purple) 3.0% | 2★ (Gold) 18.5% | 1★ (Blue) 78.5%
 *   Slot  10  : 3★ (Purple) 3.0% | 2★ (Gold) 97.0% | 1★ (Blue)  0.0%
 */

const COVER_COPY = {
  zh_cn: "10连招募",
  zh_tw: "10連招募",
  en: "10× RECRUIT",
  jp: "10回募集",
  kr: "10회 모집",
  id: "REKRUT 10×",
};

const PURPLE_CONFETTI = ["#e879f9", "#c084fc", "#f472b6", "#38bdf8", "#fde047", "#ffffff"];

/* 12 handcrafted petite single-stroke signatures for viewBox="0 0 92 34" (centered, silky continuous paths) */
export const AUTO_SIGNATURES = [
  // 1. Elegant cursive "Sensei" flourish
  "M14 25 C12 14, 24 6, 30 11 C34 14, 20 23, 28 24 C34 25, 39 14, 43 17 C46 19, 43 24, 49 23 C55 22, 59 13, 63 16 C66 18, 63 23, 70 21 C75 19, 79 14, 82 12",
  // 2. Schale Halo gliding into ribbon flick
  "M20 15.5 C20 9.5, 42 7.5, 48 13.5 C53 18.5, 32 23.5, 22 18.5 C15 14.5, 29 11.5, 44 17.5 C55 21.5, 61 27.5, 74 14.5",
  // 3. Cute handwritten 5-point star + tail
  "M25 25 Q29 16 34 7 Q37 16 41 25 Q31 18 21 13 Q33 12 45 13 Q37 18 32 24 C44 26, 61 23, 77 13",
  // 4. Continuous petite heart + airy exit swoosh
  "M16 21 C25 21, 33 18, 39 13 C43 7, 52 9, 50 16 C48 21, 42 25, 39 27 C36 25, 30 21, 29 16 C28 9, 36 7, 40 14 C46 21, 61 24, 77 14",
  // 5. Playful cat-ear silhouette doodle
  "M17 23 C22 19, 25 14, 28 9 C31 13, 34 15, 38 15 C42 15, 44 13, 47 9 C50 14, 52 21, 46 25 C39 28, 28 26, 34 22 C43 17, 59 24, 77 15",
  // 6. Flowing twin-loop infinity ribbon
  "M15 21 C21 8, 35 8, 43 17 C51 26, 65 26, 67 17 C69 8, 55 8, 47 17 C41 24, 30 26, 26 21 C23 17, 32 14, 48 18 C61 21, 71 19, 78 13",
  // 7. Executive Schale approval check-slash + underline
  "M17 15 C22 18, 27 23, 31 26 C38 17, 50 9, 64 7 C57 14, 48 21, 46 24 C54 22, 65 18, 77 16",
  // 8. Calligraphic "S" monogram + confident underline
  "M51 9 C43 6, 30 7, 28 12 C26 17, 47 16, 46 22 C45 27, 29 28, 22 23 C18 20, 26 17, 40 20 C54 23, 65 21, 73 15",
  // 9. Rhythmic musical swirl autograph
  "M20 25 C28 24, 32 18, 30 13 C28 8, 22 10, 23 15 C24 20, 34 22, 41 14 C47 7, 53 8, 51 15 C49 22, 44 26, 52 24 C61 22, 69 16, 77 12",
  // 10. Airy paper-plane loop-de-loop trail
  "M14 23 C24 22, 36 17, 41 11 C45 7, 38 6, 35 11 C32 16, 40 23, 52 20 C62 17, 70 12, 79 9",
  // 11. Twin-crest cursive crown monogram
  "M15 24 C19 15, 25 8, 29 10 C32 12, 31 22, 36 22 C41 22, 44 9, 49 10 C53 11, 51 22, 57 22 C63 22, 70 17, 78 13",
  // 12. Delicate 3-petal clover loop + stem ribbon
  "M18 22 C26 21, 34 18, 38 15 C34 9, 42 6, 44 12 C46 16, 40 16, 44 14 C51 10, 56 16, 49 19 C44 21, 41 17, 44 20 C48 25, 42 28, 38 24 C35 20, 44 19, 55 21 C65 23, 72 20, 79 14",
];

/* GACHA_PURE_START */
export function pickRandomSignature(lastIdx = -1, rng = Math.random) {
  const n = AUTO_SIGNATURES.length;
  if (n <= 1) return { idx: 0, d: AUTO_SIGNATURES[0] || "" };
  let idx = Math.floor(rng() * n);
  if (idx < 0 || idx >= n) idx = 0;
  if (idx === lastIdx) {
    idx = (idx + 1 + Math.floor(rng() * (n - 1))) % n;
  }
  return { idx, d: AUTO_SIGNATURES[idx] };
}

export function rollBlueArchiveTenPull(rng = Math.random) {
  const results = new Array(10);
  for (let i = 0; i < 9; i++) {
    const r = rng();
    if (r < 0.03) results[i] = 3;
    else if (r < 0.215) results[i] = 2; // 0.03 + 0.185 = 0.215
    else results[i] = 1;
  }
  // 10th slot guarantee: 3.0% 3★, 97.0% 2★, 0% 1★
  results[9] = rng() < 0.03 ? 3 : 2;
  return results;
}
/* GACHA_PURE_END */

function renderDossierCardHtml(rarity, idx) {
  const cls = rarity === 3 ? "is-r3" : rarity === 2 ? "is-r2" : "is-r1";
  const haloStroke = rarity === 3 ? "#9333ea" : rarity === 2 ? "#c27803" : "#1a80cb";
  const clipStroke = rarity === 3 ? "#9333ea" : rarity === 2 ? "#d97706" : "#0ea5e9";
  return `
    <span class="gacha-dossier ${cls}" style="--gi:${idx}" aria-hidden="true">
      <svg class="gacha-dossier-clip" viewBox="0 0 8 12" fill="none">
        <path d="M2.2 3.2 V8.6 A1.8 1.8 0 0 0 5.8 8.6 V2.6 A1.2 1.2 0 0 0 3.4 2.6 V7.6" stroke="${clipStroke}" stroke-width="1.15" stroke-linecap="round"/>
      </svg>
      <span class="gacha-dossier-win">
        <svg class="gacha-dossier-halo" viewBox="0 0 24 26" fill="none">
          <ellipse cx="12" cy="6.2" rx="6.6" ry="1.9" transform="rotate(-11 12 6.2)" stroke="${haloStroke}" stroke-width="1.2"/>
          <circle cx="12" cy="14.5" r="5.2" stroke="${haloStroke}" stroke-width="1.15"/>
          <line x1="12" y1="7.5" x2="12" y2="23" stroke="${haloStroke}" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="4" y1="14.5" x2="20" y2="14.5" stroke="${haloStroke}" stroke-width="1.1" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="gacha-dossier-foot"></span>
    </span>`;
}

function renderResultCardHtml(rarity, idx) {
  const cls = rarity === 3 ? "is-r3" : rarity === 2 ? "is-r2" : "is-r1";
  const starSvg =
    rarity === 3
      ? `<svg class="gacha-res-stars" viewBox="0 0 22 8" fill="none" aria-hidden="true">
          <path d="M4 1.1 L4.8 3.1 L6.9 3.3 L5.3 4.7 L5.8 6.8 L4 5.7 L2.2 6.8 L2.7 4.7 L1.1 3.3 L3.2 3.1 Z" fill="#fde047"/>
          <path d="M11 1.1 L11.8 3.1 L13.9 3.3 L12.3 4.7 L12.8 6.8 L11 5.7 L9.2 6.8 L9.7 4.7 L8.1 3.3 L10.2 3.1 Z" fill="#fde047"/>
          <path d="M18 1.1 L18.8 3.1 L20.9 3.3 L19.3 4.7 L19.8 6.8 L18 5.7 L16.2 6.8 L16.7 4.7 L15.1 3.3 L17.2 3.1 Z" fill="#fde047"/>
        </svg>`
      : rarity === 2
        ? `<svg class="gacha-res-stars" viewBox="0 0 16 8" fill="none" aria-hidden="true">
            <path d="M4.5 1.1 L5.3 3.1 L7.4 3.3 L5.8 4.7 L6.3 6.8 L4.5 5.7 L2.7 6.8 L3.2 4.7 L1.6 3.3 L3.7 3.1 Z" fill="#fde047"/>
            <path d="M11.5 1.1 L12.3 3.1 L14.4 3.3 L12.8 4.7 L13.3 6.8 L11.5 5.7 L9.7 6.8 L10.2 4.7 L8.6 3.3 L10.7 3.1 Z" fill="#fde047"/>
          </svg>`
        : `<svg class="gacha-res-stars" viewBox="0 0 9 8" fill="none" aria-hidden="true">
            <path d="M4.5 1.1 L5.3 3.1 L7.4 3.3 L5.8 4.7 L6.3 6.8 L4.5 5.7 L2.7 6.8 L3.2 4.7 L1.6 3.3 L3.7 3.1 Z" fill="#fde047"/>
          </svg>`;

  const bustColor = rarity === 3 ? "#a855f7" : rarity === 2 ? "#d97706" : "#3b82f6";
  const haloColor = rarity === 3 ? "#f472b6" : rarity === 2 ? "#f59e0b" : "#38bdf8";

  return `
    <span class="gacha-res-card ${cls}" style="--gi:${idx}" aria-label="${rarity} star">
      <span class="gacha-res-art" aria-hidden="true">
        <svg class="gacha-res-bust" viewBox="0 0 20 22" fill="none">
          <ellipse cx="10" cy="4.2" rx="5.2" ry="1.4" stroke="${haloColor}" stroke-width="1" opacity="0.82"/>
          <circle cx="10" cy="10.2" r="3.5" fill="${bustColor}" opacity="0.22"/>
          <path d="M4.4 21 C4.8 16.5 7.1 14.8 10 14.8 C12.9 14.8 15.2 16.5 15.6 21 Z" fill="${bustColor}" opacity="0.26"/>
        </svg>
      </span>
      <span class="gacha-res-bar">${starSvg}</span>
    </span>`;
}

function renderRewardStripHtml(pull) {
  const sorted = [...pull].sort((a, b) => b - a).slice(0, 5);
  const cards = sorted.map((rarity, idx) => {
    const coreColor = rarity === 3 ? "#c084fc" : rarity === 2 ? "#f59e0b" : "#60a5fa";
    const rimColor = rarity === 3 ? "#e879f9" : "#d8b4fe";
    return `
      <span class="gacha-rew-card" style="--ri:${idx}" aria-hidden="true">
        <span class="gacha-rew-top"></span>
        <svg class="gacha-rew-hex" viewBox="0 0 18 18" fill="none">
          <polygon points="9,1.3 15.7,5.2 15.7,12.8 9,16.7 2.3,12.8 2.3,5.2" fill="#f6eeff" stroke="${rimColor}" stroke-width="1.2"/>
          <circle cx="9" cy="8.3" r="2.3" fill="${coreColor}" opacity="0.45"/>
          <path d="M5.8 13.5 C6.3 11.4 7.5 10.7 9 10.7 C10.5 10.7 11.7 11.4 12.2 13.5 Z" fill="${coreColor}" opacity="0.48"/>
        </svg>
        <span class="gacha-rew-bar"></span>
      </span>`;
  });
  // Rightmost 6th slot: clean miniature sky-blue recruitment ticket
  cards.push(`
    <span class="gacha-rew-card is-ticket" style="--ri:5" aria-hidden="true">
      <span class="gacha-rew-top"></span>
      <svg class="gacha-rew-ticket" viewBox="0 0 20 16" fill="none">
        <rect x="2.5" y="3.2" width="15" height="9.6" rx="1.6" transform="rotate(-9 10 8)" fill="#8ce0ff" stroke="#0ea5e9" stroke-width="1"/>
        <path d="M4.8 5.8 L10.2 9.2 L15.4 4.5" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="gacha-rew-bar"></span>
    </span>`);
  return cards.join("");
}

export function createMiniGacha(containerEl, opts = {}) {
  if (!containerEl) return null;

  let lang = opts.lang || "en";
  const getCelebrationMod = typeof opts.getCelebrationMod === "function" ? opts.getCelebrationMod : null;
  const getActiveSpriteUrl = typeof opts.getActiveSpriteUrl === "function" ? opts.getActiveSpriteUrl : null;

  let phase = "idle"; // idle | sign | dossiers | result | reward
  let timers = [];
  let pendingPull = null;
  let hoverPopEl = null;
  let hoverPopImg = null;
  let activeHoverCard = null;

  // Signature pointer state
  let isDrawing = false;
  let activePointerId = null;
  let strokePts = [];
  let strokeDist = 0;
  let signCommitted = false;
  let lastAutoSigIdx = -1;

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
  }

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      const idx = timers.indexOf(id);
      if (idx >= 0) timers.splice(idx, 1);
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  containerEl.setAttribute("aria-label", "Blue Archive Mini 10-Pull Recruitment");

  containerEl.innerHTML = `
    <canvas class="gacha-mini-confetti" aria-hidden="true"></canvas>
    <div class="gacha-flash-veil" aria-hidden="true"></div>

    <!-- Stage 0: Airy Porcelain Envelope Cover (Single Card, Light & Clean, No Pyroxene) -->
    <button type="button" class="gacha-stage gacha-stage-idle" data-stage="idle" aria-label="Start 10-Pull Recruitment">
      <svg class="gacha-cover-ornament" viewBox="0 0 140 58" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <polygon points="0,0 38,0 16,58 0,58" fill="#dcf2ff" opacity="0.34"/>
        <polygon points="104,0 140,0 140,58 120,58" fill="#e0f2fe" opacity="0.3"/>
        <circle cx="70" cy="25" r="21" stroke="#7dd3fc" stroke-opacity="0.24" stroke-width="0.75"/>
        <line x1="16" y1="26" x2="43" y2="26" stroke="#7dd3fc" stroke-opacity="0.45" stroke-width="0.85"/>
        <line x1="97" y1="26" x2="124" y2="26" stroke="#7dd3fc" stroke-opacity="0.45" stroke-width="0.85"/>
        <rect x="11.5" y="24.5" width="2.5" height="2.5" transform="rotate(45 12.75 25.75)" fill="#7dd3fc" opacity="0.62"/>
        <rect x="126" y="24.5" width="2.5" height="2.5" transform="rotate(45 127.25 25.75)" fill="#7dd3fc" opacity="0.62"/>
      </svg>
      <div class="gacha-cover-center">
        <div class="gacha-cover-env-wrap" aria-hidden="true">
          <svg class="gacha-cover-env" viewBox="0 0 40 26" fill="none">
            <defs>
              <linearGradient id="gachaCovBody" x1="3" y1="3" x2="37" y2="23" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="68%" stop-color="#f2f9ff"/>
                <stop offset="100%" stop-color="#dff2ff"/>
              </linearGradient>
              <linearGradient id="gachaCovFlap" x1="20" y1="3" x2="20" y2="15" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#e4f4ff"/>
              </linearGradient>
              <linearGradient id="gachaCovSeal" x1="17" y1="10" x2="23" y2="17" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="60%" stop-color="#0ea5e9"/>
                <stop offset="100%" stop-color="#818cf8"/>
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="34" height="20" rx="1.6" fill="url(#gachaCovBody)" stroke="#57baf5" stroke-width="1.15"/>
            <path d="M4 22.2 L14.5 13.6 M36 22.2 L25.5 13.6" stroke="#bae6fd" stroke-width="0.9"/>
            <path d="M3.8 3.8 L20 14.4 L36.2 3.8 Z" fill="url(#gachaCovFlap)"/>
            <path d="M3.8 3.8 L20 14.4 L36.2 3.8" stroke="#47b3f4" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M20 10.7 L22.9 13.6 L20 16.5 L17.1 13.6 Z" fill="url(#gachaCovSeal)"/>
            <circle cx="20" cy="13.6" r="0.9" fill="#ffffff" opacity="0.92"/>
          </svg>
          <svg class="gacha-cover-spark" viewBox="0 0 10 10" fill="none">
            <path d="M5 0.8 L5.9 4.1 L9.2 5 L5.9 5.9 L5 9.2 L4.1 5.9 L0.8 5 L4.1 4.1 Z" fill="#38bdf8"/>
          </svg>
        </div>
        <span class="gacha-cover-label"></span>
      </div>
    </button>

    <!-- Stage 1: Faithful Sign Screen (Own-Color Pulsing Striped Pad + Top-Right Skip) -->
    <div class="gacha-stage gacha-stage-sign" data-stage="sign">
      <div class="gacha-sign-diamond" aria-hidden="true"></div>
      <svg class="gacha-sign-streaks" viewBox="0 0 140 58" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <line x1="6" y1="6" x2="28" y2="34" stroke="#ffffff" stroke-opacity="0.58" stroke-width="0.9"/>
        <line x1="13" y1="4" x2="26" y2="20" stroke="#ffffff" stroke-opacity="0.34" stroke-width="0.65"/>
        <line x1="108" y1="44" x2="136" y2="18" stroke="#ffffff" stroke-opacity="0.56" stroke-width="0.9"/>
        <line x1="117" y1="46" x2="138" y2="27" stroke="#ffffff" stroke-opacity="0.32" stroke-width="0.65"/>
        <rect x="119" y="13" width="3.1" height="3.1" transform="rotate(45 120.55 14.55)" fill="#ffffff" opacity="0.76"/>
        <rect x="125.5" y="17.5" width="2.1" height="2.1" transform="rotate(45 126.55 18.55)" fill="#fce7f3" opacity="0.7"/>
        <rect x="16" y="42" width="2.7" height="2.7" transform="rotate(45 17.35 43.35)" fill="#ffffff" opacity="0.66"/>
        <rect x="128" y="41" width="2.2" height="2.2" transform="rotate(45 129.1 42.1)" fill="#e0f2fe" opacity="0.68"/>
      </svg>
      <div class="gacha-sign-paper" role="button" tabindex="0" aria-label="Sign recruitment application">
        <span class="gacha-paper-stamp" aria-hidden="true"></span>
        <svg class="gacha-paper-halo" viewBox="0 0 36 38" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="8.5" rx="9.5" ry="2.5" stroke="#8fd3ef" stroke-width="1.25" opacity="0.54"/>
          <circle cx="18" cy="21" r="8" stroke="#8fd3ef" stroke-width="1.2" opacity="0.54"/>
          <circle cx="18" cy="21" r="6" stroke="#b9e6f9" stroke-width="0.85" opacity="0.54"/>
          <line x1="18" y1="10.2" x2="18" y2="33" stroke="#8fd3ef" stroke-width="1.1" opacity="0.54"/>
          <line x1="4.5" y1="21" x2="31.5" y2="21" stroke="#8fd3ef" stroke-width="1.1" opacity="0.54"/>
        </svg>
        <div class="gacha-sign-pad">
          <svg class="gacha-sign-svg" viewBox="0 0 92 34" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path class="gacha-sign-glow" d="" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.42"/>
            <path class="gacha-sign-ink" d="" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <svg class="gacha-sign-star" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 0.8 L7.1 4.9 L11.2 6 L7.1 7.1 L6 11.2 L4.9 7.1 L0.8 6 L4.9 4.9 Z" fill="#fef08a"/>
          </svg>
        </div>
      </div>
      <button type="button" class="gacha-skip-btn" data-action="skip" aria-label="Skip">
        <svg viewBox="0 0 14 10" fill="none" aria-hidden="true">
          <path d="M2.5 2 L6 5 L2.5 8 M7.5 2 L11 5 L7.5 8" stroke="#1e3a5f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>

    <!-- Stage 2: Uninteractive 10 Tilted Portrait White Dossiers (Auto-advances cleanly) -->
    <div class="gacha-stage gacha-stage-dossiers" data-stage="dossiers" aria-hidden="true">
      <svg class="gacha-dos-lines" viewBox="0 0 140 58" preserveAspectRatio="none" fill="none">
        <polygon points="0,0 32,0 0,32" fill="#e0f2fe" opacity="0.46"/>
        <polygon points="108,58 140,26 140,58" fill="#e0f2fe" opacity="0.46"/>
        <line x1="-2" y1="25" x2="25" y2="-2" stroke="#38bdf8" stroke-width="1.35" opacity="0.68"/>
        <line x1="5" y1="12" x2="19" y2="-2" stroke="#f472b6" stroke-width="1.05" opacity="0.58"/>
        <line x1="110" y1="60" x2="142" y2="28" stroke="#38bdf8" stroke-width="1.35" opacity="0.68"/>
        <line x1="118" y1="60" x2="142" y2="36" stroke="#7dd3fc" stroke-width="1" opacity="0.6"/>
        <line x1="124" y1="60" x2="142" y2="42" stroke="#f472b6" stroke-width="0.8" opacity="0.42"/>
        <circle cx="123" cy="43" r="1.2" fill="#fde047" opacity="0.9"/>
        <circle cx="16" cy="15" r="0.95" fill="#38bdf8" opacity="0.65"/>
      </svg>
      <div class="gacha-dos-grid"></div>
    </div>

    <!-- Stage 3: 2x5 Slanted Portrait Results + ONLY ONE Blue Button -->
    <div class="gacha-stage gacha-stage-result" data-stage="result">
      <svg class="gacha-res-bg" viewBox="0 0 140 58" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <polygon points="0,0 46,0 16,58 0,58" fill="#bae6fd" opacity="0.34"/>
        <polygon points="18,0 64,0 38,58 4,58" fill="#ffffff" opacity="0.32"/>
        <polygon points="74,0 124,0 92,58 50,58" fill="#ffffff" opacity="0.28"/>
        <polygon points="98,0 140,0 140,58 112,58" fill="#bae6fd" opacity="0.34"/>
        <polygon points="0,30 34,58 0,58" fill="#e0f2fe" opacity="0.45"/>
        <polygon points="140,0 140,28 106,0" fill="#e0f2fe" opacity="0.45"/>
        <rect x="10" y="13" width="2.2" height="2.2" transform="rotate(45 11.1 14.1)" fill="#ffffff" opacity="0.72"/>
        <rect x="128" y="42" width="2.2" height="2.2" transform="rotate(45 129.1 43.1)" fill="#ffffff" opacity="0.72"/>
      </svg>
      <div class="gacha-res-grid" aria-live="polite"></div>
      <div class="gacha-res-single-act">
        <button type="button" class="gacha-act-btn is-ok is-sole" data-action="to-reward" aria-label="Continue">
          <svg viewBox="0 0 12 10" fill="none" aria-hidden="true">
            <path d="M2 5.2 L4.8 8 L10 2.4" stroke="#103560" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

      <!-- Stage 4: Light Cool Translucent Reward Overlay + Golden Dots + 6 Portrait Cards + 2 Centered Buttons -->
      <div class="gacha-reward-overlay" aria-hidden="true">
        <div class="gacha-rew-dots" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i class="is-bang"></i>
        </div>
        <div class="gacha-rew-band">
          <div class="gacha-rew-strip"></div>
        </div>
        <div class="gacha-rew-actions">
          <button type="button" class="gacha-act-btn is-ok" data-action="ok" aria-label="Back to Cover">
            <svg viewBox="0 0 12 10" fill="none" aria-hidden="true">
              <path d="M2 5.2 L4.8 8 L10 2.4" stroke="#103560" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="gacha-act-btn is-repull" data-action="repull" aria-label="Recruit 10x again">
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M9.6 6a3.6 3.6 0 1 1-1.05-2.55" stroke="#1c3556" stroke-width="1.5" stroke-linecap="round"/>
              <polyline points="9.6 1.8 9.6 4.2 7.2 4.2" stroke="#1c3556" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  const confettiCanvas = containerEl.querySelector(".gacha-mini-confetti");
  const flashVeil = containerEl.querySelector(".gacha-flash-veil");
  const idleBtn = containerEl.querySelector(".gacha-stage-idle");
  const coverLabel = containerEl.querySelector(".gacha-cover-label");
  const signStage = containerEl.querySelector(".gacha-stage-sign");
  const signPaper = containerEl.querySelector(".gacha-sign-paper");
  const signPad = containerEl.querySelector(".gacha-sign-pad");
  const signSvg = containerEl.querySelector(".gacha-sign-svg");
  const signInkPath = containerEl.querySelector(".gacha-sign-ink");
  const signGlowPath = containerEl.querySelector(".gacha-sign-glow");
  const dosGrid = containerEl.querySelector(".gacha-dos-grid");
  const resGrid = containerEl.querySelector(".gacha-res-grid");
  const rewardOverlay = containerEl.querySelector(".gacha-reward-overlay");
  const rewardStrip = containerEl.querySelector(".gacha-rew-strip");

  function syncCoverText() {
    if (coverLabel) {
      coverLabel.textContent = COVER_COPY[lang] || COVER_COPY.en;
    }
  }

  function setPhase(nextPhase) {
    if (nextPhase !== "result") hideHoverPreview();
    phase = nextPhase;
    containerEl.dataset.phase = nextPhase;
    if (rewardOverlay) {
      rewardOverlay.setAttribute("aria-hidden", nextPhase === "reward" ? "false" : "true");
    }
  }

  function ensureHoverPopover() {
    if (hoverPopEl && hoverPopEl.isConnected) return hoverPopEl;
    const pop = document.createElement("div");
    pop.className = "gacha-r3-popover";
    pop.hidden = true;
    pop.setAttribute("aria-hidden", "true");
    pop.innerHTML = `
      <span class="gacha-r3-pop-frame">
        <span class="gacha-r3-pop-win">
          <img class="gacha-r3-pop-img" src="" alt="" decoding="async" draggable="false" />
        </span>
      </span>
      <svg class="gacha-r3-pop-spark is-tr" viewBox="0 0 12 12" fill="none">
        <path d="M6 0.6 L7.3 4.7 L11.4 6 L7.3 7.3 L6 11.4 L4.7 7.3 L0.6 6 L4.7 4.7 Z" fill="#d946ef"/>
        <path d="M6 2.8 L6.7 5.3 L9.2 6 L6.7 6.7 L6 9.2 L5.3 6.7 L2.8 6 L5.3 5.3 Z" fill="#ffffff"/>
      </svg>
      <svg class="gacha-r3-pop-spark is-bl" viewBox="0 0 10 10" fill="none">
        <path d="M5 0.8 L6 4 L9.2 5 L6 6 L5 9.2 L4 6 L0.8 5 L4 4 Z" fill="#38bdf8"/>
      </svg>
      <span class="gacha-r3-pop-caret"></span>
    `;
    document.body.appendChild(pop);
    hoverPopEl = pop;
    hoverPopImg = pop.querySelector(".gacha-r3-pop-img");
    return pop;
  }

  function hideHoverPreview() {
    activeHoverCard = null;
    if (hoverPopEl) {
      hoverPopEl.hidden = true;
      hoverPopEl.classList.remove("is-open", "is-below");
    }
  }

  function showHoverPreview(cardEl) {
    if (phase !== "result" || !cardEl || !getActiveSpriteUrl) return;
    const src = getActiveSpriteUrl();
    if (!src) return;
    const pop = ensureHoverPopover();
    if (hoverPopImg && hoverPopImg.getAttribute("src") !== src) {
      hoverPopImg.src = src;
    }
    const r = cardEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const popSize = 68;
    const gap = 9;
    const cx = r.left + r.width * 0.5;
    const left = Math.max(8, Math.min(window.innerWidth - popSize - 8, Math.round(cx - popSize * 0.5)));
    let top = Math.round(r.top - popSize - gap);
    let below = false;
    if (top < 8) {
      top = Math.round(r.bottom + gap);
      below = true;
    }
    const caretX = Math.max(12, Math.min(popSize - 12, Math.round(cx - left)));
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    pop.style.setProperty("--caret-x", `${caretX}px`);
    pop.classList.toggle("is-below", below);
    const wasSame = activeHoverCard === cardEl && !pop.hidden;
    activeHoverCard = cardEl;
    pop.hidden = false;
    if (!wasSame) {
      pop.classList.remove("is-open");
      void pop.offsetWidth;
      pop.classList.add("is-open");
    }
  }

  function triggerFlash(isPink) {
    if (!flashVeil) return;
    flashVeil.classList.remove("is-flash-blue", "is-flash-pink");
    void flashVeil.offsetWidth;
    flashVeil.classList.add(isPink ? "is-flash-pink" : "is-flash-blue");
  }

  function resetSignCanvas() {
    isDrawing = false;
    activePointerId = null;
    strokePts = [];
    strokeDist = 0;
    signCommitted = false;
    signStage.classList.remove("is-signing", "is-auto-signed");
    if (signSvg) signSvg.style.removeProperty("--sig-dur");
    signInkPath.setAttribute("d", "");
    signGlowPath.setAttribute("d", "");
    signInkPath.style.strokeDasharray = "";
    signInkPath.style.strokeDashoffset = "";
    signGlowPath.style.strokeDasharray = "";
    signGlowPath.style.strokeDashoffset = "";
  }

  function firePurpleBurst() {
    if (!getCelebrationMod || !confettiCanvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = containerEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    getCelebrationMod().then((mod) => {
      if (!mod || typeof mod.launchCardConfetti !== "function" || !confettiCanvas.isConnected) return;
      mod.launchCardConfetti(confettiCanvas, rect.width * 0.5, rect.height * 0.42, {
        width: rect.width,
        height: rect.height,
        innerRadius: 4,
        count: 22,
        colors: PURPLE_CONFETTI,
      });
    });
  }

  function enterIdle() {
    clearTimers();
    pendingPull = null;
    resetSignCanvas();
    containerEl.classList.remove("has-r3-result");
    setPhase("idle");
  }

  function enterSign() {
    clearTimers();
    resetSignCanvas();
    containerEl.classList.remove("has-r3-result");
    pendingPull = rollBlueArchiveTenPull();
    const hasR3 = pendingPull.includes(3);
    // Authentic BA: 3★ pulls usually show the iconic pink diamond + pink striped pad,
    // with a rare ~14% blue fake-out that surprises on the uninteractive dossiers screen!
    const pinkSign = hasR3 && Math.random() >= 0.14;
    signStage.classList.toggle("is-pink", pinkSign);
    signStage.classList.toggle("is-blue", !pinkSign);
    setPhase("sign");
  }

  function enterDossiers() {
    clearTimers();
    if (!pendingPull) pendingPull = rollBlueArchiveTenPull();
    const hasR3 = pendingPull.includes(3);

    triggerFlash(hasR3);
    dosGrid.innerHTML = pendingPull.map((r, idx) => renderDossierCardHtml(r, idx)).join("");
    setPhase("dossiers");

    // Stage 2 is strictly uninteractive: hold cleanly so user appreciates the 10 dossiers, then auto-transition
    later(() => {
      if (phase === "dossiers") enterResults(true);
    }, 1350);
  }

  function enterResults(withFlash = true) {
    clearTimers();
    if (!pendingPull) pendingPull = rollBlueArchiveTenPull();
    const pull = pendingPull;
    const hasR3 = pull.includes(3);

    if (withFlash) triggerFlash(hasR3);
    resGrid.innerHTML = pull.map((r, idx) => renderResultCardHtml(r, idx)).join("");
    rewardStrip.innerHTML = renderRewardStripHtml(pull);
    containerEl.classList.toggle("has-r3-result", hasR3);
    setPhase("result");

    if (hasR3) {
      later(() => firePurpleBurst(), 160);
    }
  }

  function enterReward() {
    clearTimers();
    if (!pendingPull) return;
    rewardStrip.innerHTML = renderRewardStripHtml(pendingPull);
    setPhase("reward");
  }

  function commitAutoSign() {
    if (signCommitted || phase !== "sign") return;
    signCommitted = true;
    const { idx, d } = pickRandomSignature(lastAutoSigIdx);
    lastAutoSigIdx = idx;
    signInkPath.setAttribute("d", d);
    signGlowPath.setAttribute("d", d);
    const len = typeof signInkPath.getTotalLength === "function" ? Math.ceil(signInkPath.getTotalLength()) + 2 : 140;
    const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const durMs = reduced ? 120 : Math.round(Math.max(360, Math.min(520, len * 3.1)));
    if (signSvg) signSvg.style.setProperty("--sig-dur", `${durMs}ms`);
    signInkPath.style.strokeDasharray = String(len);
    signInkPath.style.strokeDashoffset = String(len);
    signGlowPath.style.strokeDasharray = String(len);
    signGlowPath.style.strokeDashoffset = String(len);
    signStage.classList.add("is-signing");
    void signInkPath.getBoundingClientRect();
    signStage.classList.add("is-auto-signed");
    signInkPath.style.strokeDashoffset = "0";
    signGlowPath.style.strokeDashoffset = "0";
    later(() => {
      if (phase === "sign") enterDossiers();
    }, durMs + (reduced ? 60 : 140));
  }

  function toSvgPoint(clientX, clientY) {
    const rect = signPad.getBoundingClientRect();
    const x = Math.max(4, Math.min(88, ((clientX - rect.left) / Math.max(1, rect.width)) * 92));
    const y = Math.max(3, Math.min(31, ((clientY - rect.top) / Math.max(1, rect.height)) * 34));
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  }

  function updateManualPath() {
    if (!strokePts.length) return;
    let d = `M${strokePts[0][0]} ${strokePts[0][1]}`;
    for (let i = 1; i < strokePts.length; i++) {
      d += ` L${strokePts[i][0]} ${strokePts[i][1]}`;
    }
    signInkPath.setAttribute("d", d);
    signGlowPath.setAttribute("d", d);
  }

  // Event bindings
  idleBtn.addEventListener("click", () => enterSign());

  signStage.addEventListener("pointerdown", (e) => {
    if (phase !== "sign" || signCommitted) return;
    if (e.target && e.target.closest && e.target.closest('[data-action="skip"]')) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDrawing = true;
    activePointerId = e.pointerId;
    strokePts = [toSvgPoint(e.clientX, e.clientY)];
    strokeDist = 0;
    signStage.classList.add("is-signing");
    if (typeof signStage.setPointerCapture === "function") {
      try { signStage.setPointerCapture(e.pointerId); } catch {}
    }
    updateManualPath();
  });

  signStage.addEventListener("pointermove", (e) => {
    if (!isDrawing || e.pointerId !== activePointerId || signCommitted) return;
    const pt = toSvgPoint(e.clientX, e.clientY);
    const prev = strokePts[strokePts.length - 1];
    const dist = Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
    if (dist < 1.8) return;
    strokeDist += dist;
    strokePts.push(pt);
    updateManualPath();
  });

  function finishSignPointer(e) {
    if (!isDrawing || e.pointerId !== activePointerId) return;
    isDrawing = false;
    activePointerId = null;
    if (signCommitted) return;
    if (strokeDist < 12) {
      commitAutoSign();
    } else {
      signCommitted = true;
      later(() => {
        if (phase === "sign") enterDossiers();
      }, 150);
    }
  }

  signStage.addEventListener("pointerup", finishSignPointer);
  signStage.addEventListener("pointercancel", finishSignPointer);
  signPaper.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      commitAutoSign();
    }
  });

  containerEl.addEventListener("click", (e) => {
    const actBtn = e.target && e.target.closest ? e.target.closest("[data-action]") : null;
    if (!actBtn) return;
    const action = actBtn.dataset.action;
    if (action === "skip") {
      e.stopPropagation();
      if (phase === "sign") enterResults(true);
    } else if (action === "to-reward") {
      if (phase === "result") enterReward();
    } else if (action === "ok") {
      enterIdle();
    } else if (action === "repull") {
      enterSign();
    }
  });

  resGrid.addEventListener("pointerover", (e) => {
    if (phase !== "result" || e.pointerType === "touch") return;
    const card = e.target && e.target.closest ? e.target.closest(".gacha-res-card.is-r3") : null;
    if (card) {
      showHoverPreview(card);
    } else if (activeHoverCard) {
      hideHoverPreview();
    }
  });

  resGrid.addEventListener("pointerout", (e) => {
    if (!activeHoverCard) return;
    const nextCard = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(".gacha-res-card.is-r3") : null;
    if (!nextCard || !resGrid.contains(nextCard)) {
      hideHoverPreview();
    }
  });

  containerEl.addEventListener("pointerleave", hideHoverPreview);

  const onViewportChange = () => {
    if (activeHoverCard) hideHoverPreview();
  };
  window.addEventListener("scroll", onViewportChange, { passive: true });
  window.addEventListener("resize", onViewportChange, { passive: true });

  syncCoverText();
  setPhase("idle");

  return {
    setLang(nextLang) {
      if (!nextLang || nextLang === lang) return;
      lang = nextLang;
      syncCoverText();
    },
    hidePreview: hideHoverPreview,
    destroy() {
      clearTimers();
      hideHoverPreview();
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      if (hoverPopEl && hoverPopEl.parentNode) hoverPopEl.parentNode.removeChild(hoverPopEl);
    },
  };
}
