"""v1281 the Transfer screen rebuilt to fit one screen: To lists every world (picking the From world swaps them) and From starts at the world you are viewing (owner: "Cant send ships to homeworld"); code in tr1_transfer.js
"""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1281;", s); assert k == 1
open(p, "w").write(s); print("p1281 ok")
