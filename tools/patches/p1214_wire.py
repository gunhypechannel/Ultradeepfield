"""v1214 THE GALAXY OPENS WITHOUT THE FREEZE.
The owner's Fold report of 2026-12-15 21:41 (v1213) still had a 2.1 s stall opening the galaxy, 1.7 s of it inside draw3D (map3d).
Cause: the v1207 warm-up queue's three "full map draws" called draw3D while the player was on the base, and draw3D returns at once
when #mapwrap isn't in the page. So the map's own materials (ships, lanes, trails, point sprites, arcs) were never compiled ahead of
time, and the ship pictures (texCanvas inside buildShip) were never made: measured in the harness, opening the galaxy compiled 19 new
shader programs and painted 16 ship textures in its first frames.
Now draw3D can draw the map off-screen (the renderer's canvas is kept, detached, while you're on the base) when the warm-up asks for
it: no overlay, no resize, no screenshots, never during a film or live camera. The warm-up repeats that draw, one per idle slot, until
the map's compile pacing (v530) reports nothing left to compile and no new fleet models are being made, then uploads the textures the
scene holds (renderer.initTexture), a few per slot. GAME_V 1214.
Also fixed: on phones the Great Stars' burning core never compiled ("#define LO" glued to the line before it), so on the Fold and the
iPhone the twelve Great Stars had no surface."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1214;", s); assert k == 1

# 1. draw3D can draw off-screen for the warm-up
rep('''  const W = G3, host = $("#mapwrap"); if (!W || !host) return;
  const w = host.clientWidth, h = host.clientHeight; if (w < 8 || h < 8) return;''',
'''  const W = G3, host = $("#mapwrap"); if (!W || (!host && !W.offDraw)) return; /* v1214 W.offDraw: the warm-up draws the map off-screen */
  const w = host ? host.clientWidth : W.size[0], h = host ? host.clientHeight : W.size[1]; if (w < 8 || h < 8) return;''')
rep('''  if (W.snapReq) { W.snapReq = 0; cineSnap(W); } // v96''', '''  if (W.snapReq && !W.offDraw) { W.snapReq = 0; cineSnap(W); } // v96''')
rep('''  overlay3D(W, fx, w, h, dpr, t, T);
  try { cubeCrestOverlay(W, T); } catch (e) {} // v141''', '''  if (W.offDraw || !fx) return; /* v1214 */
  overlay3D(W, fx, w, h, dpr, t, T);
  try { cubeCrestOverlay(W, T); } catch (e) {} // v141''')

# 2. the warm-up's map draws really draw, and repeat until nothing is left to compile
rep('''  for (const d of [14, 70, 300]) J.push(t => { const c = W.cam, keep = { tx: c.tx, ty: c.ty, tz: c.tz, dist: c.dist, th: c.th, ph: c.ph, goal: c.goal, follow: c.follow, followFleet: c.followFleet }, q = P3(h, now());
    c.goal = null; c.follow = null; c.followFleet = null; c.tx = q.x; c.ty = q.y; c.tz = q.z; c.dist = d; try { draw3D(t); } catch (e) {} Object.assign(c, keep); });''',
'''  const mapDraw = d => J.push(t => { const W2 = G3; if (!W2) return; const c = W2.cam; if (G.opn || G.chr || G.levIn || G.cineOn || c.cine || c.live || c.siege || c.followMv || battle) { W2.warmQ.unshift(mapDraw0(d)); return; }
    const keep = { tx: c.tx, ty: c.ty, tz: c.tz, dist: c.dist, th: c.th, ph: c.ph, goal: c.goal, follow: c.follow, followFleet: c.followFleet }, q = P3(h, now()), off = !$("#mapwrap");
    c.goal = null; c.follow = null; c.followFleet = null; if (d) { c.tx = q.x; c.ty = q.y; c.tz = q.z; c.dist = d; } W2.offDraw = off ? 1 : 0; const fm = W2.fleets ? W2.fleets.size : 0;
    try { draw3D(t); } catch (e) {} W2.offDraw = 0; Object.assign(c, keep);
    /* v1214 keep drawing while the pacing still skipped shaders or new fleet models were made this draw (at most 3 a frame), up to 40 draws */
    const more = (W2.compSkip > 0 || (W2.fleets && W2.fleets.size !== fm)) && (W2.warmN = (W2.warmN || 0) + 1) < 40; if (more) W2.warmQ.unshift(mapDraw0(0)); });
  const mapDraw0 = d => { const L = J.length; mapDraw(d); return J.splice(L, 1)[0]; };
  for (const d of [14, 70, 300]) mapDraw(d); mapDraw(0); /* the last one draws the map where you left it; each repeats while there's more */''')

# 3. after the models, the textures the scene holds go to the graphics chip a few at a time
rep('''  return J; }
/* one piece per call, at most one every 90 ms''', '''  J.push(() => { const W2 = G3; if (!W2 || !W2.renderer.initTexture) return; const seen = new Set(), L = [];
    W2.scene.traverse(o => { const ms = o.material ? [].concat(o.material) : []; for (const m of ms) for (const k of ["map", "emissiveMap", "normalMap", "roughnessMap", "metalnessMap", "alphaMap", "aoMap", "bumpMap"]) { const x = m && m[k]; if (x && x.isTexture && !seen.has(x)) { seen.add(x); L.push(x); } }
      const u = o.material && o.material.uniforms; if (u) for (const k in u) { const x = u[k] && u[k].value; if (x && x.isTexture && !seen.has(x)) { seen.add(x); L.push(x); } } });
    for (let i = 0; i < L.length; i += 6) { const sl = L.slice(i, i + 6); W2.warmQ.push(() => { for (const x of sl) { try { if (x.image && !W2.renderer.properties.get(x).__webglTexture) W2.renderer.initTexture(x); } catch (e) {} } }); } });
  return J; }
/* one piece per call, at most one every 90 ms''')
rep('setInterval(() => { try { if (G3 && G3.warmQ && G3.warmed !== 2 && view !== "galaxy" && !battle && !sheet && !document.hidden) mapWarmStep(performance.now()); } catch (e) {} }, 150);',
    'setInterval(() => { try { if (G3 && G3.warmQ && G3.warmed !== 2 && view !== "galaxy" && !battle && !document.hidden) mapWarmStep(performance.now()); } catch (e) {} }, 150); /* v1214 also while a page is open */')
rep("function mapWarm(t) { while (G3 && G3.warmed !== 2) {", "function mapWarm(t) { let n = 0; while (G3 && G3.warmed !== 2 && n++ < 200) {")
# 4. the Great Stars' burning surface on phones: "#define LO" was glued to the end of the shared noise code, so the phone version of
#    the shader never compiled (ANGLE: "'#' : invalid character") and the twelve Great Stars were drawn without their cores
rep('''+ GS_GLSL + (o.lo ? "#define LO\\n" : "") +''', '''+ GS_GLSL + (o.lo ? "\\n#define LO\\n" : "\\n") +''')
open(p, "w").write(s); print("p1214 ok")
