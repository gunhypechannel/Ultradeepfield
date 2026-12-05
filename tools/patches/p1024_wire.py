"""v1024 the opening, played live in the engine (p1024_open.js / .css): a brand-new commander's first launch is one camera journey through
the galaxy map's own renderer, ending in a dive through the clouds onto the base."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1023;", "const GAME_V = 1024;")
# the film directs the map's camera, after the map has placed its own
rep("if (G.levIn) { try { levInCam(W, t); } catch (e) {} } else if (cam.cine)", "if (G.opn) { try { opnCam(W, t); } catch (e) {} } else if (G.levIn) { try { levInCam(W, t); } catch (e) {} } else if (cam.cine)")
# the dive: the base's camera falls onto the base and settles into its own view
rep("W.cam.position.set(W.v.tx + 30, 32, W.v.tz + 30); W.cam.lookAt(W.v.tx, 0, W.v.tz);", "W.cam.position.set(W.v.tx + 30, 32, W.v.tz + 30); W.cam.lookAt(W.v.tx, 0, W.v.tz); if (G.opnDive) { try { opnBaseCam(W); } catch (e) { G.opnDive = null; } } /* v1024 */")
css = open(os.path.join(D, "p1024_open.css"), encoding="utf-8").read()
i = s.index("</style>", s.index("#celeb{position:fixed")); s = s[:i] + css + s[i:]
js = open(os.path.join(D, "p1024_open.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
