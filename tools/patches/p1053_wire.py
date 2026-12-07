"""v1053: in a fight with a boss, the boss is by far the biggest thing on the field (owner: "the cube should be the biggest thing in this
fight by far ... fix this across platforms"). The Super Cube (and the Omega Cube) were drawn inside the same box as the other world
bosses, which left the Cube itself smaller than a player's Cube Destroyer. Now the Cube's box is larger, and while any boss is on the
field the other side's ships are held smaller: a Cube Destroyer to about a quarter of the field's height, other hulls to about a third."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1053;", s); assert k == 1
# the Cube's 3D render sits small inside its box (its camera frames it with room to spare): drawn up so the Cube stands about seven tenths
# of the field's height, like a super boss, and kept below the top panel
rep("if (SA) { const hx = SA.width > aw * 1.2 ? wbHdCtx(ctx, t) : null; if (hx) hx.drawImage(SA, -aw / 2, -ah / 2, aw, ah); else ctx.drawImage(SA, -aw / 2, -ah / 2, aw, ah); }",
    "if (SA) { const fh = bot - top, mS = wbk === \"scb\" || wbk === \"omg\" ? clamp(fh * (tl ? .52 : .84) / Math.max(1, ah * .4), 1, 3.6) : 1, dy = mS > 1 ? Math.max(0, top + ah * mS * .2 + fh * .02 - cy) : 0, hx = SA.width > aw * 1.2 ? wbHdCtx(ctx, t) : null; /* v1053 the Cube as big as a super boss */"
    " if (hx) hx.drawImage(SA, -aw * mS / 2, -ah * mS / 2 + dy, aw * mS, ah * mS); else ctx.drawImage(SA, -aw * mS / 2, -ah * mS / 2 + dy, aw * mS, ah * mS); }")
rep("L = Math.min(L, fh * (DRAWK[k] > 2.5 || MON[k] ? .5 : .85));",
    "L = Math.min(L, fh * (bFitL.sb ? (DRAWK[k] > 2.5 || MON[k] ? .26 : .42) : (DRAWK[k] > 2.5 || MON[k] ? .5 : .85))); /* v1053 held smaller beside a boss */")
rep("bFitL.H = bot - top; /* v1051 */", "bFitL.H = bot - top; bFitL.sb = !!b.superSide; /* v1051, v1053 */")
open(p, "w", encoding="utf-8").write(s); print("ok")
