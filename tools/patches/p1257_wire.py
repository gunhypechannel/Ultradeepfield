"""v1257 fix: the Twin Suns aura card showed a solid orange square on iPhone. Its outer ring was tilted with rotateX while the shared
spin animation (pauR) ends on a plain rotate; Safari interpolated the mismatched 3D transforms and painted the ring as a filled box.
The tilted ring is now a flat ellipse sized with width/height (no 3D transform, no spin); the inner ring still turns."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1257;", s); assert k == 1
rep(".pau.as-twin .r2{border-style:solid;transform:translate(-50%,-50%) rotateX(62deg)}",
    ".pau.as-twin .r2{border-style:solid;border-width:2px;border-color:color-mix(in srgb,var(--c2) 85%,transparent);animation:none;aspect-ratio:auto;width:84%;height:34%;transform:translate(-50%,-50%) rotate(-12deg)}")
open(p, "w").write(s); print("p1257 ok")
