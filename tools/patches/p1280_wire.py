"""v1280 the Transfer screen rebuilt to fit one screen: tr1_transfer.js (world strip, route, resource tiles, ship tiles, one editor bar,
pinned Send)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1280;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/tr1_transfer.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1280 ok")
