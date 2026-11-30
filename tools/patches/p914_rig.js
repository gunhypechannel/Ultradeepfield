/* ---------- v914 the Meshy bosses move. A Meshy model is one statue; the code-built boss under it still plays every move (its arms
   swing, its head rears, its body coils) and the strikes come from those hidden limbs. Here each model gets a light rig: a few bones,
   each holding a region of the model (an arm, the head, the neck) about a pivot on the model itself, and each bone copies, every frame,
   the turn and the shift of the hidden limb it stands for (or a motion of its own for a boss whose code body cannot be followed). Then
   the strikes that came from the hidden limbs are pinned to the model (the acid leaves the Meshy jaws, the beam leaves the Meshy mouth),
   and the old glows that belonged to the hidden body and no longer match anything are put out of view (camera layer 31) ---------- */
const RIG = {};
const rigS = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
function rigFind(g, f) { if (typeof f === "function") return f(g); let hit = null; const near = (p, q) => Math.abs(p.x - q[0]) < .02 && Math.abs(p.y - q[1]) < .02 && Math.abs(p.z - q[2]) < .02;
  g.traverse(o => { if (!hit && o !== g && near(o.position, f.at) && (!f.par || (o.parent && near(o.parent.position, f.par))) && (!f.n || o.children.length === f.n)) hit = o; }); return hit; }
