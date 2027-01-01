const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const APP = path.join(__dirname, "..", "public", "js", "app.js");
const CHANGELOG_MOD = path.join(__dirname, "..", "public", "js", "modules", "changelog.js");
const CSS = path.join(__dirname, "..", "public", "css", "style.css");
const HTML = path.join(__dirname, "..", "public", "index.html");

const appSrc = fs.readFileSync(APP, "utf8");
const modSrc = fs.readFileSync(CHANGELOG_MOD, "utf8");
const src = appSrc + "\n" + modSrc;
const css = fs.readFileSync(CSS, "utf8");
const html = fs.readFileSync(HTML, "utf8");

async function main() {
const api = await import(pathToFileURL(CHANGELOG_MOD).href);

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

// ---- pure logic ----
check("normalize string", api.normalizeChangelogItem("hello"), { text: "hello", red: false });
check("normalize red object", api.normalizeChangelogItem({ text: "new", red: true }), { text: "new", red: true });
check("normalize junk", api.normalizeChangelogItem(null), { text: "", red: false });

const entries = [
  { date: "2026-11-19", items: { en: ["old"] } },
  { date: "2026-11-21", items: { en: [{ text: "new sprites", red: true }, "telemetry"] } },
  { date: "2026-11-20", items: { en: ["mid"] } },
];
check("newest entry date", api.pickNewestChangelogEntry(entries).date, "2026-11-21");
check("empty entries", api.pickNewestChangelogEntry([]), null);

check("latest has red", api.changelogEntryHasNewSprites(entries[1]), true);
check("no red entry", api.changelogEntryHasNewSprites(entries[0]), false);
check("red in another language", api.changelogEntryHasNewSprites({ items: { zh_cn: ["x"], en: [{ text: "y", red: true }] } }), true);

check("format date", api.formatChangelogPillDate("2026-11-21"), "11.21");
check("format bad date", api.formatChangelogPillDate("2026/11/21"), "");
check("format empty", api.formatChangelogPillDate(null), "");

const state = api.computeChangelogPillState(entries);
check("pill state", state, { iso: "2026-11-21", label: "11.21", hasNewSprites: true });

const oldState = api.computeChangelogPillState([
  { date: "2026-11-22", items: { en: ["no new sprites here"] } },
]);
check("no-new state", oldState, { iso: "2026-11-22", label: "11.22", hasNewSprites: false });

// fake DOM button -> date text + class toggle both directions (auto reset)
function fakeButton() {
  const classes = new Set(["hero-mini-chip", "is-changelog"]);
  const ver = { textContent: "11.20" };
  return {
    ver,
    classes,
    querySelector: (sel) => (sel === ".hero-mini-ver" ? ver : null),
    classList: {
      toggle(name, on) {
        if (on) classes.add(name);
        else classes.delete(name);
      },
      contains: (name) => classes.has(name),
    },
  };
}
const btn = fakeButton();
const returned = api.applyChangelogPillState(state, btn);
check("apply returns true", returned, true);
check("apply sets date", btn.ver.textContent, "11.21");
check("apply adds class", btn.classes.has("has-new-sprites"), true);

api.applyChangelogPillState(oldState, btn);
check("auto reset removes class", btn.classes.has("has-new-sprites"), false);
check("auto reset updates date", btn.ver.textContent, "11.22");

check("apply with no button", api.applyChangelogPillState(state, null), false);

// ---- static wiring ----
const redDataCount = (src.match(/red: true },/g) || []).length;
check("36 red data lines", redDataCount, 36);
check("latest entry red marker", src.includes("bringing the archive total to 69,986.\", red: true }") && src.includes("bringing the archive total to 69,299.\", red: true }") && src.includes("外观疑似和官方原图完全一致") && src.includes("外观疑似与官方完全一致"), true);
check("renderer red class", src.includes('class="is-new-sprites"'), true);
check("toggle class wired", src.includes('classList.toggle("has-new-sprites"'), true);

