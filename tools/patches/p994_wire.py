"""v994: the Anima title card's dashed chains forged in rendered links."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 993;", "const GAME_V = 994;")
rep('    if (an) for (let i = 0; i < 4; i++) { const y = H * (.22 + i * .12), k2 = clamp((u - .45) / .2, 0, 1); ctx.globalAlpha = .7 * a; ctx.strokeStyle = "rgba(255,200,96,1)"; ctx.lineWidth = 3 * d; ctx.setLineDash([10 * d, 6 * d]); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W / 2 - k2 * 40 * d, y + (i % 2 ? 10 : -10) * d); ctx.moveTo(W, y); ctx.lineTo(W / 2 + k2 * 40 * d, y + (i % 2 ? -10 : 10) * d); ctx.stroke(); ctx.setLineDash([]); }', '    if (an) { /* v994 the title card\'s chains forged: the same rendered links, drawn in from both edges and pulled taut toward him */ ctx.globalCompositeOperation = "source-over"; const st0 = AN_CH.strain; AN_CH.strain = 1;\n      for (let i = 0; i < 4; i++) { const y = H * (.22 + i * .12), k2 = clamp((u - .45) / .2, 0, 1), reach = clamp(u / .4, 0, 1), xl = W / 2 - k2 * 40 * d, xr = W / 2 + k2 * 40 * d, s = Math.max(7 * d, W * .024);\n        try { anLinks(ctx, -s * 2, y, -s * 2 + (xl + s * 2) * reach, y + (i % 2 ? 10 : -10) * d * reach, s, .95 * a, -T * 1.2 + i * .37); anLinks(ctx, W + s * 2, y, W + s * 2 - (W + s * 2 - xr) * reach, y + (i % 2 ? -10 : 10) * d * reach, s, .95 * a, T * 1.2 + i * .61); } catch (e) {} }\n      AN_CH.strain = st0; ctx.globalCompositeOperation = "lighter"; }')


open(p, "w", encoding="utf-8").write(s); print("ok")
