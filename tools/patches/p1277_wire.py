"""v1277 the Cube Destroyer always anchors in the bottom-left corner (owner: "Cube destroyer at the top left of the screen should be
anchored in bottom left corner"). It used to take the rear corner of its own side, so on the defending side it sat top-left."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1277;", s); assert k == 1
rep("const n = cnt[q.side]++, low = q.side === \"a\", left = n % 2 === 0, tx = left ? x0 + rx * .9 : x1 - rx * .9, ty = low ? y1 - ry * .95 : y0 + ry * .9;",
    "const n = cnt.all = (cnt.all || 0) + 1, left = n % 2 === 1, tx = left ? x0 + rx * .9 : x1 - rx * .9, ty = y1 - ry * .95; /* v1277 always the bottom corners, the first one bottom-left */")
rep("if (F.vert) { scr[i].x = W * .13; scr[i].y = G2.front > 0 ? bot - fh * .08 : top + fh * .08; } else { scr[i].y = bot - fh * .1; scr[i].x = G2.front > 0 ? W * .9 : W * .1; }",
    "if (F.vert) { scr[i].x = W * .13; scr[i].y = bot - fh * .08; } else { scr[i].y = bot - fh * .1; scr[i].x = W * .1; } /* v1277 bottom-left */")
rep('Bs.push({ x: p.x, y: p.y, rx: rx * .85, ry: ry * .85, side: "*" })', 'Bs.push({ x: p.x, y: p.y, rx: rx * 1.02, ry: ry * 1.02, side: "*" }) /* v1277 neighbours keep clear of the whole Cube */')
rep("if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb : top + fh * .04, y1 = G2.front > 0 ? bot - fh * .035 : top + fh * (1 - nb); sx = W * .07 + u * W * .86;",
    "const cdH = G2.cdH != null ? G2.cdH : (G2.cdH = Q.some(q => q.k === \"worldbreaker\") ? 1 : 0); /* v1277 the corner the Cube holds is kept clear */\n          if (F.vert) { const y0 = G2.front > 0 ? top + fh * nb : top + fh * .04, y1 = G2.front > 0 ? bot - fh * .035 : top + fh * (1 - nb); sx = cdH && G2.front > 0 ? W * .36 + u * W * .58 : W * .07 + u * W * .86;")
rep("sy = top + fh * .1 + u * fh * .8; sx = G2.front > 0 ? x0 + v * (x1 - x0) : x1 - v * (x1 - x0); }",
    "sy = cdH && G2.front < 0 ? top + fh * .08 + u * fh * .52 : top + fh * .1 + u * fh * .8; sx = G2.front > 0 ? x0 + v * (x1 - x0) : x1 - v * (x1 - x0); }")
open(p, "w").write(s); print("p1277 ok")
