"""v1171 Depths polish: a Warden battle's defender header names the Warden (it said "The Hive"), and Depths floors name their guard.
GAME_V 1171."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1171;", s); assert k == 1
rep('r.alien ? "The Hive" : r.dName]; /* v116', 'r.alien && !r.pyd ? "The Hive" : r.dName]; /* v116')
open(p, "w", encoding="utf-8").write(s)
print("p1171 ok")
