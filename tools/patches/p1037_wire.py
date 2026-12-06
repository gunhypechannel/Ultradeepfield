"""v1037: Aexion remastered toward the owner's references, both forms (p1037_aex.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1036;", "const GAME_V = 1037;")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1037_aex.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
