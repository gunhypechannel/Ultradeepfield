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
rep("matriarch: [-3, 17], tyrant: [-12, 12], wyrm: [-3, 13],", "matriarch: [-8, 24], tyrant: [-12, 12], wyrm: [-7, 18],") # the scan sweeps the whole model
rep('WBR.cam.lookAt(new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2])); WBR.hp = null;', 'WBR.cam.lookAt(new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2])); WBR.cp0 = WBR.cam.position.clone(); WBR.lk0 = new TH.Vector3(WBR.swing ? V0[2][0] : 0, V0[2][1], V0[2][2]); WBR.fsk = null; WBR.w = 0; WBR.hp = null;')
rep('WBR.cam.aspect = W2 / H2; WBR.cam.updateProjectionMatrix(); WBR.w = W2; WBR.h = H2; }', 'WBR.cam.aspect = W2 / H2; WBR.cam.updateProjectionMatrix(); WBR.w = W2; WBR.h = H2; WBR.fsk = null; } { const sk = WBR.b.grp.userData.glb ? WBR.b.grp.userData.skin : null; if (sk !== WBR.fsk) { WBR.fsk = sk; if (!wbFrame() && WBR.cp0) { WBR.cam.position.copy(WBR.cp0); WBR.cam.lookAt(WBR.lk0); } } else if (WBR.fr && WBR.fr.A) wbFrameAt(); } /* v914 the camera fits the model (wbFrame), again when it lands or the screen changes */')
# v914 the owner's elemental sheet: Voltaris (storm) is violet, Gravemorn (ice) is ice-blue. The 3D effects had them the other way
ICE = '{ c1: 0x8a3cff, c2: 0xdcc0ff, c3: 0x4a10c0, pal: ["#1e1430", "#34204e", "#0c0816", "#4a2c70"], vc: "#c8a0ff", sg: "#9a50ff", rc: [.6, .3, 1], spark: 0xc8a0ff, aura: 0x7a30ff, rgb: "150,80,255" }'
STO = '{ c1: 0x3ab8ff, c2: 0xd8f6ff, c3: 0x1a6cff, pal: ["#1a2c48", "#22406a", "#0c1628", "#3a6898"], vc: "#c8f0ff", sg: "#4ac8ff", rc: [.35, .75, 1], spark: 0xcff4ff, aura: 0x3aa8ff, rgb: "90,190,255" }'
rep("ice:    " + ICE + ", /* v471 Gravemorn, the void (the key stays \"ice\") */", "ice:    " + STO + ", /* v914 Gravemorn in ice-blue, as the owner's sheet paints it (the key stays \"ice\") */")
rep("storm:  " + STO + ", /* v471 Voltaris, electric blue */", "storm:  " + ICE + ", /* v914 Voltaris in violet lightning, as the owner's sheet paints it */")
rep('eic: { k: "wbEic", n: "Gravemorn", ic: "◐", col: "#9a5cff"', 'eic: { k: "wbEic", n: "Gravemorn", ic: "◐", col: "#4ac8ff"')
rep('est: { k: "wbEst", n: "Voltaris", ic: "ϟ", col: "#4ac8ff"', 'est: { k: "wbEst", n: "Voltaris", ic: "ϟ", col: "#9a5cff"')
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p914_rig.js").rstrip("\n") + "\n" + R("p914_frame.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
