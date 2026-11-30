"""v914: the Meshy bosses move with their fights (a light rig on each model, driven by the hidden code-built limbs)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 913;", "const GAME_V = 914;")
rep("matriarch: .85, tyrant: -.75,", "matriarch: 0, tyrant: -.75,") # v914 she faces the fleet: her Meshy model's front, her scythes and her acid
rep("matriarch: [-.55, [-12, 8, 36], [0, 6.5, 0]]", "matriarch: [-.55, [-12, 13, 50], [0, 8, 0]]") # the whole of her, scythes to tail
rep("tyrant: [.08, [-4, 7, 56], [1, -2.5, 0]]", "tyrant: [.08, [-4, 5, 38], [1, 1, 0]]") # closer: the ship fills more of the fight
rep("matriarch: [-3, 17], tyrant: [-12, 12], wyrm: [-3, 13],", "matriarch: [-8, 24], tyrant: [-12, 12], wyrm: [-3, 13],") # the scan sweeps the whole model
rep('WBR.cam.lookAt(new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2])); WBR.hp = null;', 'WBR.cam.lookAt(new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2])); WBR.cp0 = WBR.cam.position.clone(); WBR.lk0 = new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2]); WBR.fsk = null; WBR.w = 0; WBR.hp = null;')
rep('WBR.cam.aspect = W2 / H2; WBR.cam.updateProjectionMatrix(); WBR.w = W2; WBR.h = H2; }', 'WBR.cam.aspect = W2 / H2; WBR.cam.updateProjectionMatrix(); WBR.w = W2; WBR.h = H2; WBR.fsk = null; } { const sk = WBR.b.grp.userData.glb ? WBR.b.grp.userData.skin : null; if (sk !== WBR.fsk) { WBR.fsk = sk; if (!wbFrame() && WBR.cp0) { WBR.cam.position.copy(WBR.cp0); WBR.cam.lookAt(WBR.lk0); } } else if (WBR.fr && WBR.fr.A) wbFrameAt(); } /* v914 the camera fits the model (wbFrame), again when it lands or the screen changes */')
rep('const wbk = [...ROTS, ...ROTS_X].map(k => row(WB[k].ic, WB[k].n, ROTS_X.includes(k) ? "Season finale world boss" : "Monday world boss",', 'const wbk = [...ROTS, ...ROTS_X, "krk"].filter(k => WB[k]).map(k => row(WB[k].ic, WB[k].n, k === "krk" ? "Tide of the Carcinid world boss" : ROTS_X.includes(k) ? "Season finale world boss" : "Monday world boss",') # v914 the Kraken in the Boss Lab too
# v914 the Boss Lab in calendar order (p914_lab.js, the call in p914_labcall.js)
i0 = s.index('return sec("The Resurrection War", cntLabHTML(row, b))'); i1 = s.index('sec("The Judge and the scars", judge); }', i0) + len('sec("The Judge and the scars", judge); }')
s = s[:i0] + R("p914_labcall.js").strip() + s[i1:]
rep('${labAllHTML(T)}${typeof aetLabHTML === "function" ? aetLabHTML(T) : ""}', '${labAllHTML(T)}')
# v914 the four-faction siege of the Cube (p914_dv.js wraps dvFleet; the build makes a kit per faction, flagship included)
rep('function dvFleetBuild(W, X) { const K = fleetKit(W, "terran"); if (!K) return null; const F = { types: [], booms: [], bi: 0, dead: new Set(), seen: new Set() }, gt = W.glow.dv;\n  DV_FT.forEach(([k, n]) => { const G0 = shipGeo(K, k), cap = MOBILE ? Math.ceil(n * .55) : n, T = { k, body: null, glow: null };', 'function dvFleetBuild(W, X) { const KS = DV_FAC.map(f => fleetKit(W, f)); if (!KS[0]) return null; const F = { types: [], booms: [], bi: 0, dead: new Set(), seen: new Set() }, gt = W.glow.dv;\n  DV_FAC.forEach((f, fi) => { const K = KS[fi] || KS[0]; [...DV_FT, ["flagship", 4]].forEach(([k, n]) => { const G0 = shipGeo(K, k), cap = k === "flagship" ? 1 : Math.ceil((MOBILE ? Math.ceil(n * .55) : n) / 4) + 2, T = { k, body: null, glow: null };')
rep('for (const m of [T.body, T.glow]) if (m) { m.frustumCulled = false; m.count = 0; m.userData.keep = 1; X.grp.add(m); } F.types.push(T); });', 'for (const m of [T.body, T.glow]) if (m) { m.frustumCulled = false; m.count = 0; m.userData.keep = 1; X.grp.add(m); } F.types.push(T); }); });')
rep('for (const s of P.S) { const T = F.types[s.ti]; if (e < s.arr || fade <= 0) continue; const i = n[s.ti]++,', 'for (const s of P.S) { const T = F.types[s.tk != null ? s.tk : s.ti]; if (!T || e < s.arr || fade <= 0) continue; const i = n[s.tk != null ? s.tk : s.ti]++,')
rep('g = s.ti === 1 ? [.5, .8, 1] : [1, .62, .25];', 'g = s.col || (s.ti === 1 ? [.5, .8, 1] : [1, .62, .25]);')
rep('D3.scale.setScalar(DV_SHIPK * (u > 0 ? 1 : 0)); D3.updateMatrix(); if (T.body)', 'D3.scale.setScalar(DV_SHIPK * (T.sk || 1) * (u > 0 ? 1 : 0)); D3.updateMatrix(); if (T.body)', 2) # (the second, an older copy of the same loop, has no T.sk: unchanged)
rep('for (const m of [T.body, T.glow]) if (m) { m.frustumCulled = false; m.count = 0; m.userData.keep = 1; X.grp.add(m); } F.types.push(T); }); });', 'if (k === "flagship") { const R = g => { if (!g) return 1; if (!g.boundingSphere) g.computeBoundingSphere(); return g.boundingSphere.radius; }, D0 = shipGeo(K, "dreadnought"); T.sk = 1.7 * R(D0.midB || D0.midG) / R(G0.midB || G0.midG); } /* a flagship a little larger than a dreadnought */\n    for (const m of [T.body, T.glow]) if (m) { m.frustumCulled = false; m.count = 0; m.userData.keep = 1; X.grp.add(m); } F.types.push(T); }); });')
# v914 the super bosses' arrival sieges in four faction battle groups too (p914_sbfleet.txt)
i0 = s.index('  const K = fleetKit(W, "terran"); X.ships = []; X.types = [];\n  if (K && !noFleet) SBX_FT.forEach('); i1 = s.index('arr: r() * 4 }); } });\n', i0) + len('arr: r() * 4 }); } });\n')
s = s[:i0] + R("p914_sbfleet.txt") + s[i1:]
rep('bc.set([.5, .8, 1, 1, .7, .4], o); nb++;', 'const fc = X.types[sh.ti].col || [.5, .8, 1]; bc.set([fc[0], fc[1], fc[2], 1, fc[1] * .5 + .5, fc[2] * .5 + .5], o); nb++;')
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p914_rig.js").rstrip("\n") + "\n" + R("p914_dv.js").rstrip("\n") + "\n" + R("p914_frame.js").rstrip("\n") + "\n" + R("p914_lab.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
