/* Lazy-loaded download celebration: WebAudio chime/Easter-egg + confetti cannon. */

let popperNoiseBuf = null;
let rareAudioBuffer = null;
let rareAudioLoading = false;
let confettiRaf = 0;
const cardConfettiRafs = new WeakMap();
const CONFETTI_COLORS = ["#00AEEF", "#3AD1FF", "#128AFA", "#FFD166", "#FF6B9D", "#FFFFFF", "#34D399"];

export function preloadRareAudio(audioCtx) {
  if (rareAudioBuffer || rareAudioLoading || !audioCtx) return;
  rareAudioLoading = true;
  fetch("assets/audio/panpakapan.mp3")
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("audio load failed"))))
    .then((buf) => audioCtx.decodeAudioData(buf))
    .then((decoded) => {
      rareAudioBuffer = decoded;
    })
    .catch(() => {
      rareAudioLoading = false;
    });
}

export function playCelebrationSound(audioCtx) {
  if (!audioCtx) return;
  try {
    if (audioCtx.state === "suspended") audioCtx.resume();
    preloadRareAudio(audioCtx);

    // Rare (~5%) Blue Archive "Panpakapan!" celebration Easter egg
    if (rareAudioBuffer && Math.random() < 0.05) {
      const src = audioCtx.createBufferSource();
      const gain = audioCtx.createGain();
      src.buffer = rareAudioBuffer;
      gain.gain.value = 0.8;
      src.connect(gain).connect(audioCtx.destination);
      src.start(0);
      return;
    }

    const now = audioCtx.currentTime;

    // 1) Crisp party-popper air burst (cached buffer avoids per-click synthesis overhead)
    if (!popperNoiseBuf || popperNoiseBuf.sampleRate !== audioCtx.sampleRate) {
      const bufferSize = Math.floor(audioCtx.sampleRate * 0.14);
      popperNoiseBuf = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = popperNoiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
    }
    const noiseSrc = audioCtx.createBufferSource();
    noiseSrc.buffer = popperNoiseBuf;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.value = 1.2;
    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.16, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noiseSrc.connect(filter).connect(noiseGain).connect(audioCtx.destination);
    noiseSrc.start(now);

    // 2) Sparkling Blue-Archive-style bright crystal chime arpeggio
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const start = now + 0.03 + idx * 0.055;
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.42);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

export function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (confettiRaf) {
    cancelAnimationFrame(confettiRaf);
    confettiRaf = 0;
  }

  canvas.style.display = "block";
  const ctx = canvas.getContext("2d", { alpha: true });
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // Cap DPR cleanly on mobile (1x) and desktop (1.5x) to slash full-screen pixel fill cost
  const dpr = vw <= 1024 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  const targetW = Math.floor(vw * dpr);
  const targetH = Math.floor(vh * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  } else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, targetW, targetH);
  }

  const colors = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : CONFETTI_COLORS;
  const buckets = colors.map(() => []);
  const total = vw < 640 ? 36 : vw <= 1024 ? 50 : 88;
  const fadeLine = vh * 0.88;

  for (let i = 0; i < total; i++) {
    const fromLeft = i % 2 === 0;
    const originX = fromLeft ? vw * 0.28 : vw * 0.72;
    const originY = vh * 0.72;
    const angle = (fromLeft ? -Math.PI * 0.36 : -Math.PI * 0.64) + (Math.random() - 0.5) * 0.85;
    const speed = 9 + Math.random() * 14;
    const colorIdx = i % colors.length;
    buckets[colorIdx].push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      tilt: Math.random() * Math.PI,
      vtilt: 0.08 + Math.random() * 0.12,
      alpha: 1,
      star: vw > 1024 && i % 5 === 0,
    });
  }

  let lastTs = 0;
  let prevDirtyX = 0;
  let prevDirtyY = 0;
  let prevDirtyW = 0;
  let prevDirtyH = 0;

  function step(ts) {
    // Mobile: cap the burst to ~45fps to reduce CPU/GPU pressure.
    if (vw <= 1024 && lastTs !== 0 && ts - lastTs < 20) {
      confettiRaf = requestAnimationFrame(step);
      return;
    }

    let dtFactor = 1;
    if (lastTs === 0) {
      lastTs = ts;
    } else {
      dtFactor = Math.min(2.0, Math.max(0.35, (ts - lastTs) / 16.6667));
      lastTs = ts;
    }

    if (prevDirtyW > 0 && prevDirtyH > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(prevDirtyX, prevDirtyY, prevDirtyW, prevDirtyH);
    }

    const decay = Math.pow(0.985, dtFactor);
    const grav = 0.38 * dtFactor;
    const rotStep = dtFactor;
    let alive = false;
    let minX = targetW;
    let minY = targetH;
    let maxX = 0;
    let maxY = 0;
    let curAlpha = -1;

    for (let b = 0; b < buckets.length; b++) {
      const list = buckets[b];
      if (!list.length) continue;
      ctx.fillStyle = colors[b];

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p.alpha <= 0.02 || p.y >= vh + 40) continue;

        p.vx *= decay;
        p.vy = p.vy * decay + grav;
        p.x += p.vx * rotStep;
        p.y += p.vy * rotStep;
        p.rot += p.vrot * rotStep;
        p.tilt += p.vtilt * rotStep;
        if (p.y > fadeLine) p.alpha -= 0.04 * rotStep;
        if (p.alpha <= 0.02 || p.y >= vh + 40) continue;

        alive = true;
        const a = p.alpha >= 0.99 ? 1 : p.alpha < 0 ? 0 : p.alpha;
        if (a !== curAlpha) {
          ctx.globalAlpha = a;
          curAlpha = a;
        }

        const cos = Math.cos(p.rot);
        const sin = Math.sin(p.rot);
        const sy = Math.cos(p.tilt);
        const tx = p.x * dpr;
        const ty = p.y * dpr;
        ctx.setTransform(cos * dpr, sin * dpr, -sin * sy * dpr, cos * sy * dpr, tx, ty);

        if (p.star) {
          const hw = p.w * 0.6;
          const hh = p.w * 0.8;
          ctx.beginPath();
          ctx.moveTo(0, -hh);
          ctx.lineTo(hw, 0);
          ctx.lineTo(0, hh);
          ctx.lineTo(-hw, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        }

        const pad = p.w * dpr + 4;
        if (tx - pad < minX) minX = tx - pad;
        if (ty - pad < minY) minY = ty - pad;
        if (tx + pad > maxX) maxX = tx + pad;
        if (ty + pad > maxY) maxY = ty + pad;
      }
    }

    if (curAlpha !== 1) ctx.globalAlpha = 1;

    if (alive && !document.hidden) {
      prevDirtyX = Math.max(0, Math.floor(minX));
      prevDirtyY = Math.max(0, Math.floor(minY));
      prevDirtyW = Math.min(targetW, Math.ceil(maxX)) - prevDirtyX;
      prevDirtyH = Math.min(targetH, Math.ceil(maxY)) - prevDirtyY;
      confettiRaf = requestAnimationFrame(step);
    } else {
      confettiRaf = 0;
      prevDirtyW = 0;
      prevDirtyH = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, targetW, targetH);
      canvas.width = 0;
      canvas.height = 0;
      canvas.style.display = "none";
    }
  }
  confettiRaf = requestAnimationFrame(step);
}

