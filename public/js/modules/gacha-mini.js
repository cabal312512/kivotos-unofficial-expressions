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

/* 10 realistic artistic cursive fountain-pen signatures (viewBox="0 0 92 34"; multi-subpath for true pen lifts) */
export const ARTISTIC_SIGNATURES = [
  // 1. Sensei — classic slanted italic S + tight cursive body + executive underline & i-dot
  "M25 6.5 C16 5.5, 12 10.5, 16 14.5 C21 18.5, 25 22, 19 26 C14 28.5, 9 25.5, 12 22 C16 18, 24 19, 28 16.5 C31 14.5, 28 13, 26 16.5 C24.5 19.5, 27 22, 31 20 C34 18.5, 35 15, 37 15.5 C38 16, 36.5 21, 38.5 21 C41 21, 43 15.5, 45 16 C46.5 16.5, 45 21, 48.5 20.5 C52 20, 54 15.5, 56 16.5 C57.5 17.5, 55.5 21, 59 20.5 C63 20, 66 15.5, 68 16.5 C69.5 17.5, 68 20.5, 73 19.5 C78 18.5, 82 15.5, 85 13 M23 27 C40 24.5, 59 23.5, 78 23.5 M68 12.2 L69.2 11.4",
  // 2. Arona — soaring italic A with looped crossbar + airy cursive script + low accent sweep
  "M11 26.5 C16 18.5, 21 10.5, 26 5.5 C27 11.5, 26.5 19, 26 25 C22 21, 14 18.5, 16 16.5 C19 14.5, 28 15, 35 16.5 C38 17, 39 14.5, 41 15.5 C42 16, 40.5 21.5, 43 21 C46 20.5, 49 16, 47 15.5 C45 15, 44 21, 48 21 C51 21, 53 16, 55 16 C56.5 16, 55.5 21, 58 21 C61 21, 63 16, 65.5 16.5 C67 17, 65 21.5, 68.5 21 C73 20.5, 78 16.5, 84 12 M34 26.5 C48 24.5, 63 24.5, 76 26",
  // 3. Schale — aristocratic S + dual tall leaning ascender loops (h/l) + trailing slash
  "M23 6.5 C15 6.5, 12 11, 16.5 15 C21 19, 23 23, 17 26 C12 28, 9 25, 12.5 22 C17 18.5, 23 19.5, 26 17 C29 14.5, 26.5 21.5, 30.5 21 C34 20.5, 38 10, 41 6 C43 4.5, 40 12, 36.5 21.5 C39 17.5, 42 16, 43.5 17.5 C44.5 18.5, 43 21.5, 46.5 21 C50 20.5, 52 16, 50.5 16 C48.5 16, 48 21.5, 52 21 C56 20.5, 60 9.5, 63 6 C65 4.5, 62 12, 58.5 21.5 C61 21.5, 65 18, 67.5 16 C69 14.5, 66 15, 65.5 18.5 C65 22, 73 21.5, 84 15.5 M27 27.5 C44 25.5, 61 25, 77 25.8",
  // 4. Rin — chic editorial R monogram + brisk cursive ligatures + rising diagonal tail & dot
  "M17 26 C20 18.5, 23 11.5, 26 6 C35 4.5, 41 8.5, 38 13.5 C35 17.5, 25 18.5, 21.5 17.5 C26 19.5, 31 23, 35 24.5 C39 22, 42 17, 44 16.5 C45 16.5, 43.5 21.5, 46.5 21 C49.5 20.5, 52 16, 54 16.5 C55.5 17, 54 21.5, 57 21 C60 20.5, 63 15.5, 65.5 16.5 C67 17, 65.5 21.5, 70 20.5 C75 19.5, 80 15, 85 10.5 M44.5 12.2 L45.7 11.5 M24 27.5 C42 26, 60 23.5, 78 20.5",
  // 5. Kivotos — bold two-stroke italic K + fluid cursive + sweeping calligraphic t-crossbar
  "M21 6 C18.5 13, 15.5 20, 13 26.5 M29 7 C24.5 11.5, 20 15.5, 16.5 18 C21 19.5, 25 22.5, 28.5 24 C32 22, 34 17, 36 17 C37 17, 36 21.5, 38.5 21 C41 20.5, 42.5 17, 44 17 C45 17, 45.5 21.5, 48 21 C50.5 20.5, 52.5 16.5, 51 16.5 C49.5 16.5, 49.5 21.5, 53 21 C57 20.5, 60 11, 62.5 6.5 C61 13, 58.5 20, 60 22 C62 23, 66 17.5, 68 17.5 C69.5 17.5, 68 21.5, 71.5 21 C75 20.5, 80 17, 84.5 14 M54 11.8 C62 10.8, 71 10.2, 79 10.2 M36.5 13.2 L37.7 12.6",
  // 6. Hina — poised twin-pillar italic H + dramatic sweeping cross-bridge & delicate tail
  "M20 6 C17.5 13, 14.5 20, 12 26 M32 6 C29.5 13, 26.5 20, 24 26 M11 17.5 C19 15.5, 28 14, 36 15.5 C39 16, 38 21, 41 20.5 C44 20, 46 16, 48 16.5 C49.5 17, 48 21, 51 20.5 C54 20, 56 16, 58.5 16.5 C60 17, 58.5 21.5, 62 21 C66 20.5, 69 16.5, 67.5 16.5 C65.5 16.5, 65 21.5, 69 21 C74 20.5, 79 16.5, 84 12.5 M40.5 12 L41.7 11.4",
  // 7. Yuuka — crisp dipping Y with deep descender loop + rapid rhythmic cursive & tall k
  "M14 9 C16 14, 18.5 17, 21.5 15.5 C24.5 14, 27 9.5, 29 6.5 C26 14, 22 22.5, 18 28.5 C14.5 29.5, 12 26.5, 16 23 C20 19.5, 27 18.5, 31 17 C32.5 16.5, 31 21.5, 34 21 C37 20.5, 38.5 16.5, 40 16.5 C41 16.5, 40 21.5, 43 21 C46 20.5, 48 16.5, 49.5 16.5 C50.5 16.5, 49.5 21.5, 53 21 C57 20.5, 60.5 9.5, 63 6 C64.5 5, 61.5 13, 58 21.5 C61 18.5, 64 16.5, 65.5 17.5 C64 19, 62.5 21, 66 21.5 C70 22, 73 17, 71.5 17 C70 17, 70 21.5, 74 21 C78 20.5, 82 18, 85 15.5 M29 27.5 C46 26, 63 25.5, 78 26.2",
  // 8. Mika — romantic multi-crest calligraphic M + whisper-light ligatures + airy end curl
  "M10 25 C13.5 17.5, 17 10, 20.5 8 C22 13, 20.5 20, 21.5 23.5 C24.5 17.5, 28 11, 31.5 9 C33 13.5, 32 20, 33.5 23.5 C36.5 18.5, 39.5 13, 42 13 C43.5 13, 42.5 23, 45.5 22.5 C48.5 22, 50.5 18, 52 18 C53 18, 52 23, 55 22.5 C58.5 22, 62 12, 64.5 8 C63 14, 60.5 21, 60 23.5 C63 20, 66 18.5, 67.5 20 C69 21.5, 68 23, 71.5 22.5 C76 22, 82 17.5, 84 13 C85 10.5, 81 10, 79 13 C77.5 15.5, 80.5 18, 84 17.5 M52.5 14 L53.7 13.4 M26 28 C44 26.2, 62 25.8, 76 26.5",
  // 9. Plana — sculpted minimalist P + tall l loop + continuous reverse-sweeping baseline flourish
  "M16.5 26 C19 18.5, 22 11.5, 25 6 C34.5 4.5, 40.5 8.5, 37.5 14 C34.5 18, 25 18.5, 21.5 17.5 C26.5 20, 32 21.5, 36.5 19.5 C40.5 16.5, 43.8 9.5, 46 6 C47.5 4.5, 44.5 13, 41.5 21.5 C44.5 21.5, 48.5 16.5, 50.5 16.5 C52 16.5, 50 21.5, 53.5 21 C57 20.5, 59 16, 61 16.5 C62.5 17, 61 21.5, 64.5 21 C68 20.5, 71 16.5, 72.5 16.5 C74 16.5, 72.5 21.5, 76.5 20.5 C82 19, 85 22, 81 25 C73 28.5, 46 28.5, 24 27.5",
  // 10. Brush — East Asian cursive-calligraphy inspired expressive illustrator autograph
  "M14 11.5 C21 10, 29 8.8, 36 8.5 C29 14, 22 19, 17 23 C25 19, 34 14.5, 42 10.5 C39 16.5, 36 22.5, 34 27 C39 22, 46 15, 51 12.5 C53 11.5, 50 21, 53 21.5 C56.5 22, 60 14, 62.5 14.5 C64 15, 62.5 21, 66 20.5 C71 19.5, 78 16, 85 11.5 M45 27 C57 25.5, 70 24.5, 81 25.2",
];

