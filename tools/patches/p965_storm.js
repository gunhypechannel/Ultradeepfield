/* ---------- v965 Quetzalcoatl is a living storm (owner: "He should have more lightning elemental energy all around, electricity, sparks
   etc") ----------
   Over the live Titan, following its own spine as it moves: an electric aura along its body, arcs of lightning crawling along it and leaping
   off it, sparks spitting from its scales, and every few seconds a bolt from the storm above striking it. Blue-white for the Radiant Storm,
   violet with orange sparks for the Abyssal Tempest. */
{ const f0 = pnFx3; pnFx3 = function (k, o, J, s, a) { const r = f0.apply(this, arguments);
    try { const fam = PN_PUP[k]; if ((fam === "qtz_r" || fam === "qtz_f") && J) { const W = PNR.qtzW || (PNR.qtzW = []); let n = 0;
        for (let i = 0; i <= 30; i++) { const j = J["s" + i]; if (!j) continue; (W[n] || (W[n] = new TH.Vector3())); j.getWorldPosition(W[n]); n++; }
        if (J.head) { (W[n] || (W[n] = new TH.Vector3())); J.head.getWorldPosition(W[n]); n++; } W.n = n; PNR.qtzFam = fam; }
      else if (PNR.qtzW) PNR.qtzW.n = 0; } catch (e) {}
    return r; }; }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    if (!r || !q || (q.k !== "pn_qtz" && q.k !== "pn_qtzf") || !PNR.qtzW || !(PNR.qtzW.n > 3) || !PNR.cam) return r;
    try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, ab = PNR.qtzFam === "qtz_f", v = new TH.Vector3();
      const S = []; for (let j = 0; j < PNR.qtzW.n; j++) { v.copy(PNR.qtzW[j]).project(PNR.cam); S.push([cx - v.x * L, cy - v.y * L * .5]); }
      const C = ab ? ["rgba(190,110,255,1)", "rgba(255,150,70,1)", "rgba(255,225,255,1)"] : ["rgba(120,200,255,1)", "rgba(190,235,255,1)", "rgba(255,255,255,1)"];
      const gl = (c, x, y, rr, al) => { ctx.globalAlpha = clamp(al, 0, 1); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
      const h = (x) => { const w = Math.sin(x * 12.9898) * 43758.5453; return w - Math.floor(w); };
      const bolt = (P, col, w, al) => { ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let m = 1; m < P.length; m++) ctx.lineTo(P[m][0], P[m][1]);
        ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.globalAlpha = al * .9; ctx.strokeStyle = C[2]; ctx.lineWidth = Math.max(.6, w * .35); ctx.stroke(); };
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* the aura: a charged glow down its body, breathing */
      for (let j = 0; j < S.length; j += 2) gl(C[0], S[j][0], S[j][1], L * (.07 + .025 * Math.sin(t * .003 + j)), .14 + .06 * Math.sin(t * .002 + j * .7));
      const fr = Math.floor(t / 70), sp = Math.max(1.2, L * .006);
      /* arcs crawling along it */
      const nA = lo ? 3 : 8; for (let k = 0; k < nA; k++) { const sd = fr * 7 + k * 131; if (h(sd) < .25) continue; const i0 = Math.floor(h(sd + 1) * (S.length - 5)), len = 3 + Math.floor(h(sd + 2) * 4), P = [];
        for (let m = 0; m <= len * 2 && i0 + m / 2 < S.length - 1; m++) { const u = m / 2, a0 = S[i0 + Math.floor(u)], a1 = S[i0 + Math.ceil(u)], f = u - Math.floor(u); P.push([a0[0] + (a1[0] - a0[0]) * f + (h(sd + m * 3) - .5) * L * .07, a0[1] + (a1[1] - a0[1]) * f + (h(sd + m * 5) - .5) * L * .07]); }
        if (P.length > 2) bolt(P, C[0], sp * 1.4, .75); }
      /* arcs leaping off it */
      const nL = lo ? 2 : 7; for (let k = 0; k < nL; k++) { const sd = fr * 11 + k * 97 + 5; if (h(sd) < .45) continue; const p0 = S[Math.floor(h(sd + 1) * S.length)], an = h(sd + 2) * TAU, R = L * (.12 + .22 * h(sd + 3)), P = [p0];
        for (let m = 1; m <= 5; m++) { const u = m / 5; P.push([p0[0] + Math.cos(an) * R * u + (h(sd + m * 7) - .5) * L * .05, p0[1] + Math.sin(an) * R * u * .8 + (h(sd + m * 9) - .5) * L * .05]); }
        bolt(P, C[0], sp, .6); gl(C[1], P[5][0], P[5][1], L * .02, .5); }
      /* sparks spitting from its scales */
      if (!lo) for (let k = 0; k < 80; k++) { const life = 700 + (k % 5) * 160, u = ((t + k * 377) % life) / life, born = Math.floor((t + k * 377) / life), sd = born * 13 + k, p0 = S[Math.floor(h(sd) * S.length)], an = h(sd + 1) * TAU, sp2 = L * (.05 + .14 * h(sd + 2));
        gl(k % 3 === 0 ? C[2] : C[1], p0[0] + Math.cos(an) * sp2 * u, p0[1] + Math.sin(an) * sp2 * u + u * u * L * .03, L * (.006 + .006 * (1 - u)), (1 - u) * .95); }
      /* the storm all round it: bolts flickering through the air about it, branching */
      const nS = lo ? 1 : 4; for (let k = 0; k < nS; k++) { const sd = Math.floor(t / 110) * 17 + k * 53 + 9; if (h(sd) < .55) continue; const an = h(sd + 1) * TAU, R0 = L * (.55 + .25 * h(sd + 2)), x0 = cx + Math.cos(an) * R0, y0 = cy + Math.sin(an) * R0 * .5, an2 = an + Math.PI + (h(sd + 3) - .5) * 1.4, R = L * (.25 + .25 * h(sd + 4)), P = [[x0, y0]];
        for (let m = 1; m <= 7; m++) { const u = m / 7; P.push([x0 + Math.cos(an2) * R * u + (h(sd + m * 3) - .5) * L * .06, y0 + Math.sin(an2) * R * u * .7 + (h(sd + m * 5) - .5) * L * .06]); }
        bolt(P, C[0], sp * .9, .55); const mb = P[3], P2 = [mb]; for (let m = 1; m <= 3; m++) P2.push([mb[0] + (h(sd + 40 + m) - .3) * L * .08 * m, mb[1] + (h(sd + 50 + m) - .3) * L * .06 * m]); bolt(P2, C[0], sp * .6, .45); }
      /* every few seconds the storm strikes it from above */
      const per = 2300, ph = t % per, cyc = Math.floor(t / per); if (ph < 260) { const e = 1 - ph / 260, p1 = S[Math.floor(h(cyc * 3.7) * S.length)], x0 = p1[0] + (h(cyc + 1) - .5) * L * .6, y0 = cy - L * .62, P = [[x0, y0]];
        for (let m = 1; m <= 9; m++) { const u = m / 9; P.push([x0 + (p1[0] - x0) * u + (m < 9 ? (h(cyc * 5 + m) - .5) * L * .09 : 0), y0 + (p1[1] - y0) * u]); }
        bolt(P, C[0], sp * 2.6, e); gl(C[2], p1[0], p1[1], L * .09 * e, e * .8); gl(C[0], p1[0], p1[1], L * .22, e * .45); }
      ctx.restore(); } catch (e) {}
    return r; }; }
