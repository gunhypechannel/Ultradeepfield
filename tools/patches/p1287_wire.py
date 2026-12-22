"""v1287 bigger ships in the anchored formations, and the Depths' floor battles play by themselves (owner: "in battle simulation i love
the spacing and formations but cant we make all the ships bigger to maximize their appearance across platforms? just dont want all the
empty wasted space, keep it neat and clean" / "when descending pyramids you shouldnt have to press play battle it should automatically
play and allow you to skip it"). Code in p1287_fm.js: fm87Fit (each side's box, slot grid and scale, settled out of sight), fm87Pos
(slot -> screen), fm87CdR (the Cube Destroyer as bFinalLay draws it), pydSend/closeBattle/toast/bsNext/pydSigShow wrappers (PYD87)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1287;", s); assert k == 1
# each side remembers its ship types in order (front to rear) so its slot grid can be chosen once the sizes are known
rep("S2[sd] = { slot, front:", "S2[sd] = { slot, ks, front:")
# the fit: box, grid and scale (two-way while the fleets settle out of sight, then shrink-only)
a = "if ((!F.fit || b.intro > 0) && b.lastP && b.lastP.length) { F.fit = 1; for (const sd in F.S) {"
z = "if (mr > 1.02 && b.fitS && b.fitS[sd]) b.fitS[sd] /= Math.min(mr, 1.25); } } /* every ship fits its slot: settled during the intro, then held */"
i = s.find(a); j = s.find(z, i); assert i > 0 and j > i and j - i < 1200
s = s[:i] + "if ((!F.fit || b.intro > 0 || !b.setl) && b.lastP && b.lastP.length) { F.fit = 1; try { fm87Fit(b, F, Q, W, H, top, bot); } catch (e) {} } /* v1287 each side's box, grid and scale: settled out of sight, then held */" + s[j + len(z):]
rep("          if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb",
    "          const P87 = fm87Pos(F, G2, u, v); if (P87) { sx = P87[0]; sy = P87[1]; } /* v1287 */ else if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb")
# the Cube Destroyer's footprint in the layout = its capped, bottom-left place as drawn (so the push never works from a bigger, other Cube)
rep("      if (ca.v) { const down = ca.e; p.y = down",
    "      if (b.fmS) { const c87 = fm87CdR(p.rx, p.ry, W, top, bot); p.rx = c87.rx; p.ry = c87.ry; p.x = c87.x; p.y = c87.y; } /* v1287 */ else if (ca.v) { const down = ca.e; p.y = down")
rep('function pnFight(x, f) {', open(D + "/p1287_fm.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1287 ok")