function rigOn(o, k) { const R = RIG[k], g = o.grp; let pv = g.userData.skin; if (!R || !pv || g.userData.rig) return; g.userData.o = o;
  const Y = new TH.Vector3(0, 1, 0), RF = typeof R.fit === "function" ? R.fit(o) : R.fit, F = RF ? { s: RF.s || 1, ry: RF.ry || 0, p: new TH.Vector3(...(RF.p || [0, 0, 0])) } : null;
  if (F) { if (F.ry) { const w = new TH.Group(); w.rotation.y = F.ry; g.remove(pv); w.add(pv); const o2 = new TH.Group(); o2.add(w); g.add(o2); g.userData.skin = o2; }
    const top = g.userData.skin; top.scale.multiplyScalar(F.s); top.position.multiplyScalar(F.s).add(F.p); }
  if (R.pre) try { R.pre(o, g, g.userData.skin); } catch (e) {}
  const fp = a => F ? new TH.Vector3(...a).applyAxisAngle(Y, F.ry).multiplyScalar(F.s).add(F.p).toArray() : a;
  g.updateMatrixWorld(true); const Gi = new TH.Matrix4().copy(g.matrixWorld).invert(), loc = n => new TH.Matrix4().multiplyMatrices(Gi, n.matrixWorld);
  const body = g.children[0] && g.children[0].children[0], B = [{ d: body, P: [0, 0, 0], g: 1, dep: 0, drv: R.root }].concat(R.bones.map(b => ({ ...b, P: fp(b.P) }))); pv = g.userData.skin;
  for (const b of B) { if (b.f) b.d = rigFind(g, b.f); if (b.d) { b.C0i = loc(b.d).invert(); b.Pc = new TH.Vector3().setFromMatrixPosition(loc(b.d)); } b.dep = b.par == null ? (b === B[0] ? 0 : 1) : B[b.par + 1].dep + 1; b.X = new TH.Matrix4(); b.st = {}; }
  const meshes = []; pv.traverse(q => { if (q.isMesh && !q.isSkinnedMesh) meshes.push(q); });
  for (const q of meshes) { const L = loc(q), Li = L.clone().invert(), P = q.geometry.attributes.position, n = P.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), v = new TH.Vector3();
    const wt = new Float32Array(B.length), ord = B.map((_, j) => j);
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(L); if (F) v.sub(F.p).divideScalar(F.s).applyAxisAngle(Y, -F.ry); wt.fill(0); wt[0] = 1;
      for (let j = 1; j < B.length; j++) { const pa = B[j].par == null ? 0 : B[j].par + 1, w = Math.min(1, Math.max(0, B[j].w(v.x, v.y, v.z))) * wt[pa]; wt[pa] -= w; wt[j] = w; }
      ord.sort((a, b) => wt[b] - wt[a]); const tot = wt[ord[0]] + wt[ord[1]] + wt[ord[2]] + wt[ord[3]] || 1; for (let c = 0; c < 4; c++) { si[i * 4 + c] = ord[c] < B.length ? ord[c] : 0; sw[i * 4 + c] = (wt[ord[c]] || 0) / tot; } }
    const geo = new TH.BufferGeometry(); for (const a in q.geometry.attributes) geo.setAttribute(a, q.geometry.attributes[a]); geo.setIndex(q.geometry.index); for (const gr of q.geometry.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
    { /* cut the few long triangles that bridge two regions with no blend between them (a hand fused to a thigh): they would stretch into sheets as the limb moves */
      const ix = q.geometry.index ? q.geometry.index.array : Array.from({ length: n }, (_, i) => i), keep = [], E = [], a = new TH.Vector3(), b2 = new TH.Vector3(), c = new TH.Vector3();
      for (let t = 0; t < ix.length; t += 3) { a.fromBufferAttribute(P, ix[t]); b2.fromBufferAttribute(P, ix[t + 1]); c.fromBufferAttribute(P, ix[t + 2]); E.push(Math.max(a.distanceTo(b2), b2.distanceTo(c), c.distanceTo(a))); }
      const med = E.slice().sort((x, y) => x - y)[E.length >> 1] || 1, dom = i => sw[i * 4] > .8 ? si[i * 4] : -1;
      for (let t = 0, k = 0; t < ix.length; t += 3, k++) { const d0 = dom(ix[t]), d1 = dom(ix[t + 1]), d2 = dom(ix[t + 2]); const split = (d0 >= 0 && d1 >= 0 && d0 !== d1) || (d1 >= 0 && d2 >= 0 && d1 !== d2) || (d0 >= 0 && d2 >= 0 && d0 !== d2);
        if (!(split && E[k] > med * 2.5)) keep.push(ix[t], ix[t + 1], ix[t + 2]); }
      if (keep.length < ix.length) geo.setIndex(keep); }
    geo.setAttribute("skinIndex", new TH.Uint16BufferAttribute(si, 4)); geo.setAttribute("skinWeight", new TH.Float32BufferAttribute(sw, 4));
    const mt = Array.isArray(q.material) ? q.material.map(m => { const c = m.clone(); c.skinning = true; return c; }) : (m => { const c = m.clone(); c.skinning = true; return c; })(q.material);
    const sm = new TH.SkinnedMesh(geo, mt); sm.position.copy(q.position); sm.quaternion.copy(q.quaternion); sm.scale.copy(q.scale); sm.castShadow = q.castShadow; sm.receiveShadow = q.receiveShadow; sm.userData = { ...q.userData }; sm.frustumCulled = false;
    const bones = B.map(() => new TH.Bone()); sm.bind(new TH.Skeleton(bones, bones.map(() => new TH.Matrix4())), new TH.Matrix4()); sm.bindMode = "detached"; sm.bindMatrix.identity(); sm.bindMatrixInverse.identity();
    q.parent.add(sm); q.parent.remove(q); sm.userData.rL = L; sm.userData.rLi = Li; sm.userData.bones = bones; meshes[meshes.indexOf(q)] = sm; }
  const hide = (R.hide || []).flatMap(f => [].concat(rigFind(g, f) || [])); for (const h of hide) h.traverse(q => q.layers.set(31));
  const pins = (R.pins || []).map(p => ({ ...p, o: rigFind(g, p.f), at: new TH.Vector3(...fp(p.at)) })).filter(p => p.o);
  const st = { mv: null, t0: 0, q: new TH.Quaternion(), q1: new TH.Quaternion(), s: new TH.Vector3(), p: new TH.Vector3(), M: new TH.Matrix4(), T: new TH.Matrix4(), E: new TH.Euler(), v: new TH.Vector3() };
  const act = o.act; if (typeof act === "function") o.act = n => { st.mv = n; st.t0 = null; return act(n); };
  const upd = t => { if (st.mv && st.t0 == null) st.t0 = t; const mf = n => st.mv === n && R.dur && R.dur[n] ? Math.min(1.0001, (t - st.t0) / R.dur[n]) : -1; g.updateMatrixWorld(true); Gi.copy(g.matrixWorld).invert();
    for (const b of B) { st.q.identity(); st.p.set(0, 0, 0);
      if (b.d) { st.M.multiplyMatrices(Gi, b.d.matrixWorld).multiply(b.C0i); st.M.decompose(st.v, st.q, st.s); b.qr = (b.qr || new TH.Quaternion()).copy(st.q); st.p.copy(b.Pc).applyMatrix4(st.M).sub(b.Pc); if (b.tr != null) st.p.multiplyScalar(b.tr); if (b.g != null && b.g !== 1) st.q.slerp(st.q1.identity(), 1 - b.g); }
      if (b.drv) { const r = b.drv(t, mf, b.st); if (r) { if (r.e) { st.E.set(r.e[0], r.e[1], r.e[2]); st.q.multiply(st.q1.setFromEuler(st.E)); } if (r.p) st.p.add(st.v.set(r.p[0], r.p[1], r.p[2]).multiplyScalar(F ? F.s : 1)); } }
      b.X.makeTranslation(-b.P[0], -b.P[1], -b.P[2]).premultiply(st.T.makeRotationFromQuaternion(st.q)).premultiply(st.T.makeTranslation(b.P[0] + st.p.x, b.P[1] + st.p.y, b.P[2] + st.p.z));
      b.q = (b.q || new TH.Quaternion()).copy(st.q);
      if (b.chain && b.par != null) { const pb = B[b.par + 1]; st.q1.copy(pb.qr || pb.q).invert().multiply(b.qr || st.q); /* the turn relative to its parent limb, about its own joint on the model: the limb keeps its length */
        b.X.makeTranslation(-b.P[0], -b.P[1], -b.P[2]).premultiply(st.T.makeRotationFromQuaternion(st.q1)).premultiply(st.T.makeTranslation(b.P[0], b.P[1], b.P[2])).premultiply(pb.X); }
      else if (!b.d && b !== B[0]) b.X.premultiply(B[b.par == null ? 0 : b.par + 1].X); /* a bone with no hidden limb to copy moves with its parent */ }
    for (const sm of meshes) sm.userData.bones.forEach((bn, j) => { bn.matrixWorld.copy(sm.userData.rLi).multiply(B[j].X).multiply(sm.userData.rL); });
    if (R.post) R.post(o, g, t);
    for (const p of pins) { st.v.copy(p.at).applyMatrix4(B[p.b + 1].X); g.localToWorld(st.v); p.o.parent.updateWorldMatrix(true, false); p.o.position.copy(p.o.parent.worldToLocal(st.v)); if (p.turn) p.turn(p.o, B[p.b + 1].X, g); } };
  const tk = o.tick; if (typeof tk === "function") o.tick = (t, ...a) => { const r = tk.call(o, t, ...a); try { upd(t); } catch (e) {} return r; };
  g.userData.rig = { B, meshes, upd, st }; if (R.init) try { R.init(o, g, B); } catch (e) {} }
{ const b = bossSkin; bossSkin = (o, k) => { const r = b(o, k); if (r && RIG[k] && o && o.grp && !o.grp.userData.rig) try { rigOn(o, k); } catch (e) { console.warn("rig", k, e); } return r; }; }

