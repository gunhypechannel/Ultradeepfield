/* ---------- v1012 Quetzalcoatl flies (owner: "how we can get Quetzalcoatls movement to be even more natural, he should not swell and shrink,
   he should fly in 3 dimensions, how we can remaster to be more visually engaging and cinematic", "Yes build it") ----------
   v1010 still wiggled a fixed coil in place, its coil "breathed" (grew and shrank), the camera leaned in and he drifted toward the camera:
   all three made him swell. Now he FLIES, like an eastern dragon: his head flies a route through the space around his post and every part of
   his body follows the exact path the head took, a set distance behind it (the body is laid along the path at its true length, so nothing
   ever stretches or swells; the camera and his post never move).
   - THE ROUTE: a great figure eight through the air, front loop near and back loop far so he never flies through himself, its size and the
     way it faces always slowly drifting, and now and then a sweep out toward the camera. His curves are where his body has just flown.
   - He banks into every turn: the body rolls as it curves and the wings tilt with it.
   - THE STRIKE: he rears back and up, then dives along a long curve at the fleet, jaws wide, hangs at the bottom of the dive for a heartbeat
     (his motion slows as it lands), and pulls out; the body pours down through the same path after him and the tail whips through last.
   - BEFORE THE OVERDRIVE: he climbs to the top of the frame, coiling into a tight rising spiral round the storm as his wings beat faster,
     holds there aimed at the fleet through the blast, then comes down out of it.
   - The jaw, crest, wingbeat and glide from v1010 stay; the lightning still lights his scales. */
