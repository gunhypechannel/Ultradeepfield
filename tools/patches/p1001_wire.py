"""v1001: Quetzalcoatl remastered: 62-joint rig, serpent motion, a storm that builds through the fight (real branching lightning with sound), Energy Blast Overdrive."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1001_qtz.js"), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1000;", "const GAME_V = 1001;")
# v965's storm hands over to v1001's
rep('try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, ab = PNR.qtzFam === "qtz_f", v = new TH.Vector3();',
    'try { if (qzStorm(ctx, b, cx, cy, Lr, T)) return r; /* v1001 */ const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, ab = PNR.qtzFam === "qtz_f", v = new TH.Vector3();')
# after v985's serpent strikes, so it wraps them
a = '{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv985(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }'
rep(a, a + "\n" + JS)
open(p, "w", encoding="utf-8").write(s); print("ok")
