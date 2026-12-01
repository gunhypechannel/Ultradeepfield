/* ---------- v937 Shivara and Quetzalcoatl remastered (owner: "i really do want to get a better more realistic animation for shivaras 4 leg
   stance because then we have to make him transition to the two legged stance where hes in demon mode with firey elemental effects and
   his cosmic dark matter piercing dagger", "same with Quetzalcoatl, i want him to look far more menacing and uniquely animated", then
   "build it all") ----------
   SHIVARA, THE ARBITER walks like an elephant: four beats (hind, fore, hind, fore on one side, then the other), three feet always down,
   pillar legs that bend at the wrist and ankle as a foot lifts and set it down flat, the body rolling over the supporting side and
   the head nodding with each forefoot, the trunk swinging against the stride, and a ring of cosmic dust where every foot comes down.
   THE TRANSFORMATION: every fight against the Avatar opens with it. The Arbiter rears up onto its hind legs with fire racing through its
   armour, the flames swallow it, and the Avatar rises out of them on two legs. THE AVATAR (demon mode): a crimson cape that streams
   behind it, the cracks of its body pulsing like a furnace, embers pouring off it, and the dark-matter dagger (a void blade with a
   molten edge and a violet core, sculpted after the painting): it draws back, then drives the dagger forward and tears a rift in space.
   QUETZALCOATL slithers: a joint for every segment of its coil (31), so a wave runs the whole body; its head stays locked on your fleet
   like a hunting snake's while the body moves; before it strikes its crest flares, its feathers rattle and storm breath gathers in its
   throat, it coils back into an S and lunges with its jaws wide; lightning crawls along its body all the while. The Abyssal form is
   faster and twitchier, its lightning crimson. */
const PNU = { value: 1 };
function pnDemonMat(ghost) { const K = ghost ? "G" : "M"; if (pnDemonMat[K]) return pnDemonMat[K]; const b0 = ghost ? cntGhostMat() : pnSculptMat(), m = b0.clone(), base = b0.userData.obc;
  m.onBeforeCompile = sh => { base(sh); sh.uniforms.uPul = PNU; sh.fragmentShader = "uniform float uPul;\n" + sh.fragmentShader.replace("totalEmissiveRadiance += vEm;", "totalEmissiveRadiance += vEm * uPul;"); };
  m.userData.obc = m.onBeforeCompile; m.customProgramCacheKey = () => "pndemon" + K; return pnDemonMat[K] = m; }
{ const b0 = pnPupBuild; pnPupBuild = k => { const g = b0(k); if (g && k === "pn_shvf") { const sm = pnSculptMat(), gm = cntGhostMat(); g.traverse(o => { if (o.isMesh) o.material = o.material === sm ? pnDemonMat(0) : o.material === gm ? pnDemonMat(1) : o.material; }); } return g; }; }
/* where each foot of the Arbiter is in its stride: 0..1, the swing first (a quarter of the stride), hind and fore of one side, then the other */
const SHV_LEG = [["BL", 0], ["FL", .25], ["BR", .5], ["FR", .75]], SHV_T = 4.4;
PN_ANIM.shv_r = (J, s, a, k) => { const wu = a.wu || 0, st = a.st || 0, rise = a.rise || 0, P = s / SHV_T, up = Math.max(wu, rise), calm = 1 - Math.max(up, st), A = .17;
  for (const [n, off] of SHV_LEG) { const p = ((P + off) % 1 + 1) % 1, sw = p < .25, q = sw ? p / .25 : 0, th = sw ? -A + 2 * A * pnSm(q) : A - 2 * A * ((p - .25) / .75), front = n[0] === "F", lift = Math.sin(Math.PI * q);
    let u = th, d = front ? .12 * lift : -.32 * lift, f = front ? -.95 * lift : .45 * lift; if (!sw) f = -(u + d); /* planted flat */
    u = u * calm + (front ? up * .75 - st * .1 : -up * .18); d = d * calm + (front ? -up * .5 : up * .1); f = f * calm + (front ? -up * .8 : -up * .1);
    ppR(J["u" + n], 0, 0, u); ppR(J["d" + n], 0, 0, d); ppR(J["f" + n], 0, 0, f); }
  const rear = up * (rise ? .78 : .22) - st * .04, trem = rise * .012 * Math.sin(s * 31);
  if (J.body) { const hx = -1.35, hy = -3.7, py = .45, c = Math.cos(rear), sn = Math.sin(rear), dx = -hx, dy = py - hy;
    J.body.rotation.set(.035 * Math.sin(P * TAU) * calm + trem, .02 * Math.sin(P * TAU) * calm, rear + .015 * Math.sin(P * TAU * 2) * calm); J.body.position.set(hx + dx * c - dy * sn, hy + dx * sn + dy * c + .045 * Math.cos(P * TAU * 2) * calm - st * .1, 0); }
  for (const [n, sg] of [["R", 1], ["L", -1]]) { const fl = .12 + .3 * Math.pow(Math.max(0, Math.sin(s * 1.6 + (sg > 0 ? 0 : .8))), 3) + up * .9 + st * .5; ppR(J["ear" + n], 0, sg * fl, .04 * Math.sin(s * 1.6));
    for (let i = 0; i < 7; i++) ppR(J["cp" + n + i], sg * (.05 * Math.sin(s * 1.9 - i * .45) + .04 * Math.sin(P * TAU * 2) + st * .12 + rise * .2), 0, -.07 * Math.sin(P * TAU * 2 - i * .3)); }
  const TU = [1.1, .75, .6, .6]; for (let i = 0; i < 4; i++) ppR(J["k" + i], 0, .15 * Math.sin(P * TAU + Math.PI - i * .5) * calm, .08 * Math.sin(P * TAU * 2 - i * .6) * calm + up * TU[i] + st * (i === 0 ? .4 : -.2));
  ppR(J.head, 0, .05 * Math.sin(P * TAU) * calm, .05 * Math.sin(P * TAU * 2 - .8) * calm + up * .3 - st * .25); ppR(J.tail, 0, .3 * Math.sin(s * 1.3), .1 + .05 * Math.sin(s * .9)); if (J.halo) ppR(J.halo, 0, s * .25, 0); };
