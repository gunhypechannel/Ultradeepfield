"""WIP · THE CUBE QUEEN (branch wip-cube-queen only; never in the main rebuild list until the owner approves the release):
"The Witness" reveal film (q1_witness.js), played with qwPlay(). Owner preview only: a button in the Lab's Story tab."""
import sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep('function pnFight(x, f) {', open(D + "/q1_witness.js").read() + open(D + "/q2_fight.js").read() + open(D + "/q3_more.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("pq1 ok")
