"""v948: in a Titan fight the camera glides back to the wide shot 2.5 s after the player lets go (a swipe or pinch had parked it in a corner for the rest of the fight)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 947;", "const GAME_V = 948;")
# owner, again with Solarion and Vespera in a corner on the Fold after v947: "they should be neatly proportioned at the top with the fleet
# firing at them? Why is it messing up?" The free camera: any one-finger drag on the battle pans it (even unzoomed, even a touch meant to
# scroll the page) and a pinch zooms it to 3.5x, and it never came back. In a Titan fight it now eases back to the wide shot 2.5 s after
# the last touch, so the player can still look around but the Titan always returns to its place at the top.
rep('  if (vw.mode === "auto") { if (b.cine) try { cineDirect(b, t, T, W, H); } catch (e) {} /* v678 the director */',
    '  if (vw.mode === "free" && b.pnTF && performance.now() - (vw.lt || 0) > 2500) { vw.mode = "auto"; try { battleCtl(); } catch (e) {} } /* v948 a Titan fight comes back to the wide shot */\n'
    '  if (vw.mode === "auto") { if (b.cine) try { cineDirect(b, t, T, W, H); } catch (e) {} /* v678 the director */')
rep('  cv.addEventListener("pointerdown", e => { if (e.isPrimary) pts.clear();',
    '  const touched = () => { if (battle && battle.vw) battle.vw.lt = performance.now(); }; /* v948 the last touch */ ["pointerdown", "pointermove", "wheel"].forEach(ev => cv.addEventListener(ev, touched, { passive: true }));\n'
    '  cv.addEventListener("pointerdown", e => { if (e.isPrimary) pts.clear();')
open(p, "w", encoding="utf-8").write(s); print("ok")
