"""v1142 bosses on a computer (owner: "on pc orbital devourer still small and cube destroyer shrunk in battle").
* On a wide screen the fleets are drawn larger (v1121), so a world or super boss looked small beside them: every world and super boss is
  now drawn a quarter larger on a wide screen (the Super Cube and Omega Cube keep their own sizing, which already fills the field).
* The Cube Destroyer is drawn a third larger on a wide screen (it had become no bigger than a battleship stack there), and its size (and
  any boss-sized unit's) no longer follows its depth in the formation, so it can't change during a fight.
GAME_V 1142."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1142;", s); assert k == 1
rep('wbk === "dev" || wbk === "tyr" ? (tl ? 1.45 : 1.3) /* v1124 */ : 1, dy = mS > 1',
    'wbk === "dev" || wbk === "tyr" ? (tl ? 1.45 : 1.3) /* v1124 */ : 1) * (wbk !== "scb" && wbk !== "omg" && innerWidth > innerHeight * 1.4 ? 1.25 : 1) /* v1142 bigger beside the fleets on a wide screen */, dy = mS > 1')
rep('if (SA) { const fh = bot - top, mS = wbk === "scb"', 'if (SA) { const fh = bot - top, mS = (wbk === "scb"')
rep('s: fitOf(Q[i].side) * (.66 + .54 * b.z[i]) * wdk }));', 's: fitOf(Q[i].side) * (.66 + .54 * (Q[i].k === "worldbreaker" || BOSSK[Q[i].k] ? ((b.zL || (b.zL = {}))[i] != null ? b.zL[i] : (b.zL[i] = b.z[i])) : b.z[i])) * wdk * (Q[i].k === "worldbreaker" && W > H * 1.4 ? 1.35 : 1) })); /* v1142 a giant keeps its size; the Cube Destroyer stands larger on a wide screen */')
open(p, "w", encoding="utf-8").write(s)
print("p1142 ok")
