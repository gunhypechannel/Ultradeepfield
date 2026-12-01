"""v946: Vespera lit from within: glass torso in chrome ribs, heartbeat waves, nebula reflections, rim light, motes (p946_vesglow.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 945;", "const GAME_V = 946;")
rep("function bShDraw(", R("p946_vesglow.js").rstrip("\n") + "\nfunction bShDraw(")
# the rift tears glowed too thinly and read as grey lines: a wider, softer violet glow round a brighter edge
rep('for (const [c, ww, aa] of [["rgba(160,90,255,1)", w * 3, .4], ["rgba(235,210,255,1)", w, .9]]) { ctx.globalAlpha = al * aa; ctx.strokeStyle = c; ctx.lineWidth = ww;',
    'for (const [c, ww, aa, bl] of [["rgba(150,70,255,1)", w * 6, .35, w * 5], ["rgba(190,120,255,1)", w * 2.6, .75, w * 2], ["rgba(245,230,255,1)", w * 1.1, 1, 0]]) { ctx.globalAlpha = al * aa; ctx.strokeStyle = c; ctx.lineWidth = ww; ctx.shadowColor = c; ctx.shadowBlur = bl;')
rep('ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = al * .85; ctx.strokeStyle = "#04000a"; ctx.lineWidth = w * .7;',
    'ctx.shadowBlur = 0; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = al * .85; ctx.strokeStyle = "#04000a"; ctx.lineWidth = w * .45;')
open(p, "w", encoding="utf-8").write(s); print("ok")
