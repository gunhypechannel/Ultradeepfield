"""v1270 Void Shards on the server (dark until sh_on): sh1_wallet.js."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1270;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/sh1_wallet.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1270 ok")
