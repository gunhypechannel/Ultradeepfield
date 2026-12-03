/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use (their data is with PN_DEF) ---------- */
{ const W = (c1, c2, a, b) => [[a, 8, c1, .28, { flank: 1 }], [b, 6, c2, .3, { hv: 1 }]];
  const T = { pn_niv: ["#9fe6ff", "#ffffff", "ion", "beam"], pn_niva: ["#bfe8ff", "#e8f8ff", "beam", "ion"], pn_vor: ["#ffc83a", "#fff0b0", "laser", "missile"], pn_vora: ["#ffb020", "#ffe080", "plasma", "missile"] };
  for (const k in T) { const [c1, c2, a, b] = T[k]; CPROF[k] = ["station", a, .34, 0, 0, 3]; BOSSK[k] = 3.4; MIM_HULL[k] = 3; MIM_STA[k] = .6; MON_ATK[k] = W(c1, c2, a, b); MON_EL[k] = PN_BY[PN_M[k]].el; } }
Object.assign(PN_FX, {
  pn_niv: ["niv_d", [.5, .3], "159,230,255", [["Eternal Blizzard", "rain"], ["Glacial Rupture", "crack"], ["Absolute Zero", "wave"], ["Frozen Dominion", "nova"]]],
  pn_niva: ["niv_a", [.47, .24], "191,232,255", [["Eternal Blizzard", "rain"], ["Glacial Rupture", "crack"], ["Absolute Zero", "wave"], ["Frozen Dominion", "nova"]], 1],
  pn_vor: ["vor_d", [.5, .26], "255,200,58", [["Annihilation Cannons", "rain"], ["Iron Barrage", "arcs"], ["Titan Breaker", "crack"], ["Reactor Overload", "nova"]]],
  pn_vora: ["vor_a", [.5, .24], "255,176,32", [["Annihilation Cannons", "rain"], ["Iron Barrage", "arcs"], ["Titan Breaker", "crack"], ["Reactor Overload", "nova"]], 1] });
{ const B = { pn_niv: [["rain", "lances", "wave"], "shards"], pn_niva: [["rain", "lances", "wave"], "shards"], pn_vor: [["lances", "rain", "crush"], "nova"], pn_vora: [["lances", "rain", "crush"], "nova"] };
  for (const k in B) { const F = PN_FX[k], [seq, sig] = B[k]; BMV[k] = { col: F[2], seq, sig }; BMV_NM[k] = {}; seq.forEach((a, i) => BMV_NM[k][a] = F[3][i][0]); BMV_NM[k][sig] = F[3][3][0]; } }
Object.assign(PN_PUP, { pn_niv: "niv_d", pn_niva: "niv_a", pn_vor: "vor_d", pn_vora: "vor_a" });
Object.assign(PN_SC, { pn_niv: ["niv_d", 1], pn_niva: ["niv_a", 1], pn_vor: ["vor_d", 1], pn_vora: ["vor_a", 1] });
Object.assign(PN_MSC, { pn_niv: 2.8, pn_niva: 2.8, pn_vor: 2.8, pn_vora: 2.8 });
Object.assign(CRC_FACE, { pn_niv: -1.2, pn_niva: -1.2, pn_vor: -Math.PI / 2, pn_vora: -Math.PI / 2 });
Object.assign(EFX_EL, { pn_niv: "ice", pn_niva: "ice", pn_vor: "fire", pn_vora: "fire" });
MON_WAVE.pn_niv = MON_WAVE.pn_niva = MON_WAVE.pn_vor = MON_WAVE.pn_vora = "{ }";
Object.assign(TT, { pn_niv: { ac: [.3, .55, .85], sky: ["30,70,170", "120,190,255", "15,30,90", "80,150,240"], hot: [.6, .9, 1], ex: .6 },
  pn_niva: { ac: [.35, .6, .9], sky: ["40,90,210", "170,225,255", "20,40,120", "110,190,255"], hot: [.75, .95, 1], ex: .66 },
  pn_vor: { ac: [1, .7, .25], sky: ["110,60,20", "220,150,50", "40,25,15", "170,90,30"], hot: [1, .75, .2], ex: .85 },
  pn_vora: { ac: [1, .78, .3], sky: ["150,80,20", "255,190,70", "60,30,15", "220,120,40"], hot: [1, .8, .25], ex: .95 } });
Object.assign(AWE, {
  pn_niv: ["Nivalor. The Architects didn't build him, Commander. They found him under the ice and asked him to stand guard.", "Every pylon standing thickens that glacier. Break the pylons and the ice will crack."],
  pn_niva: ["He's awake. That cold is coming from him, Commander. It's freezing our guns in their mounts.", "Those monoliths are drinking the heat out of the whole zone. Break them before we freeze solid."],
  pn_vor: ["Vorakh. An Architect war mind that built itself a body out of a battlefield. That face is all that's left of what it was.", "His pylons are feeding his armour. Take them down and his reactor has to vent."],
  pn_vora: ["Every reactor's lit. He remembers the war, Commander, and he thinks we're the enemy.", "Those foundries are still building for him. Silence them and the line stops."] });
