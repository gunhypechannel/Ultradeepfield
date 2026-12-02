"""v954: Thalassor re-sculpted after its painting (pn_tha.py, rig tha, tha.pup); Thalassor and Xerathis turned to face the camera as painted."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 953;", "const GAME_V = 954;")
# every Titan is built facing +x, and the live picture and the map look along z (+x is screen right): right for Vespera, who is painted
# in profile, but Thalassor and Xerathis are painted face on, so they turn a quarter toward the camera
rep("CRC_FACE.pn_ves = -.42;", "CRC_FACE.pn_ves = -.42; CRC_FACE.pn_tha = -Math.PI / 2; CRC_FACE.pn_xer = -Math.PI / 2; /* v954 face on, as painted */")
open(p, "w", encoding="utf-8").write(s); print("ok")
