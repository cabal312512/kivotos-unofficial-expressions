/* Kivotos Seasonal Module — Pre-Rendered HiDPI Snowflakes & Christmas Items
 * Completely isolated from core app.js/style.css. All artwork is rasterized once
 * onto tiny offscreen canvases so runtime animation uses fast ctx.drawImage() only.
 */
(() => {
  "use strict";

  function makeCanvas(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return c;
  }

  function ensureRoundRect(ctx) {
    if (typeof ctx.roundRect === "function") return;
    ctx.roundRect = function (x, y, w, h, r) {
      const radius = Math.min(Array.isArray(r) ? r[0] : r || 0, Math.abs(w) / 2, Math.abs(h) / 2);
      this.moveTo(x + radius, y);
      this.arcTo(x + w, y, x + w, y + h, radius);
      this.arcTo(x + w, y + h, x, y + h, radius);
      this.arcTo(x, y + h, x, y, radius);
      this.arcTo(x, y, x + w, y, radius);
      this.closePath();
    };
  }

  function buildSnowSprites() {
    const S = 112;
    const scale = S / 72;
    const mid = S / 2;
    const out = [];

    // Helper: draw 6-fold or 8-fold symmetric snowflake with icy halo so it pops on light sky/white cards
    function createFlake(drawArms, folds = 6) {
      const c = makeCanvas(S);
      const ctx = c.getContext("2d");
      ctx.translate(mid, mid);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Pass 1: crisp glacier-blue contour/glow for legibility on bright daylight background
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.shadowColor = "rgba(14, 165, 233, 0.42)";
      ctx.shadowBlur = Math.round(4 * scale);
      for (let i = 0; i < folds; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / folds);
        drawArms(ctx, true);
        ctx.restore();
      }
      ctx.restore();

      // Pass 2: pure bright crystalline white core
      ctx.strokeStyle = "#ffffff";
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < folds; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / folds);
        drawArms(ctx, false);
        ctx.restore();
      }
      return c;
    }

    // 1. Classic 6-point fern dendrite crystal
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 4.2 : 2.1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -25);
        ctx.moveTo(0, -10);
        ctx.lineTo(-6.5, -15.5);
        ctx.moveTo(0, -10);
        ctx.lineTo(6.5, -15.5);
        ctx.moveTo(0, -17);
        ctx.lineTo(-4.8, -21.5);
        ctx.moveTo(0, -17);
        ctx.lineTo(4.8, -21.5);
        ctx.stroke();
      }, 6)
    );

    // 2. Schale diamond starburst crystal
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.8 : 1.9;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, -24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -26.5);
        ctx.lineTo(3.2, -21.5);
        ctx.lineTo(0, -17.5);
        ctx.lineTo(-3.2, -21.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(-5.2, -14.8);
        ctx.moveTo(0, -12);
        ctx.lineTo(5.2, -14.8);
        ctx.stroke();
      }, 6)
    );

    // 3. Delicate hexagonal lace plate with pearl tips
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.6 : 1.7;
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(6.1, -3.5);
        ctx.moveTo(0, -7);
        ctx.lineTo(0, -22.5);
        ctx.moveTo(0, -13);
        ctx.lineTo(-4.2, -16);
        ctx.moveTo(0, -13);
        ctx.lineTo(4.2, -16);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -24, isGlow ? 2.8 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }, 6)
    );

    // 4. Crisp 8-point frost compass sparkle
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.4 : 1.7;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -23);
        ctx.moveTo(0, -14);
        ctx.lineTo(-3.5, -17.5);
        ctx.moveTo(0, -14);
        ctx.lineTo(3.5, -17.5);
        ctx.stroke();
      }, 8)
    );

    // 5. Soft glowing snow powder bokeh orb
    const orb = makeCanvas(S);
    const octx = orb.getContext("2d");
    const g = octx.createRadialGradient(mid - 3, mid - 3, 2, mid, mid, 19);
    g.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    g.addColorStop(0.48, "rgba(224, 242, 254, 0.9)");
    g.addColorStop(0.78, "rgba(56, 189, 248, 0.36)");
    g.addColorStop(1, "rgba(56, 189, 248, 0)");
    octx.fillStyle = g;
    octx.beginPath();
    octx.arc(mid, mid, 19, 0, Math.PI * 2);
    octx.fill();
    out.push(orb);

    return out;
  }

  function buildItemSprites() {
    const S = 160;
    const scale = S / 96;
    const mid = S / 2;

    function createItem(id, palette, drawFn) {
      const c = makeCanvas(S);
      const ctx = c.getContext("2d");
      ensureRoundRect(ctx);
      ctx.save();
      ctx.translate(mid, mid);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Subtle warm-cool ambient shadow baked in once for crisp contrast over white cards
      ctx.shadowColor = "rgba(15, 35, 72, 0.24)";
      ctx.shadowBlur = Math.round(6 * scale);
      ctx.shadowOffsetY = Math.round(2 * scale);
      drawFn(ctx);
      ctx.restore();
      return { id, canvas: c, palette };
    }

    const items = [];

    // 1. Santa Hat
    items.push(
      createItem("santa_hat", ["#ef4444", "#ffffff", "#fbbf24", "#fca5a5"], (ctx) => {
        ctx.fillStyle = "#e11d48";
        ctx.strokeStyle = "#881337";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-24, 14);
        ctx.quadraticCurveTo(-18, -22, 10, -24);
        ctx.quadraticCurveTo(22, -23, 25, -8);
        ctx.quadraticCurveTo(10, -14, 14, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Highlight streak
        ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-14, 6);
        ctx.quadraticCurveTo(-9, -12, 6, -16);
        ctx.stroke();

        // Fluffy white cuff
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-27, 10, 48, 13, 6.5);
        ctx.fill();
        ctx.stroke();

        // Pom-pom
        ctx.beginPath();
        ctx.arc(25, -4, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 2. Decorated Christmas Tree
    items.push(
      createItem("xmas_tree", ["#10b981", "#fbbf24", "#ef4444", "#38bdf8"], (ctx) => {
        // Trunk
        ctx.fillStyle = "#92400e";
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 2;
        ctx.fillRect(-5.5, 19, 11, 11);
        ctx.strokeRect(-5.5, 19, 11, 11);

        // 3 pine tiers
        const tiers = [
          [0, -24, 16, -4],
          [0, -13, 22, 8],
          [0, -1, 27, 21],
        ];
        ctx.fillStyle = "#16a34a";
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 2.2;
        for (const [tx, ty, hw, by] of tiers) {
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(tx + hw, by);
          ctx.quadraticCurveTo(tx, by + 4, tx - hw, by);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Gold star topper
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 7.5 : 3.4;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const x = Math.cos(a) * r;
          const y = -26 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Colorful baubles
        const baubles = [
          [-7, -5, "#ef4444"],
          [8, 1, "#38bdf8"],
          [-11, 11, "#facc15"],
          [3, 13, "#f43f5e"],
          [14, 16, "#fbbf24"],
        ];
        for (const [bx, by, col] of baubles) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(bx, by, 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      })
    );

    // 3. Festive Gift Box
    items.push(
      createItem("gift_box", ["#ef4444", "#facc15", "#38bdf8", "#ffffff"], (ctx) => {
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.roundRect(-21, -8, 42, 34, 4);
        ctx.fill();
        ctx.stroke();

        // Lid
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath();
        ctx.roundRect(-24, -15, 48, 11, 3.5);
        ctx.fill();
        ctx.stroke();

        // Gold cross ribbon
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.7;
        ctx.fillRect(-4.5, -15, 9, 41);
        ctx.strokeRect(-4.5, -15, 9, 41);
        ctx.fillRect(-21, 5, 42, 7.5);
        ctx.strokeRect(-21, 5, 42, 7.5);

        // Bow loops
        ctx.beginPath();
        ctx.ellipse(-9, -20, 8.5, 5, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(9, -20, 8.5, 5, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -17, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 4. Golden Jingle Bell
    items.push(
      createItem("jingle_bell", ["#facc15", "#f59e0b", "#ef4444", "#22c55e"], (ctx) => {
        // Clapper
        ctx.fillStyle = "#b45309";
        ctx.beginPath();
        ctx.arc(0, 22, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Bell body
        const g = ctx.createLinearGradient(-20, -14, 20, 20);
        g.addColorStop(0, "#fef08a");
        g.addColorStop(0.5, "#facc15");
        g.addColorStop(1, "#d97706");
        ctx.fillStyle = g;
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, -19);
        ctx.bezierCurveTo(18, -19, 17, 4, 25, 17);
        ctx.quadraticCurveTo(0, 23, -25, 17);
        ctx.bezierCurveTo(-17, 4, -18, -19, 0, -19);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Gloss highlight
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-10, -8);
        ctx.quadraticCurveTo(-13, 3, -15, 11);
        ctx.stroke();

        // Holly & red ribbon bow at top
        ctx.fillStyle = "#16a34a";
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(-11, -18, 8, 4.2, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(11, -18, 8, 4.2, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.beginPath();
        ctx.arc(0, -18, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 5. Peppermint Candy Cane
    items.push(
      createItem("candy_cane", ["#ef4444", "#ffffff", "#fda4af", "#38bdf8"], (ctx) => {
        ctx.rotate(0.28);
        // Base white cane
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 15;
        ctx.beginPath();
        ctx.arc(0, -11, 12, Math.PI, 0, false);
        ctx.lineTo(12, 23);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 11.5;
        ctx.stroke();

        // Red peppermint stripes clipped inside stroke via dashed overlay
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 11;
        ctx.setLineDash([7.5, 7.5]);
        ctx.beginPath();
        ctx.arc(0, -11, 12, Math.PI, 0, false);
        ctx.lineTo(12, 23);
        ctx.stroke();
        ctx.setLineDash([]);

        // Glossy specular line
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, -11, 9.2, Math.PI + 0.2, -0.1, false);
        ctx.lineTo(9.2, 21);
        ctx.stroke();
      })
    );

    // 6. Cute Snowman
    items.push(
      createItem("snowman", ["#ffffff", "#38bdf8", "#ef4444", "#fb923c"], (ctx) => {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 14, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -7, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Red scarf
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.roundRect(-12, 1, 24, 6, 3);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(4, 5, 6, 12, 2.5);
        ctx.fill();
        ctx.stroke();

        // Mini top hat
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-13, -20, 26, 3.5);
        ctx.fillRect(-8.5, -31, 17, 12);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-8.5, -23, 17, 3);

        // Eyes, rosy cheeks, carrot nose & buttons (each circle in its own path so no connecting lines appear)
        ctx.fillStyle = "#0f172a";
        const dots = [
          [-4.2, -9.5, 1.8],
          [4.2, -9.5, 1.8],
          [0, 12, 1.8],
          [0, 18.5, 1.8],
        ];
        for (let i = 0; i < dots.length; i++) {
          ctx.beginPath();
          ctx.arc(dots[i][0], dots[i][1], dots[i][2], 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "rgba(251, 113, 133, 0.55)";
        ctx.beginPath();
        ctx.arc(-7.5, -6, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(7.5, -6, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(0, -7.5);
        ctx.lineTo(9.5, -5);
        ctx.lineTo(0, -3.5);
        ctx.closePath();
        ctx.fill();
      })
    );

    // 7. Christmas Stocking
    items.push(
      createItem("stocking", ["#ef4444", "#22c55e", "#ffffff", "#facc15"], (ctx) => {
        ctx.fillStyle = "#e11d48";
        ctx.strokeStyle = "#881337";
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.moveTo(-7, -18);
        ctx.lineTo(13, -18);
        ctx.lineTo(13, 10);
        ctx.quadraticCurveTo(13, 25, -4, 25);
        ctx.lineTo(-14, 25);
        ctx.arc(-14, 15.5, 9.5, Math.PI / 2, (Math.PI * 3) / 2, false);
        ctx.lineTo(-7, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Gold toe & heel patches
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(-16, 15.5, 6.5, Math.PI / 2, (Math.PI * 3) / 2, false);
        ctx.fill();
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(-7, -6, 20, 5);

        // Fluffy cuff
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-10, -24, 26, 11, 5);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 8. Gingerbread Man
    items.push(
      createItem("gingerbread", ["#d97706", "#f59e0b", "#ffffff", "#ef4444"], (ctx) => {
        ctx.fillStyle = "#c97a35";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 2.3;

        // Limbs & body
        ctx.beginPath();
        ctx.roundRect(-22, -4, 44, 10, 5);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(-12, -4, 24, 22, 8);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(-13, 10, 10, 18, 5);
        ctx.roundRect(3, 10, 10, 18, 5);
        ctx.fill();
        ctx.stroke();

        // Head
        ctx.beginPath();
        ctx.arc(0, -14, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Icing smile, eyes & buttons
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-4.5, -16, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(4.5, -16, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -13, 5.5, 0.25, Math.PI - 0.25);
        ctx.stroke();

        // Red bow tie & colorful icing buttons
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.moveTo(0, -2.5);
        ctx.lineTo(-6, -5.5);
        ctx.lineTo(-6, 0.5);
        ctx.closePath();
        ctx.moveTo(0, -2.5);
        ctx.lineTo(6, -5.5);
        ctx.lineTo(6, 0.5);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(0, 5.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(0, 12.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
      })
    );

    // 9. Christmas Wreath
    items.push(
      createItem("wreath", ["#16a34a", "#ef4444", "#facc15", "#4ade80"], (ctx) => {
        ctx.strokeStyle = "#15803d";
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 7;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Holly berries & gold dots
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#facc15";
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 18, Math.sin(a) * 18, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Red ribbon bow at bottom
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.ellipse(-8.5, 19, 8, 4.8, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(8.5, 19, 8, 4.8, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 18.5, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 10. Cute Red-Nose Reindeer
    items.push(
      createItem("reindeer", ["#b45309", "#ef4444", "#facc15", "#fef3c7"], (ctx) => {
        // Antlers
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(-10, -14);
        ctx.lineTo(-17, -28);
        ctx.moveTo(-14, -22);
        ctx.lineTo(-23, -22);
        ctx.moveTo(-14, -20);
        ctx.lineTo(-10, -27);
        ctx.moveTo(10, -14);
        ctx.lineTo(17, -28);
        ctx.moveTo(14, -22);
        ctx.lineTo(23, -22);
        ctx.moveTo(14, -20);
        ctx.lineTo(10, -27);
        ctx.stroke();

        // Ears
        ctx.fillStyle = "#b45309";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-18, -7, 6.5, 4, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(18, -7, 6.5, 4, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Head
        ctx.beginPath();
        ctx.ellipse(0, 3, 18, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Snout patch
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.ellipse(0, 9.5, 11.5, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(-6.5, -2, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(6.5, -2, 2.4, 0, Math.PI * 2);
        ctx.fill();

        // Iconic glowing red nose
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 6.5, 5.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        ctx.beginPath();
        ctx.arc(-1.8, 4.8, 1.7, 0, Math.PI * 2);
        ctx.fill();
      })
    );

    return items;
  }

  window.KivotosChristmasSprites = {
    buildSnowSprites,
    buildItemSprites,
  };
})();