/* a beat of a move: 0 before a, rising to 1 by b, held to c, gone by d */
const rigB = (f, a, b, c, d) => f < 0 ? 0 : f < a ? 0 : f < b ? rigS(a, b, f) : f < c ? 1 : f < d ? 1 - rigS(c, d, f) : 0;
const rigQ = q => { const o = Array.isArray(q.material) ? q.material[0] : q.material; return o; };

/* the Brood Matriarch: her two great scythes swing with the code arms (raised high, then brought down in the slam), her upper body
   rears and lunges with the thorax, her head with the skull, and the acid leaves her own jaws. She faces the fleet now (v914) */
RIG.matriarch = { dur: { hatch: 3000, acid: 2800, slam: 1900 },
  bones: [
    { f: { at: [0, 6.6, .4] }, P: [0, 6, 1], g: .7, w: (x, y, z) => rigS(3.5, 8, y) },
    { f: { at: [-1.9, 3.1, 1.8] }, P: [-5.2, 15, 2], g: .45, par: 0, w: (x, y, z) => rigS(3.6, 5.6, -x) * Math.min(1, rigS(10, 12, y) + rigS(9, 11, -x) * rigS(2, 4, y)) },
    { f: { at: [1.9, 3.1, 1.8] }, P: [5.2, 15, 2], g: .45, par: 0, w: (x, y, z) => rigS(3.6, 5.6, x) * Math.min(1, rigS(10, 12, y) + rigS(9, 11, x) * rigS(2, 4, y)) },
    { f: { at: [0, 4.5, .8], par: [0, 6.6, .4] }, P: [0, 17, 2.5], g: .9, par: 0, w: (x, y, z) => rigS(15.5, 17.8, y) * (1 - rigS(3, 5, Math.abs(x))) }],
  hide: [{ at: [-.2, 0, 0], par: [-1.9, 3.1, 1.8] }, { at: [.2, 0, 0], par: [1.9, 3.1, 1.8] }, g => { const h = rigFind(g, { at: [0, 4.5, .8], par: [0, 6.6, .4] }); return h ? h.children.filter(c => !(Math.abs(c.position.z - 3.3) < .02 && Math.abs(c.position.y + .4) < .02)) : null; }],
  pins: [{ f: { at: [0, -.4, 3.3] }, b: 3, at: [0, 18.6, 7.4] }] };

