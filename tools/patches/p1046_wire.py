"""v1046: Anima, the Breaking of the Chains (owner's brief, approved plan "build it all"): Anima silent, his five siege attacks seen as eye
attacks while in force, four phases by his hull, the breakout film (first fight, live event, Boss Lab) and the Boss Lab preview fight."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
D = os.path.dirname(os.path.abspath(__file__))
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1046;", s); assert k == 1
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1046_anima.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
