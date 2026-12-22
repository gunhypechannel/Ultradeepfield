"""v1282 Vanity Caches open (owner: "Where do void caches and astral caches go? They should open right away").
The cache button only checked buyArmed() and never armed it, so every tap said "Tap again" and nothing opened.
Now the first tap arms (button reads "Open ◆N"), the second opens it at once and shows the cosmetic in the preview.
"""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep('if (!buyArmed("xrc" + d.k)) { toast(`Tap again to open a ${C0[1]} for ◆${C0[2]}.`, "info"); renderSheet(); return; }',
    'if (!buyArmed("xrc" + d.k)) { G.buyArm = { k: "xrc" + d.k, t: Date.now() }; toast(`Tap again to open a ${C0[1]} for ◆${C0[2]}.`, "info"); renderSheet(); setTimeout(() => { if (G.buyArm && G.buyArm.k === "xrc" + d.k && !buyArmed("xrc" + d.k)) { G.buyArm = null; if (sheet) renderSheet(); } }, 8100); return; } G.buyArm = null;')
rep('data-act="xrCache" data-k="${k}" ${SHW.bal >= c ? "" : "disabled"}>◆${c}</button>',
    'data-act="xrCache" data-k="${k}" ${SHW.bal >= c ? "" : "disabled"}>${buyArmed("xrc" + k) ? "Open " : ""}◆${c}</button>')
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1282;", s); assert k == 1
open(p, "w").write(s); print("p1282 ok")
