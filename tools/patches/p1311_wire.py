"""v1311 SET EFFECTS THAT REACT TO THE BATTLE AND THE WHOLE FLEET IN THE SET'S LOOK (st3_battle.js, needs st1_setfx.js). The flagship's set
effect flares when its guns fire, ripples over its shield where stray fire lands and burns brighter and more detailed the more of the enemy
your side destroys in that fight (slow ramps, no flashes, no swelling). The squadrons a flagship leads wear a light version of its look
(etched tint, a thin element edge, a few motes), drawn in one batch per ship type, capped, off on weak devices / low effects / calm mode.
Visual only. Wraps drawBattleFlags, hfxOver, ascBat, sfxDraw2 and sfxSetU from its own module, so other patches' wrappers combine."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1311;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/st3_battle.js").read() + mk)
open(p, "w").write(s); print("p1311 ok")
