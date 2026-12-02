/* ---------- v967 the Titan scene, finished (from the cinematic-scene ideas the owner approved: "Build it all") ----------
   Two touches on v959's staging. A slow parallax: the Titan in the background and the fleet in the foreground drift very gently in
   opposite directions (a minute-long sway), so the two layers read at different depths. And the fleet is lit by the Titan: each ship in the
   battle line carries a soft glow of the Titan's own colour on the side facing it, as if backlit by the colossus above. */
{ const g0 = pnStage; pnStage = function (b, scr, W, H) { g0(b, scr, W, H); if (!b || !b.pnTF || !b.Q) return;
    try { const Q = b.Q, ti = Q.findIndex(q => q && q.role === "station" && PN_M[q.k]); if (ti < 0) return; const ph = performance.now() * .00011, sw = Math.sin(ph), sv = Math.cos(ph * .7);
      if (scr[ti]) scr[ti] = Object.assign({}, scr[ti], { x: scr[ti].x + sw * W * .025, y: scr[ti].y + sv * H * .006 });
      const R = []; Q.forEach((q, i) => { if (!q || q.side !== "a" || !scr[i]) return; scr[i] = Object.assign({}, scr[i], { x: scr[i].x - sw * W * .01 }); if (R.length < 70) R.push([scr[i].x, scr[i].y, scr[i].s || .58]); });
      b.pnRim = R; b.pnTi = scr[ti] ? [scr[ti].x, scr[ti].y] : null; } catch (e) {} }; }
/* drawn over the finished battle frame (the Titan's own picture is composited and masked on its own, so its draw cannot reach the fleet) */
function pnRimDraw(b) {
    try { if (b && b.pnTF && !b.lowFx && !b.ending && b.pnRim && b.pnRim.length && b.Q) { const q = b.Q.find(q => q && q.role === "station" && PN_M[q.k]); if (!q || !(TT[q.k] || MON[q.k])) return;
        const cv = $("#bcv"), ctx = cv && cv.getContext("2d"); if (!ctx) return; const k = cv.width / (cv.clientWidth || cv.width), c = TT[q.k] ? TT[q.k].ac : MON[q.k].rgb.split(",").map(v => v / 255), sp = glowSprite(`rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},1)`), tx = b.pnTi ? b.pnTi[0] : 0, ty = b.pnTi ? b.pnTi[1] : 0;
        ctx.save(); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalCompositeOperation = "lighter";
        for (const [x, y, s] of b.pnRim) { const rr = Math.max(15, 52 * s), dx = tx - x, dy = ty - y, dl = Math.hypot(dx, dy) || 1; ctx.globalAlpha = .42; ctx.drawImage(sp, x + dx / dl * rr * .35 - rr, y + dy / dl * rr * .35 - rr, rr * 2, rr * 2); }
        ctx.restore(); } } catch (e) {} }
