"""v907: a week-by-week map arc for every remaining season: the four Aetherion saga seasons (cycles 10-13) and the five Pantheon seasons
(22-26); the owner can preview each in the Battle Lab. Every season now changes the map: the prologue, the classic year, the Choir, the
Aetherion saga, Anima (its own eight weeks) and the Pantheon."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 906;", "const GAME_V = 907;")
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p907_arc.js").rstrip("\n") + "\nfor (const c of [22, 23, 24, 25, 26]) MARC[c].on = st => !!st.prev || pnFlag(); /* behind the Pantheon's switch */\nfor (const c of [10, 11, 12, 13, 22, 23, 24, 25, 26]) { const tk = MARC[c].tick; MARC[c].tick = (W, A, st, t, T) => { tk(W, A, st, t, T); for (const o of A.grp.children) if (o.isSprite || o.isMesh) { o.material.opacity = Math.min(1, o.material.opacity * 1.6); if (o.isSprite) o.scale.multiplyScalar(1.4); } }; } /* bright enough to see from the whole-galaxy view */\nObject.assign(ARC_NAMES, { 10: \"The First Contamination\", 11: \"The Living Station\", 12: \"The Planet That Awoke\", 13: \"The First Aperture\", 22: \"The Firstborn Wake\", 23: \"Season of Aurelion\", 24: \"Season of Shivara\", 25: \"Season of Quetzalcoatl\", 26: \"Judgment of the Firstborn\" });\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
