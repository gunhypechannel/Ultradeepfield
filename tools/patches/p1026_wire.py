"""v1026 (wip): season finale reels for Cube Devastation, the Convergence, the Vault Seal (Mimic), the Carcinid tide, the Resurrection
War and the Aetherion saga (p1026_reel.js/.css), on the Chronicle engine."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1025;", "const GAME_V = 1026;")
css = open(os.path.join(D, "p1026_reel.css"), encoding="utf-8").read()
i = s.index("</style>", s.index("#celeb{position:fixed")); s = s[:i] + css + s[i:]
js = open(os.path.join(D, "p1026_reel.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
