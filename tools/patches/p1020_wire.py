"""v1020 Quetzalcoatl: the face, the light and the sound of the storm (p1020_qtzface.js; the puppets rebuilt with the new face)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1019;", "const GAME_V = 1020;")
# an arc between his coils lights the scales beside it; the strike lights his head
rep("bolt(S[i][0], S[i][1], S[j][0], S[j][1], sp * (1 + E), 160 + R() * 160, 1);", "bolt(S[i][0], S[i][1], S[j][0], S[j][1], sp * (1 + E), 160 + R() * 160, 1); QZ2.lit = { i: R() < .5 ? i : j, t: performance.now(), k: 1 };")
rep('QZ2.ev.push({ kind: "hit", x: tg[0], y: tg[1], t0: t + 60, life: 1600 });', 'QZ2.ev.push({ kind: "hit", x: tg[0], y: tg[1], t0: t + 60, life: 1600 }); QZ2.lit = { i: S.length - 1, t: performance.now(), k: 2 }; try { const Mf = ctx.getTransform(); rsBlastHit(b, Mf.a * tg[0] + Mf.c * tg[1] + Mf.e, Mf.b * tg[0] + Mf.d * tg[1] + Mf.f, t + 60, 2); } catch (e) {}')
# every bolt: a thicker hot channel near its root, and a violet afterglow for a moment after it fades
rep("""    const a = qzFlick(e, u); if (a <= 0) continue;
    for (const s of e.S) { ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1]));""",
"""    if (u > .8) { const ag = Math.max(0, Math.min(1, (1.3 - u) / .5)) * .3; if (ag > 0) { ctx.globalAlpha = ag; ctx.strokeStyle = ab ? "rgba(200,90,255,1)" : "rgba(150,110,255,1)"; for (const s of e.S) { ctx.lineWidth = s.w * 2.6; ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1])); ctx.stroke(); } } }   /* v1020 the afterglow */
    const a = qzFlick(e, u); if (a <= 0) continue;
    { const s = e.S[0], n2 = Math.max(2, Math.ceil(s.P.length * .45)); ctx.globalAlpha = a * .9; ctx.strokeStyle = C.core; ctx.lineWidth = s.w * 1.25; ctx.beginPath(); for (let m = 0; m < n2; m++) ctx[m ? "lineTo" : "moveTo"](s.P[m][0], s.P[m][1]); ctx.stroke(); }   /* v1020 the hot root of the channel */
    for (const s of e.S) { ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1]));""")
# the Cube Destroyer anchored in a corner of the screen in every battle (owner: "in all titan and boss battles player battles etc, please make
# sure the cube destroyer is anchored to either corner of their screen"): its own side's rear edge, at the corner nearer where it starts
rep("""      if (ca.v) { const down = ca.e; p.y = down ? y1 - p.ry * 1.05 : y0 + p.ry * .6; p.x = clamp(ca.x, x0 + p.rx * .8, x1 - p.rx * .8); }
      else { const left = ca.e; p.x = left ? x0 + p.rx * .8 : x1 - p.rx * .8; p.y = clamp(ca.y, y0 + p.ry * .6, y1 - p.ry * 1.05); } p.w = .03; }""",
"""      if (ca.cr == null) ca.cr = ca.v ? (ca.x < (x0 + x1) / 2 ? 0 : 1) : (ca.y < (y0 + y1) / 2 ? 0 : 1);   /* v1020 the corner: chosen once */
      if (ca.v) { const down = ca.e; p.y = down ? y1 - p.ry * 1.05 : y0 + p.ry * .6; p.x = ca.cr ? x1 - p.rx * .8 : x0 + p.rx * .8; }
      else { const left = ca.e; p.x = left ? x0 + p.rx * .8 : x1 - p.rx * .8; p.y = ca.cr ? y1 - p.ry * 1.05 : y0 + p.ry * .6; } p.w = .03; }""")
# every ship's own reactive shield in every fight, low effects too (owner: "for any and all fights and battles our ships should have their
# own reactive shields"): the v603 barrier (hex cells flaring from the hit, ripples, the shatter) was switched off in low effects, where only
# a thin ring flashed; now it runs there too, one live flare per formation so phones keep their speed
rep("function rs603Hit(b, i, x, y, sx, sy, crit, big, t) { try { if (b.lowFx) return; const L = b.rs603 || (b.rs603 = []);", "function rs603Hit(b, i, x, y, sx, sy, crit, big, t) { try { const L = b.rs603 || (b.rs603 = []);")
rep("const cap = b.Q.length > 60 ? 10 : 36;", "const cap = b.lowFx ? (b.Q.length > 60 ? 6 : 14) : b.Q.length > 60 ? 10 : 36;")
rep("function rs603Draw(ctx, b, t, d, W, H, pos) { if (b.lowFx) { b.rs603 = []; return; }", "function rs603Draw(ctx, b, t, d, W, H, pos) {")
rep("const busy = b.Q.length > 60;\n  ctx.save(); ctx.globalCompositeOperation = \"lighter\";", "const busy = b.Q.length > 60 || b.lowFx;\n  ctx.save(); ctx.globalCompositeOperation = \"lighter\";")
rep("if (shA > 0 && lo) { const a0 = (b.shDir || [])[i]; /* v603:", "if (shA > 0 && lo && false) { const a0 = (b.shDir || [])[i]; /* v1020 the reactive barrier in low effects too; v603:")
rep("if (shp != null && shp > .12 && p.sh <= .02 && !lo && (heavyT || !busy))", "if (shp != null && shp > .12 && p.sh <= .02 && (heavyT || !busy))")
# Quetzalcoatl's attacks in blue energy, no gold (owner: "all quetzalcoatls attacks should have blue aura energy no gold")
rep('const C1 = ab ? "rgba(255,70,130,1)" : "rgba(110,225,255,1)", C2 = ab ? "rgba(190,90,255,1)" : "rgba(200,245,255,1)", HOT = "rgba(255,255,255,1)", FIRE = "rgba(255,170,60,1)";',
    'const C1 = ab ? "rgba(255,70,130,1)" : "rgba(110,225,255,1)", C2 = ab ? "rgba(190,90,255,1)" : "rgba(200,245,255,1)", HOT = "rgba(255,255,255,1)", FIRE = ab ? "rgba(150,90,255,1)" : "rgba(60,150,255,1)"; /* v1020 blue energy, no gold */')
rep('spark: "rgba(255,160,70,1)", hot: "rgba(255,215,150,1)" }', 'spark: "rgba(200,140,255,1)", hot: "rgba(235,205,255,1)" } /* v1020 no gold */')
rep('spark: "rgba(200,235,255,1)", hot: "rgba(255,250,220,1)" };', 'spark: "rgba(200,235,255,1)", hot: "rgba(220,240,255,1)" }; /* v1020 no gold */')
rep('core: "rgba(255,240,255,1)", hot: "rgba(255,200,140,1)", wind: "rgba(190,140,255,1)" }', 'core: "rgba(255,240,255,1)", hot: "rgba(230,200,255,1)", wind: "rgba(190,140,255,1)" } /* v1020 no gold */')
rep('core: "rgba(255,255,255,1)", hot: "rgba(255,248,210,1)", wind: "rgba(150,210,255,1)" }', 'core: "rgba(255,255,255,1)", hot: "rgba(215,238,255,1)", wind: "rgba(150,210,255,1)" } /* v1020 no gold */')
L0 = 'const line = (pts, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], j) => ctx[j ? "lineTo" : "moveTo"](x, y)); ctx.stroke(); };'
L1 = 'const line = (pts, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); const fr = Math.floor(t / 55); pts.forEach(([x, y], j) => { if (!j) return ctx.moveTo(x, y); const [x0, y0] = pts[j - 1], ln = Math.hypot(x - x0, y - y0), n = ln > 26 * d ? Math.min(28, Math.ceil(ln / (16 * d))) : 1, nx = -(y - y0) / (ln || 1), ny = (x - x0) / (ln || 1); for (let k = 1; k < n; k++) { const f = k / n, jt = (rnd(fr * 7 + Math.round(x0 * .1 + y0 * .07), k + j * 31) - .5) * Math.min(ln * .09, 16 * d) * Math.sin(Math.PI * f) * 2; ctx.lineTo(x0 + (x - x0) * f + nx * jt, y0 + (y - y0) * f + ny * jt); } ctx.lineTo(x, y); }); ctx.stroke(); };   /* v1020 electric */'
i0 = s.index("function mv985("); j0 = s.index(L0, i0); assert j0 - i0 < 3000, j0 - i0
s = s[:j0] + L1 + s[j0 + len(L0):]
rep("for (const [w, c] of [[22, FIRE], [8, HOT]]) { ctx.strokeStyle = c; ctx.lineWidth = w * d * a2; ctx.beginPath(); ctx.moveTo(p.x, y0); ctx.lineTo(p.x, p.y); ctx.stroke(); }",
    "const bp = [[p.x + (rnd(m.seed, p.x | 0) - .5) * W * .08, y0], [p.x, p.y]]; for (const [w, c] of [[22, FIRE], [8, HOT]]) line(bp, w * d * a2, c, a2 * .9); ctx.globalAlpha = a2 * .9;   /* v1020 lightning from the sky */")
rep("ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.quadraticCurveTo((M[0] + tx) / 2, (M[1] + ty) / 2 - L * .08, tx, ty); ctx.stroke(); }",
    "ctx.beginPath(); { const Rj = qzRand(((t / 45) | 0) * 7 + 3), qx = (M[0] + tx) / 2, qy = (M[1] + ty) / 2 - L * .08; for (let k = 0; k <= 26; k++) { const u = k / 26, bx = (1 - u) * (1 - u) * M[0] + 2 * u * (1 - u) * qx + u * u * tx, by = (1 - u) * (1 - u) * M[1] + 2 * u * (1 - u) * qy + u * u * ty, jt = (Rj() - .5) * L * .035 * Math.sin(Math.PI * u); ctx[k ? \"lineTo\" : \"moveTo\"](bx + jt * .4, by + jt); } } ctx.stroke(); }   /* v1020 the beam crackles */")
# the Abyssal form's overdrive in red lightning (owner: "Quetzalcoatl second form should have a red lightning overdrive attack thats brilliant
# and extra cinematic"): while it charges and fires, his storm and every bolt, the beam and its helix turn crimson and white-hot (p1020_qtzface.js
# adds the sky striking him red, the dark, the slow-motion flash and the crimson shock rings)
rep('const C = ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", spark: "rgba(200,140,255,1)"',
    'const C = ab && PNR.qzOd != null && PNR.qzOd < .74 ? { glow: "rgba(255,30,50,1)", mid: "rgba(255,110,110,1)", core: "rgba(255,240,240,1)", spark: "rgba(255,80,70,1)", hot: "rgba(255,160,150,1)" } : ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", spark: "rgba(200,140,255,1)"')
rep('C = ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", hot: "rgba(230,200,255,1)"',
    'C = ab && od != null && od < .74 ? { glow: "rgba(255,30,50,1)", mid: "rgba(255,110,110,1)", core: "rgba(255,240,240,1)", hot: "rgba(255,150,140,1)", wind: "rgba(255,90,90,1)" } : ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", hot: "rgba(230,200,255,1)"')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1020_qtzface.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
