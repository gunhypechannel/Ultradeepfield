"""v950: the shared Titan engine (p950_titans.js): HDR, per-pixel detail, rim, own-colour reflections and three stages for every Titan."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 949;", "const GAME_V = 950;")
# the HDR pass (v945, Vespera only) now draws every Titan
rep('const r = PNR.r, on = k === "pn_ves"; if (!r || !on || !pnHdrInit(r)) return l0(k, t, T, b);',
    'const r = PNR.r, on = /^pn_/.test(k) && k !== "pn_sol"; /* v950 every Titan but Solarion (his star, gems and sprites were tuned for the plain picture) */ if (!r || !on || !pnHdrInit(r)) return l0(k, t, T, b);')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p950_titans.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