/* the Avatar: em is how far it has risen out of the flames (0 crouched, 1 standing) */
{ const f0 = PN_ANIM.shv_f; PN_ANIM.shv_f = (J, s, a, k) => { const wu = a.wu || 0, st = a.st || 0, em = a.em == null ? 1 : a.em; f0(J, s, { wu: 0, st: 0 }, k);
    /* the dagger hand (left lower): drawn back and up, then driven straight at the fleet */
    ppR(J.luL, -.05 * Math.sin(s * .7) - wu * .25, 0, .1 * Math.sin(s * .9 + Math.PI) + wu * 1.7 + st * 1.25); ppR(J.lfL, 0, 0, .15 + .1 * Math.sin(s * .9 + Math.PI - .6) + wu * 1.0 - st * .1);
    ppR(J.uuR, .06 * Math.sin(s * .8), 0, -wu * .3 + st * .35); ppR(J.ufR, .08 * Math.sin(s * .8 - .6), 0, -wu * .15 + st * .2);
    for (let i = 0; i < 4; i++) ppR(J["cape" + i], .07 * Math.sin(s * .9 - i * .55) + .03 * Math.sin(s * 2.3 - i), 0, .06 * Math.sin(s * 1.3 - i * .6) - (st * .18 + wu * .05) * (i + 1) / 2 - (1 - em) * .25);
    const ce = 1 - em; if (J.torso) { ppP(J.torso, 0, .04 * Math.sin(s * 1.5) - ce * 1.1, 0); ppR(J.torso, .02 * Math.sin(s * .6), .06 * Math.sin(s * .45) - wu * .15 + st * .14, .02 * Math.sin(s * 1.5) - ce * .45 - st * .1); }
    if (ce > 0) { for (const n of ["R", "L"]) { ppR(J["th" + n], 0, 0, ce * .9); ppR(J["sn" + n], 0, 0, -ce * 1.3); } ppR(J.head, 0, 0, -ce * .4); }
    ppR(J.head, 0, .15 * Math.sin(s * .45), .04 * Math.sin(s * .9) + wu * .25 - st * .2 - ce * .4);
    PNU.value = 1 + .45 * Math.pow(Math.sin(s * 2.1), 2) + .3 * Math.max(0, Math.sin(s * 7.3)) * .3 + wu * .5 + st * .9 + ce * 1.5; }; }
