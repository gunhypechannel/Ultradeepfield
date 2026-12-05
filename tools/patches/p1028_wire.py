"""v1028 (wip): the Cinematic Chronicle feature films (p1028_film.js/.css), first Protocol Molecule: The Birth of a New Era."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1027;", "const GAME_V = 1028;")
css = open(os.path.join(D, "p1028_film.css"), encoding="utf-8").read()
i = s.index("</style>", s.index("#celeb{position:fixed")); s = s[:i] + css + s[i:]
js = open(os.path.join(D, "p1028_film.js"), encoding="utf-8").read() + open(os.path.join(D, "p1028_chapters.js"), encoding="utf-8").read() + open(os.path.join(D, "p1028_library.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
