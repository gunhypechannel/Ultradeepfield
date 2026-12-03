"""v982: Anima devastating: no wave, de-grained art, 3D forged chain links, eleven unique attacks from his body (p982_anmv.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 981;", "const GAME_V = 982;")
# his paintings drawn whole: no strip haze, no ripple (the wave the owner saw)
rep("try { return a0(ctx, D1, im, x, y, w, h, b, t, lo); } finally", "try { return a0(ctx, D1, im, x, y, w, h, b, t, true); } finally")
# the wind-up glow and the jolt follow each attack's own timing
rep("for (const m of b.bmA || []) { const u = (T - m.t0) / (BMV_DUR[m.a] || 2.5); if (u >= 0 && u < .4) { wind = Math.max(wind, Math.sin(u / .4 * Math.PI * .5));",
    "for (const m of b.bmA || []) { const u = (T - m.t0) / anDur(m.a), wu0 = AN_WU[m.a] || .4; if (u >= 0 && u < wu0) { wind = Math.max(wind, Math.sin(u / wu0 * Math.PI * .5));")
rep("const q = (u / .4 * 1.3 + j / n) % 1, a = j * 2.39, r2 = m0 * .3 * (1 - q);", "const q = (u / wu0 * 1.3 + j / n) % 1, a = j * 2.39, r2 = m0 * .3 * (1 - q);")
rep("g(`rgba(${L.eye},1)`, p.x, p.y, m0 * (.03 + .08 * u / .4), .5); }", "g(`rgba(${L.eye},1)`, p.x, p.y, m0 * (.03 + .08 * u / wu0), .5); }")
rep("if (u > .3 && !m.anJolt) {", "if (u > wu0 * .85 && !m.anJolt) {")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p982_anmv.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