/* the Shard Colossus: the model is a crystal giant built like the code one, so each limb follows its twin (the arms lift for the rain,
   the head and arms aim the prism, every part flies apart in the shatter); the old code crystals, which grew on the hidden limbs and
   floated off the model, are put away (the shard storm, the falling rain and the heart stay) */
{ const T = g => { const b = g.children[0].children[0]; return b.children.find(c => c.isGroup && c.children.length >= 8 && Math.abs(c.position.y - 11) < 1.5) || null; },
    TP = [0, 11, 0];
  RIG.colossus = { dur: { rain: 2800, prism: 3000, shatter: 2800 },
    bones: [
      { f: T, P: [0, 7.5, 0], w: (x, y, z) => Math.max(rigS(6.5, 8.2, y), rigS(4.5, 5.3, Math.abs(x))) }, /* the chest, and the arms hanging from it */
      { f: { at: [-3.7, 1.7, 0], par: TP }, P: [-4.2, 12.2, .2], par: 0, g: .55, tr: .35, w: (x, y, z) => Math.max(rigS(3.4, 4.4, -x) * rigS(8.5, 9.5, y), rigS(4.5, 5.3, -x) * rigS(.5, 1.5, y)) } /* the hands hang beside the thighs: below the elbow only what is clear of the legs */,
      { f: { at: [-1.3, -4, .3] }, P: [-5.4, 9, .3], par: 1, chain: 1, w: (x, y, z) => rigS(9.6, 8.4, y) },
      { f: { at: [3.7, 1.7, 0], par: TP }, P: [4.2, 12.2, .2], par: 0, g: .55, tr: .35, w: (x, y, z) => Math.max(rigS(3.4, 4.4, x) * rigS(8.5, 9.5, y), rigS(4.5, 5.3, x) * rigS(.5, 1.5, y)) },
      { f: { at: [1.3, -4, .3] }, P: [5.4, 9, .3], par: 3, chain: 1, w: (x, y, z) => rigS(9.6, 8.4, y) },
      { f: { at: [0, 3.9, .5], par: TP }, P: [0, 13.4, .4], par: 0, w: (x, y, z) => rigS(13, 14.2, y) * (1 - rigS(2.2, 3.2, Math.abs(x))) },
      { f: { at: [-2, 6.7, 0] }, P: [-1.8, 6.6, 0], w: (x, y, z) => rigS(8, 6.5, y) * rigS(-.6, .6, -x) * (1 - rigS(3.8, 4.4, -x)) },
      { f: { at: [-.5, -3.3, .2] }, P: [-2.4, 3.3, .2], par: 6, chain: 1, w: (x, y, z) => rigS(3.9, 2.9, y) },
      { f: { at: [2, 6.7, 0] }, P: [1.8, 6.6, 0], w: (x, y, z) => rigS(8, 6.5, y) * rigS(-.6, .6, x) * (1 - rigS(3.8, 4.4, x)) },
      { f: { at: [.5, -3.3, .2] }, P: [2.4, 3.3, .2], par: 8, chain: 1, w: (x, y, z) => rigS(3.9, 2.9, y) }],
    hide: [g => { const r = []; g.children[0].traverse(m => { const mt = m.material; if (m.isMesh && !m.isInstancedMesh && mt && !Array.isArray(mt) && mt.isMeshStandardMaterial && mt.transparent) r.push(m); }); return r; }] }; }

/* the Event Horizon Wyrm: the model is a serpent coiled round its black hole, its neck raised. It is drawn large enough to fill the
   fight (the old ghost body that circled far outside it, the spring of white rings, is put away); its neck rears back for the coil,
   leans in as the lens charges and swings for the sweep, and the lens beam and the mouth the fleet's beams aim at go with its jaws */
RIG.wyrm = { dur: { coil: 3000, lens: 3000, sweep: 2200 }, fit: { s: 2.8, p: [0, 6, 0] },
  root: t => ({ e: [0, Math.sin(t * .00023) * .06, 0], p: [0, Math.sin(t * .0011) * .12, 0] }),
  bones: [
    { P: [0, -1.6, -3], w: (x, y, z) => rigS(-1.6, -.4, y), drv: (t, mf) => { const c = Math.sin(Math.PI * Math.max(0, mf("coil"))), g = Math.sin(Math.PI * Math.max(0, mf("lens"))), s = mf("sweep");
      return { e: [Math.sin(t * .0005) * .05 - c * .3 + g * .14, s >= 0 ? Math.sin(s * Math.PI * 2) * .5 * (1 - s * .4) : Math.sin(t * .00037) * .08, Math.sin(t * .0007) * .06] }; } },
    { P: [.6, 2.8, -.2], par: 0, w: (x, y, z) => rigS(1.4, 2.4, y) * rigS(-1, .2, z), drv: (t, mf) => { const c = Math.sin(Math.PI * Math.max(0, mf("coil"))), g = Math.sin(Math.PI * Math.max(0, mf("lens")));
      return { e: [Math.sin(t * .0006 + 1) * .05 + c * .45 - g * .1, Math.sin(t * .0009) * .14, 0] }; } }],
  hide: [g => { const b = g.children[0].children[0], r = []; for (const c of b.children) { if (c.isInstancedMesh && c.count >= 30 && c.count <= 200 && !/Dodeca/.test(c.geometry.type)) r.push(c); else if (c.isPoints && c.geometry.attributes.position.count <= 60) r.push(c); else if (c.isGroup && c.children.length === 1 && !c.children[0].isGroup) r.push(c); }
      const h = b.children.find(c => c.isGroup && c.children.length === 1 && c.children[0].isGroup && c.children[0].children.length >= 8); if (h) for (const c of h.children[0].children) if (!(c.type === "Object3D" || (c.isGroup && Math.abs(c.position.y - .35) < .02 && c.position.z > 2))) r.push(c); return r; }],
  pins: [{ f: g => { const b = g.children[0].children[0]; return b.children.find(c => c.isGroup && c.children.length === 1 && c.children[0].isGroup && c.children[0].children.length >= 8) || null; }, b: 1, at: [.6, 2.9, 2.6],
    turn: (o, X, g) => { const q = new TH.Quaternion(), s = new TH.Vector3(), v = new TH.Vector3(); X.decompose(v, q, s); const pq = new TH.Quaternion(); o.parent.getWorldQuaternion(pq); const gq = new TH.Quaternion(); g.getWorldQuaternion(gq); o.quaternion.copy(pq.invert().multiply(gq).multiply(q)); } }] };

/* the Iron Tyrant: the model sat ten units under the code ship and back to front (its claw at the stern of the hidden hull). It turns
   round and sits on the hidden hull, bow to bow, at the hull's own length, so the broadsides, the mines, the missile salvo and the claw
   come from the model's own guns, stern and bow. Those strikes, put out of sight in v912 with the old hull's lights, are back; the claw
   reaches and clamps with the code arm */
