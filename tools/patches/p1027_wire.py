"""v1027 (wip): the finale reels remastered (p1027_reel2.js/.css): the game's own hero models, textured debris, a cold open, a
slow-motion break, your part, the commanders who fought, a glimpse of next season and a card to share."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1026;", "const GAME_V = 1027;")
css = open(os.path.join(D, "p1027_reel2.css"), encoding="utf-8").read()
i = s.index("</style>", s.index("#celeb{position:fixed")); s = s[:i] + css + s[i:]
js = open(os.path.join(D, "p1027_reel2.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
