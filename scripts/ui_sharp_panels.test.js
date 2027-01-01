const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const HTML = fs.readFileSync(path.join(ROOT, "public", "index.html"), "utf8");
const MODULES_DIR = path.join(ROOT, "public", "js", "modules");
const APP_CORE = fs.readFileSync(path.join(ROOT, "public", "js", "app.js"), "utf8");
const APP_MODULES = fs.readdirSync(MODULES_DIR)
  .filter((f) => f.endsWith(".js"))
  .sort()
  .map((f) => fs.readFileSync(path.join(MODULES_DIR, f), "utf8"))
  .join("\n");
const APP = APP_CORE + "\n" + APP_MODULES;
const CSS = fs.readFileSync(path.join(ROOT, "public", "css", "style.css"), "utf8");
const GEO = fs.readFileSync(path.join(ROOT, "worker", "src", "geo.js"), "utf8");
const WORKER_TOML = fs.readFileSync(path.join(ROOT, "worker", "wrangler.toml"), "utf8");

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

function slice(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + 1);
  return start >= 0 && end > start ? source.slice(start, end) : "";
}
function radiusValues(block) {
  return [...block.matchAll(/border-radius:\s*([^;]+);/g)].map((m) => m[1].trim());
}
function radiusFree(block) {
  return radiusValues(block).filter((v) => {
    if (/^50%$/.test(v)) return false; // circular status dots are intentional
    return !/^0(?:px|%|r?em)?\s*(?:!important)?$/.test(v);
  });
}

// ---- A. default language fallback = English ----
check("html lang is en", HTML.includes('<html lang="en">'), true);
check("state default lang en", /lang: "en",\s+langMode: "auto",/.test(APP), true);
check("detect fallback en", APP.includes('state.lang = "en";') && APP.includes('els.geoBadge.textContent = "EN";'), true);
check("old JP/KR fallback comments gone", !APP.includes("Default to Korean per requirement") && !APP.includes("Default to Japanese per site preference"), true);
check("i18n dict fallback en", APP.includes("const dict = I18N[state.lang] || I18N.en;"), true);
check("geo.js unknown fallback en", GEO.includes('// Unknown / undetectable IP country defaults to English'), true);
check("geo.js both fallbacks en", (GEO.match(/lang\s*[:=]\s*"en"/g) || []).length >= 3, true);
check("geo.js no kr or jp fallback", !GEO.includes('lang = "kr"') && !GEO.includes('lang: "kr"') && !GEO.includes('lang = "jp"') && !GEO.includes('lang: "jp"'), true);

// ---- B. changelog modal refit (3-tier CNC chamfered HUD + vivid breathing dot) ----
const cl = slice(CSS, ".changelog-modal-card {", "/* ==================== Anchored Exact Cumulative Downloads Popover");
check("changelog block found", cl.length > 500, true);
check("changelog uses unified optical porcelain-glass hud-modal chassis", HTML.includes("modal-card changelog-modal-card hud-modal") && HTML.includes('<div class="hud-stage">') && CSS.includes(".modal-card.hud-modal {") && CSS.includes("0.586 * var(--hud-rim)") && CSS.includes("--hud-lip-bg:") && !CSS.includes("--hud-channel-bg:"), true);
check("changelog vivid breathing dot & radar ping", cl.includes("opacity: 0.26;") && cl.includes("li.is-new-sprites::after") && cl.includes("cdnLedPing 3.2s"), true);
check("changelog date rail grid", cl.includes("grid-template-columns: 56px minmax(0, 1fr)"), true);
check("changelog latest chamfered highlight (no left bar)", cl.includes(".changelog-entry.is-latest::before") && !cl.includes("width: 2px;"), true);
check("changelog custom bullets", cl.includes(".changelog-items li::before"), true);
check("changelog refined close", HTML.includes('close-changelog-modal-btn') && CSS.includes(".hud-close-btn") && CSS.includes("transform: rotate(90deg)"), true);
check("changelog mobile tweak", cl.includes("@media (max-width: 679px)"), true);

const renderBlock = fs.readFileSync(path.join(MODULES_DIR, "changelog.js"), "utf8");
check("renderer date rail", renderBlock.includes('class="cd-md"') && renderBlock.includes('class="cd-y"'), true);
check("renderer latest class & tag", renderBlock.includes("is-latest") && renderBlock.includes("changelog-latest-tag"), true);
check("renderer body wrapper", renderBlock.includes('class="changelog-body"'), true);

// ---- C. downloads popover refit (redesigned 2-zone emerald sprite-stack telemetry card) ----
const dl = slice(CSS, ".downloads-popover {", "/* ==================== System Telemetry HUD");
check("downloads block found", dl.length > 500, true);
check("downloads compact width", dl.includes("width: 212px") && dl.includes(".downloads-popover.hud-theme-emerald {") && dl.includes(".downloads-popover.hud-theme-emerald.is-above {"), true);
check("downloads emerald chamfered frame", HTML.includes("downloads-popover hud-popover hud-theme-emerald") && CSS.includes(".hud-popover.hud-theme-emerald"), true);
check("downloads inner pill removed (hidden only)", dl.includes(".dl-exact-sub {") && dl.includes("display: none !important"), true);
check("downloads redesigned two-zone stage + sprite-stack motif + format pills (no nested box, no left bar)", HTML.includes('class="dl-pop-motif"') && HTML.includes('class="dl-pop-foot"') && HTML.includes('class="dl-pop-formats"') && dl.includes(".dl-pop-readout {") && dl.includes(".dl-pop-foot {") && !dl.includes("border-left: 2.5px solid #10b981"), true);
check("downloads popover removes top close button for cleaner layout", !HTML.includes("close-downloads-modal-btn") && !HTML.includes("dl-pop-close") && !APP.includes("closeDownloadsModalBtn"), true);
check("downloads number size refined", dl.includes("font-size: 1.2rem"), true);
check("downloads counts sprites (张数) across languages", APP.includes('downloadsUnitLabel: "张"') && APP.includes('downloadsModalTitle: "累计下载张数"') && APP.includes('downloadsUnitLabel: "sprites"') && !APP.includes('downloadsModalTitle: "累计下载次数"'), true);
check("exact-sub removed from html", !HTML.includes("downloads-exact-sub"), true);
check("exact-sub removed from js", !APP.includes("downloadsExactSub"), true);

// ---- D. respect twin HUD cards (no left vertical bar, sharp decorated frames) ----
const rb = slice(CSS, ".spotlight-respect-banner {", ".text-btn {");
const rbFrame = slice(CSS, ".spotlight-respect-banner {", ".respect-tag {");
check("respect block found", rb.length > 400, true);
check("respect sharp frame", rbFrame.includes("border-radius: 0 !important"), true);
check("respect frame no rounded leftovers", radiusFree(rbFrame).length, 0);
check("respect tag refined rounded pill (no square dot, no 38px corner bars)", rb.includes(".respect-tag {") && rb.includes("border-radius: 5px;") && rb.includes("border-radius: 50%;") && !CSS.includes("38px 2px") && !CSS.includes("border-left: 2.5px solid #10b981"), true);
check("respect left vertical blue bar removed", !HTML.includes("respect-accent-line") && !rb.includes(".respect-accent-line"), true);
check("respect Schale decorative layers & paint containment", rb.includes("contain: layout paint style;") && rb.includes(".spotlight-respect-banner::before") && !rb.includes(".spotlight-respect-banner::after") && rb.includes(".notice-card-watermark"), true);
check("respect twin side cards in HTML (credit left, AI right)", HTML.includes("notice-card-credit") && HTML.includes("notice-card-ai") && HTML.indexOf("notice-card-credit") < HTML.indexOf("creator-news-banner") && HTML.indexOf("creator-news-banner") < HTML.indexOf("notice-card-ai"), true);

