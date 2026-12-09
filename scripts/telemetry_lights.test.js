const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const APP_PATH = path.join(__dirname, "..", "public", "js", "app.js");
const TELEM_PATH = path.join(__dirname, "..", "public", "js", "modules", "telemetry.js");
const src = fs.readFileSync(APP_PATH, "utf8");
const telemSrc = fs.readFileSync(TELEM_PATH, "utf8");

async function main() {
const { computeTelemetryLights: compute } = await import(pathToFileURL(TELEM_PATH).href);

const TH = { rttOk: 250, rttWarn: 800 };
let pass = 0;
let fail = 0;

function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    pass++;
  } else {
    fail++;
    console.error(`FAIL ${name}\n  actual  = ${a}\n  expected= ${e}`);
  }
}

const clientOk = { online: true, tierStatus: "ok", fallbackActive: false };
const clientUnknown = { online: true, tierStatus: "unknown", fallbackActive: false, allTiersDown: false, cdnChainDown: false };
const clientDown = { online: true, tierStatus: "down", fallbackActive: false, allTiersDown: false, cdnChainDown: false };
const clientFallback = { online: true, tierStatus: "ok", fallbackActive: true, allTiersDown: false, cdnChainDown: false };

// 1. before first probe: nothing real known yet
check("cold start", compute(null, clientUnknown, TH), {
  fnc: { status: "standby", badge: "..." },
  db: { status: "standby", badge: "..." },
  cdn: { status: "standby", badge: "..." },
  net: { status: "standby", badge: "..." },
});

// 2. healthy function + D1 + fast net + tier1
check("all good", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 120, error: "" }, clientOk, TH), {
  fnc: { status: "ok", badge: "OK" },
  db: { status: "ok", badge: "D1" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "ok", badge: "120ms" },
});

// 3. functions fine but D1 not bound -> red error DB
check("no d1 binding", compute({ at: 1, ok: true, status: 200, persisted: false, source: "unconfigured", rtt: 200, error: "" }, clientOk, TH), {
  fnc: { status: "ok", badge: "OK" },
  db: { status: "error", badge: "NO-D1" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "ok", badge: "200ms" },
});

// 4. 429 rate limited / quota exhausted
check("429", compute({ at: 1, ok: false, status: 429, persisted: false, source: "", rtt: 90, error: "" }, clientOk, TH), {
  fnc: { status: "warn", badge: "429" },
  db: { status: "warn", badge: "STANDBY" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "ok", badge: "90ms" },
});

// 5. function 500 -> fnc error + db error
check("500", compute({ at: 1, ok: false, status: 500, persisted: false, source: "", rtt: 300, error: "" }, clientOk, TH), {
  fnc: { status: "error", badge: "HTTP 500" },
  db: { status: "error", badge: "ERR" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "warn", badge: "SLOW" },
});

// 6. network error -> fnc red, db red, net red
check("network down", compute({ at: 1, ok: false, status: 0, persisted: false, source: "", rtt: 0, error: "network" }, clientOk, TH), {
  fnc: { status: "error", badge: "DOWN" },
  db: { status: "error", badge: "DOWN" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "error", badge: "DOWN" },
});

// 7. browser offline overrides everything net-related
check("browser offline", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 50, error: "" }, { online: false, tierStatus: "ok", fallbackActive: false, allTiersDown: false, cdnChainDown: false }, TH), {
  fnc: { status: "ok", badge: "OK" },
  db: { status: "ok", badge: "D1" },
  cdn: { status: "error", badge: "DOWN" },
  net: { status: "error", badge: "OFFLINE" },
});

// 8. rtt thresholds (250 ok / 251 warn / 800 warn / 801 error)
check("rtt 250", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 250, error: "" }, clientOk, TH).net, { status: "ok", badge: "250ms" });
check("rtt 251", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 251, error: "" }, clientOk, TH).net, { status: "warn", badge: "SLOW" });
check("rtt 800", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 800, error: "" }, clientOk, TH).net, { status: "warn", badge: "SLOW" });
check("rtt 801", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 801, error: "" }, clientOk, TH).net, { status: "error", badge: "SLOW" });

// 9. CDN light: tier down / chain exhausted / offline = red, fallback active = amber
check("tier down", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 100, error: "" }, clientDown, TH).cdn, { status: "error", badge: "DOWN" });
check("fallback", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 100, error: "" }, clientFallback, TH).cdn, { status: "warn", badge: "FALLBACK" });
check("all tiers down", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 100, error: "" }, { online: true, tierStatus: "unknown", fallbackActive: false, allTiersDown: true, cdnChainDown: false }, TH).cdn, { status: "error", badge: "DOWN" });
check("chain hard down", compute({ at: 1, ok: true, status: 200, persisted: true, source: "d1", rtt: 100, error: "" }, { online: true, tierStatus: "ok", fallbackActive: true, allTiersDown: false, cdnChainDown: true }, TH).cdn, { status: "error", badge: "DOWN" });

// 10. bad json marks fnc degraded
check("bad json", compute({ at: 1, ok: false, status: 200, persisted: false, source: "", rtt: 100, error: "bad-json" }, clientOk, TH), {
  fnc: { status: "error", badge: "DOWN" },
  db: { status: "error", badge: "DOWN" },
  cdn: { status: "ok", badge: "OK" },
  net: { status: "error", badge: "DOWN" },
});

// static wiring checks
const probes = (src.match(/probeTelemetryStatus\(/g) || []).length;
const fetchCalls = (src.match(/"\/api\/downloads"|'\/api\/downloads'/g) || []).length;
const initDup = src.includes("fetchDownloadCount();\r\n    probeTelemetryStatus();");
const cachedPopover = src.includes("probeTelemetryStatus(false)");
const forcePing = src.includes("probeTelemetryStatus(true)");
const ttl = telemSrc.includes("TELEMETRY_TTL_MS = 60000");
const singleInit = src.includes("refreshDownloadsAndTelemetry(false);");

console.log(`\nstatic: probeTelemetryStatus refs=${probes} fetchApiCalls=${fetchCalls}`);
console.log(`static: initDoubleRequest=${initDup} cachedPopover=${cachedPopover} forcePing=${forcePing} ttl=${ttl} singleSharedInit=${singleInit}`);

if (probes !== 3) { fail++; console.error("FAIL probeTelemetryStatus refs expected 3 (def + open + ping)"); } else pass++;
if (fetchCalls !== 2) { fail++; console.error("FAIL /api/downloads literal fetch count expected 2 (GET + POST)"); } else pass++;
if (initDup) { fail++; console.error("FAIL init still double-fetches"); } else pass++;
if (!cachedPopover || !forcePing || !ttl || !singleInit) { fail++; console.error("FAIL wiring flags"); } else pass++;

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
}
main().catch((err) => { console.error(err); process.exit(1); });
