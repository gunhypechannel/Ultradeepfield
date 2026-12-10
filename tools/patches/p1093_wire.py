"""v1093 (owner: "remaster and revise these two bosses to be better and more accurate to their arts ... more realistic body movement,
especially vorakh ... as life like and anatomically correct as possible ... their own effects, emissive steams, vents, elemental particles
and glows, auras, and finished AAA refinement")
Nivalor (The Last Winter) and Vorakh (the Iron Sovereign), both forms, on the map and in battle.
* The sculpts (tools/sculpt/pn_niv.py, pn_vor.py, rebuilt into docs/art/pn/p/*.pup):
  - Nivalor's ice is the painting's deep, saturated blue, with brighter veins of light in it, not pale.
  - Vorakh's visor is a deep orange (it read as cream), his face ruddier and larger in its frame as painted, his keel armoured gunmetal with
    brass bands and lit seams instead of a black void.
* Motion (PN_ANIM), slow and weighty:
  - VORAKH hangs in the air like the mass he is. He rises and settles on his lift, his chest pitching into each dip. His arms are heavy
    pendulums: they swing a beat behind his body, the forearms a beat behind them, the fists working with small servo clenches. His head
    and canister towers move like machinery: they turn to a new bearing, overshoot a little and settle. His reactor spins and surges.
    Every few seconds he vents: the chest plates crack open, steam blasts out of both flanks, the plates close.
    Attacks: he draws back and rises, then lunges, the arms swinging through and overshooting before they settle.
  - NIVALOR breathes: the chest rises, the shoulders lift, the head lifts a touch, then a long exhale (frost leaves his mouth). He shifts
    his weight from one leg to the other: the hips roll, the weighted knee locks and the other bends, the feet stay planted. His head
    looks across the field slowly, settling on each place. The crystal cloak follows his body a beat late. The raised hand floats the orb
    in a slow circle, its fingers moving round it; the fist tightens and eases.
* Effects (3D, in the model's own space, so they move with him on the map and in battle):
  - VORAKH: smoke and embers from the two exhaust stacks; steam wisps and a breathing yellow glow from each canister tower; the vent
    blasts from the flanks; a puff of steam at an elbow now and then; the reactor's glow pulsing with its spin, and sparks from it; hot
    sparks falling from the keel's point; a warm heat aura; the cage cores glowing.
  - NIVALOR: frost breath; snow drifting round him; ice motes turning round him and glinting; the orb a blazing blue-white sphere with
    sparkles spiralling in; his core and eyes glowing with his breath; cold mist pooled at his feet; a cold blue aura.
  - The Dormant forms are dimmer and calmer (Vorakh's stacks barely smoke, Nivalor's orb a faint ember); low-effects devices get fewer
    particles.
* GAME_V 1093."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1093;", s); assert k == 1

# the new motion replaces the old for both
i = s.index("PN_ANIM.niv_d = PN_ANIM.niv_a = (J, s, a, k) => {"); j = s.index("\n/* the zones on the map: snow drifting round Nivalor", i)
s = s[:i] + "/* v1093 the motion lives in the v1093 block (pn93) */" + s[j:]

# effects ride every pose
rep("function pnPupPose(o, k, s, a) { const f = PN_ANIM[PN_PUP[k]]; if (!f) return; if (!pnQ) { pnQ = new TH.Quaternion(); pnV = new TH.Vector3(); } try { f(pnPupJ(o), s, a, k); } catch (e) {} }",
    "function pnPupPose(o, k, s, a) { const f = PN_ANIM[PN_PUP[k]]; if (!f) return; if (!pnQ) { pnQ = new TH.Quaternion(); pnV = new TH.Vector3(); } try { f(pnPupJ(o), s, a, k); } catch (e) {} try { if (PN93_K[k]) pn93Fx(o, k, s, a); } catch (e) {} }")

JS = r"""
/* ---------- v1093 Nivalor and Vorakh remastered: weighty, living motion and their own effects ---------- */
const PN93_K = { pn_niv: "niv", pn_niva: "niv", pn_vor: "vor", pn_vora: "vor" };
const p93h = (n, i) => { const x = Math.sin(n * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };
/* a servo: holds a bearing, then turns to the next, overshooting a little and settling (deterministic in s) */
function p93Servo(s, per, amp, seed) { const n = Math.floor(s / per), u = s - n * per, mv = 1.1, A = i => (p93h(i, seed) * 2 - 1) * amp, a0 = A(n), a1 = A(n + 1), ap = A(n - 1);
  if (u >= per - mv) return a0 + (a1 - a0) * pnSm((u - (per - mv)) / mv);   /* turning to the next bearing */
  return a0 + (a0 - ap) * Math.exp(-u * 3) * Math.sin(u * 8) * .12; }   /* arrived: a small overshoot that settles */
/* a slow ease between held targets (a look that settles: no overshoot) */
function p93Look(s, per, amp, seed) { const n = Math.floor(s / per), u = (s - n * per) / per, a0 = (p93h(n, seed) * 2 - 1) * amp, a1 = (p93h(n + 1, seed) * 2 - 1) * amp, k = pnSm(clamp((u - .55) / .45, 0, 1)); return a0 + (a1 - a0) * k; }
/* a damped follow: x(t - lag) of a sum of sines, so a hanging part answers its parent late */
const p93S = (s, w, ph) => Math.sin(s * w + ph);
/* Vorakh's vent cycle: 0..1 while the plates are open and the steam blasts */
const VOR93_P = 9.5; function vor93Vent(s) { const u = (s % VOR93_P) - 6.5; return u < 0 || u > 1.8 ? 0 : u < .25 ? pnSm(u / .25) : 1 - pnSm((u - .25) / 1.55); }
/* Nivalor's breath: 0..1 inhale, and the exhale's strength */
const NIV93_P = 6.2; function niv93Br(s) { const u = (s % NIV93_P) / NIV93_P; const inh = u < .42 ? pnSm(u / .42) : 1 - pnSm((u - .42) / .58); const ex = u > .44 && u < .8 ? Math.sin((u - .44) / .36 * Math.PI) : 0; return [inh, ex]; }
PN_ANIM.vor_d = PN_ANIM.vor_a = (J, s, a, k) => { const aw = PN_PUP[k] === "vor_a" ? 1 : .45, { wu, st, sig } = a, vt = vor93Vent(s);
  /* the lift: a slow heave with a settle, the chest pitching into each dip; the attack draws him up and back, then drives him forward */
  const heave = .16 * p93S(s, .52, 0) + .05 * p93S(s, 1.13, 1.7), dh = .52 * .16 * Math.cos(s * .52) + 1.13 * .05 * Math.cos(s * 1.13 + 1.7);
  ppP(J.torso, -wu * .12 + st * .3, heave + wu * .22 - st * .08, .05 * p93S(s, .31, .4)); const pitch = -dh * .22 + wu * .09 - st * .12, roll = .035 * p93S(s, .31, .4 + 1.2) * aw;
  ppR(J.torso, roll, .05 * aw * p93S(s, .19, 0), pitch);
  /* the keel swings a beat behind */ ppR(J.hull, -roll * 1.3 + .02 * p93S(s, .7, 2), 0, -pitch * 1.4 + .03 * p93S(s, .52, -1.4) + st * .08);
  /* the head: servo bearings with a small settle; down for the wind-up, up as he strikes */ ppR(J.head, .02 * p93S(s, .41, 1), p93Servo(s, 4.7, .24 * (.5 + aw * .5), 7), .03 * p93S(s, .52, -.6) + wu * .14 - st * .1);
  /* the reactor spins and surges */ pnAx(J.rx, [1, 0, 0], s * (.32 + aw * .8) + .6 * Math.sin(s * .21) * aw + st * 3 + vt * .8);
  /* the towers swing to bear (servo), the wind-up turns them in */ ppR(J.twR, 0, p93Servo(s, 6.3, .28 * aw + .06, 11) + wu * .45 - st * .2, 0); ppR(J.twL, 0, p93Servo(s, 6.3, .28 * aw + .06, 13) - wu * .45 + st * .2, 0);
  /* the chest plates: open for the signature, cracked open as he vents */ const op = Math.max(sig ? Math.max(wu, st) * .9 : 0, vt * .22); ppR(J.cpR, 0, op, 0); ppR(J.cpL, 0, -op, 0);
  /* the arms: pendulums answering the body late, the forearms later still; the fists working */
  for (const [n, sg, ph] of [["R", 1, 0], ["L", -1, 1.9]]) { const lag = .55, lag2 = 1.0;
    const sw = -.12 * (.16 * .52 * Math.cos((s - lag) * .52)) * 6 + .03 * p93S(s - lag, .31, .4 + ph), swF = .5 * sw + .04 * p93S(s - lag2, .52, ph);
    const atk = -wu * .4 + st * (.8 + .12 * Math.sin(clamp(st, 0, 1) * 9) * (1 - st)), atkF = wu * .6 - st * .2;
    ppR(J["au" + n], sg * (.03 * p93S(s - lag, .31, 1.6 + ph) - roll * .8), sg * .02 * p93S(s, .23, ph), sw + atk - pitch * .9);
    ppR(J["af" + n], 0, 0, .06 + swF + atkF + .03 * p93S(s, .8, ph));
    const cl = Math.max(0, Math.sin(s * .37 + ph * 2)) ** 6; ppR(J["fi" + n], .04 * p93S(s, .6, ph) + sg * cl * .06, sg * .03 * p93S(s, .44, ph), .04 * p93S(s - lag2, .52, ph) + cl * .08); } };
PN_ANIM.niv_d = PN_ANIM.niv_a = (J, s, a, k) => { const aw = PN_PUP[k] === "niv_a" ? 1 : .5, { wu, st } = a, [inh] = niv93Br(s);
  /* the weight shifting from leg to leg (11 s), the breath (6.2 s) */ const ws = Math.sin(s * TAU / 11) * (.55 + .45 * aw), wsl = Math.sin((s - .7) * TAU / 11);
  ppP(J.torso, -wu * .1 + st * .22, .05 * inh - .03 * Math.abs(ws) + wu * .1, ws * .1); ppR(J.torso, ws * .035, .04 * aw * p93S(s, .17, .5), -.025 * inh + .01 + wu * .06 - st * .1);
  /* legs: the hips roll, the weighted knee locks, the other bends, feet planted */ const lr = -ws * .035;
  ppR(J.thR, lr, 0, .02 + Math.max(0, -ws) * .05); ppR(J.snR, 0, 0, -Math.max(0, -ws) * .08); ppR(J.thL, lr, 0, .02 + Math.max(0, ws) * .05); ppR(J.snL, 0, 0, -Math.max(0, ws) * .08);
  /* the head: a slow look across the field that settles, lifting with the breath; counter to the body's roll */
  ppR(J.head, -ws * .03 + .02 * p93S(s, .29, 1), p93Look(s, 7.5, .2 * aw + .06, 3), .035 * inh - .02 + wu * .14 - st * .12);
  /* the cloak a beat late */ ppR(J.ck1, wsl * .04 + .015 * p93S(s, .5, 0), 0, -.03 - .03 * p93S(s - .5, .45, 0) - st * .1 + wu * .04); ppR(J.ck2, wsl * .05, 0, -.04 * p93S(s - 1.1, .45, 0) - st * .12);
  /* the raised hand: the orb floating in a slow circle, the fingers moving round it */
  ppR(J.auR, .03 * p93S(s, .33, 0) - ws * .02, .02 * p93S(s, .27, 1), .03 * inh + .04 * p93S(s, .33, 1.6) + wu * .38 - st * .18);
  ppR(J.afR, 0, .03 * p93S(s, .27, 2), .04 * p93S(s, .33, 2.4) + wu * .2 + st * .15); ppR(J.wrR, .06 * p93S(s, .4, 0), .1 * p93S(s, .4, 1.57), .05 * p93S(s, .53, .3) + st * .2);
  for (let j = 0; j < 4; j++) { const f = .07 * Math.sin(s * .8 - j * .55) * (.5 + aw * .5); ppR(J["cR" + j], 0, 0, -.1 - f - st * .25); ppR(J["dR" + j], 0, 0, -.08 - f * .8 - st * .2); }
  /* the fist: tightens and eases, the forearm with it */ const cl = Math.max(0, Math.sin(s * .45)) ** 3;
  ppR(J.auL, .03 * p93S(s - .4, .31, 1) - ws * .03, 0, .03 * inh + .03 * p93S(s - .6, TAU / 11, 0) - wu * .3 + st * .6); ppR(J.afL, 0, cl * .04, .06 + cl * .05 + wu * .25 + st * .35); ppR(J.wrL, cl * .03, 0, .05 * p93S(s, .5, 0) + cl * .06);
  for (let j = 0; j < 4; j++) { ppR(J["cL" + j], 0, 0, -cl * .08); ppR(J["dL" + j], 0, 0, -cl * .06); } };

/* ---- the particle layer: one soft-point cloud for smoke and mist (normal blending), one for light (additive) ---- */
function p93Tex() { if (p93Tex.t) return p93Tex.t; const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.3, "rgba(255,255,255,.6)"); g.addColorStop(.7, "rgba(255,255,255,.12)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return p93Tex.t = new TH.CanvasTexture(c); }
function p93Cloud(n, add) { const geo = new TH.BufferGeometry(), P = new Float32Array(n * 3), C = new Float32Array(n * 4), Z = new Float32Array(n);
  geo.setAttribute("position", new TH.BufferAttribute(P, 3)); geo.setAttribute("aCol", new TH.BufferAttribute(C, 4)); geo.setAttribute("aSize", new TH.BufferAttribute(Z, 1));
  const m = new TH.ShaderMaterial({ uniforms: { uTex: { value: p93Tex() }, uScale: { value: 400 } }, transparent: true, depthWrite: false, blending: add ? TH.AdditiveBlending : TH.NormalBlending,
    vertexShader: "attribute vec4 aCol; attribute float aSize; uniform float uScale; varying vec4 vC; void main(){ vC = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale / max(.1, -mv.z); }",
    fragmentShader: "uniform sampler2D uTex; varying vec4 vC; void main(){ vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < .003) discard; }" });
  const pts = new TH.Points(geo, m); pts.frustumCulled = false; pts.renderOrder = add ? 12 : 11; pts.userData.fx = 1; pts.userData.n = n;
  const L = []; for (let i = 0; i < n; i++) L.push({ t: -1 }); pts.userData.L = L; return pts; }
function p93Glow(col, o) { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: p93Tex(), color: col, transparent: true, opacity: o || .5, blending: TH.AdditiveBlending, depthWrite: false })); sp.userData.fx = 1; sp.renderOrder = 13; return sp; }
const P93V = new TH.Vector3();
/* a point given in the sculpt's own frame, on joint jn, carried by the pose into the puppet root's frame */
function p93At(F, jn, x, y, z, out) { const j = F.J[jn], v = F.V[jn]; if (!j || !v) return out.set(x, y, z); out.set(x - v[0], y - v[1], z - v[2]); j.localToWorld(out); return F.o.worldToLocal(out); }
function p93Spawn(cl, o) { const L = cl.userData.L; for (let i = 0; i < L.length; i++) { const p = L[(cl.userData.k = ((cl.userData.k || 0) + 1) % L.length)]; if (p.t < 0 || p.t > p.life) { Object.assign(p, o); p.t = 0; return; } } }
function p93Step(cl, dt, F) { const L = cl.userData.L, g = cl.geometry, P = g.attributes.position.array, C = g.attributes.aCol.array, Z = g.attributes.aSize.array;
  for (let i = 0; i < L.length; i++) { const p = L[i]; if (p.t < 0 || p.t > p.life) { Z[i] = 0; C[i * 4 + 3] = 0; continue; } p.t += dt; const u = p.t / p.life;
    p.vx *= 1 - (p.dr || 0) * dt; p.vy = p.vy * (1 - (p.dr || 0) * dt) + (p.gy || 0) * dt; p.vz *= 1 - (p.dr || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (p.orb) { p.a0 += p.orb * dt; const r = p.r0 * (p.inw ? 1 - u : 1); p.x = p.cx + Math.cos(p.a0) * r; p.z = p.cz + Math.sin(p.a0) * r; if (p.inw) p.y = p.cy + (p.y0 || 0) * (1 - u); }
    P[i * 3] = p.x; P[i * 3 + 1] = p.y; P[i * 3 + 2] = p.z; const fi = Math.min(1, u / (p.fin || .15)), fo = Math.min(1, (1 - u) / (p.fout || .5)), tw = p.tw ? .55 + .45 * Math.sin(p.t * p.tw + i) : 1;
    C[i * 4] = p.r; C[i * 4 + 1] = p.g; C[i * 4 + 2] = p.b; C[i * 4 + 3] = p.a * Math.min(fi, fo) * tw * F.vis; Z[i] = p.s0 + (p.s1 - p.s0) * u; }
  g.attributes.position.needsUpdate = true; g.attributes.aCol.needsUpdate = true; g.attributes.aSize.needsUpdate = true; }
function pn93Make(o, k) { const D = PN_PUPD[PN_PUP[k]]; if (!D) return null; const V = {}; for (const p of D) V[p.n] = p.v; const lo = (typeof WEAK !== "undefined" && WEAK) || (typeof lowFx === "function" && lowFx());
  const F = { o, k, kind: PN93_K[k], aw: /_a$|niva|vora/.test(PN_PUP[k]) ? 1 : 0, J: pnPupJ(o), V, lo, last: 0, acc: {}, vis: 1, smoke: p93Cloud(lo ? 90 : 220, 0), lite: p93Cloud(lo ? 110 : 280, 1), gl: [] };
  o.add(F.smoke); o.add(F.lite); const g = (c, op, s) => { const sp = p93Glow(c, op); sp.scale.setScalar(s); o.add(sp); F.gl.push(sp); return sp; };
  if (F.kind === "vor") { F.aura = g(0xff8a20, .22, 15); F.react = g(0xffc040, .5, 2.6); F.twr = [g(0xffd040, .35, 2.6), g(0xffd040, .35, 2.6)]; F.cage = [g(0xffc040, .3, 1.6), g(0xffc040, .3, 1.6)]; F.stk = [g(0xff9030, .4, .9), g(0xff9030, .4, .9)]; }
  else { F.aura = g(0x5aa8ff, .22, 15); F.orb = g(0xa8dcff, .8, 2.4); F.orb2 = g(0xffffff, .7, .9); F.core = g(0x7cc8ff, .55, 2.2); F.eye = [g(0xbfe8ff, .6, .45), g(0xbfe8ff, .6, .45)]; }
  for (const sp of F.gl) sp.raycast = () => {}; F.smoke.raycast = F.lite.raycast = () => {}; o.userData.f93 = F; return F; }
function pn93Fx(o, k, s, a) { let F = o.userData.f93; if (F === undefined) F = pn93Make(o, k); if (!F) return; if (!F.hook) { F.hook = 1;
    F.lite.onBeforeRender = (r, sc, cam) => { try { const sz = r.getSize(P93V), sc0 = sz.y * .5 / Math.tan((cam.fov || 30) * Math.PI / 360) * (r.getPixelRatio ? r.getPixelRatio() : 1); F.smoke.material.uniforms.uScale.value = F.lite.material.uniforms.uScale.value = sc0 * F.o.getWorldScale(P93V).x; pn93Tick(F); } catch (e) {} }; }
  F.s = s; F.a = a || { wu: 0, st: 0, sig: 0 }; }
function pn93Tick(F) { const tn = performance.now(), dt = Math.min(.05, F.last ? (tn - F.last) / 1000 : .016); F.last = tn; const s = F.s || tn / 1000, a = F.a, aw = F.aw, q = F.lo ? .45 : 1, V = new TH.Vector3(), R = Math.random;
  const emit = (key, rate, fn) => { F.acc[key] = (F.acc[key] || 0) + rate * q * dt; while (F.acc[key] >= 1) { F.acc[key]--; fn(); } };
  if (F.kind === "vor") { const vt = vor93Vent(s), heat = aw ? 1 : .35, pul = .8 + .2 * Math.sin(s * 2.1) + .08 * Math.sin(s * 7.3);
    p93At(F, "torso", -.6, 1.6, 0, V); F.aura.position.copy(V); F.aura.material.opacity = (.12 + .1 * heat) * pul;
    p93At(F, "rx", 1.5, 1.3, 0, V); F.react.position.copy(V); F.react.material.opacity = (.25 + .35 * heat) * (pul + a.st * .6 + vt * .3); F.react.scale.setScalar(2.2 + .5 * pul + a.st);
    [1, -1].forEach((sg, i) => { const n = sg > 0 ? "R" : "L";
      p93At(F, "tw" + n, .2, 3.75, 2.15 * sg, V); F.twr[i].position.copy(V); F.twr[i].material.opacity = (.12 + .25 * heat) * (.85 + .15 * Math.sin(s * 1.7 + i));
      p93At(F, "torso", .35, .8, 1.75 * sg, V); F.cage[i].position.copy(V); F.cage[i].material.opacity = (.1 + .22 * heat) * pul;
      p93At(F, "torso", -.85, 4.08, .62 * sg, V); F.stk[i].position.copy(V); F.stk[i].material.opacity = (.15 + .3 * heat) * (.7 + .3 * Math.sin(s * 19 + i * 2) * Math.sin(s * 7 + i));
      const sx = V.x, sy = V.y, sz = V.z;   /* the stacks: smoke rising and spreading, embers */
      emit("sm" + i, 7 * (.35 + .65 * heat), () => p93Spawn(F.smoke, { x: sx + (R() - .5) * .15, y: sy, z: sz + (R() - .5) * .15, vx: -.25 + (R() - .5) * .2, vy: .9 + R() * .5, vz: (R() - .5) * .25, dr: .35, gy: .05, life: 3.2 + R() * 1.6, s0: .35, s1: 2.6 + R(), r: .2, g: .19, b: .18, a: .32, fin: .1, fout: .7 }));
      emit("em" + i, 6 * heat, () => p93Spawn(F.lite, { x: sx, y: sy, z: sz, vx: (R() - .5) * .5, vy: 1.4 + R() * 1.4, vz: (R() - .5) * .5, dr: .6, gy: -.2, life: 1.2 + R(), s0: .1, s1: .03, r: 1, g: .55 + R() * .3, b: .12, a: .9, tw: 14, fin: .05, fout: .4 }));
      /* the towers: thin steam wisps off the caps */ p93At(F, "tw" + n, .1, 4.9, 2.15 * sg, V); const tx = V.x, ty = V.y, tz = V.z;
      emit("tw" + i, 2.2, () => p93Spawn(F.smoke, { x: tx + (R() - .5) * .4, y: ty, z: tz + (R() - .5) * .4, vx: (R() - .5) * .15, vy: .5 + R() * .3, vz: (R() - .5) * .15, dr: .4, life: 2.6 + R(), s0: .2, s1: 1.3, r: .82, g: .8, b: .76, a: .16, fin: .2, fout: .6 }));
      /* the vents: steam blasting from the flanks while the plates are open */ if (vt > .05) { p93At(F, "torso", 1.15, 1.05, 1.3 * sg, V); const vx0 = V.x, vy0 = V.y, vz0 = V.z; p93At(F, "torso", 1.15, 1.05, 3.3 * sg, P93V); const dx = P93V.x - vx0, dy = P93V.y - vy0, dz = P93V.z - vz0;
        emit("vt" + i, 40 * vt, () => { const sp = 2.6 + R() * 1.6; p93Spawn(F.smoke, { x: vx0, y: vy0, z: vz0, vx: dx * sp + (R() - .5) * .6, vy: dy * sp + .3 + R() * .5, vz: dz * sp + (R() - .5) * .6, dr: 1.6, gy: .6, life: 1.8 + R() * 1.2, s0: .3, s1: 2.8 + R() * 1.2, r: .9, g: .9, b: .88, a: .34, fin: .04, fout: .7 }); }); }
      /* an elbow lets go a puff now and then */ if (Math.sin(s * .9 + i * 2.6) > .97) { p93At(F, "af" + n, .3, -.25, 3.05 * sg, V); const ex = V.x, ey = V.y, ez = V.z; emit("el" + i, 14, () => p93Spawn(F.smoke, { x: ex, y: ey, z: ez, vx: (R() - .2) * .5, vy: .4 + R() * .4, vz: sg * (.3 + R() * .4), dr: 1, gy: .3, life: 1.6 + R(), s0: .2, s1: 1.4, r: .86, g: .86, b: .84, a: .22, fin: .05, fout: .7 })); } });
    /* the reactor sparks, the keel's falling sparks */ p93At(F, "rx", 1.55, 1.3, 0, V); const rx = V.x, ry = V.y, rz = V.z;
    emit("rs", (1.5 + 10 * a.st + 5 * vt) * heat, () => { const an = R() * TAU; p93Spawn(F.lite, { x: rx, y: ry + Math.sin(an) * .5, z: rz + Math.cos(an) * .5, vx: .8 + R() * 1.4, vy: Math.sin(an) * 1.5, vz: Math.cos(an) * 1.5, dr: .5, gy: -2.5, life: .7 + R() * .6, s0: .09, s1: .02, r: 1, g: .8, b: .35, a: 1, fin: .02, fout: .5 }); });
    p93At(F, "hull", .5, -5.7, 0, V); const kx = V.x, ky = V.y, kz = V.z; emit("ks", 4 * heat, () => p93Spawn(F.lite, { x: kx + (R() - .5) * .2, y: ky, z: kz + (R() - .5) * .2, vx: (R() - .5) * .3, vy: -.3 - R() * .5, vz: (R() - .5) * .3, dr: .2, gy: -1.6, life: 1.3 + R(), s0: .08, s1: .02, r: 1, g: .62, b: .18, a: .9, tw: 10, fin: .05, fout: .5 }));
    emit("kg", 1.2, () => p93Spawn(F.lite, { x: kx, y: ky + .2, z: kz, vx: 0, vy: -.1, vz: 0, life: 1.4, s0: .9, s1: 1.4, r: 1, g: .5, b: .12, a: .18 * (.4 + heat), fin: .3, fout: .6 }));
  } else { const [inh, ex] = niv93Br(s), glow = aw ? 1 : .35, pul = .8 + .2 * inh + .06 * Math.sin(s * 3.1);
    p93At(F, "torso", 0, 1.2, 0, V); F.aura.position.copy(V); F.aura.material.opacity = (.12 + .1 * glow) * pul;
    p93At(F, "torso", 1.2, 1.7, 0, V); F.core.position.copy(V); F.core.material.opacity = (.25 + .4 * glow) * pul + a.st * .4; F.core.scale.setScalar(1.6 + .8 * pul + a.wu);
    p93At(F, "wrR", 1.953, 3.285, 3.068, V); const ox = V.x, oy = V.y, oz = V.z; const ob = (aw ? 1 : .3) * (.85 + .15 * Math.sin(s * 2.3) + .05 * Math.sin(s * 9.1)) + a.wu * .8;
    F.orb.position.copy(V); F.orb.material.opacity = .25 + .55 * ob; F.orb.scale.setScalar((aw ? 2.6 : 1.1) * (.9 + .15 * ob)); F.orb2.position.copy(V); F.orb2.material.opacity = .3 + .5 * ob; F.orb2.scale.setScalar(aw ? 1.0 : .45);
    [1, -1].forEach((sg, i) => { p93At(F, "head", .74, 4.05, .15 * sg, V); F.eye[i].position.copy(V); F.eye[i].material.opacity = (.3 + .5 * glow) * (.8 + .2 * inh); });
    /* the orb: sparkles spiralling in */ emit("ob", (aw ? 16 : 4) * (1 + a.wu * 2), () => p93Spawn(F.lite, { orb: (R() < .5 ? 1 : -1) * (2 + R() * 2), a0: R() * TAU, r0: .6 + R() * .9, cx: ox, cy: oy, cz: oz, y0: (R() - .5) * 1.2, inw: 1, x: ox, y: oy, z: oz, vx: 0, vy: 0, vz: 0, life: 1 + R() * .8, s0: .12, s1: .05, r: .75, g: .92, b: 1, a: 1, tw: 18, fin: .2, fout: .3 }));
    /* the frost breath, on the exhale */ if (ex > .05) { p93At(F, "head", .78, 3.62, 0, V); const mx = V.x, my = V.y, mz = V.z; p93At(F, "head", 2.4, 3.1, 0, P93V); const dx = P93V.x - mx, dy = P93V.y - my, dz = P93V.z - mz;
      emit("br", 22 * ex * (aw ? 1 : .6), () => p93Spawn(F.smoke, { x: mx, y: my, z: mz, vx: dx * (.5 + R() * .3) + (R() - .5) * .25, vy: dy * .4 - .1, vz: dz * (.5 + R() * .3) + (R() - .5) * .25, dr: 1.1, gy: -.15, life: 2 + R(), s0: .15, s1: 1.4 + R() * .6, r: .82, g: .92, b: 1, a: .3, fin: .08, fout: .7 })); }
    /* snow drifting down round him, ice motes turning and glinting */ p93At(F, "torso", 0, 0, 0, V); const cx = V.x, cy = V.y, cz = V.z;
    emit("sn", 14, () => { const an = R() * TAU, r = 1.5 + R() * 5; p93Spawn(F.lite, { x: cx + Math.cos(an) * r, y: cy + 6 + R() * 2, z: cz + Math.sin(an) * r, vx: (R() - .5) * .3, vy: -.5 - R() * .4, vz: (R() - .5) * .3, dr: 0, life: 9 + R() * 4, s0: .07, s1: .07, r: .9, g: .96, b: 1, a: .7, tw: 3, fin: .1, fout: .15 }); });
    emit("mt", 5 * (.5 + glow * .5), () => p93Spawn(F.lite, { orb: (R() < .5 ? 1 : -1) * (.12 + R() * .12), a0: R() * TAU, r0: 3 + R() * 2.5, cx, cy: 0, cz, x: cx, y: cy - 3 + R() * 9, z: cz, vx: 0, vy: .05 + R() * .1, vz: 0, life: 7 + R() * 4, s0: .14, s1: .1, r: .7, g: .88, b: 1, a: .85, tw: 5, fin: .2, fout: .3 }));
    /* cold mist pooled at his feet */ emit("ms", 3, () => { const an = R() * TAU, r = R() * 3; p93Spawn(F.smoke, { x: cx + Math.cos(an) * r, y: cy - 5.3 + R() * .3, z: cz + Math.sin(an) * r, vx: Math.cos(an) * .25, vy: .02, vz: Math.sin(an) * .25, dr: .1, life: 6 + R() * 3, s0: 1.6, s1: 3.6, r: .72, g: .85, b: 1, a: .14, fin: .3, fout: .5 }); }); }
  p93Step(F.smoke, dt, F); p93Step(F.lite, dt, F); }
"""
rep("/* the zones on the map: snow drifting round Nivalor", JS + "\n/* the zones on the map: snow drifting round Nivalor")
open(p, "w", encoding="utf-8").write(s); print("ok v1093")