// ---- E. credits / disclaimer modal refit (3-tier CNC HUD + unified desktop/mobile creator cards) ----
const cmBlock = slice(CSS, "/* ==================== Credits / Disclaimer Modal (Dual-Track Chamfered HUD) ====================", "/* ==================== Single-Row Nav (641px - 1200px) ====================");
check("credits block found", cmBlock.length > 1000, true);
check("credits html class", HTML.includes("modal-card credits-modal-card hud-modal"), true);
check("credits crisp rounded policy cards (no left bar, no scroll clip-path lag)", cmBlock.includes(".credits-modal-card .modal-section {") && cmBlock.includes("border-radius: 8px;") && cmBlock.includes("contain: layout paint style;") && !cmBlock.includes("border-left: 2px solid") && !cmBlock.includes("border-left: 2.5px solid"), true);
check("credits unified desktop 2-col & mobile 1-col creator card grid", cmBlock.includes("grid-template-columns: repeat(2, minmax(0, 1fr));") && cmBlock.includes("grid-template-columns: 1fr;"), true);
check("credits clean rounded tabs (no broken clip)", cmBlock.includes(".credits-modal-card .modal-tab") && cmBlock.includes("border-radius: 6px 6px 0 0;"), true);
check("credits tabs not clipped", cmBlock.includes(".credits-modal-card .modal-tabs") && cmBlock.includes("flex-shrink: 0") && cmBlock.includes("min-height: 39px"), true);
check("credits tab inline-flex", cmBlock.includes(".credits-modal-card .modal-tab {") && cmBlock.includes("display: inline-flex"), true);
check("credits body scrolls only", cmBlock.includes(".credits-modal-card .modal-body {") && cmBlock.includes("flex: 1 1 auto") && cmBlock.includes("min-height: 0"), true);
check("credits maintainer clean rounded avatar", cmBlock.includes(".credits-modal-card .maintainer-avatar") && cmBlock.includes("border-radius: 8px;"), true);
check("credits mobile overrides", cmBlock.includes("@media (max-width: 679px)") && cmBlock.includes("@media (max-width: 520px)") && cmBlock.includes(".credits-modal-card .modal-table td {\n    padding: 0;\n    border-bottom: none;\n  }"), true);

// ---- E2. green banner upgraded to emerald HUD ornaments + mobile twin cards merged ----
const cssNormalizedE2 = CSS.replace(/\r\n/g, "\n");
const bannerDesktopSliceE2 = slice(cssNormalizedE2, ".creator-news-banner {", "@media (max-width: 679px)");
const bannerMobileSliceE2 = slice(cssNormalizedE2, "@media (max-width: 679px) {\n  .creator-news-banner {", "/* ==================== Tri-Panel Notices Row");
check("banner emerald flowing right-to-left lower-extended glow across desktop & mobile (zero diagonal slashes, bottom-most stacking)", cssNormalizedE2.includes(".creator-news-banner::before {") && cssNormalizedE2.includes(".creator-news-banner::after {") && cssNormalizedE2.includes("isolation: isolate;") && cssNormalizedE2.includes("z-index: -1;") && cssNormalizedE2.includes(".creator-news-bubble,\n.creator-news-handle,\n.creator-news-cta {\n  position: relative;\n  z-index: 1;\n}") && cssNormalizedE2.includes("@keyframes creatorEmeraldFlow") && bannerDesktopSliceE2.includes("radial-gradient(") && !rb.includes("72deg") && !rb.includes("108deg") && !bannerDesktopSliceE2.includes("108deg") && !bannerMobileSliceE2.includes("108deg") && !bannerMobileSliceE2.includes(".creator-news-banner::after") && cssNormalizedE2.includes(".creator-news-watermark {") && !cssNormalizedE2.includes("width: 3px;\n  background: linear-gradient(180deg, #34d399"), true);
check("mobile merges credit (01) top & AI (02) bottom into one seamless frame", cssNormalizedE2.includes("@media (max-width: 699px)") && cssNormalizedE2.includes(".notices-dock-row .notice-card-credit .notice-hud-code,\n  .notices-dock-row .notice-card-ai .notice-card-head {\n    display: none;\n  }") && cssNormalizedE2.includes(".notices-dock-row .notice-card-credit {\n    margin-top: 9px;"), true);

// ---- E3. spotlight header row & collapse feature completely removed ----
check("spotlight header & collapse removed cleanly", !HTML.includes('class="section-header"') && !HTML.includes('id="toggle-spotlight-btn"') && !HTML.includes('id="spotlight-heading"') && !APP.includes("spotlightCollapsed") && !APP.includes("syncSpotlightCollapseBtn") && !CSS.includes(".section-header {") && !CSS.includes(".spotlight-collapse-btn") && !CSS.includes(".creator-strip.collapsed"), true);

// ---- F. respect banner mobile ergonomics ----
let rbMediaStart = -1;
for (let idx = CSS.indexOf("@media (max-width: 768px) {"); idx !== -1; idx = CSS.indexOf("@media (max-width: 768px) {", idx + 1)) {
  if (CSS.slice(idx, idx + 320).includes(".spotlight-respect-banner")) {
    rbMediaStart = idx;
    break;
  }
}
const rbMobile = rbMediaStart >= 0 ? CSS.slice(rbMediaStart, CSS.indexOf(".text-btn {", rbMediaStart)) : "";
check("mobile respect block found", rbMobile.length > 100, true);
check("mobile respect text left aligned", rbMobile.includes(".respect-text {") && rbMobile.includes("text-align: left;"), true);
check("mobile illegal stays inline", rbMobile.includes(".respect-clause-illegal {") && rbMobile.includes("display: inline"), true);
check("star divider removed", !HTML.includes("respect-divider") && !HTML.includes("✦</span>"), true);
check("mobile watermark scaled cleanly", rbMobile.includes(".notice-card-watermark {") && rbMobile.includes("width: 44px;"), true);

// ---- G. brand UE (attached, normal letter spacing) ----
check("brand UE attached in html & top-nav brand-pill completely removed", HTML.includes('KIVOTOS<span class="brand-ue">UE</span>') && !HTML.includes("brand-pill") && !CSS.includes(".brand-pill") && !APP.includes("brandTag:"), true);
check("brand UE has no special spacing css", !CSS.includes(".brand-ue {"), true);
check("tablet uses desktop nav (no tablet block)", !CSS.includes("Tablet Top Bar Polish"), true);

