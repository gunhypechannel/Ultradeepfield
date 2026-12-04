"""v1017 (full screen): Quetzalcoatl flies: head flies a drifting double-helix route, body follows its path at true length, banking, strike dives with hang time, overdrive spiral (p1017_qtz.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1016;", "const GAME_V = 1017;")
rep("const A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save(); ctx.translate(cx + lx, cy + A.st * Lr * .015); ctx.scale(-1, 1); ctx.drawImage(cv, -L, -L / 2, L * 2, L); ctx.restore(); return true; }; }",
    "if (PNR.qzFull && PNR.qzFull.on) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(cv, 0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore(); return true; } /* v1017 Quetzalcoatl on a full-screen layer */\n    const A = pnAtkPh(b, T), L = Lr * MBF_Z * (1 + .05 * A.st), lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save(); ctx.translate(cx + lx, cy + A.st * Lr * .015); ctx.scale(-1, 1); ctx.drawImage(cv, -L, -L / 2, L * 2, L); ctx.restore(); return true; }; }")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1017_qtz.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
