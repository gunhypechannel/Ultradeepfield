"""v910: the event pages glow (Mimic, Carcinid, Hollow Choir, Continuum, Aetherion): living painting, a ring of light, the next move pulsing,
dots on section chips, flares on big claims and new weeks; the Hollow Choir joins the event-page treatment; the v907 map arcs grow with the
camera; Anima's awakened sculpt remade after the painting."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 909;", "const GAME_V = 910;")
rep("EVK_GO = /^(mimFind|", "EVK_GO = /^(hcFind|hcGo|mimFind|")
rep("if (!R.body2 && AN_GEO.awakened) {", "if (anBody2(R)) {} else if (!R.body2 && AN_GEO.awakened) {")
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p910_an.js").rstrip("\n") + "\n" + R("p910_ev.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