/* Quetzalcoatl: the wave down its coil, the head held on the fleet, the crest, the rattle, the strike */
PN_ANIM.qtz = (J, s, a, k) => { const ab = PN_PUP[k] === "qtz_f", sp = ab ? 1.35 : 1, wu = a.wu || 0, st = a.st || 0, thr = Math.max(wu, Math.pow(Math.max(0, Math.sin(s * .37 * sp)), 12) * .7), T = s * sp;
  for (let i = 0; i <= 30; i++) { const up = i >= 21 ? (i - 21) / 9 : 0;
    ppR(J["s" + i], .02 * Math.sin(T * .9 - i * .25) + (ab ? .006 * Math.sin(T * 9 + i) : 0), .045 * Math.sin(T * 1.3 - i * .32) * (.5 + .5 * i / 30), .03 * Math.sin(T * 1.1 - i * .28 + 1.2) + .012 * Math.sin(T * .4) + up * (wu * .16 * Math.sin((i - 21) * .9 + .6) - st * .09)); }
  /* the head: hunting, locked on the fleet while the body moves under it */
  const H = J.head, R0 = J.s0 && J.s0.parent; if (H && R0) { H.rotation.set(.04 * Math.sin(T * .7), .1 * Math.sin(T * .43) + .05 * Math.sin(T * 1.9) * thr, .05 * Math.sin(T * .9) + wu * .32 - st * .38); const want = H.quaternion.clone();
    R0.updateMatrixWorld(true); const qp = new TH.Quaternion(), qr = new TH.Quaternion(); H.parent.getWorldQuaternion(qp); R0.getWorldQuaternion(qr); qp.premultiply(qr.invert()); H.quaternion.copy(qp.invert().multiply(want)).slerp(want, .2);
    if (st > 0) { H.position.copy(new TH.Vector3().fromArray(H.userData.p0 || [0, 0, 0])); H.translateX(st * .9); } }
  ppR(J.jaw, 0, 0, -(.07 + .05 * Math.max(0, Math.sin(T * 2.1))) - thr * .2 - wu * .3 - st * .75);
  ppR(J.crR, -(.08 + thr * .55), 0, thr * .35 + st * .2); ppR(J.crL, .08 + thr * .55, 0, thr * .35 + st * .2);
  for (const [n, sg] of [["R", 1], ["L", -1]]) { const beat = .32 * (Math.sin(T * 1.05) + .25 * Math.sin(T * 2.1)) + wu * .5 - st * .45; ppR(J["wg" + n], -sg * beat, 0, 0);
    for (let j = 0; j < 9; j++) ppR(J["f" + n + j], -sg * ((j - 4) * .05 * (1 + .6 * Math.sin(T * 1.05 - j * .3)) + (j - 4) * .07 * (thr + st) + .045 * Math.sin(T * 3 - j * .5) + thr * .05 * Math.sin(s * 47 + j * 2.1)), 0, .03 * Math.sin(T * 2 - j * .4) + thr * .04 * Math.sin(s * 53 + j)); } };
PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz;
/* the live effects in the Titan's own 3D scene: the Arbiter's dust rings, Quetzalcoatl's lightning and storm breath */
function pnFx3(k, o, J, s, a) { const S = PNR.sc; if (!S || !o) return; const F = PNR.fx3 || (PNR.fx3 = { k: null, g: null }); if (F.k !== k) { if (F.g) { S.remove(F.g); F.g.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } F.g = new TH.Group(); S.add(F.g); F.k = k; F.rings = []; F.last = {}; F.bolts = []; F.bt = 0; }
  const fam = PN_PUP[k], wp = (j, v) => j ? j.getWorldPosition(v || new TH.Vector3()) : null; o.updateMatrixWorld(true);
  if (fam === "shv_r") { const P = s / SHV_T; for (const [n, off] of SHV_LEG) { const p = ((P + off) % 1 + 1) % 1, was = F.last[n]; F.last[n] = p; if (was != null && was < .25 && p >= .25 && !(a.rise > .2) && !(a.wu > .3)) { const fj = J["f" + n]; if (!fj) continue;
        const v = wp(fj); const m = new TH.Mesh(new TH.RingGeometry(.5, .62, 48), new TH.MeshBasicMaterial({ color: 0xffe6b8, transparent: true, opacity: .7, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(v.x, v.y - .55, v.z); F.g.add(m); F.rings.push([m, s]); } }
    F.rings = F.rings.filter(([m, t0]) => { const u = (s - t0) / 1.4; if (u > 1 || u < 0) { F.g.remove(m); m.geometry.dispose(); m.material.dispose(); return false; } m.scale.setScalar(.4 + u * 3.2); m.material.opacity = .65 * (1 - u) * (1 - u); return true; }); }
  if (fam === "qtz_r" || fam === "qtz_f") { const col = fam === "qtz_f" ? 0xff3a5a : 0x9fdcff;
    if (s - F.bt > .09) { F.bt = s; for (const b of F.bolts) { F.g.remove(b); b.geometry.dispose(); } F.bolts = [];
      const n = 2 + Math.round(Math.max(a.wu || 0, a.st || 0) * 3); for (let q = 0; q < n; q++) { const i0 = Math.floor(Math.random() * 24), pts = []; for (let i = i0; i < Math.min(31, i0 + 7); i++) { const v = wp(J["s" + i]); if (!v) continue; v.x += (Math.random() - .5) * .5; v.y += (Math.random() - .5) * .5; v.z += (Math.random() - .5) * .5; pts.push(v); }
        if (pts.length < 3) continue; const cu = new TH.CatmullRomCurve3(pts), m = new TH.Mesh(new TH.TubeGeometry(cu, pts.length * 4, .045, 4, false), new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); F.g.add(m); F.bolts.push(m); } }
    if (!F.breath) { F.breath = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(fam === "qtz_f" ? "255,70,90" : "160,220,255", 1), transparent: true, blending: TH.AdditiveBlending, depthWrite: false })); F.g.add(F.breath); }
    const jv = wp(J.jaw); if (jv) { F.breath.position.copy(jv); const ch = (a.wu || 0) * .9 + (a.st || 0) * .5; F.breath.scale.setScalar(.2 + ch * 2.6); F.breath.material.opacity = Math.min(1, ch * 1.2); } }
  if (k === "pn_shvf" && J.lfL) { if (!F.tip) { F.tip = new TH.Object3D(); F.tip.position.set(1.75, -2.4, -.1); J.lfL.add(F.tip); } const v = wp(F.tip).project(PNR.cam); PNR.tip = [(v.x + 1) / 2, (1 - v.y) / 2]; } else PNR.tip = null; }
