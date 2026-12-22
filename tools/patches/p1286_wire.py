"""v1286 one-tap transfers on Your planets: one compact row per world (➜ Home / Supply), Send all home and Supply colonies (even split
or top up) with a confirm of what goes and what stays; the v1280 editor opens by tapping a world (two columns on wide sheets, and the
From/To boxes now follow swaps). Code in tr2_quick.js."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1286;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/tr2_quick.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1286 ok")
