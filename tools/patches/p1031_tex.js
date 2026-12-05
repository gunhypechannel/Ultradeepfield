/* ---------- v1031 every live-event set piece has surface (owner: "There should be no soft solid color objects, everything needs to have
   texture and surface"). The Wyrm's segments are ribbed chitin plates, Aeon's crystals are faceted, veined ice, the Hive's nests are living
   sacs and its swarm is a cloud of armoured drones instead of glowing dots. The materials come from the reels' own surface kit (rmKit). ---------- */
const TX31 = { kit() { return rmKit(MOBILE ? 1 : 0); },
  /* a lumpy organic shell: a sphere pushed in and out by layered sines, normals rebuilt */
  sac(seed) { const g = new TH.SphereGeometry(1, MOBILE ? 18 : 28, MOBILE ? 12 : 20), p = g.attributes.position, r = rnd(seed);
    const k = [r() * 6, r() * 6, r() * 6, r() * 6]; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const d = 1 + .12 * Math.sin(x * 5 + k[0]) * Math.sin(y * 4 + k[1]) + .07 * Math.sin(z * 9 + k[2]) + .04 * Math.sin((x + y) * 13 + k[3]); p.setXYZ(i, x * d, y * d * 1.25, z * d); }
    g.computeVertexNormals(); return g; },
  /* an irregular crystal: a subdivided octahedron, stretched and jittered, flat-faceted */
  crystal() { const g = new TH.OctahedronGeometry(1, 1).toNonIndexed(), p = g.attributes.position, r = rnd(771), J = new Map();
    for (let i = 0; i < p.count; i++) { const key = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(); if (!J.has(key)) J.set(key, [(r() - .5) * .28, (r() - .5) * .28, (r() - .5) * .28]); const j = J.get(key); p.setXYZ(i, (p.getX(i) + j[0]) * .55, (p.getY(i) + j[1]) * 1.7, (p.getZ(i) + j[2]) * .55); }
    g.computeVertexNormals(); return g; },
  /* a drone: the Hive's armoured beetle hull, a squashed, keeled shape */
  drone() { const g = new TH.OctahedronGeometry(.5, 1); g.scale(.95, .42, 1.45); const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > .05) p.setY(i, p.getY(i) * 1.5); g.computeVertexNormals(); return g; } };
