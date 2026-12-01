"""v937: Shivara and Quetzalcoatl remastered (p937_titan2.js; re-rigged puppets shv_r, shv_f, qtz_r, qtz_f; the Avatar's dagger and cape
sculpted in pn_shv.py): the Arbiter's elephant walk, the transformation into the Avatar, demon mode, the dark-matter dagger and its
rift, Quetzalcoatl's slithering coil, hunting head, threat display, strike, lightning and storm breath."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 936;", "const GAME_V = 937;")
rep("function bShDraw(", R("p937_titan2.js").rstrip("\n") + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
