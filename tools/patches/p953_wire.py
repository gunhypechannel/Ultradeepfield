"""v953: Xerathis re-sculpted after its painting (pn_xer.py, rig xer, xer.pup)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 952;", "const GAME_V = 953;")
rep('pn_xer: { ac: [.85, .45, 1], sky: ["150,60,255", "220,80,230", "80,40,200", "120,70,255"], hot: [1, .45, 1], ex: 1.0 },',
    'pn_xer: { ac: [.85, .45, 1], sky: ["150,60,255", "220,80,230", "80,40,200", "120,70,255"], hot: [1, .45, 1], ex: .85 }, /* v953 its crystal is broad and bright */')
open(p, "w", encoding="utf-8").write(s); print("ok")
