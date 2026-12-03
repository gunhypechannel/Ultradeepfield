/* ---------- v1001 Quetzalcoatl, the living storm, remastered (owner: "is there any way we can give Quetzalcoatl more joints in his rig? i would like
   him to have a way more dynamic battle scene with busier movement and circling in his coiling how can we improve his animation to be more serpent
   life like? his electricity should start small and intensify as the battle rages on, his electricity should looks way more realistic and crackle pop
   wiz, surge, emit, i want his fights to be breathtaking and heartpounding", "quetzalcoatl Energy Blast Overdrive", "build it all") ----------
   THE RIG: 62 spine joints (every coil segment cut in two, docs/art/pn/p/qtz_*.pup, tools/sculpt/pup_rigs.py); each segment's bend is shared between
   its two joints, so the body curves instead of kinking.
   THE SERPENT: a slow travelling S-wave runs from tail to head through the whole body (sideways and up and down, the way a snake moves), the coil turns
   slowly round on itself and sways, and all of it grows as the battle does.
   THE STORM (replaces v965's): it starts as a faint charge and a few sparks and builds with the battle (STORM 0..1: time into the fight and the hull he
   has lost). Real lightning: every bolt is a branching midpoint-displacement path that holds its shape, flashes, dims and re-strikes 2 or 3 times;
   drawn in three layers (glow, channel, white core). Arcs crawl along his body, leap off it and across the coil, the sky strikes him, surges race down
   his spine, corona brushes (St Elmo's fire) stream from his crest and wings, and hot sparks fly with gravity. Each has its sound: crackle, pop, zap,
   the hum of a surge and a thunderclap.
   ENERGY BLAST · OVERDRIVE: his third and last signature, late in the fight. He uncoils to his full height and drags the whole storm into his jaws
   (bolts converge from all round, the screen dims, a rising whine), the charge overloads his body, and he fires one enormous beam that sweeps the fleet
   end to end, then the field crackles with what's left. */
const QZ_FAM = k => k === "pn_qtz" || k === "pn_qtzf";
BMV_DUR.qzod = 7.2; BMV_NM.pn_qtz.qzod = "Energy Blast · Overdrive"; BMV_NM.pn_qtzf.qzod = "Abyssal Energy Blast · Overdrive";
/* the overdrive comes once, late: after both signatures, at 82% of the fight */
{ const a0 = bmvAdd; bmvAdd = function (b, v) { const k = bmvKey(b); if (QZ_FAM(k)) { const q = b.Q[v.s], A = b.bmA || (b.bmA = []), last = A[A.length - 1], end = b.end || 40;
      if (q && q.side === b.superSide && !A.some(x => x.od) && v.t > end * .8 && A.filter(x => x.sig).length >= 2 && !(last && v.t - last.t0 < BMV_DUR[last.a] + .7)) { A.push({ a: "qzod", t0: v.t, e: v.e, seed: A.length * 7 % 13, sig: 1, od: 1 }); return; } }
    return a0.apply(this, arguments); }; }
/* how far the storm has built: time into the fight and the hull he has lost */
function qzStormLv(b, T) { if (!b) return 0; let lost = 0; try { (b.Q || []).forEach((q, i) => { if (q && QZ_FAM(q.k) && q.n0 > 1) lost = Math.max(lost, 1 - b.n[i] / q.n0); }); } catch (e) {}
  const end = b.end && b.end < 1e6 ? b.end : 60; return clamp(Math.max(T / Math.max(10, end * .85), lost * 1.2), 0, 1); }