Object.assign(PN_TP_SAY, {
  pn_niv: ["The glacier's cracking! Whatever is under there is waking up!", "His core's burning through the ice. Hit it now, before he's free!"],
  pn_niva: ["It's getting colder, Commander. Our guns are icing over. Push through it!", "Everything he has is gathering in that core. When it goes, it all goes. Hold!"],
  pn_vor: ["His reactor's spinning up! He's waking, Commander, and he's angry!", "He's venting steam from every joint. He's running hot. Keep hitting him!"],
  pn_vora: ["His shoulder cannons are turning on us. Spread the fleet!", "His chest is opening. That's the World Engine. Everything we have, Commander. Now!"] });
AV_X.push(["pn_niv", "Nivalor"], ["pn_vor", "Vorakh"]); AV_XIDS.push("pn_niv", "pn_vor");
PN_TWO.push("niv", "vor");
Object.assign(PN_ASC_SAY, { niv: "The ice is breaking open across the whole Abyss. Nivalor is rising, Commander, and he's bringing the Last Winter.",
  vor: "The Crucible is firing every foundry at once. Vorakh is coming in his true form. Two hours, Commander." });
PN_CHRON.push(["niv", "The Frozen Eternal", "The Judgment was not the end. Beneath a dead world the Architects named the Cryogenic Abyss, something older than the seals has opened its eyes. Nivalor does not hate us. He only knows the prison must stay frozen."],
  ["vor", "The Iron Sovereign", "In the Crucible, a foundry the size of a world has started its engines again. The mind that built them never stopped. Vorakh remembers the Architects, remembers the war, and has judged us unworthy of what they left behind."]);
/* the components, in their own shapes */
{ const c0 = pnCompModel; pnCompModel = (k, D) => { if (!["pnc_niv", "pnc_niva", "pnc_vor", "pnc_vora"].includes(k)) return c0(k, D);
    const g = new TH.Group(), F = D.forms.find(F => F.comp && F.comp.m === k), col = pnColN(F.col || D.col), add = (geo, mat, x, y, z) => { const m = new TH.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); g.add(m); return m; };
    const glow = new TH.MeshBasicMaterial({ color: col, toneMapped: false });
    if (D.k === "niv") { const ice = new TH.MeshStandardMaterial({ color: k === "pnc_niva" ? 0x0e1830 : 0x7aa8d8, emissive: col, emissiveIntensity: .25, roughness: .12, metalness: .1 });
      add(new TH.CylinderGeometry(.0, .55, 3.6, 6), ice, 0, .6); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4, m = add(new TH.CylinderGeometry(0, .28, 1.8, 6), ice, Math.cos(a) * .55, -.4, Math.sin(a) * .55); m.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); }
      add(new TH.SphereGeometry(.22, 12, 8), glow, 0, .4); }
    else { const metal = new TH.MeshStandardMaterial({ color: 0x2a2826, roughness: .4, metalness: .85 }), yel = new TH.MeshStandardMaterial({ color: 0x8a6a10, roughness: .45, metalness: .6 });
      add(new TH.CylinderGeometry(.7, .9, 2.4, 8), metal, 0, -.2); add(new TH.CylinderGeometry(.75, .75, .4, 8), yel, 0, .7); add(new TH.CylinderGeometry(.35, .35, 1.1, 12), glow, 0, 1.4);
      if (k === "pnc_vora") for (let i = 0; i < 3; i++) add(new TH.CylinderGeometry(.12, .16, 1.6, 6), metal, -.4 + i * .4, 1.6, .5); }
    g.add(pnGlowSp(F.col || D.col, 5, .35)); g.userData.eng = []; return g; }; }
