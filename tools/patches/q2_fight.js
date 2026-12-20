/* ---------- WIP · THE CUBE QUEEN, HER FIGHT (branch wip-cube-queen; not released). Her battle model is the goddess of the reveal (qwGoddess):
   in a battle report she is a Titan-class station drawn as a live 3D puppet, like the Titans, posed by the strike phase (arms spreading,
   lattice lightning, a clenched fist as a move fires), with her rim aura, halo, embers and crown. A gold battle palette of her own. She is
   not placed on the map: the owner previews the fight from the Lab (stress test "Titan · The Cube Queen"). ---------- */
setTimeout(() => { try {
  if (!PN_BY.cq) { PN_BY.cq = Object.assign({}, PN_BY.qtz, { k: "cq", n: "The Cube Queen", t: "The Betrayer of the Advisor", cls: "Doomsday Goddess", ch: "The Betrayal", zone: "The Cube" }); }
  if (typeof PN_ANIM !== "undefined" && !PN_ANIM.cq) PN_ANIM.cq = Object.assign({}, PN_ANIM.qtz, { ac: [1, .76, .36], sky: ["255,196,96", "255,150,60", "110,72,28", "255,226,160"], hot: [1, .86, .5] });
  if (!AL.pn_cq) AL.pn_cq = Object.assign({}, AL.pn_qtz, { n: "The Cube Queen" }); PN_M.pn_cq = "cq"; CPROF.pn_cq = CPROF.pn_qtz.slice();
  for (const T of [typeof MON !== "undefined" ? MON : null, typeof TT !== "undefined" ? TT : null, typeof TITAN_LEN !== "undefined" ? TITAN_LEN : null, typeof PN_FX !== "undefined" ? PN_FX : null, typeof MIM_STA !== "undefined" ? MIM_STA : null]) if (T && T.pn_qtz != null && T.pn_cq == null) T.pn_cq = typeof T.pn_qtz === "object" ? (Array.isArray(T.pn_qtz) ? T.pn_qtz.slice() : Object.assign({}, T.pn_qtz)) : T.pn_qtz;
  if (typeof MON !== "undefined" && MON.pn_cq) MON.pn_cq.sp = "The Cube Queen";
  const sc0 = stressCases; stressCases = () => { const C = sc0(); if (!C.some(c => c.key === "pn_cq")) C.push({ key: "pn_cq", t: "mim", ic: "✦", n: "Titan · The Cube Queen", form: "", sh: 1, n0: 1, d0: { pn_cq: 1 }, mon: "pn_cq", mk: () => stacksOf({ pn_cq: 1 }, { mon: 30 }, "monster") }); return C; };
  const pl0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k !== "pn_cq") return pl0.apply(this, arguments);
    try { if (!PNR.r) { const cv = document.createElement("canvas"); PNR.r = glNew({ canvas: cv, alpha: true, antialias: true }); PNR.r.setPixelRatio(1); PNR.r.outputEncoding = TH.sRGBEncoding; PNR.r.toneMapping = TH.ACESFilmicToneMapping; PNR.r.toneMappingExposure = .82; PNR.r.setClearColor(0, 0);
          const S = PNR.sc = new TH.Scene(); S.environment = wbEnv(PNR.r); const L1 = new TH.DirectionalLight(0xfff1e0, 1.5); L1.position.set(4, 6, 5); S.add(L1); const L2 = new TH.DirectionalLight(0xffb060, 1.6); L2.position.set(-6, 2.5, -5); S.add(L2);
          S.add(new TH.HemisphereLight(0xffe2b8, 0x283048, .35)); PNR.cam = new TH.PerspectiveCamera(28, 2, .1, 400); }
      if (PNR.k !== k || !PNR.o) { if (PNR.o) PNR.sc.remove(PNR.o); const o = qwGoddess({ tier: G.tier || 1 }, TH.AdditiveBlending), P = o.userData.P;
        /* framed on her body (rings, storm and glow left out of the measure), 1/12 scale so she fits the Titan camera */
        const aura = [...P.rings, P.fim]; aura.forEach(a => a.visible = false); o.scale.setScalar(1 / 12); o.rotation.y = -.35; PNR.sc.add(o); o.updateMatrixWorld(true);
        const bb = new TH.Box3().setFromObject(o), size = bb.getSize(new TH.Vector3()), ctr = bb.getCenter(new TH.Vector3()); o.position.sub(ctr); aura.forEach(a => a.visible = true); P.emb.uniforms.uA.value = 0; /* embers are sized for the reveal's scale */
        const dir = new TH.Vector3(.06, .2, 1).normalize(), span = Math.max(size.x, size.y * 2.1); PNR.cam.far = 400; PNR.cam.position.copy(dir.multiplyScalar(span * 1.1 * MBF_Z)); PNR.cam.lookAt(0, 0, 0); PNR.cam.updateProjectionMatrix(); PNR.o = o; PNR.k = k; }
      const W2 = pnPupW(), H2 = W2 / 2; if (PNR.w !== W2) { PNR.r.setSize(W2, H2, false); PNR.cam.aspect = 2; PNR.cam.updateProjectionMatrix(); PNR.w = W2; }
      const a = clamp(pnAtkPh(b, T) || 0, 0, 1), sec = t / 1000; qwGoddessPose(PNR.o, sec, { spread: .25 + .75 * a, bolt: .25 + .75 * a, clench: a, storm: .5 + .5 * a, reach: 0, look: Math.sin(sec * .2) * .12 });
      PNR.r.render(PNR.sc, PNR.cam); return PNR.r.domElement; } catch (e) { return null; } };
} catch (e) {} }, 0);