function qzOdU(b, T) { for (const m of (b && b.bmA) || []) if (m.a === "qzod") { const u = (T - m.t0) / BMV_DUR.qzod; if (u >= -.02 && u <= 1.05) return clamp(u, 0, 1); } return null; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (QZ_FAM(k)) { PNR.qzE = qzStormLv(b, T); PNR.qzOd = qzOdU(b, T); } return l0.apply(this, arguments); }; }
/* THE SERPENT */
{ const q0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, k) => {
    const od = PNR.qzOd; let mv0 = null;
    if (od != null) { mv0 = PNR.qzMv; const u = od < .38 ? .22 * od / .38 : od < .72 ? .27 : .68 + (od - .72) / .28 * .32; PNR.qzMv = { a: "qzod", u }; }   /* the overdrive: rise, hold the lunge through the blast, settle */
    try { q0(J, s, a, k); } finally { if (od != null) PNR.qzMv = mv0; }
    const E = PNR.qzE || 0, ab = PN_PUP[k] === "qtz_f", T = s * (ab ? 1.12 : 1), amp = .5 + .5 * E + (od != null && od > .38 && od < .72 ? .4 : 0);
    for (let i = 0; i <= 30; i++) { const j = J["s" + i]; if (!j) continue; const f = i / 30, env = Math.sin(Math.PI * Math.min(1, .08 + f * 1.05)) * (i >= 27 ? .5 : 1);
      j.rotation.y += amp * env * (.045 * Math.sin(T * .85 - i * .42) + .012 * Math.sin(T * 2.1 - i * .9));   /* the S-wave, travelling tail to head */
      j.rotation.z += amp * env * .028 * Math.sin(T * .66 - i * .36 + 1.1);                                   /* rising and falling through the coil */
      j.rotation.x += amp * env * .018 * Math.sin(T * .5 - i * .3 + .4); }                                      /* the body rolling as it flows */
    const o = PNR.o; if (o && QZ_FAM(PNR.k)) { const U = o.userData; if (U.qzY0 == null) U.qzY0 = o.rotation.y; o.rotation.y = U.qzY0 + (.16 + .12 * E) * Math.sin(T * .11) + .05 * Math.sin(T * .27 + 1); o.rotation.z = .03 * Math.sin(T * .19); }   /* the coil turning round on itself */
    for (let i = 0; i <= 30; i++) { const j = J["s" + i], h = J["s" + i + "h"]; if (!j || !h) continue; const r = j.rotation; h.rotation.set(r.x * .5, r.y * .5, r.z * .5); r.set(r.x * .5, r.y * .5, r.z * .5); } };   /* 62 joints: each bend shared */
  PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz; }
/* his spine on screen, with the half joints (62 points + the head) */
{ const f0 = pnFx3; pnFx3 = function (k, o, J, s, a) { const r = f0.apply(this, arguments);
    try { const fam = PN_PUP[k]; if ((fam === "qtz_r" || fam === "qtz_f") && J) { const W = PNR.qtzW || (PNR.qtzW = []); let n = 0; const put = j => { (W[n] || (W[n] = new TH.Vector3())); j.getWorldPosition(W[n]); n++; };
        for (let i = 0; i <= 30; i++) { if (J["s" + i]) put(J["s" + i]); if (J["s" + i + "h"]) put(J["s" + i + "h"]); } if (J.head) put(J.head); W.n = n; PNR.qtzFam = fam;
        const X = PNR.qtzX || (PNR.qtzX = {}); for (const [nm, jn, off] of [["crest", "head", [.05, .35, 0]], ["mouth", "head", [.55, -.08, 0]], ["wR", "fR8", [.4, 0, 0]], ["wL", "fL8", [.4, 0, 0]], ["wR2", "fR4", [.5, 0, 0]], ["wL2", "fL4", [.5, 0, 0]]]) { const j = J[jn]; if (!j) continue; j.updateWorldMatrix(true, false); X[nm] = (X[nm] || new TH.Vector3()).set(off[0], off[1], off[2]); j.localToWorld(X[nm]); } } } catch (e) {}
    return r; }; }

/* ---- the lightning ---- */
const QZL = { ev: [], sp: [], last: 0, snd: {}, rng: 1 };
function qzRand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* a branching bolt: midpoint displacement, then forks off the main channel (each a smaller bolt) */
function qzBolt(x0, y0, x1, y1, R, rough, depth, fork, w) { let P = [[x0, y0], [x1, y1]], d = rough * Math.hypot(x1 - x0, y1 - y0);
  for (let g = 0; g < depth; g++) { const Q = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], c = P[i], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy) || 1, o = (R() - .5) * d; Q.push([(a[0] + c[0]) / 2 - dy / L * o, (a[1] + c[1]) / 2 + dx / L * o], c); } P = Q; d *= .52; }
  const out = [{ P, w }]; if (fork > 0) { const n = 1 + Math.floor(R() * (2 + fork)); for (let j = 0; j < n; j++) { const i = 2 + Math.floor(R() * (P.length * .7)); if (i >= P.length - 1) continue; const a = P[i], b2 = P[Math.min(P.length - 1, i + 2)], an = Math.atan2(b2[1] - a[1], b2[0] - a[0]) + (R() < .5 ? -1 : 1) * (.35 + R() * .6), L = Math.hypot(x1 - x0, y1 - y0) * (.15 + R() * .3);
      for (const s of qzBolt(a[0], a[1], a[0] + Math.cos(an) * L, a[1] + Math.sin(an) * L, R, rough * .9, Math.max(2, depth - 2), fork - 1, w * .5)) out.push(s); } }
  return out; }
