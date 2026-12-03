"""v997: the opening chains shatter into loose links and fade (p997_shatter.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 996;", "const GAME_V = 997;")
rep("const anTitleBind0 = anTitleBind;", "let anTitleBind0 = anTitleBind;")
rep("function anOpenBind(ctx, b, W, H, d, lo, t) {", "let anOpenBind = function (ctx, b, W, H, d, lo, t) {")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p997_shatter.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
