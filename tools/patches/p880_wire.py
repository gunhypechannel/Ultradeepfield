"""v880: season map arcs (the shared weekly map-change engine) and the Hollow Choir's first arc: the stars go out, the galaxy dims,
the server's Light of the Galaxy meter relights them; worlds by a dark star produce 5-10% less (capped, shown)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 879;", "const GAME_V = 880;")
rep("function finTick(W, t, T) {", R("p880_arc.js").rstrip("\n") + "\nfunction finTick(W, t, T) {")
rep("try { finTick(W, t, T); } catch (e) { mapErr(e); } // v571 The Ten Seals", "try { finTick(W, t, T); } catch (e) { mapErr(e); } // v571 The Ten Seals\n  try { arcTick(W, t, T); } catch (e) { mapErr(e); } /* v880 season map arcs */")
rep('const pxMul = (p, r) => { const s = pxOf(p); return s && (s.r === r || s.r === "all") ? 1 + s.b : 1; };', 'const pxMul = (p, r) => { const s = pxOf(p); return (s && (s.r === r || s.r === "all") ? 1 + s.b : 1) * (typeof hcDimMul === "function" ? hcDimMul(p) : 1); }; /* v880 a world by a dark star */')
# every Choir action feeds the Light
rep("M.pts += L.pts; if (x.mon === \"hcpat\")", "M.pts += L.pts; try { hcLQueue(L.pts); } catch (e) {} if (x.mon === \"hcpat\")")
rep("M.m.nullf = (M.m.nullf || 0) + 2; M.pts += 12;", "M.m.nullf = (M.m.nullf || 0) + 2; M.pts += 12; try { hcLQueue(12); } catch (e) {}")
rep("M.pts += 8; M.m.resid = (M.m.resid || 0) + 1;", "M.pts += 8; try { hcLQueue(8); } catch (e) {} M.m.resid = (M.m.resid || 0) + 1;")
rep('for (const d of ["event/carcinid", "event/carcinid_prev"]) db.doc(d)', 'for (const d of ["event/hc", "event/hc_prev"]) db.doc(d).onSnapshot(s => { (G.hcDoc = G.hcDoc || {})[d] = s.exists ? s.data() : null; HLC = {}; softRender(); }, () => {}); /* v880 */\n    for (const d of ["event/carcinid", "event/carcinid_prev"]) db.doc(d)')
rep("  ${obj}${sig}\n  <h3>Season materials</h3>", "  ${obj}${on ? hcLightHTML() : \"\"}${sig}\n  <h3>Season materials</h3>")
rep('sec("The Hollow Choir", hcLabHTML(row, b))', 'sec("Season map arcs", arcLabHTML(row, b)) + sec("The Hollow Choir", hcLabHTML(row, b))')
rep(".hcobj .bar i{background:linear-gradient(90deg,#e8d49a,#b89aff)}", ".hcobj .bar i{background:linear-gradient(90deg,#e8d49a,#b89aff)}.hcbar i{background:linear-gradient(90deg,#b89aff,#e8d49a,#fff6dc)}.hcm{border-color:rgba(232,212,154,.2);background:rgba(10,8,14,.5)}.hcm b{color:#fff2cc}.hcm.ok{border-color:#e8d49a}")
open(p, "w", encoding="utf-8").write(s); print("ok")
