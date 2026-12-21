"""v1272 THE VANITY STORE: vs1_vanity.js. Cosmetics as a category grid (Flagship / Homeworld / Commander / Advisor / Wheel) in the Sell
tab and the Market; tap any piece for a preview (3D for auras, skins, trails, lasers and banners) with Equip / Sell or its price; the
Locker's stage turns auras, skins, trails and lasers in 3D. tp1_debris.js: the teleport says the debris field came along."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1272;", s); assert k == 1
rep('Wreckage from battles here. Send Recyclers to collect it.', 'Wreckage from battles here. Send Recyclers to collect it; any commander can. If this world teleports, its debris goes with it.')
rep('function pnFight(x, f) {', open(D + "/vs1_vanity.js").read() + "\n" + open(D + "/tp1_debris.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1272 ok")
