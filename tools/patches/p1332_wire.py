"""v1332 the Ages of the Deep: one timeline page of the existing records, canon P7 (tools/patches/ag1_ages.js)."""
import os, re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1332;", s); assert k == 1
M = "\nsetTimeout(() => boot((window.claude && window.claude.hot"; assert s.count(M) == 1
s = s.replace(M, "\n" + open(os.path.join(D, "ag1_ages.js"), encoding="utf-8").read() + M); open(p, "w", encoding="utf-8", newline="").write(s); print("p1332 ok")
