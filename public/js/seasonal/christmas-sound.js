/* Kivotos Seasonal Module — Jingle Bells Music-Box Pop Sound Engine
 * Completely isolated from app.js/style.css.
 *
 * Features:
 *   - Plays the classic "Jingle Bells" chorus sequentially in crisp, fast ~3-note phrases
 *     (exact 12-TET concert tuning in F Major, warm celesta/music-box harmonic spectrum).
 *   - Clean 12ms anti-click voice stealing if a new item is popped mid-phrase (zero muddiness).
 *   - Early gesture warm-up + async resume() handling + iOS touchend unlock so even the
 *     VERY FIRST click/tap on desktop and mobile plays reliably.
 */
(() => {
  "use strict";

  // Exact 12-TET frequencies (F Major — bright, warm music-box sweet spot for phone & laptop speakers)
  const N = {
    F5: 698.46,
    G5: 783.99,
    A5: 880.0,
    Bb5: 932.33,
    C6: 1046.5,
  };

  // Full "Jingle Bells" chorus split into crisp, musical 2–3 note score-order phrases
  // Each entry: [freqHz, offsetSec, durationSec]
  const JINGLE_PHRASES = [
    // 1. Jin-gle bells!
    [[N.A5, 0.0, 0.19], [N.A5, 0.115, 0.19], [N.A5, 0.23, 0.34]],
    // 2. Jin-gle bells!
    [[N.A5, 0.0, 0.19], [N.A5, 0.115, 0.19], [N.A5, 0.23, 0.34]],
    // 3. Jin-gle all...
    [[N.A5, 0.0, 0.19], [N.C6, 0.115, 0.2], [N.F5, 0.24, 0.3]],
    // 4. ...the way!
    [[N.G5, 0.0, 0.18], [N.A5, 0.11, 0.38]],
    // 5. Oh what fun
    [[N.Bb5, 0.0, 0.19], [N.Bb5, 0.115, 0.19], [N.Bb5, 0.23, 0.28]],
    // 6. it is to
    [[N.Bb5, 0.0, 0.18], [N.Bb5, 0.112, 0.18], [N.A5, 0.224, 0.28]],
    // 7. ride in a
    [[N.A5, 0.0, 0.18], [N.A5, 0.112, 0.18], [N.A5, 0.224, 0.28]],
    // 8. one-horse o-
    [[N.A5, 0.0, 0.18], [N.G5, 0.112, 0.18], [N.G5, 0.224, 0.28]],
    // 9. -pen sleigh, hey!
    [[N.A5, 0.0, 0.19], [N.G5, 0.118, 0.25], [N.C6, 0.245, 0.38]],
    // 10. Jin-gle bells!
    [[N.A5, 0.0, 0.19], [N.A5, 0.115, 0.19], [N.A5, 0.23, 0.34]],
    // 11. Jin-gle bells!
    [[N.A5, 0.0, 0.19], [N.A5, 0.115, 0.19], [N.A5, 0.23, 0.34]],
    // 12. Jin-gle all...
    [[N.A5, 0.0, 0.19], [N.C6, 0.115, 0.2], [N.F5, 0.24, 0.3]],
    // 13. ...the way!
    [[N.G5, 0.0, 0.18], [N.A5, 0.11, 0.38]],
    // 14. Oh what fun
    [[N.Bb5, 0.0, 0.19], [N.Bb5, 0.115, 0.19], [N.Bb5, 0.23, 0.28]],
    // 15. it is to
    [[N.Bb5, 0.0, 0.18], [N.Bb5, 0.112, 0.18], [N.A5, 0.224, 0.28]],
    // 16. ride in a
    [[N.A5, 0.0, 0.18], [N.A5, 0.112, 0.18], [N.A5, 0.224, 0.28]],
    // 17. one-horse o-
    [[N.C6, 0.0, 0.19], [N.C6, 0.115, 0.19], [N.Bb5, 0.23, 0.28]],
    // 18. -pen sleigh! (clean tonic resolution)
    [[N.G5, 0.0, 0.19], [N.F5, 0.118, 0.44]],
  ];

  let audioCtx = null;
  let masterOut = null;
  let puffBuffer = null;
  let silentBuffer = null;
  let activePhrase = null;
  let closeTimer = 0;
  let phraseIdx = 0;
  let lastPopAt = 0;
  let unlockBound = false;
  let pendingPlay = false;

  function createContextIfNeeded() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }

    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;

    if (!audioCtx || audioCtx.state === "closed") {
      try {
        audioCtx = new AudioCtor();
      } catch (_) {
        return null;
      }

      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 160;

      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 6800;
      lp.Q.value = 0.55;

      const masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.72;

      hp.connect(lp);
      lp.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      masterOut = hp;

      // 1-sample silent buffer for instant iOS/Android hardware audio unlock
      silentBuffer = audioCtx.createBuffer(1, 1, 22050);

      // Pre-bake a tiny 45ms soft confetti snap noise burst once
      const sr = audioCtx.sampleRate || 44100;
      const len = Math.floor(sr * 0.045);
      puffBuffer = audioCtx.createBuffer(1, len, sr);
      const ch = puffBuffer.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.72 * b0 + w * 0.28;
        ch[i] = b0 * Math.pow(1 - i / len, 2.4);
      }
    }

    return audioCtx;
  }

  function kickSilentUnlock(ctx) {
    if (!ctx || !silentBuffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = silentBuffer;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  }

  function unbindEarlyUnlock() {
    if (!unlockBound) return;
    unlockBound = false;
    window.removeEventListener("touchstart", onEarlyGesture, true);
    window.removeEventListener("touchend", onEarlyGesture, true);
    window.removeEventListener("pointerdown", onEarlyGesture, true);
    window.removeEventListener("keydown", onEarlyGesture, true);
  }

  function onEarlyGesture() {
    const ctx = createContextIfNeeded();
    if (!ctx) return;
    kickSilentUnlock(ctx);
    if (ctx.state === "suspended") {
      try {
        const p = ctx.resume();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (ctx.state === "running") {
              unbindEarlyUnlock();
              if (pendingPlay) {
                pendingPlay = false;
                triggerNextPhrase(ctx);
              }
            }
          }).catch(() => {});
        }
      } catch (_) {}
    } else if (ctx.state === "running") {
      unbindEarlyUnlock();
      if (pendingPlay) {
        pendingPlay = false;
        triggerNextPhrase(ctx);
      }
    }
  }

  // Call once when Christmas effect starts so the user's first tap/touch anywhere warms up audio hardware
  function armUnlock() {
    if (unlockBound) return;
    if (audioCtx && audioCtx.state === "running") return;
    unlockBound = true;
    window.addEventListener("touchstart", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("touchend", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("pointerdown", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("keydown", onEarlyGesture, { capture: true, passive: true });
  }

  function fadeOutActivePhrase(ctx, now) {
    if (!activePhrase) return;
    const prev = activePhrase;
    activePhrase = null;
    try {
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value || 0.8), now);
      prev.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
      for (let i = 0; i < prev.nodes.length; i++) {
        try {
          prev.nodes[i].stop(now + 0.016);
        } catch (_) {}
      }
    } catch (_) {}
  }

  function scheduleMusicBoxNote(ctx, phraseGain, nodes, startTime, freq, duration) {
    // Pure concert-pitch fundamental (1.0x) + harmonic octave (2.0x) + subtle bell sparkle (3.0x)
    const harmonics = [
      [1.0, 0.135, duration],
      [2.0, 0.024, duration * 0.52],
      [3.0, 0.008, Math.min(0.06, duration * 0.35)],
    ];

    for (let i = 0; i < harmonics.length; i++) {
      const mult = harmonics[i][0];
      const peak = harmonics[i][1];
      const dur = harmonics[i][2];

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * mult, startTime);

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(g);
      g.connect(phraseGain);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.015);
      nodes.push(osc);
    }
  }

  function triggerNextPhrase(ctx) {
    if (!ctx || !masterOut) return;

    const nowMs = performance.now();
    // Reset to the opening "Jingle bells!" if idle for > 6.5 seconds
    if (lastPopAt && nowMs - lastPopAt > 6500) {
      phraseIdx = 0;
    }
    lastPopAt = nowMs;

    const phrase = JINGLE_PHRASES[phraseIdx];
    phraseIdx = (phraseIdx + 1) % JINGLE_PHRASES.length;

    const now = ctx.currentTime;
    // Smoothly steal any still-ringing previous phrase (12ms anti-click fade) so rapid taps never turn muddy
    fadeOutActivePhrase(ctx, now);

    // Give brand-new AudioContext hardware stream 45ms to warm up so note 1 is never swallowed on first click
    const lead = now < 0.05 ? 0.045 : 0.01;
    const t = now + lead;
    const phraseGain = ctx.createGain();
    phraseGain.gain.setValueAtTime(1, t);
    phraseGain.connect(masterOut);
    const nodes = [];
    activePhrase = { gain: phraseGain, nodes };

    // Subtle crisp tactile pop-snap on hit (kept light so the melody leads clearly)
    if (puffBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = puffBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(3000, t);
      bp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.065, t + 0.002);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(phraseGain);
      noise.start(t);
      noise.stop(t + 0.032);
      nodes.push(noise);
    }

    // Play the 2–3 melody notes in exact concert pitch & brisk score timing
    for (let i = 0; i < phrase.length; i++) {
      const freq = phrase[i][0];
      const offset = phrase[i][1];
      const dur = phrase[i][2];
      scheduleMusicBoxNote(ctx, phraseGain, nodes, t + offset, freq, dur);
    }
  }

  function playPop() {
    const nowMs = performance.now();
    if (nowMs - lastPopAt < 45) return; // Guard accidental double-fire

    const ctx = createContextIfNeeded();
    if (!ctx) return;

    if (ctx.state === "running") {
      pendingPlay = false;
      triggerNextPhrase(ctx);
      return;
    }

    // AudioContext is still waking up (common on very first click/tap):
    // unlock immediately and schedule the phrase as soon as resume() opens the hardware stream!
    kickSilentUnlock(ctx);
    pendingPlay = true;
    armUnlock();
    try {
      const p = ctx.resume();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (pendingPlay && ctx.state === "running") {
            pendingPlay = false;
            unbindEarlyUnlock();
            triggerNextPhrase(ctx);
          }
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function cleanup() {
    unbindEarlyUnlock();
    pendingPlay = false;
    if (!audioCtx || audioCtx.state === "closed") return;
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      closeTimer = 0;
      activePhrase = null;
      if (audioCtx && audioCtx.state !== "closed") {
        try {
          audioCtx.close();
        } catch (_) {}
      }
      audioCtx = null;
      masterOut = null;
      puffBuffer = null;
      silentBuffer = null;
      phraseIdx = 0;
    }, 820);
  }

  window.KivotosChristmasSound = {
    JINGLE_PHRASES,
    armUnlock,
    playPop,
    cleanup,
  };
})();
