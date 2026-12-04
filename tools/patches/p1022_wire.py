"""v1022 Vaelthar's neck, tail and wings remastered; veins of light pulsing up his body as he charges."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1021;", "const GAME_V = 1022;")
# v1022 (owner: "yes build it all": the neck and tail, the wings, the veins) ----
# NECK AND TAIL: every ring of the chain is a sculpted six-sided armoured band (tools/sculpt/wb_vae_sculpt.py seg -> art/boss/m/vae_seg.bin):
# dark scale, its plates flaring back to a gold rim, a raised scute down each facet; they still bend and coil with him. The old gold collars go.
rep('Object.assign(WB_SC, { khezaroth: ["khz", ["head"]], vaelthar: ["vae", ["head", "jaw", "chest", "uarm", "farm", "hand"]] });',
    'Object.assign(WB_SC, { khezaroth: ["khz", ["head"]], vaelthar: ["vae", ["head", "jaw", "chest", "uarm", "farm", "hand", "seg"]] }); /* v1022 + the neck and tail rings */')
rep("for (const m of [segs, cols, seams, fins]) body.add(m);", "for (const m of [segs, cols, seams, fins]) body.add(m); if (VSG && VSG.seg) { segs.geometry = VSG.seg; segs.material = root.wbScMat(); cols.visible = false; } /* v1022 the armoured rings */")
# VEINS: the violet seams between the rings sit proud of the new plates, and the light running up them races faster and brighter as he charges
rep("cols.setMatrixAt(i, S.m); S.s.set(s * 1.0, s * .9, s);", "cols.setMatrixAt(i, S.m); S.s.set(s * 1.0, s * .9, s).multiplyScalar(VSG && VSG.seg ? 1.12 : 1);")
rep("const c = ((t * .00007 + k / 2) % 1) * N;", "const c = ((t * (.00007 + acc * .0005 + fire * .0008) + k / 2) % 1) * N;")
# WINGS: battle-torn membranes (rips and holes through the violet energy) and a gold-tipped bone spike at the end of every spar
rep("for (const tp of tips) w.add(strut(J[2], tp, .26, .06, MG, 5));",
    "for (const tp of tips) { w.add(strut(J[2], tp, .26, .06, MG, 5)); const sp = shard(.24, 2.8, MG); sp.position.copy(tp); sp.quaternion.setFromUnitVectors(V(0, 1, 0), tp.clone().sub(J[2]).normalize()); w.add(sp); } /* v1022 gold-tipped bone spikes */")
rep("const memM = new TH.MeshBasicMaterial({ map: memT, vertexColors: true, color: 0x6e5e92, transparent: true, opacity: .9, side: TH.DoubleSide, depthWrite: false, toneMapped: false });",
    """const memA = paint("vae_tear", 256, (x, N2) => { x.fillStyle = "#fff"; x.fillRect(0, 0, N2, N2); x.fillStyle = "#000"; x.strokeStyle = "#000";   /* v1022 battle-torn: rips and holes */
      for (let i = 0; i < 9; i++) { let px = N2 * (.15 + rnd() * .8), py = N2 * (.15 + rnd() * .8), a = rnd() * TAU; x.lineWidth = 2 + rnd() * 5; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 7; k++) { a += (rnd() - .5) * 1.4; px += Math.cos(a) * (5 + rnd() * 6); py += Math.sin(a) * (5 + rnd() * 6); x.lineTo(px, py); } x.stroke(); }
      for (let i = 0; i < 7; i++) { const px = N2 * (.1 + rnd() * .85), py = N2 * (.1 + rnd() * .85), r = 3 + rnd() * 7; x.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, rr = r * (.6 + rnd() * .7); x[k ? "lineTo" : "moveTo"](px + Math.cos(a) * rr, py + Math.sin(a) * rr); } x.fill(); } });
    const memM = new TH.MeshBasicMaterial({ map: memT, alphaMap: memA, vertexColors: true, color: 0x6e5e92, transparent: true, opacity: .9, side: TH.DoubleSide, depthWrite: false, toneMapped: false });""")

# EVERY BOSS SHARP (p1022_hd.js): each boss's formation is drawn through a stand-in for the battle canvas that draws onto the sharp layer;
# the layer is cleared once at the start of every battle frame; the Titans render finer to match
rep("function drawBattle(t) {", "function drawBattle(t) { WBHD.fr = (WBHD.fr || 0) + 1; /* v1022 a new frame for the sharp layer */")
rep("const x = WBHD.x; if (WBHD.T !== t) { WBHD.T = t; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); }", "const x = WBHD.x; if (WBHD.T !== WBHD.fr) { WBHD.T = WBHD.fr; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); }")
rep("  const drawSq = (q, i) => {", "  const drawSq = (q, i) => drawSq0(q, i, bossHd(ctx, b, q)); /* v1022 every boss on the sharp layer */\n  const drawSq0 = (q, i, ctx) => {")
rep("PNR.want = Lr * MBF_Z * 2.1 * sc;", "PNR.want = Lr * MBF_Z * 2.1 * sc * (WBHD.k > 1.05 ? WBHD.k : 1); /* v1022 finer for the sharp layer */")
rep("cap = MOBILE ? (IOS ? 1600 : 1800) : 2600;", "cap = MOBILE ? (IOS ? 2200 : 2400) : 3200; /* v1022 (was 1600/1800/2600) */")
js2 = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1022_hd.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js2 + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
