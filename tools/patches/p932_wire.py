"""v932: the Condemned Dreadnought sculpted after the owner's painting (tools/art_src/an/ancdrea.webp; an_ships.py dreadnought).
Every Anima unit now has the owner's painting and a sculpt."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 931;", "const GAME_V = 932;")
rep('ancfrig: ["ancfrig", 2.9],', 'ancfrig: ["ancfrig", 2.9], ancdrea: ["ancdrea", 5.4],')
rep('anccarr: "anccarr", ancfrig: "ancfrig" };', 'anccarr: "anccarr", ancfrig: "ancfrig", ancdrea: "ancdrea" };')
rep('  ancfrig: { glow:', '  ancdrea: { glow: [[-4.45, -.05, 0, 1.0, "#7ab8ff"], [-.4, .25, 0, .9, "#b46aff"]], fall: [[.2, -1.0, 0, 1.0, .25, "#7ab8ff"], [-1.8, -1.0, 0, 1.0, .25, "#7ab8ff"]], col: "#7ab8ff" },\n  ancfrig: { glow:')
open(p, "w", encoding="utf-8").write(s); print("ok")
