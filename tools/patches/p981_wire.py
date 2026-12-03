"""v981: the Anima showdown remastered: anatomy-anchored attacks, forged chains, a scarier presence, sharp faces (p981_anima.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 980;", "const GAME_V = 981;")
rep("ctx.translate(x, y); ctx.rotate(s.r + s.vr * e); ctx.beginPath(); ctx.ellipse(0, 0, m0 * .024, m0 * .009, 0, 0, TAU); ctx.stroke(); ctx.restore();", "ctx.translate(x, y); ctx.rotate(s.r + s.vr * e); anLinkDraw(ctx, m0 * .02, (s.vr > 0) ? 1 : 0, e < 1.5); ctx.restore();")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p981_anima.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
