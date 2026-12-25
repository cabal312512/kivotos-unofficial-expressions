/* Lazy-loaded background sky halos & geometric particle canvas (desktop only). */

export function initParticles({
  canvas,
  isPageScrolling,
  isDraggingStage,
  isAnyOverlayModalOpen,
  onScrollIdle,
  modalNodes,
}) {
  const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!canvas || reducedMotionMq.matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const motes = [];
  const halos = [];
  const count = 24;
  const haloCount = 5;
  let lastDraw = 0;
  const frameInterval = 42; // Smooth ~24fps cap reduces background canvas work without visible stutter
  let particleRaf = 0;
  let resizeRaf = 0;

  function resize() {
    const prevW = w;
    if (window.innerWidth <= 1024) {
      if (canvas.width) canvas.width = 0;
      if (canvas.height) canvas.height = 0;
      w = 0;
      h = 0;
      return;
    }
    const nextW = window.innerWidth;
    const nextH = window.innerHeight;
    if (w === nextW && h === nextH) return;
    w = canvas.width = nextW;
    h = canvas.height = nextH;
    if (prevW === 0 && motes.length && halos.length) {
      for (let i = 0; i < motes.length; i++) {
        motes[i].x = Math.random() * w;
        motes[i].y = Math.random() * h;
      }
      for (let i = 0; i < halos.length; i++) {
        halos[i].x = (i + 0.5) * (w / haloCount) + (Math.random() - 0.5) * 80;
        halos[i].y = h * (0.2 + Math.random() * 0.6);
      }
    }
  }
  resize();
  window.addEventListener(
    "resize",
    () => {
      if (!resizeRaf) {
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          resize();
          syncParticleLoop();
        });
      }
    },
    { passive: true }
  );

  for (let i = 0; i < count; i++) {
    const alpha = 0.14 + Math.random() * 0.28;
    motes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 4.5,
      vy: -0.16 - Math.random() * 0.3,
      vx: (Math.random() - 0.5) * 0.2,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.012,
      fillStyle: `rgba(0, 174, 239, ${alpha.toFixed(3)})`,
      diamond: i % 2 === 0,
    });
  }

  for (let i = 0; i < haloCount; i++) {
    const alpha = 0.07 + Math.random() * 0.06;
    halos.push({
      x: (i + 0.5) * (w / haloCount) + (Math.random() - 0.5) * 80,
      y: h * (0.2 + Math.random() * 0.6),
      rx: 42 + Math.random() * 48,
      ry: 14 + Math.random() * 14,
      tilt: -0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.008,
      driftX: (Math.random() - 0.5) * 0.12,
      outerStyle: `rgba(0, 174, 239, ${alpha.toFixed(3)})`,
      innerStyle: `rgba(18, 138, 250, ${(alpha * 0.75).toFixed(3)})`,
    });
  }

  function shouldRunParticles() {
    return (
      !document.hidden &&
      !reducedMotionMq.matches &&
      window.innerWidth > 1024 &&
      !isPageScrolling() &&
      !isAnyOverlayModalOpen()
    );
  }

  function frame(ts) {
    particleRaf = 0;
    if (!shouldRunParticles()) return;

    const elapsed = lastDraw ? ts - lastDraw : frameInterval;
    if (elapsed < frameInterval || isDraggingStage()) {
      particleRaf = requestAnimationFrame(frame);
      return;
    }

    const dtScale = Math.min(2.5, elapsed / 16.67);
    lastDraw = ts;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Translucent floating BA Halo rings
    for (const hl of halos) {
      hl.phase += hl.speed * dtScale;
      hl.x += hl.driftX * dtScale;
      if (hl.x < -120) hl.x = w + 120;
      if (hl.x > w + 120) hl.x = -120;
      const dy = Math.sin(hl.phase) * 10;
      const angle = hl.tilt + Math.sin(hl.phase * 0.6) * 0.06;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      ctx.setTransform(cos, sin, -sin, cos, hl.x, hl.y + dy);
      ctx.strokeStyle = hl.outerStyle;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, hl.rx, hl.ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = hl.innerStyle;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, hl.rx * 0.64, hl.ry * 0.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Shimmering crystal diamonds & orbs
    for (const m of motes) {
      m.x += m.vx * dtScale;
      m.y += m.vy * dtScale;
      m.rot += m.vrot * dtScale;
      if (m.y < -20) {
        m.y = h + 20;
        m.x = Math.random() * w;
      }
      if (m.x < -20) m.x = w + 20;
      if (m.x > w + 20) m.x = -20;

      const cos = Math.cos(m.rot);
      const sin = Math.sin(m.rot);
      ctx.setTransform(cos, sin, -sin, cos, m.x, m.y);
      ctx.fillStyle = m.fillStyle;
      if (m.diamond) {
        ctx.beginPath();
        ctx.moveTo(0, -m.r);
        ctx.lineTo(m.r * 0.75, 0);
        ctx.lineTo(0, m.r);
        ctx.lineTo(-m.r * 0.75, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, m.r * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    particleRaf = requestAnimationFrame(frame);
  }

  function syncParticleLoop() {
    if (shouldRunParticles()) {
      if (!particleRaf) {
        lastDraw = 0;
        particleRaf = requestAnimationFrame(frame);
      }
    } else if (particleRaf) {
      cancelAnimationFrame(particleRaf);
      particleRaf = 0;
    }
  }

  document.addEventListener("visibilitychange", syncParticleLoop);
  window.addEventListener("kivotos:xmas-card-closed", syncParticleLoop);
  reducedMotionMq.addEventListener?.("change", syncParticleLoop);
  if (typeof onScrollIdle === "function") onScrollIdle(syncParticleLoop);
  if (typeof MutationObserver !== "undefined" && Array.isArray(modalNodes)) {
    const modalObs = new MutationObserver(syncParticleLoop);
    for (const node of modalNodes) {
      if (node) modalObs.observe(node, { attributes: true, attributeFilter: ["class"] });
    }
  }
  syncParticleLoop();
}
