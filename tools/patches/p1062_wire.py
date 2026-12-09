"""v1062: the Cube Destroyer at the battle, remastered (owner: "Build all" — its own look, an arrival, a real firing sequence,
tied to what you sent, a hero shot).
* Its own look: the full Cube Destroyer model (the dark battle sphere with red seams, window lights, the trench and the recessed
  dish), not a fleet hull tinted in your fleet's colour. It turns very slowly about its dish axis, the dish always on the target.
* An arrival: it warps in far behind its fleet under a soft red flare (no white-out) and glides into place over five seconds.
* A real firing sequence: the dish's rings and core light up over 2.4 s while red light gathers into it, then the beam fires from
  the dish itself, with a deep rising charge hum and a heavy impact (only while you are watching that battle).
* Tied to what you sent: 1-4 Cube Destroyers show one ship, 5-19 show two, 20 or more show three, firing in turn, with a
  "CUBE DESTROYER ×N" tag. Against a world boss each beam shows the hull it took: the hull the battle took off the boss
  (the report's sections) times the Cube Destroyers' share of the fleet's firepower, split over their beams.
* A hero shot: once per battle the camera turns slowly to look along the main Cube Destroyer as it charges and fires, then goes
  back to the fight. A "Destroyer" button next to Chase / Side / Orbit follows it for the whole battle.
* GAME_V 1062."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1062;", s); assert k == 1

rep("""if (esc0(c) && !o.cdk) { o.cdk = 1; o.cd = []; for (const sd of ["a", "d"]) { const n = clashShips(c[sd]); if (n && n.worldbreaker > 0) try { o.cd.push(cdBuild(W, c, sd)); } catch (er) {} } }""",
    """if (esc0(c) && !o.cdk && (() => { try { return !!fleetKit(W, "terran"); } catch (er) { return false; } })()) { o.cdk = 1; o.cd = []; for (const sd of ["a", "d"]) { const n = clashShips(c[sd]); if (n && n.worldbreaker > 0) for (let j = 0; j < cdCount(n.worldbreaker); j++) try { const D = cdBuild(W, c, sd, j, n.worldbreaker, e); if (D) o.cd.push(D); } catch (er) {} } if (o.cd.length && G3 && G3.cam.cineBattle === c) try { cineBar(); } catch (er) {} }""")
rep("""if (o.cd) for (const D of o.cd) { W.scene.remove(D.g); disposeFleet(D.g); W.scene.remove(D.fx); D.fx.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); } o.cd = null;""",
    """if (o.cd) for (const D of o.cd) try { cdFree(W, D); } catch (er) {} o.cd = null;""")

# the camera: the hero shot and the Destroyer view
rep("""    // v96: a filmed fleet working a field""", """    if (c) { const g2 = cdCamGoal(cam, c); if (g2) goal = Object.assign({}, goal || {}, g2); } else cam.cdWant = null; /* v1062 */
    // v96: a filmed fleet working a field""")
rep("""function cineAngle(m, yaw, c) { const back = Math.atan2(-Math.cos(yaw), -Math.sin(yaw));""",
    """function cineAngle(m, yaw, c) { if (c && c.cdWant && c.cineBattle && m !== "free") return c.cdWant; /* v1062 */ const back = Math.atan2(-Math.cos(yaw), -Math.sin(yaw));""")
rep("""CINE_M.map(([k, l]) => `<button class="${k === m ? "on" : ""}" data-act="cineMode" data-m="${k}">${l}</button>`).join("")""",
    """CINE_M.map(([k, l]) => `<button class="${k === m ? "on" : ""}" data-act="cineMode" data-m="${k}">${l}</button>`).join("")}${cdHas() ? `<button class="${m === "cd" ? "on" : ""}" data-act="cineMode" data-m="cd">Destroyer</button>` : \"\"""")

