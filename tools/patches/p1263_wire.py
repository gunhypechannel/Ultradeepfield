"""v1263 PROSPECTING (owner chose all four): rich veins, loot from gathering, risk-and-reward zones with pirate ambushes, Prospector
mastery, cargo-crew perk and daily contracts (mn1_mining.js). Gathering only; nothing else changes."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1263;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/mn1_mining.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1263 ok")
