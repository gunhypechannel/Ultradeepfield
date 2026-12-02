"""v971: Vespera holds one steady size in her fights (p971_ves.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 970;", "const GAME_V = 971;")
rep('Lh = Hd * (q.k === "pn_shvf" ? .52 : .38) / F.fy;', 'Lh = Hd * (q.k === "pn_shvf" ? .52 : q.k === "pn_ves" ? .46 : .38) / F.fy; /* v971 Vespera steady at her larger size */')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p971_ves.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