i = s.index("/* ---------- v1061 the Cube Destroyer at the battle ---------- */"); j = s.index("function drawClashes(W, t, T) {")
JS = r"""/* ---------- v1061, v1062 the Cube Destroyer at the battle ---------- */
const cdOut = n => { if (!n || !(n.worldbreaker > 0)) return n; const o = Object.assign({}, n); delete o.worldbreaker; return Object.keys(o).length ? o : null; };
const esc0 = c => c.loc !== NEXUS;
const CD_FIRE0 = 5600, CD_GAP = 7000, CD_CYC = 3700, CD_ARR = 5000, CD_R0 = 1.35;
const cdCount = n => n >= 20 ? 3 : n >= 5 ? 2 : 1;
function cdShare(n) { let a = 0, t = 0; for (const k in n || {}) { const v = (+n[k] || 0) * ((SH[k] || {}).atk || 0); t += v; if (k === "worldbreaker") a += v; } return t > 0 ? a / t : 0; }
function cdHullPct(c) { try { const r = c.rep && (S.reports || []).find(x => x.id === c.rep), sg = r && r.wbSeg; if (sg && sg.length >= 2) return Math.max(0, (sg[0] - sg[1]) / WB_SEG * 100); } catch (e) {} return null; }
const cdHas = () => { try { const c = G3 && G3.cam.cineBattle; return !!(c && c.o && c.o.cd && c.o.cd.length); } catch (e) { return false; } };
function cdTxt(text, w, h, px, col) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d"); const tx = new TH.CanvasTexture(cv); tx.encoding = TH.sRGBEncoding;
  const draw = t => { x.clearRect(0, 0, w, h); x.font = `700 ${px}px system-ui, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.shadowColor = "rgba(255,40,20,.9)"; x.shadowBlur = px * .45; x.fillStyle = col; x.fillText(t, w / 2, h / 2); x.shadowBlur = 0; x.fillText(t, w / 2, h / 2); tx.needsUpdate = true; };
  draw(text); const sp = new TH.Sprite(new TH.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, opacity: 0 })); sp.renderOrder = 20; sp.frustumCulled = false; sp.userData.draw = draw; sp.userData.ar = w / h; return sp; }
function cdBuild(W, c, sd, j, nWb, e) { const K = fleetKit(W, "terran"); if (!K) return null;
  const ship = buildShip("worldbreaker", K.mats), drop = []; ship.traverse(o => { if (o.userData && o.userData.fx === 2) drop.push(o); }); for (const o of drop) if (o.parent) o.parent.remove(o);
  const rings = [], disc = [], cores = []; ship.traverse(o => { if (!o.isMesh || !o.material || Array.isArray(o.material)) return; const m = o.material;
    if (m.isMeshBasicMaterial && m.color && m.color.getHex() === 0xe0140a) { if (!rings.includes(m)) rings.push(m); } else if (m.isMeshBasicMaterial && m.map && o.geometry && o.geometry.type === "CircleGeometry") disc.push(m); else if (m.isMeshBasicMaterial && m.color && m.color.getHex() === 0xfff0e8) cores.push(o); });
  const n = new TH.Vector3(.84, -.1, .54).normalize().applyQuaternion(ship.quaternion), inner = new TH.Group(), spin = new TH.Group(), g = new TH.Group(); inner.add(ship); inner.quaternion.setFromUnitVectors(n, new TH.Vector3(0, 0, 1)); spin.add(inner); g.add(spin);
  const R0 = CD_R0 * (ship.scale.x || 1); g.visible = false; W.scene.add(g); const fx = new TH.Group(); W.scene.add(fx);
  const mat = (hex) => new TH.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false, side: TH.DoubleSide });
  const beam = new TH.Mesh(new TH.CylinderGeometry(.5, .5, 1, 16, 1, true), mat(0xff2412)), core = new TH.Mesh(new TH.CylinderGeometry(.5, .5, 1, 10, 1, true), mat(0xfff0e0));
  const tx = W.glow.cdq || (W.glow.cdq = glowTex("255,60,40", 1)), spr = () => new TH.Sprite(W.additive(tx, 0xffffff, 0)), charge = spr(), hit = spr(), flare = spr(), parts = [];
  for (let i = 0; i < 18; i++) { const sp = spr(); const a = i * 2.39996, z = .25 + .75 * ((i * .618) % 1); sp.userData.d = new TH.Vector3(Math.cos(a) * Math.sqrt(1 - z * z), Math.sin(a) * Math.sqrt(1 - z * z), z); parts.push(sp); }
  for (const m of [beam, core, charge, hit, flare, ...parts]) { m.frustumCulled = false; m.renderOrder = 16; fx.add(m); }
  const lab = j === 0 ? cdTxt(`CUBE DESTROYER ×${fmt(nWb)}`, 1024, 128, 64, "#ffd9d2") : null, dmg = j === 0 ? cdTxt("", 512, 128, 72, "#ffffff") : null; if (lab) fx.add(lab); if (dmg) fx.add(dmg);
  const rc = rings.map(m => m.color.clone()), dc = disc.map(m => m.color.clone());
  return { sd, j, nWb, g, spin, ship, fx, beam, core, charge, hit, flare, parts, lab, dmg, rings, rc, disc, dc, cores, R0, e0: e, keep: new Set(Object.values(K.mats)), dead: 0, ci: -1, P: new TH.Vector3(), T: new TH.Vector3(), N: new TH.Vector3(), X: new TH.Vector3(), V: new TH.Vector3() }; }
function cdFree(W, D) { W.scene.remove(D.g); W.scene.remove(D.fx); D.g.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m && !Array.isArray(m) && !D.keep.has(m)) m.dispose(); });
  D.fx.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map && o.userData.draw) o.material.map.dispose(); o.material.dispose(); } }); }
function cdWatched(c) { return !!(G3 && G3.cam.cine && G3.cam.cineBattle === c); }
function cdSnd(kind) { try { if (!SFX.ok()) return; const C = AU.ctx, t = C.currentTime;
  if (kind === "charge") { const o = C.createOscillator(), f = C.createBiquadFilter(), g = C.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(40, t); o.frequency.exponentialRampToValueAtTime(92, t + 2.4); f.type = "lowpass"; f.frequency.setValueAtTime(140, t); f.frequency.exponentialRampToValueAtTime(1300, t + 2.4);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + 2.25); g.gain.exponentialRampToValueAtTime(.0001, t + 2.6); o.connect(f); f.connect(g); g.connect(AU.sfx); o.start(t); o.stop(t + 2.7);
    const o2 = C.createOscillator(), g2 = C.createGain(); o2.type = "sine"; o2.frequency.setValueAtTime(110, t); o2.frequency.exponentialRampToValueAtTime(420, t + 2.4); g2.gain.setValueAtTime(.0001, t); g2.gain.exponentialRampToValueAtTime(.05, t + 2.3); g2.gain.exponentialRampToValueAtTime(.0001, t + 2.55); o2.connect(g2); g2.connect(AU.sfx); o2.start(t); o2.stop(t + 2.6); }
  else { try { SFX.boom(true); } catch (e) {} const o = C.createOscillator(), g = C.createGain(); o.type = "sine"; o.frequency.setValueAtTime(62, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.3); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.4, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + 1.4); o.connect(g); g.connect(AU.sfx); o.start(t); o.stop(t + 1.5); } } catch (e) {} }
function cdTick(W, c, o, q, e, k, tn, pxS, t) { if (!_bA) { _bA = new TH.Vector3(); _bB = new TH.Vector3(); _bD = new TH.Vector3(); _bY = new TH.Vector3(0, 1, 0); } const BM = o.boss ? bossM(c.loc) : null, up = _bY, watch = cdWatched(c), end86 = .86 * c.dur;
  /* the hull each beam takes: the battle's hull damage times their share of the fleet's firepower, over their beams */
  if (c.cdPer === undefined) { c.cdPer = null; const hp = BM && c.you === "a" ? cdHullPct(c) : null; if (hp != null) { let B = 0; for (const D of o.cd) if (D.sd === "a") for (let i = 0; ; i++) { if (D.e0 + CD_FIRE0 + D.j * 2300 + i * CD_GAP + CD_CYC >= end86) break; B++; } if (B) c.cdPer = hp * cdShare(c.a) / B; } }
  for (const D of o.cd) { const own = D.sd === "a" ? o.ga : o.gd, foe = D.sd === "a" ? o.gd : o.ga, f = D.sd === "a" ? (c.fa != null ? c.fa : 1) : (c.fd != null ? c.fd : 1);
    if (BM) BM.grp.getWorldPosition(D.T); else if (o.bx && o.bx.g) D.T.copy(foe.position).lerp(_bA.set(q.x, q.y, q.z), D.sd === "a" ? .7 : 0); else D.T.copy(foe.position);
    const tgtR = BM ? bossR(c.loc) : Math.max(2, own.position.distanceTo(foe.position)), size0 = BM ? tgtR * .5 : Math.max(3, tgtR * .45), size = D.j ? size0 * .7 : size0;
    D.N.subVectors(own.position, D.T); D.N.multiplyScalar(1 / (D.N.length() || 1)); const side = D.X.crossVectors(D.N, up).normalize(), drift = Math.sin(e * .00035 + D.j) * size * .04;
    D.P.copy(own.position).lerp(D.T, .18).addScaledVector(D.N, size0 * .15); D.P.y += size0 * (BM ? .8 : .6) + drift;
    if (D.j) { D.P.addScaledVector(side, size0 * 1.25 * (D.j === 1 ? 1 : -1)).addScaledVector(D.N, size0 * .35); D.P.y -= size0 * .2; }
    /* the arrival: a soft red flare far behind the fleet, then a slow glide into place */
    const le = e - D.e0, aK = reduced ? 1 : clamp((le - D.j * 700) / CD_ARR, 0, 1), ease = 1 - Math.pow(1 - aK, 3), from = D.V.copy(D.P).addScaledVector(D.N, size0 * 6); from.y += size0 * .5;
    const pos = from.lerp(D.P, ease); if (aK > 0 && aK < .3 && !reduced) { D.flare.position.copy(D.P).addScaledVector(D.N, size0 * 6); D.flare.position.y += size0 * .5; D.flare.scale.setScalar(size * (1.4 + aK * 6)); D.flare.material.opacity = .5 * Math.sin(aK / .3 * Math.PI); } else D.flare.material.opacity = 0;
    if (f <= 0 && !D.dead) { D.dead = tn; for (let i = 0; i < 7; i++) setTimeout(() => { try { if (o.boom) o.boom(D.P.clone().add(new TH.Vector3((Math.random() - .5) * size * .7, (Math.random() - .5) * size * .4, (Math.random() - .5) * size * .7)), 1, size * .35); } catch (er) {} }, i * 280); }
    const endK = k > .9 ? Math.max(0, 1 - (k - .9) / .1) : 1, gone = D.dead && tn - D.dead > 1900; D.g.visible = aK > 0 && !gone && endK > 0;
    D.g.position.copy(pos); D.g.lookAt(D.T); D.spin.rotation.z = (reduced ? 0 : t * .00003) + D.j * 2; const sc = size / (2 * D.R0); D.g.scale.setScalar(sc); D.g.updateMatrixWorld();
    const dish = D.g.localToWorld(_bA.set(0, 0, D.R0 * .98)).clone();
    /* the firing cycles, on a fixed clock so the hull it takes adds up: charge 2.4 s, beam 1.3 s, every 7 s */
    const ci = Math.floor((le - CD_FIRE0 - D.j * 2300) / CD_GAP), f0 = D.e0 + CD_FIRE0 + D.j * 2300 + ci * CD_GAP, live = ci >= 0 && aK >= 1 && !D.dead && !reduced && f0 + CD_CYC < end86, u = live ? (e - f0) / CD_CYC : 2;
    if (live && ci !== D.ci) { D.ci = ci; D.hitDone = 0; if (watch) cdSnd("charge"); if (watch && D.j === 0 && D.sd === (c.you || "a") && !c.cdHero) c.cdHero = performance.now() + 7200; }
    const ch = u < .65 ? u / .65 : u < 1 ? 1 - (u - .65) / .35 : 0;
    D.rings.forEach((m, i) => m.color.copy(D.rc[i]).multiplyScalar(1 + ch * 3)); D.disc.forEach((m, i) => m.color.copy(D.dc[i]).multiplyScalar(1 + ch * 1.6)); D.cores.forEach(x => x.scale.setScalar(1 + ch * 1.8));
    if (u < .65) { const a = u / .65; D.charge.position.copy(dish); D.charge.scale.setScalar(size * (.12 + a * .5)); D.charge.material.opacity = .2 + a * .7;
      const qn = D.g.getWorldQuaternion(new TH.Quaternion()); D.parts.forEach((sp, i) => { const w = (a * 1.7 + i / D.parts.length) % 1; sp.position.copy(sp.userData.d).applyQuaternion(qn).multiplyScalar(size * (1.15 * (1 - w) + .05)).add(dish); sp.scale.setScalar(size * .06 * (.6 + w)); sp.material.opacity = a * .85 * Math.sin(w * Math.PI); });
      D.beam.material.opacity = 0; D.core.material.opacity = 0; D.hit.material.opacity = 0; }
    else { D.parts.forEach(sp => { sp.material.opacity = 0; }); }
    if (u >= .65 && u < 1) { const a = (u - .65) / .35, w = size * .12 * (1 - a * .45), endP = BM ? D.T.clone().addScaledVector(D.N, tgtR * .3) : D.T.clone();
      beamSet(D.beam, dish, endP, w); beamSet(D.core, dish, endP, w * .35); D.beam.material.opacity = .85 * (1 - a * .6); D.core.material.opacity = 1 - a * .5; D.charge.position.copy(dish); D.charge.material.opacity = .65 * (1 - a); D.charge.scale.setScalar(size * .55);
      D.hit.position.copy(endP); D.hit.scale.setScalar(size * (.5 + a * .9)); D.hit.material.opacity = .9 * (1 - a);
      if (!D.hitDone) { D.hitDone = 1; try { if (o.boom) o.boom(endP.clone(), 1, BM ? tgtR * .4 : size * .5); if (BM && BM.b && BM.b.moves && BM.b.moves.includes("hit")) BM.b.act("hit"); } catch (er) {} if (watch) cdSnd("beam");
        if (D.dmg && c.cdPer != null && D.sd === "a") { const v = c.cdPer; D.dmg.userData.draw(`−${v >= 10 ? Math.round(v) : v.toFixed(1)}% hull`); D.dmgAt = tn; D.dmgP = endP.clone(); } } }
    else if (u >= 1 || u < 0) { D.charge.material.opacity = 0; D.beam.material.opacity = 0; D.core.material.opacity = 0; D.hit.material.opacity = 0; }
    /* the tag over the main ship, and the hull a beam took, rising off the impact */
    if (D.lab) { D.lab.position.copy(pos); D.lab.position.y += size * .78; const h = size * .17; D.lab.scale.set(h * D.lab.userData.ar, h, 1); D.lab.material.opacity = D.g.visible ? .92 * Math.min(1, aK * 2) * endK : 0; }
    if (D.dmg) { const a = D.dmgAt ? (tn - D.dmgAt) / 2600 : 2; if (a < 1 && D.dmgP) { D.dmg.position.copy(D.dmgP); D.dmg.position.y += (BM ? tgtR * .35 : size * .3) + a * size * .35; const h = (BM ? tgtR : size) * .16; D.dmg.scale.set(h * D.dmg.userData.ar, h, 1); D.dmg.material.opacity = a < .15 ? a / .15 : 1 - (a - .15) / .85; } else D.dmg.material.opacity = 0; }
    D.fx.visible = D.g.visible || D.flare.material.opacity > 0; } }
/* the camera: once per battle it turns slowly to look along the main Cube Destroyer as it fires; "Destroyer" follows it all battle */
function cdCamGoal(cam, c) { const L = c.o && c.o.cd; const D = L && (L.find(x => x.j === 0 && x.sd === (c.you || "a") && !x.dead) || L.find(x => x.j === 0 && !x.dead));
  const on = !!(D && D.g.visible && cam.cine && cam.cine.m !== "free" && (cam.cine.m === "cd" || (c.cdHero && performance.now() < c.cdHero)));
  if (!on) { if (cam.cdOn) { cam.cdOn = 0; cam.goal = Object.assign({}, cam.goal || {}, { dist: cam.cdD0 || cam.dist }); } cam.cdWant = null; return null; }
  if (!cam.cdOn) { cam.cdOn = 1; cam.cdD0 = cam.dist; }
  const ctr = D.P.clone().lerp(D.T, .42), dir = D.N.clone().multiplyScalar(.55).add(new TH.Vector3(0, .42, 0)).addScaledVector(D.X, .72).normalize(); /* over its shoulder, the boss in view beside it */
  cam.cdWant = { th: Math.atan2(dir.z, dir.x), ph: Math.acos(clamp(dir.y, -1, 1)) }; return { tx: ctr.x, ty: ctr.y, tz: ctr.z, dist: D.P.distanceTo(D.T) * 1.45 + D.R0 * 2 * D.g.scale.x }; }
"""
s = s[:i] + JS + s[j:]
open(p, "w", encoding="utf-8").write(s)
print("ok")
