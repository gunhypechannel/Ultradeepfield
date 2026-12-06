"""v1042: battle polish from the full battle audit (every boss, PC and phone)."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1042;", s); assert k == 1
# 1. the super boss's little health bar was drawn at a fixed share of its old size: with the grander bosses (v1039) it cut straight across
#    the boss's body as a flat coloured line. The panel above already shows its hull and integrity, so the bar is gone from the field.
rep('ctx.save(); ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(cx - Lc * .4, cy + Lc * .36, Lc * .8, 6 * d); ctx.fillStyle = wbk ? (WB[wbk] || SBW[wbk] || { col: wbk === "omg" || wbk === "scb" ? "#5dff7a" : "#c890ff" }).col : "#5dff6a"; ctx.fillRect(cx - Lc * .4, cy + Lc * .36, Lc * .8 * clamp(hp, 0, 1), 6 * d); ctx.restore(); ctx.globalAlpha = 1; return; }',
    'ctx.globalAlpha = 1; return; } /* v1042 no health bar across the boss: the panel shows it */')
# 2. a world boss or super boss always fits its picture: it was centred anywhere between 22% and 78% across, so a wide boss (the Iron Tyrant,
#    Vaelthar's wings) ran off the side, and on a wide screen it was drawn taller than the field, so crowns and halos were cut off at the
#    top. Now its size is capped by the field's height as well as its width, and its centre is placed so the whole of it stays on screen.
rep("tx = b.r.wb && W < H ? W / 2 : clamp(mx, W * .22, W * .78), ty = clamp(my, H * .28, H * .72);",
    "[tx, ty] = (b.r.wb || b.r.sbk || b.r.omega) ? wbFitC(b, W, H, mx, my) : [b.r.wb && W < H ? W / 2 : clamp(mx, W * .22, W * .78), clamp(my, H * .28, H * .72)];")
rep("const mx = use.reduce((a, i) => a + scr[i].x, 0) / use.length, my = use.reduce((a, i) => a + scr[i].y, 0) / use.length, [tx",
    "const mx = use.reduce((a, i) => a + scr[i].x, 0) / use.length, my = use.reduce((a, i) => a + scr[i].y, 0) / use.length; let tx, ty; [tx")
rep("aw = Math.min(Lc * 2.6 * big, W * (big > 1 ? 1.15 : .96)), ah = tl ? aw * .85 : aw / 2;",
    "aw = Math.min(Lc * 2.6 * big, W * (big > 1 ? 1.15 : .96), tl ? 1e9 : H * 1.3 * (big > 1 ? 1.08 : 1)), ah = tl ? aw * .85 : aw / 2; /* v1042 never taller than the field */")
a = "function drawBattle("
rep(a, """/* v1042 where a world boss or super boss sits so that all of it is on screen */
function wbFitC(b, W, H, mx, my) { const wbk = b.r.wb || b.r.sbk || (b.r.omega ? "omg" : "scb"), big = wbk === "omg" ? 1.35 : wbk === "vae" ? 1.2 : wbk === "khz" || wbk === "med" ? 1.25 : 1, Lc = Math.min(W, H) * .62, tl = H > W * 1.1;
  const aw = Math.min(Lc * 2.6 * big, W * (big > 1 ? 1.15 : .96), tl ? 1e9 : H * 1.3 * (big > 1 ? 1.08 : 1)), ah = tl ? aw * .85 : aw / 2;
  const x = W < H || aw > W * .6 ? W / 2 : clamp(mx, aw / 2 + W * .02, W - aw / 2 - W * .02), y0 = Math.min(ah * (wbk === "omg" ? .62 : .5) + H * .03, H / 2), y1 = Math.max(H - ah * .5, H / 2);
  return [x, clamp(my, y0, Math.min(y1, H * .72))]; }
""" + a)
# 3. on a wide screen the Titans stood taller than the field and their heads, horns and crowns were cut off at the top
rep('Lh = Hd * (Hd > Wd ? .88 : 1.08) * (', 'Lh = Hd * (Hd > Wd ? .88 : .86) * (')
open(p, "w", encoding="utf-8").write(s); print("ok")
