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
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p914_rig.js").rstrip("\n") + "\n" + R("p914_frame.js").rstrip("\n") + "\n" + R("p914_lab.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
