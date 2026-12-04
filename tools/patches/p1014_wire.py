"""v1014: the Titan ladder (each Titan-class ship after the Cube Destroyer costs ~40% more and grows as strong) and Efficient fight at the Great Stars (p1014_titans.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1013;", "const GAME_V = 1014;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1014_titans.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
