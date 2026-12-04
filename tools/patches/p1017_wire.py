"""v1017: Quetzalcoatl flies: head flies a drifting double-helix route, body follows its path at true length, banking, strike dives with hang time, overdrive spiral (p1017_qtz.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1016;", "const GAME_V = 1017;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1017_qtz.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
