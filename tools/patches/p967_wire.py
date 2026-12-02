"""v967: the Titan scene finished: a slow parallax drift between the Titan and the fleet, and the fleet backlit in the Titan's colour (p967_scene.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 966;", "const GAME_V = 967;")
# v959's haze between the layers was drawn only for the Titans in the HDR table: Vespera and Solarion (their own engines) had none
rep('if (b && b.pnTF && q && TT[q.k] && !b.lowFx) { const c = TT[q.k].ac,', 'if (b && b.pnTF && q && (TT[q.k] || MON[q.k]) && !b.lowFx) { const c = TT[q.k] ? TT[q.k].ac : MON[q.k].rgb.split(",").map(v => v / 255), /* v967 */')
# the fleet's backlight is drawn last in the frame, just before the frame goes to the GPU layer
rep("  if (b.glOn && b.gl) bglFlush(b); /* v732 */\n}", "  try { pnRimDraw(b); } catch (e) {} /* v967 */\n  if (b.glOn && b.gl) bglFlush(b); /* v732 */\n}")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p967_scene.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
