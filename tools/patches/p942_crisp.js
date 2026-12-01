/* ---------- v942 Solarion's cage and gems made crisp (owner: "what else can we do to make him sharper? i want to see sharp crisper popping
   details especially around his infinity stones and rings") ----------
   The rings are sculpted finer (0.018, nearly twice the detail) with deeper panel seams and a row of polished gold rivets inside each
   rim, and kept at 150,000 triangles. The cage wears a clear-coat over its gold (a second, glassy layer of highlight on top of the
   metal), so its edges catch sharp pin-points of light. The gems are no longer sculpted: each is a real cut stone built in the game
   (an eight-sided crown with a table on top, a pavilion beneath, every facet flat and catching light on its own), polished glass
   over its own inner fire, set in a polished gold bezel with six claws; they turn slowly in their settings so the facets flash. Their
   glow sits behind the stone now, so the facets stay sharp in front of it.
   Owner, then: "more glow and elemental effects and energies emanating from the infinity stones". Every stone pours out its own
   energy: motes of its light spiralling out of it, waves of force rippling round its setting, and arcs of its lightning snapping off
   it; and each has its own element on top: the blue stone ripples space in rings, the gold one throws a beam of light, the red one
   breathes a swirling mist, the violet one crackles with far more lightning, the green one turns rings of time round itself, the
   orange one burns with rising flame. All of it surges as Solarion winds up and blazes on the strike. */
solMetalMat = function () { if (solMetalMat.P) return solMetalMat.P; const b0 = pnSculptMat(), m = new TH.MeshPhysicalMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1.25, clearcoat: .7, clearcoatRoughness: .06 });
  m.onBeforeCompile = b0.userData.obc; m.userData.obc = b0.userData.obc; m.customProgramCacheKey = () => "solclear"; return solMetalMat.P = m; };
const SOL_GEO = {};
function solGemGeo() { if (SOL_GEO.g) return SOL_GEO.g; const cr = new TH.CylinderGeometry(.55, 1, .36, 8, 1); cr.translate(0, .18, 0); const pv = new TH.ConeGeometry(1, 1.15, 8, 1); pv.rotateX(Math.PI); pv.translate(0, -.575, 0);
  const g = new TH.BufferGeometry(), a = cr.toNonIndexed(), b = pv.toNonIndexed(), P = new Float32Array(a.attributes.position.array.length + b.attributes.position.array.length); P.set(a.attributes.position.array); P.set(b.attributes.position.array, a.attributes.position.array.length);
  g.setAttribute("position", new TH.BufferAttribute(P, 3)); g.computeVertexNormals(); cr.dispose(); pv.dispose(); a.dispose(); b.dispose(); return SOL_GEO.g = g; }
function solGemMat(c) { const K = "m" + c; if (SOL_GEO[K]) return SOL_GEO[K]; const col = new TH.Color(c); return SOL_GEO[K] = new TH.MeshPhysicalMaterial({ color: col, emissive: col, emissiveIntensity: .7, metalness: 0, roughness: .03, clearcoat: 1, clearcoatRoughness: .02, flatShading: true, envMapIntensity: 2.6, transparent: true, opacity: 1 }); }
function solGoldMat() { return SOL_GEO.gold || (SOL_GEO.gold = new TH.MeshPhysicalMaterial({ color: 0xe0a53a, metalness: 1, roughness: .12, clearcoat: .8, clearcoatRoughness: .05, envMapIntensity: 1.6, transparent: true, opacity: 1 })); }
{ const g0 = solGems; solGems = (o, J, s, a, k) => { g0(o, J, s, a, k); const G = SOL_G.get(o); if (!G) return;
    if (!G.cut) { G.cut = 1; G.forEach((e, i) => { const x = solRX(k, i), c = x && x.c; if (!c) return; const up = new TH.Vector3().copy(e.g.position).normalize();
        const set = new TH.Group(); set.quaternion.setFromUnitVectors(new TH.Vector3(0, 1, 0), up); e.g.add(set);
        const gem = new TH.Mesh(solGemGeo(), solGemMat(c)); gem.scale.set(.36, .4, .36); gem.position.y = .06; gem.renderOrder = 11; set.add(gem); e.gem = gem;
        const bz = new TH.Mesh(new TH.TorusGeometry(.38, .055, 10, 44), solGoldMat()); bz.rotation.x = Math.PI / 2; bz.position.y = -.02; bz.renderOrder = 11; set.add(bz);
        for (let q = 0; q < 6; q++) { const pr = new TH.Mesh(new TH.ConeGeometry(.035, .16, 6), solGoldMat()), an = q / 6 * TAU; pr.position.set(Math.cos(an) * .36, .08, Math.sin(an) * .36); pr.rotation.set(Math.sin(an) * .5, 0, -Math.cos(an) * .5); pr.renderOrder = 11; set.add(pr); }
        /* the glow behind the stone: smaller and softer at its heart, so the facets read in front of it */
        solGemFx(e, set, c, i);
        e.core.scale.multiplyScalar(.6); e.core.renderOrder = 8; e.halo.renderOrder = 8; e.halo.scale.multiplyScalar(1.3); e.aura.renderOrder = 8; }); }
    for (const e of G) { if (!e.gem) continue; e.gem.rotation.y = s * (.25 + e.f * .1) + e.ph; e.gem.material.emissiveIntensity = .55 + .25 * Math.sin(s * e.f + e.ph) + (a.wu || 0) * .5 + (a.st || 0) * .9; e.core.material.opacity *= .5; try { solGemFxTick(e, s, a); } catch (x) {} } }; }

