"""v1032 (on top of main's v1031): the season films (the Omens prologue in three parts, the Hollow Choir, the five Firstborn Pantheon seasons) on the
Boss Lab's Films & videos tab (p1032_films.js); every live-event set piece textured (p1032_tex.js); the new Chronicle season films playable in the
Boss Lab for the owner's audit, read from docs/films/index.json (p1032_lab.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1031;", "const GAME_V = 1032;")
js = "\n".join(open(os.path.join(D, f), encoding="utf-8").read() for f in ("p1032_films.js", "p1032_tex.js", "p1032_lab.js"))
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
