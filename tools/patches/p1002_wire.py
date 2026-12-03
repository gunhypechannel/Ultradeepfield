"""v1002: Anima's chains, remastered to frighten: the strain and the shatter rebuilt (p1002_chains.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1001;", "const GAME_V = 1002;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1002_chains.js"), encoding="utf-8").read()
a = "{ const ob = anOpenBind; anOpenBind = function (ctx, b, W, H, d, lo, t) { try { if (anFightOf(b) && b.intro <= 0) {"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
