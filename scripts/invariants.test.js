const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.join(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const MODULES_DIR = path.join(PUBLIC_DIR, "js", "modules");
const CATALOG_PATH = path.join(PUBLIC_DIR, "data", "catalog.json");
const HTML_PATH = path.join(PUBLIC_DIR, "index.html");
const APP_PATH = path.join(PUBLIC_DIR, "js", "app.js");
const VALID_SPRITES_PATH = path.join(ROOT, "shared", "valid_sprites.js");

let pass = 0;
let fail = 0;

function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    pass++;
  } else {
    fail++;
    console.error(`FAIL ${name}\n  actual   = ${a}\n  expected = ${e}`);
  }
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
  const html = fs.readFileSync(HTML_PATH, "utf8");
  const app = fs.readFileSync(APP_PATH, "utf8");
  const validMod = await import(pathToFileURL(VALID_SPRITES_PATH).href);
  const { isValidSpritePath, VALID_SPRITE_COUNTS: SPRITE_COUNTS, VALID_SPRITE_SKIPS: SPRITE_SKIPS } = validMod;

  // 1. Catalog meta invariants
  const allSets = [];
  let sumSprites = 0;
  for (const ch of catalog.characters) {
    let chSum = 0;
    for (const s of ch.sets) {
      allSets.push({ ch, s });
      chSum += s.count;
    }
    check(`char ${ch.cid} totalSprites equals sum of sets`, ch.totalSprites, chSum);
    sumSprites += chSum;
  }
  check("meta.totalSprites equals sum of all sets", catalog.meta.totalSprites, sumSprites);
  check("meta.totalSets equals set count", catalog.meta.totalSets, allSets.length);
  check("meta.totalCharacters equals characters.length", catalog.meta.totalCharacters, catalog.characters.length);
  check("meta.totalCreators equals creators.length", catalog.meta.totalCreators, catalog.creators.length);
  check("characters sorted by -totalSprites, cid",
    catalog.characters.every((ch, i, arr) => i === 0 || arr[i - 1].totalSprites > ch.totalSprites || (arr[i - 1].totalSprites === ch.totalSprites && arr[i - 1].cid < ch.cid)),
    true
  );

  // 2. Exhaustive 359-set bijection between catalog.json and shared/valid_sprites.js
  const seenKeys = new Set();
  let badSkipBounds = 0;
  let badValidBoundary = 0;
  for (const { s } of allSets) {
    const key = `${s.cfid}/${s.folder}`;
    seenKeys.add(key);
    const skip = Array.isArray(s.skip) ? s.skip : [];
    const limit = s.count + skip.length;

    // Validate skip uniqueness, sorting, and strict bounds
    const uniqueSorted = [...new Set(skip)].sort((a, b) => a - b);
    if (
      uniqueSorted.length !== skip.length ||
      skip.some((v, idx) => !Number.isInteger(v) || v < 0 || v >= limit || v !== uniqueSorted[idx])
    ) {
      badSkipBounds++;
    }

    if (SPRITE_COUNTS[key] !== s.count) badValidBoundary++;
    const modSkip = SPRITE_SKIPS[key] || [];
    if (JSON.stringify(modSkip) !== JSON.stringify(skip)) badValidBoundary++;

    // Out-of-range & skip rejections
    if (isValidSpritePath(`${key}/-1.webp`) || isValidSpritePath(`${key}/${limit}.webp`)) {
      badValidBoundary++;
    }
    if (isValidSpritePath(`${key}/00.webp`)) {
      badValidBoundary++;
    }
    for (const sk of skip) {
      if (isValidSpritePath(`${key}/${sk}.webp`)) badValidBoundary++;
    }
    // First & last valid indices must be accepted
    const skipSet = new Set(skip);
    let firstValid = -1;
    let lastValid = -1;
    for (let i = 0; i < limit; i++) {
      if (!skipSet.has(i)) {
        if (firstValid === -1) firstValid = i;
        lastValid = i;
      }
    }
    if (firstValid < 0 || !isValidSpritePath(`${key}/${firstValid}.webp`) || !isValidSpritePath(`${key}/${lastValid}.webp`)) {
      badValidBoundary++;
    }
  }
  check("SPRITE_COUNTS key count matches catalog sets", Object.keys(SPRITE_COUNTS).length, seenKeys.size);
  check("zero skip bound/uniqueness violations across all sets", badSkipBounds, 0);
  check("zero valid_sprites boundary/skip mismatches across all sets", badValidBoundary, 0);

  // 3. Default landing character invariant (cid=175, CFID_1, setIdx=0, spriteIdx=35)
  const defaultChar = catalog.characters.find((c) => c.cid === 175);
  const defaultSet = defaultChar && defaultChar.sets.find((s) => s.cfid === "CFID_1");
  check("landing default cid=175 CFID_1 sprite 35 exists",
    Boolean(defaultSet && isValidSpritePath(`CFID_1/${defaultSet.folder}/35.webp`)),
    true
  );

  // 4. All-6-language I18N key & placeholder parity (imported directly from ES module)
  const i18nMod = await import(pathToFileURL(path.join(MODULES_DIR, "i18n.js")).href);
  const changelogMod = await import(pathToFileURL(path.join(MODULES_DIR, "changelog.js")).href);
  const i18n = i18nMod.I18N;
  check("I18N object exported from modules/i18n.js", Boolean(i18n), true);
  if (i18n) {
    const langs = ["en", "jp", "kr", "zh_cn", "zh_tw", "id"];
    check("all 6 languages present in I18N", langs.every((l) => Boolean(i18n[l])), true);
    const baseKeys = Object.keys(i18n.en).sort();
    for (const lang of langs) {
      const keys = Object.keys(i18n[lang]).sort();
      check(`I18N.${lang} key set matches en (${baseKeys.length} keys)`, keys, baseKeys);
      const emptyKeys = keys.filter((k) => !String(i18n[lang][k] || "").trim());
      check(`I18N.${lang} has zero empty strings`, emptyKeys, []);
      const phMismatch = keys.filter((k) => {
        const a = (String(i18n.en[k] || "").match(/\{[^}]+\}/g) || []).sort().join(",");
        const b = (String(i18n[lang][k] || "").match(/\{[^}]+\}/g) || []).sort().join(",");
        return a !== b;
      });
      check(`I18N.${lang} placeholders match en`, phMismatch, []);
    }
  }
  check(
    "LATEST_CHANGELOG_META in i18n.js matches CHANGELOG_ENTRIES in changelog.js",
    i18nMod.LATEST_CHANGELOG_META,
    changelogMod.computeChangelogPillState(changelogMod.CHANGELOG_ENTRIES)
  );

  // 5. On-disk asset referential integrity (catalog.json + index.html)
  const missingAssets = [];
  const checkAsset = (rel) => {
    if (!rel || /^https?:\/\//i.test(rel) || rel.startsWith("#") || rel.startsWith("data:")) return;
    const clean = rel.split("?")[0].replace(/^\/+/, "");
    if (!fs.existsSync(path.join(PUBLIC_DIR, clean))) {
      missingAssets.push(clean);
    }
  };
  for (const ch of catalog.characters) checkAsset(ch.avatar);
  for (const cr of catalog.creators) checkAsset(cr.avatar);
  for (const sc of catalog.schools) checkAsset(sc.icon);
  if (catalog.meta.upstream) checkAsset(catalog.meta.upstream.avatar);
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    checkAsset(m[1]);
  }
  check("all referenced local assets exist on disk", missingAssets, []);

  // 6. Labels split parity & zero-CLS landing inline invariant
  const LABELS_PATH = path.join(PUBLIC_DIR, "data", "labels.json");
  check("public/data/labels.json exists", fs.existsSync(LABELS_PATH), true);
  if (fs.existsSync(LABELS_PATH)) {
    const labelsMap = JSON.parse(fs.readFileSync(LABELS_PATH, "utf8"));
    let inlineLabeledSets = 0;
    let lazyLabeledSets = 0;
    let missingFromLabelsFile = 0;
    for (const { s } of allSets) {
      const key = `${s.cfid}/${s.folder}`;
      if (s.labels && Object.keys(s.labels).length > 0) {
        inlineLabeledSets++;
        check("only landing set CFID_1/CharID_175 keeps inline labels", key, "CFID_1/CharID_175");
        check("inline landing labels match labels.json exactly", s.labels, labelsMap[key]);
      } else if (s.hasLabels) {
        lazyLabeledSets++;
        if (!labelsMap[key] || Object.keys(labelsMap[key]).length === 0) missingFromLabelsFile++;
      }
    }
    check("exactly 1 inline labeled set in catalog.json", inlineLabeledSets, 1);
    check("all hasLabels sets exist in labels.json", missingFromLabelsFile, 0);
    check("labels.json key count equals inline + lazy labeled sets", Object.keys(labelsMap).length, inlineLabeledSets + lazyLabeledSets);
    check("catalog.json stayed compact (< 115 KB)", fs.statSync(CATALOG_PATH).size < 115 * 1024, true);
  }

  // 7. Browser/system language detection pure function tests (imported from modules/i18n.js)
  const { detectBrowserLanguage } = i18nMod;
  check("detectBrowserLanguage exported from modules/i18n.js", typeof detectBrowserLanguage === "function", true);
  if (typeof detectBrowserLanguage === "function") {
    check("browser lang zh-CN -> zh_cn", detectBrowserLanguage(["zh-CN", "en-US"], "zh-CN"), "zh_cn");
    check("browser lang zh-SG -> zh_cn", detectBrowserLanguage(["zh-SG"], "zh-SG"), "zh_cn");
    check("browser lang zh-Hans -> zh_cn", detectBrowserLanguage(["zh-Hans"], "zh-Hans"), "zh_cn");
    check("browser lang zh-TW -> zh_tw", detectBrowserLanguage(["zh-TW", "en"], "zh-TW"), "zh_tw");
    check("browser lang zh-HK -> zh_tw", detectBrowserLanguage(["zh-HK"], "zh-HK"), "zh_tw");
    check("browser lang zh-MO -> zh_tw", detectBrowserLanguage(["zh-MO"], "zh-MO"), "zh_tw");
    check("browser lang zh-Hant -> zh_tw", detectBrowserLanguage(["zh-Hant-US"], "zh-Hant-US"), "zh_tw");
    check("browser lang ja-JP -> jp", detectBrowserLanguage(["ja-JP", "en"], "ja-JP"), "jp");
    check("browser lang ko-KR -> kr", detectBrowserLanguage(["ko-KR"], "ko-KR"), "kr");
    check("browser lang id-ID -> id", detectBrowserLanguage(["id-ID"], "id-ID"), "id");
    check("browser lang in-ID (legacy Android) -> id", detectBrowserLanguage(["in-ID"], "in-ID"), "id");
    check("browser lang en-US -> en", detectBrowserLanguage(["en-US"], "en-US"), "en");
    check("browser lang fr-FR (unsupported) falls back to en", detectBrowserLanguage(["fr-FR", "de-DE"], "fr-FR"), "en");
    check("browser lang fr-FR then ja picks first supported (jp)", detectBrowserLanguage(["fr-FR", "ja"], "fr-FR"), "jp");
    check("browser lang empty falls back to en", detectBrowserLanguage([], ""), "en");
  }

  // 8. Seasonal module date-window, loader & hot-path invariants
  const xmasFx = fs.readFileSync(path.join(PUBLIC_DIR, "js", "seasonal", "christmas-fx.js"), "utf8");
  const xmasLoader = fs.readFileSync(path.join(PUBLIC_DIR, "js", "seasonal", "christmas-loader.js"), "utf8");
  const renderMatch = xmasFx.match(/function render\([\s\S]*?\n  \}/);
  check("christmas-fx render() avoids shadowBlur and getBoundingClientRect",
    Boolean(renderMatch && !renderMatch[0].includes("shadowBlur") && !renderMatch[0].includes("getBoundingClientRect")),
    true
  );
  check("christmas-fx spawnItem ensures item sprites ready", xmasFx.includes("if (!ensureItemSpritesReady()) return;"), true);
  check("christmas-fx pauses rAF on modal overlay", xmasFx.includes("function syncModalRafState()"), true);
  check("christmas-loader gates on Dec 15-28 and xmas query param",
    xmasLoader.includes("mmdd >= 1215 && mmdd <= 1228") && xmasLoader.includes('get("xmas")'),
    true
  );

  // 9. Static hosting _headers caching & security directives
  const headersRaw = fs.readFileSync(path.join(PUBLIC_DIR, "_headers"), "utf8");
  check("_headers sets HTML must-revalidate, immutable vendor, CSP without unsafe-inline script, and COOP",
    headersRaw.includes("/index.html") &&
    headersRaw.includes("max-age=0, must-revalidate") &&
    headersRaw.includes("/vendor/*") &&
    headersRaw.includes("immutable") &&
    headersRaw.includes("Cross-Origin-Opener-Policy: same-origin") &&
    headersRaw.includes("script-src 'self' https://static.cloudflareinsights.com") &&
    !headersRaw.includes("script-src 'self' 'unsafe-inline'"),
    true
  );
  const allModulesSrc = fs.readdirSync(MODULES_DIR)
    .filter((f) => f.endsWith(".js"))
    .map((f) => fs.readFileSync(path.join(MODULES_DIR, f), "utf8"))
    .join("\n");
  check("zero inline HTML event handlers (CSP script-src 'self' compliance)",
    !/\bon[a-z]+\s*=\s*["']/.test(html) && !/\bon[a-z]+\s*=\s*["']/.test(app) && !/\bon[a-z]+\s*=\s*["']/.test(allModulesSrc),
    true
  );
  check("app.js ES module safe boot checks document.readyState",
    app.includes('document.readyState === "loading"'),
    true
  );
  check("lazy labels hydrate on set-pill click, invalidate grid key, and retry after transient failure",
    app.includes("function hydrateActiveSetLabels(") &&
    app.includes("hydrateActiveSetLabels(set);") &&
    app.includes('const labelStateKey = set.labels ? "L1" : "L0";') &&
    app.includes("if (!map) return {};"),
    true
  );
  check("first-download confirmation modal wired once-per-visit across all 4 download entry points",
    html.includes('id="download-confirm-modal"') &&
    app.includes("downloadNoticeConfirmed: false") &&
    app.includes("function confirmDownloadAndProceed()") &&
    (app.match(/if \(!state\.downloadNoticeConfirmed\)/g) || []).length === 4 &&
    app.includes("els.downloadConfirmModal && !els.downloadConfirmModal.classList.contains") &&
    !app.includes('localStorage.setItem("kea_dl_confirm'),
    true
  );

  // 10. ES Module version & path integrity (modulepreload + static/dynamic imports)
  const verMatch = app.match(/const MODULE_VER = "([^"]+)"/);
  const modVer = verMatch ? verMatch[1] : "";
  check("MODULE_VER matches index.html app.js and style.css versions",
    Boolean(modVer) && html.includes(`app.js?v=${modVer}`) && html.includes(`style.css?v=${modVer}`),
    true
  );
  const badModSpecs = [];
  for (const m of html.matchAll(/rel="modulepreload"\s+href="([^"]+)"/g)) {
    const [rel, q] = m[1].split("?");
    if (q !== `v=${modVer}` || !fs.existsSync(path.join(PUBLIC_DIR, rel))) badModSpecs.push(m[1]);
  }
  for (const m of app.matchAll(/from\s+"(\.\/modules\/[^"]+)"/g)) {
    const [rel, q] = m[1].split("?");
    if (q !== `v=${modVer}` || !fs.existsSync(path.join(PUBLIC_DIR, "js", rel.slice(2)))) badModSpecs.push(m[1]);
  }
  for (const m of app.matchAll(/import\(`(\.\/modules\/[^`]+)`\)/g)) {
    const resolved = m[1].replace("${MODULE_VER}", modVer);
    const [rel, q] = resolved.split("?");
    if (q !== `v=${modVer}` || !fs.existsSync(path.join(PUBLIC_DIR, "js", rel.slice(2)))) badModSpecs.push(m[1]);
  }
  check("all ES module imports and modulepreload links resolve on disk with matching version", badModSpecs, []);

  // 11. Python tooling safety invariants (Phase 5)
  const buildPy = fs.readFileSync(path.join(ROOT, "scripts", "build_catalog.py"), "utf8");
  const syncR2Py = fs.readFileSync(path.join(ROOT, "scripts", "sync_r2.py"), "utf8");
  const devServerPy = fs.readFileSync(path.join(ROOT, "scripts", "dev_server.py"), "utf8");
  const rootWrangler = fs.readFileSync(path.join(ROOT, "wrangler.toml"), "utf8");
  check("build_catalog.py preserves sparse skips, writes labels.json & syncs valid_sprites",
    buildPy.includes("from catalog_utils import") && buildPy.includes("build_set_entry") && buildPy.includes("sync_valid_sprites"),
    true
  );
  check("sync_r2.py guards manifest append with MANIFEST_LOCK",
    syncR2Py.includes("with MANIFEST_LOCK:"),
    true
  );
  check("dev_server.py uses commonpath boundary check and JS module MIME type",
    devServerPy.includes("os.path.commonpath") && devServerPy.includes("application/javascript; charset=utf-8"),
    true
  );
  check("root wrangler.toml has no stale D1 binding",
    !rootWrangler.includes("[[d1_databases]]"),
    true
  );

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
}

main().catch((err) => {
  console.error("INVARIANTS TEST CRASH:", err);
  process.exit(1);
});
