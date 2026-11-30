/* v914 every Meshy boss framed whole in the battle replay, on any screen shape: the camera keeps each boss's own angle (WB_VIEW) but
   steps in or back until the model's box fits its picture (the battle draws that picture round the boss's place on the field). It is worked out again when the model lands and when the screen changes shape; a boss that turns is fitted at both turns.
   Aexion has two framings, the dreadnought's and the Warform's, and the camera travels from one to the other with his transformation */
function wbFit(g, bb) { const cam = WBR.cam, y0 = g.rotation.y, yaws = WBR.swing ? [y0 - Math.PI / 4, y0, y0 + Math.PI / 4] : [y0], P = [];
  for (const yw of yaws) { g.rotation.y = yw; g.updateMatrixWorld(true); for (let i = 0; i < 8; i++) P.push(new TH.Vector3(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(g.matrixWorld)); }
  g.rotation.y = y0; g.updateMatrixWorld(true); const C = bb.getCenter(new TH.Vector3()).applyMatrix4(g.matrixWorld);
  const dir = WBR.cp0.clone().sub(WBR.lk0).normalize(), tilt = 0, v = new TH.Vector3();
  const place = d => { cam.position.copy(C).addScaledVector(dir, d); cam.lookAt(C); cam.rotateX(-tilt); cam.updateMatrixWorld(true); };
  const fits = d => { place(d); for (const p of P) { v.copy(p).project(cam); if (v.z < -1 || Math.abs(v.x) > .9 || Math.abs(v.y) > .9) return false; } return true; };
  cam.far = 4000; cam.updateProjectionMatrix(); let lo = 2, hi = 2000; for (let i = 0; i < 28; i++) { const d = Math.sqrt(lo * hi); if (fits(d)) hi = d; else lo = d; }
  place(hi); return { p: cam.position.clone(), q: cam.quaternion.clone(), far: Math.max(500, hi * 3) }; }
function wbBox(g, list) { const bb = new TH.Box3(), M = new TH.Matrix4(), r0 = g.rotation.y; g.rotation.y = 0; g.updateMatrixWorld(true); const inv = new TH.Matrix4().copy(g.matrixWorld).invert();
  for (const m of list) { if (!m.geometry) continue; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld))); }
  g.rotation.y = r0; g.updateMatrixWorld(true); return bb; }
function wbFrame() { const b = WBR.b, g = b && b.grp, sk = g && g.userData.skin; WBR.fr = null; if (!sk || !g.userData.glb || !WBR.cp0) return false;
  const ms = []; sk.traverse(m => { if (m.isMesh && m.layers.mask & 1) ms.push(m); }); const bb = wbBox(g, ms); if (bb.isEmpty()) return false;
  const B = wbFit(g, bb); WBR.fr = { B }; if (g.userData.aexShip) WBR.fr.A = wbFit(g, g.userData.aexShip); wbFrameAt(); return true; }
function wbFrameAt() { const F = WBR.fr, cam = WBR.cam; if (!F) return; let P = F.B;
  if (F.A) { const u = WBR.b.form || 0, k = u * u * (3 - 2 * u); P = { p: F.A.p.clone().lerp(F.B.p, k), q: F.A.q.clone().slerp(F.B.q, k), far: Math.max(F.A.far, F.B.far) }; }
  cam.position.copy(P.p); cam.quaternion.copy(P.q); if (cam.far !== P.far) { cam.far = P.far; cam.updateProjectionMatrix(); } }