const QZF = (() => {
  const N = [], V = () => new TH.Vector3(), Q = () => new TH.Quaternion(), M4 = () => new TH.Matrix4();
  for (let k = 0; k <= 30; k++) N.push("s" + k, "s" + k + "h");
  const sm = (a, c, x) => { const u = clamp((x - a) / (c - a), 0, 1); return u * u * (3 - 2 * u); };
  const nz = (t, s) => .5 * Math.sin(t * .071 * 6.283 + s) + .3 * Math.sin(t * .113 * 6.283 + s * 2.3 + 1) + .2 * Math.sin(t * .171 * 6.283 + s * 3.7 + 2);
  const spr = (S, n, tg, dt, w, z) => { let o = S[n]; if (!o) { o = S[n] = { x: tg, v: 0 }; return tg; } if (dt <= 0) return o.x; const f = 1 + 2 * dt * z * w, oo = w * w, h = dt * oo, hh = dt * h, d = 1 / (f + hh);
    const x = (f * o.x + dt * o.v + hh * tg) * d; o.v = (o.v + h * (tg - o.x)) * d; o.x = x; return x; };
  const beat = p => { p -= Math.floor(p); return p < .4 ? Math.cos(Math.PI * p / .4) : -Math.cos(Math.PI * (p - .4) / .6); };
  const Z = new TH.Vector3(0, 0, 1), Y = new TH.Vector3(0, 1, 0);
  /* a segment's frame: along it, across it in the picture's plane, and facing the viewer (how the sculpt lays its plates and fringes) */
  const frame = (t, m, bank) => { const k = sm(.75, .95, Math.abs(t.z)), ref = V().copy(Z).multiplyScalar(1 - k).addScaledVector(Y, k).normalize(), s = V().crossVectors(t, ref).normalize(), f = V().crossVectors(s, t).normalize();
    if (bank) { s.applyAxisAngle(t, bank); f.applyAxisAngle(t, bank); } return m.makeBasis(t, s, f); };
  function rest(J) { const R = []; let prev = null;
    for (const n of N) { const v = V().fromArray(J[n].userData.p0); if (prev) v.add(prev); R.push(v); prev = v; }
    R.push(R[R.length - 1].clone().multiplyScalar(2).sub(R[R.length - 2]));
    const L = R.slice(1).map((r, i) => r.distanceTo(R[i])), cum = [0]; for (const l of L) cum.push(cum[cum.length - 1] + l);
    let cx = 0, cz = 0, y0 = 1e9, y1 = -1e9; for (const r of R) { cx += r.x; cz += r.z; y0 = Math.min(y0, r.y); y1 = Math.max(y1, r.y); }
    const R0i = R.slice(1).map((r, i) => frame(V().copy(r).sub(R[i]).normalize(), M4(), 0).transpose());
    return { R, L, cum, len: cum[cum.length - 1], c: new TH.Vector3(cx / R.length, (y0 + y1) / 2, cz / R.length), hy: (y1 - y0) / 2, ax: 2.45, ay: (y1 - y0) / 2 * .78, R0i, D: R.map(V), W: N.map(Q), m: M4() }; }
  /* THE FLOW: his head swims near the top of the frame, in profile toward the fleet; everything it leaves behind is carried round and down a
     slow spiral current (like a serpent holding its place in a whirlpool of air), so his body pours from the head round and down in a coil
     that is always moving, carrying every turn the head makes down to the tail. Points ride the current from where the head left them. */
  const EX = 1.15, EZ = .6;
  function adv(q, a, dy, c, out) { const x = (q.x - c.x) / EX, z = (q.z - c.z) / EZ, ca = Math.cos(a), sa = Math.sin(a);
    return out.set(c.x + (x * ca - z * sa) * EX, q.y - dy, c.z + (x * sa + z * ca) * EZ); }
  function step(st, G, dm, H, w, vy) { st.fa += w * dm; st.fy += vy * dm; st.u += dm;
    const T = st.tr, l = T[T.length - 1]; if (!l || st.u - l.u > .05) T.push({ p: H.clone(), a: st.fa, y: st.fy, u: st.u }); else { l.p.copy(H); }
    while (T.length > 2 && st.u - T[0].u > 60) T.shift(); }
  function headAt(st, G, out) { const c = G.c, u = st.u, ph = u * .7;   /* the head's own wander: a slow figure eight, never far */
    return out.set(c.x + .25 + .55 * Math.sin(ph) + .2 * nz(u * .6, 3), c.y + G.hy * .72 + .35 * Math.sin(2 * ph + .4) + .15 * nz(u * .5, 5), c.z + .95 + .45 * Math.cos(ph)); }
  function seed(st, G) { st.tr = []; st.fa = 0; st.fy = 0; st.u = -40; const H = V(); for (let i = 0; i < 40 * 20; i++) { headAt(st, G, H); step(st, G, 1 / 20, H, .45, .32); } }
  return (J, s, a, k) => {
    if (!J.s0 || !J.s30h) return; const ab = PN_PUP[k] === "qtz_f";
    const st = J.__qf || (J.__qf = { t: s, S: {}, wph: 0, seedK: ab ? 1 : 0 }); let dt = s - st.t; st.t = s; const G = st.G || (st.G = rest(J));
    if (!st.tr || !(dt >= 0 && dt < .5)) { st.S = {}; seed(st, G); dt = 0; }
    const S = st.S, battle = !!(PNR.o && PN_PJ.get(PNR.o) === J);
    const E = battle ? PNR.qzE || 0 : .3, od = battle ? PNR.qzOd : null, mv = battle && od == null ? PNR.qzMv : null, P = mv && typeof qzPhase === "function" ? qzPhase(mv.u) : null;
    const cor = battle ? PNR.qtzCor || 0 : 0, un = battle && PNR.qtzUn != null ? PNR.qtzUn : 1, wu = (a && a.wu) || 0, sk = (a && a.st) || 0;
    const ch = od != null && od < .4 ? sm(0, .38, od) : 0, odHold = od != null && od >= .38 && od < .72 ? 1 : od != null && od >= .72 ? 1 - sm(.72, 1, od) : 0;
    const gT = Math.max(P ? 0 : wu * .85, P ? P.wu : 0, P ? Math.max(0, P.coil) * .7 : 0, cor * .9), sT = Math.max(P ? 0 : sk, P ? P.st : 0, un < 1 ? Math.sin(Math.PI * un) * .8 : 0);
    const g = spr(S, "g", gT, dt, 5, 1), up = sT > (S.s ? S.s.x : 0), str = spr(S, "s", sT, dt, up ? 9 : 3.2, up ? .75 : 1);
    /* the moment the strike lands, his own motion slows for a heartbeat */
    const hang = sm(.8, .98, str) * (up ? 0 : 1), dm = dt * (1 - .6 * hang);
    /* the current: a slow turn and fall; it quickens and tightens into a spiral as he gathers the storm for the overdrive */
    const w = (.45 + .1 * E) * (1 + 1.1 * ch) * (1 - .5 * odHold), vy = (.32 + .05 * E) * (1 - .45 * ch);
    const C = headAt(st, G, st.C || (st.C = V())), c = G.c;
    /* where the head is pulled from its swim: back and up as he gathers, down at the fleet as he strikes, up for the overdrive, out toward the camera in a sweep */
    const fl = Math.pow(Math.max(0, Math.sin(st.u * .21 + st.seedK)), 10) * (1 - g) * (1 - str) * (1 - ch);
    const tg = [0, 0, 0], add = (x, y, z, wt) => { tg[0] += (x - C.x) * wt; tg[1] += (y - C.y) * wt; tg[2] += (z - C.z) * wt; };
    add(c.x - .7, c.y + G.hy * .82, c.z + .2, g * .8); add(c.x + 2.6, c.y - G.hy * .35, c.z + 1.9, str * .95);
    add(c.x + .4, c.y - G.hy * .15, c.z + .8, Math.max(ch * (1 - odHold), odHold) * .9);   /* the overdrive is drawn larger, so he comes down into the frame for it */
    tg[2] += fl * 1.2; tg[0] += fl * .5;
    const ow = up && str > .05 ? 4.2 : 2.4, oz = up ? .85 : 1, H = st.H || (st.H = V());
    H.set(C.x + spr(S, "ox", tg[0], dm, ow, oz), C.y + spr(S, "oy", tg[1], dm, ow, oz), C.z + spr(S, "oz", tg[2], dm, ow, oz));
    const hv = st.hp ? V().copy(H).sub(st.hp).divideScalar(Math.max(1e-3, dm)) : V(); st.hp = (st.hp || V()).copy(H);
    const bank = spr(S, "bank", clamp(-.18 * hv.z + .1 * hv.y, -.45, .45), dm, 2.2, 1);
    step(st, G, dm, H, w, vy);
    /* the body: every point the head left, carried along by the current; laid along them from the head back at its true length */
    const { R, D, cum, len } = G, n = R.length - 1, T = st.tr, bk = new Array(n + 1).fill(0), P2 = st.P2 || (st.P2 = []);
    let k2 = 0, acc = 0; const pnt = i => P2[i] || (P2[i] = V());
    for (let i = T.length - 1; i >= 0; i--) { adv(T[i].p, st.fa - T[i].a, st.fy - T[i].y, c, pnt(k2)); if (k2) acc += P2[k2].distanceTo(P2[k2 - 1]); P2[k2].s = acc; k2++; if (acc > len + .5) break; }
    for (let i = n, j = 0; i >= 0; i--) { const want = len - cum[i]; while (j < k2 - 2 && P2[j + 1].s < want) j++; const A = P2[j], B = P2[Math.min(j + 1, k2 - 1)], d = B.s - A.s;
      if (d > 1e-6) D[i].copy(A).lerp(B, clamp((want - A.s) / d, 0, 1)); else D[i].copy(A).addScaledVector(V().copy(A).sub(P2[Math.max(0, j - 1)]).normalize(), want - A.s); }
    /* turn each joint to lie along it, rolled by the bank */
    const v3 = V(), qi = Q(), m = G.m; J.s0.position.fromArray(J.s0.userData.p0).add(v3.copy(D[0]).sub(R[0]));
    for (let i = 0; i < N.length; i++) { const j = J[N[i]]; v3.copy(D[i + 1]).sub(D[i]); if (v3.lengthSq() < 1e-10) v3.set(1, 0, 0); v3.normalize();
      frame(v3, m, bk[i]); m.multiply(G.R0i[i]); G.W[i].setFromRotationMatrix(m);
      if (i) { j.quaternion.copy(qi.copy(G.W[i - 1]).invert().multiply(G.W[i])); j.position.fromArray(j.userData.p0); } else j.quaternion.copy(G.W[0]); }
    /* the head: in line with the neck, tipped down at the fleet as he strikes and through the blast, up as he rears */
    const breath = Math.sin(s * .17 * 6.283 + st.seedK);
    const hd = J.head; if (hd) { hd.position.fromArray(hd.userData.p0); const pit = spr(S, "hp", .3 * g - .45 * str - .35 * odHold - .1 * ch, dt, 6, .8), yaw = spr(S, "hy", .12 * nz(s * .8, 5) * (1 - str), dt, 4, .9);
      hd.quaternion.setFromEuler(new TH.Euler(0, yaw, pit, "YZX")); }
    const jw = spr(S, "jw", .07 + .03 * Math.max(0, breath) + .22 * g + .75 * Math.max(str, odHold * 1.05) + .1 * ch, dt, str > .2 ? 14 : 8, .7); ppR(J.jaw, 0, 0, -jw);
    const cr = spr(S, "cr", .1 + .55 * g + .2 * ch - .35 * str + .15 * Math.abs(bank), dt, 7, .4); ppR(J.crR, -cr, 0, .3 * g + .15 * str); ppR(J.crL, cr, 0, .3 * g + .15 * str);
    /* the wings: beat on the climbs, glide on the dives, tuck as he strikes, faster and faster before the overdrive */
    const climb = clamp(hv.y / 1.2, -1, 1);
    const glide = clamp(sm(.25, .6, nz(st.u * .9, 5 + st.seedK)) * .7 + sm(.1, .6, -climb) * .6, 0, 1) * (1 - ch) * (1 - g), fq = (.42 + .2 * E + .15 * Math.max(0, climb)) * (1 + .5 * g) * (1 - .45 * glide) + 1.9 * ch;
    const wamp = (.36 + .1 * g + .18 * ch) * (1 - .62 * glide) * (1 - .5 * str); st.wph += dt * fq; const bt = beat(st.wph), dn = (st.wph % 1) < .4 ? Math.sin(Math.PI * (st.wph % 1) / .4) : 0;
    const hold = .14 * glide - .45 * str + .12 * g;
    for (const [nm, sg] of [["R", 1], ["L", -1]]) { const w = J["wg" + nm]; if (w) w.rotation.set(-sg * (wamp * bt + hold) + .12 * bank, 0, 0);
      for (let j = 0; j < 9; j++) { const fj = J["f" + nm + j]; if (!fj) continue; const lag = beat(st.wph - .05 * j) - bt, spread = (j - 4) * (.045 + .06 * dn * wamp + .08 * ch + .05 * g + .03 * glide - .04 * str - .025 * Math.max(0, 1 - dn * 3) * (1 - glide));
        fj.rotation.set(-sg * (spread + .28 * wamp * lag + .006 * ch * Math.sin(s * 23 + j)), 0, .02 * (j - 4) / 4 * (glide - .5) + ch * .05 * (j - 4) / 4); } }
    /* a strike that lands shakes the view once */
    if (battle) { if (hang > .5 && !st.shook) { st.shook = 1; PNR.qzShake = 1; } if (str < .3) st.shook = 0; } };
})();
PN_ANIM.qtz = PN_ANIM.qtz_r = PN_ANIM.qtz_f = QZF;
/* the shake when his strike lands (the battle owns the shake, so it's asked for here) */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = l0.apply(this, arguments); try { if (PNR.qzShake && b) { PNR.qzShake = 0; b.shake = Math.max(b.shake || 0, 9); } } catch (e) {} return r; }; }
/* his framing never changes: the live view is sometimes rebuilt mid-battle, and it used to measure him again in whatever pose he was in
   (a coil flung wide measured bigger, so the camera backed off and he shrank on screen). The first framing, taken at rest, is kept. */
const QZ_FRAME = {};
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = l0.apply(this, arguments);
    try { if (QZ_FAM(k) && PNR.o && PNR.cam && PNR.k === k) { const F = QZ_FRAME[k];
        if (!F) QZ_FRAME[k] = { cp: PNR.cam.position.clone(), op: PNR.o.position.clone(), o: PNR.o };
        else { if (F.o !== PNR.o) { PNR.o.position.copy(F.op); F.o = PNR.o; } if (!PNR.cam.position.equals(F.cp)) { PNR.cam.position.copy(F.cp); PNR.cam.lookAt(0, 0, 0); if (PNR.M && PNR.M[k]) PNR.M[k].cp.copy(F.cp); } } } } catch (e) {}
    return r; }; }
