"""v1157 THE BASE DRESSES FOR THE HOLIDAYS (owner: "shouldnt the base view be snowing for holiday and be decorated for Christmas,
base view should change slightly for each holiday").
* holBase() picks the season's dress (UTC dates): Frostfall Dec 1 - Jan 6 (snow falling, frost on the ground, strings of red, green, gold
  and blue lights draped from every building's top to its corners, a decorated tree beside the HQ with a gold star); Lunar New Year
  (a week before to two weeks after the new year: red and gold lights, glowing red lanterns on the strings, gold sparks drifting up);
  Spring Mar 20 - Apr 10 (pink and white lights, blossom petals drifting down); Hollow Night Oct 24 - Nov 1 (orange and violet lights,
  glowing gourds at the buildings' feet, violet ground mist, embers rising); the server's anniversary (launch day, from the second year,
  3 days either side: gold and cyan lights, slow fireworks high over the base).
* Everything is in the 3D base scene (one group, rebuilt when the base, its buildings or the holiday change). Motion is slow: lights fade
  in and out over about 8 s, snow and petals fall gently, fireworks open over 3 s and fade; nothing changes size or flashes white.
* Lighter on phones in low graphics (fewer particles). The owner can preview each dress from a button on the base (owner only).
GAME_V 1157."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1157;", s); assert k == 1
JS = r'''
/* ---------- v1157 the base dresses for the holidays ---------- */
const HOLB_LUNAR = [Date.UTC(2027, 1, 6), Date.UTC(2028, 0, 26), Date.UTC(2029, 1, 13), Date.UTC(2030, 1, 3), Date.UTC(2031, 0, 23)];
const HOLB_ORDER = ["", "frost", "lunar", "spring", "hollow", "anniv"];
const HOLB = {
  frost: { n: "Frostfall", lt: [0xff3b3b, 0x3bff6a, 0xffd36a, 0x6ad8ff, 0xfff4e0], pt: "snow", frost: .5, tree: 1 },
  lunar: { n: "Lunar New Year", lt: [0xff2a2a, 0xffc040, 0xff5a2a], pt: "spark", lantern: 1 },
  spring: { n: "Spring", lt: [0xff9ad8, 0xfff4fa, 0x9affc8], pt: "petal" },
  hollow: { n: "Hollow Night", lt: [0xff8a1a, 0xa04bff, 0xffb040], pt: "ember", gourd: 1, mist: 1 },
  anniv: { n: "Anniversary", lt: [0xffd36a, 0x5fe8ff, 0xfff4e0], pt: "confetti", fireworks: 1 }
};
function holBase() { try { if (S && S.holBPrev !== undefined && S.holBPrev !== null && bsOwner()) return S.holBPrev; } catch (e) {}
  const T = now(), d = new Date(T), md = d.getUTCMonth() * 100 + d.getUTCDate() + 100;
  if (md >= 1201 || md <= 106) return "frost";
  for (const L of HOLB_LUNAR) if (T >= L - 7 * 864e5 && T < L + 15 * 864e5) return "lunar";
  if (md >= 320 && md <= 410) return "spring";
  if (md >= 1024 && md <= 1101) return "hollow";
  try { const ls = String((window.UDF_SUPABASE || {}).launch || ""), ly = +ls.slice(0, 4), lm = +ls.slice(5, 7) - 1, ld = +ls.slice(8, 10); if (ly && d.getUTCFullYear() > ly) { const A = Date.UTC(d.getUTCFullYear(), lm, ld); if (T >= A - 3 * 864e5 && T < A + 4 * 864e5) return "anniv"; } } catch (e) {}
  return ""; }
const HBD = { key: "", g: null, t0: 0 };
function holBDot(col) { return texCanvas(64, 64, (x, W, H) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, col); g.addColorStop(.35, col); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); }); }
function holBFree() { if (!HBD.g) return; try { HBD.g.parent && HBD.g.parent.remove(HBD.g); HBD.g.traverse(o => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) { if (m.map && m.map._hb) m.map.dispose(); if (m.alphaMap && m.alphaMap._hb) m.alphaMap.dispose(); m.dispose(); } } }); } catch (e) {} HBD.g = null; }
function holBVis(o, box) { box.makeEmpty(); o.updateMatrixWorld(true); const tb = new TH.Box3(); o.traverseVisible(m => { if (!m.isMesh || !m.geometry || (m.material && m.material.transparent && m.material.opacity < .3)) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); tb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); box.union(tb); }); return box; }
function holBBuild(W, hk) {
  holBFree(); if (!hk) return; const D = HOLB[hk]; if (!D) return;
  const g = new TH.Group(); g.name = "holB"; HBD.g = g; HBD.hk = hk; HBD.t0 = performance.now(); W.scene.add(g);
  const lite = !!(G.lowFx || MOBILE && gfx("shadows") === 0), box = new TH.Box3(), col = new TH.Color();
  /* light strings: from each structure's top down to its four footprint corners, sagging a little between */
  const bt = baseTarget(), objs = Object.entries(W.blds || {}).filter(([k, o]) => o.visible && bt.lv(k) > 0).map(e => e[1]).concat(W.hq ? [W.hq] : []), pts = [], boxes = [];
  for (const o of objs) { try { holBVis(o, box); if (box.isEmpty()) continue; const mn = box.min, mx = box.max, h = mx.y - mn.y; if (h < .3 || mx.x - mn.x > 30) continue; boxes.push(box.clone());
      const top = new TH.Vector3((mn.x + mx.x) / 2, mx.y - h * .04, (mn.z + mx.z) / 2), ins = .08;
      for (const [cx, cz] of [[mn.x + ins, mn.z + ins], [mx.x - ins, mn.z + ins], [mx.x - ins, mx.z - ins], [mn.x + ins, mx.z - ins]]) { const bot = new TH.Vector3(cx, mn.y + Math.min(.35, h * .1), cz), L = top.distanceTo(bot), n = Math.max(6, Math.min(40, Math.round(L / .26)));
        for (let i = 0; i <= n; i++) { const u = i / n, p = top.clone().lerp(bot, u); p.y -= Math.sin(u * Math.PI) * L * .06; pts.push(p); } } } catch (e) {} }
  if (pts.length) { const N = pts.length, M = new TH.InstancedMesh(new TH.SphereGeometry(.085, 8, 6), new TH.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N), m4 = new TH.Matrix4();
    const ph = new Float32Array(N), base = [];
    for (let i = 0; i < N; i++) { m4.makeTranslation(pts[i].x, pts[i].y, pts[i].z); M.setMatrixAt(i, m4); const c = D.lt[i % D.lt.length]; base.push(new TH.Color(c)); M.setColorAt(i, col.set(c)); ph[i] = Math.random() * 6.283; }
    M.frustumCulled = false; M.instanceColor.setUsage(TH.DynamicDrawUsage); g.add(M); HBD.str = { M, ph, base, N };
    const halo = new TH.Points(new TH.BufferGeometry().setFromPoints(pts), new TH.PointsMaterial({ size: 16, sizeAttenuation: false, map: holBDot(hk === "hollow" ? "rgba(255,150,60,.55)" : hk === "lunar" ? "rgba(255,90,60,.5)" : hk === "spring" ? "rgba(255,170,220,.5)" : "rgba(255,230,180,.55)"), transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }));
    halo.material.map._hb = 1; halo.frustumCulled = false; g.add(halo); HBD.halo = halo;
    if (D.lantern) { const lp = pts.filter((_, i) => i % 9 === 4), LM = new TH.InstancedMesh(new TH.SphereGeometry(.16, 10, 8), new TH.MeshStandardMaterial({ color: 0xc0141a, emissive: 0xff2a10, emissiveIntensity: .9, roughness: .6 }), lp.length);
      lp.forEach((p, i) => { m4.compose(new TH.Vector3(p.x, p.y - .2, p.z), new TH.Quaternion(), new TH.Vector3(1, 1.25, 1)); LM.setMatrixAt(i, m4); }); LM.frustumCulled = false; g.add(LM);
      const CM = new TH.InstancedMesh(new TH.CylinderGeometry(.09, .09, .05, 8), new TH.MeshStandardMaterial({ color: 0xd8a640, metalness: .8, roughness: .3, emissive: 0x402800 }), lp.length * 2);
      lp.forEach((p, i) => { m4.makeTranslation(p.x, p.y - .2 + .2, p.z); CM.setMatrixAt(i * 2, m4); m4.makeTranslation(p.x, p.y - .2 - .2, p.z); CM.setMatrixAt(i * 2 + 1, m4); }); CM.frustumCulled = false; g.add(CM); } }
  const camDir = new TH.Vector3(1, 0, 1).normalize();
  const free = (x, z, r) => !boxes.some(b => x > b.min.x - r && x < b.max.x + r && z > b.min.z - r && z < b.max.z + r);
  /* Frostfall: frost on the ground and a tree beside the HQ */
  if (D.frost && W.ground) { const at = texCanvas(256, 256, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); const r = rnd(41); for (let i = 0; i < 900; i++) { const a = .25 + r() * .6; x.fillStyle = `rgba(255,255,255,${a})`; x.beginPath(); x.arc(r() * w, r() * h, 3 + r() * 16, 0, 6.283); x.fill(); } }); at._hb = 1; at.wrapS = at.wrapT = TH.RepeatWrapping; at.repeat.set(10, 10);
    const fm = new TH.Mesh(W.ground.geometry, new TH.MeshStandardMaterial({ color: 0xf4fbff, roughness: .85, transparent: true, opacity: Math.min(.85, D.frost * 1.5), alphaMap: at, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    fm.rotation.copy(W.ground.rotation); fm.position.copy(W.ground.position); fm.position.y += .02; fm.receiveShadow = true; fm.renderOrder = 1; fm.userData.shared = 1; g.add(fm); HBD.frostM = fm; }
  if (D.tree) { const hp = W.hq ? holBVis(W.hq, new TH.Box3()) : null, c = hp ? hp.getCenter(new TH.Vector3()) : new TH.Vector3(), hr = hp ? Math.max(hp.max.x - hp.min.x, hp.max.z - hp.min.z) / 2 : 2; let spot = null;
    for (const rr of [hr + 1.6, hr + 2.6, hr + 3.8, hr + 5]) { for (const da of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.4, -2.4, 3.1]) { const a = Math.atan2(camDir.z, camDir.x) + da, x = c.x + Math.cos(a) * rr, z = c.z + Math.sin(a) * rr; if (free(x, z, 1.1)) { spot = [x, z]; break; } } if (spot) break; }
    if (spot) { const tg = new TH.Group(), y0 = hp ? hp.min.y : 0, green = new TH.MeshStandardMaterial({ color: 0x0a5a24, roughness: .7, emissive: 0x04240e, emissiveIntensity: .6 });
      const trunk = new TH.Mesh(new TH.CylinderGeometry(.16, .2, .55, 8), new TH.MeshStandardMaterial({ color: 0x5a3a22, roughness: .9 })); trunk.position.y = .27; tg.add(trunk);
      [[1.25, 1.5, .5], [1.0, 1.3, 1.3], [.72, 1.1, 2.0], [.42, .9, 2.6]].forEach(([r, h, y]) => { const c2 = new TH.Mesh(new TH.ConeGeometry(r, h, 14), green); c2.position.y = y + h / 2 - .2; c2.castShadow = true; tg.add(c2); });
      const star = new TH.Mesh(new TH.OctahedronGeometry(.22, 0), new TH.MeshBasicMaterial({ color: 0xffd36a, toneMapped: false })); star.position.y = 3.55; tg.add(star); HBD.star = star;
      const bp = [], r2 = rnd(7); for (let i = 0; i < 46; i++) { const y = .45 + r2() * 2.75, rad = (1.3 - (y - .3) * .4) * .92, a = r2() * 6.283; bp.push(new TH.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad)); }
      const BM = new TH.InstancedMesh(new TH.SphereGeometry(.075, 8, 6), new TH.MeshStandardMaterial({ color: 0xffffff, metalness: .6, roughness: .25, emissive: 0x222222 }), bp.length), m4 = new TH.Matrix4(), bc = [0xd81e2a, 0xffd36a, 0x2a7bff, 0xf4f4f4];
      bp.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); BM.setMatrixAt(i, m4); BM.setColorAt(i, col.set(bc[i % bc.length])); }); tg.add(BM);
      const tl = [], r3 = rnd(9); for (let i = 0; i < 70; i++) { const u = i / 70, y = .4 + u * 2.9, rad = (1.32 - (y - .3) * .4) * .98, a = u * 6.283 * 5; tl.push(new TH.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad)); }
      const TL = new TH.InstancedMesh(new TH.SphereGeometry(.045, 6, 4), new TH.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), tl.length); tl.forEach((p, i) => { m4.makeTranslation(p.x, p.y, p.z); TL.setMatrixAt(i, m4); TL.setColorAt(i, col.set(D.lt[i % D.lt.length])); }); tg.add(TL);
      tg.position.set(spot[0], y0, spot[1]); tg.scale.setScalar(1.05); g.add(tg); HBD.tree = { tg, TL, ph: tl.map(() => Math.random() * 6.283), base: tl.map((_, i) => new TH.Color(D.lt[i % D.lt.length])) }; } }
  /* Hollow Night: glowing gourds at the feet of the buildings and a low violet mist */
  if (D.gourd) { const gp = []; for (const b of boxes) { const x = b.max.x + .3, z = b.max.z + .3; if (free(x, z, .15)) gp.push(new TH.Vector3(x, b.min.y + .16, z)); }
    if (gp.length) { const GM = new TH.InstancedMesh(new TH.SphereGeometry(.22, 12, 8), new TH.MeshStandardMaterial({ color: 0xff7a14, emissive: 0xff5a00, emissiveIntensity: .75, roughness: .55 }), gp.length), m4 = new TH.Matrix4();
      gp.forEach((p, i) => { m4.compose(p, new TH.Quaternion(), new TH.Vector3(1, .78, 1)); GM.setMatrixAt(i, m4); }); GM.frustumCulled = false; g.add(GM); } }
  if (D.mist) { const mt = texCanvas(256, 256, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); const r = rnd(13); for (let i = 0; i < 70; i++) { const gx = r() * w, gy = r() * h, rr = 20 + r() * 50, gr = x.createRadialGradient(gx, gy, 0, gx, gy, rr); gr.addColorStop(0, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); } }); mt._hb = 1; mt.wrapS = mt.wrapT = TH.RepeatWrapping; mt.repeat.set(3, 3);
    const mm = new TH.Mesh(new TH.PlaneGeometry(90, 90), new TH.MeshBasicMaterial({ color: 0x8a4bff, transparent: true, opacity: .22, alphaMap: mt, depthWrite: false, toneMapped: false })); mm.rotation.x = -Math.PI / 2; mm.position.y = .45; mm.renderOrder = 2; g.add(mm); HBD.mist = mm; }
  /* falling or rising particles round the camera's target */
  const P = { snow: [lite ? 380 : 900, "rgba(240,250,255,1)", 7, -.55], petal: [lite ? 160 : 380, "rgba(255,170,215,1)", 8, -.32], spark: [lite ? 120 : 260, "rgba(255,200,90,1)", 5, .28], ember: [lite ? 120 : 260, "rgba(255,140,50,1)", 5, .32], confetti: [lite ? 120 : 240, "rgba(255,220,120,1)", 6, -.3] }[D.pt];
  if (P) { const n = P[0], pos = new Float32Array(n * 3), sp = new Float32Array(n), r = rnd(23); for (let i = 0; i < n; i++) { pos[i * 3] = (r() - .5) * 44; pos[i * 3 + 1] = r() * 18; pos[i * 3 + 2] = (r() - .5) * 44; sp[i] = .6 + r() * .8; }
    const pg = new TH.BufferGeometry(); pg.setAttribute("position", new TH.BufferAttribute(pos, 3)); const tex = holBDot(P[1]); tex._hb = 1;
    const pm = new TH.PointsMaterial({ size: P[2], sizeAttenuation: false, map: tex, transparent: true, opacity: D.pt === "snow" ? .85 : .8, depthWrite: false, toneMapped: false, blending: D.pt === "snow" || D.pt === "petal" ? TH.NormalBlending : TH.AdditiveBlending });
    if (D.pt === "confetti") { const cl = new Float32Array(n * 3), cs = [[1, .83, .42], [.37, .91, 1], [1, .5, .7], [.6, 1, .6]]; for (let i = 0; i < n; i++) { const c = cs[i % 4]; cl.set(c, i * 3); } pg.setAttribute("color", new TH.BufferAttribute(cl, 3)); pm.vertexColors = true; pm.map = holBDot("rgba(255,255,255,1)"); pm.map._hb = 1; }
    const pts2 = new TH.Points(pg, pm); pts2.frustumCulled = false; g.add(pts2); HBD.pt = { pts2, pos, sp, n, v: P[3], kind: D.pt }; }
  else HBD.pt = null;
  /* the anniversary: slow fireworks high over the base */
  HBD.fw = []; if (D.fireworks) { for (let k = 0; k < (lite ? 2 : 3); k++) { const n = 240, pg = new TH.BufferGeometry(), pos = new Float32Array(n * 3), dir = new Float32Array(n * 3), r = rnd(50 + k);
      for (let i = 0; i < n; i++) { const a = r() * 6.283, b = Math.acos(2 * r() - 1); dir[i * 3] = Math.sin(b) * Math.cos(a); dir[i * 3 + 1] = Math.cos(b); dir[i * 3 + 2] = Math.sin(b) * Math.sin(a); }
      pg.setAttribute("position", new TH.BufferAttribute(pos, 3)); const tex = holBDot(["rgba(255,215,110,1)", "rgba(110,230,255,1)", "rgba(255,150,200,1)"][k % 3]); tex._hb = 1;
      const pm = new TH.PointsMaterial({ size: 10, sizeAttenuation: false, map: tex, transparent: true, opacity: 0, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }); const pp = new TH.Points(pg, pm); pp.frustumCulled = false; g.add(pp); HBD.fw.push({ pp, pos, dir, n, ph: k * 1.7, c: new TH.Vector3() }); } }
  for (const o of g.children) o.traverse(q => { if (q.isMesh) q.castShadow = q.castShadow && !!(HBD.tree && q.parent === HBD.tree.tg); });
}
function holBTick(t) {
  const W = C3; if (!W || !W.scene || view !== "base") return; const hk = holBase(), bt = baseTarget(), nb = Object.keys(W.blds || {}).map(k => bt.lv(k) + (W.blds[k].visible ? "v" : "")).join(","), key = hk + "|" + W.cur + "|" + nb + "|" + W.fac + "|" + (G.lowFx ? 1 : 0);
  if (key !== HBD.key) { HBD.key = key; clearTimeout(HBD.rt); HBD.rt = setTimeout(() => { try { if (C3 === W) holBBuild(W, hk); } catch (e) { console.error(e); } }, HBD.g ? 600 : 50); }
  if (!HBD.g || HBD.g.parent !== W.scene) return; const T = performance.now(), s = (T - HBD.t0) / 1000, dt = Math.min(.1, (T - (HBD.lt || T)) / 1000); HBD.lt = T;
  const tw = (st) => { if (!st) return; const { M, ph, base, N } = st, c = new TH.Color(); for (let i = 0; i < N; i++) { const k = .45 + .55 * (.5 + .5 * Math.sin(s * .78 + ph[i])); M.setColorAt(i, c.copy(base[i]).multiplyScalar(k)); } M.instanceColor.needsUpdate = true; };
  if (HBD.str && ((HBD.fc = (HBD.fc || 0) + 1) % 2 === 0)) tw(HBD.str);
  if (HBD.tree && HBD.fc % 2 === 0) tw({ M: HBD.tree.TL, ph: HBD.tree.ph, base: HBD.tree.base, N: HBD.tree.ph.length });
  if (HBD.star) HBD.star.rotation.y = s * .25;
  if (HBD.mist) { const m = HBD.mist.material.alphaMap; m.offset.x = s * .004; m.offset.y = s * .0025; }
  const P = HBD.pt; if (P) { const ox = W.v.tx, oz = W.v.tz; P.pts2.position.set(ox, 0, oz);
    for (let i = 0; i < P.n; i++) { const j = i * 3; let y = P.pos[j + 1] + P.v * P.sp[i] * dt * 2.2; if (y < 0) y += 18; if (y > 18) y -= 18; P.pos[j + 1] = y;
      const sw = P.kind === "petal" ? .5 : P.kind === "snow" ? .22 : .12; P.pos[j] += Math.sin(s * .5 + i) * sw * dt; P.pos[j + 2] += Math.cos(s * .43 + i * .7) * sw * dt; }
    P.pts2.geometry.attributes.position.needsUpdate = true; }
  for (const f of HBD.fw) { const cyc = 6.5, q = (s + f.ph * 2.1) / cyc, ci = Math.floor(q), u = q - ci; if (ci !== f.ci) { f.ci = ci; f.c.set(W.v.tx + (Math.random() - .5) * 14, 7 + Math.random() * 4, W.v.tz + (Math.random() - .5) * 14); }
    const k = Math.min(1, u / .45), R = 4.2 * (1 - Math.pow(1 - k, 3)), drop = u * u * 2.2; for (let i = 0; i < f.n; i++) { const j = i * 3; f.pos[j] = f.c.x + f.dir[j] * R; f.pos[j + 1] = f.c.y + f.dir[j + 1] * R - drop; f.pos[j + 2] = f.c.z + f.dir[j + 2] * R; }
    f.pp.geometry.attributes.position.needsUpdate = true; f.pp.material.opacity = u < .05 ? u / .05 * .75 : Math.max(0, .75 * (1 - (u - .05) / .6)); }
}
{ const o = drawColony; drawColony = function (t) { const r = o.apply(this, arguments); try { holBTick(t); } catch (e) {} return r; }; }
setTimeout(() => Object.assign(ACT, { holBCycle: () => { if (!bsOwner()) return; const cur = holBase(), i = HOLB_ORDER.indexOf(cur); S.holBPrev = HOLB_ORDER[(i + 1) % HOLB_ORDER.length]; toast("Base dress: " + ((HOLB[S.holBPrev] || {}).n || "none"), "info"); render(); },
  holBAuto: () => { S.holBPrev = null; toast("Base dress follows the calendar.", "info"); render(); } }), 150);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
# owner-only preview button on the base, beside the ticker
rep('''    <div class="ticker" aria-live="polite">${last.map(''', '''    ${bsOwner() ? `<div class="holbbar"><button class="btn ghost" data-act="holBCycle">🎄 ${esc((HOLB[holBase()] || {}).n || "No dress")} ▸</button>${S.holBPrev != null ? `<button class="btn ghost" data-act="holBAuto">Calendar</button>` : ""}</div>` : ""}<div class="ticker" aria-live="polite">${last.map(''')
s = s.replace("</style>", ".holbbar{position:absolute;left:8px;bottom:64px;z-index:6;display:flex;gap:6px;pointer-events:auto}.holbbar .btn{padding:4px 10px;font-size:12px;background:rgba(6,10,18,.72)}</style>", 1)
open(p, "w", encoding="utf-8").write(s)
print("p1157 ok")
