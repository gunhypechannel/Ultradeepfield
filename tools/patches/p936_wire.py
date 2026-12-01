"""v936: the Firstborn Titans as sculpted puppets (p936_pup.js + docs/art/pn/p/*.pup from tools/sculpt/pn_puppet.py and pup_rigs.py):
jointed sculpted pieces animated joint by joint, drawn live in battle and moving on the map."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 935;", "const GAME_V = 936;")
rep("function bShDraw(", R("p936_pup.js").rstrip("\n") + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
