"""v1203 COSMETICS THAT EACH LOOK THEIR OWN (owner: "make sure things like this each look more unique and different").
Warp trails get 13 shapes (one per season theme, the Pathfinder versions a tapered streak), frames 8 styles, auras 6 styles;
the preview card plays the trail with the map's own particle maths; aura and trail size pulsing removed. Lasers are left as
they are (battle look rule). Code in p1203_cosv.js. GAME_V 1203."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1203;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1203_cosv.js")).read()
rep("function cosDef(id) {", "function cosDef0(id) {")
blk = open("/tmp/qa/trblock.txt").read() if False else None
i = s.index("      if (cu) { if (!o.ct || o.ctId !== cu.id) {"); j = s.index("sp.material.opacity = .6 * k; } }", i) + len("sp.material.opacity = .6 * k; } }")
s = s[:i] + "      if (cu) cosTrailMap(W, o, cu, path, pt, fs, t);" + s[j:]
rep('if (d.k === "trail") return `<div class="cpv ptr" style="${st}"><i class="pship">➤</i><b></b><b></b><b></b><b></b><b></b><b></b></div>`;', 'if (d.k === "trail") return cosvPrevHTML(d);')
rep('<span class="cfr${d.art ? " art" : ""}"', '<span class="cfr${d.art ? " art" : " fs-" + (d.fr || "ring")}"', 3)
rep('return `<div class="cpv pau${d.set ? " set" : ""}', 'return `<div class="cpv pau as-${d.au || "orbit"}${d.set ? " set" : ""}')
rep('const moons = [new TH.Sprite(W.additive(wt, C.c2, .95)), new TH.Sprite(W.additive(wt, C.c1, .95))];',
    'const moons = Array.from({ length: { veil: 1, twin: 2, rune: 3, storm: 0, crown: 2, orbit: 2 }[d.au] ?? 2 }, (_, i) => new TH.Sprite(W.additive(wt, i % 2 ? C.c1 : C.c2, .95)));')
rep('A.glow.scale.setScalar(R * (3.4 + .35 * Math.sin(t * .0026)));', 'A.glow.scale.setScalar(R * 3.5); /* v1203 no swelling */')
rep("m.scale.setScalar(R * (.55 + .12 * Math.sin(t * .004 + i)));", "m.scale.setScalar(R * .58);")
rep('function cosRingTex(W, d, kind) { const key = "cr" + kind + d.id;', 'function cosRingTex(W, d, kind) { if (d.au && d.au !== "orbit") return cosRingTex2(W, d, kind); const key = "cr" + kind + d.id;')
RT = r'''
/* v1203 aura ring styles */
function cosRingTex2(W, d, kind) { const key = "cs" + kind + d.id + d.au; if (W.glow[key]) return W.glow[key]; const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), R = N / 2; x.translate(R, R);
  x.shadowColor = d.col; x.shadowBlur = 14; const g = x.createLinearGradient(-R, 0, R, 0); g.addColorStop(0, d.col); g.addColorStop(.5, d.col2); g.addColorStop(1, d.col); x.strokeStyle = g; x.fillStyle = d.col2; const a = d.au;
  if (a === "veil") { x.lineWidth = kind ? 10 : 18; x.globalAlpha = kind ? .35 : .5; x.shadowBlur = 30; x.beginPath(); x.arc(0, 0, R * (kind ? .88 : .74), 0, TAU); x.stroke(); }
  else if (a === "twin") { x.lineWidth = 4; x.save(); x.scale(1, kind ? .42 : 1); x.beginPath(); x.arc(0, 0, R * (kind ? .9 : .76), 0, TAU); x.stroke(); x.restore(); if (!kind) { x.lineWidth = 2; x.beginPath(); x.arc(0, 0, R * .66, 0, TAU); x.stroke(); } }
  else if (a === "rune") { x.lineWidth = kind ? 2 : 4; x.beginPath(); x.arc(0, 0, R * (kind ? .9 : .78), 0, TAU); x.stroke(); if (!kind) for (let i = 0; i < 16; i++) { const q = i / 16 * TAU, r0 = R * .64, r1 = R * .72; x.lineWidth = 3; x.beginPath(); x.moveTo(Math.cos(q) * r0, Math.sin(q) * r0); x.lineTo(Math.cos(q + (i % 2 ? .08 : 0)) * r1, Math.sin(q + (i % 2 ? .08 : 0)) * r1); x.stroke(); } }
  else if (a === "storm") { x.lineWidth = kind ? 2 : 3; for (let s = 0; s < (kind ? 3 : 5); s++) { const q0 = s / (kind ? 3 : 5) * TAU, rr = R * (kind ? .88 : .76); x.beginPath(); for (let j = 0; j <= 10; j++) { const q = q0 + j * .09, jr = rr + (j % 2 ? 7 : -7); x.lineTo(Math.cos(q) * jr, Math.sin(q) * jr); } x.stroke(); } }
  else if (a === "crown") { x.lineWidth = kind ? 2 : 4; x.beginPath(); x.arc(0, 0, R * (kind ? .9 : .7), 0, TAU); x.stroke(); if (!kind) for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; x.beginPath(); x.moveTo(Math.cos(q - .07) * R * .72, Math.sin(q - .07) * R * .72); x.lineTo(Math.cos(q) * R * .86, Math.sin(q) * R * .86); x.lineTo(Math.cos(q + .07) * R * .72, Math.sin(q + .07) * R * .72); x.fill(); } }
  const tx = new TH.CanvasTexture(c); tx.encoding = TH.sRGBEncoding; return (W.glow[key] = tx); }
'''
rep("function cosRingTex(W, d, kind) {", RT + "function cosRingTex(W, d, kind) {")
rep("function cosDef0(id) {", JS + "\nfunction cosDef0(id) {")
open(p, "w").write(s); print("p1203 ok")
