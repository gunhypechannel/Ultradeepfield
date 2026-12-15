"""v1199 ENERGY CONDUITS MATCH THE PYRAMID OVERLORD (owner: "the purple looks off and different"). The conduits were built in
their own palette: bronze-edged steel, a blue-violet crystal (0x5a18e8) and over-bright glow lines that read white. They now use
the Overlord's: its dark violet plate tone and grey-violet edges, its lavender light lines (VIO2), a deep plum crystal lit in the
Overlord's violet (VIO) so the facets show instead of a flat purple, and the same violet glows. Shape and moves are unchanged.
GAME_V 1199."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1199;", s); assert k == 1
rep('const MH = hsMat(0x08070c, { hi: 0x4a3420, env: .35, rough: .38, metal: .6 }), GL = hsGlow(0xa448ff, 1.5);',
    'const MH = hsMat(0x1a1424, { hi: 0x3a2e48, env: .35, rough: .38, metal: .6 }), GL = hsGlow(VIO2, .95); /* v1199 the Overlord\'s plates and light lines */')
rep('cr.material.color.setHex(0x2a0874); cr.material.emissive.setHex(0x5a18e8);',
    'cr.material.color.setHex(0x2a1240); cr.material.emissive.setHex(VIO); cr.material.emissiveIntensity = .38;')
rep("inner.material = glowMat(0x9a40ff, .22);", "inner.material = glowMat(VIO, .2);")
rep('const core = sprite(7, "rgba(190,110,255,1)"); core.position.y = 5; grp.add(core); const base = sprite(6, "rgba(190,100,255,1)");',
    'const core = sprite(7, "rgba(200,130,255,1)"); core.position.y = 5; grp.add(core); const base = sprite(6, "rgba(200,130,255,1)");')
open(p, "w").write(s); print("p1199 ok")
