"""v1063: the Cube Destroyer at the battle, scaled down (owner: "cube destroyer still looks kinda big, cant we scale it better?").
Against a world boss it is now about half its former size (an eighth of the boss's width instead of a quarter); at planets and
creatures it is scaled to the battle line the same way; the flanking ships stay a little smaller than the main one.
* GAME_V 1063."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1063;", s); assert k == 1
rep("size0 = BM ? tgtR * .5 : Math.max(3, tgtR * .45), size = D.j ? size0 * .7 : size0;",
    "size0 = BM ? tgtR * .26 : Math.max(2, tgtR * .28), size = D.j ? size0 * .75 : size0; /* v1063 scaled down */")
open(p, "w", encoding="utf-8").write(s)
print("ok")