/* their puppets' motion: slow and heavy, as the owner likes it. a = { wu, st, sig }: the wind-up before a move, the strike */
PN_ANIM.niv_d = PN_ANIM.niv_a = (J, s, a, k) => { const aw = PN_PUP[k] === "niv_a" ? 1 : .45, { wu, st } = a;
  ppR(J.torso, 0, .03 * aw * Math.sin(s * .3), .02 * Math.sin(s * .45) + wu * .06 - st * .08); ppP(J.torso, 0, .05 * Math.sin(s * .45) + wu * .1, 0);   /* breathing, the weight of him */
  ppR(J.head, .03 * Math.sin(s * .37), .12 * aw * Math.sin(s * .22) + .03 * Math.sin(s * .61), .03 * Math.sin(s * .45 + 1) + wu * .14 - st * .12);   /* the slow look across the field */
  ppR(J.ck1, .03 * Math.sin(s * .5), 0, -.03 - .04 * Math.sin(s * .55) - st * .1); ppR(J.ck2, .02 * Math.sin(s * .5 - .7), 0, -.05 * Math.sin(s * .55 - .9) - st * .1);   /* the cloak of crystal swaying */
  ppR(J.auR, .03 * Math.sin(s * .4), 0, .05 * Math.sin(s * .35) + wu * .38 - st * .18); ppR(J.afR, 0, 0, .04 * Math.sin(s * .4 + 1) + wu * .2 + st * .15); ppR(J.wrR, 0, .1 * Math.sin(s * .3), .05 * Math.sin(s * .5) + st * .2);   /* the hand with the orb lifts as he gathers */
  for (let j = 0; j < 4; j++) { ppR(J["cR" + j], 0, 0, -.1 - .08 * Math.sin(s * .6 + j * .5) * aw - st * .25); ppR(J["dR" + j], 0, 0, -.08 - st * .2); }
  ppR(J.auL, .03 * Math.sin(s * .42), 0, .03 * Math.sin(s * .33) - wu * .3 + st * .6); ppR(J.afL, 0, 0, .05 + wu * .25 + st * .35); ppR(J.wrL, 0, 0, .05 * Math.sin(s * .5));   /* the fist draws back, then comes down */
  ppR(J.thR, 0, 0, .02 * Math.sin(s * .45)); ppR(J.thL, 0, 0, -.02 * Math.sin(s * .45)); };
PN_ANIM.vor_d = PN_ANIM.vor_a = (J, s, a, k) => { const aw = PN_PUP[k] === "vor_a" ? 1 : .4, { wu, st, sig } = a, step = x => { const f = x - Math.floor(x); return Math.floor(x) + pnSm(Math.min(1, f * 3)); };
  ppP(J.torso, 0, .14 * Math.sin(s * .55) + wu * .15, 0); ppR(J.torso, .015 * Math.sin(s * .4), .04 * aw * Math.sin(s * .27), .02 * Math.sin(s * .5) + wu * .05 - st * .08);   /* hovering, heavy */
  ppR(J.hull, .04 * Math.sin(s * .55 - .7), 0, .05 * Math.sin(s * .5 - .9) - st * .06);   /* the hull swings a beat behind */
  const look = Math.sin(step(s * .12) * 2.1) * .22 * aw; ppR(J.head, 0, look, .03 * Math.sin(s * .4) + wu * .1 - st * .1);   /* the head turns in mechanical steps */
  pnAx(J.rx, [1, 0, 0], s * (.35 + aw * .9) + st * 4);   /* the reactor turning */
  ppR(J.twR, 0, .22 * aw * Math.sin(s * .17) + wu * .5 - st * .2, 0); ppR(J.twL, 0, -.22 * aw * Math.sin(s * .17 + .8) - wu * .5 + st * .2, 0);   /* the canister towers swing to bear */
  const op = sig ? Math.max(wu, st) : 0; ppR(J.cpR, 0, .9 * op, 0); ppR(J.cpL, 0, -.9 * op, 0);   /* the chest opens for the signature */
  for (const [n, sg] of [["R", 1], ["L", -1]]) { ppR(J["au" + n], .03 * sg * Math.sin(s * .45), 0, .04 * Math.sin(s * .5 + sg) - wu * .35 + st * .75); ppR(J["af" + n], 0, 0, .05 + wu * .55 - st * .15); ppR(J["fi" + n], .05 * Math.sin(s * .6 + sg), 0, .04 * Math.sin(s * .7)); } };
/* the zones on the map: snow drifting round Nivalor, sparks and smoke rising round Vorakh */
{ const f0 = pnFx; pnFx = (D, mk) => { const g = f0(D, mk); if (D.k !== "niv" && D.k !== "vor") return g; try { const n = 160, P = new Float32Array(n * 3), S = Array.from({ length: n }, () => [Math.random(), Math.random(), Math.random(), Math.random()]), geo = new TH.BufferGeometry();
      geo.setAttribute("position", new TH.BufferAttribute(P, 3)); const pts = new TH.Points(geo, new TH.PointsMaterial({ color: D.k === "niv" ? 0xdff4ff : 0xffb040, size: D.k === "niv" ? .14 : .1, transparent: true, opacity: .8, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false })); g.add(pts);
      pts.onBeforeRender = () => { const t = performance.now(); for (let i = 0; i < n; i++) { const s = S[i], j = i * 3, u = (s[0] + t * (D.k === "niv" ? -.00002 : .00004) * (.6 + s[1])) % 1, uu = u < 0 ? u + 1 : u, a = s[2] * TAU + t * .00004 * (D.k === "niv" ? 1 : 0);
          P[j] = Math.cos(a) * (1.5 + s[3] * 4) + Math.sin(t * .0003 + s[3] * 9) * .3; P[j + 1] = -4 + uu * 10; P[j + 2] = Math.sin(a) * (1.5 + s[3] * 4); } geo.attributes.position.needsUpdate = true; }; } catch (e) {} return g; }; }
