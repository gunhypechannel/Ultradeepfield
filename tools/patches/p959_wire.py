"""v959: Titan fights staged as a cinematic scene (p959_stage.js: Titan big in the background, the fleet scaled down in a foreground line, haze between, no free camera)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 958;", "const GAME_V = 959;")
# the fleet held in the foreground below the Titan, scaled down (after the Titan's hold)
rep("try { pnHold(b, scr, W, H); } catch (e) {} /* v928 */", "try { pnHold(b, scr, W, H); } catch (e) {} /* v928 */ try { pnStage(b, scr, W, H); } catch (e) {} /* v959 */")
# in a Titan fight the camera cannot be dragged or pinched off the scene (a screenshot swipe or a stray touch knocked it into a corner)
rep("if (pts.size === 1) { if (moved < .012) return; camFree(b);", "if (b.pnTF) return; /* v959 a Titan fight keeps its shot */ if (pts.size === 1) { if (moved < .012) return; camFree(b);")
rep('cv.addEventListener("wheel", e => { const b = battle; if (!b || !b.vw) return;', 'cv.addEventListener("wheel", e => { const b = battle; if (!b || !b.vw || b.pnTF) return;')
# the Titan a little shorter so its crown clears the header (the fleet holds the lower third now)
rep("const Lw = Wd * .92 / (2 * F.fx), Lh = Hd * .42 / F.fy;", "const Lw = Wd * .92 / (2 * F.fx), Lh = Hd * .38 / F.fy; /* v959 */")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p959_stage.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
