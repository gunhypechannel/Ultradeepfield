"""v1207 THE STALLS, FOUND IN THE OWNER'S REPORTS (v1201+ freeze tags) AND FIXED AT THE CAUSE.
1. The map's one-off shader warm-up (mapWarm) ran in one go: three full map draws plus a compile of every monster, Cube, field,
   station and planet surface, 1.1-1.5 s on the Iris Xe laptop and the Fold (tagged map3d, on the base view while the map warms in
   the background, or on first opening the map). It now runs as a queue, one small piece per frame, only when you're not tapping.
2. Every boss battle made a new WebGL context for the boss picture and threw it away after the fight, so each fight paid the
   context, environment map and every shader again (bdraw 600-850 ms on the first frame). The context now stays between fights
   (iPhone still frees it, for memory); only the boss model is freed.
3. The Cube Destroyer's 23 aim poses were baked when the fight opened (bake 0.4-1.2 s). They're now baked before the fight with the
   fleet's other pictures, whenever a fleet with Cube Destroyers is flying to attack.
GAME_V 1207."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1207;", s); assert k == 1
# 1. the warm-up as a queue
i = s.index("function mapWarm(t) {"); j = s.index("for (const g of tmp) W.scene.remove(g); }", i) + len("for (const g of tmp) W.scene.remove(g); }")
s = s[:i] + r'''function mapWarmJobs() { const W = G3, h = homePlanet(); if (!W || !h) return null; const J = [];
  for (const d of [14, 70, 300]) J.push(t => { const c = W.cam, keep = { tx: c.tx, ty: c.ty, tz: c.tz, dist: c.dist, th: c.th, ph: c.ph, goal: c.goal, follow: c.follow, followFleet: c.followFleet }, q = P3(h, now());
    c.goal = null; c.follow = null; c.followFleet = null; c.tx = q.x; c.ty = q.y; c.tz = q.z; c.dist = d; try { draw3D(t); } catch (e) {} Object.assign(c, keep); });
  // one of every model type the map can show, each compiled on its own frame and removed again (v1207: was all in one go, 1.1-1.5 s)
  const one = mk => J.push(() => { const W2 = G3; if (!W2) return; const tmp = []; try { const o = mk(W2); for (const g of [].concat(o || [])) { const gg = g && g.grp ? g.grp : g; if (gg) { tmp.push(gg); if (!gg.parent) W2.scene.add(gg); } }
      for (const g of tmp) { g.visible = true; g.position.set(W2.cam.tx, W2.cam.ty, W2.cam.tz); } W2.renderer.compile(W2.scene, W2.camera); } catch (e) {} for (const g of tmp) W2.scene.remove(g); });
  try { for (const k of MON_K.concat(MON_K2, MON_K3)) { const x = PIRATES.find(p => p.mon === k); if (x) one(W2 => pirateObj(W2, x)); } const cb = PIRATES.find(p => p.boss), pr = PIRATES.find(p => !p.boss && !p.mon); if (cb) one(W2 => pirateObj(W2, cb)); if (pr) one(W2 => pirateObj(W2, pr));
    for (const r of ["m", "c", "g"]) { const n = NODES.find(x => x.res === r); if (n) one(W2 => nodeObj(W2, n)); } if (PYRAMIDS[0]) one(W2 => pyramidObj(W2, PYRAMIDS[0]));
    const T = Object.keys(TYPE_N); for (let a = 0; a < T.length; a += 3) { const sl = T.slice(a, a + 3); one(W2 => sl.map(ty => new TH.Mesh(W2.sph, planetMat(W2, ty, 0)))); } } catch (e) {}
  return J; }
/* one piece per call, at most one every 90 ms, never while you're tapping; G3.warmed is 2 once the queue is empty */
function mapWarmStep(t) { const W = G3; if (!W || W.warmed === 2) return; if (!W.warmQ) { W.warmQ = mapWarmJobs(); W.warmed = 1; if (!W.warmQ) { W.warmed = 2; return; } }
  const tn = performance.now(); if (tn - (W.warmT || 0) < 90 || tn - (G.lastIn || 0) < 400) return; const j = W.warmQ.shift(); if (!j) { W.warmed = 2; W.warmQ = null; return; } W.warmT = tn; try { j(t); } catch (e) {} if (!W.warmQ.length) { W.warmed = 2; W.warmQ = null; } }
function mapWarm(t) { while (G3 && G3.warmed !== 2) { G3.warmT = 0; G.lastIn = G.lastIn || 0; const L0 = G.lastIn; G.lastIn = -1e9; mapWarmStep(t); G.lastIn = L0; } }''' + s[j:]
rep("if (G3 && !G3.warmed && (frame.n || 0) > 20) { G3.warmed = 1; mapWarm(t); }", "if (G3 && G3.warmed !== 2 && (frame.n || 0) > 20) mapWarmStep(t);")
rep("try { draw3D(performance.now()); if (n === 6 && !G3.warmed) { G3.warmed = 1; mapWarm(performance.now()); } } catch (e) {} if (++n < 10 || (G3.compSkip > 0 && n < 120))",
    "try { if (n < 6 || G3.warmed === 2) draw3D(performance.now()); if (n >= 6 && G3.warmed !== 2) { G3.warmT = 0; mapWarmStep(performance.now()); } } catch (e) {} if (++n < 10 || (G3.warmed !== 2 && n < 200) || (G3.compSkip > 0 && n < 120))")
# 2. the boss picture keeps its WebGL context between fights
rep("function wbArtFree() {", '''function wbArtPark() { if (!WBR.r) return; if (IOS) return wbArtFree(); try { if (WBR.b) { WBR.sc.remove(WBR.b.grp); WBR.b.grp.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } } catch (e) {}
  const keep = { r: WBR.r, sc: WBR.sc, cam: WBR.cam }; for (const k in WBR) delete WBR[k]; Object.assign(WBR, keep); } /* v1207 the context, its environment map and its shaders stay for the next fight */
function wbArtFree() {''')
rep('crumb("battle closed"); battleFree(battle); wbArtFree();', 'crumb("battle closed"); battleFree(battle); wbArtPark();')
# 3. the Cube Destroyer's aim poses before the fight
rep('for (const sk in (f.n || {})) if ((f.n[sk] | 0) > 0 && (SH[sk] || DF[sk])) add(sk, myAcc() + "^me"); }',
    'for (const sk in (f.n || {})) if ((f.n[sk] | 0) > 0 && (SH[sk] || DF[sk])) add(sk, myAcc() + "^me");\n    if ((f.n || {}).worldbreaker > 0) for (let k = 1; k < CD_N; k++) add("worldbreaker", myAcc() + "^me~p" + k); /* v1207 */ }')
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n/* v1207 the warm-up queue carries on off the map too (the park can be gone before it's done) */\nsetInterval(() => { try { if (G3 && G3.warmQ && G3.warmed !== 2 && view !== \"galaxy\" && !battle && !sheet && !document.hidden) mapWarmStep(performance.now()); } catch (e) {} }, 150);" + mk)
open(p, "w").write(s); print("p1207 ok")