RIG.tyrant = { dur: { broadside: 2800, claw: 2600, mines: 3800, missiles: 3200 }, fit: { s: .7, ry: Math.PI, p: [5, 9.5, 0] },
  bones: [{ f: { at: [6, -1.8, 0], par: [1, 0, 0] }, P: [-9, -15, 0], g: .8, w: (x, y, z) => rigS(-7, -10, x) * rigS(-12.5, -15, y) }],
  init: (o, g) => { const b = g.children[0].children[0]; for (const c of b.children) { const n = c.geometry && c.geometry.attributes.position ? c.geometry.attributes.position.count : 0;
      const atk = c.isLineSegments || (c.isPoints && [44, 88, 98, 8].includes(n)) || (c.isInstancedMesh && c.count === 8); if (atk && c.userData.m0) c.material = c.userData.m0; } } };

/* the Orbital Devourer and the Kraken: the light rings that circled the hidden body and its tentacle joints floated loose round the
   model (the chains of little rings): they go. The model itself is face-on to the fleet (p911) */
{ const rings = g => { const r = []; g.children[0].traverse(m => { if (m.isMesh && m.geometry && m.geometry.type === "TorusGeometry" && m.material && m.material.blending === TH.AdditiveBlending) r.push(m); }); return r; };
  /* the Kraken's arms writhe, each sector to its own slow rhythm (in the plane the fleet sees), lash out in the lash, and curl in for the
     grab; the body and mantle stay still */
  const KC = [0, -2, -1], ksec = (a0, a1) => (x, y, z) => { const dy = y - KC[1], dz = z - KC[2], r = Math.hypot(dy, dz), a = Math.atan2(dz, -dy);
      return rigS(4, 7, r) * rigS(a0 - .25, a0 + .25, a) * (1 - rigS(a1 - .25, a1 + .25, a)) * (y < 5 || Math.abs(dz) > 9 ? 1 : 0); },
    kdrv = (ph, sd) => (t, mf) => { const L = Math.max(0, mf("lash")), Gr = Math.max(0, mf("grab")), la = Math.sin(Math.PI * L), gr = Math.sin(Math.PI * Math.min(1, Gr * 1.3));
      return { e: [sd * (Math.sin(t * .0007 + ph) * .07 + la * .22 * Math.sin(ph * 3 + 1) - gr * .2), Math.sin(t * .0005 + ph * 1.9) * .04, Math.sin(t * .0006 + ph * 2.7) * .04] }; },
    kpiv = a => [KC[0], KC[1] - 5 * Math.cos(a), KC[2] + 5 * Math.sin(a)];
  RIG.kraken = { dur: { lash: 1900, grab: 3000 }, bones: [-2.6, -1.6, -.55, .55, 1.6, 2.6].map((a, i, A) => ({ P: kpiv(a), w: ksec(i ? (A[i - 1] + a) / 2 : -3.3, i < A.length - 1 ? (a + A[i + 1]) / 2 : 3.3), drv: kdrv(i * 1.1, i < 3 ? -1 : 1) })), hide: [rings] };
  RIG.devourer = { bones: [], hide: [rings], pins: [{ f: g => g.children[0].children[0].children.find(c => c.isGroup && Math.abs(c.position.x - 3.5) < .02 && Math.abs(c.position.y) < .02 && c.children.length > 20) || null, b: -1, at: [7, -2.6, .7] }] }; /* the maw (its vortex, its white heart, where the beam leaves) on the model's glowing face */ }

/* the Omega Cube in battle: the fight builds its own cube (BOSS3D.omega, 98 cells round a core), which never wore the model the map's
   cube wears. It does now, sized to the shell of cells (the code bounds held only one cell); the cells that break off and storm the
   fleet stay (they were hidden with the shell) */
RIG.omega = { bones: [], fit: o => o.tick ? { s: 5.2 } : null, /* the map's cube (borgCube) is sized right already */ init: (o, g) => { const b = g.children[0].children[0]; for (const c of b.children) if (c.isInstancedMesh && c.count === 30 && c.userData.m0) c.material = c.userData.m0; } };
{ const f = BOSS3D.omega; if (typeof f === "function") BOSS3D.omega = (...a) => skinLater(f(...a), "omega"); }

/* the Pentarch: the model was bleached white by the code body's white-hot spine (a plain bright material that showed straight through
   it) and by its own texture lit at full strength; the spine goes, the glow comes down so the five element colours read. Its code body
   swaps a dead element's parts to a dark material mid-fight, which put them back in view: they now leave the camera's layer instead */
