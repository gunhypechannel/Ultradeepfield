"""v955: Aurelion the Bastion re-sculpted after its painting (pn_aur.py, rig aur, aur.pup), turned to face the camera."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 954;", "const GAME_V = 955;")
rep("CRC_FACE.pn_xer = -Math.PI / 2; /* v954 face on, as painted */", "CRC_FACE.pn_xer = -Math.PI / 2; /* v954 face on, as painted */ CRC_FACE.pn_aur = -Math.PI / 2; /* v955 */")
rep('pn_aur: { ac: [.55, .75, 1], sky: ["70,110,255", "200,170,110", "40,70,170", "120,150,255"], hot: [1, .85, .5], ex: 1.0 },',
    'pn_aur: { ac: [.55, .75, 1], sky: ["70,110,255", "200,170,110", "40,70,170", "120,150,255"], hot: [1, .85, .5], ex: .8 }, /* v955 ivory */')
open(p, "w", encoding="utf-8").write(s); print("ok")
