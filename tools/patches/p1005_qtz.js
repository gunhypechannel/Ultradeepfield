/* ---------- v1005 Quetzalcoatl, more alive (owner: "Quetzalcoatls rig should have 30 or more joints to give hyper dynamic movement,
   slithering, figure 8, and other dynamic movements before and after attacks, its wings should flutter and charge before its overdrive") ----------
   His rig already has 62 spine joints (v1001); this drives them harder. THE FIGURE EIGHT: the whole serpent swims a slow figure eight in
   the air, turning into each curve. BEFORE AN ATTACK he gathers: the coil tightens and a fast slither runs up it to the head, which draws
   back. AFTER IT he uncoils: a big S-wave rolls down the body from head to tail and fades. Between attacks, every so often, a flourish: the
   neck sweeps a loop and the body follows through. THE WINGS: they flutter as he winds up, and before the Energy Blast Overdrive they
   beat faster and faster while light gathers on every feather tip and streams to his crest. Slow at rest, quick only in the moment. */
{ const q0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, k) => { q0(J, s, a, k);
    const ab = PN_PUP[k] === "qtz_f", T = s * (ab ? 1.12 : 1), E = PNR.qzE || 0, od = PNR.qzOd, { wu, st } = a, pre = Math.max(wu, od != null && od < .38 ? od / .38 : 0), post = st * (1 - wu);
    const fl = Math.max(0, Math.sin(T * .19)) ** 6;   /* a flourish now and then */
    for (let i = 0; i <= 30; i++) { const j = J["s" + i], h = J["s" + i + "h"]; if (!j) continue; const f = i / 30, env = Math.sin(Math.PI * Math.min(1, .06 + f * 1.06)) * (i >= 27 ? .6 : 1);
      let y = pre * .07 * Math.sin(T * 3.1 - i * .55) * (.3 + f)                       /* the slither running up to the head as he gathers */
        + post * .1 * Math.sin(T * 1.6 + i * .38) * (1.2 - f)                          /* uncoiling: the wave rolling back down to the tail */
        + fl * .09 * Math.sin(T * 1.1 - i * .3) * f * f;                               /* the flourish: the neck sweeping a loop */
      let z = pre * .05 * (f > .7 ? -1 : .6) * env + fl * .06 * Math.cos(T * 1.1 - i * .3) * f * f + post * .04 * Math.sin(T * 1.3 + i * .3);
      y *= env; if (h) { j.rotation.y += y * .5; h.rotation.y += y * .5; j.rotation.z += z * .5; h.rotation.z += z * .5; } else { j.rotation.y += y; j.rotation.z += z; } }
    if (J.head) J.head.rotation.z += -pre * .18 + post * .1;   /* the head drawn back, then thrown forward */
    /* the wings: a flutter as he winds up; before the overdrive they beat faster and faster */
    const ch = od != null && od < .4 ? od / .4 : 0, fr = 9 + ch * 16, famp = wu * .07 + ch * (.1 + .12 * ch);
    for (const [n, sg] of [["R", 1], ["L", -1]]) { const w = J["wg" + n]; if (w) w.rotation.x += -sg * famp * Math.sin(s * fr);
      for (let j = 0; j < 9; j++) { const f = J["f" + n + j]; if (f) { f.rotation.x += -sg * famp * .6 * Math.sin(s * fr - j * .45); f.rotation.z += ch * .05 * (j - 4) / 4; } } }   /* the feathers fanning out as they charge */
    /* the figure eight: the whole serpent swimming through the air */
    const o = PNR.o; if (o && QZ_FAM(PNR.k)) { const U = o.userData; if (!U.qzP0) U.qzP0 = [o.position.x, o.position.y, o.position.z]; const w = .3 * (ab ? 1.1 : 1), A = (.3 + .25 * E) * (1 - .7 * ch), ph = T * w;
      o.position.set(U.qzP0[0], U.qzP0[1] + A * .45 * Math.sin(2 * ph), U.qzP0[2] + A * Math.sin(ph)); o.rotation.y += .22 * Math.cos(ph) * (1 - .7 * ch); o.rotation.x = .06 * Math.cos(2 * ph); } };
  PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz; }
/* the charge on the wings, drawn over him: light gathering on the feather tips and streaming to his crest */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    try { if (!b || !q || !QZ_FAM(q.k)) return r; const od = qzOdU(b, T); if (od == null || od > .42 || !PNR.qtzX || !PNR.cam) return r; const k = od / .4, t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), v = new TH.Vector3(), P = {};
      for (const n of ["wR", "wL", "wR2", "wL2", "crest"]) if (PNR.qtzX[n]) { v.copy(PNR.qtzX[n]).project(PNR.cam); P[n] = [cx - v.x * L, cy - v.y * L * .5]; }
      const ab = q.k === "pn_qtzf", C1 = ab ? "rgba(185,95,255,1)" : "rgba(90,175,255,1)", C2 = ab ? "rgba(255,215,150,1)" : "rgba(235,248,255,1)", m0 = Math.min(b.W || 800, b.H || 600), A = Math.min(1, k * 1.4) * (od > .38 ? (.42 - od) / .04 : 1);
      ctx.save(); ctx.globalCompositeOperation = "lighter"; const gl = (c, x, y, rr, a) => { if (a <= 0 || rr <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
      for (const n of ["wR", "wL", "wR2", "wL2"]) { const p = P[n]; if (!p) continue; const fl = .6 + .4 * Math.sin(t * .03 + n.length * 2); gl(C1, p[0], p[1], Lr * (.03 + .06 * k) * fl, .7 * A); gl(C2, p[0], p[1], Lr * (.012 + .025 * k), .9 * A);
        if (P.crest) for (let j = 0; j < 6; j++) { const u = ((t * .0012 * (1 + k * 2) + j / 6) % 1), x = p[0] + (P.crest[0] - p[0]) * u + Math.sin(u * 9 + j) * Lr * .02, y = p[1] + (P.crest[1] - p[1]) * u - Math.sin(u * Math.PI) * Lr * .05; gl(C2, x, y, Lr * .008, .8 * A * Math.sin(u * Math.PI)); } }   /* streaming to the crest */
      ctx.restore(); } catch (e) {} return r; }; }