/* each stone's energies, in the setting's frame (+y straight out of the ring) */
function solGemFx(e, set, c, i) { const col = new TH.Color(c), add = (geo, op) => { const m = new TH.Mesh(geo, new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false, side: TH.DoubleSide })); m.renderOrder = 10; set.add(m); return m; };
  const N = i === 2 || i === 5 ? 46 : 28, P = new Float32Array(N * 3), C = new Float32Array(N * 3), ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(P, 3)); ge.setAttribute("color", new TH.BufferAttribute(C, 3));
  const pts = new TH.Points(ge, new TH.PointsMaterial({ size: i === 2 ? .16 : .1, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false })); pts.frustumCulled = false; pts.renderOrder = 10; set.add(pts);
  const waves = [0, 1].concat(i === 0 ? [2, 3] : []).map(() => { const m = add(new TH.RingGeometry(.4, .47, 56), .7); m.rotation.x = -Math.PI / 2; return m; });
  e.fx = { col, N, P, C, pts, waves, bolts: [], bt: -1, i };
  if (i === 1) { const g = new TH.CylinderGeometry(.01, .09, 3.2, 10, 1, true); g.translate(0, 1.7, 0); e.fx.beam = add(g, .55); const g2 = new TH.CylinderGeometry(.005, .03, 3.4, 8, 1, true); g2.translate(0, 1.8, 0); e.fx.beam2 = add(g2, .9); e.fx.beam2.material.color = new TH.Color(0xffffff).lerp(col, .3); }
  if (i === 4) e.fx.time = [0, 1, 2].map(q => { const m = add(new TH.TorusGeometry(.6 + q * .18, .014, 6, 64), .75); return m; }); }
function solGemFxTick(e, s, a) { const F = e.fx; if (!F) return; const wu = a.wu || 0, st = a.st || 0, pw = 1 + wu * .8 + st * 1.6, i = F.i;
  /* motes spiralling out (the red mist wider and slower, the orange flame rising in a column) */
  for (let j = 0; j < F.N; j++) { const sp = i === 2 ? .22 : i === 5 ? .5 : .35, u = ((s * sp * (1 + st) + j / F.N) % 1 + 1) % 1, an = j * 2.399 + s * (i === 2 ? .6 : 1.6), r = i === 5 ? .12 + u * .25 : .2 + u * (i === 2 ? 1.3 : .9);
    F.P[j * 3] = Math.cos(an) * r * .7; F.P[j * 3 + 1] = .1 + u * (i === 5 ? 2.2 : i === 2 ? .9 : 1.5) * pw; F.P[j * 3 + 2] = Math.sin(an) * r * .7; const lv = (1 - u) * Math.min(1, u * 6) * (.8 + .4 * st); F.C[j * 3] = F.col.r * lv; F.C[j * 3 + 1] = F.col.g * lv; F.C[j * 3 + 2] = F.col.b * lv; }
  F.pts.geometry.attributes.position.needsUpdate = true; F.pts.geometry.attributes.color.needsUpdate = true;
  /* waves of force rippling out round the setting */
  F.waves.forEach((m, q) => { const u = ((s * (i === 0 ? .55 : .4) * (1 + st) + q / F.waves.length) % 1 + 1) % 1; m.scale.setScalar(.6 + u * (i === 0 ? 4.5 : 3) * (1 + st * .5)); m.material.opacity = (1 - u) * (1 - u) * (.55 + .35 * st + .2 * wu); });
  if (F.beam) { const k = .6 + .3 * Math.sin(s * 2.3) + st; F.beam.scale.set(1 + st, .7 + .3 * k + st * .8, 1 + st); F.beam.material.opacity = Math.min(1, .35 * k); F.beam2.scale.y = F.beam.scale.y; F.beam2.material.opacity = Math.min(1, .6 * k); }
  if (F.time) F.time.forEach((m, q) => { m.rotation.set(Math.PI / 2 + Math.sin(s * .4 + q) * .6, s * (q % 2 ? -.6 : .8) * (1 + st), q * 1.1); m.material.opacity = .45 + .25 * Math.sin(s * 1.3 + q) + st * .3; });
  /* arcs of its lightning snapping off it (the violet stone far more) */
  if (s - F.bt > .11) { F.bt = s; for (const b of F.bolts) { b.parent.remove(b); b.geometry.dispose(); b.material.dispose(); } F.bolts = []; const n = (i === 3 ? 3 : 1) + Math.round(wu * 1.5 + st * 3);
    for (let q = 0; q < n; q++) { const d = new TH.Vector3((Math.random() - .5) * 1.6, .4 + Math.random() * .8, (Math.random() - .5) * 1.6).normalize().multiplyScalar(.7 + Math.random() * (i === 3 ? 1.2 : .7) * pw), pts = [];
      for (let k = 0; k <= 6; k++) { const v = d.clone().multiplyScalar(k / 6); v.y += .08; if (k && k < 6) v.add(new TH.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(.16)); pts.push(v); }
      const m = new TH.Mesh(new TH.TubeGeometry(new TH.CatmullRomCurve3(pts), 14, .016 + st * .01, 4, false), new TH.MeshBasicMaterial({ color: new TH.Color(0xffffff).lerp(F.col, .85), transparent: true, opacity: .95, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.renderOrder = 10; e.gem.parent.add(m); F.bolts.push(m); } }
  /* and the stone's own glow, brighter */
  e.aura.material.opacity = Math.min(1, e.aura.material.opacity * 1.5 + .1 * st); e.aura.scale.multiplyScalar(1.25); }