/* a bolt's brightness through its life: strike, dim, re-strike, fade (lightning flickers, it doesn't fade smoothly) */
function qzFlick(e, u) { const f = e.flk; let a = 0; for (let j = 0; j < f.length; j++) { const d = u - f[j]; if (d >= 0) a = Math.max(a, d < .08 ? 1 : Math.max(0, 1 - (d - .08) / .22) * (j ? .85 : 1)); } return a; }
function qzSpark(x, y, n, sp, col, R, up) { for (let j = 0; j < n; j++) { if (QZL.sp.length > 260) QZL.sp.shift(); const an = R() * Math.PI * 2, v = sp * (.3 + R()); QZL.sp.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - (up || 0) * sp * .6, t0: performance.now(), life: 260 + R() * 520, c: col }); } }
/* sounds: crackle, pop, zap, surge hum, thunderclap */
function qzSnd(kind, v, pan) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, L = QZL.snd; if (t - (L[kind] || 0) < ({ crackle: .09, pop: .05, zap: .14, surge: .9, thunder: .7, whine: 2, blast: 1 }[kind] || .1)) return; L[kind] = t; const R = Math.random;
    const o = efxOut(t, pan || 0, kind === "thunder" || kind === "blast" ? .45 : .2, kind === "thunder" ? 2.6 : kind === "blast" ? 3 : kind === "whine" ? 2.4 : 1); if (!o) return; v = v || 1;
    switch (kind) {
      case "crackle": for (let i = 0; i < 7; i++) efxNz(o, t + R() * .16, "highpass", 2500 + R() * 4000, 2000, .8, (.05 + R() * .08) * v, .001, .012 + R() * .02); break;
      case "pop": efxNz(o, t, "bandpass", 1800 + R() * 1500, 900, 1.5, .18 * v, .001, .04); efxOsc(o, t, "square", 520 + R() * 300, 140, .05 * v, .001, .03); break;
      case "zap": efxOsc(o, t, "sawtooth", 2600 + R() * 800, 260, .07 * v, .002, .12); efxNz(o, t, "highpass", 4500, 1800, .9, .14 * v, .001, .1); for (let i = 0; i < 3; i++) efxNz(o, t + .03 + R() * .08, "highpass", 3000, 2500, 1, .06 * v, .001, .015); break;
      case "surge": { const s = c.createOscillator(), m = c.createOscillator(), mg = c.createGain(), f = c.createBiquadFilter(); s.type = "sawtooth"; s.frequency.setValueAtTime(70, t); s.frequency.exponentialRampToValueAtTime(150, t + .7); m.frequency.value = 30; mg.gain.value = 25; m.connect(mg); mg.connect(s.frequency); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = .8; s.connect(f); efxEnv(f, o, t, .14 * v, .15, .85); s.start(t); m.start(t); s.stop(t + .9); m.stop(t + .9);
        for (let i = 0; i < 9; i++) efxNz(o, t + R() * .8, "highpass", 3000 + R() * 3000, 2500, .8, .05 * v, .001, .015); break; }
      case "thunder": efxNz(o, t, "highpass", 5000, 1200, .7, .38 * v, .001, .14); efxNz(o, t + .03, "lowpass", 900, 60, .6, .42 * v, .02, 2.2, .7); efxOsc(o, t + .02, "sine", 70, 28, .3 * v, .01, 1.4); break;
      case "whine": efxOsc(o, t, "sine", 180, 2400, .06 * v, .4, 2.2); efxOsc(o, t, "sawtooth", 60, 240, .05 * v, .6, 2.2); efxNz(o, t, "bandpass", 600, 5000, 1.2, .08 * v, .8, 2.2); break;
      case "blast": efxNz(o, t, "highpass", 6000, 1500, .6, .45 * v, .001, .25); efxNz(o, t, "lowpass", 2500, 80, .6, .5 * v, .01, 2.6, .8); efxOsc(o, t, "sawtooth", 420, 40, .16 * v, .005, 2.2); efxOsc(o, t, "sine", 55, 24, .45 * v, .01, 2.4); break;
    } } catch (e) {} }
