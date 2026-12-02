"""v956: Aurelion Ascendant re-sculpted after its painting (pn_aurs.py, rig aurs, aurs.pup), turned to face the camera."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 955;", "const GAME_V = 956;")
rep("CRC_FACE.pn_aur = -Math.PI / 2; /* v955 */", "CRC_FACE.pn_aur = -Math.PI / 2; /* v955 */ CRC_FACE.pn_aurs = -Math.PI / 2; /* v956 */")
rep('pn_aurs: { ac: [.5, .7, 1], sky: ["60,100,255", "120,160,255", "30,50,160", "200,170,110"], hot: [.6, .8, 1], ex: 1.0 },',
    'pn_aurs: { ac: [.5, .7, 1], sky: ["60,100,255", "120,160,255", "30,50,160", "200,170,110"], hot: [.6, .8, 1], ex: .8 }, /* v956 ivory */')
open(p, "w", encoding="utf-8").write(s); print("ok")
