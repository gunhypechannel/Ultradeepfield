/* ---------- v910 Anima's Meshy models: the sealed and the awakened form, textured, made from the owner's paintings (cleaned
   references from Nano Banana Pro, then Meshy image-to-3D). They take the place of the code-built sculpts on the map as soon as they
   load; until then, or with models off, the sculpts show. Each is stood on the sculpt's base and scaled to its height (9 units, x13
   on the map); the files face +Z, the sculpts +X ---------- */
const AN_GLB = { sealed: "anima_sealed", awakened: "anima_awakened" };
function anGlbBody(k) { if (typeof glbGet !== "function" || !glbOn()) return null; const src = glbGet(AN_GLB[k]); if (!src) return null;
  const bb = src.userData.bb || new TH.Box3().setFromObject(src), c = bb.getCenter(new TH.Vector3()), sz = bb.getSize(new TH.Vector3()), m = src.clone(true);
  m.position.set(-c.x, -bb.min.y, -c.z); const turn = new TH.Group(); turn.add(m); turn.rotation.y = Math.PI / 2; turn.scale.setScalar(9 / Math.max(sz.y, .01)); turn.position.y = -4.3;
  m.traverse(o => { if (o.isMesh) { o.userData.nobake = true; const mt = o.material; if (mt && mt.isMeshStandardMaterial && !mt.userData.an910) { mt.userData.an910 = 1; mt.envMapIntensity = 1.2;
    if (mt.map && !mt.emissiveMap) { mt.emissiveMap = mt.map; mt.emissive.set(0xffffff); mt.emissiveIntensity = 1.4; } mt.needsUpdate = true; } } }); /* lit from within a little, so he reads against the dark */
  const g = new TH.Group(); g.add(turn); g.userData.glb = 1; return g; }
function anSwapBody(R, slot, g) { const old = R[slot]; if (old) { g.rotation.copy(old.rotation); g.scale.copy(old.scale); g.visible = old.visible; g.userData.face = old.userData.face;
    for (const ch of [R.lc, R.lfire]) if (ch && ch.parent === old) g.add(ch); R.p.remove(old); } R.p.add(g); R[slot] = g; }
{ const b = anBody; anBody = R => { if (R.body && R.body.userData.glb) return; const g = anGlbBody("sealed");
    if (g) { if (!R.body) { g.scale.setScalar(13); const P = AN_POS(); g.userData.face = Math.atan2(P.z, -P.x); g.rotation.y = g.userData.face; } anSwapBody(R, "body", g); return; } b(R); }; }
function anBody2(R) { if (R.body2 && R.body2.userData.glb) return true; const g = anGlbBody("awakened"); if (!g) return false; if (!R.body2) { g.scale.setScalar(13); g.rotation.y = R.body ? R.body.userData.face : 0; } anSwapBody(R, "body2", g); return true; }
