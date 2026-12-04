"""v1013: the Five Gifts: the Pentarch's Elementals are the power five Firstborn gave to seal it (Archives chapter, intel, Pantheon cards, Kinbreaker title) (p1013_kin.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1012;", "const GAME_V = 1013;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1013_kin.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
