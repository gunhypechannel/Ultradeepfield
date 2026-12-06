"""v1041: hull finishes work again (the Eternal Judgment livery crash), Eternal Judgment's own plate texture, and a simpler finish picker."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1041;", s); assert k == 1
rep("const HULL_TEX = {}, HULL_TV = 1;", "const HULL_TEX = {}, HULL_TV = 2; /* v1041 the Eternal Judgment plate */")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1041_hull.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