/* 10 exquisite minimalist line-art doodles (viewBox="0 0 92 34"; clean multi-stroke sketching) */
export const DOODLE_SIGNATURES = [
  // 11. Schale Halo Emblem — tilted elliptical halo + crisp inner circle + precision crosshairs
  "M34 8.2 C34 5.2, 58 4.2, 58 7.6 C58 10.6, 34 11.6, 34 8.2 M46 12.5 C51.2 12.5, 55.2 16.3, 55.2 21.2 C55.2 26.1, 51.2 29.8, 46 29.8 C40.8 29.8, 36.8 26.1, 36.8 21.2 C36.8 16.3, 40.8 12.5, 46 12.5 M46 9.5 L46 31 M31.5 21.2 L60.5 21.2",
  // 12. Smiling Kitty Face — pointed ears + happy ^ ^ eyes + ω mouth + clean cheek whiskers
  "M32 14.5 L34.5 6.5 L41 11.5 C44 10.8, 48 10.8, 51 11.5 L57.5 6.5 L60 14.5 C62 18, 61.5 24, 57 27 C52 29.8, 40 29.8, 35 27 C30.5 24, 30 18, 32 14.5 M38.5 19.5 Q40.5 17 42.5 19.5 M49.5 19.5 Q51.5 17 53.5 19.5 M43.2 22.8 Q44.6 24.8 46 22.8 Q47.4 24.8 48.8 22.8 M24 18 L30.2 19.5 M24.2 24.5 L30.4 23 M61.8 19.5 L68 18 M61.6 23 L67.8 24.5",
  // 13. Arona Ribbon Bow — symmetrical puffy ribbon loops + knot + flowing tails + side sparkles
  "M44 14.5 C38 8, 25 8.5, 25 16 C25 22.5, 37 22, 44 17.5 M48 14.5 C54 8, 67 8.5, 67 16 C67 22.5, 55 22, 48 17.5 M43.5 14.2 C45 12.8, 47 12.8, 48.5 14.2 C49.5 15.8, 49.5 17, 48.5 18.2 C47 19.2, 45 19.2, 43.5 18.2 C42.5 17, 42.5 15.8, 43.5 14.2 M44 18.5 C40 23, 36.5 26.5, 33 28.5 M48 18.5 C52 23, 55.5 26.5, 59 28.5 M18 8.5 L18 13.5 M15.5 11 L20.5 11 M74 8.5 L74 13.5 M71.5 11 L76.5 11",
  // 14. Chubby Little Bird — upturned tail + plump body + tiny beak + head tufts + tucked wing & feet
  "M34 21.5 L27 18.5 L32 24.5 C36 28.5, 48 29, 55 26 C60.5 23.5, 62 17, 58.5 12 C55 7.5, 46 6.5, 40 9.5 C34.5 12, 33 17, 34 21.5 M60 15.5 L66 17 L60 19 M47 7.4 Q48.5 4 51 6.8 M49.5 7.6 Q52 4.8 53.2 7.8 M41 19 C43.5 23, 50.5 22.5, 52.5 18.5 M53.5 13.5 L54.6 13.5 M43 28.2 L42 31 M50 28 L51 31",
  // 15. Arona Whale — chubby smiling chibi whale + sweeping forked fluke + tucked flipper + twin water spout
  "M24 24.0 C21.2 21.0, 22.2 14.2, 29.5 11.8 C37.8 9.2, 49.5 11.5, 55.2 18.8 C57.8 22.0, 60.2 22.6, 62.6 20.4 C62.2 15.6, 65.2 11.6, 68.8 12.2 C69.8 14.8, 68.4 17.8, 66.2 19.8 C69.6 18.8, 73.5 19.6, 74.2 22.5 C71.2 25.0, 66.8 24.9, 63.8 23.6 C58.8 27.8, 44.5 29.4, 31.5 28.0 C27.2 27.4, 25.2 25.8, 24 24.0 M23.6 22.2 C27.6 24.2, 33.2 23.9, 37.4 21.6 M31.6 17.4 L32.7 17.4 M43.8 23.4 C44.8 26.5, 48.5 26.5, 49.8 23.4 M37.5 8.2 C36.8 4.8, 33.4 3.4, 30.2 5.0 M40.3 8.2 C41.0 4.8, 44.4 3.4, 47.6 5.0",
  // 16. Long-Eared Bunny — expressive tall ears + round cheeks + cute eyes, smile & fluffy tail puff
  "M38.5 15.5 C36 9.5, 36.5 5, 39.5 5.5 C42 6, 42.5 10.5, 42.5 14.5 C45 14, 47 14, 49.5 14.5 C49.5 10.5, 50 6, 52.5 5.5 C55.5 5, 56 9.5, 53.5 15.5 C58 17.5, 59.5 23.5, 55.5 27 C51 30, 41 30, 36.5 27 C32.5 23.5, 34 17.5, 38.5 15.5 M41.5 20.5 L42.5 20.5 M49.5 20.5 L50.5 20.5 M44.5 23.5 Q46 25 47.5 23.5 M60.5 25 C62.8 24.5, 63 27.5, 60.5 27.5",
  // 17. 5-Petal Sakura Blossom — exact 72° symmetrical notched petals + center dot + drifting petal
  "M45.1 14.6 C42.4 11.3, 41.7 6.9, 44.4 6.2 L46.0 8.4 L47.6 6.2 C50.3 6.9, 49.6 11.3, 46.9 14.6 M48.4 15.7 C50.8 12.1, 54.7 10.2, 56.2 12.5 L54.7 14.7 L57.2 15.5 C57.4 18.3, 53.0 19.0, 49.0 17.5 M48.4 19.3 C52.6 20.4, 55.7 23.5, 53.9 25.7 L51.3 24.9 L51.4 27.6 C48.8 28.6, 46.8 24.7, 46.9 20.4 M45.1 20.4 C45.2 24.7, 43.2 28.6, 40.6 27.6 L40.7 24.9 L38.1 25.7 C36.3 23.5, 39.4 20.4, 43.6 19.3 M43.0 17.5 C39.0 19.0, 34.6 18.3, 34.8 15.5 L37.3 14.7 L35.8 12.5 C37.3 10.2, 41.2 12.1, 43.6 15.7 M45.4 17.5 L46.6 17.5 M64.5 11.5 C66.8 9.2, 69.5 10.2, 68.2 12.8 C67 14.5, 64.5 13.5, 64.5 11.5",
  // 18. Origami Paper Plane — looping flight trail flowing into a razor-crisp folded paper plane
  "M14 25 C22 25.5, 31 23, 35 18 C38.5 13.5, 33 10.5, 30.5 14.5 C28.5 18, 34 22.5, 43 20.5 C47.5 19.5, 51.5 17.5, 54.5 16 M55 15.5 L77 8.5 L68 24 L61.5 18.5 L55 15.5 M77 8.5 L61.5 18.5 L62 24 L65.5 21.5",
  // 19. Steaming Cafe Teacup — rounded cup + C-handle + saucer line + twin wavy rising steam wisps
  "M34 16 L56 16 C56 23, 52.5 27.5, 45 27.5 C37.5 27.5, 34 23, 34 16 M56 18 C61.2 17.5, 61.5 24, 55.2 24 M29.5 29 L60.5 29 M40.5 13 C38 11, 43 9, 40.5 6.5 M49.5 13 C47 11, 52 9, 49.5 6.5",
  // 20. Mini Royal Crown & Sparkles — symmetrical 3-peak crown + curved band + jewel tips + side stars
  "M32 25.5 L30 12.5 L39 18.5 L46 8.5 L53 18.5 L62 12.5 L60 25.5 C52 27.5, 40 27.5, 32 25.5 M33 22.5 C41 24, 51 24, 59 22.5 M46 5.5 L46.1 5.5 M29.5 9.5 L29.6 9.5 M62.5 9.5 L62.6 9.5 M20.5 14.5 L20.5 19.5 M18 17 L23 17 M71.5 14.5 L71.5 19.5 M69 17 L74 17",
];