/* in battle: the Avatar's fight opens with the transformation (the Arbiter rears up in flames, the Avatar rises out of them) */
const SHV_TR = [4.2, 5.6]; /* after the title card: the Arbiter until 4.2 s, the Avatar rising until 5.6 s */
pnPupLive = function (k, t, T, b) { if (!PN_PUP[k]) return null; pnPupLoad(k); const tr = k === "pn_shvf" && T < SHV_TR[0] && b && b.r && !b.noTr; if (tr) pnPupLoad("pn_shv");
  const kk = tr && PN_PUPD.shv_r ? "pn_shv" : k; if (!PN_PUPD[PN_PUP[kk]]) return null;
  try { if (!PNR.r) { const cv = document.createElement("canvas"); PNR.r = glNew({ canvas: cv, alpha: true, antialias: true }); PNR.r.setPixelRatio(1); PNR.r.outputEncoding = TH.sRGBEncoding; PNR.r.toneMapping = TH.ACESFilmicToneMapping; PNR.r.toneMappingExposure = 1.2; PNR.r.setClearColor(0, 0);
      const S = PNR.sc = new TH.Scene(); S.environment = wbEnv(PNR.r); const L1 = new TH.DirectionalLight(0xfff1e0, 3.4); L1.position.set(4, 6, 5); S.add(L1); const L2 = new TH.DirectionalLight(0x6fc8ff, 3.8); L2.position.set(-6, 2.5, -5); S.add(L2);
      const L3 = new TH.DirectionalLight(0xffc890, .7); L3.position.set(-3, -2, 6); S.add(L3); S.add(new TH.AmbientLight(0x4a5468, .2)); PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); PNR.M = {}; }
    let E = PNR.M[kk]; if (!E) { const o = pnBuild(kk); if (!o || !o.userData.pup) return null; const fx = []; o.traverse(c => { if (c.userData && c.userData.fx) fx.push(c); }); fx.forEach(c => o.remove(c));
      o.rotation.y = (typeof CRC_FACE !== "undefined" && CRC_FACE[kk]) || 0; o.updateMatrixWorld(true); const bb = new TH.Box3().setFromObject(o), size = bb.getSize(new TH.Vector3()), ctr = bb.getCenter(new TH.Vector3()); o.position.sub(ctr); fx.forEach(c => o.add(c));
      const span = Math.max(size.x, size.z * .4, size.y * 2.2) * (k === "pn_shvf" ? 1.15 : 1); E = PNR.M[kk] = { o, cp: new TH.Vector3(.06, .32, 1).normalize().multiplyScalar(span * 1.12 * MBF_Z) }; }
    if (PNR.k !== kk) { if (PNR.o) PNR.sc.remove(PNR.o); PNR.sc.add(E.o); PNR.o = E.o; PNR.k = kk; PNR.cam.position.copy(E.cp); PNR.cam.lookAt(0, 0, 0); }
    const W2 = MOBILE ? 760 : 1000, H2 = W2 / 2; if (PNR.w !== W2) { PNR.r.setSize(W2, H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; }
    const a = pnAtkPh(b, T); if (tr) a.rise = pnSm((T - 1.8) / 2.2); if (k === "pn_shvf" && !tr && b && b.r) a.em = pnSm((T - SHV_TR[0]) / (SHV_TR[1] - SHV_TR[0]));
    const s = t / 1000; pnPupPose(PNR.o, kk, s, a); try { pnFx3(kk, PNR.o, pnPupJ(PNR.o), s, a); } catch (e) {} PNR.r.render(PNR.sc, PNR.cam); return PNR.r.domElement; } catch (e) { return null; } };
{ const f0 = pnPupLiveFree; pnPupLiveFree = () => { try { if (PNR.M) for (const k in PNR.M) PNR.M[k].o.traverse(c => { if (c.isSprite && c.material) c.material.dispose(); }); } catch (e) {} f0(); }; }
/* over the live Titan: the transformation's fire, the Avatar's embers and heat, the dagger's rift */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); if (!r || q.k !== "pn_shvf" || !PNR.r) return r;
    const t = performance.now(), A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr, X = cx + lx, Y = cy + A.st * Lr * .015, lo = b.lowFx, gl = (c, x, y, rr, al) => { ctx.globalAlpha = clamp(al, 0, 1); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    /* the transformation */
    if (T < SHV_TR[1] + .8) { const bu = clamp((T - 2.4) / 1.8, 0, 1) * (T < SHV_TR[0] ? 1 : Math.max(0, 1 - (T - SHV_TR[0]) / 1.4)), fl = T > SHV_TR[0] - .35 ? Math.max(0, 1 - Math.abs(T - SHV_TR[0]) / .5) : 0;
      gl("rgba(255,110,30,1)", X, Y, L * (.35 + .5 * bu), .55 * bu * (1 - fl * .3)); gl("rgba(255,60,20,1)", X, Y + L * .1, L * .8, .35 * bu);
      if (fl > 0) { gl("rgba(255,230,180,1)", X, Y, L * (.35 + .55 * fl), fl * .85); gl("fire", X, Y, L * .9, fl * .7); if (!b.shvTrF) { b.shvTrF = 1; b.shake = Math.max(b.shake || 0, 28); b.flash = Math.max(b.flash || 0, .55); b.slowUntil = Math.max(b.slowUntil || 0, t + 1600); try { SFX.blast && SFX.blast(2.8, 0); levRoar(); } catch (e) {} } }
      if (!lo) for (let j = 0; j < 60; j++) { const u = ((t * .0004 + j * .617) % 1), ex = X + (Math.sin(j * 12.9898) * .5) * L * 1.3, ey = Y + L * .45 - u * L * 1.3 - bu * L * .1; gl(j % 3 ? "rgba(255,140,40,1)" : "rgba(255,230,160,1)", ex + Math.sin(t * .002 + j) * L * .04, ey, L * (.008 + .012 * bu), (1 - u) * bu * .9); } }
    /* demon mode: heat and embers pouring off it */
    if (T >= SHV_TR[0] - .2 && !lo) { const pu = PNU.value - 1; gl("rgba(255,70,20,1)", X, Y + L * .05, L * .55, .16 + .12 * pu);
      for (let j = 0; j < 34; j++) { const u = ((t * .00022 * (1 + (j % 5) * .15) + j * .371) % 1), ex = X + (((j * 7919) % 100) / 100 - .5) * L * .7, ey = Y + L * .3 - u * L * .9; gl(j % 4 ? "rgba(255,120,30,1)" : "rgba(255,220,150,1)", ex + Math.sin(t * .0017 + j * 1.3) * L * .05, ey, L * .007, (1 - u) * .85); } }
    /* the dagger: the void gathers on its point as it draws back; driven home, it tears space toward the fleet */
    const tip = PNR.tip; if (tip) { const tx = X - (tip[0] - .5) * 2 * L, ty = Y + (tip[1] - .5) * L; if (A.wu > .05) { gl("rgba(150,60,255,1)", tx, ty, L * (.04 + .1 * A.wu), .8 * A.wu); gl("rgba(20,0,40,1)", tx, ty, L * .05 * A.wu, .6); }
      const R = b.shvRift || (b.shvRift = {}); if (A.st > .6 && !R.on) { R.on = 1; R.t0 = t; R.x = tx; R.y = ty; R.seed = Math.random() * 100; try { SFX.blast && SFX.blast(2.2, -.3); } catch (e) {} b.shake = Math.max(b.shake || 0, 18); } if (A.st < .2) R.on = 0;
      const e = (t - (R.t0 || -1e9)) / 1400; if (e >= 0 && e < 1) { const len = Math.min(1, e * 4) * Lr * 1.9, a2 = Math.atan2(cy + Lr * 1.7 - R.y, cx - Lr * .05 - R.x), n = 14, P = []; /* toward the fleet below */ for (let j = 0; j <= n; j++) { const u = j / n, w = Math.sin((R.seed + j) * 12.9898) * 43758.5453 % 1; P.push([R.x + Math.cos(a2) * len * u + (j && j < n ? w * 10 : 0), R.y + Math.sin(a2) * len * u + (j && j < n ? (w - .5) * 22 : 0)]); }
        const fa = Math.min(1, (1 - e) / .35); ctx.lineJoin = "round"; for (const [c, w, al] of [["rgba(150,60,255,1)", 28, .5], ["rgba(220,170,255,1)", 10, .85]]) { ctx.globalAlpha = al * fa; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); P.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .9 * fa; ctx.strokeStyle = "#050008"; ctx.lineWidth = 11 * (1 - e * .5); ctx.beginPath(); P.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.globalCompositeOperation = "lighter";
        for (let j = 0; j < 6; j++) { const [x, y] = P[Math.floor(Math.random() * n)]; ctx.globalAlpha = .8 * fa; ctx.strokeStyle = "rgba(200,140,255,1)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() - .5) * 40, y + (Math.random() - .5) * 40); ctx.stroke(); } } }
    ctx.restore(); return r; }; }
