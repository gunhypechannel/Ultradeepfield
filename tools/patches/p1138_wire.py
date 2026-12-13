"""v1138 the Collective in battle: little Super Cubes (owner: "battles against cubes, they and tactical spheres need to be more green glowing
through the seams like super cubes, they are just smaller versions of it").
* The Assimilation Cube in battle is now built like the Super Cube: the same machinery (the Collective cube at full detail, its emerald
  circuit glow), green light burning through the seams of every face and along its edges, on darker plating so the seams carry the glow.
* The Tactical Sphere is the same machinery wrapped round a sphere: plated, with deep seams of green light running between its plates
  (latitude bands and meridians, like the Super Cube's light strips) and pin-point lights.
Both replace the grey sculpts these two units had in battle. Built once per battle (and cached), so no cost per ship.
GAME_V 1138."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1138;", s); assert k == 1
rep('if (MON_SC[k]) { monSculptLoad(k); if (MON_GEO[k]) return monSculpted(k); } /* v756 the Hive and the Collective, sculpted */',
    'if (MON_SC[k] && k !== "cube" && k !== "sphere") { monSculptLoad(k); if (MON_GEO[k]) return monSculpted(k); } /* v756 the Hive and the Collective, sculpted; v1138 the Cube and the Sphere are the Super Cube\'s machinery */')
rep('  if (k === "cube") { g.add(borgCube(2.6, 2, 31)); g.rotation.set(.4, .6, 0); }\n  else if (k === "sphere") {',
    '  if (k === "cube") { g.add(colCube1138(2.6)); g.rotation.set(.4, .6, 0); }\n  else if (k === "sphere" && typeof colSphere1138 === "function") { g.add(colSphere1138(1.15)); g.rotation.set(.25, .5, 0); }\n  else if (k === "sphere") {')
# v1138b phones: a Cube battle has many Cube and Sphere stacks; they now step down like ordinary ships until they stand clear
rep('const ov = { a: 0, d: 0 }, ar = { a: 0, d: 0 }; for (const p of P) if (!BOSSK[Q[p.i].k]) ar[Q[p.i].side] += p.rx * p.ry * 4;', 'const ov = { a: 0, d: 0 }, ar = { a: 0, d: 0 }, bk1 = k => !!BOSSK[k] && k !== "cube" && k !== "sphere"; for (const p of P) if (!bk1(Q[p.i].k)) ar[Q[p.i].side] += p.rx * p.ry * 4;')
rep('const o = ox * oy, ba = !!BOSSK[Q[A.i].k], bc = !!BOSSK[Q[C.i].k];', 'const o = ox * oy, ba = bk1(Q[A.i].k), bc = bk1(Q[C.i].k);')
JS = r'''
/* ---------- v1138 the Collective's battle units: small Super Cubes ---------- */
const COL_SEAM = { m: null };
function colSeamMat() { return COL_SEAM.m || (COL_SEAM.m = new TH.MeshBasicMaterial({ color: 0x6aff7a, toneMapped: false })); }
function colSeamHot() { return COL_SEAM.h || (COL_SEAM.h = new TH.MeshBasicMaterial({ color: 0xc8ffd2, toneMapped: false })); }
function colDark() { if (COL_SEAM.hull) return COL_SEAM; const B = borgMats(); COL_SEAM.hull = B.hull.clone(); COL_SEAM.hull.emissiveIntensity = .42; COL_SEAM.hull.color = new TH.Color(0x7e8c83);
  COL_SEAM.block = B.block.clone(); COL_SEAM.block.emissiveIntensity = .38; COL_SEAM.block.color = new TH.Color(0x748079); return COL_SEAM; } /* darker plating, so the seams of light carry the glow */
function colHalo(sz, o) { const m = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("93,255,106", .9), blending: TH.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, toneMapped: false })); m.scale.setScalar(sz); m.renderOrder = -1; return m; }
/* the cube: the Collective machinery at full detail, and light burning through the seams between its plates */
function colCube1138(S0) { const g = new TH.Group(), bc = borgCube(S0, 3, 31), B0 = borgMats(), DK = colDark(); bc.traverse(o => { if (o.material === B0.hull) o.material = DK.hull; else if (o.material === B0.block) o.material = DK.block; }); g.add(bc); const r = rnd(1138), F = S0 / 2, M = colSeamMat(), H = colSeamHot(), N = 7, box = new TH.BoxGeometry(1, 1, 1);
  const n = 3 * 2 * (N - 1) * 2, seams = new TH.InstancedMesh(box, M, n), D = new TH.Object3D(); let i = 0;
  for (let ax = 0; ax < 3; ax++) { const u1 = (ax + 1) % 3, u2 = (ax + 2) % 3; for (const sg of [-1, 1]) for (let j = 1; j < N; j++) { const v = -F + j * S0 / N + (r() - .5) * S0 * .03;
      for (const along of [u1, u2]) { const other = along === u1 ? u2 : u1, sc = [0, 0, 0], p = [0, 0, 0]; sc[ax] = S0 * .014; sc[along] = S0 * .995; sc[other] = S0 * (.012 + (j % 3 === 0 ? .008 : 0)); p[ax] = sg * (F + S0 * .002); p[other] = v;
        D.position.set(p[0], p[1], p[2]); D.scale.set(sc[0], sc[1], sc[2]); D.updateMatrix(); seams.setMatrixAt(i++, D.matrix); } } }
  seams.count = i; seams.instanceMatrix.needsUpdate = true; g.add(seams);
  /* the edges glow brightest, like the Super Cube's frame */
  const e = new TH.LineSegments(new TH.EdgesGeometry(new TH.BoxGeometry(S0 * 1.012, S0 * 1.012, S0 * 1.012)), new TH.LineBasicMaterial({ color: 0x9dffb0, toneMapped: false, transparent: true, opacity: .9 })); g.add(e);
  return g; }
/* the sphere: the same machinery wrapped round a ball, plates with seams of light between them */
function colSphere1138(R) { const g = new TH.Group(), B = borgMats(), r = rnd(2238), M = colSeamMat(), H = colSeamHot();
  const DK = colDark(); g.add(new TH.Mesh(new TH.SphereGeometry(R, 48, 32), DK.hull));
  /* plates: raised blocks across the surface, the gaps between them left open for the light */
  const nP = 520, plates = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), DK.block, nP), D = new TH.Object3D(), up = new TH.Vector3(), Z = new TH.Vector3(0, 0, 1); let n = 0;
  const LAT = 11, seamLat = [], seamLon = 12; for (let a = 1; a < LAT; a++) seamLat.push(-Math.PI / 2 + a * Math.PI / LAT);
  for (let a = 0; a < LAT && n < nP; a++) { const la0 = -Math.PI / 2 + a * Math.PI / LAT, la1 = la0 + Math.PI / LAT, lc = (la0 + la1) / 2, ring = Math.max(3, Math.round(Math.cos(lc) * 30));
    for (let b = 0; b < ring && n < nP; b++) { const lo0 = b / ring * TAU, lo1 = (b + 1) / ring * TAU, sub = r() < .35 ? 2 : 1;
      for (let s2 = 0; s2 < sub && n < nP; s2++) { const lo = lo0 + (lo1 - lo0) * ((s2 + .5) / sub), la = lc + (r() - .5) * .02, cl = Math.cos(la);
        up.set(cl * Math.cos(lo), Math.sin(la), cl * Math.sin(lo)); const h = R * (.025 + r() * (r() < .12 ? .09 : .04)), w = (lo1 - lo0) / sub * R * cl * .84, t = (la1 - la0) * R * .8;
        D.position.copy(up).multiplyScalar(R + h / 2); D.quaternion.setFromUnitVectors(Z, up); D.rotateZ(0); D.scale.set(Math.max(.02, w), Math.max(.02, t), h);
        /* align the plate with the lines of longitude */ D.lookAt(up.x * 9, up.y * 9, up.z * 9); D.rotateZ(Math.atan2(up.x, up.z) * 0); D.updateMatrix(); plates.setMatrixAt(n++, D.matrix); } } }
  plates.count = n; plates.instanceMatrix.needsUpdate = true; g.add(plates);
  /* the seams of light: latitude bands and meridians, sunk between the plates (the hot ones at the equator and poles' collars) */
  for (const la of seamLat) { const rr = R * Math.cos(la) * 1.004, y = R * Math.sin(la) * 1.004, hot = Math.abs(la) < .2; const t = new TH.Mesh(new TH.TorusGeometry(rr, R * (hot ? .02 : .014), 4, 96), hot ? H : M); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }
  for (let i = 0; i < seamLon; i++) { const t = new TH.Mesh(new TH.TorusGeometry(R * 1.004, R * .013, 4, 96, Math.PI), M); t.rotation.y = i / seamLon * TAU; t.rotation.z = Math.PI / 2; t.rotation.order = "YZX"; g.add(t); }
  /* pin-point lights */ const nL = 420, lp = new Float32Array(nL * 3); for (let i = 0; i < nL; i++) { up.set(r() - .5, r() - .5, r() - .5).normalize().multiplyScalar(R * (1.03 + r() * .06)); lp.set([up.x, up.y, up.z], i * 3); }
  const lg = new TH.BufferGeometry(); lg.setAttribute("position", new TH.BufferAttribute(lp, 3)); const lm = B.light.clone(); lm.sizeAttenuation = false; lm.size = 1.4; lm.opacity = .85; g.add(new TH.Points(lg, lm));
  return g; }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1138 ok")