// ---- H. single-row tablet nav ----
const srStart = CSS.indexOf("/* ==================== Single-Row Nav (641px - 1200px) ====================");
const srEnd = CSS.indexOf("/* ==================== In-App Save Sheet (Refined HUD) ====================", srStart);
const sr = srStart >= 0 ? CSS.slice(srStart, srEnd > srStart ? srEnd : undefined) : "";
check("single-row nav block", sr.length > 500, true);
check("nav one line", sr.includes("flex-wrap: nowrap") && sr.includes("justify-content: flex-end"), true);
check("nav no stretching", !sr.includes("justify-content: space-between"), true);
check("nav compact sizing", sr.includes(".brand-title {") && sr.includes("font-size: 1.22rem") && sr.includes(".cdn-trigger-btn {"), true);
check("nav icon-only below 900", sr.includes("@media (min-width: 641px) and (max-width: 900px)") && sr.includes(".nav-upstream span {"), true);

// ---- I. in-app only helpers + refined save sheet ----
check("mobile tip gated by in-app", APP.includes("function syncMobileInAppTip()") && APP.includes('tip.classList.toggle("hidden", !isInAppWebView())'), true);
check("mobile tip sync called", APP.includes("syncMobileInAppTip();"), true);
check("toast save button removed", !HTML.includes("toast-save-sheet-btn") && !APP.includes("toastSaveSheetBtn"), true);
check("normal downloads stay direct", APP.includes("triggerDownload(blob, filename);"), true);
check("save sheet only in-app", APP.includes("openSaveSheetModal(entry, { isInApp: true })") && !APP.includes("openSaveSheetModal(state.lastSavedEntry"), true);

const ssStart = CSS.indexOf("/* ==================== In-App Save Sheet (Refined HUD) ====================");
const ssEndMarker = "/* Inspector pane: remove the top-right corner tick decoration. */";
const ssEnd = CSS.indexOf(ssEndMarker, ssStart);
const ss = ssStart >= 0 ? CSS.slice(ssStart, ssEnd > ssStart ? ssEnd : undefined) : "";
check("save sheet HUD block", ss.length > 1000, true);
check("save sheet uses 3-tier CNC modal frame", HTML.includes("modal-card save-sheet-card hud-modal") && ss.includes(".save-sheet-card .save-sheet-stage"), true);
check("save sheet continuous chamfered warning block (no left bar)", ss.includes(".save-sheet-card .save-inapp-banner") && ss.includes("clip-path: polygon(") && !ss.includes("border-left: 3px solid #dc2626"), true);
check("save sheet refined rounded actions", ss.includes(".save-sheet-card .save-sheet-actions .cta-btn") && ss.includes("border-radius: 7px;"), true);
check("save sheet mobile full-width actions", ss.includes("@media (max-width: 679px)") && ss.includes("flex: 1 1 100%"), true);
check("save sheet warning grid", CSS.includes(".save-sheet-card .save-inapp-banner") && CSS.includes("grid-template-columns: minmax(0, 1fr) auto"), true);

// ---- I2. download credit toast removed + confetti performance guards ----
check("download credit toast completely removed", !HTML.includes('id="credit-toast"') && !APP.includes("showCreditToast") && !APP.includes("creditToast") && !CSS.includes(".credit-toast"), true);
check("confetti mobile budget", APP.includes("vw < 640 ? 36 : vw <= 1024 ? 50 : 88"), true);
check("confetti mobile fps cap", APP.includes("ts - lastTs < 20"), true);
check("confetti stars desktop only", APP.includes("star: vw > 1024 && i % 5 === 0"), true);

