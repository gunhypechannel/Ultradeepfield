# v890: the Nullbreaker after the owner's painting: card art, a new sculpt (tools/sculpt/hc_nb.py), its Titan inspection (TITAN_INFO, the
# 3D viewer's Null Lance and arrival), the Advisor's Titan lines; a Titan without Titan Cores hides the core box and says what it needs.
import sys, os, re
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 889;", "const GAME_V = 890;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep('Object.assign(HC_SC, { nullbreaker: { s: .62, eng: [[-2.62, 0, .34, .14], [-2.62, .22, .19, .1], [-2.62, -.22, .19, .1], [-2.62, 0, -.34, .14], [-2.62, .22, -.19, .1], [-2.62, -.22, -.19, .1]] } });',
    'Object.assign(HC_SC, { nullbreaker: { s: .58, eng: [[-2.92, 0, .186, .11], [-2.92, 0, -.186, .11], [-2.92, .116, 0, .1], [-2.92, -.116, 0, .1]] } }); /* v890 the painting\'s hull */')
rep('const g = hcSculpted("nullbreaker"); g.userData.engCol = [0xc8e6ff, 0x3a8cff]; return g; }',
    'const g = hcSculpted("nullbreaker"); g.userData.engCol = [0xf0dcff, 0xa060ff]; /* v890 violet engines, and the gold orbit round its crown, turning slowly */\n'
    '    const C = hcMats(); for (const [mat, th] of [[C.gold, .008], [C.goldS, .022]]) { const h = new TH.Mesh(new TH.TorusGeometry(1.5, 1.5 * th, 6, 96), mat); h.position.set(-1.7, .9, 0); h.rotation.set(Math.PI / 2 - .5, .35, 0); g.add(h); hcSpin(h, 1, -1.7, 0, 0, .03); } return g; }')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p890_nb.js") + '\n/* the blueprint, recovered from the Sovereign\'s wreck */')
# the 3D viewer: the Nullbreaker's own rim light and sequences
rep('const rim = new TH.DirectionalLight(sheet.k === "armageddon" ? 0xff7a4a : sheet.k === "sovereign" ? 0x8fd0ff : 0x7affc0',
    'const rim = new TH.DirectionalLight(sheet.k === "armageddon" ? 0xff7a4a : sheet.k === "sovereign" ? 0x8fd0ff : sheet.k === "nullbreaker" ? 0xb080ff : 0x7affc0')
rep('  else { const arms = TI.arms || [], pulse', '  else if (V.k === "nullbreaker") nbT3(V, t, ab, ar, Q); /* v890 */\n  else { const arms = TI.arms || [], pulse')
rep('and ⬢ ${SH[k].tc} Titan Cores (you have ${S.tcore || 0}), earned in super-boss fights. Built at your homeworld only.</p>',
    '${SH[k].tc ? `and ⬢ ${SH[k].tc} Titan Cores (you have ${S.tcore || 0}), earned in super-boss fights. Built at your homeworld only.` : `and its blueprint, the Sovereign Heart Fragment, from bringing down the Choir Sovereign. No Titan Cores needed.`}</p>')
rep('<div class="tcreq${(S.tcore || 0) >= SH[k].tc ? " ok" : ""}">', '<div class="tcreq${(S.tcore || 0) >= SH[k].tc ? " ok" : ""}"${SH[k].tc ? "" : " hidden"}>')
open(f, "w", encoding="utf-8").write(s); print("ok v890")
