"""v986: Thalassor, the ocean made a weapon: eight water, ice and hydrogen attacks with their own arm movements (p986_tha.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 985;", "const GAME_V = 986;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p986_tha.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
