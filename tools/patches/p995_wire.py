"""v995: every Anima fight opens with him chained edge to edge, straining, then breaking through the chains (p995_bind.js)."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 994;", "const GAME_V = 995;")
i = s.index("    if (an) { /* v994 the title card's chains forged"); j = s.index("AN_CH.strain = st0; ctx.globalCompositeOperation = \"lighter\"; }", i) + len("AN_CH.strain = st0; ctx.globalCompositeOperation = \"lighter\"; }")
s = s[:i] + "    if (an) { /* v995 he starts in chains and breaks them */ try { anTitleBind(ctx, b, T, W, H, d, u, a, t, lo); } catch (e) {} ctx.globalCompositeOperation = \"lighter\"; }" + s[j:]
rep('txt(sub, H * .4 - 26 * d, 11, a * .9, C(1), "rgba(" + P.col + ",1)"); txt(name.toUpperCase(), H * .4 + 8 * d, name.length > 18 ? 20 : 26, a, C(1)); }',
    '{ const ta = an ? clamp((u - .58) / .12, 0, 1) : 1; /* v995 his name comes up as the chains break */ txt(sub, H * .4 - 26 * d, 11, a * .9 * ta, C(1), "rgba(" + P.col + ",1)"); txt(name.toUpperCase(), H * .4 + 8 * d, name.length > 18 ? 20 : 26, a * ta, C(1)); } }')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p995_bind.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