check("css pill flash removed", !css.includes("changelogPillFlash") && !css.includes(".has-new-sprites::after"), true);
check("css dot breathes calmly (3.2s matching CDN LED)", css.includes("changelogDotBlink 3.2s") && css.includes("cdnLedPing 3.2s") && css.includes("cdnLedHalo 3.2s"), true);
check("changelog pill uses crisp update icon instead of plain dot", html.includes('class="hero-cl-icon"') && !html.includes('class="hero-mini-dot"') && css.includes(".hero-mini-chip.is-changelog.has-new-sprites .hero-cl-icon {") && !css.includes(".hero-mini-dot"), true);
check("css dot is blue", css.includes("background: #0ea5e9"), true);
const dotBlinkBlock = (css.match(/@keyframes changelogDotBlink \{[\s\S]*?\n\}/) || [""])[0];
const modalDotBlock = (css.match(/\.changelog-entry\.is-latest \.changelog-items li\.is-new-sprites::before \{[\s\S]*?\n\}/) || [""])[0];
check("css dot animates opacity/transform only", dotBlinkBlock.includes("opacity") && dotBlinkBlock.includes("transform") && !dotBlinkBlock.includes("box-shadow"), true);
check("css pill body keeps its color", !css.includes("linear-gradient(160deg, rgba(255, 253, 244"), true);
check("css no left-only radial glow", !css.includes("62% 130% at 30% 50%"), true);
check("css red line", css.includes(".changelog-items li.is-new-sprites"), true);
check("css modal latest blue dot", modalDotBlock.includes("background: #0ea5e9") && modalDotBlock.includes("animation: changelogNewDotBlink 3.2s") && !modalDotBlock.includes("#f59e0b"), true);
check("css modal red text kept", /\.changelog-items li\.is-new-sprites \{\s*color: #dc2626/.test(css), true);
check("css reduced motion", css.includes("prefers-reduced-motion"), true);
check("css new dot animates opacity/transform only", /@keyframes changelogNewDotBlink \{[\s\S]*?opacity[\s\S]*?transform[\s\S]*?\}/.test(css), true);

check("html fallback date", html.includes('<span class="hero-mini-ver">01.01</span>'), true);
check("changelog 2027-01-01, 2026-12-31, 2026-12-30, 2026-12-28, 2026-12-26, 2026-12-25, 2026-12-23, 2026-12-22, 2026-12-16, 2026-12-15, 2026-12-14, 2026-12-13, 2026-12-12, 2026-12-09, 2026-11-29, 2026-11-27, 2026-11-26, 2026-11-25 & 2026-11-24 present", src.includes('date: "2027-01-01"') && src.includes('date: "2026-12-31"') && src.includes('date: "2026-12-30"') && src.includes('date: "2026-12-28"') && src.includes('date: "2026-12-26"') && src.includes('date: "2026-12-25"') && src.includes('date: "2026-12-23"') && src.includes('date: "2026-12-22"') && src.includes('date: "2026-12-16"') && src.includes('date: "2026-12-15"') && src.includes('date: "2026-12-14"') && src.includes('date: "2026-12-13"') && src.includes('date: "2026-12-12"') && src.includes('date: "2026-12-09"') && src.includes('date: "2026-11-29"') && src.includes('date: "2026-11-27"') && src.includes('date: "2026-11-26"') && src.includes('date: "2026-11-25"') && src.includes('date: "2026-11-24"'), true);
check("html cache version", /app\.js\?v=20\d{6}-\d{2}/.test(html) && /style\.css\?v=20\d{6}-\d{2}/.test(html), true);

// ---- permanent Dec 31 birthday entry guards ----
const bdayEntry = api.CHANGELOG_ENTRIES.find((e) => e.date === "2026-12-31");
const langs = ["zh_cn", "zh_tw", "en", "jp", "kr", "id"];
check("dec 31 birthday flag permanent", Boolean(bdayEntry && bdayEntry.birthday), true);
check("dec 31 birthday title Chinese across all 6 langs", langs.every((l) => bdayEntry.title[l] === "朽神老师生日快乐喵！🎉"), true);
check("dec 31 birthday wish keeps 朽神 in Chinese across all 6 langs", langs.every((l) => {
  const wishItem = bdayEntry.items[l][0];
  return wishItem && wishItem.wish === true && !wishItem.red && wishItem.text.includes("朽神");
}), true);
check("dec 31 birthday does not trigger red new-sprites alert", api.changelogEntryHasNewSprites(bdayEntry), false);
const renderedEn = api.renderChangelogEntriesHtml("en", (s) => String(s), (s) => String(s));
check("dec 31 birthday renders interactive cake, balloons & connected double-swag garland without crown", renderedEn.includes("is-birthday") && renderedEn.includes("cl-bday-cake-btn") && renderedEn.includes("cl-bday-balloon-btn") && renderedEn.includes("cl-bday-garland") && !renderedEn.includes("cl-bday-crown") && renderedEn.includes("Q127 21 250 2.5 Q373 21 496 2") && renderedEn.includes("朽神老师生日快乐喵！🎉"), true);
check("css birthday card styles present without width: 2px or crown", css.includes(".changelog-entry.is-birthday {") && css.includes(".cl-bday-cake-btn") && css.includes("@keyframes clBdayFlameFlicker") && !css.includes(".cl-bday-crown"), true);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
}
main().catch((err) => { console.error(err); process.exit(1); });
