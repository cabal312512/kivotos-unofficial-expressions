/* System telemetry pure state machine and anchored popover positioning. */

export const TELEMETRY_TTL_MS = 60000;
// Green must really mean fast edge RTT; several hundred ms is a warning.
export const TELEMETRY_RTT_OK_MS = 250;
export const TELEMETRY_RTT_WARN_MS = 800;

/* TELEMETRY_PURE_START */
export function computeTelemetryLights(snapshot, client, thresholds) {
  const rttOk = (thresholds && thresholds.rttOk) || 800;
  const rttWarn = (thresholds && thresholds.rttWarn) || 2500;
  const online = !client || client.online !== false;
  const tierStatus = (client && client.tierStatus) || "unknown";
  const fallbackActive = Boolean(client && client.fallbackActive);
  const allTiersDown = Boolean(client && client.allTiersDown);
  const cdnChainDown = Boolean(client && client.cdnChainDown);
  const result = {
    fnc: { status: "standby", badge: "..." },
    db: { status: "standby", badge: "..." },
    cdn: { status: "standby", badge: "..." },
    net: { status: "standby", badge: "..." },
  };

  if (snapshot) {
    const status = Number(snapshot.status) || 0;
    if (snapshot.error) {
      result.fnc = { status: "error", badge: "DOWN" };
      result.db = { status: "error", badge: "DOWN" };
    } else if (status === 200 && snapshot.ok) {
      result.fnc = { status: "ok", badge: "OK" };
      result.db =
        snapshot.persisted && snapshot.source === "d1"
          ? { status: "ok", badge: "D1" }
          : { status: "error", badge: "NO-D1" };
    } else if (status === 429) {
      result.fnc = { status: "warn", badge: "429" };
      result.db = { status: "warn", badge: "STANDBY" };
    } else {
      result.fnc = { status: !status || status >= 500 ? "error" : "warn", badge: status ? "HTTP " + status : "ERR" };
      result.db = { status: !status || status >= 500 ? "error" : "warn", badge: "ERR" };
    }
  }

  if (!online || cdnChainDown || allTiersDown) {
    result.cdn = { status: "error", badge: "DOWN" };
  } else if (tierStatus === "ok") {
    result.cdn = fallbackActive
      ? { status: "warn", badge: "FALLBACK" }
      : { status: "ok", badge: "OK" };
  } else if (tierStatus === "down") {
    result.cdn = { status: "error", badge: "DOWN" };
  }

  if (!online) {
    result.net = { status: "error", badge: "OFFLINE" };
  } else if (snapshot && !snapshot.error) {
    const rtt = Math.max(0, Math.round(Number(snapshot.rtt) || 0));
    if (rtt <= rttOk) result.net = { status: "ok", badge: rtt + "ms" };
    else if (rtt <= rttWarn) result.net = { status: "warn", badge: "SLOW" };
    else result.net = { status: "error", badge: "SLOW" };
  } else if (snapshot) {
    result.net = { status: "error", badge: "DOWN" };
  }
  return result;
}
/* TELEMETRY_PURE_END */

export function positionAnchoredPopover(pop, anchor, { fallbackWidth, fallbackHeight, onOutOfView }) {
  if (!pop || !anchor || pop.classList.contains("hidden")) return;

  const vw = window.innerWidth || document.documentElement.clientWidth || 360;
  const vh = window.innerHeight || document.documentElement.clientHeight || 640;
  const rect = anchor.getBoundingClientRect();

  // Hide cleanly if the anchor scrolled completely out of the viewport
  if (rect.bottom < -12 || rect.top > vh + 12) {
    if (typeof onOutOfView === "function") onOutOfView();
    return;
  }

  const popW = pop.offsetWidth || Math.min(fallbackWidth, vw - 20);
  const popH = pop.offsetHeight || fallbackHeight;
  const anchorCenter = rect.left + rect.width / 2;

  let left = anchorCenter - popW / 2;
  left = Math.max(10, Math.min(vw - popW - 10, left));

  let isAbove = false;
  let top = rect.bottom + 9;
  if (top + popH > vh - 12 && rect.top - popH - 9 > 12) {
    top = rect.top - popH - 9;
    isAbove = true;
  }

  const caretX = Math.max(18, Math.min(popW - 18, anchorCenter - left));
  pop.classList.toggle("is-above", isAbove);
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
  pop.style.setProperty("--caret-x", `${Math.round(caretX)}px`);
}
