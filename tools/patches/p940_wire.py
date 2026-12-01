"""v940: Solarion's rings in gold, each set with a great gem with its own glow and aura (p940_gems.js; pn_sol.py, sol.pup and sol.bin rebaked)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 939;", "const GAME_V = 940;")
rep("function bShDraw(", R("p940_gems.js").rstrip("\n") + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
