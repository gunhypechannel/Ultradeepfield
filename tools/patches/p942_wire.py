"""v942: Solarion's cage and gems made crisp (p942_crisp.js; sol rings rebaked finer with rivets and deeper seams): clear-coat gold, cut gems in gold settings."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 941;", "const GAME_V = 942;")
rep("function bShDraw(", R("p942_crisp.js").rstrip("\n") + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
