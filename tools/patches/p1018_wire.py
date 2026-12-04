"""v1018 Quetzalcoatl in HD: his own full-sharpness layer, a richer surface, stronger HDR, and all-out lightning attacks (p1018_qtzhd.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1017;", "const GAME_V = 1018;")
rep('const rs = Math.min(1, (typeof MOBILE !== "undefined" && MOBILE ? 1600 : 2200) / Math.max(Wd, Hd));',
    'const qd = qhdMode(ctx, b), rs = qd ? qd.k : Math.min(1, (typeof MOBILE !== "undefined" && MOBILE ? 1600 : 2200) / Math.max(Wd, Hd));')
rep("rh: Math.max(32, Math.round(Hd * rs)), asp: Wd / Hd };", "rh: Math.max(32, Math.round(Hd * rs)), asp: Wd / Hd, dom: !!qd };")
rep("if (PNR.qzFull && PNR.qzFull.on) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);", "if (PNR.qzFull && PNR.qzFull.on) { if (PNR.qzFull.dom) return true; /* v1018 on his own sharp layer */ ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1018_qtzhd.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