// ---- J. cache version + CSS integrity guard ----
const braceBalance = (CSS.match(/{/g) || []).length - (CSS.match(/}/g) || []).length;
check("inspector corner tick removed", CSS.includes(".inspector-pane.hud-frame::after") && /\.inspector-pane\.hud-frame::after \{[^}]*display: none/.test(CSS), true);
check("r2 retired from fallback", APP.includes('const RETIRED_CDN_TIERS = new Set(["r2"])') && APP.includes("const AUTO_FALLBACK_TIERS = AUTO_CDN_TIERS.filter"), true);
check("fallback engine uses active list", APP.includes("return AUTO_FALLBACK_TIERS[Math.min(state.autoTierIdx, AUTO_FALLBACK_TIERS.length - 1)];"), true);
check("cdn console still shows 6 tiers", APP.includes("els.cdnTierList.innerHTML = AUTO_CDN_TIERS.map"), true);
check("r2 row uses unavailable state", APP.includes("const retired = RETIRED_CDN_TIERS.has(tier);") && APP.includes("const isDown = health === \"down\" || retired;") && !APP.includes("isR2Locked"), true);
check("r2 never probed by console", APP.includes("// The retired r2.dev tier is intentionally never probed: it stays locked."), true);
check("footer gap tightened", CSS.includes("padding: 18px 22px 24px;") && CSS.includes("margin: 0 auto 16px;"), true);
check("telemetry rtt thresholds tightened", APP.includes("TELEMETRY_RTT_OK_MS = 250") && APP.includes("TELEMETRY_RTT_WARN_MS = 800"), true);
check("cdn hard-down wiring", APP.includes("cdnChainDown: Boolean(state.cdnChainDown)") && APP.includes("allTiersDown: tierStates.every"), true);
check("retired tier not manually selectable", APP.includes("const retired = RETIRED_CDN_TIERS.has(tier);") && APP.includes("if (isDown || retired)"), true);
check("downloads POST origin guard", APP.includes("Origin not allowed") === false && (function(){ const d=fs.readFileSync(path.join(ROOT,"worker","src","downloads.js"),"utf8").replace(/\r\n/g,"\n"); const c=fs.readFileSync(path.join(ROOT,"worker","src","cors.js"),"utf8").replace(/\r\n/g,"\n"); return c.includes("export function isAuthorizedOrigin") && d.includes("function isPostRateLimited(") && d.includes("MAX_POSTS_PER_IP_WINDOW = 60") && d.includes('"Invalid delta"'); })(), true);
check("css braces balanced", braceBalance, 0);
check("css no glued selectors ({.)", (CSS.match(/\{\./g) || []).length, 0);
check("css no glued selectors (}.)", (CSS.match(/\}\./g) || []).length, 0);
check("respect text left aligned", rb.includes("text-align: left;") && !rb.includes("text-align: center;"), true);
check("notices row tri-panel on desktop (Credit Left | Green X Center | AI Right)", HTML.includes('class="notices-dock-row"') && HTML.includes('class="creator-news-avatar"') && HTML.includes('class="creator-news-bubble"') && CSS.includes(".notices-dock-row .creator-news-body") && CSS.includes("display: contents;") && CSS.includes("grid-template-columns: minmax(0, 1fr) clamp(416px, 32vw, 466px) minmax(0, 1fr);") && CSS.includes(".notices-dock-row .notice-card-credit") && CSS.includes(".notices-dock-row .notice-card-ai") && !/creatorNewsTitle:[^\n]*(\(Twitter\)|（推特）)/.test(APP) && !HTML.includes("开通 X（推特）"), true);
check("NEW badge continuously flashes green light", CSS.includes("@keyframes creatorNewBadgeGlow") && CSS.includes("animation: creatorNewBadgeGlow") && /\.creator-news-badge::after\s*\{[\s\S]*?will-change:\s*opacity/.test(CSS), true);
check("hero heading uses refined lighter weight & luminous cerulean ink (not heavy black bold), subtle blue hero-unofficial, Scheme A single-line ellipsis stats strip (no 社区/community) + concise statement & matching baby-sky Bug Feedback triad capsule (non-link wrapper with matched whole-capsule hover, unframed GPU-composited masked glossy blue bird, floating hairline + borderless frosted-mist solid paper-plane trigger, distortion-free memoized responsive chips)", CSS.includes(".hero-unofficial {") && !CSS.includes("@keyframes unofficialShimmer") && APP.includes("function formatHeroTitle(") && HTML.includes('class="hero-unofficial"') && HTML.includes('class="hero-stats-strip"') && HTML.includes('class="hero-stat-val"') && /\.hero-heading \{[^}]*font-weight:\s*600;[^}]*color:\s*#1c447c;/.test(CSS) && /\.hero-stats-strip \{[^}]*white-space:\s*nowrap;[^}]*overflow:\s*hidden;[^}]*text-overflow:\s*ellipsis;/.test(CSS) && APP.includes('heroStatArtists: "位画师"') && APP.includes('heroStatArtists: "artists"') && !APP.includes('heroStatArtists: "位社区画师"') && !CSS.includes(".hero-num {") && !APP.includes("formatHeroDescWithNums") && HTML.includes('<div class="hero-mini-chip is-feedback" id="hero-feedback-chip">') && !HTML.includes('class="hero-fb-bird-wrap"') && HTML.includes('<span class="hero-fb-bird" aria-hidden="true"></span>') && CSS.includes(".hero-fb-bird::after {") && HTML.includes('class="hero-fb-sep"') && HTML.includes('class="hero-fb-go-btn" id="hero-feedback-link"') && CSS.includes(".hero-mini-chip.is-feedback:hover {") && CSS.includes("@keyframes fbBirdSheen") && CSS.includes("@keyframes fbCapsuleSheen") && !CSS.includes("feedbackWholeWhiteFlash") && APP.includes("function fitHeroMetaChips(") && APP.includes("lastHeroChipsFitKey") && APP.includes('heroFeedbackText: "反馈Bug"'), true);
check("official disclaimer expanded cleanly", APP.includes("任何官方知识产权") && APP.includes("unofficial fan-made derivatives crafted by community artists"), true);
check("version 20270102-06 with ES modulepreload", HTML.includes("style.css?v=20270102-06") && HTML.includes('type="module" src="js/app.js?v=20270102-06"') && HTML.includes('rel="modulepreload" href="js/modules/i18n.js?v=20270102-06"') && HTML.includes('rel="modulepreload" href="js/modules/telemetry.js?v=20270102-06"'), true);
check("CTA omits awkward plus glyph, hides handle on mobile, caps tablet width", !HTML.includes("creator-cta-plus") && CSS.includes("max-width: min(560px, 100%)") && CSS.includes("width: fit-content;") && /@media \(max-width: 679px\)[\s\S]*?\.creator-news-handle \{\s*display: none;\s*\}/.test(CSS.replace(/\r\n/g, "\n")), true);
check("X copy renders official X glyph SVG and omits 与差分更新", HTML.includes('class="x-brand-glyph"') && HTML.includes("@RMorXS") && APP.includes("function formatXBrandHtml(") && !HTML.includes("与差分更新") && !APP.includes("与差分更新") && !APP.includes("與差分更新"), true);
check("telemetry error/warn dots flash asynchronously", CSS.includes(".hud-dot.is-db.is-error") && CSS.includes("animation-delay: 0.13s;") && CSS.includes("animation-delay: 0.21s;") && !CSS.includes("dotFlashFast 0.32s ease-in-out infinite !important"), true);
check("heroDesc includes basically-no-official wording", APP.includes("基本上不含外观完全一致的官方原版素材") && HTML.includes("essentially no raw official assets identical in appearance"), true);
check("spotlight credit notes more formal public submissions", APP.includes("若将这些图片用于较正式的公开投稿") && APP.includes("more formal public submissions"), true);
check("hero-fan-note green highlight removed", !CSS.includes(".hero-fan-note") && !HTML.includes("hero-fan-note") && !APP.includes("hero-fan-note"), true);
check("parenthetical official-appearance caveats removed", !HTML.includes("accidentally slipped in") && !APP.includes("有可能不小心混入个别和官方的外观一致的图片") && !APP.includes("accidentally slipped in during curation"), true);
check("updated 69,986 sprite count across UI", HTML.includes("69,986") && !HTML.includes("69,298") && !HTML.includes("69,299") && !HTML.includes("68,406") && !HTML.includes("68,448") && !HTML.includes("68,459") && !HTML.includes("68,670") && !APP.slice(0, APP.indexOf("const CHANGELOG_ENTRIES")).includes("69,298") && !APP.slice(0, APP.indexOf("const CHANGELOG_ENTRIES")).includes("68,406") && !APP.slice(0, APP.indexOf("const CHANGELOG_ENTRIES")).includes("68,448") && !APP.slice(0, APP.indexOf("const CHANGELOG_ENTRIES")).includes("68,459") && !APP.slice(0, APP.indexOf("const CHANGELOG_ENTRIES")).includes("68,670"), true);
const cdnMetaSrc = fs.readFileSync(path.join(MODULES_DIR, "cdn-meta.js"), "utf8");
const cdnLockedLines = APP.match(/cdnLockedBanner:\s*"[^"]*"/g) || [];
check("no visible R2 label in UI text", !HTML.includes("R2") && !/\bR2\b/.test(cdnMetaSrc) && cdnLockedLines.length === 6 && cdnLockedLines.every((l) => !/\bR2\b/.test(l) && l.includes("???")), true);
check("cdn redacted question marks styled red", APP.includes("function formatCdnRedactedHtml(") && CSS.includes(".cdn-redacted-q {") && /\.cdn-redacted-q\s*\{[^}]*color:\s*#dc2626/.test(CSS), true);
check("cdn route manual tip in html & css (chamfered, no left bar)", HTML.includes('class="cdn-route-footer-tip"') && HTML.includes('data-i18n="cdnRouteManualTip"') && CSS.includes(".cdn-route-footer-tip {") && !CSS.includes("border-left: 3px solid var(--azure);") && !HTML.includes("telemetry-switch-route-btn"), true);
check("all 7 overlays upgraded to dual-track chamfered HUD with dynamic CDN tier accents & zero single-side bars", HTML.includes("modal-card credits-modal-card hud-modal") && HTML.includes("modal-card save-sheet-card hud-modal") && HTML.includes("modal-card dl-confirm-card hud-modal") && HTML.includes("modal-card cdn-route-card hud-modal") && HTML.includes("modal-card changelog-modal-card hud-modal") && HTML.includes("downloads-popover hud-popover hud-theme-emerald") && HTML.includes("net-status-popover hud-popover") && APP.includes("els.cdnRouteCard") && CSS.includes("--cdn-accent: var(--tier-accent") && !CSS.includes("border-top: 2.5px solid var(--azure)") && !CSS.includes("border-left: 2.5px solid #00aeef"), true);
check("cdn route manual tip i18n 6 langs", (APP.match(/cdnRouteManualTip:/g) || []).length === 6, true);
check("no quota wording in UI", ["quota", "额度", "額度", "无限额", "無限額", "永不受限", "No limits", "制限なし", "무제한", "1,000 万", "10M/mo"].every((k) => !APP.includes(k)), true);
check("auto language uses browser navigator.languages with zero startup geo fetch", APP.includes("function detectBrowserLanguage(") && APP.includes("navigator.languages") && !APP.includes('fetch("/cdn-cgi/trace"') && !APP.includes('apiUrl("/api/geo")'), true);
check("429 rate-limit does not condemn tier", APP.includes("err.status !== 429") && APP.includes("resp.status !== 429"), true);
check("batch ZIP pacer wired", APP.includes("function createBatchPacer(") && APP.includes("await paceBatchFetch();"), true);
check("frontend points prod API to ba-api custom domain", APP.includes('https://ba-api.somethingnicehere.com') && APP.includes("function apiUrl(path)"), true);
check("worker disables workers.dev & previews", WORKER_TOML.includes("workers_dev = false") && WORKER_TOML.includes("preview_urls = false") && WORKER_TOML.includes("ba-api.somethingnicehere.com"), true);
check("pages functions dir removed for pure static", !fs.existsSync(path.join(ROOT, "functions")), true);
const cssLf = CSS.replace(/\r\n/g, "\n");
const dotPulseBlock = cssLf.slice(cssLf.indexOf("@keyframes dotPulse1"), cssLf.indexOf('/* "挂了变红'));
const badgeGlowBlock = (cssLf.match(/@keyframes creatorNewBadgeGlow \{[\s\S]*?\n\}/) || [""])[0];
check("desktop infinite pulses animate opacity only (no box-shadow repaint)", dotPulseBlock.length > 0 && badgeGlowBlock.length > 0 && !dotPulseBlock.includes("box-shadow") && !badgeGlowBlock.includes("box-shadow") && cssLf.includes("translate3d(-130%, 0, 0)"), true);
check("unified filter dock: 2 English sort options (Count ↓ / A-Z), no CharID, short search placeholder, inline avatar creator token, alternating single-number counter", !HTML.includes('data-sort="cid"') && HTML.includes('<span>Count</span>') && HTML.includes('class="sort-dir-icon"') && HTML.includes('>A-Z</button>') && HTML.includes('class="sort-seg-thumb"') && HTML.includes('class="search-icon-badge"') && HTML.includes('id="filter-school-zone"') && HTML.includes('id="active-creator-avatar"') && HTML.includes('id="roster-count-a"') && HTML.includes('id="roster-count-b"') && HTML.includes('class="rb-bezel"') && !HTML.includes('class="rb-dot"') && !HTML.includes("Search Yuuka") && !APP.includes("搜索 优香") && APP.includes("function updateRosterCountBadge("), true);
check("inspector header & single-row creator/set docks refined (no cid/subnames/scroll-cue/creator-links/set-or-zip counts, HUD close button)", !HTML.includes('id="insp-cid"') && !HTML.includes('id="insp-subnames"') && !HTML.includes('id="artist-scroll-cue"') && !HTML.includes('class="insp-accent-pill"') && HTML.includes('class="close-sheet-btn"') && HTML.includes('class="ctrl-inline-sep"') && !APP.includes('title="Homepage"') && !APP.includes('t("setsLabel")} (${sets.length})') && !APP.includes('t("downloadSetZip")} (${'), true);
check("cards drop dead preserve-3d and gain paint containment", !cssLf.includes("transform-style: preserve-3d") && /\.thumb-viewport \{[\s\S]*?contain: layout paint style;/.test(cssLf) && /\.char-card \{[\s\S]*?contain: layout paint style;/.test(cssLf), true);
check("desktop omits mobile marquee clones & batches scroll affordances", APP.includes("creatorMobileMq && creatorMobileMq.matches") && APP.includes("let hScrollRefreshRaf = 0;") && APP.includes("ch._searchText = ["), true);
check("creator news head aligns with bubble across breakpoints", /\.creator-news-head \{[^}]*margin-left:\s*5px;/.test(cssLf) && /@media \(max-width:\s*1024px\)[\s\S]*?\.creator-news-head \{[^}]*margin-left:\s*4px;/.test(cssLf) && /\.notices-dock-row \.creator-news-head \{[^}]*margin-left:\s*4px;/.test(cssLf) && cssLf.includes("gap: 3px 9px;") && cssLf.includes("grid-template-rows: auto auto;"), true);
check("honor wall and changelog render official X brand SVG", APP.includes("function platformLabelHtml(plat)") && APP.includes('if (plat === "x") return X_BRAND_SVG;') && APP.includes("platformLabelHtml(l.platform)") && APP.includes("formatXBrandHtml(item.text)") && CSS.includes(".plat-x .x-brand-glyph") && CSS.includes(".creator-home-link .x-brand-glyph"), true);
check("creator card internals polished and aliases drop platform labels", APP.includes('class="creator-card-sparkles"') && APP.includes('class="creator-vip-sparkles-bl"') && APP.includes('class="creator-former-tag"') && APP.includes('class="creator-stat-pill"') && APP.includes("PLAT_ICON_SVGS") && !APP.includes('class="named-tag"') && CSS.includes(".creator-card.creator-vip-gold .creator-bottom::before") && !CSS.includes(".plat-bilibili::before") && JSON.parse(fs.readFileSync(path.join(ROOT, "public", "data", "catalog.json"), "utf8")).creators.every((c) => !/^(Tieba|X|Bilibili):/i.test(c.formerName || "") && !/Tieba:/i.test(c.formerName || "")), true);
check("narrow pill wraps tail cleanly & centers both lines", APP.includes("function formatNonCommercialHtml(") && HTML.includes('class="hero-nc-tail"') && CSS.includes(".hero-nc-tail {") && cssLf.includes("white-space: nowrap;") && /\.hero-nc-body\s*\{[\s\S]*?justify-content:\s*center;[\s\S]*?text-align:\s*center;/.test(cssLf), true);
check("school pills single row globally with refined active state & compositor-safe blink", /^\.school-pills-grid\s*\{[^}]*flex-wrap:\s*nowrap;/m.test(cssLf) && /^\.school-pill\s*\{[^}]*flex:\s*0 0 auto;/m.test(cssLf) && /\.school-pill\.active\s*\{[^}]*background:\s*linear-gradient\(180deg,\s*#f3f9ff 0%,\s*#e1f0ff 100%\)/.test(cssLf) && !cssLf.includes("linear-gradient(160deg, #27c3ff 0%, #128afa 60%, #0b71dc 100%)") && APP.includes("function syncActiveSchoolPill()"), true);
check("spotlight removes swipe pill & redundant clear-creator button, desktop drag-scroll for school/creator/set bars & Ctrl shortcuts do not hijack copy", !HTML.includes("swipe-hint-pill") && !CSS.includes(".swipe-hint-pill") && !HTML.includes('id="clear-creator-filter"') && !APP.includes("els.clearCreatorFilter") && !APP.includes("clearCreatorFilter:") && APP.includes('track.id === "school-pills"') && APP.includes('track.id === "insp-creator-tabs"') && APP.includes('track.id === "insp-set-pills"') && APP.includes("suppressClickUntil") && APP.includes("if (e.ctrlKey || e.metaKey || e.altKey) {") && CSS.includes("@keyframes hudGlowPulse"), true);
check("all onboarding hint bubbles removed, compact two-band student nameplate, desktop inspector zero outer scrollbar, unified footer & on-demand school drag listeners", !HTML.includes('class="hint-dot"') && !HTML.includes('id="creator-hint-bubble"') && !HTML.includes('id="sets-hint-bubble"') && !CSS.includes(".hint-bubble") && !CSS.includes(".hint-dot") && !APP.includes("runInspectorGuideSequence") && !APP.includes("dismissCreatorBubble") && !APP.includes("dismissSetsBubble") && APP.includes('class="char-meta"') && APP.includes('class="char-meta-sub-band"') && !APP.includes('char-meta-wm') && !APP.includes('char-club-tag') && !APP.includes("localizeGroup(set.group)} #") && !CSS.includes("overflow-y: auto;\n  }\n}\n\n.sheet-handle-bar") && HTML.includes('class="footer-chip-btn"') && APP.includes('window.removeEventListener("mousemove", onMouseMove)') && APP.includes("if (w === nextW && h === nextH) return;"), true);
check("UI copy accurately describes lossless PNG instead of transparent PNG", ["transparent PNG", "Transparent Checkerboard", "无损转透明", "保留透明背景", "透過PNG", "透過 PNG", "투명 PNG"].every((s) => !HTML.includes(s) && !APP.includes(s)), true);
const i18nSrc = fs.readFileSync(path.join(MODULES_DIR, "i18n.js"), "utf8");
const i18nObjMatch = i18nSrc.match(/export const I18N = (\{[\s\S]*?\n\});/);
const i18nObj = i18nObjMatch ? new Function("return " + i18nObjMatch[1])() : null;
const enKeys = i18nObj ? Object.keys(i18nObj.en) : [];
const idMissingKeys = i18nObj && i18nObj.id ? enKeys.filter((k) => !(k in i18nObj.id) || !String(i18nObj.id[k]).trim()) : ["MISSING_I18N_ID"];
const CATALOG_UTILS = fs.readFileSync(path.join(__dirname, "catalog_utils.py"), "utf8");
const idPlaceholderMismatch = i18nObj && i18nObj.id
  ? enKeys.filter((k) => {
      const enPh = (String(i18nObj.en[k] || "").match(/\{[^}]+\}/g) || []).sort().join(",");
      const idPh = (String(i18nObj.id[k] || "").match(/\{[^}]+\}/g) || []).sort().join(",");
      return enPh !== idPh;
    })
  : ["MISSING_I18N_ID"];
check("Indonesian i18n complete, unambiguous & wired with auto-detection", idMissingKeys.length === 0 && idPlaceholderMismatch.length === 0 && HTML.includes('<option value="id">Indonesia</option>') && HTML.includes('data-mtab="id"') && APP.includes('ID: "id"') && GEO.includes('ID: "id"') && CATALOG_UTILS.includes('"ID": "id"') && APP.includes("Tidak Resmi") && APP.includes("dilarang dijual kembali") && APP.includes("digambar dari nol") && !APP.includes("digambar ulang") && !APP.includes("Keranjang") && !APP.includes("pencarian 6 bahasa") && !APP.includes("支持 6 语搜索"), true);
const blueakaSize = fs.statSync(path.join(ROOT, "public", "assets", "fonts", "Blueaka.woff2")).size;
check("desktop scroll & load performance guards (subset font, font preload, lazy fflate, date-gated xmas, no sticky nav blur, scroll pause)", blueakaSize < 80 * 1024 && HTML.includes('<link rel="preload" href="assets/fonts/Blueaka.woff2" as="font" type="font/woff2" crossorigin />') && HTML.includes('<link rel="preload" href="data/catalog.json" as="fetch" crossorigin />') && !HTML.includes("vendor/fflate.min.js") && APP.includes("function ensureFflate()") && HTML.includes("js/seasonal/christmas-loader.js?v=20270102-06") && APP.includes("function initPageScrollGuard()") && APP.includes("state.isPageScrolling") && cssLf.includes("contain-intrinsic-size: auto 165px auto 215px;") && !cssLf.includes("animation: cardReveal 0.36s") && !cssLf.includes("filter: blur(1px)") && !cssLf.includes("background-position: 200% 0") && /\.top-nav\.glass-panel\s*\{\s*background:[^}]*contain: layout style;\s*\}/.test(cssLf), true);
check("CDN zero-scrollbar detail bay, pause/cancel set ZIP, single-canvas fixed-lattice halftone dot-tide with tier speed scaling, mobile modal centering & zero-flash guards, search/school/scrollbar/inapp-tip/badge/sheet polish, shortened Usage Notice title, and HD 6s-delayed gradual-intro Christmas sprites", CSS.includes("height: 368px;") && CSS.includes(".cdn-dot-canvas {") && APP.includes("function startCdnDotTide(") && APP.includes("function stopCdnDotTide()") && APP.includes("CDN_TIDE_CONFIG") && !APP.includes("cdn-dot-tide-svg") && !/\.cdn-detail-panel\s*\{[^}]*overflow-y:\s*auto/.test(CSS) && !CSS.includes(".result-badge::before") && CSS.includes("height: 100dvh;") && HTML.includes('id="cancel-set-zip-btn"') && APP.includes("function cancelActiveSetZip()") && APP.includes("waitIfPaused()") && CSS.includes(".modal-card.hud-modal::before {") && CSS.includes("filter: none !important;") && CSS.includes("body:has(> .modal-overlay:not(.hidden))") && !CSS.includes(".page-shell *") && CSS.includes("::-webkit-search-cancel-button") && CSS.includes("@supports not selector(::-webkit-scrollbar)") && CSS.includes("*::-webkit-scrollbar-button") && !HTML.includes('<kbd class="kbd-hint">/</kbd>') && HTML.includes('circle cx="12" cy="7.8" r="1.25"') && APP.includes('artistLabel: "作者"') && APP.includes('setsLabel: "分类"') && APP.includes('setsLabel: "Type"') && !APP.includes('setsLabel: "Expression Sets"') && !APP.includes('setsLabel: "表情セット"') && !APP.includes('setsLabel: "표정 세트"') && !APP.includes('setsLabel: "Set Ekspresi"') && APP.includes('<span class="set-pill-idx">${idx + 1}</span><span class="set-pill-count">${s.count}</span>') && APP.includes('data-set-group="${escapeHtmlText(s.group)}"') && APP.includes('vipShareLine: "全站约 {pct}% 图片"') && APP.includes('class="cdn-tier-fx"') && !HTML.includes("使用须知与版权确认") && !APP.includes("使用须知与版权确认") && APP.includes('dlConfirmTitle: "使用须知"') && fs.readFileSync(path.join(ROOT, "public", "js", "seasonal", "christmas-sprites.js"), "utf8").includes("const S = 192;") && fs.readFileSync(path.join(ROOT, "public", "js", "seasonal", "christmas-fx.js"), "utf8").includes("itemsStartSec: 5.5") && fs.readFileSync(path.join(ROOT, "public", "js", "seasonal", "christmas-fx.js"), "utf8").includes("startDelayMs: 6000"), true);

check("2|1+3 inspector console, mood filter removed, Set ZIP in action dock (pause hides icon & label), short PNG/WebP button, snug Student ID Card + detached right-aligned Credit/Count aside, layered edge-to-edge mobile top header + hardware Back support, restored mobile scroll arrows, full mobile Select All label, tightened filter-workbench gap, balanced CDN pill & Dec 31 birthday hat wired", HTML.includes('class="inspector-console"') && HTML.includes('id="insp-deck-zone"') && HTML.includes('id="insp-deck-main"') && HTML.includes('id="insp-preview-zone"') && HTML.includes('id="sheet-back-btn"') && HTML.includes('class="sheet-top-crest"') && HTML.includes('class="insp-identity-card"') && HTML.includes('class="insp-card-ornament"') && HTML.includes('class="insp-head-aside"') && HTML.includes('class="insp-avatar-frame"') && HTML.includes('class="insp-avatar-spark"') && !HTML.includes('class="insp-head-vignette"') && !HTML.includes('class="deck-halo-ornament"') && !HTML.includes('id="mood-picker-btn"') && !HTML.includes('id="mood-drum-popover"') && !APP.includes("initMoodDrum") && !CSS.includes(".mood-drum-popover") && HTML.indexOf('id="deck-action-bar"') < HTML.indexOf('id="download-set-zip-btn"') && HTML.includes('class="set-zip-dl-svg"') && CSS.includes(".set-zip-btn.is-zip-paused .set-zip-dl-svg {") && APP.includes('? `▶ ${done}/${total}`') && APP.includes("els.downloadSingleLabel.textContent = fmt;") && APP.includes("kivotosSheet: true") && APP.includes('window.addEventListener("popstate"') && !HTML.includes("insp-zone-crown") && !HTML.includes("vf-corner") && !HTML.includes("select-current-btn") && !HTML.includes("autoplay-btn") && !HTML.includes("prev-sprite-btn") && APP.includes('class="thumb-check-svg"') && CSS.includes("@keyframes thumbCheckPop") && CSS.includes("@keyframes crystalTabSheen") && CSS.includes(".filter-bar + .workbench {") && CSS.includes(".insp-identity-card {") && CSS.includes(".insp-head-aside {") && CSS.includes(".sheet-top-bar::before {") && !CSS.includes(".ctrl-scroll-wrap .h-scroll-arrow {\n    display: none") && !/\n  \.action-sel-label \{\n    display: none;/.test(cssLf) && !HTML.includes("thumb-splitter-bar") && !HTML.includes("zoom-controls") && !HTML.includes("bg-swatch") && !HTML.includes("copy-png-btn") && !HTML.includes("label-filter-input") && !HTML.includes("emotion-bar") && cssLf.includes("scrollbar-gutter: stable both-edges;") && cssLf.includes("aspect-ratio: 1 / 1;") && cssLf.includes('"deck    preview"') && /\.cdn-trigger-btn \{[^}]*font-weight: 600;/.test(cssLf) && !cssLf.includes(".cdn-tech-bars {\n    display: none;") && APP.includes("vOffsetX") && HTML.includes('class="h-scroll-chevron"') && CSS.includes("@keyframes ctrlHintPillWave") && CSS.includes("@keyframes ctrlHintSheen") && CSS.includes("@keyframes ctrlPeekGlide") && CSS.includes(".h-scroll-track.is-peeking > * {") && !CSS.includes(".creator-tab.is-hint-shimmer") && APP.includes("function scheduleMobileCtrlGuide()") && APP.includes("function runTrackPeekBounce(") && APP.includes("function triggerMobileSetShimmer(") && HTML.includes("js/seasonal/rm-birthday.js?v=20270102-06") && fs.readFileSync(path.join(ROOT, "public", "js", "seasonal", "rm-birthday.js"), "utf8").includes("now.getDate() === 31") && fs.readFileSync(path.join(ROOT, "public", "js", "modules", "celebration.js"), "utf8").includes("export function launchCardConfetti("), true);
check("hero heading removes left blue bar & top-right corner bracket, adds frameless KIVOTOS UE kicker & continuous underline, hero-unofficial avoids text-shadow ghosting, mobile keeps copy-credit icon, default landing is GSC-President #177 with top scrollbar, thumb cards refined, and inspector count badge removes blue diamond dot", HTML.includes('class="hero-kicker"') && HTML.includes('>UE</span>') && !HTML.includes("SCHALE ARCHIVE") && CSS.includes(".hero-banner.hud-frame::after {\n  display: none;\n}") && /\.hero-heading \{[^}]*border-left: none;/.test(cssLf) && !/\.hero-heading \{[^}]*text-shadow:/.test(cssLf) && /\.hero-unofficial \{[^}]*text-shadow: none;/.test(cssLf) && CSS.includes(".hero-heading::after {") && CSS.includes(".thumb-caption::after {") && !CSS.includes(".insp-head-aside .insp-credit-btn .icon-pill-svg {\n    display: none;") && APP.includes('selectCharacter(defaultCid, false, { creatorTab: "CFID_6", setIdx: 0, spriteIdx: 177 })') && !CSS.includes(".insp-count-badge::before"), true);

const gachaSrc = fs.readFileSync(path.join(MODULES_DIR, "gacha-mini.js"), "utf8");
check("desktop/compact mini BA 10-pull gacha simulator wired at right edge of inspector-head whenever real freeSpace allows (desktop, tablets & foldables) & swapped cleanly into left slot via sharp zero-radius clean Recruit toggle when compact/mobile, single elevated porcelain card (6px subtle radius, no double frame), airy centered envelope cover (no pyroxene), own-color pulsing sign pad (paused when tucked/closed), uninteractive portrait 2x5 dossiers auto-advancing to single-button results (with 3★ hover/tap active-sprite mini frame) & light 2-button reward overlay with crisp golden dots title, official 3%/18.5%/78.5% + 10th-slot 3%/97% rates", HTML.indexOf('class="insp-identity-card"') < HTML.indexOf('class="insp-head-aside"') && HTML.indexOf('class="insp-head-aside"') < HTML.indexOf('id="insp-gacha-box"') && HTML.includes('id="insp-gacha-toggle-btn"') && APP.includes("gacha-mini.js?v=") && APP.includes("syncGachaVisibility") && APP.includes("setGachaSwapped") && APP.includes("const freeSpace = headW - idNaturalW - asideW - headGap * 2;") && APP.includes("getActiveSpriteUrl") && gachaSrc.includes("rollBlueArchiveTenPull") && gachaSrc.includes("r < 0.03") && gachaSrc.includes("r < 0.215") && gachaSrc.includes("results[9] = rng() < 0.03 ? 3 : 2") && !gachaSrc.includes("gacha-pyro-svg") && !gachaSrc.includes("gacha-sign-nib") && !gachaSrc.includes("gacha-sign-star") && !cssLf.includes(".gacha-sign-star") && !gachaSrc.includes("gacha-bezel-corners") && !gachaSrc.includes("gacha-rew-head") && gachaSrc.includes("gacha-rew-dots") && !gachaSrc.includes("is-move") && gachaSrc.includes("gacha-stage-dossiers") && gachaSrc.includes("gacha-r3-popover") && gachaSrc.includes('data-action="skip"') && gachaSrc.includes('data-action="to-reward"') && gachaSrc.includes('data-action="ok"') && gachaSrc.includes('data-action="repull"') && cssLf.includes(".insp-gacha-box {") && cssLf.includes(".insp-gacha-toggle-btn {") && !cssLf.includes(".insp-gacha-toggle-btn::before") && cssLf.includes("border-radius: 0 !important;") && cssLf.includes(".inspector-head.is-gacha-compact.is-gacha-swapped .insp-identity-card {") && cssLf.includes(".inspector-head.is-gacha-compact.is-gacha-swapped .insp-gacha-box {") && cssLf.includes("border-radius: 6px;") && cssLf.includes(".gacha-r3-popover {") && cssLf.includes(".gacha-rew-dots {") && cssLf.includes("grid-template-columns: repeat(5, 15px);") && cssLf.includes("grid-template-rows: repeat(2, 19px);") && cssLf.includes("body:has(> .modal-overlay:not(.hidden)) .gacha-sign-pad::before") && cssLf.includes("#inspector-head.is-gacha-compact:not(.is-gacha-swapped) .gacha-sign-pad::before") && cssLf.includes(".inspector-pane:not(.sheet-open) .gacha-sign-pad::before"), true);
check("audit guards: top-of-grid initial render, cached virtual padding, modal-aware Back history & breakpoint cleanup, unclipped heart ring, single-line auto-fit hero heading, true centered mobile top crest & tightened mobile spotlight vertical spacing", APP.includes("function refreshVirtualPaddingCache()") && APP.replace(/\r\n/g, "\n").includes("renderVirtualGrid(true);\n    updateStageSprite(state.activeSpriteIdx, false, false);") && APP.includes("pendingSheetHistoryBacks") && APP.includes("closeTopmostOverlayModal()") && APP.includes("onSheetBreakpointChange") && APP.includes("function fitHeroHeading()") && HTML.includes('class="hero-heading-inner"') && CSS.includes("container-type: inline-size;") && CSS.includes("text-size-adjust: 100%;") && /\.hero-heading \{[^}]*white-space: nowrap;/.test(cssLf) && /\.hero-main \{[^}]*min-width: 0;/.test(cssLf) && /\.sheet-top-bar \{[^}]*grid-template-columns: 1fr auto 1fr;/.test(cssLf) && cssLf.includes(".spotlight-section {\n    margin: -5px 0 -6px;\n  }") && !/\.insp-preview-zone \{[^}]*overflow: hidden;/.test(cssLf) && !APP.includes("isDraggingStage"), true);
check("no whole-page startViewTransition flash, in-place creator active sync, horizontal-only school scroll & frameless upper-aligned copy-credit/count aside", !APP.includes("startViewTransition") && APP.includes("function syncActiveCreatorCards()") && !APP.includes("pill.scrollIntoView") && cssLf.includes(".insp-head-aside .icon-pill-btn.insp-credit-btn {") && cssLf.includes("border-bottom: 1px dashed rgba(14, 165, 233, 0.56);") && cssLf.includes("padding-top: 7px;") && APP.includes('els.copyStudentCreditBtn.classList.add("is-copied")'), true);

(async () => {
  const { pathToFileURL } = require("url");
  const celPath = path.join(MODULES_DIR, "celebration.js");
  const celSrc = fs.readFileSync(celPath, "utf8");
  const launchBlock = slice(celSrc, "export function launchConfetti()", "export function launchCardConfetti(");
  check("launchConfetti does not reference undefined opts & celebrateDownload isolates errors", launchBlock.length > 200 && !launchBlock.includes("opts.") && APP.includes("Non-critical celebration VFX/SFX must never fail a completed download"), true);

  let celErr = null;
  let rafQueue = [];
  const noop = () => {};
  const mockCtx = { setTransform: noop, clearRect: noop, fillRect: noop, beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, fill: noop, fillStyle: "", globalAlpha: 1 };
  const mockCanvas = { style: {}, width: 0, height: 0, clientWidth: 360, clientHeight: 90, isConnected: true, getContext: () => mockCtx, closest: () => ({ classList: { contains: () => false } }) };
  const prevWin = global.window;
  const prevDoc = global.document;
  const prevRaf = global.requestAnimationFrame;
  const prevCancelRaf = global.cancelAnimationFrame;
  try {
    global.window = { innerWidth: 1280, innerHeight: 800, devicePixelRatio: 1, matchMedia: () => ({ matches: false }) };
    global.document = { hidden: false, getElementById: (id) => (id === "confetti-canvas" ? mockCanvas : null), querySelector: () => null };
    global.requestAnimationFrame = (fn) => { rafQueue.push(fn); return rafQueue.length; };
    global.cancelAnimationFrame = noop;
    const celMod = await import(pathToFileURL(celPath).href);
    celMod.celebrateDownload(null);
    celMod.launchCardConfetti(mockCanvas, 32, 32, { width: 360, height: 90, colors: ["#ff6b9d"], allowInModal: true });
    celMod.launchCardConfetti(mockCanvas, 32, 32, null);
    // Execute two real animation frames for every scheduled loop so step(ts) is exercised end-to-end
    const batch1 = rafQueue.splice(0);
    for (const fn of batch1) fn(16);
    const batch2 = rafQueue.splice(0);
    for (const fn of batch2) fn(32);
  } catch (err) {
    celErr = err ? String(err.message || err) : "unknown";
  } finally {
    global.window = prevWin;
    global.document = prevDoc;
    global.requestAnimationFrame = prevRaf;
    global.cancelAnimationFrame = prevCancelRaf;
  }
  check("celebration.js launchConfetti & launchCardConfetti run without runtime error", celErr, null);

  // Runtime test for gacha-mini.js: 10 artistic cursive signatures + 10 minimalist line-art doodles (20 total, zero repeats in any 10 consecutive draws)
  const gachaMod = await import(pathToFileURL(path.join(MODULES_DIR, "gacha-mini.js")).href);
  const artSigs = gachaMod.ARTISTIC_SIGNATURES;
  const doodleSigs = gachaMod.DOODLE_SIGNATURES;
  const sigs = gachaMod.AUTO_SIGNATURES;
  const recentWin = [];
  const history = [];
  let dupIn10 = false;
  const seenSigs = new Set();
  for (let i = 0; i < 1000; i++) {
    const picked = gachaMod.pickRandomSignature(recentWin);
    history.push(picked.idx);
    recentWin.push(picked.idx);
    if (recentWin.length >= gachaMod.AUTO_SIGNATURE_NO_REPEAT) recentWin.shift();
    seenSigs.add(picked.idx);
    if (history.length >= 10) {
      const slice10 = history.slice(history.length - 10);
      if (new Set(slice10).size !== 10) dupIn10 = true;
    }
  }
  const allSubpathsValid = sigs.every((d) => {
    const parts = gachaMod.splitSignatureSubpaths(d);
    return parts.length >= 1 && parts.every((p) => p.startsWith("M"));
  });
  check("gacha-mini provides 10 artistic cursive signatures + 10 minimalist doodles (20 unique, Arona whale instead of crescent moon) with zero repeats across any 10 consecutive draws & sequential subpath animation", Array.isArray(artSigs) && artSigs.length === 10 && Array.isArray(doodleSigs) && doodleSigs.length === 10 && sigs.length === 20 && new Set(sigs).size === 20 && gachaMod.AUTO_SIGNATURE_NO_REPEAT === 10 && !gachaSrc.includes("Crescent Moon") && gachaSrc.includes("Arona Whale") && allSubpathsValid && !dupIn10 && seenSigs.size === 20 && cssLf.includes("var(--seg-dur, 420ms)") && cssLf.includes("var(--seg-delay, 0ms)"), true);

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
