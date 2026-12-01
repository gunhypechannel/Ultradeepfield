"""v938: Solarion burns like a real star (p938_sol.js; sol.pup rebaked without the sculpted star): the galaxy's burning-star body as its
heart, swelling and brightening before it strikes, ejections bursting on the strike, its rings tightening and flying out."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 937;", "const GAME_V = 938;")
rep("function bShDraw(", R("p938_sol.js").rstrip("\n") + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
