"""v965: Quetzalcoatl remastered further (a fuller S of three bends, overlapping gold-edged scales, three-tier wings, a spiral galaxy /
void eye in its coils: pn_qtz.py, rig qtz) and made a living storm (lightning, sparks and strikes following its spine: p965_storm.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 964;", "const GAME_V = 965;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p965_storm.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