/* the storm, drawn over the live Titan along his spine (called where v965's was) */
function qzStorm(ctx, b, cx, cy, Lr, T) {
  const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, ab = PNR.qtzFam === "qtz_f", E = PNR.qzE || 0, od = PNR.qzOd, v = new TH.Vector3();
  const S = []; for (let j = 0; j < PNR.qtzW.n; j++) { v.copy(PNR.qtzW[j]).project(PNR.cam); S.push([cx - v.x * L, cy - v.y * L * .5]); }
  const X = {}; for (const n in PNR.qtzX || {}) { v.copy(PNR.qtzX[n]).project(PNR.cam); X[n] = [cx - v.x * L, cy - v.y * L * .5]; }
  if (b && b.qzP && b.qzP.mouth) { const m = qzAt(b, "mouth", ctx); X.mouth = [m.x, m.y]; const c2 = qzAt(b, "crest", ctx); X.crest = [c2.x, c2.y]; }   /* his jaws and crest, where v985 finds them on the drawn picture */
  const C = ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", spark: "rgba(255,160,70,1)", hot: "rgba(255,215,150,1)" }
    : { glow: "rgba(90,175,255,1)", mid: "rgba(175,225,255,1)", core: "rgba(255,255,255,1)", spark: "rgba(200,235,255,1)", hot: "rgba(255,250,220,1)" };
  const gl = (c, x, y, rr, al) => { if (al <= 0 || rr <= 0) return; ctx.globalAlpha = clamp(al, 0, 1); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
  const q = lo ? .35 : 1, Ev = QZL.ev, dt = Math.min(.1, (t - (QZL.last || t)) / 1000); QZL.last = t; if (QZL.T != null && T < QZL.T - .5) { Ev.length = 0; QZL.sp.length = 0; } QZL.T = T;
  const pan = x => clamp((x - cx) / (L * 1.2), -1, 1), sp = Math.max(.8, L * .0021), R = qzRand((t * 7) | 0), at = n => S[Math.max(0, Math.min(S.length - 1, n | 0))];
  const add = (kind, P, w, life, x, y, big) => { const nf = 1 + (R() < .55 ? 1 : 0) + (R() < .3 ? 1 : 0), flk = [0]; for (let j = 1; j < nf; j++) flk.push(flk[j - 1] + .12 + R() * .2); Ev.push({ kind, S: P, w, t0: t, life, flk, big, x, y }); };
  const spawn = rate => R() < rate * dt * q;
  if (!(od != null && od > .38 && od < .72)) {
    /* arcs crawling along his body: from a faint few to a constant seething */
    if (spawn(1.5 + 13 * E)) { const i0 = Math.floor(R() * (S.length - 4)), i1 = Math.min(S.length - 1, i0 + 2 + Math.floor(R() * (3 + 5 * E))), a = at(i0), c = at(i1); add("arc", qzBolt(a[0], a[1], c[0], c[1], R, .35, 4, lo ? 0 : 1, sp * (1 + E)), 1, 150 + R() * 200, c[0], c[1]); qzSpark(c[0], c[1], 3 + E * 6 | 0, L * .25, C.spark, R); qzSnd("crackle", .5 + .5 * E, pan(c[0])); }
    /* arcs leaping off him into the air, or across the coil from one loop to another */
    if (spawn(.35 + 4.2 * E)) { const a = at(R() * S.length), cross = R() < .45; let c; if (cross) c = at(R() * S.length); else { const an = R() * Math.PI * 2, rr = L * (.12 + .25 * R()) * (1 + E * .6); c = [a[0] + Math.cos(an) * rr, a[1] + Math.sin(an) * rr * .7]; }
      add("leap", qzBolt(a[0], a[1], c[0], c[1], R, .3, 5, lo ? 0 : 2, sp * (1.3 + E)), 1, 180 + R() * 220, c[0], c[1]); qzSpark(c[0], c[1], 6 + E * 10 | 0, L * .35, C.spark, R, .3); qzSnd(R() < .5 ? "zap" : "pop", .6 + .5 * E, pan(c[0])); }
    /* the sky strikes him */
    if (spawn(.18 + 1.3 * E)) { const c = at(R() * S.length), x0 = c[0] + (R() - .5) * L * .7; add("sky", qzBolt(x0, cy - L * .75, c[0], c[1], R, .22, 6, lo ? 1 : 3, sp * (2.4 + 1.4 * E)), 1, 320 + R() * 260, c[0], c[1], 1); qzSpark(c[0], c[1], 14 + E * 18 | 0, L * .5, C.hot, R, .5); qzSnd("thunder", .5 + .6 * E, pan(c[0])); if (b) b.flash = Math.max(b.flash || 0, .06 + .12 * E); }
    /* a surge racing down his spine */
    if (spawn(.07 + .28 * E)) { Ev.push({ kind: "surge", t0: t, life: 900 - 250 * E, dir: R() < .5 ? 1 : -1, flk: [0] }); qzSnd("surge", .6 + .5 * E, 0); }
    /* from the fleet's side: once the storm is raging, bolts lash out at ships */
    if (E > .45 && b && b.scr && spawn((E - .45) * 2.2)) { const fx = []; b.Q.forEach((qq, i) => { if (qq && qq.side !== b.superSide && b.n[i] > 0 && b.scr[i]) fx.push(b.scr[i]); });
      if (fx.length) { const a = at(R() * S.length), p = fx[Math.floor(R() * fx.length)]; let px = p.x, py = p.y; try { const M = ctx.getTransform().invertSelf(); px = M.a * p.x + M.c * p.y + M.e; py = M.b * p.x + M.d * p.y + M.f; } catch (e) {}
        add("lash", qzBolt(a[0], a[1], px, py, R, .24, 6, lo ? 0 : 2, sp * (1.8 + E)), 1, 260, px, py); qzSpark(px, py, 10, L * .4, C.hot, R, .3); qzSnd("zap", .9, pan(px)); } } }
  /* THE OVERDRIVE */
  let odBeam = null; if (od != null) { const M = X.mouth || at(S.length - 1);
    if (od < .38) { const k = od / .38; if (od < .05) qzSnd("whine", 1, 0);
      if (spawn(6 + 14 * k)) { const an = R() * Math.PI * 2, rr = L * (.7 + .5 * R()), x0 = M[0] + Math.cos(an) * rr, y0 = M[1] + Math.sin(an) * rr * .6; add("in", qzBolt(x0, y0, M[0], M[1], R, .3, 5, lo ? 0 : 1, sp * (1.2 + k)), 1, 140 + R() * 120, M[0], M[1]); qzSnd("crackle", 1, pan(x0)); }
      if (spawn(4 + 10 * k)) { const a = at(R() * S.length); add("arc", qzBolt(a[0], a[1], M[0], M[1], R, .3, 5, 0, sp * 1.2), 1, 120, M[0], M[1]); } }
    else if (od < .72) { const k = (od - .38) / .34; odBeam = k; if (!QZL.odFired || QZL.odFired < t - 8000) { QZL.odFired = t; qzSnd("blast", 1.2, 0); if (b) { b.shake = Math.max(b.shake || 0, 22); b.flash = Math.max(b.flash || 0, .18); } } }
    else if (spawn(14 * (1 - (od - .72) / .28))) { const a = [cx + (R() - .2) * L * 1.6, cy + L * (.25 + R() * .3)], c = [a[0] + (R() - .5) * L * .4, a[1] + (R() - .5) * L * .2]; add("arc", qzBolt(a[0], a[1], c[0], c[1], R, .4, 4, 1, sp), 1, 200, c[0], c[1]); qzSnd("crackle", .8, pan(a[0])); } }
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  /* the charge in his body: a glow that breathes and grows with the storm */
  const charge = .04 + .11 * E + (od != null && od < .72 ? .12 * Math.min(1, od / .38) : 0);
  for (let j = 0; j < S.length; j += 3) gl(C.glow, S[j][0], S[j][1], L * (.045 + .02 * E) * (1 + .25 * Math.sin(t * .004 + j)), charge * .8 * (.7 + .3 * Math.sin(t * .006 + j * 1.3)));
  /* corona brushes: St Elmo's fire streaming from his crest and wing tips, more and longer as the storm builds */
  if (!lo) for (const n of ["crest", "wR", "wL", "wR2", "wL2"]) { const p = X[n]; if (!p) continue; const nB = 1 + Math.floor(4 * E), Rb = qzRand(((t / 45) | 0) * 31 + n.length * 7);
    for (let j = 0; j < nB; j++) { const an = -Math.PI / 2 + (Rb() - .5) * 2.4, len = L * (.018 + .04 * E) * (.4 + Rb()); let x = p[0], y = p[1]; ctx.beginPath(); ctx.moveTo(x, y);
      for (let s2 = 0; s2 < 4; s2++) { x += Math.cos(an + (Rb() - .5) * 1.2) * len / 4; y += Math.sin(an + (Rb() - .5) * 1.2) * len / 4; ctx.lineTo(x, y); }
      ctx.globalAlpha = (.2 + .35 * E) * (.5 + .5 * Rb()); ctx.strokeStyle = C.glow; ctx.lineWidth = Math.max(.5, sp * .45); ctx.stroke(); } gl(C.glow, p[0], p[1], L * (.018 + .025 * E), .2 + .3 * E); }
  /* every bolt alive this frame: glow, channel, white-hot core */
  for (let k = Ev.length - 1; k >= 0; k--) { const e = Ev[k], u = (t - e.t0) / e.life; if (u > 1.4) { Ev.splice(k, 1); continue; }
    if (e.kind === "surge") { const p = clamp(u, 0, 1), n = S.length, f = e.dir > 0 ? p : 1 - p, i = f * (n - 1), a = at(i), al = Math.sin(Math.PI * p);
      gl(C.core, a[0], a[1], L * .028, al); gl(C.glow, a[0], a[1], L * .09, al * .6); for (let j = 1; j < 6; j++) { const c = at(i - e.dir * j * 1.2); gl(C.glow, c[0], c[1], L * .045 * (1 - j / 6), al * (1 - j / 6) * .7); }
      if (!lo && R() < .7) { const c = at(i), an = R() * Math.PI * 2, rr = L * .1 * (.5 + R()); for (const s of qzBolt(c[0], c[1], c[0] + Math.cos(an) * rr, c[1] + Math.sin(an) * rr, R, .4, 3, 0, sp)) { ctx.globalAlpha = al; ctx.strokeStyle = C.mid; ctx.lineWidth = s.w; ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1])); ctx.stroke(); } }
      continue; }
    const a = qzFlick(e, u); if (a <= 0) continue;
    for (const s of e.S) { const w = s.w; ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1]));
      ctx.globalAlpha = a * .13; ctx.strokeStyle = C.glow; ctx.lineWidth = w * 4.5; ctx.stroke(); ctx.globalAlpha = a * .5; ctx.strokeStyle = C.mid; ctx.lineWidth = w * 1.7; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = C.core; ctx.lineWidth = Math.max(.6, w * .55); ctx.stroke(); }
    if (e.kind !== "in") { gl(C.core, e.x, e.y, L * (e.big ? .035 : .014), a * .8); gl(C.glow, e.x, e.y, L * (e.big ? .12 : .045), a * .4); } }
  /* sparks: hot, falling, fading, drawn as short streaks along their flight */
  for (let k = QZL.sp.length - 1; k >= 0; k--) { const p = QZL.sp[k], u = (t - p.t0) / p.life; if (u >= 1) { QZL.sp.splice(k, 1); continue; } p.vy += L * .9 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt;
    ctx.globalAlpha = (1 - u) * .95; ctx.strokeStyle = u < .3 ? C.core : p.c; ctx.lineWidth = Math.max(.6, sp * .7 * (1 - u)); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .03, p.y - p.vy * .03); ctx.stroke(); }
  if (od != null && od < .38) { const M = X.mouth || at(S.length - 1), k = od / .38; gl(C.core, M[0], M[1], L * (.015 + .03 * k), .6 + .4 * k); gl(C.glow, M[0], M[1], L * (.05 + .08 * k), .3 + .3 * k); }
  /* the beam: from his jaws across the fleet, sweeping end to end, a wavering white core in a sheath of plasma */
  if (odBeam != null) { const M = X.mouth || at(S.length - 1), fx = []; if (b && b.scr) b.Q.forEach((qq, i) => { if (qq && qq.side !== b.superSide && b.n[i] > 0 && b.scr[i]) { let px = b.scr[i].x, py = b.scr[i].y; try { const Mi = ctx.getTransform().invertSelf(); px = Mi.a * b.scr[i].x + Mi.c * b.scr[i].y + Mi.e; py = Mi.b * b.scr[i].x + Mi.d * b.scr[i].y + Mi.f; } catch (e) {} fx.push([px, py]); } });
    const xs = fx.map(p => p[0]), x0 = xs.length ? Math.min(...xs) - L * .2 : cx - L, x1 = xs.length ? Math.max(...xs) + L * .2 : cx + L, yy = fx.length ? fx.reduce((s2, p) => s2 + p[1], 0) / fx.length : cy + L * .5;
    const sw = .5 - .5 * Math.cos(Math.PI * clamp(odBeam * 1.15, 0, 1)), tx = x1 + (x0 - x1) * sw, ty = yy + Math.sin(odBeam * 9) * L * .03, fade = Math.min(1, odBeam / .06) * Math.min(1, (1 - odBeam) / .12), W0 = L * (.022 + .006 * Math.sin(t * .05));
    for (const [w, c, al] of [[W0 * 2.6, C.glow, .1], [W0 * 1.3, C.mid, .4], [W0 * .45, C.core, .9]]) { ctx.globalAlpha = al * fade; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.quadraticCurveTo((M[0] + tx) / 2, (M[1] + ty) / 2 - L * .08, tx, ty); ctx.stroke(); }
    for (let j = 0; j < (lo ? 2 : 5); j++) { const Rr = qzRand(((t / 50) | 0) * 13 + j); for (const s of qzBolt(M[0], M[1], tx + (Rr() - .5) * L * .1, ty + (Rr() - .5) * L * .1, Rr, .12, 5, 0, sp * 1.2)) { ctx.globalAlpha = .6 * fade; ctx.strokeStyle = C.mid; ctx.lineWidth = s.w; ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1])); ctx.stroke(); } }
    gl(C.core, M[0], M[1], L * .05, fade); gl(C.glow, M[0], M[1], L * .16, fade * .55); gl(C.core, tx, ty, L * .045, fade); gl(C.hot, tx, ty, L * .14, fade * .55);
    if (R() < .6) qzSpark(tx, ty, lo ? 3 : 7, L * .5, C.hot, R, .6);
    if (b && fx.length) { const hit = QZL.odHit || (QZL.odHit = {}); if (odBeam < .05) for (const k2 in hit) delete hit[k2]; b.Q.forEach((qq, i) => { if (!qq || qq.side === b.superSide || hit[i] || !(b.n[i] > 0) || !b.scr || !b.scr[i]) return; const p = b.scr[i]; let px = p.x; try { const Mi = ctx.getTransform().invertSelf(); px = Mi.a * p.x + Mi.c * p.y + Mi.e; } catch (e) {} if (px >= tx - L * .05) { hit[i] = 1; try { aexBoom(b, p.x, p.y, t + 60, 2, true); } catch (e) {} } }); }
    b.shake = Math.max(b.shake || 0, 10 * fade); }
  ctx.restore(); return true; }
/* the overdrive's own banner moment and the view drawing in as he charges */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || !QZ_FAM(q.k)) return s0(ctx, b, q, i, cx, cy, Lr, T, real); const od = qzOdU(b, T);
    if (od == null) return s0(ctx, b, q, i, cx, cy, Lr, T, real); const k = od < .38 ? od / .38 : od < .72 ? 1 : 1 - (od - .72) / .28, sc = 1 + .1 * k;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); try { return s0(ctx, b, q, i, cx, cy, Lr, T, real); } finally { ctx.restore(); } }; }
/* the screen dims as he drinks the storm in */
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const od = QZ_FAM(epicKey(b)) ? qzOdU(b, T) : null; if (od != null && od < .74) { const k = od < .38 ? od / .38 : 1 - (od - .38) / .36 * .7; ctx.save(); ctx.globalAlpha = .45 * k; ctx.fillStyle = "rgba(4,6,16,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    return d0(ctx, b, scr, T, W, H, d, lo, t); }; }
