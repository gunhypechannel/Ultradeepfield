"""v909: the Eternal Prison's pages remastered: the descent, the Relic Altar with hold-to-forge, the showcase Forge, the podium Ranking,
dots on tabs with something to do."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 908;", "const GAME_V = 909;")
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p909_an.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
