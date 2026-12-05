"""v1029 (wip): Anima's eye on the sealed form's painting (p1029_eye.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1028;", "const GAME_V = 1029;")
js = open(os.path.join(D, "p1029_eye.js"), encoding="utf-8").read()
rep("  if (img) ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h); else { ctx.globalCompositeOperation = \"lighter\"; ctx.drawImage(glowSprite(`rgba(${F[2]},1)`), W * .1, H * .02, W * .8, H * .6);", "  if (img) { ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h); if (F[0] === \"anima_sealed_upper\") try { anEyeDraw(ctx, { img, cx, cy, bw: w, bh: h }, \"sup\", ctx.globalAlpha, t, d); } catch (e) {} } else { ctx.globalCompositeOperation = \"lighter\"; ctx.drawImage(glowSprite(`rgba(${F[2]},1)`), W * .1, H * .02, W * .8, H * .6);")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
