"""v968: the fleet in a Titan fight drawn at the same size as in every other boss fight (owner: "The ships should not be that small for
those bosses and bigger four pyramid overlord and other boss fights, they are roughly the same size? Fleet should be similarly scaled")."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 967;", "const GAME_V = 968;")
# v959 shrank every ship in a Titan fight to 58% (the planet-sized ones to 30%); in the Pyramid Overlord's and the other boss fights ships
# keep their own size, so the Titan fights now do too (the battle line and the Titan's staging are unchanged)
rep("s: (p.s || 1) * (g ? .3 : .58) });", "s: p.s }); /* v968 ships at their usual size, as in every other boss fight */")
open(p, "w", encoding="utf-8").write(s); print("ok")
