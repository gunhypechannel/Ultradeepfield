"""v1268 LOCKER COSMETICS ON THE EXCHANGE: lk1_locker.js. Locker cosmetics become numbered server items (cos_def lk:*), claimed once
per account, listed in the Sell tab next to Armory pieces; the server is the record for claimed pieces (sold leaves, bought arrives)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1268;", s); assert k == 1
rep("<p class=\"note\">Trade flagship gear and materials with every commander.", "<p class=\"note\">Trade flagship gear, cosmetics and materials with every commander.")
rep('function pnFight(x, f) {', open(D + "/lk1_locker.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1268 ok")
