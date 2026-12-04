/* ---------- v1010 Quetzalcoatl, alive (owner: "Quetzalcoatl still moves unnatural, what can we do to make him more alive and natural in the battle
   simulation, think cinematic") ----------
   WHY HE LOOKED WRONG: his rig hangs from the tip of his tail. Eight layers of motion (v960 to v1005) each added their own sine waves to all 62
   joints, so every small bend piled up along the chain and the head, at the far end, swung the most: he pivoted round his tail like a spring
   toy, buzzed (47-55 Hz jitter on the feathers and coil) and snapped when one layer switched on or off.
   THE NEW SERPENT (one controller; it replaces the whole stack): his body is drawn as a curve and each joint is turned to lie along it, so the
   coil keeps its shape and its length. Everything that moves him is eased by springs, so nothing snaps, ever.
   - The head leads and the body follows: every turn the head makes travels down the coil a moment later, and the tail answers last.
   - The head is held steady and looks about: it settles its gaze, holds, then turns to look somewhere else, like a hunter watching the fleet.
   - The coil breathes, slowly winds and unwinds, and a slow slither runs from the head down to the tail; the tail tip flicks.
   - The wings beat like wings: a strong quick downstroke that lifts the body, a slower recovery, the feathers trailing and spreading on the
     downstroke and folding on the way up, and now and then he stops flapping and glides on spread wings.
   - Attacks have weight: he gathers (coil tightens, head draws back, crest rises, wings flutter), strikes (the head snaps forward and down
     toward the fleet, the jaw opens wide, the body is thrown back to balance it), overshoots, and the whip runs down to the tail as he settles.
   - Cinematic: he banks into the turns of his figure eight, the camera drifts slowly round him and leans in as he gathers, and every flash of
     lightning lights his scales. */
