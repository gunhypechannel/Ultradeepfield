"""v1004: Nivalor, the Frozen Eternal, and Vorakh, the Iron Sovereign (p1004_def.js, p1004_titans.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
H = os.path.dirname(os.path.abspath(__file__)); js = lambda f: open(os.path.join(H, f), encoding="utf-8").read()
rep("const GAME_V = 1003;", "const GAME_V = 1004;")
a = "const PN_BY = Object.fromEntries(PN_DEF"; rep(a, js("p1004_def.js") + a)
rep('pntide: ["Tide Engine", "≋", "#7ad8ff", 760, 3400, 30000, "water"] };',
    'pntide: ["Tide Engine", "≋", "#7ad8ff", 760, 3400, 30000, "water"], pnrime: ["Rime Wraith", "❄", "#bfe8ff", 880, 3200, 24000, "water"], pndrone: ["Iron Drone", "⚙", "#ffc83a", 940, 2800, 26000, "earth"] };')
rep('if (C && C.role === "heat")', 'if (C && (C.role === "heat" || C.role === "cold"))', 2)   # the cold climbs like the heat
a = '    if (C.role === "heat" && s.heat) mul({ atk: 1 + C.k * s.heat }, `Thermal hazard: the heat is at ${s.heat}/10, and every degree makes it hit harder.`);\n'
rep(a, a + '    if (C.role === "cold" && s.heat) mul({ yatk: Math.max(.5, 1 - C.k * s.heat) }, `Absolute Cold: the frost is at ${s.heat}/10, and every degree freezes your guns.`);\n'
    '    if (C.role === "forge" && s.clive) mul({ atk: 1 + C.k * s.clive }, `Weapon Foundries: ${s.clive} still building, driving his guns harder.`);\n')
a = 'if (F.comp && F.comp.role === "matrix") f.pnsent = (f.pnsent || 0) + t.clive * 2;'
rep(a, a + ' if (F.comp && F.comp.role === "forge") f.pndrone = (f.pndrone || 0) + t.clive * 2;')
rep("for (let i = 0; i < 4; i++) { const a = pnAscE(i)", "for (let i = 0; i < PN_TWO.length; i++) { const a = pnAscE(i)")
rep('if (E < 5 * PN_SEA) { const si = Math.floor(E / PN_SEA), nm = VP_SEASONS[22 + si] ? VP_SEASONS[22 + si][0] : "The Firstborn Pantheon";',
    'if (E < (PN_TWO.length + 1) * PN_SEA) { const si = Math.floor(E / PN_SEA), nm = si < 5 && VP_SEASONS[22 + si] ? VP_SEASONS[22 + si][0] : PN_XSEA[si - 5] || "The Firstborn Pantheon";')
rep('si = Math.min(4, Math.floor(Math.max(0, E) / PN_SEA)), nm = E >= 0 && E < 5 * PN_SEA ? VP_SEASONS[22 + si][0] : "The Firstborn Pantheon";',
    'si = Math.min(PN_TWO.length, Math.floor(Math.max(0, E) / PN_SEA)), nm = E >= 0 && si < 5 ? VP_SEASONS[22 + si][0] : E >= 0 && E < (PN_TWO.length + 1) * PN_SEA ? PN_XSEA[si - 5] : "The Firstborn Pantheon";')
rep("<h3>The nine</h3>", "<h3>The eleven</h3>")
rep('["Ifryx", 113]].', '["Ifryx", 113], ["Nivalor", 141], ["Vorakh", 169]].')
rep('PN_DEF.map(D => ["px_" + D.k,', 'PN_DEF.filter(D => D.k !== "niv" && D.k !== "vor").map(D => ["px_" + D.k,')
a = "Object.assign(BOSS_GLB, PN_GLB); for (const k in PN_GLB) { delete BOSS_GLB[k]; delete PN_GLB[k]; } /* v928 the Titans on their sculpts (tools/sculpt/pn_*.py) */\n"
rep(a, a + js("p1004_titans.js") + js("p1005_moves.js"))
open(p, "w", encoding="utf-8").write(s); print("ok")
