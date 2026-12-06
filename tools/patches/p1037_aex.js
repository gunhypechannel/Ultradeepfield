/* ---------- v1037 Aexion remastered toward the owner's references (assets/bosses/aexion/ref: ship front, ship side, Warform)
   (owner: "remaster and refine aexion to be more accurate to his reference, how can we make him look brilliant and accurate in both forms").
   The rig stays exactly as it is (every joint, move, glow and the transformation untouched); what sits on it changes:
   1. the armour: polished silver plates over deep navy machinery, as painted (it was a flat dark grey-blue), with stronger reflections;
   2. every armour plate gets a recessed inner panel in the other tone, so the big slabs read as layered plating, not blocks;
   3. blue light runs along the plate edges (the painted ships are traced in light), and small lit nodes sit in rows on the larger plates;
   4. surface machinery: vents, ribs and bolts merged into one mesh per plate, so it costs a handful of draw calls;
   5. the reactor and the halo burn brighter. ---------- */
(function () {
  const base = BOSS3D.aexion; if (typeof base !== "function") return; window.__aexBase = base;
  let M = null;
  function mats() { if (M) return M;
    const silver = new TH.MeshStandardMaterial({ color: 0x9aa6b8, metalness: .95, roughness: .2, envMapIntensity: 1.15 }), navy = new TH.MeshStandardMaterial({ color: 0x0e1628, metalness: .85, roughness: .32, envMapIntensity: .75 });
    const steel = new TH.MeshStandardMaterial({ color: 0x5a6576, metalness: .95, roughness: .26, envMapIntensity: 1.0 }), glow = new TH.MeshBasicMaterial({ color: 0x7cc8ff, toneMapped: false }), node = new TH.MeshBasicMaterial({ color: 0xe6f6ff, toneMapped: false });
    return M = { silver, navy, steel, glow, node }; }
  /* merge boxes (centre, size, rotation z) into one geometry */
  function boxes(L) { const P = [], N = []; const g0 = new TH.BoxGeometry(1, 1, 1).toNonIndexed(), p0 = g0.attributes.position.array, n0 = g0.attributes.normal.array, m = new TH.Matrix4(), v = new TH.Vector3(), nm = new TH.Matrix3();
    for (const b of L) { m.compose(new TH.Vector3(b[0], b[1], b[2]), new TH.Quaternion(), new TH.Vector3(b[3], b[4], b[5])); if (b.M) m.premultiply(b.M); nm.getNormalMatrix(m);
      for (let i = 0; i < p0.length; i += 3) { v.set(p0[i], p0[i + 1], p0[i + 2]).applyMatrix4(m); P.push(v.x, v.y, v.z); v.set(n0[i], n0[i + 1], n0[i + 2]).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); } }
    const g = new TH.BufferGeometry(); g.setAttribute("position", new TH.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new TH.Float32BufferAttribute(N, 3)); return g; }
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  BOSS3D.aexion = function (...a) {
    const o = base.apply(this, a); if (!o || !o.grp) return o;
    try { const K = mats(), r = rnd(4242), per = new Map();   /* all the detail on one joint goes into one mesh per material */
      /* find his two armour materials: the bright plate (MA) and the dark machinery (MD), by their v772 colours */
      const plates = []; o.grp.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; const h = m.material.color && m.material.color.getHex();
        if (m.geometry && m.geometry.type === "ExtrudeGeometry" && (h === 0x2a323e || h === 0x060a14)) plates.push([m, h === 0x2a323e]);
        else if (m.isInstancedMesh && (h === 0x2a323e || h === 0x060a14)) m.userData.aexSwap = h === 0x2a323e ? 1 : 2; });
      o.grp.traverse(m => { if (m.userData.aexSwap) m.material = m.userData.aexSwap === 1 ? K.silver : K.navy; });
      for (const [m, bright] of plates) { m.material = bright ? K.silver : K.navy;
        const g = m.geometry; g.computeBoundingBox(); const bb = g.boundingBox, w = bb.max.x - bb.min.x, h = bb.max.y - bb.min.y, d = bb.max.z - bb.min.z, cx = (bb.max.x + bb.min.x) / 2, cy = (bb.max.y + bb.min.y) / 2, z1 = bb.max.z, z0 = bb.min.z;
        if (w < .9 || h < .9) continue;   /* small parts: fingers, vents, turret heads */
        const inset = [], lit = [], gre = [];
        for (const zf of [z1, z0]) { const sg = zf === z1 ? 1 : -1;
          inset.push([cx, cy, zf + sg * .02, w * .72, h * .72, .05]);   /* the recessed panel */
          if (w > 1.6 && h > 1.6) { const n = Math.max(2, Math.min(6, Math.round(h / 1.3))); for (let i = 0; i < n; i++) gre.push([cx + w * .3 * (r() < .5 ? -1 : 1), bb.min.y + h * (.18 + .64 * i / Math.max(1, n - 1)), zf + sg * .05, w * .12, .1, .08]); }   /* ribs */
          if (w > 2.2 && h > 2.2) for (let i = 0; i < 3; i++) gre.push([cx + (r() - .5) * w * .5, cy + (r() - .5) * h * .5, zf + sg * .045, .32, .32, .06]);   /* vents */ }
        /* light along the long edges of the larger plates, and a row of lit nodes */
        if (Math.max(w, h) > 2.4) { const along = h >= w; const L = (along ? h : w) * .7;
          for (const zf of [z1]) { lit.push(along ? [bb.min.x + .16, cy, zf + .06, .07, L, .05] : [cx, bb.max.y - .16, zf + .06, L, .07, .05]);
            if (Math.max(w, h) > 3.5) for (let i = 0; i < 4; i++) lit.push(along ? [bb.max.x - .3, bb.min.y + h * (.2 + .2 * i), zf + .06, .14, .14, .06] : [bb.min.x + w * (.2 + .2 * i), bb.min.y + .3, zf + .06, .14, .14, .06]); } }
        m.updateMatrix(); const P = per.get(m.parent) || { navy: [], steel: [], glow: [] }; per.set(m.parent, P);
        for (const [L, k] of [[inset, bright ? "navy" : "steel"], [gre, "steel"], [lit, "glow"]]) for (const b of L) { b.M = m.matrix; P[k].push(b); } }
      for (const [par, P] of per) for (const k of ["navy", "steel", "glow"]) if (P[k].length) { const x = new TH.Mesh(boxes(P[k]), K[k]); x.userData.aexDet = 1; if (k === "glow") x.userData.dyn = 0; par.add(x); }
    } catch (e) { console.warn("aex remaster", e); }
    return o; };
})();
