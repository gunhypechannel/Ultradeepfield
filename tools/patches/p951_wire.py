"""v951: Nexaris re-sculpted after its painting (pn_nex.py, rig nex, nex.pup), and its look tuned for the HDR engine."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 950;", "const GAME_V = 951;")
rep('pn_nex: { ac: [.35, 1, .5], sky: ["30,150,70", "110,230,120", "20,90,80", "60,200,140"], hot: [.75, 1, .35], ex: 1.05 },',
    'pn_nex: { ac: [.35, 1, .5], sky: ["30,150,70", "110,230,120", "20,90,80", "60,200,140"], hot: [.75, 1, .35], ex: .85 }, /* v951 its glowing canopy is wide */')
open(p, "w", encoding="utf-8").write(s); print("ok")