(() => { try {
  /* the Wyrm: its ring segments become thick ribbed chitin, embers glowing in the seams */
  const w0 = FIN_SET.wym; FIN_SET.wym = function (W, t, F) { w0(W, t, F); const X = W.fin; if (!X || !X.segM || X.tx31) return; X.tx31 = 1; const K = TX31.kit().K;
    X.segM.geometry = new TH.TorusGeometry(1, .38, MOBILE ? 10 : 14, MOBILE ? 24 : 36);
    X.segM.material = new TH.MeshStandardMaterial({ map: K.chitin.map, normalMap: K.chitin.nrm, normalScale: new TH.Vector2(1.8, 1.8), color: 0xc08a60, emissive: 0xff6a20, emissiveMap: K.chitin.map, emissiveIntensity: 8, metalness: .35, roughness: .45 }); };
  /* Aeon: the frozen crystals become faceted, veined ice */
  const a0 = FIN_SET.aex; FIN_SET.aex = function (W, t, F) { a0(W, t, F); const X = W.fin; if (!X || !X.cry || X.tx31) return; X.tx31 = 1; const K = TX31.kit().K;
    X.cry.geometry = TX31.crystal();
    X.cry.material = new TH.MeshStandardMaterial({ color: 0xe4f6ff, map: K.stone.map, normalMap: K.stone.nrm, normalScale: new TH.Vector2(1.5, 1.5), roughness: .22, metalness: .15, emissive: 0x5aaaff, emissiveMap: K.stone.map, emissiveIntensity: 6, flatShading: true, transparent: true, opacity: .96 });
    for (const R of X.rings || []) { R.m.material.map = K.stone.map; R.m.material.needsUpdate = true; } };
  /* the Hive: living nest sacs at every nest, and a swarm of armoured drones riding the swarm's own paths */
  const b0 = FIN_SET.brd; FIN_SET.brd = function (W, t, F) { b0(W, t, F); const X = W.fin; if (!X || !X.nest) return; const K = TX31.kit().K;
    if (!X.tx31) { X.tx31 = 1;
      const sm = new TH.MeshStandardMaterial({ map: K.chitin.map, normalMap: K.chitin.nrm, normalScale: new TH.Vector2(1.6, 1.6), color: 0x9aaa5a, emissive: 0x9cff40, emissiveMap: K.chitin.map, emissiveIntensity: 0, metalness: .2, roughness: .55 });
      X.sacs = X.nest.map((n, i) => { const m = new TH.Mesh(TX31.sac(410 + i), sm.clone()); m.position.set(n.p.x, n.p.y, n.p.z); m.scale.setScalar(22); X.grp.add(m); n.ring.visible = false; return m; });
      const ND = MOBILE ? 420 : 900, dm = new TH.MeshStandardMaterial({ map: K.chitin.map, normalMap: K.chitin.nrm, color: 0x8a9a50, emissive: 0x9cff40, emissiveMap: K.chitin.map, emissiveIntensity: 5, metalness: .3, roughness: .5 });
      X.dr = new TH.InstancedMesh(TX31.drone(), dm, ND); X.dr.frustumCulled = false; X.grp.add(X.dr); X.drP = new Float32Array(ND * 3); X.drStep = Math.max(1, Math.floor(X.NS / ND));
      if (X.sw && X.sw.material) X.sw.material.size *= .45; }
    for (let i = 0; i < X.sacs.length; i++) { const n = X.nest[i], m = X.sacs[i], o = n.s.material.opacity; m.visible = o > .02; m.material.emissiveIntensity = o * (7 + 2 * Math.sin(t * .004 + i)); m.scale.setScalar(22 * (.9 + .1 * Math.sin(t * .003 + i * 1.7))); m.rotation.y = t * .0002 + i; n.s.material.opacity = o * .45; }
    const P = X.sw.P, M = X.M || new TH.Matrix4(), Q = new TH.Quaternion(), V = new TH.Vector3(), D = new TH.Vector3(), S = new TH.Vector3(), Z = new TH.Vector3(0, 0, 1), ND = X.dr.count;
    for (let i = 0; i < ND; i++) { const j = i * X.drStep * 3, x = P[j], y = P[j + 1], z = P[j + 2], q = i * 3; V.set(x, y, z);
      const C = X.sw.C; if (y < -1e4 || C[j] + C[j + 1] + C[j + 2] < .06) { M.makeScale(1e-4, 1e-4, 1e-4); X.dr.setMatrixAt(i, M); continue; }
      D.set(x - X.drP[q], y - X.drP[q + 1], z - X.drP[q + 2]); if (D.lengthSq() > 1e-6) Q.setFromUnitVectors(Z, D.normalize()); S.setScalar(4.2); M.compose(V, Q, S); X.dr.setMatrixAt(i, M); X.drP[q] = x; X.drP[q + 1] = y; X.drP[q + 2] = z; }
    X.dr.instanceMatrix.needsUpdate = true; };
} catch (e) { console.warn("p1031 tex", e); } })();

/* every other piece of every set piece: whatever plain material it was built with gets the surface kit's texture and relief. Lit materials
   take stone (cool colours) or metal (warm, gold); unlit glow shapes (rings, discs, beams) take the stone grain as their map so they read as
   energy with structure rather than flat paint. Sprites and point clouds (light) are left alone. Runs again whenever the piece adds meshes. */
TX31.tex = function (X) { if (!X || !X.grp) return; const n = X.grp.children.length; if (X.txN === n) return; X.txN = n; const K = TX31.kit().K, seen = X.txSeen || (X.txSeen = new Set());
  X.grp.traverse(o => { if (!(o.isMesh || o.isInstancedMesh) || o.isSprite || o.isPoints) return; const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach(m => { if (!m || seen.has(m) || m.map || m.userData.tx31) return; seen.add(m); m.userData.tx31 = 1; const c = m.color ? m.color : new TH.Color(1, 1, 1), warm = c.r > c.b * 1.15;
      if (m.isMeshStandardMaterial || m.isMeshPhongMaterial || m.isMeshLambertMaterial) { const S = warm ? K.metal : K.stone; m.map = S.map; m.normalMap = S.nrm; if (m.normalScale) m.normalScale.set(1.4, 1.4); if (m.emissive && m.emissive.getHex() && !m.emissiveMap) { m.emissiveMap = S.map; m.emissiveIntensity = Math.max(m.emissiveIntensity || 1, 1) * 3.5; } }
      else if (m.isMeshBasicMaterial) { m.map = K.stone.map; }
      m.needsUpdate = true; }); }); };
(() => { try { for (const k of ["lev", "krk", "vae", "khz", "med", "wym", "aex", "brd"]) { const f0 = FIN_SET[k]; if (!f0) continue; FIN_SET[k] = function (W, t, F) { f0(W, t, F); try { TX31.tex(W.fin); } catch (e) {} }; } } catch (e) { console.warn("p1031 tex2", e); } })();
