"""v1321 sharp flagship (hd1_sharp.js). Owner: "the flagship still look a touch messy, can we clean them up to look sharper and even
cleaner and higher resolution. All the effects and etc should be clean and not fuzzy or grainy highly dynamic". The Locker's turning
flagship, its gun overlay and the Flagship tab / Set Book hero effect render at the screen's own density (were 2x everywhere, stretched
1.31x on a 2.625x phone) inside a pixel budget with a frame-time governor; v1320's clean pass gets a 1-1.3 px rim with a ~4 px glow on
the solid hull only (was a ~13 px fringe that also traced the engine haze), clean seams, crisp sparkle discs instead of 1 px specks, a
mip-mapped hull picture, and two slow light sweeps along the seams and rim; the battle draws the flagship from a high-quality mip (was
squeezed 3.9x with low smoothing) and dims its fuzzy halo while a set's rim edges it; the flagship portrait's bloom is one tight glow;
the Locker hull takes full anisotropic filtering, smaller glow sprites, 3D engine plumes with a clean flicker and a touch more light;
the map's rim skin plate lines are anti-aliased. Every capability and weak-device fallback kept."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1321;", s); assert k == 1
# the Locker's turning flagship: native density (pixel budget), a little more light on the hull
rep("""  const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  S.renderer.setSize(W, H, false);""", """  const dp = hdLkDp(r.width, r.height), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  S.renderer.setSize(W, H, false);""")
rep("S.renderer.toneMappingExposure = .72; try { S.renderer.render(S.scene, S.camera); }", "S.renderer.toneMappingExposure = HD.lx; try { S.renderer.render(S.scene, S.camera); }")
# its gun overlay at the same density
rep("""    const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    const L = LKFS.m,""", """    const dp = hdDp(), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const x = cv.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    const L = LKFS.m,""")
# the Flagship tab / Set Book hero effect canvas
rep("function fsFxFrame(cv, t) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H) return; const dpr = Math.min(2, window.devicePixelRatio || 1);",
    "function fsFxFrame(cv, t) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H) return; const dpr = hdDp();")
# the battle: the flagship from a high-quality mip; its soft halo lower while a set's rim edges it
rep("ctx.translate(x, y); ctx.scale(fsc, 1); ctx.rotate(Math.sin(t * .0007 + e.col) * .012); ctx.drawImage(art, -L0, -L0 / 2, L0 * 2, L0);",
    "ctx.translate(x, y); ctx.scale(fsc, 1); ctx.rotate(Math.sin(t * .0007 + e.col) * .012); hdFlagDraw(ctx, art, L0);")
rep("ctx.globalAlpha = (.3 + .14 * pul) * fade; ctx.drawImage(glowSprite(e.rgba), x - L0 * 1.25", "ctx.globalAlpha = (.3 + .14 * pul) * fade * (e.sfx && sfxTier(e.sfx) >= 4 ? .45 : 1); ctx.drawImage(glowSprite(e.rgba), x - L0 * 1.25")
# the hero pictures (Flagship tab, Set Book preview, the mastery stage) encode the portrait at WebP .97 (.85 added visible block noise; Safari falls back to PNG)
rep('FS_ART[fac] = c.toDataURL("image/webp", .85);', 'FS_ART[fac] = c.toDataURL("image/webp", .97);')
rep('(LT.pvArt = [c, c.toDataURL("image/webp", .85)])[1]', '(LT.pvArt = [c, c.toDataURL("image/webp", .97)])[1]')
rep('return c && c.toDataURL ? c.toDataURL("image/webp", .85) : null;', 'return c && c.toDataURL ? c.toDataURL("image/webp", .97) : null;')
# the fleet's set edges turn with their hulls (they lay flat while the hulls banked, so the edge sat beside each ship)
rep("        ctx.translate(sx, sy); ctx.scale(r.face, 1);\n        if (tier >= 4)", "        ctx.translate(sx, sy); const ba3 = hdBank(b, r, t, j); ctx.rotate(ba3); ctx.scale(r.face, 1);\n        if (tier >= 4)")
rep("        ctx.scale(r.face, 1); ctx.translate(-sx, -sy); }", "        ctx.scale(r.face, 1); ctx.rotate(-ba3); ctx.translate(-sx, -sy); }")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/hd1_sharp.js").read() + mk)
open(p, "w").write(s); print("p1321 ok")
