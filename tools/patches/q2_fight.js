/* ---------- WIP · THE CUBE QUEEN, HER FIGHT (branch wip-cube-queen; not released). Her battle model is the goddess of the reveal (qwGoddess):
   in a battle report she is a Titan-class station drawn as a live 3D puppet, like the Titans, posed by the strike phase (arms spreading,
   lattice lightning, a clenched fist as a move fires), with her rim aura, halo, embers and crown. A gold battle palette of her own. She is
   not placed on the map: the owner previews the fight from the Lab (stress test "Titan · The Cube Queen"). ---------- */
setTimeout(() => { try {
  /* v2 her fight, drafted for the owner's approval: two forms; five Lattice Anchors on the map (like the conductors); break three and the real
     Advisor breaks through inside her (The Keeper's Light): she takes double damage. Stats a step above the Titans: she is the endgame. */
  if (!PN_BY.cq) { const H = PN_H, br = "The real Advisor breaks through inside her, and the Queen is open.";
    PN_BY.cq = Object.assign({}, PN_BY.qtz, { k: "cq", n: "The Cube Queen", t: "The Betrayer of the Advisor", cls: "Doomsday Goddess", ch: "The Betrayal", zone: "The Cube", key: "Queen's Lattice Key", col: "#ffc864", rgb: "255,200,100",
      lore: "The second echo the Architects made: the one set to count. At the last Eclipse she took the Advisor's place, and she has been counting ever since.",
      forms: [{ m: "pn_cq", n: "The Cube Queen, the Betrayer", art: "cq", d: "A colossal empress of Cube stone with the Advisor's face, crowned in turning cubes. Five anchors hold her lattice to the galaxy.", col: "#ffc864", rgb: "255,200,100",
          st: { atk: 9000, sh: 30000, hull: 900000, val: 1600000 }, esc: {},
          comp: { m: "pnc_cq", n: "Lattice Anchor", nm: ["Anchor of the First Name", "Anchor of the Second Name", "Anchor of the Third Name", "Anchor of the Fourth Name", "Anchor of the Fifth Name"], c: 5, hp: 3, role: "conductor", k: .12, ch: 8 * H,
            d: "One of the five anchors that tie her lattice to the galaxy. Win here and you break it for 8 hours: every broken anchor loosens her hold, and with three broken the Keeper's Light opens her." },
          tel: [{ n: "The Count", P: 5 * H, D: 40 * 6e4, o: 0, eff: { atk: 1.45 }, d: "She counts the dead aloud, and every name she counts hits harder." },
            { n: "The Keeper's Light", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 3, d: "Three anchors broken: " + br }],
          mech: ["The Count", "Lattice Lightning", "Crown of Cubes", "Stair of Ruin", "Doomsday Halo", "The Keeper's Light"] },
        { m: "pn_cqf", n: "The Cube Queen Unbound", art: "cq", d: "Her crown has broken open and her halo burns red-gold. Every anchor not broken now feeds the Last Count.", col: "#ff9a4a", rgb: "255,154,74",
          st: { atk: 10500, sh: 26000, hull: 850000, val: 1600000 }, esc: {},
          comp: { m: "pnc_cq", n: "Lattice Anchor", nm: ["Anchor of the First Name", "Anchor of the Second Name", "Anchor of the Third Name", "Anchor of the Fourth Name", "Anchor of the Fifth Name"], c: 5, hp: 4, role: "conductor", k: .12, ch: 6 * H, crimson: 1,
            d: "She has taken the anchors back: each one not broken drives the Last Count. Break four to open the Keeper's Last Light." },
          tel: [{ n: "The Last Count", P: 6 * H, D: 45 * 6e4, o: 0, eff: { atk: 1.35, yatk: .85 }, d: "She counts down the galaxy itself. Your ships feel every number." },
            { n: "The Keeper's Last Light", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 4, d: "Four anchors broken: " + br }],
          mech: ["The Last Count", "Lattice Storm", "Crown Unbound", "Cube Collapse", "Eclipse Halo", "The Keeper's Last Light"] }] }); }
  if (typeof PN_ANIM !== "undefined" && !PN_ANIM.cq) PN_ANIM.cq = Object.assign({}, PN_ANIM.qtz, { ac: [1, .76, .36], sky: ["255,196,96", "255,150,60", "110,72,28", "255,226,160"], hot: [1, .86, .5] });
  for (const F of PN_BY.cq.forms) { if (!AL[F.m]) AL[F.m] = Object.assign({}, AL.pn_qtz, F.st, { n: F.n }); PN_M[F.m] = "cq"; CPROF[F.m] = CPROF.pn_qtz.slice(); }
  /* in the fight she speaks her own lines (voiced), and the real Advisor once, when she breaks through */
  if (typeof PN_TP_SAY !== "undefined") { PN_TP_SAY.pn_cq = [QW_L.q1, QW_L.q2]; PN_TP_SAY.pn_cqf = [QW_L.q3, QW_L.k1]; }
  for (const T of [typeof MON !== "undefined" ? MON : null, typeof TT !== "undefined" ? TT : null, typeof TITAN_LEN !== "undefined" ? TITAN_LEN : null, typeof PN_FX !== "undefined" ? PN_FX : null, typeof MIM_STA !== "undefined" ? MIM_STA : null]) if (T) for (const [a, b] of [["pn_qtz", "pn_cq"], ["pn_qtzf", "pn_cqf"]]) if (T[a] != null && T[b] == null) T[b] = typeof T[a] === "object" ? (Array.isArray(T[a]) ? T[a].slice() : Object.assign({}, T[a])) : T[a];
  if (typeof MON !== "undefined") { if (MON.pn_cq) MON.pn_cq.sp = "The Cube Queen"; if (MON.pn_cqf) MON.pn_cqf.sp = "The Cube Queen Unbound"; }
  const sc0 = stressCases; stressCases = () => { const C = sc0(); [["pn_cq", "Titan · The Cube Queen (form 1)"], ["pn_cqf", "Titan · The Cube Queen (form 2, Unbound)"]].forEach(([k, n]) => { if (!C.some(c => c.key === k)) C.push({ key: k, t: "mim", ic: "✦", n, form: "", sh: 1, n0: 1, d0: { [k]: 1 }, mon: k, mk: () => stacksOf({ [k]: 1 }, { mon: 30 }, "monster") }); }); return C; };
  const pl0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k !== "pn_cq" && k !== "pn_cqf") return pl0.apply(this, arguments); const ub = k === "pn_cqf";
    try { if (!PNR.r) { const cv = document.createElement("canvas"); PNR.r = glNew({ canvas: cv, alpha: true, antialias: true }); PNR.r.setPixelRatio(1); PNR.r.outputEncoding = TH.sRGBEncoding; PNR.r.toneMapping = TH.ACESFilmicToneMapping; PNR.r.toneMappingExposure = .82; PNR.r.setClearColor(0, 0);
          const S = PNR.sc = new TH.Scene(); S.environment = wbEnv(PNR.r); const L1 = new TH.DirectionalLight(0xfff1e0, 1.5); L1.position.set(4, 6, 5); S.add(L1); const L2 = new TH.DirectionalLight(0xffb060, 1.6); L2.position.set(-6, 2.5, -5); S.add(L2);
          S.add(new TH.HemisphereLight(0xffe2b8, 0x283048, .35)); PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); }
      if (PNR.k !== k || !PNR.o) { if (PNR.o) PNR.sc.remove(PNR.o); const o = qwGoddess({ tier: G.tier || 1 }, TH.AdditiveBlending), P = o.userData.P;
        /* framed on her body (rings, storm and glow left out of the measure), 1/12 scale so she fits the Titan camera */
        const aura = [...P.rings, P.fim]; aura.forEach(a => a.visible = false); o.scale.setScalar(1 / 12); o.rotation.y = -.35; PNR.sc.add(o); o.updateMatrixWorld(true);
        const bb = new TH.Box3().setFromObject(o), size = bb.getSize(new TH.Vector3()), ctr = bb.getCenter(new TH.Vector3()); o.position.sub(ctr); aura.forEach(a => a.visible = true); P.emb.uniforms.uA.value = 0; /* embers are sized for the reveal's scale */
        const dir = new TH.Vector3(.06, .2, 1).normalize(), span = Math.max(size.x, size.y * 2.1); PNR.cam.far = 400; PNR.cam.position.copy(dir.multiplyScalar(span * 1.1 * MBF_Z)); PNR.cam.lookAt(0, 0, 0); PNR.cam.updateProjectionMatrix(); PNR.o = o; PNR.k = k; }
      const W2 = pnPupW(), H2 = W2 / 2; if (PNR.w !== W2) { PNR.r.setSize(W2, H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; }
      const a = clamp(pnAtkPh(b, T) || 0, 0, 1), sec = t / 1000; qwGoddessPose(PNR.o, sec, { spread: (ub ? .45 : .25) + (ub ? .55 : .75) * a, bolt: (ub ? .6 : .25) + .4 * a, clench: a, storm: ub ? 1 : .5 + .5 * a, reach: 0, look: Math.sin(sec * .2) * .12 }); { const P = PNR.o.userData.P; P.U.uRim.value = ub ? 1 : .55; P.eyes.forEach(e => e.material.color.setRGB(1, ub ? .7 : 1, ub ? .5 : 1)); }
      PNR.r.render(PNR.sc, PNR.cam); return PNR.r.domElement; } catch (e) { return null; } };
} catch (e) {} }, 0);
