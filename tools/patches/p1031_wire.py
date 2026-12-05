"""v1031: the Anima film and the season films (the Omens prologue in three parts, the Hollow Choir, the five Firstborn Pantheon seasons) told from their own
records, on the Boss Lab's Films & videos tab (p1031_films.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1030;", "const GAME_V = 1031;")
js = open(os.path.join(D, "p1031_films.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "p1031_tex.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
