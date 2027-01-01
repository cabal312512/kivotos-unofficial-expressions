const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "public", "index.html"), "utf8");
const APP_CORE = fs.readFileSync(path.join(ROOT, "public", "js", "app.js"), "utf8");
const I18N_MOD_PATH = path.join(ROOT, "public", "js", "modules", "i18n.js");
const APP = APP_CORE + "\n" + fs.readFileSync(I18N_MOD_PATH, "utf8");
const CSS = fs.readFileSync(path.join(ROOT, "public", "css", "style.css"), "utf8");
const CATALOG = JSON.parse(fs.readFileSync(path.join(ROOT, "public", "data", "catalog.json"), "utf8"));
const BUILD = fs.readFileSync(path.join(ROOT, "scripts", "build_catalog.py"), "utf8");
const README = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");

async function main() {
const i18nApi = await import(pathToFileURL(I18N_MOD_PATH).href);

const X_URL = "https://x.com/RMorXS";
let pass = 0;
let fail = 0;
function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) pass++;
  else {
    fail++;
    console.error(`FAIL ${name}\n  actual   = ${a}\n  expected = ${e}`);
  }
}

// ---- creator data ----
const cfid6 = CATALOG.creators.find((c) => c.id === "CFID_6");
check("CFID_6 exists", Boolean(cfid6), true);
check("CFID_6 keeps bilibili", cfid6.links.some((l) => l.platform === "bilibili" && l.url.includes("space.bilibili.com")), true);
check("CFID_6 gained X link", cfid6.links.some((l) => l.platform === "x" && l.url === X_URL), true);
check("CFID_6 primary platform unchanged", cfid6.platform, "bilibili");

// ---- announcement banner markup ----
check("banner exists", HTML.includes('class="creator-news-banner"'), true);
check("banner CTA target", HTML.includes(`href="${X_URL}"`), true);
check("banner i18n keys", ["creatorNewsTag", "creatorNewsTitle", "creatorNewsDesc", "creatorNewsCta"].every((k) => HTML.includes(`data-i18n="${k}"`)), true);
check("banner sits above spotlight", HTML.indexOf("creator-news-banner") < HTML.indexOf('class="spotlight-section"'), true);
check("banner is before creator strip", HTML.indexOf("creator-news-banner") < HTML.indexOf('id="creator-strip"'), true);
check("desc has id for dynamic pct", HTML.includes('id="creator-news-desc"'), true);
check("banner has X svg", HTML.includes('<svg viewBox="0 0 24 24"'), true);

// ---- i18n coverage ----
for (const key of ["creatorNewsTag", "creatorNewsTitle", "creatorNewsDesc", "creatorNewsCta"]) {
  const count = (APP.match(new RegExp(key + ":", "g")) || []).length;
  check(`${key} in 6 languages`, count, 6);
}
check("zh_cn announcement copy", APP.includes("人名or朽神RM 开通 X 啦！"), true);
check("en announcement copy", APP.includes("人名or朽神RM is now on X!"), true);
check("id announcement copy", APP.includes("人名or朽神RM kini hadir di X!"), true);
check("desc uses {pct} placeholder", (APP.match(/creatorNewsDesc: "[^"]*\{pct\}[^"]*"/g) || []).length, 6);
check("zh_cn mentions 90% share", APP.includes("本站 {pct}% 的图片都出自他手"), true);

// ---- pure share helper ----
check("pure share helper exported", typeof i18nApi.computeCreatorSharePct === "function", true);
check("real 63015/69986 rounds to 90", i18nApi.computeCreatorSharePct([{ id: "CFID_6", spriteCount: 63015 }], 69986, "CFID_6", 90), 90);
check("synthetic 500/1000 = 50", i18nApi.computeCreatorSharePct([{ id: "CFID_6", spriteCount: 500 }], 1000, "CFID_6", 0), 50);
check("rounding 1/3 = 33", i18nApi.computeCreatorSharePct([{ id: "CFID_6", spriteCount: 1 }], 3, "CFID_6", 0), 33);
check("missing creator falls back", i18nApi.computeCreatorSharePct([], 1000, "CFID_6", 90), 90);
check("zero total falls back", i18nApi.computeCreatorSharePct([{ id: "CFID_6", spriteCount: 10 }], 0, "CFID_6", 90), 90);
check("banner updater wired into i18n", APP.includes("updateCreatorNewsBanner();"), true);
check("banner update is called after i18n", /applyChangelogPill\(\);\n\s*updateCreatorNewsBanner\(\);/.test(APP.replace(/\r\n/g, "\n")), true);

// ---- styles: centered compact Schale emerald HUD ----
const cssLf = CSS.replace(/\r\n/g, "\n");
const bannerBlock = cssLf.slice(cssLf.indexOf(".creator-news-banner {"), cssLf.indexOf(".creator-news-banner:hover"));
check("banner centered", bannerBlock.includes("align-self: center"), true);
check("banner compact width", bannerBlock.includes("width: auto") && bannerBlock.includes("max-width: min(920px, 100%)"), true);
check("banner square frame", bannerBlock.includes("border-radius: 0"), true);
check("banner no old rounded radius", !bannerBlock.includes("border-radius: var(--radius"), true);
check("banner emerald right-to-left flowing glow & no diagonal slashes or left bar", HTML.includes("creator-news-watermark") && /linear-gradient\(\s*270deg,/.test(bannerBlock) && bannerBlock.includes("radial-gradient(") && !bannerBlock.includes("108deg") && !bannerBlock.includes("repeating-linear-gradient") && cssLf.includes(".creator-news-banner::after {") && cssLf.includes("@keyframes creatorEmeraldFlow") && cssLf.includes("body:has(> .modal-overlay:not(.hidden)) .creator-news-banner::after") && !cssLf.includes("width: 3px;\n  background: linear-gradient(180deg, #34d399"), true);
check("green accent", CSS.includes("#10b981") && CSS.includes("#059669"), true);
check("CTA square + hover", CSS.includes(".creator-news-cta {") && CSS.includes(".creator-news-cta:hover"), true);
check("tablet full width", /@media \(max-width: 1024px\)[\s\S]*?\.creator-news-banner \{[\s\S]*?width: 100%/.test(CSS), true);
check("mobile compact 2-row grid at 679", /@media \(max-width: 679px\)[\s\S]*?\.creator-news-banner \{[\s\S]*?display: grid/.test(CSS), true);
check("mobile top-right compact CTA", /@media \(max-width: 679px\)[\s\S]*?\.creator-news-cta \{[\s\S]*?grid-column: 3;[\s\S]*?grid-row: 1;[\s\S]*?width: auto/.test(CSS), true);

// ---- rebuild + docs consistency ----
check("build_catalog keeps X link", BUILD.includes('"platform": "x", "url": "https://x.com/RMorXS"'), true);
check("README lists X link", README.includes(X_URL), true);

// ---- cache version ----
check("html cache version", /style\.css\?v=20\d{6}-\d{2}/.test(HTML) && /app\.js\?v=20\d{6}-\d{2}/.test(HTML), true);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
}
main().catch((err) => { console.error(err); process.exit(1); });