RIG.pentarch = { bones: [], hide: [g => { const r = []; g.children[0].traverse(m => { if (m.isMesh && (m.userData.m0 || (m.material && m.material.isMeshBasicMaterial && !m.material.transparent))) r.push(m); }); return r; }],
  init: (o, g) => { g.userData.skin.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) if (m.isMeshStandardMaterial) { m.emissiveIntensity = .9; m.envMapIntensity = .55; m.needsUpdate = true; } /* its glow map (glb_vivid.py) holds only the coloured crystals, so they burn in their element's colour */ });
    const sp = []; g.children[0].traverse(m => { if (m.isSprite && m.material) sp.push(m); }); g.userData.pxSp = sp;
    const hid = []; g.children[0].traverse(m => { if (m.isMesh && m.layers.mask === (1 << 31)) hid.push(m); }); g.userData.pxHid = hid; },
  /* the code body's light sprites (its halos and the white bloom at its heart) were drawn for a dark sculpture; over the bright chrome
     model they bleached everything, so they burn at 40% */
  post: (o, g, t) => { for (const m of g.userData.pxSp || []) { const mt = m.material; if (mt.opacity !== mt.userData.pxO) { mt.opacity *= .4; mt.userData.pxO = mt.opacity; } }
    /* the Convergence: while the five Elementals fly in and fuse (form below 1) the code-built Pentarch they assemble shows; as the fusion
       locks, the model takes over in a five-colour flare (1.4 s) */
    const U = g.userData, on = (o.form == null ? 1 : o.form) > .5 && (!o.alive || o.alive.length > 0) && (o.alive || []).every(k => !o.dock || o.dock[k] == null || o.dock[k] >= .99), /* fused: every element still in it has docked */ sk = U.skin, R = U.rig; if (!U.pxS0) U.pxS0 = sk.scale.clone();
    if (U.pxOn !== on) { const first = U.pxOn === undefined; U.pxOn = on; sk.visible = on; for (const m of U.pxHid || []) { m.layers.set(on ? 31 : 0); if (m.userData.m0) m.material = on ? BOSS_HIDE : m.userData.m0; } U.pxT0 = on && !first ? t : -1e9; }
    const k = (t - U.pxT0) / 1400; if (k >= 0 && k <= 1.05 && R) { const e = Math.min(1, k), ease = 1 - Math.pow(1 - e, 3); sk.scale.copy(U.pxS0).multiplyScalar(.9 + .1 * ease);
      for (const m of R.meshes) for (const mt of [].concat(m.material)) if (mt.emissive) mt.emissiveIntensity = .9 + 3 * Math.pow(1 - e, 2); } } }; /* only what the code tick set afresh is dimmed, so nothing fades away frame by frame */

/* Aexion: the model is the Warform, the standing war machine. The dreadnought form (and the twenty-second transformation, the code
   rig folding and unfolding) stays the code-built ship it always was; the model appears as the transformation finishes and stays
   for as long as he is the Warform. It is sized to the code Warform, not to the ship it was first fitted over */
RIG.aexion = { bones: [],
  pre: (o, g, pv) => { if (typeof o.drive !== "function") return; const sol = []; g.children[0].traverse(m => { if (m.isMesh && m.userData.m0 && m.material === BOSS_HIDE) sol.push(m); }); g.userData.aexSol = sol;
    g.updateMatrixWorld(true); g.userData.aexShip = wbBox(g, sol.filter(m => { for (let p = m; p && p !== g; p = p.parent) if (!p.visible || p.scale.x < .05) return false; return true; })); /* the dreadnought's box (as built, before any transformation), for the battle camera (wbFrame) */
    o.drive("transform", 1); o.tick(1000); g.updateMatrixWorld(true); const trim = [], shown = m => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; };
    g.children[0].traverse(m => { const mt = m.material; if (m.isMesh && mt && !Array.isArray(mt) && !m.userData.m0 && (mt.transparent || mt.blending === TH.AdditiveBlending) && shown(m) && (mt.opacity == null || mt.opacity > .04)) trim.push(m); }); const inv = new TH.Matrix4().copy(g.matrixWorld).invert(), M = new TH.Matrix4(), Bm = new TH.Box3(), Bs = new TH.Box3();
    for (const m of sol) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); Bm.union(m.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld))); }
    pv.traverse(m => { if (m.isMesh) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); Bs.union(m.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld))); } });
    o.drive("transform", -1); o.form = 0; o.ftL = 0; o.tick(1000);
    g.userData.aexTrim = trim; /* the code Warform's resting glow (armour trim, its own blade and bars): it would float loose round the model; attack effects, unseen at rest, stay */
    if (Bm.isEmpty() || Bs.isEmpty()) return; const zm = Bm.getSize(new TH.Vector3()), zs = Bs.getSize(new TH.Vector3()), f = zm.y / Math.max(zs.y, .01), cm = Bm.getCenter(new TH.Vector3()), cs = Bs.getCenter(new TH.Vector3());
    pv.scale.multiplyScalar(f); pv.position.sub(cs).multiplyScalar(f).add(cm); },
  post: (o, g, t) => { const on = (o.form || 0) > .985, sol = g.userData.aexSol || [], sk = g.userData.skin, U = g.userData, R = U.rig;
    if (!U.aexS0) U.aexS0 = sk.scale.clone();
    if (U.aexOn !== on) { const first = U.aexOn === undefined; U.aexOn = on; sk.visible = on; for (const m of sol) m.material = on ? BOSS_HIDE : m.userData.m0; for (const m of U.aexTrim || []) m.layers.set(on ? 31 : 0); U.aexT0 = on && !first ? t : -1e9; }
    /* the reveal: as the transformation locks, the Warform blazes white-blue and settles from a touch smaller to full size (1.2 s) */
    const k = (t - U.aexT0) / 1200; if (k >= 0 && k <= 1.05 && R) { const e = Math.min(1, k), ease = 1 - Math.pow(1 - e, 3); sk.scale.copy(U.aexS0).multiplyScalar(.93 + .07 * ease);
      for (const m of R.meshes) for (const mt of [].concat(m.material)) if (mt.emissive) { mt.emissiveIntensity = .55 + 2.6 * Math.pow(1 - e, 2); mt.emissive.setRGB(1 - .25 * (1 - e), 1, 1); } } } };

