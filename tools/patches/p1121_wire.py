"""v1121 THE BATTLE SCREEN, steady and sharp (owner: "they start far back then close then adjust to the right size", "why are the ships so
small why are there so many overlapping", "fix things from disappearing when switching back and forth from high and low FX", "why does
everything look less sharp and more grainy in FX high?"):
* no opening zoom: the cinematic director no longer cuts in on each fleet while the VS card shows; the battle opens on its wide frame.
* no visible resizing: the formations settle (size, spacing, field margins) out of sight in the first moments, then the fleets fade in at
  their final size; the shrink-to-clear step that used to play out over the first seconds now happens before the first visible frame.
* wide screens: overlapping formations are pushed apart along whichever direction has room (measured against the field's own width and
  height), so a wide, short field spreads its squadrons across the width instead of piling them into one strip and shrinking them.
* FX hi no longer darkens the field: the vignette was a circle sized from the short side, so on a wide screen it laid a half-black veil
  over everything but a small spot in the middle (ships near the sides all but vanished when FX hi came on). It is now a soft ellipse that
  only touches the corners, the same strength on every screen shape.
* no film grain: the moving noise layer of the cinematic look is gone (it was the grain in FX hi).
* resolution: the automatic quality step-down no longer runs while the battle is still loading (loading stalls read as a slow device and
  dropped the resolution for the whole fight), and once frames are fast again the resolution climbs back to where it started.
* short landscape screens (a phone on its side, a short browser window): the two fleet panels shrink to the name and strength bar, so
  the battle gets most of the screen.
* the Void Exchange tile in the Commander menu is a full-width tile of its own.
GAME_V 1121."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1121;", s); assert k == 1

rep('if (b.intro > 0) { if (!C.o1) { C.o1 = 1; shot(ctr("a"), 1.35, 1400, "open"); } else if (!C.o2) { C.o2 = 1; shot(ctr("d"), 1.35, 1400, "open"); } return; }',
    'if (b.intro > 0) return; /* v1121 no opening zoom on each fleet */')
rep('ctx.globalAlpha = .045; ctx.globalCompositeOperation = "overlay";', 'ctx.globalAlpha = 0; /* v1121 no film grain */ ctx.globalCompositeOperation = "overlay";')
rep('const pat = ctx.createPattern(CINE_GR, "repeat");', 'if (!ctx.globalAlpha) { ctx.restore(); return; } const pat = ctx.createPattern(CINE_GR, "repeat");')
rep('g = x.createRadialGradient(gw / 2, gh * .48, Math.min(gw, gh) * .32, gw / 2, gh * .48, Math.max(gw, gh) * .75); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.55)"); x.fillStyle = g; x.fillRect(0, 0, gw, gh);',
    '/* v1121 an ellipse that fits the field on every screen shape, only the corners darkened */ x.save(); x.translate(gw / 2, gh * .5); x.scale(gw / 2, gh / 2); g = x.createRadialGradient(0, 0, .62, 0, 0, 1.42); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.55, "rgba(0,0,0,.14)"); g.addColorStop(1, "rgba(0,0,0,.36)"); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore();')
rep('if (ox * (W < H ? 1.25 : .8) < oy)', 'if (ox / Math.max(1, x1 - x0) * (W < H ? 1.25 : 1) < oy / Math.max(1, y1 - y0)) /* v1121 push along the direction with room */')
rep('if (Z[sd] > 200) { Z[sd] = 0;', 'if (Z[sd] > (b.setl ? 200 : 0)) { Z[sd] = 0; b.dnF = b.stF || 0; /* v1121 before the fleets show, every frame */')
rep('const ease = reduced ? 1 : Math.min(1, real / 380);',
    'if (!b.setl) { b.stF = (b.stF || 0) + 1; if (b.st0 == null) b.st0 = t; const hid = [cv, b.gl && b.gl.o && b.gl.o.c].filter(Boolean); if ((b.stF > 14 && b.stF - (b.dnF || 0) > 8) || b.stF > 150 || t - b.st0 > 5000) { b.setl = 1; for (const c of hid) try { c.style.transition = "opacity .5s ease"; c.style.opacity = ""; } catch (e) {} } else for (const c of hid) try { if (c.style.opacity !== "0") c.style.opacity = "0"; } catch (e) {} } /* v1121 the fleets settle out of sight, then fade in at their final size */\n    const ease = reduced || !b.setl ? 1 : Math.min(1, real / 380);')
rep('mke = reduced ? 1 : Math.min(1, real / 600);', 'mke = reduced || !b.setl ? 1 : Math.min(1, real / 600);')
rep('if (b.fc > 8 && b.fms > 800 && b.ft > 19 && (b.tier < 2 || (b.simT || 0) < 8))', 'if (b.fc > 8 && b.fms > 800 && b.ft > 19 && !(b.intro > 0) && !(typeof ART_Q !== "undefined" && ART_Q.length) && (b.tier < 2 || (b.simT || 0) < 8))')
rep('if (b.tier > (MOBILE ? 1 : 0)) b.tier--;', 'if (b.tier > (MOBILE ? 1 : 0)) b.tier--; else if (b.qs0 && b.qs < b.qs0) b.qs = Math.min(b.qs0, b.qs + .25); /* v1121 the resolution climbs back */')
rep('(b.Q.length > 24 ? 1.5 : 2)); /* v1039 */', '(b.Q.length > 24 ? 1.5 : 2)); if (!b.qs0) b.qs0 = b.qs; /* v1039 */')
rep('const A = P[a], C = P[c], dx = C.x - A.x, dy = C.y - A.y, ox = A.rx + C.rx - Math.abs(dx), oy = A.ry + C.ry - Math.abs(dy);', 'const A = P[a], C = P[c], dx = C.x - A.x, dy = C.y - A.y, ox = (A.rx + C.rx) * 1.12 - Math.abs(dx), oy = (A.ry + C.ry) * 1.08 - Math.abs(dy); /* v1121 the push clears the same margin the overlap check uses */')
rep('const ox = (A.rx + C.rx) * 1.15 - Math.abs(C.x - A.x), oy = (A.ry + C.ry) * 1.1 - Math.abs(C.y - A.y);', 'const ox = (A.rx + C.rx) * 1.04 - Math.abs(C.x - A.x), oy = (A.ry + C.ry) * 1.02 - Math.abs(C.y - A.y);')
rep('half = W * .88 * (bot - top) * .5 * (busy ? .68 : .66)', 'half = W * .88 * (bot - top) * .5 * (busy ? .68 : .66) * (W > H * 1.6 ? 1.45 : 1) /* v1121 wide screens: bigger ships, spread across the width */')
rep('Math.sqrt((W * .88 * (bot - top)) * (busy ? .6 : .58) / A0)', 'Math.sqrt((W * .88 * (bot - top)) * (busy ? .6 : .58) * (W > H * 1.6 ? 1.45 : 1) / A0)')
rep('if (sy > 1 && sy < wy) { const k = Math.min(1.5, wy / sy);', 'if (sy > 1 && sy < wy) { const k = Math.min(W > H * 1.6 ? 2.6 : 1.5, wy / sy); /* v1121 wide screens use the field\'s height too */')
rep('for (const p of pp) p.y = cy0 + (p.y - cy0) * k; } } }', 'const cyT = W > H * 1.6 ? (y0 + y1) / 2 : cy0; for (const p of pp) p.y = cyT + (p.y - cy0) * k; } } } /* v1121 centred in the field */')
# the Exchange tile: full width
rep('<button class="ctile" style="--c:#5ff0ff" data-act="xcOpen"><span class="ctic xcic">₵</span><b>Void Exchange</b>', '<button class="ctile xctile" style="--c:#5ff0ff" data-act="xcOpen"><span class="ctic xcic">₵</span><b>Void Exchange</b>')
s = s.replace("</head>", "<style>.ctile.xctile{grid-column:1/-1;min-height:84px;background:radial-gradient(120% 140% at 0% 0%,rgba(95,240,255,.16),transparent 60%),linear-gradient(120deg,rgba(12,30,44,.95),rgba(30,16,52,.95));border-color:rgba(95,240,255,.45)}.ctile.xctile b{font-size:17px;letter-spacing:.02em}.ctile.xctile::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(160,250,255,.10) 50%,transparent 65%);transform:translateX(-100%);animation:xcSheen 6s ease-in-out infinite;pointer-events:none}@keyframes xcSheen{0%,70%{transform:translateX(-100%)}100%{transform:translateX(100%)}}@media (prefers-reduced-motion:reduce){.ctile.xctile::after{animation:none}}@media (orientation:landscape) and (max-height:600px){#battle .bh-st,#battle .bh-ros{display:none!important}#battle .bhud.top,#battle .bhud.bot{min-height:0;padding-top:calc(5px + env(safe-area-inset-top,0px));padding-bottom:calc(5px + env(safe-area-inset-bottom,0px))}}</style></head>", 1)
open(p, "w", encoding="utf-8").write(s); print("ok v1121")
