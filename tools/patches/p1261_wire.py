"""v1261 THE CUBE QUEEN, THE ENDING (owner's choice: Free the Keeper, no vote): q6_keeper.js. The first fall of the Queen on the server plays
The Fall and then the freed Keeper's two new voiced lines; she keeps a blue Keeper glow, the "keep" subtitle cuts and the gold catch stop,
and the Queen does not return after her rest. Owner: Battle Lab "Ending" button."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1261;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/q6_keeper.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1261 ok")