/* the Kraken and the Leviathan in battle: the fight builds them through BOSS3D.kraken and BOSS3D.leviathan, which call the inner
   builders directly and so never wore their models (only the map's did). They do now */
for (const k of ["kraken", "leviathan"]) { const f = BOSS3D[k]; if (typeof f === "function") BOSS3D[k] = (...a) => { const o = f(...a); return o && o.grp && !o.grp.userData.glb ? skinLater(o, k) : o; }; }

/* the Leviathan: the same gold spring of rings as the Wyrm's ghost body circled outside the model; it goes, and its head, with the lens
   beam and the mouth the fleet's beams aim at, sits in the model's jaws (the beam leaves its open mouth) */
RIG.leviathan = { bones: [], root: t => ({ e: [0, Math.sin(t * .00021) * .05, 0], p: [0, Math.sin(t * .001) * .15, 0] }), hide: RIG.wyrm.hide.concat(g => { const b = g.children[0].children[0]; return b.children.filter((c, i) => i > 0 && c.isGroup && c.children[0] && c.children[0].isMesh && c.children.length <= 6); }), /* its tail light (a long gold streak) trailed the old path */
  pins: [{ f: RIG.wyrm.pins[0].f, b: -1, at: [.8, 3.8, 1.2], turn: (o, X, g) => { RIG.wyrm.pins[0].turn(o, X, g); o.quaternion.multiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(0, 1, 0), -Math.PI / 2)); } }] }; /* its head is built facing along x */

/* the stress tests (Boss Lab): every boss in the game can be fought and watched from the list. Added: the Kraken and the Leviathan
   (rotation world bosses that were missing), every form of every Pantheon Titan, and Anima's fight (his objectives, the Executioner,
   the Eternity Wyrm, the Sentinels, the Fractured Beast and the Condemned) */
{ const C0 = stressCases; stressCases = () => { const C = C0(), A = [], has = k => C.some(c => c.key === k);
  const wave = (ic, n, D0, mon) => { const key = Object.keys(D0)[0]; A.push({ key, t: "mim", ic, n, form: "", sh: 1, n0: D0[key], d0: D0, mon, mk: () => stacksOf(D0, { mon: 30 }, "monster") }); };
  for (const k of ["krk", "lev"]) if (WB[k] && !has(k)) A.push({ key: k, form: "", sh: 1, n0: WB_SEG });
  try { for (const D of PN_DEF) D.forms.forEach((F, fi) => { if (AL[F.m] && !has(F.m)) wave("✦", `Titan · ${(F.n || D.n).split(",")[0]}${D.forms.length > 1 ? ` (form ${fi + 1})` : ""}`, { [F.m]: 1 }, F.m); }); } catch (e) {}
  try { for (const m of Object.keys(AN_SG || {})) if (AL[m] && !has(m)) wave("✧", `Anima · ${(MON[m] && MON[m].sp) || m}`, { [m]: 1 }, m);
    for (const m of ["anexec", "anwyrm", "ansent", "anfrac", "ancdrea"]) if (AL[m] && !has(m)) wave("✧", `Anima · ${AL[m].n}`, { [m]: 1 }, m); } catch (e) {}
  const at = C.findIndex(c => c.t === "mim"); C.splice(at < 0 ? C.length : at, 0, ...A); return C; }; }

/* Khezaroth: the sphinx's forelegs follow the code forelegs (tucked in the awakening, raised in Judgment, the right paw's claw sweep) */
RIG.khezaroth = { dur: { judge: 9000, claw: 2600, crush: 3200 },
  bones: [
    { f: { at: [-4.7, 7.6, 4.4] }, P: [-4, 13, 6], g: .8, w: (x, y, z) => rigS(2, -.5, x) * rigS(5, 9, z) * rigS(24, 20, y) },
    { f: { at: [4.7, 7.6, 4.4] }, P: [12, 12, 4], g: .8, w: (x, y, z) => rigS(7, 9.5, x) * rigS(2, 5, z) * rigS(24, 20, y) }],
  pins: [{ f: g => (g.userData.o && g.userData.o.mouth) || null, b: -1, at: [5, 4, 15] }] }; /* the dark-matter singularity sits between the model's forepaws */

