"""v941: the Titans drawn sharp: the live picture is drawn at the size it is really shown in screen pixels (p941_sharp.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 940;", "const GAME_V = 941;")
rep("function bShDraw(", R("p941_sharp.js").rstrip("\n") + "\nfunction bShDraw(")
rep("const W2 = MOBILE ? 760 : 1000, H2 = W2 / 2; if (PNR.w !== W2)", "const W2 = pnPupW(), H2 = W2 / 2; if (PNR.w !== W2)", 2)  # v941 the size it is shown at
open(p, "w", encoding="utf-8").write(s); print("ok")
