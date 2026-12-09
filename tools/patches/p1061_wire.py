"""v1061: the Cube Destroyer at the battle, not beside the flagship (owner: "I'd rather the cube destroyer show up here than flying
with the flag ship but obviously only for players who send them. It looks way to small and insignificant").
* On the map a fleet is its flagship again (or its lead hull); the Cube Destroyer no longer flies beside it. A fleet of nothing but
  Cube Destroyers still shows one.
* In a map battle (the live battle you can watch), a side that brought Cube Destroyers gets one at full scale: it holds above its
  own line, nearly the size of a world boss (or the size of the planet's battle line), charges its dish slowly and
  fires a heavy red beam into the target every few seconds. It goes down in a chain of blasts if its side is wiped out.
  Sides without Cube Destroyers are unchanged, and it is taken out of the small escort so it isn't drawn twice.
* GAME_V 1061."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1061;", s); assert k == 1

# the map: the flagship alone (the Cube Destroyer shows at the battle instead)
rep("""if (lead) o[lead] = 1; }
  return o; }""", """if (lead) o[lead] = 1; }
  if (o.worldbreaker && (flag || Object.keys(o).length > 1)) delete o.worldbreaker; /* v1061 it shows at the battle, not beside the flagship */
  return o; }""")

# the battle: no Cube Destroyer in the small escort; one at full scale of its own
rep("""const esc = c.loc !== NEXUS, mk = (n, col, hostile, fg, sd) => { const ff0 = FLEET_FIN, sn0 = clashShips(n), sn = esc ? clashEscort(sn0 || genComp(clashCnt(n))) : sn0;""",
    """const esc = c.loc !== NEXUS, mk = (n, col, hostile, fg, sd) => { const ff0 = FLEET_FIN, sn0 = clashShips(n), sn = esc ? clashEscort(cdOut(sn0) || genComp(clashCnt(n))) : sn0;""")
rep("""for (const [g, sz] of [[o.ga, o.ga.userData.size], [o.gd, o.gd.userData.size]]) {""",
    """if (esc0(c) && !o.cdk) { o.cdk = 1; o.cd = []; for (const sd of ["a", "d"]) { const n = clashShips(c[sd]); if (n && n.worldbreaker > 0) try { o.cd.push(cdBuild(W, c, sd)); } catch (er) {} } }
    if (o.cd && o.cd.length) try { cdTick(W, c, o, q, e, k, tn, pxS, t); } catch (er) {}
    for (const [g, sz] of [[o.ga, o.ga.userData.size], [o.gd, o.gd.userData.size]]) {""")
rep("""function clashDispose(W, c) { const o = c.o; if (!o) return; fx590Free(W, o);""",
    """function clashDispose(W, c) { const o = c.o; if (!o) return; fx590Free(W, o); if (o.cd) for (const D of o.cd) { W.scene.remove(D.g); disposeFleet(D.g); W.scene.remove(D.fx); D.fx.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); } o.cd = null;""")

JS = r"""/* ---------- v1061 the Cube Destroyer at the battle ---------- */
const cdOut = n => { if (!n || !(n.worldbreaker > 0)) return n; const o = Object.assign({}, n); delete o.worldbreaker; return Object.keys(o).length ? o : null; };
const esc0 = c => c.loc !== NEXUS;
function cdBuild(W, c, sd) { const you = c.you === sd, col = sd === "a" ? c.aCol : c.dCol, ff0 = FLEET_FIN, so0 = FLEET_SOLO; let g;
  try { FLEET_SOLO = true; FLEET_FIN = you && !c.demo ? (() => { try { return hullFleet(G.me, { worldbreaker: 1 }); } catch (e) { return null; } })() : null; g = fleet3D(W, { worldbreaker: 1 }, col, !you, false, false, null); } finally { FLEET_FIN = ff0; FLEET_SOLO = so0; }
  W.scene.add(g); const fx = new TH.Group(); W.scene.add(fx); fx.renderOrder = 15;
  const mat = (hex, op) => new TH.MeshBasicMaterial({ color: hex, transparent: true, opacity: op || 0, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false, side: TH.DoubleSide });
  const beam = new TH.Mesh(new TH.CylinderGeometry(.5, .5, 1, 14, 1, true), mat(0xff2a1a)), core = new TH.Mesh(new TH.CylinderGeometry(.5, .5, 1, 10, 1, true), mat(0xfff0e0));
  const tx = W.glow.cdq || (W.glow.cdq = glowTex("255,60,40", 1)), charge = new TH.Sprite(W.additive(tx, 0xffffff, 0)), hit = new TH.Sprite(W.additive(tx, 0xffffff, 0));
  for (const m of [beam, core, charge, hit]) { m.frustumCulled = false; m.renderOrder = 16; fx.add(m); }
  const span = Math.max(1e-3, (g.userData.span || 20)); return { sd, g, fx, beam, core, charge, hit, span, nx: 0, ph: -1, dead: 0, P: new TH.Vector3(), T: new TH.Vector3(), N: new TH.Vector3() }; }
function cdTick(W, c, o, q, e, k, tn, pxS, t) { if (!_bA) { _bA = new TH.Vector3(); _bB = new TH.Vector3(); _bD = new TH.Vector3(); _bY = new TH.Vector3(0, 1, 0); } const BM = o.boss ? bossM(c.loc) : null;
  for (const D of o.cd) { const own = D.sd === "a" ? o.ga : o.gd, foe = D.sd === "a" ? o.gd : o.ga, f = D.sd === "a" ? (c.fa != null ? c.fa : 1) : (c.fd != null ? c.fd : 1);
    /* its target: the boss's body, the creature, or the enemy line's centre */
    if (BM) BM.grp.getWorldPosition(D.T); else if (o.bx && o.bx.g) D.T.copy(foe.position).lerp(new TH.Vector3(q.x, q.y, q.z), D.sd === "a" ? .7 : 0); else D.T.copy(foe.position);
    const tgtR = BM ? bossR(c.loc) : Math.max(2, own.position.distanceTo(foe.position)), size = BM ? tgtR * .95 : Math.max(3.5, tgtR * .6);
    /* siege range: behind its own line, a little above it, facing the target */
    D.N.subVectors(own.position, D.T); const L = D.N.length() || 1; D.N.multiplyScalar(1 / L); const back = size * .75, drift = Math.sin(e * .00035) * size * .04;
    D.P.copy(own.position).lerp(D.T, .18).addScaledVector(D.N, back * .2); D.P.y += size * (BM ? .8 : .6) + drift; /* above its own line, where the camera always sees it */
    const fadeIn = clamp(e / 3500, 0, 1), endK = k > .9 ? Math.max(0, 1 - (k - .9) / .1) : 1;
    if (f <= 0 && !D.dead) { D.dead = tn; for (let i = 0; i < 6; i++) setTimeout(() => { try { if (o.boom) o.boom(D.P.clone().add(new TH.Vector3((Math.random() - .5) * size * .6, (Math.random() - .5) * size * .3, (Math.random() - .5) * size * .6)), 1, size * .35); } catch (er) {} }, i * 260); }
    const gone = D.dead && tn - D.dead > 1700; D.g.visible = !gone && endK > 0; D.g.position.copy(D.P); D.g.lookAt(D.T); const sc = size / D.span * (.92 + .08 * fadeIn); D.g.scale.setScalar(sc); D.g.updateMatrixWorld();
    if (D.g.userData.eng) D.g.userData.eng.material.uniforms.uScale.value = pxS * sc; if (D.g.userData.anim) D.g.userData.anim(reduced ? 0 : t);
    /* the dish charges slowly (2.4 s), then a heavy beam for 1.3 s, every ~7 s */
    const live = k < .86 && !reduced && !D.dead && fadeIn >= 1; if (live && tn > D.nx) { D.nx = tn + 6500 + Math.random() * 2000; D.c0 = tn; D.hitDone = 0; }
    const u = live && D.c0 ? (tn - D.c0) / 3700 : 2, nose = D.P.clone().addScaledVector(D.N, -size * .45);
    if (u < .65) { const a = u / .65; D.charge.position.copy(nose); D.charge.scale.setScalar(size * (.15 + a * .55)); D.charge.material.opacity = .25 + a * .7; D.beam.material.opacity = 0; D.core.material.opacity = 0; D.hit.material.opacity = 0; }
    else if (u < 1) { const a = (u - .65) / .35, w = size * .11 * (1 - a * .45), end = BM ? D.T.clone().addScaledVector(D.N, tgtR * .3) : D.T;
      beamSet(D.beam, nose, end, w); beamSet(D.core, nose, end, w * .35); D.beam.material.opacity = .85 * (1 - a * .6); D.core.material.opacity = 1 - a * .5; D.charge.material.opacity = .6 * (1 - a); D.charge.scale.setScalar(size * .55);
      D.hit.position.copy(end); D.hit.scale.setScalar(size * (.5 + a * .9)); D.hit.material.opacity = .9 * (1 - a);
      if (!D.hitDone) { D.hitDone = 1; try { if (o.boom) o.boom(end.clone(), 1, BM ? tgtR * .4 : size * .5); if (BM && BM.b && BM.b.moves && BM.b.moves.includes("hit")) BM.b.act("hit"); } catch (er) {} } }
    else { D.charge.material.opacity = 0; D.beam.material.opacity = 0; D.core.material.opacity = 0; D.hit.material.opacity = 0; }
    D.fx.visible = D.g.visible; } }
"""
anchor = "function drawClashes(W, t, T) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
open(p, "w", encoding="utf-8").write(s)
print("ok")
