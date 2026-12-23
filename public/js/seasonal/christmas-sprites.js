/* Kivotos Seasonal Module — Pre-Rendered HiDPI Snowflakes & Christmas Items
 * Completely isolated from core app.js/style.css. All artwork is rasterized once
 * onto offscreen canvases so runtime animation uses fast ctx.drawImage() only.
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

  function get2dContext(c, soft) {
    return soft ? c.getContext("2d", { willReadFrequently: true }) : c.getContext("2d");
  }

  function buildSnowSprites(opts) {
    const soft = Boolean(opts && opts.software);
    const S = 112;
    const scale = S / 72;
    const mid = S / 2;
    const out = [];

    // Helper: crisp 6-fold or 8-fold symmetric snowflake with tight glacier contour (zero muddy blur)
    function createFlake(drawArms, folds = 6) {
      const c = makeCanvas(S);
      const ctx = get2dContext(c, soft);
      ctx.translate(mid, mid);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Pass 1: clean glacier-blue contour for crisp legibility over bright white cards
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.78)";
      ctx.fillStyle = "rgba(56, 189, 248, 0.54)";
      ctx.shadowColor = "rgba(14, 165, 233, 0.34)";
      ctx.shadowBlur = Math.round(2.4 * scale);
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
        ctx.lineWidth = isGlow ? 4.0 : 2.1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -25);
        ctx.moveTo(0, -10);
        ctx.lineTo(-6.4, -15.4);
        ctx.moveTo(0, -10);
        ctx.lineTo(6.4, -15.4);
        ctx.moveTo(0, -17.2);
        ctx.lineTo(-4.6, -21.4);
        ctx.moveTo(0, -17.2);
        ctx.lineTo(4.6, -21.4);
        ctx.stroke();
      }, 6)
    );

    // 2. Schale diamond starburst crystal
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.6 : 1.9;
        ctx.beginPath();
        ctx.moveTo(0, -3.5);
        ctx.lineTo(0, -23.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -26.5);
        ctx.lineTo(3.1, -21.5);
        ctx.lineTo(0, -17.5);
        ctx.lineTo(-3.1, -21.5);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -11.8);
        ctx.lineTo(-5.0, -14.8);
        ctx.moveTo(0, -11.8);
        ctx.lineTo(5.0, -14.8);
        ctx.stroke();
      }, 6)
    );

    // 3. Delicate hexagonal lace plate with pearl tips
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.4 : 1.75;
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(6.06, -3.5);
        ctx.moveTo(0, -7);
        ctx.lineTo(0, -22.2);
        ctx.moveTo(0, -13);
        ctx.lineTo(-4.2, -16);
        ctx.moveTo(0, -13);
        ctx.lineTo(4.2, -16);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -23.8, isGlow ? 2.7 : 1.85, 0, Math.PI * 2);
        ctx.fill();
      }, 6)
    );

    // 4. Crisp 8-point frost compass sparkle
    out.push(
      createFlake((ctx, isGlow) => {
        ctx.lineWidth = isGlow ? 3.3 : 1.75;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -23.5);
        ctx.moveTo(0, -14);
        ctx.lineTo(-3.5, -17.5);
        ctx.moveTo(0, -14);
        ctx.lineTo(3.5, -17.5);
        ctx.stroke();
      }, 8)
    );

    // 5. Crisp luminous snow powder bokeh orb (properly scaled to S)
    const orb = makeCanvas(S);
    const octx = get2dContext(orb, soft);
    const r = 22 * scale;
    const g = octx.createRadialGradient(mid - 3 * scale, mid - 3 * scale, 1.5 * scale, mid, mid, r);
    g.addColorStop(0, "rgba(255, 255, 255, 0.99)");
    g.addColorStop(0.46, "rgba(224, 242, 254, 0.92)");
    g.addColorStop(0.76, "rgba(56, 189, 248, 0.36)");
    g.addColorStop(1, "rgba(56, 189, 248, 0)");
    octx.fillStyle = g;
    octx.beginPath();
    octx.arc(mid, mid, r, 0, Math.PI * 2);
    octx.fill();
    out.push(orb);

    return out;
  }

  function buildItemSprites(opts) {
    const soft = Boolean(opts && opts.software);
    const S = 192;
    const scale = S / 96;
    const mid = S / 2;

    // Bake each sticker onto a crisp vector offscreen canvas, then apply ONE clean outer drop-shadow pass
    // (eliminates muddy internal shadow halos around strokes and sub-parts while preserving zero runtime cost).
    function createItem(id, palette, drawFn) {
      const art = makeCanvas(S);
      const actx = get2dContext(art, soft);
      ensureRoundRect(actx);
      actx.save();
      actx.translate(mid, mid);
      actx.scale(scale, scale);
      actx.lineCap = "round";
      actx.lineJoin = "round";
      drawFn(actx);
      actx.restore();

      const out = makeCanvas(S);
      const octx = get2dContext(out, soft);
      octx.save();
      octx.shadowColor = "rgba(15, 35, 72, 0.22)";
      octx.shadowBlur = Math.round(3.2 * scale);
      octx.shadowOffsetY = Math.round(1.6 * scale);
      octx.drawImage(art, 0, 0);
      octx.restore();
      return { id, canvas: out, palette };
    }

    const items = [];

    // 1. Santa Hat — balanced dome curve, clean centered plush cuff & nestled pom-pom
    items.push(
      createItem("santa_hat", ["#ef4444", "#ffffff", "#fbbf24", "#fca5a5"], (ctx) => {
        const redGrad = ctx.createLinearGradient(-22, -22, 18, 16);
        redGrad.addColorStop(0, "#fb7185");
        redGrad.addColorStop(0.32, "#e11d48");
        redGrad.addColorStop(1, "#be123c");

        ctx.fillStyle = redGrad;
        ctx.strokeStyle = "#881337";
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(-22, 13);
        ctx.bezierCurveTo(-20, -14, -4, -27, 13, -23);
        ctx.bezierCurveTo(23, -20.5, 27, -12, 24.5, -3.5);
        ctx.bezierCurveTo(16, -9.5, 11, -3, 14, 13);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Crisp silk highlight arc
        ctx.strokeStyle = "rgba(255, 255, 255, 0.48)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-14.5, 6);
        ctx.quadraticCurveTo(-10, -12, 5.5, -16.5);
        ctx.stroke();

        // Plush white cuff (balanced around hat base)
        const cuffGrad = ctx.createLinearGradient(0, 9, 0, 22);
        cuffGrad.addColorStop(0, "#ffffff");
        cuffGrad.addColorStop(1, "#e8f0f8");
        ctx.fillStyle = cuffGrad;
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.roundRect(-25.5, 9.5, 44, 12.5, 6.25);
        ctx.fill();
        ctx.stroke();

        // Pom-pom seated neatly at drooping tip
        const pomGrad = ctx.createRadialGradient(22.5, -4, 1, 24.5, -2, 7.5);
        pomGrad.addColorStop(0, "#ffffff");
        pomGrad.addColorStop(1, "#e2ecf6");
        ctx.fillStyle = pomGrad;
        ctx.beginPath();
        ctx.arc(24.5, -2, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 2. Decorated Christmas Tree — proper bottom-to-top pine layering, crisp star & glossy baubles
    items.push(
      createItem("xmas_tree", ["#10b981", "#fbbf24", "#ef4444", "#38bdf8"], (ctx) => {
        // Rounded trunk
        const trunkGrad = ctx.createLinearGradient(-5, 18, 5, 30);
        trunkGrad.addColorStop(0, "#b45309");
        trunkGrad.addColorStop(1, "#78350f");
        ctx.fillStyle = trunkGrad;
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.roundRect(-5.5, 19, 11, 11, [0, 0, 3, 3]);
        ctx.fill();
        ctx.stroke();

        // 3 pine tiers drawn bottom -> middle -> top so upper branches cascade naturally over lower ones
        const tiers = [
          [0, -2, 26.5, 21.5, 3.6],
          [0, -13.5, 21.5, 8.5, 3.2],
          [0, -24.5, 15.5, -4, 2.8],
        ];
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 2.0;
        for (const [tx, ty, hw, by, dip] of tiers) {
          const g = ctx.createLinearGradient(0, ty, 0, by + dip);
          g.addColorStop(0, "#22c55e");
          g.addColorStop(1, "#15803d");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.quadraticCurveTo(tx + hw * 0.48, (ty + by) * 0.54, tx + hw, by);
          ctx.quadraticCurveTo(tx, by + dip, tx - hw, by);
          ctx.quadraticCurveTo(tx - hw * 0.48, (ty + by) * 0.54, tx, ty);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Crisp symmetric 5-point gold star topper
        const starGrad = ctx.createLinearGradient(0, -34, 0, -19);
        starGrad.addColorStop(0, "#fef08a");
        starGrad.addColorStop(1, "#f59e0b");
        ctx.fillStyle = starGrad;
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 7.6 : 3.3;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const x = Math.cos(a) * r;
          const y = -26.5 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 5 clean baubles with tiny specular shine
        const baubles = [
          [-6.2, -6.2, "#ef4444", "#991b1b"],
          [7.5, 1.5, "#38bdf8", "#0369a1"],
          [-10.5, 12.2, "#facc15", "#a16207"],
          [2.8, 13.5, "#f43f5e", "#9f1239"],
          [13.8, 16.5, "#fbbf24", "#b45309"],
        ];
        ctx.lineWidth = 1.1;
        for (const [bx, by, col, rim] of baubles) {
          ctx.fillStyle = col;
          ctx.strokeStyle = rim;
          ctx.beginPath();
          ctx.arc(bx, by, 3.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.beginPath();
          ctx.arc(bx - 0.9, by - 0.9, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      })
    );

    // 3. Festive Gift Box — crisp lid overhang, seamless satin cross-ribbon & symmetric bow
    items.push(
      createItem("gift_box", ["#ef4444", "#facc15", "#38bdf8", "#ffffff"], (ctx) => {
        const boxGrad = ctx.createLinearGradient(0, -6, 0, 26);
        boxGrad.addColorStop(0, "#f43f5e");
        boxGrad.addColorStop(1, "#dc2626");
        ctx.fillStyle = boxGrad;
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.roundRect(-20.5, -5.5, 41, 31.5, [0, 0, 4.5, 4.5]);
        ctx.fill();
        ctx.stroke();

        // Subtle under-lid shade band
        ctx.fillStyle = "rgba(136, 19, 55, 0.16)";
        ctx.fillRect(-19.4, -4.4, 38.8, 3.2);

        // Lid
        const lidGrad = ctx.createLinearGradient(0, -15, 0, -4);
        lidGrad.addColorStop(0, "#fb7185");
        lidGrad.addColorStop(1, "#e11d48");
        ctx.fillStyle = lidGrad;
        ctx.beginPath();
        ctx.roundRect(-23.5, -14.5, 47, 10.5, 3.5);
        ctx.fill();
        ctx.stroke();

        // Seamless gold cross-ribbon (horizontal then vertical, clean outer edges with no crossing seam)
        const ribGrad = ctx.createLinearGradient(-5, -14, 5, 26);
        ribGrad.addColorStop(0, "#fef08a");
        ribGrad.addColorStop(0.55, "#facc15");
        ribGrad.addColorStop(1, "#eab308");
        ctx.fillStyle = ribGrad;
        ctx.strokeStyle = "#b45309";
        ctx.lineWidth = 1.6;

        // Horizontal ribbon
        ctx.beginPath();
        ctx.rect(-20.5, 6.5, 41, 7);
        ctx.fill();
        ctx.stroke();

        // Vertical ribbon over top
        ctx.beginPath();
        ctx.rect(-4.2, -14.5, 8.4, 40.5);
        ctx.fill();
        ctx.stroke();

        // Symmetric sculpted ribbon bow loops tucked cleanly into center knot
        ctx.beginPath();
        ctx.moveTo(0, -14.5);
        ctx.bezierCurveTo(-5, -24.5, -18, -24.5, -16.5, -16.5);
        ctx.bezierCurveTo(-15.5, -12, -5, -12.5, 0, -14.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -14.5);
        ctx.bezierCurveTo(5, -24.5, 18, -24.5, 16.5, -16.5);
        ctx.bezierCurveTo(15.5, -12, 5, -12.5, 0, -14.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(-3.6, -17.5, 7.2, 6, 2.8);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 4. Golden Jingle Bell — classic flared bell curve, clean inner lip, symmetric leaves & berry
    items.push(
      createItem("jingle_bell", ["#facc15", "#f59e0b", "#ef4444", "#22c55e"], (ctx) => {
        // Clapper behind bell lip
        ctx.fillStyle = "#b45309";
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 21.5, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Bell body
        const bellGrad = ctx.createLinearGradient(-20, -15, 22, 20);
        bellGrad.addColorStop(0, "#fef9c3");
        bellGrad.addColorStop(0.38, "#facc15");
        bellGrad.addColorStop(0.82, "#f59e0b");
        bellGrad.addColorStop(1, "#d97706");
        ctx.fillStyle = bellGrad;
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(0, -18.5);
        ctx.bezierCurveTo(14.5, -18.5, 16.5, -1, 21.5, 11.5);
        ctx.quadraticCurveTo(24.5, 16.5, 22, 18.5);
        ctx.quadraticCurveTo(0, 23.5, -22, 18.5);
        ctx.quadraticCurveTo(-24.5, 16.5, -21.5, 11.5);
        ctx.bezierCurveTo(-16.5, -1, -14.5, -18.5, 0, -18.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Crisp metallic specular curve
        ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-9, -8.5);
        ctx.quadraticCurveTo(-12.5, 2.5, -15, 11.5);
        ctx.stroke();

        // Symmetric pointed holly leaves
        const leafGrad = ctx.createLinearGradient(0, -24, 0, -12);
        leafGrad.addColorStop(0, "#22c55e");
        leafGrad.addColorStop(1, "#15803d");
        ctx.fillStyle = leafGrad;
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 1.6;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, -17.5);
          ctx.quadraticCurveTo(dir * 9, -24, dir * 17.5, -19.5);
          ctx.quadraticCurveTo(dir * 11, -12, 0, -17.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Glossy crimson berry
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -18, 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.arc(-1.3, -19.2, 1.2, 0, Math.PI * 2);
        ctx.fill();
      })
    );

    // 5. Peppermint Candy Cane — razor-sharp clipped stripes (zero blobby round-cap dashes)
    items.push(
      createItem("candy_cane", ["#ef4444", "#ffffff", "#fda4af", "#38bdf8"], (ctx) => {
        ctx.save();
        ctx.rotate(0.24);
        ctx.translate(-2, 2);

        // Build clean cane body on a local temp layer so red peppermint stripes clip cleanly inside the white candy
        const tmp = makeCanvas(S);
        const tctx = get2dContext(tmp, soft);
        tctx.translate(mid, mid);
        tctx.scale(scale, scale);
        tctx.lineCap = "round";
        tctx.lineJoin = "round";

        // Base white cane fill
        tctx.strokeStyle = "#ffffff";
        tctx.lineWidth = 11.6;
        tctx.beginPath();
        tctx.arc(0, -11, 11.5, Math.PI, 0, false);
        tctx.lineTo(11.5, 22);
        tctx.stroke();

        // Diagonal crisp red peppermint stripes strictly clipped inside the white cane
        tctx.globalCompositeOperation = "source-atop";
        tctx.fillStyle = "#ef4444";
        tctx.save();
        tctx.rotate(-0.55);
        for (let y = -48; y <= 48; y += 11.5) {
          tctx.fillRect(-38, y, 76, 5.2);
        }
        tctx.restore();

        // Soft glossy cylindrical specular strip
        tctx.strokeStyle = "rgba(255, 255, 255, 0.56)";
        tctx.lineWidth = 2.2;
        tctx.beginPath();
        tctx.arc(0, -11, 9.2, Math.PI + 0.18, -0.08, false);
        tctx.lineTo(9.2, 20.5);
        tctx.stroke();
        tctx.globalCompositeOperation = "source-over";

        // Outer clean contour behind striped cane
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 15.2;
        ctx.beginPath();
        ctx.arc(0, -11, 11.5, Math.PI, 0, false);
        ctx.lineTo(11.5, 22);
        ctx.stroke();

        // Composite striped cane centered over contour
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        // Apply same rotation/translation around mid
        ctx.translate(mid, mid);
        ctx.rotate(0.24);
        ctx.translate(-2 * scale, 2 * scale);
        ctx.drawImage(tmp, -mid, -mid);
        ctx.restore();
        ctx.restore();
      })
    );

    // 6. Cute Snowman — clean ice-shaded snowballs, tailored rounded hat, smooth scarf & carrot nose
    items.push(
      createItem("snowman", ["#ffffff", "#38bdf8", "#ef4444", "#fb923c"], (ctx) => {
        // Lower & upper snowballs with gentle ice shading
        const bodyGrad = ctx.createRadialGradient(-4, 9, 2, 0, 14, 17);
        bodyGrad.addColorStop(0, "#ffffff");
        bodyGrad.addColorStop(1, "#e6f1fb");
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 14, 15.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const headGrad = ctx.createRadialGradient(-3, -10, 1.5, 0, -6.5, 13);
        headGrad.addColorStop(0, "#ffffff");
        headGrad.addColorStop(1, "#eaf3fc");
        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.arc(0, -6.5, 11.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cozy red scarf (tail tucked cleanly behind neck band)
        ctx.fillStyle = "#dc2626";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(4.5, 4.5, 6.2, 12.5, 2.8);
        ctx.fill();
        ctx.stroke();

        const scarfGrad = ctx.createLinearGradient(-12, 1, 12, 7);
        scarfGrad.addColorStop(0, "#f43f5e");
        scarfGrad.addColorStop(1, "#dc2626");
        ctx.fillStyle = scarfGrad;
        ctx.beginPath();
        ctx.roundRect(-12, 1.2, 24, 5.8, 2.9);
        ctx.fill();
        ctx.stroke();

        // Crisp rounded top hat
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-8.5, -30.5, 17, 12.5, [3, 3, 0, 0]);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-7.7, -22.5, 15.4, 3.2);
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.roundRect(-13.5, -20.2, 27, 3.8, 1.9);
        ctx.fill();
        ctx.stroke();

        // Eyes & buttons
        ctx.fillStyle = "#0f172a";
        const dots = [
          [-4.2, -9.2, 1.75],
          [4.2, -9.2, 1.75],
          [0, 12.2, 1.75],
          [0, 18.5, 1.75],
        ];
        for (let i = 0; i < dots.length; i++) {
          ctx.beginPath();
          ctx.arc(dots[i][0], dots[i][1], dots[i][2], 0, Math.PI * 2);
          ctx.fill();
        }
        // Subtle eye sparkles
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(-4.7, -9.8, 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(3.7, -9.8, 0.55, 0, Math.PI * 2);
        ctx.fill();

        // Soft rosy cheeks
        ctx.fillStyle = "rgba(251, 113, 133, 0.48)";
        ctx.beginPath();
        ctx.ellipse(-7.4, -5.8, 2.5, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(7.4, -5.8, 2.5, 1.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Clean tapered carrot nose
        ctx.fillStyle = "#f97316";
        ctx.strokeStyle = "#c2410c";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -7.2);
        ctx.lineTo(9.2, -5.2);
        ctx.lineTo(0, -3.4);
        ctx.quadraticCurveTo(-1.2, -5.3, 0, -7.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      })
    );

    // 7. Christmas Stocking — clipped green band & matching golden toe patch inside crisp outer outline
    items.push(
      createItem("stocking", ["#ef4444", "#22c55e", "#ffffff", "#facc15"], (ctx) => {
        const defineBoot = () => {
          ctx.beginPath();
          ctx.moveTo(-6.5, -17);
          ctx.lineTo(13.5, -17);
          ctx.lineTo(13.5, 9.5);
          ctx.quadraticCurveTo(13.5, 25, -3.5, 25);
          ctx.lineTo(-13.5, 25);
          ctx.arc(-13.5, 15.5, 9.5, Math.PI / 2, (Math.PI * 3) / 2, false);
          ctx.lineTo(-6.5, 6);
          ctx.closePath();
        };

        const bootGrad = ctx.createLinearGradient(-16, -16, 14, 24);
        bootGrad.addColorStop(0, "#f43f5e");
        bootGrad.addColorStop(1, "#be123c");

        ctx.save();
        defineBoot();
        ctx.fillStyle = bootGrad;
        ctx.fill();
        ctx.clip();

        // Cleanly clipped green stripe & perfectly aligned golden toe patch
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(-10, -5.5, 28, 5.2);
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(-18.5, 15.5, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Crisp unbroken outer boot contour
        ctx.strokeStyle = "#881337";
        ctx.lineWidth = 2.1;
        defineBoot();
        ctx.stroke();

        // Plush centered white cuff
        const cuffGrad = ctx.createLinearGradient(0, -24, 0, -13);
        cuffGrad.addColorStop(0, "#ffffff");
        cuffGrad.addColorStop(1, "#e8f0f8");
        ctx.fillStyle = cuffGrad;
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.roundRect(-9.5, -24, 26, 10.5, 5);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 8. Gingerbread Man — unified seamless baked-cookie outline (zero ugly internal joint seams)
    items.push(
      createItem("gingerbread", ["#d97706", "#f59e0b", "#ffffff", "#ef4444"], (ctx) => {
        const drawShapes = () => {
          ctx.beginPath();
          ctx.roundRect(-22, -4.5, 44, 9.8, 4.9);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(-11.8, -4.5, 23.6, 22, 8);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(-12.2, 9.5, 9.6, 18.5, 4.8);
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(2.6, 9.5, 9.6, 18.5, 4.8);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, -14.2, 12.2, 0, Math.PI * 2);
          ctx.fill();
        };

        // Pass 1: stroke unified outer silhouette first so joint lines vanish completely
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.roundRect(-22, -4.5, 44, 9.8, 4.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(-11.8, -4.5, 23.6, 22, 8);
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(-12.2, 9.5, 9.6, 18.5, 4.8);
        ctx.stroke();
        ctx.beginPath();
        ctx.roundRect(2.6, 9.5, 9.6, 18.5, 4.8);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -14.2, 12.2, 0, Math.PI * 2);
        ctx.stroke();

        // Pass 2: seamless warm gingerbread cookie fill over entire body
        const cookieGrad = ctx.createLinearGradient(0, -26, 0, 28);
        cookieGrad.addColorStop(0, "#dc8b42");
        cookieGrad.addColorStop(1, "#b45e1e");
        ctx.fillStyle = cookieGrad;
        drawShapes();

        // Crisp icing eyes & smile
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-4.4, -16, 1.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(4.4, -16, 1.95, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, -13.2, 5.2, 0.28, Math.PI - 0.28);
        ctx.stroke();

        // Rounded symmetric red bow tie
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.2;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, -2);
          ctx.quadraticCurveTo(dir * 6.5, -5.8, dir * 6.5, -2);
          ctx.quadraticCurveTo(dir * 6.5, 1.8, 0, -2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, -2, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // 2 crisp icing buttons
        ctx.lineWidth = 1.1;
        ctx.fillStyle = "#22c55e";
        ctx.strokeStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(0, 5.8, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#991b1b";
        ctx.beginPath();
        ctx.arc(0, 12.8, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 9. Christmas Wreath — layered crisp evergreen ring (replaces crude dashed stroke) + clean bow
    items.push(
      createItem("wreath", ["#16a34a", "#ef4444", "#facc15", "#4ade80"], (ctx) => {
        // Dark crisp evergreen outer & inner rim via thick stroke
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 16.4;
        ctx.beginPath();
        ctx.arc(0, -1, 17.5, 0, Math.PI * 2);
        ctx.stroke();

        // Main lush pine ring
        const pineGrad = ctx.createLinearGradient(-24, -24, 24, 24);
        pineGrad.addColorStop(0, "#22c55e");
        pineGrad.addColorStop(0.55, "#16a34a");
        pineGrad.addColorStop(1, "#15803d");
        ctx.strokeStyle = pineGrad;
        ctx.lineWidth = 12.6;
        ctx.beginPath();
        ctx.arc(0, -1, 17.5, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle crisp foliage leaf-ring highlight (12 symmetric soft leaf buds around circle)
        ctx.fillStyle = "rgba(134, 239, 172, 0.34)";
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          ctx.save();
          ctx.translate(Math.cos(a) * 17.5, -1 + Math.sin(a) * 17.5);
          ctx.rotate(a + 0.55);
          ctx.beginPath();
          ctx.ellipse(0, 0, 4.4, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 6 balanced alternating berries & gold pearls
        ctx.lineWidth = 1.1;
        for (let i = 0; i < 6; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 3;
          const bx = Math.cos(a) * 17.5;
          const by = -1 + Math.sin(a) * 17.5;
          if (i === 3) continue; // bottom slot reserved for bow
          ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#facc15";
          ctx.strokeStyle = i % 2 === 0 ? "#991b1b" : "#a16207";
          ctx.beginPath();
          ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Crisp symmetric red bow at bottom
        const bowGrad = ctx.createLinearGradient(-12, 13, 12, 23);
        bowGrad.addColorStop(0, "#f43f5e");
        bowGrad.addColorStop(1, "#dc2626");
        ctx.fillStyle = bowGrad;
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.6;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, 17);
          ctx.bezierCurveTo(dir * 5, 11, dir * 16.5, 11.5, dir * 15, 18.5);
          ctx.bezierCurveTo(dir * 13.5, 23.5, dir * 5, 22, 0, 17);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.roundRect(-3.6, 14, 7.2, 6, 2.8);
        ctx.fill();
        ctx.stroke();
      })
    );

    // 10. Cute Red-Nose Reindeer — smoothly curved symmetric antlers, warm shading & glossy nose
    items.push(
      createItem("reindeer", ["#b45309", "#ef4444", "#facc15", "#fef3c7"], (ctx) => {
        // Gracefully curved symmetric antlers
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 3.2;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 9.5, -12.5);
          ctx.quadraticCurveTo(dir * 14, -20, dir * 17.5, -28);
          ctx.moveTo(dir * 13.5, -20.5);
          ctx.quadraticCurveTo(dir * 18.5, -21, dir * 22.5, -23.5);
          ctx.moveTo(dir * 13.8, -19.5);
          ctx.quadraticCurveTo(dir * 11, -23.5, dir * 10.5, -27.5);
          ctx.stroke();
        }

        // Ears with subtle inner tone
        const furGrad = ctx.createLinearGradient(0, -14, 0, 21);
        furGrad.addColorStop(0, "#c87128");
        furGrad.addColorStop(1, "#9a4a12");
        ctx.strokeStyle = "#6b2f0b";
        ctx.lineWidth = 1.9;
        for (const dir of [-1, 1]) {
          ctx.fillStyle = furGrad;
          ctx.beginPath();
          ctx.ellipse(dir * 18, -6.5, 6.4, 3.8, dir * 0.38, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#fde68a";
          ctx.beginPath();
          ctx.ellipse(dir * 17.8, -6.4, 3.4, 1.7, dir * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }

        // Head
        ctx.fillStyle = furGrad;
        ctx.beginPath();
        ctx.ellipse(0, 3, 17.8, 16.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Warm cream snout patch
        const snoutGrad = ctx.createLinearGradient(0, 1, 0, 18);
        snoutGrad.addColorStop(0, "#fef3c7");
        snoutGrad.addColorStop(1, "#fde68a");
        ctx.fillStyle = snoutGrad;
        ctx.beginPath();
        ctx.ellipse(0, 9.5, 11.2, 8.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp eyes with tiny catchlights
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(-6.5, -2, 2.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(6.5, -2, 2.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(-7.2, -2.7, 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(5.8, -2.7, 0.75, 0, Math.PI * 2);
        ctx.fill();

        // Iconic glossy red nose
        const noseGrad = ctx.createRadialGradient(-1.5, 4.8, 0.8, 0, 6.5, 5.6);
        noseGrad.addColorStop(0, "#fb7185");
        noseGrad.addColorStop(0.45, "#ef4444");
        noseGrad.addColorStop(1, "#b91c1c");
        ctx.fillStyle = noseGrad;
        ctx.strokeStyle = "#991b1b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 6.5, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.beginPath();
        ctx.arc(-1.7, 4.9, 1.45, 0, Math.PI * 2);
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