export const AUTO_SIGNATURES = [...ARTISTIC_SIGNATURES, ...DOODLE_SIGNATURES];

/* GACHA_PURE_START */
export function splitSignatureSubpaths(d) {
  return String(d || "")
    .trim()
    .split(/(?=[Mm])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const AUTO_SIGNATURE_NO_REPEAT = 10;

export function pickRandomSignature(recent = [], rng = Math.random) {
  const n = AUTO_SIGNATURES.length;
  if (n <= 1) return { idx: 0, d: AUTO_SIGNATURES[0] || "" };
  const maxBlocked = Math.min(AUTO_SIGNATURE_NO_REPEAT - 1, n - 1);
  const blocked = new Set();
  if (typeof recent === "number") {
    if (recent >= 0 && recent < n) blocked.add(recent);
  } else if (recent && typeof recent[Symbol.iterator] === "function") {
    const arr = Array.from(recent);
    for (let i = Math.max(0, arr.length - maxBlocked); i < arr.length; i++) {
      const v = arr[i];
      if (typeof v === "number" && v >= 0 && v < n) blocked.add(v);
    }
  }
  const pool = [];
  for (let i = 0; i < n; i++) {
    if (!blocked.has(i)) pool.push(i);
  }
  const pickFrom = pool.length ? pool : [0];
  let pos = Math.floor(rng() * pickFrom.length);
  if (pos < 0 || pos >= pickFrom.length) pos = 0;
  const idx = pickFrom[pos];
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
  const recentAutoSigIndices = [];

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
            <g class="gacha-sign-glow-layer"></g>
            <g class="gacha-sign-ink-layer"></g>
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

      <!-- Stage 4: Light Cool Translucent Reward Overlay + Crisp Golden Dots + 6 Portrait Cards + 2 Centered Buttons -->
      <div class="gacha-reward-overlay" aria-hidden="true">
        <svg class="gacha-rew-dots" width="26" height="6" viewBox="0 0 26 6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gachaRewGold" x1="0" y1="1.5" x2="0" y2="4.6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#fffbd0"/>
              <stop offset="52%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </linearGradient>
          </defs>
          <ellipse cx="13" cy="3" rx="12" ry="2.6" fill="#fde047" opacity="0.22"/>
          <circle cx="4" cy="3" r="1.45" fill="url(#gachaRewGold)"/>
          <circle cx="10" cy="3" r="1.45" fill="url(#gachaRewGold)"/>
          <circle cx="16" cy="3" r="1.45" fill="url(#gachaRewGold)"/>
          <circle cx="22" cy="3" r="1.45" fill="url(#gachaRewGold)"/>
        </svg>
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
  const signGlowLayer = containerEl.querySelector(".gacha-sign-glow-layer");
  const signInkLayer = containerEl.querySelector(".gacha-sign-ink-layer");
  const SVG_NS = "http://www.w3.org/2000/svg";
  let manualGlowPath = null;
  let manualInkPath = null;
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

  function createSignPathEl(cls, strokeWidth, opacity) {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("class", cls);
    p.setAttribute("stroke-width", strokeWidth);
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("stroke-linejoin", "round");
    if (opacity !== undefined) p.setAttribute("opacity", opacity);
    return p;
  }

  function resetSignCanvas() {
    isDrawing = false;
    activePointerId = null;
    strokePts = [];
    strokeDist = 0;
    signCommitted = false;
    signStage.classList.remove("is-signing", "is-auto-signed");
    if (signGlowLayer) signGlowLayer.textContent = "";
    if (signInkLayer) signInkLayer.textContent = "";
    manualGlowPath = createSignPathEl("gacha-sign-glow", "3.9", "0.34");
    manualInkPath = createSignPathEl("gacha-sign-ink", "1.75");
    if (signGlowLayer) signGlowLayer.appendChild(manualGlowPath);
    if (signInkLayer) signInkLayer.appendChild(manualInkPath);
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
    const { idx, d } = pickRandomSignature(recentAutoSigIndices);
    recentAutoSigIndices.push(idx);
    if (recentAutoSigIndices.length >= AUTO_SIGNATURE_NO_REPEAT) {
      recentAutoSigIndices.shift();
    }
    const subpaths = splitSignatureSubpaths(d);
    if (signGlowLayer) signGlowLayer.textContent = "";
    if (signInkLayer) signInkLayer.textContent = "";
    manualGlowPath = null;
    manualInkPath = null;

    const pairs = [];
    let sumLen = 0;
    for (let i = 0; i < subpaths.length; i++) {
      const glowEl = createSignPathEl("gacha-sign-glow", "3.9", "0.34");
      const inkEl = createSignPathEl("gacha-sign-ink", "1.75");
      glowEl.setAttribute("d", subpaths[i]);
      inkEl.setAttribute("d", subpaths[i]);
      if (signGlowLayer) signGlowLayer.appendChild(glowEl);
      if (signInkLayer) signInkLayer.appendChild(inkEl);
      const rawLen = typeof inkEl.getTotalLength === "function" ? inkEl.getTotalLength() : 40;
      const len = Math.max(1, rawLen);
      sumLen += len;
      pairs.push({ glowEl, inkEl, len });
    }

    const reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (reduced) {
      signStage.classList.add("is-signing");
      later(() => {
        if (phase === "sign") enterDossiers();
      }, 220);
      return;
    }

    // Sequentially animate every subpath like a real pen sketching & lifting cleanly between strokes
    const totalDrawMs = Math.round(Math.max(420, Math.min(580, sumLen * 2.55)));
    const liftGap = pairs.length > 1 ? Math.min(18, Math.floor(72 / (pairs.length - 1))) : 0;
    let cursorMs = 0;

    for (let i = 0; i < pairs.length; i++) {
      const { glowEl, inkEl, len } = pairs[i];
      const dashLen = Math.ceil(len) + 4;
      const dashVal = `${dashLen} ${dashLen}`;
      const segDur = Math.max(26, Math.round((len / Math.max(1, sumLen)) * totalDrawMs));
      const delayStr = `${cursorMs}ms`;
      const durStr = `${segDur}ms`;
      cursorMs += segDur + (i < pairs.length - 1 ? liftGap : 0);

      for (const el of [glowEl, inkEl]) {
        el.style.strokeDasharray = dashVal;
        el.style.strokeDashoffset = String(dashLen);
        el.style.setProperty("--seg-dur", durStr);
        el.style.setProperty("--seg-delay", delayStr);
      }
    }

    signStage.classList.add("is-signing");
    if (signSvg) void signSvg.getBoundingClientRect();
    signStage.classList.add("is-auto-signed");
    for (let i = 0; i < pairs.length; i++) {
      pairs[i].glowEl.style.strokeDashoffset = "0";
      pairs[i].inkEl.style.strokeDashoffset = "0";
    }

    later(() => {
      if (phase === "sign") enterDossiers();
    }, cursorMs + 160);
  }

  function toSvgPoint(clientX, clientY) {
    const rect = signPad.getBoundingClientRect();
    const x = Math.max(4, Math.min(88, ((clientX - rect.left) / Math.max(1, rect.width)) * 92));
    const y = Math.max(3, Math.min(31, ((clientY - rect.top) / Math.max(1, rect.height)) * 34));
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  }

  function updateManualPath() {
    if (!strokePts.length || !manualInkPath || !manualGlowPath) return;
    let d = `M${strokePts[0][0]} ${strokePts[0][1]}`;
    for (let i = 1; i < strokePts.length; i++) {
      d += ` L${strokePts[i][0]} ${strokePts[i][1]}`;
    }
    manualInkPath.setAttribute("d", d);
    manualGlowPath.setAttribute("d", d);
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

  // Mobile/touch support: tapping a 3★ card toggles the petite sprite preview popover
  resGrid.addEventListener("click", (e) => {
    if (phase !== "result") return;
    const card = e.target && e.target.closest ? e.target.closest(".gacha-res-card.is-r3") : null;
    if (!card) return;
    if (activeHoverCard === card && hoverPopEl && !hoverPopEl.hidden) {
      hideHoverPreview();
    } else {
      showHoverPreview(card);
    }
  });

  const onDocPointerDown = (e) => {
    if (!activeHoverCard || !hoverPopEl || hoverPopEl.hidden) return;
    if (e.target && e.target.closest && e.target.closest(".gacha-res-card.is-r3")) return;
    hideHoverPreview();
  };
  document.addEventListener("pointerdown", onDocPointerDown, { passive: true });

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
      document.removeEventListener("pointerdown", onDocPointerDown);
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      if (hoverPopEl && hoverPopEl.parentNode) hoverPopEl.parentNode.removeChild(hoverPopEl);
    },
  };
}
