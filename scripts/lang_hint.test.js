const fs = require("fs");
const path = require("path");

const APP = path.join(__dirname, "..", "public", "js", "app.js");
const I18N_MOD = path.join(__dirname, "..", "public", "js", "modules", "i18n.js");
const HTML = path.join(__dirname, "..", "public", "index.html");
const CSS = path.join(__dirname, "..", "public", "css", "style.css");

const src = fs.readFileSync(APP, "utf8");
const i18nSrc = fs.readFileSync(I18N_MOD, "utf8");
const html = fs.readFileSync(HTML, "utf8");
const css = fs.readFileSync(CSS, "utf8").replace(/\r\n/g, "\n");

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

check("lang-hint-bubble removed from index.html", !html.includes("lang-hint-bubble"), true);
check("lang-hint-bubble removed from style.css", !css.includes("lang-hint-bubble"), true);
check("langHintBubble & langHintAutoHideMs removed from app.js", !src.includes("langHintBubble") && !src.includes("langHintAutoHideMs"), true);
check("langHintAutoHideMs removed from i18n.js", !i18nSrc.includes("langHintAutoHideMs"), true);
check("mobile lang cluster still flashes once", /@media \(max-width:\s*767px\)[\s\S]*?\.lang-cluster\.lang-flash::after\s*\{[\s\S]*?hudGlowPulse 0\.65s ease-in-out 0s 1;/.test(css), true);
check("app cache version", /app\.js\?v=20\d{6}-\d{2}/.test(html), true);
check("css cache version", /style\.css\?v=20\d{6}-\d{2}/.test(html), true);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
