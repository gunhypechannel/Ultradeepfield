"""v939: Solarion's cage rebuilt after the painting in gold and vibranium (p939_cage.js; pn_sol.py re-sculpted, sol.pup and sol.bin
rebaked): five megastructure bands and a broken outer ring, a bigger star, the polar beam, lightning to the rings, drifting debris."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 938;", "const GAME_V = 939;")
rep("function bShDraw(", R("p939_cage.js").rstrip("\n") + "\nfunction bShDraw(")
rep("gsBody(SOL_W, U, 1.5, SOL_C,", "gsBody(SOL_W, U, 2.0, SOL_C,")  # the star presses against the bands
open(p, "w", encoding="utf-8").write(s); print("ok")
