"""v1325 battles (owner: "in battle simulations can we shrink the bezels to maximize the battle and also when units get destroyed can we
stop the fleet from resizing and cluttering ... ships anchored in formations with clean salvos and high destruction effects and feeling").
bt1_anchor.js: every fleet formation (one per ship type and side, in every fight type) gets a fixed slot from the starting fleets, once,
while the fleets settle out of sight: each side its own half (left/right on wide screens, top/bottom in portrait), small hulls in front,
capitals behind, clear of bosses, giants, the Cube corner and the buttons, with a minimum spacing and one size for the whole fight; after
every other layout pass each squadron is put back on its slot at its fixed size, so nothing slides, shrinks or bunches as ships die.
Slimmer see-through HUD panels, playback bar and Back button; the field now runs from just under the top panel to just above the
playback bar (was a fixed 14%..79% of the screen). Battle canvases at the real device pixel ratio within a pixel budget (iPhone/iPad and
weak devices unchanged; the frame-time fallback still steps down), high-quality image smoothing. A destroyed hull breaks into three pieces
of its own art that drift from its slot, glow at the cuts and cool, with a shockwave ring, embers and a small shake (capital ships keep
their wreck and chain of blasts). Less haze over the far ships and less dust. World and super bosses on a squarish portrait screen (Fold) are capped by the screen
height as well as its width (they covered the whole field).
v1325b (owner: "Finish up and release all"): stations (the Carcinid nest, Mimic hives) and the Titans are drawn at a size that fits the
field and stand in their own side's half (the Titans' own fit made them fill a phone's width and most of a Fold, over the fleet); giants
(a Hive Leviathan, a beast) are drawn no larger than their half allows, with a clear gap before the other side's front row; alien hulls
that draw wider than their slot are stepped down once; and on each beat a side's formations fire front row first, then the rows behind,
a moment apart (when the shots leave only: the volley, its target and its hits are the simulation's). The simulation and results are
unchanged."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1325;", s); assert k == 1
rep("const top0 = fy ? Math.max(H * .14, b.vb[0] + fm) : H * .14, bot0 = fy ? Math.max(top0 + H * .25, Math.min(H * .79, b.vb[1] - fm)) : H * .79",
    "const tF25 = bt25T(), bF25 = bt25B(), top0 = fy ? Math.max(H * tF25, b.vb[0] + fm) : H * tF25, bot0 = fy ? Math.max(top0 + H * .25, Math.min(H * bF25, b.vb[1] - fm)) : H * bF25 /* v1325 the field reaches the slimmer HUD */")
rep('ctx.fillStyle = "rgba(9,20,38,.2)"', 'ctx.fillStyle = "rgba(9,20,38,.09)" /* v1325 less haze */')
rep("ctx.globalAlpha = .55; ctx.drawImage(b.dustL", "ctx.globalAlpha = .34; ctx.drawImage(b.dustL")
# a world or super boss on a squarish portrait screen (a Fold) was sized from the width only and covered the whole field: capped by the height too
rep("tl ? 1e9 : Math.min(H * 1.3, typeof bot", "tl ? H * .46 /* v1325 */ : Math.min(H * 1.3, typeof bot", 2)
# v1325b stations (the Carcinid nest, Mimic hives) and the Titans drawn at a size that fits the field, their footprint to match
rep('Lr = (MIM_STA[q.k] ? W * MIM_STA[q.k] : q.role === "station" ? W * .24 * clamp(zs, .6, 1.25) : bTurL(W, zs)) * (b.anb ? .55 : 1);',
    'Lr = (MIM_STA[q.k] ? W * MIM_STA[q.k] : q.role === "station" ? W * .24 * clamp(zs, .6, 1.25) : bTurL(W, zs)) * (b.anb ? .55 : 1) * (q.role === "station" ? bt26StaK(b, q, W, H, bot - top, zs) : 1) /* v1325b */;')
rep('if (q.role === "station") { const m = MIM_STA[q.k] ? MIM_STA[q.k] / .24 : 1;', 'if (q.role === "station") { const m = (MIM_STA[q.k] ? MIM_STA[q.k] / .24 : 1) * bt26StaK(b, q, W, H, bot - top, zs) /* v1325b */;')
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/bt1_anchor.js").read() + mk)
open(p, "w").write(s); print("p1325 ok")
