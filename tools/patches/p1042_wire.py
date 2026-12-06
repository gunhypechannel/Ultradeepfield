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
open(p, "w", encoding="utf-8").write(s); print("ok")
