"""v1312 TITAN AND WORLD-BOSS SPECIAL MOVES (st4_titan.js, needs st1_setfx.js and st3_battle.js). A flagship wearing all 8 pieces of a
Titan's or a world boss's set performs that boss's special move once per battle: a slow 2.8 s cinematic in the boss's style and colours,
named after its own ability (23 sets, 23 moves). Cinematic only (no effect on the sim or the result; music untouched), tap to skip, not
shown in calm mode, low effects or on weak devices. The Flagship tab's set ladder names the move. Wraps drawFlagShots and stmCardHTML."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1312;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/st4_titan.js").read() + mk)
open(p, "w").write(s); print("p1312 ok")