const QZA = (() => {
  const N = [], V = () => new TH.Vector3(), Q = () => new TH.Quaternion();
  for (let k = 0; k <= 30; k++) N.push("s" + k, "s" + k + "h");
  const sm = (a, c, x) => { const u = clamp((x - a) / (c - a), 0, 1); return u * u * (3 - 2 * u); };
  const nz = (t, s) => .5 * Math.sin(t * .071 * 6.283 + s) + .3 * Math.sin(t * .113 * 6.283 + s * 2.3 + 1) + .2 * Math.sin(t * .171 * 6.283 + s * 3.7 + 2);   /* slow smooth noise, -1..1 */
  /* a spring: eases x toward a target; w is how quick, z how much it overshoots (1 = none) */
  const spr = (S, n, tg, dt, w, z) => { let o = S[n]; if (!o) { o = S[n] = { x: tg, v: 0 }; return tg; } if (dt <= 0) return o.x; const f = 1 + 2 * dt * z * w, oo = w * w, h = dt * oo, hh = dt * h, d = 1 / (f + hh);
    const x = (f * o.x + dt * o.v + hh * tg) * d; o.v = (o.v + h * (tg - o.x)) * d; o.x = x; return x; };
  /* the wing stroke: +1 up, -1 down; the downstroke takes 40% of the beat, the recovery 60% */
  const beat = p => { p -= Math.floor(p); return p < .4 ? Math.cos(Math.PI * p / .4) : -Math.cos(Math.PI * (p - .4) / .6); };
  function rest(J) { const R = [], P = {}; let prev = null;
    for (const n of N) { const j = J[n], p = j.userData.p0; const v = V().fromArray(p); if (prev) v.add(prev); P[n] = v; R.push(v); prev = v; }
    const end = R[R.length - 1].clone().multiplyScalar(2).sub(R[R.length - 2]); R.push(end);
    let cx = 0, cz = 0, y0 = 1e9, y1 = -1e9; for (const r of R) { cx += r.x; cz += r.z; y0 = Math.min(y0, r.y); y1 = Math.max(y1, r.y); } cx /= R.length; cz /= R.length;
    return { R, cx, cz, yc: (y0 + y1) / 2, H: y1 - y0, D: R.map(V), dir: R.slice(1).map((r, i) => r.clone().sub(R[i]).normalize()), W: N.map(Q) }; }
  return (J, s, a, k) => {
    if (!J.s0 || !J.s30h) return; const ab = PN_PUP[k] === "qtz_f", t = s * (ab ? 1.12 : 1);
    const st = J.__qz || (J.__qz = { t: s, S: {}, ph: 0, hist: [], seed: ab ? 2.1 : 0 }); let dt = s - st.t; st.t = s; if (!(dt >= 0 && dt < .5)) { st.S = {}; st.hist.length = 0; dt = 0; }
    const G = st.G || (st.G = rest(J)), S = st.S, battle = !!(PNR.o && PN_PJ.get(PNR.o) === J);
    /* what he is doing now (all of it eased) */
    const E = battle ? PNR.qzE || 0 : .3, od = battle ? PNR.qzOd : null, mv = battle ? PNR.qzMv : null, P = mv && typeof qzPhase === "function" ? qzPhase(mv.u) : null;
    const cor = battle ? PNR.qtzCor || 0 : 0, un = battle && PNR.qtzUn != null ? PNR.qtzUn : 1, wu = (a && a.wu) || 0, sk = (a && a.st) || 0;
    const ch = od != null && od < .4 ? sm(0, .38, od) : 0, odHold = od != null && od >= .38 && od < .72 ? 1 : od != null && od >= .72 ? 1 - sm(.72, 1, od) : 0;
    const gT = Math.max(P ? 0 : wu * .85, P ? P.wu : 0, P ? Math.max(0, P.coil) * .7 : 0, cor * .9, ch * .6), sT = Math.max(P ? 0 : sk, P ? P.st : 0, odHold, un < 1 ? Math.sin(Math.PI * un) * .8 : 0);
    const rT = Math.max(P ? P.rise * .8 : 0, ch, odHold * .7), tens = P ? P.tens : 0;
    const g = spr(S, "g", gT, dt, 6, 1), rise = spr(S, "r", rT, dt, 2.6, 1);
    const str = spr(S, "s", sT, dt, sT > (S.s ? S.s.x : 0) ? 16 : 5, sT > (S.s ? S.s.x : 0) ? .55 : .8);   /* the strike: quick out with an overshoot, slower back */
    const L = .8 + .45 * E;   /* he grows livelier as the storm builds */
    /* the strike's history, so the body can follow it a moment later */
    const H = st.hist; H.push([s, str, g]); while (H.length > 2 && s - H[1][0] > 1.2) H.shift();
    const past = (d, i) => { const ts = s - d; for (let m = H.length - 1; m > 0; m--) if (H[m - 1][0] <= ts) { const A = H[m - 1], B = H[m], u = B[0] > A[0] ? (ts - A[0]) / (B[0] - A[0]) : 1; return A[i] + (B[i] - A[i]) * u; } return H[0][i]; };
    /* the wings, integrated so the beat never jumps */
    const glide = sm(.25, .6, nz(t * .9, 5 + st.seed)) * (1 - ch) * (1 - g), fq = (.42 + .2 * E) * (1 + .5 * g) * (1 - .45 * glide) + 1.9 * ch, wamp = (.36 + .1 * g + .18 * ch) * (1 - .62 * glide);
    st.ph += dt * fq; const bt = beat(st.ph), dn = Math.max(0, -Math.sin(2 * Math.PI * (st.ph % 1) / .8)) * ((st.ph % 1) < .4 ? 1 : 0);   /* dn: the push of the downstroke */
    const lift = spr(S, "lift", dn * wamp, dt, 6, .7), breath = Math.sin(t * .17 * 6.283 + st.seed);
    /* the body: a curve through every joint */
    const { R, D, cx, cz, yc, H: Ht } = G, n = R.length - 1, fl = Math.pow(Math.max(0, Math.sin(t * .45 + st.seed)), 8) * (1 - g) * (1 - str);   /* now and then a flourish: the head sweeps a slow loop */
    const turnH = nz(t, 1 + st.seed);   /* where the head is turning; the body follows it */
    for (let i = 0; i <= n; i++) { const f = i / n, r = R[i], tail = 1 - f, head = sm(.66, 1, f), body = 1 - .75 * head;
      let x = r.x - cx, y = r.y - yc, z = r.z - cz;
      /* breathing, the coil tightening as he gathers, stretching as he rises */
      const rs = (1 + .03 * breath * (1 - .5 * f)) * (1 - .07 * g - .08 * rise), ys = (1 + .012 * breath) * (1 - .1 * g + .14 * rise); x *= rs; z *= rs; y *= ys;
      /* the coil winding round: the head turns first, the tail a moment later */
      const th = (.24 * L * nz(t - tail * 1.8, 1 + st.seed) + .22 * g * sm(0, .7, f) - .18 * past(tail * .3, 1) * tail) * (.35 + .65 * body), c = Math.cos(th), sn = Math.sin(th); [x, z] = [x * c + z * sn, -x * sn + z * c];
      /* the slither, running from the head down to the tail */
      const rad = Math.hypot(x, z) || 1, wv = .16 * L * Math.sin(t * .32 * 6.283 - tail * 6.283 * 2.2 + st.seed) * body, vv = .1 * L * Math.sin(t * .27 * 6.283 - tail * 6.283 * 1.8 + 1 + st.seed) * body;
      x += x / rad * wv; z += z / rad * wv; y += vv;
      /* the tail tip: a lazy flick, and the whip that reaches it after a strike */
      const tt = sm(.2, 0, f); if (tt > 0) { const ps = past(.55, 1); y += tt * tt * (.22 * L * Math.sin(t * .55 * 6.283 + st.seed) + .5 * ps * Math.sin(t * 7)); x += tt * tt * .18 * L * Math.sin(t * .41 * 6.283 + 2); }
      /* the gather and the strike: the head draws back and up, then lunges forward and down at the fleet, the body thrown back to balance it */
      const sd = past(tail * .32, 1), gd = past(tail * .25, 2);
      const fa = t * 1.6 - tail * 2.2; x += head * (-.3 * gd + .4 * sd + .55 * fl * Math.cos(fa)) - .55 * sd * sm(.2, .5, f) * sm(.85, .55, f); y += head * (.25 * gd - .2 * sd + .8 * rise + .45 * fl * Math.sin(fa)) + tens * .012 * Math.sin(s * 8.5 + i * .7) * head; z += head * (-.1 * gd + .2 * sd + .3 * fl * Math.sin(fa));
      /* the head is held steadier than the body (it rides the root's bob less) */
      y -= head * .5 * lift * .35;
      D[i].set(x + cx, y + yc, z + cz); }
    /* turn each joint to lie along the curve (the coil keeps its length: joints only rotate) */
    const R0 = J.s0.parent, v = V(), qw = Q(), qi = Q(), Ls = V().set(1, -.42, .55).normalize(), Zx = V().set(0, 0, 1); J.s0.position.fromArray(J.s0.userData.p0).add(v.copy(D[0]).sub(R[0]));
    for (let i = 0; i < N.length; i++) { const j = J[N[i]]; v.copy(D[i + 1]).sub(D[i]).normalize();
      /* the strike uncoils the neck straight at the fleet; the gather curls it back (bending directions, so the body really reaches) */
      const f = i / n, sd = past((1 - f) * .3, 1) * sm(.5, .93, f), gd = past((1 - f) * .22, 2) * sm(.55, 1, f); if (sd > .001) v.lerp(Ls, Math.min(.92, sd * .95)).normalize(); if (gd > .001) v.applyAxisAngle(Zx, .085 * gd).normalize();
      G.W[i].setFromUnitVectors(G.dir[i], v);
      if (i) j.quaternion.copy(qi.copy(G.W[i - 1]).invert().multiply(G.W[i])); else j.quaternion.copy(G.W[0]); if (i) j.position.fromArray(j.userData.p0); }
    /* the head: steady, looking about; reared back as he gathers, aimed down at the fleet as he strikes */
    const hd = J.head; if (hd) { const seg = Math.floor((t + st.seed * 3) / 3.3), rr = qzRand(seg * 977 + 13), yawT = (rr() - .5) * .36, pitT = -.02 - rr() * .16;
      const yaw = spr(S, "hy", yawT * (1 - g) * (1 - str), dt, 5.5, .85), pit = spr(S, "hp", pitT * (1 - g) + .42 * g - .5 * str - .15 * odHold, dt, 6, .8), rol = spr(S, "hr", .12 * turnH, dt, 3, 1);
      hd.position.fromArray(hd.userData.p0); qw.setFromEuler(new TH.Euler(rol, yaw, pit, "YZX")); hd.quaternion.copy(qi.copy(G.W[N.length - 1]).invert().multiply(qw)); }
    /* the jaw and crest */
    const jw = spr(S, "jw", .07 + .03 * Math.max(0, breath) + .22 * g + .75 * Math.max(str, odHold * 1.05) + .1 * ch, dt, str > .2 ? 14 : 8, .7); ppR(J.jaw, 0, 0, -jw);
    const cr = spr(S, "cr", .1 + .55 * g + .2 * ch - .35 * str, dt, 7, .4); ppR(J.crR, -cr, 0, .3 * g + .15 * str); ppR(J.crL, cr, 0, .3 * g + .15 * str);
    /* the wings and every feather */
    const hold = .14 * glide - .32 * str + .12 * g;
    for (const [nm, sg] of [["R", 1], ["L", -1]]) { const w = J["wg" + nm]; if (w) w.rotation.set(-sg * (wamp * bt + hold), 0, 0);
      for (let j = 0; j < 9; j++) { const fj = J["f" + nm + j]; if (!fj) continue; const lag = beat(st.ph - .05 * j) - bt, spread = (j - 4) * (.045 + .06 * dn * wamp + .08 * ch + .05 * g + .03 * glide - .025 * Math.max(0, 1 - dn * 3) * (1 - glide));
        fj.rotation.set(-sg * (spread + .28 * wamp * lag + .006 * ch * Math.sin(s * 23 + j)), 0, .02 * (j - 4) / 4 * (glide - .5) + ch * .05 * (j - 4) / 4); } }
    /* in battle: the figure eight, banking into the turns, lifted by each downstroke; the camera drifting round him */
    const o = PNR.o; if (battle && o) { const U = o.userData; if (!U.qzP0) { U.qzP0 = [o.position.x, o.position.y, o.position.z]; U.qzY0 = o.rotation.y; }
      const A = (.28 + .2 * E) * (1 - .75 * ch) * (1 - .5 * g), ph = t * .27, sc = o.scale.y || 1;
      const ex = A * .9 * Math.sin(ph) + .3 * str - .12 * g, ey = A * .32 * Math.sin(2 * ph) + .09 * lift * sc * 2 + .04 * breath + .25 * rise, ez = A * .45 * Math.cos(ph) + .25 * str;
      o.position.set(U.qzP0[0] + spr(S, "ox", ex, dt, 3, 1), U.qzP0[1] + spr(S, "oy", ey, dt, 3.5, .9), U.qzP0[2] + spr(S, "oz", ez, dt, 3, 1));
      const vx = A * .9 * Math.cos(ph);   /* the way he is moving: he banks and turns into it */
      o.rotation.set(spr(S, "orx", .04 * Math.cos(2 * ph) - .05 * str, dt, 2.5, 1), U.qzY0 + spr(S, "ory", .14 * vx + .06 * nz(t * .7, 9), dt, 2, 1), spr(S, "orz", -.1 * vx + .03 * str, dt, 2, 1));
      const cam = PNR.cam; if (cam) { const C = PNR.qzCam || (PNR.qzCam = { p: cam.position.clone(), k }); if (C.k !== k || !U.qzCamOk) { C.p.copy(cam.position); C.k = k; U.qzCamOk = 1; }
        const ay = .09 * Math.sin(t * .045 + 1) + .04 * nz(t * .5, 3), push = 1 - .05 * spr(S, "cpush", Math.max(g, ch * 1.2), dt, 2, 1) + .015 * spr(S, "cpun", str, dt, 9, .5);
        cam.position.set(C.p.x * Math.cos(ay) + C.p.z * Math.sin(ay), C.p.y, -C.p.x * Math.sin(ay) + C.p.z * Math.cos(ay)).multiplyScalar(push); cam.lookAt(0, 0, 0); } } };
})();
PN_ANIM.qtz = PN_ANIM.qtz_r = PN_ANIM.qtz_f = QZA;
/* every flash of lightning lights his scales (a key light from above and in front, flickering with the bolt) */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = l0.apply(this, arguments);
    try { if (PNR.sc) { let L = PNR.qzFl; if (!L) { L = PNR.qzFl = new TH.DirectionalLight(0xbfe4ff, 0); L.position.set(1.5, 7, 6); PNR.sc.add(L); }
        if (QZ_FAM(k) && b) { const fl = Math.min(1, (b.flash || 0) * 5), q = (QZL.ev || []).reduce((m, e) => e.big ? Math.max(m, qzFlick(e, (performance.now() - e.t0) / e.life)) : m, 0);
          L.color.set(k === "pn_qtzf" ? 0xd6a8ff : 0xbfe4ff); L.intensity = 5.5 * Math.max(fl, q * .9); } else L.intensity = 0; } } catch (e) {}
    return r; }; }
