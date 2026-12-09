const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const APP = path.join(__dirname, "..", "public", "js", "app.js");
const I18N_MOD = path.join(__dirname, "..", "public", "js", "modules", "i18n.js");
const HTML = path.join(__dirname, "..", "public", "index.html");

const src = fs.readFileSync(APP, "utf8");
const html = fs.readFileSync(HTML, "utf8");

async function main() {
const api = await import(pathToFileURL(I18N_MOD).href);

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

// ---- pure behavior ----
check("mobile auto-hide is 6s", api.langHintAutoHideMs(true), 6000);
check("desktop does not auto-hide", api.langHintAutoHideMs(false), 0);

// ---- wiring ----
check("mobile detection used", src.includes("langHintAutoHideMs(isTouchMobile())"), true);
check("timer only when > 0 (desktop untouched)", src.includes("if (autoHideMs > 0)"), true);
check("timer schedules hideLangBubble", src.includes("setTimeout(hideLangBubble, autoHideMs)"), true);
check("manual dismiss clears pending timer", src.includes("clearTimeout(autoHideTimer)"), true);
check("hide still fades out", src.includes('classList.add("fade-out")'), true);

// desktop path check: autoHideMs=0 must never schedule a timer
function simulate(isMobile) {
  let scheduled = null;
  const autoHideMs = api.langHintAutoHideMs(isMobile);
  if (autoHideMs > 0) scheduled = autoHideMs;
  return scheduled;
}
check("desktop schedules nothing", simulate(false), null);
check("mobile schedules 6000ms", simulate(true), 6000);

const CSS_PATH = path.join(__dirname, "..", "public", "css", "style.css");
const css = fs.readFileSync(CSS_PATH, "utf8").replace(/\r\n/g, "\n");
check("mobile lang cluster & bubble flash only once in sync", /@media \(max-width:\s*767px\)[\s\S]*?\.lang-cluster\.lang-flash::after\s*\{[\s\S]*?hudGlowPulse 0\.65s ease-in-out 0s 1;[\s\S]*?\.lang-hint-bubble\.bubble-flash::after\s*\{[\s\S]*?hudGlowPulse 0\.65s ease-in-out 0s 1;/.test(css), true);

// ---- cache version bumped ----
check("app cache version", html.includes("app.js?v=2026"), true);
check("css cache version", html.includes("style.css?v=2026"), true);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
}
main().catch((err) => { console.error(err); process.exit(1); });
