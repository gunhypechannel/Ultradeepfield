"""v1292 the upgrade cinematic reveals the new building at its own size (owner's rule: no swelling or size pulsing); it used to grow
from .86 with a 5% overshoot and settle. Everything else as v1291."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep('F.m.scale.setScalar(.86 + .14 * Math.min(1, b2 / .4) + Math.sin(Math.min(1, b2 / .4) * Math.PI) * .05); // reveal with a little overshoot',
    'F.m.scale.setScalar(1); /* v1292 no swell: the new building appears at its own size */')
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1292;", s); assert k == 1
open(p, "w").write(s); print("p1292 ok")
