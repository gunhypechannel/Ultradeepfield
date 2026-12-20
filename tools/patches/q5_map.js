
/* ---------- v1260 THE CUBE QUEEN ON THE MAP (owner: "build all of the rest"): after the first Eclipse she holds station near the heart of
   the galaxy as the twelfth Titan, the endgame of the Pantheon, ringed by her five Lattice Anchors (the anchor hunt: break three, the
   Keeper's Light opens her). Her map model is the coded goddess of the reveal. She fights in two forms; her loot is her own Lattice Shards,
   Firstborn Essence and Pantheon points (all earned, nothing sold). The owner previews her on the map from the Battle Lab ("On map"),
   on the preview record only, so the live record stays untouched until she wakes. ---------- */
setTimeout(() => { try {
  if (typeof PN_SAY !== "undefined") { PN_SAY.aw_cq = QW_L.q3; PN_SAY.tr_cq = QW_L.q2; }
  const b0 = pnBuild; pnBuild = function (k) { if (k !== "pn_cq" && k !== "pn_cqf") return b0.apply(this, arguments);
    try { const g = new TH.Group(), o = qwGoddess({ tier: MOBILE ? 2 : 1 }, TH.AdditiveBlending), P = o.userData.P; g.userData.eng = []; g.userData.engCol = [0xffffff, pnColN(k === "pn_cqf" ? "#ff9a4a" : "#ffc864")]; g.userData.keepGeo = 1;
      try { P.emb.uniforms.uA.value = 0; } catch (e) {} o.scale.setScalar(.06); o.position.y = -2.1; o.rotation.y = Math.PI; g.add(o); g.userData.qw = o;
      try { qwGoddessPose(o, 0, { spread: k === "pn_cqf" ? .7 : .3, storm: k === "pn_cqf" ? 1 : .5, look: 0 }); } catch (e) {}
      const h = pnGlowSp(k === "pn_cqf" ? "#ff9a4a" : "#ffc864", 9, .22); h.userData.fx = 1; g.add(h); return g; } catch (e) { return b0.apply(this, arguments); } };
} catch (e) {} }, 0);