/* Vaelthar: the dragon's wings follow the code wings (half open at rest, flung wide for the warning, beating in the wingstorm), its
   forelimbs the code arms (the claw rake), its head the code head (it rears and lunges; only part of the head's travel is copied, the
   code neck being far longer than the model's) */
{ const headF = g => { let h = null; g.children[0].traverse(o => { if (!h && o.isGroup && o.children[0] && o.children[0].isGroup && Math.abs(o.children[0].scale.x - 1.75) < .01) h = o; }); return h; };
  RIG.vaelthar = { dur: { claw: 1500, wing: 2400, judge: 3200 },
    bones: [
      { f: { at: [-1.8, 6.6, -.4] }, P: [-5, 16, -5], g: .8, tr: 0, w: (x, y, z) => rigS(-3.5, -6, x) * rigS(10, 13, y) * rigS(1, -2, z) },
      { f: { at: [1.8, 6.6, -.4] }, P: [11, 14, -3], g: .8, tr: 0, w: (x, y, z) => rigS(10.5, 13, x) * rigS(6.5, 9, y) * rigS(3, 0, z) },
      { f: { at: [-3.4, 5.9, 2] }, P: [-6, 9, 8], g: .7, tr: .3, w: (x, y, z) => rigS(8, 11, z) * rigS(14, 11, y) },
      { f: { at: [3.4, 5.9, 2] }, P: [14, 6, 2], g: .7, tr: .3, w: (x, y, z) => rigS(14, 16.5, x) * rigS(8, 6, y) },
      { f: headF, P: [8, 23, 4], g: .6, tr: .25, w: (x, y, z) => rigS(22, 25, y) * rigS(0, 3, x) }] }; }

/* Medusara: her serpents writhe, each group to its own slow rhythm, and strike forward in the lunge and thrash in the storm; the stone
   face stays still as stone should */
{ const C = [0, 8, -17], S = (x, y, z) => { const dx = x / 38, dy = (y - C[1]) / 38, dz = (z - C[2]) / 40; return rigS(1.02, 1.12, Math.sqrt(dx * dx + dy * dy + dz * dz)); },
    sec = (a0, a1) => (x, y, z) => { const a = Math.atan2(x, y - C[1]); return S(x, y, z) * rigS(a0 - .2, a0 + .2, a) * (1 - rigS(a1 - .2, a1 + .2, a)) * (y > 15 || x > 30 ? 1 : 0); },
    snake = (ph, side) => (t, mf) => { const L = Math.max(0, mf("lunge")), St = Math.max(0, mf("storm")), lu = Math.sin(Math.PI * Math.min(1, L * 1.2)), th = Math.sin(Math.PI * St);
      return { e: [Math.sin(t * .0006 + ph) * .05 + lu * .28 + th * Math.sin(t * .006 + ph) * .1, Math.sin(t * .00045 + ph * 1.7) * .04, side * (Math.sin(t * .0005 + ph * 2.3) * .05 + th * Math.sin(t * .005 + ph) * .08)] }; },
    piv = a => [38 * Math.sin(a), C[1] + 38 * Math.cos(a), -10];
  RIG.medusara = { dur: { lunge: 2400, storm: 2600 }, fit: { s: .86 }, /* her serpents reach past the sphere the model was fitted to: a touch smaller, so the arrival close-up holds her whole face */
    bones: [
      { P: piv(-1.2), w: sec(-3.2, -.8), drv: snake(0, -1) },
      { P: piv(-.3), w: sec(-.8, .2), drv: snake(1.3, -1) },
      { P: piv(.6), w: sec(.2, 1.1), drv: snake(2.6, 1) },
      { P: piv(1.6), w: sec(1.1, 3.2), drv: snake(3.9, 1) }] }; }

/* the Pyramid Overlord: the code legs' light bars and joint rings (glowing meshes showing at rest) floated beside the model's legs;
   they go. The strikes (the apex beam, the stomp ring, the summoning light), unseen at rest, stay */
RIG.overlord = { bones: [], post: (o, g) => { if (g.userData.ovH) return; g.userData.ovH = 1; for (const m of (g => { const r = [], shown = m => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; };
  g.children[0].traverse(m => { const mt = m.material; if (m.isMesh && !m.isInstancedMesh && mt && !Array.isArray(mt) && !m.userData.m0 && (mt.transparent || mt.blending === TH.AdditiveBlending) && shown(m) && (mt.opacity == null || mt.opacity > .04) && Math.hypot(...[0, 2].map(i => new TH.Vector3().setFromMatrixPosition(m.matrixWorld).applyMatrix4(new TH.Matrix4().copy(g.matrixWorld).invert()).getComponent(i))) > 2.5) r.push(m); }); return r; })(g)) m.layers.set(31); } }; /* off the centre line only: the summoning column runs down the middle */ /* judged after the first tick, when every strike effect has been put out */

/* the owner's call (v914): the Event Horizon Wyrm and the five Elementals go back to their code-built bodies everywhere (map and battle),
   in their own colours; the Pentarch and every other boss keep their models. RIG.wyrm stays defined: the Leviathan borrows its parts */
for (const k of ["wyrm", "el_ice", "el_fire", "el_light", "el_storm", "el_nature", "aexion"]) delete BOSS_GLB[k]; /* and Aexion: his code-built dreadnought and Warform, transformation and all, as before */
{ const b = skinLater; skinLater = (o, k) => BOSS_GLB[k] ? b(o, k) : o; }
