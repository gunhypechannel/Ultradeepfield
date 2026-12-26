"""v1329 the Titans' escorts are textured models of their own (es1_escort.js; they were one plain cone that drew as a white wedge)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1329;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/es1_escort.js").read() + mk)
open(p, "w").write(s); print("p1329 ok")
