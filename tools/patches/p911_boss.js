/* ---------- v911 the four super bosses wear Meshy models: Vaelthar, Aexion, Khezaroth and Medusara, made from cleaned references of
   the owner's paintings. Each code-built boss keeps its skeleton (every script, beam and glow still anchors to it); its solid hull is
   hidden and the textured model is fitted over it, the same size, facing the same way (+Z). Its glows and effects stay, and so does Vaelthar's celestial wheel, the rings at his back, still turning. Until the model
   loads, or with models off, the code-built boss shows as before ---------- */
const BOSS_GLB = { vaelthar: "b_vaelthar", aexion: "b_aexion", khezaroth: "b_khezaroth", medusara: "b_medusara" };
let BOSS_HIDE = null;
function bossSkin(o, k) { if (!o || !o.grp || o.grp.userData.glb || typeof glbGet !== "function" || !glbOn()) return false; const src = glbGet(BOSS_GLB[k]); if (!src) return false;
  const g = o.grp, solid = []; g.updateMatrixWorld(true); const inv = new TH.Matrix4().copy(g.matrixWorld).invert(), bb = new TH.Box3(), tb = new TH.Box3();
  const keep = o.wheel || null, under = m => { for (let p = m; p; p = p.parent) if (p === keep) return true; return false; };
  g.traverse(m => { if (!m.isMesh || !m.geometry || (keep && under(m))) return; const mt = m.material; if (!mt || Array.isArray(mt) || mt.transparent || mt.blending === TH.AdditiveBlending || (mt.isMeshBasicMaterial && k !== "omega" && k !== "wyrm")) return;
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); tb.copy(m.geometry.boundingBox).applyMatrix4(new TH.Matrix4().multiplyMatrices(inv, m.matrixWorld)); bb.union(tb); solid.push(m); });
  if (!solid.length || bb.isEmpty()) return false;
  if (k === "tyrant") { /* its old deck lights, cannon rings and smoke were placed for the old hull and float loose on this one: they go too */ const nm = new TH.MeshBasicMaterial({ visible: false }), ns = new TH.SpriteMaterial({ visible: false }), np = new TH.PointsMaterial({ visible: false });
    g.traverse(m => { if (solid.includes(m) || !(m.isSprite || m.isPoints || m.isMesh || m.isLine)) return; m.userData.m0 = m.material; m.material = m.isSprite ? ns : m.isPoints ? np : nm; }); } BOSS_HIDE = BOSS_HIDE || new TH.MeshBasicMaterial({ visible: false }); for (const m of solid) { m.userData.m0 = m.material; m.material = BOSS_HIDE; }
  const sb = src.userData.bb || new TH.Box3().setFromObject(src), c = sb.getCenter(new TH.Vector3()), ss = sb.getSize(new TH.Vector3()), bs = bb.getSize(new TH.Vector3()), bc = bb.getCenter(new TH.Vector3());
  const m = src.clone(true); m.position.set(-c.x, -c.y, -c.z); const pv = new TH.Group(); pv.add(m); pv.scale.setScalar(Math.max(bs.x, bs.y, bs.z) / Math.max(ss.x, ss.y, ss.z, .01)); if (k === "medusara") pv.scale.z *= Math.max(ss.x, ss.y) / Math.max(ss.z, .01); /* she is a planet: a full sphere, as deep as she is wide */ pv.position.copy(bc); const turn = { devourer: Math.PI / 2, kraken: Math.PI / 2 }[k]; if (turn) pv.rotation.y = turn; /* v914 these code bodies faced sideways (WB_FRONT turns them -90°): the model turns back so its face meets the fleet */
  m.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; q.userData.nobake = true; const mt = q.material; if (mt && mt.isMeshStandardMaterial && !mt.userData.b911) { mt.userData.b911 = 1;
    if (mt.map && !mt.emissiveMap) { mt.emissiveMap = mt.map; mt.emissive.set(0xffffff); mt.emissiveIntensity = .55; } mt.envMapIntensity = 1; mt.needsUpdate = true; } } }); /* lit a little from within, as the code-built bosses are */
  g.add(pv); g.userData.glb = true; g.userData.skin = pv; return true; }
for (const k of Object.keys(BOSS_GLB)) { const f = BOSS3D[k]; if (typeof f !== "function") continue;
  BOSS3D[k] = (...a) => { const o = f(...a); try { if (!bossSkin(o, k) && o && o.grp && glbOn()) { /* not loaded yet: it goes on as soon as it lands */ const tk = o.tick;
      if (typeof tk === "function") o.tick = (...b) => { if (!o.grp.userData.glb) try { bossSkin(o, k); } catch (e) {} return tk.apply(o, b); };
      else { const iv = setInterval(() => { try { if (o.grp.userData.glb || bossSkin(o, k) || !o.grp.parent) clearInterval(iv); } catch (e) { clearInterval(iv); } }, 1500); } } } catch (e) {} return o; }; }
