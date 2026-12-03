"""v980: Shivara's second form remastered after the painting: four jointed arms with their own weapons and attacks (p980_shv.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 979;", "const GAME_V = 980;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p980_shv.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
