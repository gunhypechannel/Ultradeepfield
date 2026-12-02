"""v972: Ifryx's form cycle in the Infernal Sovereign's fight, and the teaser in the Celestial Flame's (p972_ifxmorph.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 971;", "const GAME_V = 972;")
rep("if (e < 0 || e > 1.6 || !nm[m.a]) continue;", "if (e < 0 || e > 1.6 || !(m.nm || nm[m.a])) continue;")
rep("nm[m.a].toUpperCase()", "(m.nm || nm[m.a]).toUpperCase()")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p972_ifxmorph.js"), encoding="utf-8").read()
rep("CRC_FACE.pn_ifx = CRC_FACE.pn_ifxf = -Math.PI / 2 - .6;", "CRC_FACE.pn_ifx = CRC_FACE.pn_ifxf = -Math.PI / 2; /* v972 head on (owner: \"keep ifryt fight head on\") */")
rep('q.k === "pn_ves" ? .46 : .38) / F.fy;', 'q.k === "pn_ves" ? .46 : q.k === "pn_ifx" || q.k === "pn_ifxf" ? .43 : .38) / F.fy; /* v972 Ifryx stands taller */')
rep("const fade = b.n[i] > 0 ? 1 : b.deadAt[i] != null ? clamp(1 - (T - b.deadAt[i]) / 2.2, 0, 1) : 1; if (fade <= 0) { A.box = null; return; }", "const fade = pnBackFade(b, A, i, T); if (fade <= 0) { A.box = null; return; }")
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
