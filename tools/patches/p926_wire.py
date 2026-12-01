"""v926: the Titans remastered in battle (p926_pn.js): each Titan's painting fills the field, every ship small before it, slow heavy
breathing and leaning, four telegraphed attacks of its own, component breaks and second-form reveals."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 925;", "const GAME_V = 926;")
A = "function anLinks(ctx, x0, y0, x1, y1, s, a, ph) {"
rep(A, R("p926_pn.js").rstrip("\n") + "\n" + A)
rep("try { anBack(ctx, b, W, H, t, T, d, lo); } catch (e) {}", "try { anBack(ctx, b, W, H, t, T, d, lo); } catch (e) {} try { pnBack(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v926 */")
rep("    if (AN_BQ[q.k]) anbSq(ctx, b, q, i, cx, cy,", "    if (PN_FX[q.k] && !PN_FX[q.k][5] && pnbInit(b)) pnbSq(b, q, i, W); /* v926 */ else if (AN_BQ[q.k]) anbSq(ctx, b, q, i, cx, cy,")
rep("try { anAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {}", "try { anAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {} try { pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {} /* v926 */")
rep("function bVsK(b, q) { if (b && q && b.Q && anbInit(b)) return q.side === b.Q[b.anb.i].side ? .6 : .5;",
    "function bVsK(b, q) { if (b && q && b.Q && anbInit(b)) return q.side === b.Q[b.anb.i].side ? .6 : .5; if (b && q && b.Q && pnbInit(b)) return q.side === b.Q[b.pnb.i].side ? .62 : .5; /* v926 small before a Titan */")
open(p, "w", encoding="utf-8").write(s); print("ok")
