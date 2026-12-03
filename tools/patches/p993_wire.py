"""v993: Anima's painted chains forged over in rendered links, and the Chain Lash lashes with links (p993_chains.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 992;", "const GAME_V = 993;")
rep("ctx.lineTo(a.x + (c.x - a.x) * k + jx, a.y + (c.y - a.y) * k - jx * .6); } ctx.stroke(); gl(c.x, c.y, 16 * d, .7 * fade, col(1)); } }",
    "ctx.lineTo(a.x + (c.x - a.x) * k + jx, a.y + (c.y - a.y) * k - jx * .6); } ctx.stroke(); { const o = ctx.globalCompositeOperation; ctx.globalCompositeOperation = \"source-over\"; try { anLinks(ctx, a.x, a.y, c.x, c.y, 4.5 * d, .95 * fade, -t * .002); } catch (e) {} ctx.globalCompositeOperation = o; } gl(c.x, c.y, 16 * d, .7 * fade, col(1)); } } /* v993 a forged chain under the lash */")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p993_chains.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
