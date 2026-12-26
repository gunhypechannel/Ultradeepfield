"""v1333 the film player for set complete, Titan defeated and big wins; plays nothing until clips are listed (tools/patches/cn1_cine.js)."""
import os, re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1333;", s); assert k == 1
M = "\nsetTimeout(() => boot((window.claude && window.claude.hot"; assert s.count(M) == 1
s = s.replace(M, "\n" + open(os.path.join(D, "cn1_cine.js"), encoding="utf-8").read() + M); open(p, "w", encoding="utf-8", newline="").write(s); print("p1333 ok")
