"""v1258 THE CUBE QUEEN, RELEASED (owner-approved "release it all"): her reveal film The Witness, her goddess model, roar and footsteps,
her two-form fight, the Keeper's Light cut-in, the Unbound and the Fall films (q1-q3, built on wip-cube-queen), and q4: she wakes for players
after the first Eclipse (the owner's chosen timing), when The Witness plays once; the owner plays it all now from the Battle Lab."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1258;", s); assert k == 1
rep('function pnFight(x, f) {', "".join(open(D + "/" + f).read() for f in ["q1_witness.js", "q2_fight.js", "q3_more.js", "q4_release.js"]) + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1258 ok")
