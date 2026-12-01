/* ---------- v939 Solarion's cage rebuilt after the painting, in gold and vibranium (owner: "i want sharp clean popping details and his cage
   to be like a gold and vibranium material with metallic like finish", "what can we do better to make him look more like his art?
   what elements are we missing?", then "build it all") ----------
   The cage is re-sculpted (tools/sculpt/pn_sol.py) as the painting's megastructure: five wide flat bands hugging the star at different
   tilts and a broken outer ring, dark vibranium plate with polished gold rims, panel seams, rows of lit windows, emitter nodes with
   burning cores and gold collars, antenna spires on the outer ring; sculpted fine (0.026) so every edge is crisp. The star is bigger,
   pressing against the bands. New: the polar beam spearing through the poles, lightning arcing from the star to the rings, and a
   field of debris drifting round it. Each ring turns slowly on its own axis; they tighten on the star as it swells and fly out when
   it strikes, when the beam flares and the lightning storms. */
function solMetalMat() { if (solMetalMat.M) return solMetalMat.M; const b0 = pnSculptMat(), m = b0.clone(); m.onBeforeCompile = b0.userData.obc; m.userData.obc = b0.userData.obc; m.customProgramCacheKey = () => "solmetal"; m.envMapIntensity = 1.25; return solMetalMat.M = m; }
{ const b0 = pnPupBuild; pnPupBuild = k => { const g = b0(k); if (g && k === "pn_sol") { const sm = pnSculptMat(); g.traverse(o => { if (o.isMesh && o.material === sm) o.material = solMetalMat(); }); } return g; }; }
PN_ANIM.sol = (J, s, a, k) => { const wu = a.wu || 0, st = a.st || 0, SP = [.11, -.08, .065, -.05, .09, .035];
  for (let i = 0; i < 6; i++) { const j = J["ring" + i], n = pnPX(k, "ring" + i); if (!j || !n) continue; pnAx(j, n, s * SP[i] * (1 + st * 2.5) + (st - wu) * .4 * (i % 2 ? -1 : 1)); pnQ.setFromAxisAngle(pnV.set(1, 0, 0), .04 * Math.sin(s * .6 + i * 2)); j.quaternion.premultiply(pnQ);
    j.scale.setScalar(1 + st * .09 - wu * .045 + .008 * Math.sin(s * .75 + i)); } if (J.star) J.star.scale.setScalar(1); };
/* the beam, the lightning and the debris, built once per copy beside its star */
const SOL_X = new WeakMap();
function solExtras(o, J, s, a, B) { let X = SOL_X.get(o); const wu = a.wu || 0, st = a.st || 0;
  if (!X) { X = { g: new TH.Group(), bolts: [], bt: -1 }; J.star.add(X.g);
    const bm = new TH.MeshBasicMaterial({ map: glowTex("255,170,70", 1), color: 0xffb060, transparent: true, opacity: .8, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false, side: TH.DoubleSide });
    X.beam = new TH.Group(); for (let i = 0; i < 2; i++) { const m = new TH.Mesh(new TH.PlaneGeometry(.55, 9.5), bm); m.rotation.y = i * Math.PI / 2; X.beam.add(m); } const core = new TH.Mesh(new TH.CylinderGeometry(.045, .045, 9.5, 6, 1, true), new TH.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); X.beam.add(core); X.g.add(X.beam); X.bm = bm;
    const rg = new TH.MeshStandardMaterial({ color: 0x0e0c10, roughness: .9, metalness: .2 }), rgh = new TH.MeshStandardMaterial({ color: 0x3a2a20, roughness: .7, metalness: .5, emissive: 0x401204, emissiveIntensity: .6 }); X.deb = [];
    for (let i = 0; i < 26; i++) { const r = 3.7 + ((i * 37) % 17) / 17 * 1.6, m = new TH.Mesh(new TH.DodecahedronGeometry(.08 + ((i * 13) % 7) / 7 * .2, 0), i % 4 ? rg : rgh); m.scale.set(1, .6 + (i % 3) * .3, .8); X.g.add(m); X.deb.push([m, r, i * 2.39, ((i * 53) % 19) / 19 - .5, .03 + ((i * 7) % 5) / 5 * .05]); } X.pl = new TH.PointLight(0xff8a30, 5, 14, 1.2); X.g.add(X.pl); SOL_X.set(o, X); }
  /* lit from inside by its own star (in battle the studio's white key and blue rim light are turned down for it) */
  X.pl.intensity = 5 + wu * 3 + st * 6 + .6 * Math.sin(s * 1.9); if (PNR.sc && o.parent === PNR.sc && !X.dim) { X.dim = 1; PNR.sc.traverse(l => { if (l.isDirectionalLight) { l.userData.i0 = l.userData.i0 || l.intensity; l.intensity = l.userData.i0 * .4; } }); }
  /* the beam pulses, and burns brighter on the strike */
  const bp = .7 + .2 * Math.sin(s * 3.1) + wu * .3 + st * .6; X.bm.opacity = Math.min(1, bp * .8); X.beam.scale.set(1 + st * 1.2 + wu * .3, 1, 1 + st * 1.2 + wu * .3);
  for (const [m, r, a0, y, sp] of X.deb) { const an = a0 + s * sp; m.position.set(Math.cos(an) * r, y * 3.2 + .2 * Math.sin(s * .3 + a0), Math.sin(an) * r); m.rotation.set(s * sp * 3 + a0, s * sp * 2, 0); }
  /* lightning from the star's surface out to the rings */
  if (s - X.bt > .1) { X.bt = s; for (const b of X.bolts) { X.g.remove(b); b.geometry.dispose(); } X.bolts = []; const n = 2 + Math.round(wu * 3 + st * 5), R = (B && B.R) || 2;
    for (let q = 0; q < n; q++) { const d = new TH.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), e = d.clone().applyAxisAngle(new TH.Vector3(0, 1, 0), (Math.random() - .5) * .6), r1 = 2.3 + Math.random() * .9, pts = [];
      for (let i = 0; i <= 6; i++) { const u = i / 6, v = d.clone().lerp(e, u).normalize().multiplyScalar(R * (1 - u) + r1 * u); if (i && i < 6) v.add(new TH.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(.28)); pts.push(v); }
      const m = new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(pts), 18, .028 + st * .02, 4, false), new TH.MeshBasicMaterial({ color: q % 3 ? 0xffc070 : 0xfff2d8, transparent: true, opacity: .95, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); X.g.add(m); X.bolts.push(m); } } }
{ const s0 = solStar; solStar = (o, J, s, a) => { s0(o, J, s, a); const B = SOL_B.get(o); if (B && !B.big) { B.big = 1; B.g.scale.setScalar(1); } try { solExtras(o, J, s, a, B); } catch (e) {} }; }
