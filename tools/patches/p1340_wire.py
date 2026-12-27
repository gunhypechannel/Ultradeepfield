"""v1340 Titan fights held steady and the fleet facing a Titan drawn larger (bt40_titan.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); here = os.path.dirname(os.path.abspath(__file__))
def cube(a, b):  # inside the Super Cube's model only
    global s; i = s.index('function superCube3D() {'); j = s.index('\nconst WBR = {}', i); c = s[i:j].count(a); assert c == 1, (c, a[:80]); s = s[:i] + s[i:j].replace(a, b) + s[j:]
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1340;", s); assert k == 1
# the Titan's model is drawn on every frame
rep('slow = fe > 21;\n', 'slow = false; /* v1340 never half speed */\n')
# one size for the whole fight
rep('const F0 = q && typeof PN_FILL !== "undefined" ? PN_FILL[q.k] : null;\n', 'const F0 = bt40Fill(b, q) || (q && typeof PN_FILL !== "undefined" ? PN_FILL[q.k] : null);\n')
# the strike
rep('lx = -(A.st * .07 - A.wu * .025) * Lr; ctx.save(); ctx.translate(cx + lx, cy + A.st * Lr * .015);', 'l40 = bt40Lunge(b, q, A, Lr), lx = l40 ? l40[0] : -(A.st * .07 - A.wu * .025) * Lr; ctx.save(); ctx.translate(cx + lx, cy + (l40 ? l40[1] : A.st * Lr * .015));')
# resolutions: settled in the intro, then held (the sharp layer may step down once if the fight crawls)
rep('cap = MOBILE ? (IOS ? 2200 : 2400) : 3200; /* v1022 (was 1600/1800/2600) */ let W2 =', 'c40 = bt40C(PNR.k), cap = c40 < 1 ? Math.min(4096, Math.sqrt(2 * BT40.bud / c40) / 128 << 7) : MOBILE ? (IOS ? 2200 : 2400) : 3200; /* v1022 (was 1600/1800/2600) */ let W2 =')
rep('if (PNR.w && Math.abs(W2 - PNR.w) / PNR.w < .2) W2 = PNR.w; return W2; }', 'if (PNR.w && (Math.abs(W2 - PNR.w) / PNR.w < .2 || (battle && battle.setl && !(battle.intro > 0) && PNR.w >= 640))) W2 = PNR.w; return W2; }')
rep('if (now - WBHD.adj > 1500) { WBHD.adj = now; if (WBHD.fa > 26)', 'if (now - WBHD.adj > 1500 && !(battle && battle.setl && !(battle.intro > 0) && (battle.hd40 || !(WBHD.fa > 34)))) { WBHD.adj = now; if (battle && battle.setl && !(battle.intro > 0)) battle.hd40 = 1; if (WBHD.fa > 26)')
rep('if (now - (QHD.adj || 0) > 1500) { QHD.adj = now; if (QHD.fa > 26)', 'if (now - (QHD.adj || 0) > 1500 && !(battle && battle.setl && !(battle.intro > 0) && (battle.hq40 || !(QHD.fa > 34)))) { QHD.adj = now; if (battle && battle.setl && !(battle.intro > 0)) battle.hq40 = 1; if (QHD.fa > 26)')
# only the part of the Titan's picture that the screen shows
rep('PNR.want = Lr * MBF_Z * 2.1 * sc * (WBHD.k > 1.05 ? WBHD.k : 1);', 'bt40See(ctx, b, q, cx, Lr); PNR.want = Lr * MBF_Z * 2.1 * sc * (WBHD.k > 1.05 ? WBHD.k : 1);')
rep('PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); PNR.M = {}; }', 'PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); PNR.M = {}; bt40Rend(PNR.r); }')
rep('    const W2 = pnPupW(), H2 = W2 / 2; if (PNR.w !== W2) { PNR.r.setSize(W2, H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; }\n    const a = pnAtkPh(b, T);', '    const W2 = pnPupW(), H2 = W2 / 2, c40 = bt40C(kk); if (PNR.w !== W2 || (PNR.c || 1) !== c40) { PNR.r.setSize(Math.round(W2 * c40), H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; PNR.c = c40; }\n    const a = pnAtkPh(b, T);')
rep('if (!r || !PNR.w) return; const v = r.getSize(new TH.Vector2()); if (v.x !== PNR.w ||', 'if (!r || !PNR.w || PNR.c < 1) return; const v = r.getSize(new TH.Vector2()); if (v.x !== PNR.w ||')
rep('vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: "varying vec2 vU; void main() { vec2 d = (vU - .5) * vec2(2.);', 'uniforms: BT40U, vertexShader: "uniform float c40; varying vec2 vU; void main() { vU = vec2(.5 + (uv.x - .5) * c40, uv.y); gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: "varying vec2 vU; void main() { vec2 d = (vU - .5) * vec2(2.);')
# a Titan fought after the Cube Queen: her renderer has no place for his model, so he showed as a flat picture; it is made afresh
rep('  const kk = tr && PN_PUPD.shv_r ? "pn_shv" : k; if (!PN_PUPD[PN_PUP[kk]]) return null;\n  try { if (!PNR.r) {', '  const kk = tr && PN_PUPD.shv_r ? "pn_shv" : k; if (!PN_PUPD[PN_PUP[kk]]) return null;\n  if (PNR.r && !PNR.M) pnPupLiveFree();\n  try { if (!PNR.r) {')
# the badges: one fixed font, scaled by the drawing instead of a new font size on every frame of a camera move
rep('const w1 = textW(ctx, `700 ${fs}px Oxanium, sans-serif`, nm), w2 = textW(ctx, `800 ${fs * 1.12}px Oxanium, sans-serif`, cnt);', 'const f40 = Math.round((busy || b.fmS ? 8.5 : 10.5) * d * 10) / 10, k40 = fs / f40, B40 = bt40Badge(b, nm, cnt, q.side, col, f40, d);')
rep('const lw = w1 + w2 + 17 * dS, lh = fs * 1.75, bars', 'const lw = B40.w * k40, lh = fs * 1.75, bars')
a = s.index('const bx0 = lx - lw / 2, by0 = ly0 - lh / 2, rr = lh / 2; ctx.save(); ctx.beginPath();'); z = s.index('      const ly = ly0 + lh / 2 - 2 * dS;', a); assert z - a < 1700
s = s[:a] + 'const bx0 = lx - lw / 2, by0 = ly0 - lh / 2; ctx.drawImage(B40.c, bx0 - 2 * dS, by0 - 2 * dS, B40.c.width / B40.z * k40, B40.c.height / B40.z * k40); ctx.textAlign = "center";\n' + s[z:]
# the Titan's fitted size moves with a resolution step too (it was thrown a sixth of the screen for one frame)
rep('if (b.flags) for (const sd of ["a", "d"]) for (const e of b.flags[sd] || []) { if (e.x != null) { e.x *= k;', 'if (b.lr26 > 0) b.lr26 *= k; if (b.flags) for (const sd of ["a", "d"]) for (const e of b.flags[sd] || []) { if (e.x != null) { e.x *= k;')
rep('if (!ctx) return; const k = cv.width / (cv.clientWidth || cv.width), c = TT[q.k]', 'if (!ctx) return; const k = cv.width / (bCvSz(cv)[0] || cv.width), c = TT[q.k]')
# the resolution steps down only when the fight itself (not its first second of loading) runs slowly, and the remembered start is never below 1.5
rep('b.ft > 30 && b.simT > .3 && !b.dn39', 'b.ft > 32 && b.f39 && b.f39.n > 100 && !b.dn39')
rep('if (a > 21) v = Math.max(1.25, v - (a > 28 ? .5 : .25));', 'if (a > 24) v = Math.max(1.5, v - (a > 30 ? .5 : .25));')
rep('const m = +localStorage.getItem(BT39.KEY); if (m >= 1) v = Math.min(v, m);', 'const m = +localStorage.getItem(BT39.KEY); if (m >= 1) v = Math.min(v, Math.max(1.5, m));')
# the festive snow on the map waits while a fight covers it (the fight has its own)
rep('if (m && (view === "galaxy" || view === "base")) hosts.push([m, "ffsm"]);', 'if (m && !battle && (view === "galaxy" || view === "base")) hosts.push([m, "ffsm"]);')
# ships on fixed places need no braking jets (six images a hull, on every frame); the wide glows behind Vorakh are soft, so plain filtering is enough
rep('if (rv > .03 && !dying) {', 'if (rv > .03 && !dying && !(b.l39 && !b.l39.bad)) {')
rep('ctx.save(); ctx.globalCompositeOperation = "lighter";\n  for (const [c, r, a] of [["rgba(255,140,20,1)", 1.25, .2]', 'ctx.save(); ctx.imageSmoothingQuality = "low"; ctx.globalCompositeOperation = "lighter";\n  for (const [c, r, a] of [["rgba(255,140,20,1)", 1.25, .2]')
# --- the fleet facing a Titan: v1339's plan for its side of the field
rep('if (BT39.off || !b || b.superSide || b.anb || b.pnb || bt26Ti(b, Q) >= 0) return false; return', 'if (BT39.off || !b || b.superSide || b.anb) return false; if (bt26Ti(b, Q) >= 0) return true; if (b.pnb) return false; return')
rep('const cubes = [...new Set(Q.map(', 'const ti = bt26Ti(b, Q), tS = ti >= 0 ? Q[ti].side : null; const cubes = [...new Set(Q.map(')
rep('  /* the field is split by need, a clear strip between the lines */\n', '  /* v1340 facing a Titan: the Titan and its escorts keep their own places; the fleet has the last third of the field (portrait), its front rows before the Titan\'s feet, or its own half */\n')
rep('box = { [low]: DL, [hi]: len - gapM - DL };\n', 'box = { [low]: DL, [hi]: len - gapM - DL }; if (tS) { box[tS] = 0; box[tS === "a" ? "d" : "a"] = len * (vert ? .36 : .5); const T = P0.u[ti], A = bt26TiAt(b, Q[ti], W, H, P0.top, P0.bot, vert, tS === low); P.u[ti] = { x: A.x, y: A.y, rx: A.rx * .6, ry: A.ry * .6, giant: 1, free: 1, L: A.rx }; P.ti = ti; }\n')
rep('const { G, R } = S0[sd], isL = sd === low,', 'if (sd === tS) continue; const { G, R } = S0[sd], isL = sd === low,')
rep('for (const i in P.u) { const e = P.u[i], p = scr[i]; if (!p) continue;', 'for (const i in P.u) { const e = P.u[i], p = scr[i]; if (!p || e.free) continue;')
rep('const cap = MOBILE ? 34 : 60;', 'const ti4 = P.ti != null, cap = MOBILE ? 34 : 60;')
rep('L.wg.length < (MOBILE ? 2 : 3)) { L.nw = now + 1900 + R() * 1200; const sd = (L.sd ^= 1) ? "d" : "a",', 'L.wg.length < (MOBILE ? 2 : 3) + (ti4 ? 2 : 0)) { L.nw = now + (ti4 ? 1100 : 1900) + R() * 1200; const sd = ti4 ? (Q[P.ti].side === "a" ? "d" : "a") : (L.sd ^= 1) ? "d" : "a",')
rep('x1: scr[j].x, y1: scr[j].y, b: (R()', 'x1: scr[j].x + (P.u[j].free ? (R() - .5) * P.u[j].rx * 1.5 : 0), y1: scr[j].y - (P.u[j].free ? (R() - .2) * P.u[j].ry * (P.fv ? 1 : .4) : 0), b: (R()')
# --- the Super Cube: 1.5x, a fixed place, the fleet planned before it
rep('if (BT39.off || !b || b.superSide || b.anb) return false;', 'if (BT39.off || !b || (b.superSide && !bt40Cu(b)) || b.anb) return false; if (bt40Cu(b)) return true;')
rep('vert = P0.vert, low = P0.low, d = b.qs || 1, m = Math.min(W, H), T0', 'vert = P0.vert, low = vert && bt40Cu(b) ? b.superSide : P0.low, d = b.qs || 1, m = Math.min(W, H), T0')
rep('tS = ti >= 0 ? Q[ti].side : null;', 'tS = ti >= 0 ? Q[ti].side : bt40Cu(b) ? b.superSide : null;')
rep('len * (vert ? .36 : .5); const T = P0.u[ti], A =', 'len * (vert ? (ti < 0 ? .43 : .36) : .5); if (ti < 0) { const c = bt40CuAt(b, W, H, W), r = vert ? W * .3 : fh * .36, e = { x: c[0], y: c[1], rx: r, ry: r, giant: 1, free: 1, L: r }; Q.forEach((q, i) => { if (q && q.side === tS) { P.u[i] = e; if (P.ti == null) P.ti = i; } }); } else { const A =')
rep('giant: 1, free: 1, L: A.rx }; P.ti = ti; }\n', 'giant: 1, free: 1, L: A.rx }; P.ti = ti; } }\n')
rep(': [b.r.wb && W < H ? W / 2 : clamp(mx, W * .22, W * .78), clamp(my, H * .28, H * .72)];', ': bt40CuAt(b, W, H, mx);')
a = 'clamp(fh * (tl ? .52 : .84) / Math.max(1, ah * .4), 1, 3.6) : wbk === "brd"'; rep(a, a.replace('3.6)', '3.6) * (wbk === "scb" ? BT40Q : 1)'))
rep('ui = fm87Zones(b, [], W, H, T0, B0, {}).map(z =>', 'ui = fm87Zones(b, [], W, H, T0, B0, {}).filter(z => !z.e).map(z =>')
rep('dy = mS > 1 ? Math.max(0,', 'dy = mS > 1 && wbk !== "scb" ? Math.max(0,')
rep('b.wbBox = { cx, cy: b.cyF != null ? b.cyF : cy, aw, ah };', 'b.wbBox = { cx, cy: b.cyF != null ? b.cyF : cy, aw, ah: ah * (wbk === "scb" ? BT40Q : 1) };')
rep('b.cyF = tl0 ? cy : clamp(cy,', 'b.cyF = tl0 || bt40Cu(b) ? cy : clamp(cy,')
# its bolts, wave and tractor beam stop before the camera (they passed through it as solid white slabs); the strike on the fleet is drawn by the battle itself
cube('B.g.position.set(p.x + B.sx * k, p.y + B.sy * k, F + k * 44); });\n    // the wave\n    shell.visible = wv > 0 && wv < 1; wring', 'B.g.position.set(p.x + B.sx * k, p.y + B.sy * k, F + k * 13), B.h.material.opacity = (1 - k) * .8, B.tl.material.opacity = (1 - k) * .3; });\n    // the wave\n    shell.visible = wv > 0 && wv < 1; wring')
cube('shell.scale.setScalar(S0 * .6 + wv * 20); shell.material.opacity = .14 * (1 - wv) * (1 - wv); wring.scale.setScalar(S0 + wv * 26); wring.material.opacity = .6 * (1 - wv);', 'shell.scale.setScalar(S0 * .6 + wv * 9); shell.material.opacity = .14 * (1 - wv) * (1 - wv); wring.scale.setScalar(S0 + wv * 8); wring.material.opacity = .4 * (1 - wv);')
cube('trac.position.z = F; body.add(trac); const TL = 46;', 'trac.position.z = F; body.add(trac); const TL = 6;')
cube('trac.scale.set(1 + hold * .15 + Math.sin(t * .006) * .05, 1 + hold * .15 + Math.sin(t * .006) * .05,', 'trac.scale.set(.42 + hold * .06 + Math.sin(t * .006) * .02, .42 + hold * .06 + Math.sin(t * .006) * .02,')
cube('cone.material.opacity = .2 * hold * fl; cone2.material.opacity = .3 * hold * fl; tcore.material.opacity = .9 * hold;\n      trings', 'cone.material.opacity = .07 * hold * fl; cone2.material.opacity = .1 * hold * fl; tcore.material.opacity = .5 * hold;\n      trings')
cube('r.scale.setScalar(1.4 + 2.8 * u); r.material.opacity = .8 * hold * Math.sin(u * Math.PI); }); }\n    tflare', 'r.scale.setScalar(1.4 + 2.8 * u); r.material.opacity = .22 * hold * Math.sin(u * Math.PI); }); }\n    tflare')
rep('  const pos = Q.map((q, i) => bPos(b, i, T));', '  const pos = b.pos40 = Q.map((q, i) => bPos(b, i, T));')
rep('y = B0 - r * 1.04; cz.push', 'y = B0 - r * 1.04 - lbl * 1.5; cz.push')
# Quetzalcoatl past the screen's edges; fewer pixels for a body that now covers the whole view
rep('MOBILE ? 1.7e6 : 2.6e6 }; QHD.px', 'MOBILE ? 1.1e6 : 1.9e6 }; QHD.px')
rep('if (c && PNR.r) { try { const M = pnEdgeMask()', 'if (c && PNR.r && !(b && QZ_FAM(k) && b.qz40 && PNR.qzFull && PNR.qzFull.on && bt40Fight(b))) { try { const M = pnEdgeMask()') # he runs off the screen, no soft rim
# joint strikes on a phone held sideways
rep('fl: { a: [], d: [] } }, lbl = bLblOn() ? 11 * d : 0;', 'fl: { a: [], d: [] } }, sh40 = bt40Sh(b, W, H), lbl = bLblOn() ? (sh40 ? 6 : 11) * d : 0; P.sh = sh40;')
rep('fs = (busy || b.fmS ? 8.5 : 10.5) * dS, nm = bUnitName(q.k, busy || b.fmS ? 9 : 13)', 'sm40 = !!(b.l39 && b.l39.sh), fs = (busy || b.fmS || sm40 ? 8.5 : 10.5) * dS, nm = bUnitName(q.k, busy || b.fmS || sm40 ? 9 : 13)')
rep('const f40 = Math.round((busy || b.fmS ? 8.5', 'const f40 = Math.round((busy || b.fmS || sm40 ? 8.5')
rep('st = Math.min(hy * 2.3, fh * .6 / nF), my = T0 + fh * .42;', 'cg = cz.filter(z => z[0] < x + hx && z[1] > x - hx), y9 = Math.min(B0, ...cg.map(z => z[2])), y8 = sh40 && isL ? Math.max(T0, ...ui.filter(z => z[0] < x + hx && z[1] > x - hx && z[2] < H * .4).map(z => z[3])) : T0, st = sh40 && isL ? Math.min(hy * 2.3, (y9 - y8) / nF) : Math.min(hy * 2.3, fh * .6 / nF), my = sh40 && isL ? (y8 + y9) / 2 : T0 + fh * .42;')
rep('PNR.fitQ = q; PNR.fitLr = Lr; if (q.k === "pn_ves")', 'if (QZ_FAM(q.k) && b.qz40 && bt40Fight(b)) { Lr = b.qz40.L / MBF_Z; cx = b.qz40.x; cy = b.qz40.y; } PNR.fitQ = q; PNR.fitLr = Lr; if (q.k === "pn_ves")')
# --- joint strikes: a wing for each commander
rep('for (const sd of ["a", "d"]) { const U = {}; Q.forEach((q, i) => { if (!q || q.side !== sd || q.k === "worldbreaker") return; const e = U[q.k] || (U[q.k] = { k: q.k, q, ix: [], n: 0 });', 'const WG = {}; for (const sd of ["a", "d"]) { const wg = WG[sd] = bt40Wings(b, Q, sd), U = {}; Q.forEach((q, i) => { if (!q || q.side !== sd || q.k === "worldbreaker") return; const w = wg ? wg.of(q) : 0, uk = w + q.k; if (wg) (P.wg || (P.wg = {}))[i] = w; const e = U[uk] || (U[uk] = { k: q.k, q, ix: [], n: 0, w });')
rep('L = Object.values(U), G = L.filter(u => u.q.role', 'L = Object.values(U), G = wg ? [] : L.filter(u => u.q.role')
rep('    if (!R.length) continue; const tb =', '    const wg = WG[sd], A00 = A0, A11 = A1, R00 = R, WV = wg ? [...Array(wg.n).keys()] : [-1]; let cw = 1e9, mn = 1e9; if (wg && nF > 1) { const at = P.fl[sd].slice(); F.map((e, k) => [wg.o[e.u] == null ? 9 : wg.o[e.u], k]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).forEach((o, n) => { P.fl[sd][o[1]] = at[n]; }); }\n    /* the wings side by side, at sizes close to each other */\n    for (let ps = wg ? 0 : 1; ps < 2; ps++) { if (ps && wg) cw = mn * 1.18; for (const wv of WV) { const R = wv < 0 ? R00 : R00.filter(u => u.w === wv), ww = (A11 - A00) / WV.length, A0 = wv < 0 ? A00 : A00 + ww * (wv + .03), A1 = wv < 0 ? A11 : A00 + ww * (wv + .97);\n    if (!R.length) continue; const tb =')
rep('const cap = vert ? W * .17 : Math.min(W * .085, fh * .17), tryS', 'const cap = Math.min(cw, vert ? W * .17 : Math.min(W * .085, fh * .17)), tryS')
rep('for (let c = vert ? 2 : 2; c <= 9; c++)', 'for (let c = wv < 0 ? 2 : 1; c <= 9; c++)')
rep('P["S" + sd] = +(best.S / W).toFixed(4);', 'P["S" + sd] = +(best.S / W).toFixed(4); mn = Math.min(mn, best.S);')
rep('small: L < W * .06 || u.g < .85, tur: u.tur }; for (const i of u.ix) P.u[i] = e; }); }\n  return P; }', 'small: L < W * .06 || u.g < .85, tur: u.tur, wg: wg ? wv : null, wd: isL ? -1 : 1 }; for (const i of u.ix) P.u[i] = e; }); } } }\n  return P; }')
rep('dy = e.giant ? Math.sin(t * .0004 + i) * m * .003 : Math.cos(t * .0003 + e.ph * 1.3) * m * .004;', 'dy = e.giant ? Math.sin(t * .0004 + i) * m * .003 : Math.cos(t * .0003 + e.ph * 1.3) * m * .004, jn = bt40Join(b, P, e, i) * e.wd, v4 = H > W * 1.05;')
rep('{ x: e.x + dx + (e.sh || 0) * fc + (lg ? lg[0] * .4 : 0), y: e.y + dy + (lg ? lg[1] * .4 : 0),', '{ x: e.x + dx + (e.sh || 0) * fc + (lg ? lg[0] * .4 : 0) + (v4 || !jn ? 0 : jn * W * .45), y: e.y + dy + (lg ? lg[1] * .4 : 0) + (v4 && jn ? jn * H * .42 : 0),')
rep('const key = q.side + q.k + (giant(q.k) || b.fmS ?', 'const key = q.side + q.k + (b.l39 && b.l39.wg && b.l39.wg[i] != null ? "w" + b.l39.wg[i] : "") + (giant(q.k) || b.fmS ?')
# all shots of one colour in one stroke
rep('ctx.globalAlpha = Math.min(1, u * 8) * .9; ctx.strokeStyle = s.c; ctx.lineWidth = 1.7 * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx / l * tl, y - dy / l * tl); ctx.stroke(); ctx.strokeStyle = "#fff"; ctx.lineWidth = .8 * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx / l * tl * .4, y - dy / l * tl * .4); ctx.stroke(); }', 'const B = B4[s.c] || (B4[s.c] = [new Path2D(), new Path2D()]); B[0].moveTo(x, y); B[0].lineTo(x - dx / l * tl, y - dy / l * tl); B[1].moveTo(x, y); B[1].lineTo(x - dx / l * tl * .4, y - dy / l * tl * .4); }\n  ctx.globalAlpha = .9; for (const c in B4) { ctx.strokeStyle = c; ctx.lineWidth = 1.7 * d; ctx.stroke(B4[c][0]); ctx.strokeStyle = "#fff"; ctx.lineWidth = .8 * d; ctx.stroke(B4[c][1]); }')
rep('ctx.lineCap = "round";\n  for (let k = L.sh.length - 1;', 'ctx.lineCap = "round"; const B4 = {};\n  for (let k = L.sh.length - 1;')
mk = "/* ---------- v1333 the films:"; assert s.count(mk) == 1
s = s.replace(mk, open(os.path.join(here, "bt40_titan.js"), encoding="utf-8").read() + mk)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1340 ok")
