"""v931: the Condemned Frigate sculpted after the owner's painting (tools/art_src/an/ancfrig.webp; an_ships.py frigate). The owner
confirmed the cage-lantern giant is the Celestial Sentinel."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 930;", "const GAME_V = 931;")
rep('anccrui: ["anccrui", 4.2], ancdest: ["ancdest", 3.3],', 'anccrui: ["anccrui", 4.2], ancdest: ["ancdest", 3.3], ancfrig: ["ancfrig", 2.9],')
rep('anccrui: "anccrui", ancdest: "ancdest", anccarr: "anccarr" };', 'anccrui: "anccrui", ancdest: "ancdest", anccarr: "anccarr", ancfrig: "ancfrig" };')
rep('  ancdest: { glow: [[-3.45, 0, 0, .8, "#7ab8ff"]], col: "#7ab8ff" },', '  ancdest: { glow: [[-3.45, 0, 0, .8, "#7ab8ff"]], col: "#7ab8ff" },\n  ancfrig: { glow: [[-3.65, .05, 0, .7, "#7ab8ff"], [2.3, .12, 0, .35, "#ffd27a"]], col: "#7ab8ff" },')
open(p, "w", encoding="utf-8").write(s); print("ok")
