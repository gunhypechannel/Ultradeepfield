"""v1043: phone framing from the battle audit's phone pass: the Omega Cube and Vaelthar no longer wider than a phone screen, and the
big bosses sit a little lower so the tops of Medusara's snakes and the Cube are never cut."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1043;", s); assert k == 1
rep("aw = Math.min(Lc * 2.6 * big, W * (big > 1 ? 1.15 : .96), tl ? 1e9 : H * 1.3 * (big > 1 ? 1.08 : 1))", "aw = Math.min(Lc * 2.6 * big, W * (big > 1 && !tl ? 1.15 : .96), tl ? 1e9 : H * 1.3 * (big > 1 ? 1.08 : 1))", 2)
rep('y0 = Math.min(ah * (wbk === "omg" ? .62 : .5) + H * .03, H / 2)', 'y0 = Math.min(ah * (wbk === "omg" ? (tl ? .8 : .62) : tl ? .58 : .5) + H * .03, H / 2)')
# Quetzalcoatl coils upward as he moves: on a wide screen his head rose past the top of the field, so he is fitted a little smaller
rep('q.k === "pn_ifx" || q.k === "pn_ifxf" ? .62 : .52) / F.fy', 'q.k === "pn_ifx" || q.k === "pn_ifxf" ? .62 : q.k === "pn_qtz" || q.k === "pn_qtzf" ? (Hd > Wd ? .48 : .48) : .52) / F.fy')
rep('if (q.k === "pn_ves") cx -= Lr * .1;', 'if (q.k === "pn_ves") cx -= Lr * .1;')
rep('PNR.fitQ = null; if (!F || !(Math.max(F.fx, F.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);',
    'PNR.fitQ = null; if (q && (q.k === "pn_qtz" || q.k === "pn_qtzf")) { try { const m0 = ctx.getTransform(), s1 = Math.hypot(m0.a, m0.b) || 1, W0 = ctx.canvas.width / s1, H0 = ctx.canvas.height / s1; if (H0 <= W0) cy += H0 * .12; } catch (e) {} } /* v1043 his coils rise: on a wide screen he hangs a little lower */ if (!F || !(Math.max(F.fx, F.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);')
open(p, "w", encoding="utf-8").write(s); print("ok")