export function launchCardConfetti(canvas, originX, originY, opts = {}) {
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const prevRaf = cardConfettiRafs.get(canvas);
  if (prevRaf) {
    cancelAnimationFrame(prevRaf);
    cardConfettiRafs.delete(canvas);
  }

  const cw = Math.max(1, Math.round(opts.width || canvas.clientWidth || 360));
  const ch = Math.max(1, Math.round(opts.height || canvas.clientHeight || 90));
  const dpr = window.innerWidth <= 1024 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  const targetW = Math.floor(cw * dpr);
  const targetH = Math.floor(ch * dpr);

  canvas.style.display = "block";
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  } else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, targetW, targetH);
  }

  const colors = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : CONFETTI_COLORS;
  const buckets = colors.map(() => []);
  const total = opts.count || (window.innerWidth < 640 ? 32 : 48);
  const innerRadius = typeof opts.innerRadius === "number" ? opts.innerRadius : 18;

  for (let i = 0; i < total; i++) {
    // Full 360° burst centered on the avatar, with slightly extra particles fanning right across the card
    const isRightFan = i % 3 === 0;
    const angle = isRightFan
      ? (Math.random() - 0.5) * Math.PI * 0.92
      : (i / total) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const speed = (isRightFan ? 4.4 : 2.9) + Math.random() * (isRightFan ? 6.6 : 4.2);
    const startR = innerRadius + Math.random() * 6;
    const colorIdx = i % colors.length;
    buckets[colorIdx].push({
      x: originX + Math.cos(angle) * startR,
      y: originY + Math.sin(angle) * startR,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.9,
      w: 4.4 + Math.random() * 3.8,
      h: 2.9 + Math.random() * 2.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.3,
      tilt: Math.random() * Math.PI,
      vtilt: 0.1 + Math.random() * 0.14,
      alpha: 1,
      fadeRate: 0.014 + Math.random() * 0.01,
      star: i % 4 === 0,
    });
  }

  let lastTs = 0;
  let prevDirtyX = 0;
  let prevDirtyY = 0;
  let prevDirtyW = 0;
  let prevDirtyH = 0;

  function step(ts) {
    if (window.innerWidth <= 1024 && lastTs !== 0 && ts - lastTs < 20) {
      cardConfettiRafs.set(canvas, requestAnimationFrame(step));
      return;
    }

    let dtFactor = 1;
    if (lastTs === 0) {
      lastTs = ts;
    } else {
      dtFactor = Math.min(2.0, Math.max(0.35, (ts - lastTs) / 16.6667));
      lastTs = ts;
    }

    if (prevDirtyW > 0 && prevDirtyH > 0) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(prevDirtyX, prevDirtyY, prevDirtyW, prevDirtyH);
    }

    const decay = Math.pow(0.952, dtFactor);
    const grav = 0.13 * dtFactor;
    const rotStep = dtFactor;
    let alive = false;
    let minX = targetW;
    let minY = targetH;
    let maxX = 0;
    let maxY = 0;
    let curAlpha = -1;

    for (let b = 0; b < buckets.length; b++) {
      const list = buckets[b];
      if (!list.length) continue;
      ctx.fillStyle = colors[b];

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p.alpha <= 0.02 || p.x < -16 || p.x > cw + 16 || p.y < -16 || p.y > ch + 20) continue;

        p.vx *= decay;
        p.vy = p.vy * decay + grav;
        p.x += p.vx * rotStep;
        p.y += p.vy * rotStep;
        p.rot += p.vrot * rotStep;
        p.tilt += p.vtilt * rotStep;
        p.alpha -= p.fadeRate * rotStep;
        if (p.alpha <= 0.02 || p.x < -16 || p.x > cw + 16 || p.y < -16 || p.y > ch + 20) continue;

        alive = true;
        const a = p.alpha >= 0.99 ? 1 : p.alpha < 0 ? 0 : p.alpha;
        if (a !== curAlpha) {
          ctx.globalAlpha = a;
          curAlpha = a;
        }

        const cos = Math.cos(p.rot);
        const sin = Math.sin(p.rot);
        const sy = Math.cos(p.tilt);
        const tx = p.x * dpr;
        const ty = p.y * dpr;
        ctx.setTransform(cos * dpr, sin * dpr, -sin * sy * dpr, cos * sy * dpr, tx, ty);

        if (p.star) {
          const hw = p.w * 0.58;
          const hh = p.w * 0.78;
          ctx.beginPath();
          ctx.moveTo(0, -hh);
          ctx.lineTo(hw, 0);
          ctx.lineTo(0, hh);
          ctx.lineTo(-hw, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        }

        const pad = p.w * dpr + 4;
        if (tx - pad < minX) minX = tx - pad;
        if (ty - pad < minY) minY = ty - pad;
        if (tx + pad > maxX) maxX = tx + pad;
        if (ty + pad > maxY) maxY = ty + pad;
      }
    }

    if (curAlpha !== 1) ctx.globalAlpha = 1;

    const hostModal = opts.allowInModal && typeof canvas.closest === "function"
      ? canvas.closest(".modal-overlay")
      : null;
    const blockedByModal = opts.allowInModal
      ? Boolean(hostModal && hostModal.classList.contains("hidden"))
      : Boolean(document.querySelector(".modal-overlay:not(.hidden)"));
    if (alive && !document.hidden && !blockedByModal && canvas.isConnected) {
      prevDirtyX = Math.max(0, Math.floor(minX));
      prevDirtyY = Math.max(0, Math.floor(minY));
      prevDirtyW = Math.min(targetW, Math.ceil(maxX)) - prevDirtyX;
      prevDirtyH = Math.min(targetH, Math.ceil(maxY)) - prevDirtyY;
      cardConfettiRafs.set(canvas, requestAnimationFrame(step));
    } else {
      cardConfettiRafs.delete(canvas);
      prevDirtyW = 0;
      prevDirtyH = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, targetW, targetH);
      canvas.width = 0;
      canvas.height = 0;
      canvas.style.display = "none";
    }
  }

  cardConfettiRafs.set(canvas, requestAnimationFrame(step));
}

export function celebrateDownload(audioCtx) {
  playCelebrationSound(audioCtx);
  launchConfetti();
}
