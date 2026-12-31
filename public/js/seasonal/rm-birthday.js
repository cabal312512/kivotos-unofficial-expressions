/* Date-gated Dec 31 birthday celebration for RMorXS (人名or朽神RM):
 * - Zero overhead outside Dec 31 (unless forced via ?bday=1).
 * - Mounts a crisp mini party cone hat on the green card avatar.
 * - Reuses celebration.js confetti engine on hover, radiating from the avatar center without covering it.
 */
(() => {
  "use strict";

  const MODULE_VER = "20261231-05";
  const COOLDOWN_MS = 620;

  function shouldActivate(now) {
    try {
      const qs = new URLSearchParams(window.location.search);
      const q = (qs.get("bday") || "").toLowerCase();
      if (q === "0" || q === "false" || q === "off") return false;
      if (q === "1" || q === "true" || q === "on") return true;
    } catch (_) {}
    return now.getMonth() === 11 && now.getDate() === 31;
  }

  if (!shouldActivate(new Date())) return;

  let celebrationMod = null;
  let celebrationPromise = null;
  let lastBurstTs = 0;

  function ensureCelebration() {
    if (celebrationMod) return Promise.resolve(celebrationMod);
    if (!celebrationPromise) {
      celebrationPromise = import(`../modules/celebration.js?v=${MODULE_VER}`)
        .then((mod) => {
          celebrationMod = mod;
          return mod;
        })
        .catch(() => {
          celebrationPromise = null;
          return null;
        });
    }
    return celebrationPromise;
  }

  function injectStyles() {
    if (document.getElementById("rm-bday-hat-style")) return;
    const style = document.createElement("style");
    style.id = "rm-bday-hat-style";
    style.textContent = `
      .creator-news-banner.has-bday-fx .creator-news-avatar-slot {
        z-index: 4;
      }
      .bday-card-confetti {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
        display: none;
      }
      .bday-green-hat {
        position: absolute;
        width: 20px;
        height: 22.5px;
        left: 38%;
        top: -15%;
        pointer-events: none;
        user-select: none;
        z-index: 5;
        transform: rotate(9deg);
        transform-origin: 48% 86%;
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        overflow: visible;
      }
      .creator-news-banner:hover .bday-green-hat {
        transform: rotate(13deg) scale(1.06) translateY(-1px);
      }
      @media (max-width: 679px) {
        .bday-green-hat {
          width: 18px;
          height: 20px;
          left: 38%;
          top: -14%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .bday-green-hat {
          transition: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createBirthdayHatSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "bday-green-hat");
    svg.setAttribute("viewBox", "0 0 64 72");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "22.5");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <defs>
        <linearGradient id="rmBdayCone" x1="16" y1="16" x2="50" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ff85ad"/>
          <stop offset="48%" stop-color="#f43f75"/>
          <stop offset="100%" stop-color="#c81552"/>
        </linearGradient>
        <linearGradient id="rmBdaySheen" x1="18" y1="22" x2="35" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="rmBdayGold" x1="16" y1="18" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="52%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <radialGradient id="rmBdayPom" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stop-color="#fffef0"/>
          <stop offset="55%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </radialGradient>
        <clipPath id="rmBdayConeClip">
          <path d="M32 14.5 L53.5 57.5 Q32 64.5 10.5 57.5 Z"/>
        </clipPath>
      </defs>
      <!-- Subtle soft seat shadow onto hair -->
      <ellipse cx="32" cy="61.5" rx="20.5" ry="3.6" fill="#0f172a" opacity="0.18"/>
      <!-- Party cone body -->
      <path d="M32 14.5 L53.5 57.5 Q32 64.5 10.5 57.5 Z" fill="url(#rmBdayCone)"/>
      <!-- Festive curved golden ribbons & bright polka dots clipped to cone -->
      <g clip-path="url(#rmBdayConeClip)">
        <path d="M16 32 Q31 39 49 27" stroke="url(#rmBdayGold)" stroke-width="4.4" stroke-linecap="round" fill="none"/>
        <path d="M9 50 Q30 58 55 44" stroke="url(#rmBdayGold)" stroke-width="4.6" stroke-linecap="round" fill="none"/>
        <circle cx="31" cy="24.5" r="2.2" fill="#ffffff" opacity="0.92"/>
        <circle cx="23.5" cy="43.5" r="2.5" fill="#7dd3fc"/>
        <circle cx="40.5" cy="41.5" r="2.3" fill="#ffffff" opacity="0.94"/>
        <circle cx="32" cy="57" r="2.1" fill="#7dd3fc"/>
        <!-- Left conical highlight sheen -->
        <path d="M31.5 15 L14 56.5 Q20 58.5 25 58.8 L32.2 16 Z" fill="url(#rmBdaySheen)"/>
      </g>
      <!-- Crisp cone outline for clear readability on white hair & mint backdrop -->
      <path d="M32 14.5 L53.5 57.5 Q32 64.5 10.5 57.5 Z" stroke="#9f1239" stroke-opacity="0.48" stroke-width="1.35" stroke-linejoin="round"/>
      <!-- Scalloped fluffy white-sky ruffled brim -->
      <g fill="#ffffff" stroke="#0284c7" stroke-opacity="0.32" stroke-width="1.15">
        <circle cx="13.5" cy="57.6" r="4.1"/>
        <circle cx="20.6" cy="59.8" r="4.3"/>
        <circle cx="28.1" cy="61" r="4.5"/>
        <circle cx="35.9" cy="61" r="4.5"/>
        <circle cx="43.4" cy="59.8" r="4.3"/>
        <circle cx="50.5" cy="57.6" r="4.1"/>
      </g>
      <!-- Inner brim cream tint for seamless scalloped puff -->
      <path d="M13.5 57.6 Q32 63.4 50.5 57.6" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M16 58.8 Q32 63.2 48 58.8" stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
      <!-- Fluffy golden apex pom-pom -->
      <g stroke="#d97706" stroke-opacity="0.48" stroke-width="1.1">
        <circle cx="27.2" cy="12.6" r="4.4" fill="url(#rmBdayPom)"/>
        <circle cx="36.8" cy="12.6" r="4.4" fill="url(#rmBdayPom)"/>
        <circle cx="32" cy="8.2" r="4.8" fill="url(#rmBdayPom)"/>
        <circle cx="29.5" cy="15.2" r="4.1" fill="url(#rmBdayPom)"/>
        <circle cx="34.5" cy="15.2" r="4.1" fill="url(#rmBdayPom)"/>
      </g>
      <circle cx="32" cy="11.8" r="5.3" fill="url(#rmBdayPom)"/>
      <circle cx="30" cy="9.6" r="1.8" fill="#ffffff" opacity="0.82"/>
    `;
    return svg;
  }

  function mount() {
    const banner = document.querySelector(".creator-news-banner");
    const slot = banner && banner.querySelector(".creator-news-avatar-slot");
    if (!banner || !slot || slot.querySelector(".bday-green-hat")) return;

    injectStyles();
    banner.classList.add("has-bday-fx");

    // Mount mini birthday cone hat on avatar slot
    slot.appendChild(createBirthdayHatSvg());

    // Mount card-scoped confetti canvas (z-index 3: strictly under z-index 4 avatar slot)
    let canvas = banner.querySelector(".bday-card-confetti");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "bday-card-confetti";
      canvas.setAttribute("aria-hidden", "true");
      banner.appendChild(canvas);
    }

    const triggerBurst = () => {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const nowTs = performance.now();
      if (nowTs - lastBurstTs < COOLDOWN_MS) return;
      lastBurstTs = nowTs;

      const bannerRect = banner.getBoundingClientRect();
      const slotRect = slot.getBoundingClientRect();
      if (!bannerRect.width || !bannerRect.height) return;

      const originX = slotRect.left - bannerRect.left + slotRect.width * 0.5;
      const originY = slotRect.top - bannerRect.top + slotRect.height * 0.5;
      const innerRadius = Math.max(16, Math.min(slotRect.width, slotRect.height) * 0.42);

      const fire = (mod) => {
        if (!mod || typeof mod.launchCardConfetti !== "function") return;
        mod.launchCardConfetti(canvas, originX, originY, {
          width: bannerRect.width,
          height: bannerRect.height,
          innerRadius,
        });
      };

      if (celebrationMod) {
        fire(celebrationMod);
      } else {
        ensureCelebration().then(fire);
      }
    };

    banner.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      triggerBurst();
    });

    // Touch fallback: tapping the avatar itself pops the birthday confetti without blocking the follow CTA
    slot.addEventListener("click", (e) => {
      if (e.pointerType === "mouse") return;
      triggerBurst();
    });

    // Pre-warm celebration.js quietly on idle on Dec 31 so first hover fires with 0ms latency
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => ensureCelebration(), { timeout: 1500 });
    } else {
      window.setTimeout(() => ensureCelebration(), 400);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
