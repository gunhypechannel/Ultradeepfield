"""v934: the Titans and Anima fight like super bosses (p934_epic.js): full-screen moves on their real volleys, a signature move,
title card, turning points and finale; Anima's fleet glints brighter, its sparks show at map distance, and the Condemned stay below
the header in their fights."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 933;", "const GAME_V = 934;")
# the epic layer goes after the super bosses' move code (BMV is declared there)
rep("function bShDraw(", R("p934_epic.js").rstrip("\n") + "\nfunction bShDraw(")
rep("try { bmvDraw(ctx, b, scr, T, W, H, d, lo, t); } catch (e) {}", "try { bmvDraw(ctx, b, scr, T, W, H, d, lo, t); } catch (e) {} try { epicDraw(ctx, b, scr, T, W, H, d, lo, t); } catch (e) {} /* v934 */")
rep("for (const m of A.ev) { const e = T - m.t0; if (e < 0 || e > PN_TEL + PN_HIT) continue;", "for (const m of (BMV[b.r && b.r.mon] ? [] : A.ev)) { const e = T - m.t0; if (e < 0 || e > PN_TEL + PN_HIT) continue; /* v934 the super-boss moves take over */")
# Anima's units: a brighter metal so the gold glints, sparks big enough to see on the map
rep("m = new TH.Mesh(G0.a, pnSculptMat()); m.userData.sculpt = 1; inner.add(m);", "m = new TH.Mesh(G0.a, anSculptMat()); m.userData.sculpt = 1; inner.add(m); /* v934 */")
rep("function anUMesh(f, size) {", "function anSculptMat() { if (anSculptMat.M) return anSculptMat.M; const b0 = pnSculptMat(), m = b0.clone(); m.onBeforeCompile = b0.userData.obc; m.userData.obc = b0.userData.obc; m.customProgramCacheKey = () => \"ansculpt\"; m.envMapIntensity = 1.6; return anSculptMat.M = m; } /* v934 */\nfunction anUMesh(f, size) {")
rep("sp.scale.setScalar(.32); g.add(sp);", "sp.scale.setScalar(.7); g.add(sp); /* v934 */")
# the Condemned (and every Anima fight's defenders) stay below the header
rep("try { pnHold(b, scr, W, H); } catch (e) {} /* v928 */", "try { pnHold(b, scr, W, H); } catch (e) {} /* v928 */ try { if (b.r && AN_M[b.r.mon]) b.Q.forEach((q, i) => { if (q && q.side === \"d\" && scr[i] && scr[i].y < H * .21) scr[i] = Object.assign({}, scr[i], { y: H * .21 }); }); } catch (e) {} /* v934 */")
open(p, "w", encoding="utf-8").write(s); print("ok")
