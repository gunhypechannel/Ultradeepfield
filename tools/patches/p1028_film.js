/* ---------- v1028 THE CINEMATIC CHRONICLE (owner brief "Ultra Deep Field — Cinematic History Project", then "Build it all"):
   historical feature films on the Chronicle engine. Every shot is built from the game's own story records: the voiced Advisor lines,
   the Archive entries, the field logs of Keeper Varn and Captain Hale, the painted key frames. Nothing is invented: the two bridges the
   owner approved (the Concord relay screens and the flotilla) use only established names and the game's own ship models.
   First film: Protocol Molecule: The Birth of a New Era (the Aetherion saga). ---------- */
const FM_LY = CHR_LY;
/* ---------- textures ---------- */
const FMT = {};
function fmCanvas(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new TH.CanvasTexture(c); t.encoding = TH.sRGBEncoding; t.anisotropy = 4; return t; }
/* hull windows: rows of lit ports on dark plating, for the emissive map of every deck */
function fmWinTex(seed) { return FMT["win" + seed] || (FMT["win" + seed] = fmCanvas(512, 128, (x, w, h) => { const r = rnd(seed); x.fillStyle = "#000"; x.fillRect(0, 0, w, h);
  for (let row = 0; row < 6; row++) for (let i = 0; i < 64; i++) { if (r() < .38) continue; const a = .45 + r() * .55; x.fillStyle = `rgba(255,${190 + (r() * 50) | 0},${120 + (r() * 60) | 0},${a})`; x.fillRect(i * 8 + 1, 12 + row * 19, 5, 6); } })); }
/* a world: oceans, continents, mountains and ice, from the opening's noise */
function fmPlanetH() { if (FMT.h) return FMT.h; const W = 1024, H = 512, nz = opnNoise(4242), wz = opnNoise(4343), h = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = i / W, v = j / H, du = .08 * (wz.fbm(u, v, 3, 4) - .5), dv = .08 * (wz.fbm(u + .37, v + .21, 3, 4) - .5); h[j * W + i] = nz.fbm(u + du, clamp(v + dv, 0, .999), 4, 8); } return FMT.h = { h, W, H }; }
function fmPlanetTex() { return FMT.planet || (FMT.planet = fmCanvas(1024, 512, (x, w, h) => { const P = fmPlanetH(), id = x.createImageData(w, h), d = id.data, dz = opnNoise(4444);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = P.h[j * w + i], lat = Math.abs(j / h - .5) * 2, m = dz.fbm(i / w, j / h, 16, 5), sl = Math.abs(e - P.h[j * w + ((i + 1) % w)]) * 40, k = (j * w + i) * 4; let c;
    if (e < .5) { const dp = (.5 - e) * 4; c = [14 + 16 * (1 - dp), 30 + 30 * (1 - dp), 46 + 40 * (1 - dp)]; if (e > .485) c = [60, 78, 84]; }
    else if (lat > .84 + .06 * m) c = [214 + 20 * m, 220 + 20 * m, 226 + 20 * m];
    else { const g = clamp((e - .5) * 4.5, 0, 1), veg = clamp(1 - g * 1.6, 0, 1) * (1 - lat); c = [62 + 70 * g + 30 * m - 30 * sl - 18 * veg, 66 + 50 * g + 26 * m - 30 * sl + 10 * veg, 54 + 34 * g + 16 * m - 26 * sl - 10 * veg]; if (g > .75) c = c.map(v => v + 40 * (g - .75) * 4); }
    d[k] = clamp(c[0], 0, 255); d[k + 1] = clamp(c[1], 0, 255); d[k + 2] = clamp(c[2], 0, 255); d[k + 3] = 255; } x.putImageData(id, 0, 0); })); }
function fmPlanetNrm() { if (FMT.pn) return FMT.pn; const P = fmPlanetH(), c = document.createElement("canvas"); c.width = P.W; c.height = P.H; const x = c.getContext("2d"), id = x.createImageData(P.W, P.H), d = id.data;
  for (let j = 0; j < P.H; j++) for (let i = 0; i < P.W; i++) { const e = Math.max(.5, P.h[j * P.W + i]), ex = Math.max(.5, P.h[j * P.W + (i + 1) % P.W]), ey = Math.max(.5, P.h[Math.min(P.H - 1, j + 1) * P.W + i]), nx = (e - ex) * 18, ny = (e - ey) * 18, k = (j * P.W + i) * 4; d[k] = 128 + clamp(nx * 127, -127, 127); d[k + 1] = 128 + clamp(ny * 127, -127, 127); d[k + 2] = 255; d[k + 3] = 255; }
  x.putImageData(id, 0, 0); const t = new TH.CanvasTexture(c); return FMT.pn = t; }
function fmCloudTex() { return FMT.cloud || (FMT.cloud = fmCanvas(1024, 512, (x, w, h) => { const nz = opnNoise(777), id = x.createImageData(w, h), d = id.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = nz.fbm(i / w, j / h, 6, 6), a = clamp((c - .58) * 2.6, 0, 1) * .62, k = (j * w + i) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = a * 255; } x.putImageData(id, 0, 0); })); }
/* the lattice's veins: branching teal circuits, transparent between */
function fmVeinTex(seed) { return FMT["vein" + seed] || (FMT["vein" + seed] = fmCanvas(2048, 1024, (x, w, h) => { const r = rnd(seed); x.lineCap = "round"; x.lineJoin = "round";
  const branch = (px, py, ang, len, wd, dep) => { x.lineWidth = wd; x.strokeStyle = `rgba(${100 + (r() * 60) | 0},250,${215 + (r() * 30) | 0},${.55 + r() * .45})`; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < len; j++) { ang += (r() - .5) * .7; px += Math.cos(ang) * 7; py += Math.sin(ang) * 7; x.lineTo(px, py); if (dep < 3 && r() < .06) { x.stroke(); branch(px, py, ang + (r() < .5 ? 1 : -1) * (.5 + r() * .7), len * .5, wd * .65, dep + 1); x.beginPath(); x.moveTo(px, py); } } x.stroke(); if (r() < .5) { x.fillStyle = "rgba(220,255,250,.95)"; x.beginPath(); x.arc(px, py, wd * 1.3, 0, TAU); x.fill(); } };
  for (let i = 0; i < 70; i++) branch(r() * w, 80 + r() * (h - 160), r() * TAU, 30 + r() * 50, .8 + r() * 1.6, 0); })); }
/* the Aperture's horizon: a slow teal vortex */
function fmSwirlTex() { return FMT.swirl || (FMT.swirl = fmCanvas(512, 512, (x, w, h) => { x.translate(256, 256); const r = rnd(9);
  for (let i = 0; i < 900; i++) { const a = r() * TAU, d = Math.pow(r(), .6) * 250, l = .25 + r() * .7; x.strokeStyle = `rgba(${120 + (r() * 100) | 0},255,${220 + (r() * 35) | 0},${.08 + r() * .25 * (1 - d / 260)})`; x.lineWidth = 1 + r() * 2.5; x.beginPath(); x.arc(0, 0, d, a, a + l); x.stroke(); }
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 256); g.addColorStop(0, "rgba(230,255,250,.95)"); g.addColorStop(.25, "rgba(120,255,230,.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(-256, -256, 512, 512); })); }
function fmFresnel(col, pow, k) { return new TH.ShaderMaterial({ uniforms: { c: { value: new TH.Color(col) }, k: { value: k || 1 } }, vertexShader: "varying vec3 vN, vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
  fragmentShader: `uniform vec3 c; uniform float k; varying vec3 vN, vV; void main(){ float f = pow(1. - abs(dot(vN, vV)), ${(pow || 3).toFixed(1)}); gl_FragColor = vec4(c * f * 1.6 * k, f * k); }`, transparent: true, blending: TH.AdditiveBlending, depthWrite: false }); }
/* ---------- Vesper Station, after its painting: a vertical spire through stacked decks, a great ring on spokes, dishes and masts ---------- */
function fmVesper(O) { const K = rmKit(O.tier), g = new TH.Group(), env = O.env, L = { decks: [], cry: null, eng: [], lights: [] };
  const hull = new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0xa8b0ba, metalness: .82, roughness: .34, envMap: env }),
    dark = new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0x4a525c, metalness: .85, roughness: .42, envMap: env });
  const win = new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0x7a828c, metalness: .8, roughness: .38, emissive: 0xffc890, emissiveMap: fmWinTex(11), emissiveIntensity: 1.4, envMap: env }); L.win = win;
  const add = (geo, m, p, r) => { const o = new TH.Mesh(geo, m); if (p) o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]); g.add(o); return o; };
  /* the spire */
  add(new TH.CylinderGeometry(3.2, 4.4, 190, 18), dark, [0, 0, 0]); add(new TH.ConeGeometry(3.2, 40, 16), hull, [0, 115, 0]); add(new TH.CylinderGeometry(.5, .5, 40, 8), dark, [0, 150, 0]);
  for (const [y, r, hgt] of [[-62, 9, 14], [-30, 15, 8], [0, 24, 10], [26, 17, 7], [52, 11, 9], [-84, 6, 16]]) { const d = add(new TH.CylinderGeometry(r, r * 1.04, hgt, 48, 1), win, [0, y, 0]); L.decks.push(d); add(new TH.CylinderGeometry(r * 1.12, r * 1.12, 1.2, 48), dark, [0, y + hgt / 2 + .6, 0]); add(new TH.CylinderGeometry(r * 1.12, r * 1.12, 1.2, 48), dark, [0, y - hgt / 2 - .6, 0]); }
  /* the great ring, upright, on eight spokes */
  const ring = new TH.Group(); g.add(ring); const R0 = 92;
  const t1 = new TH.Mesh(new TH.TorusGeometry(R0, 4.6, 16, 220), hull); ring.add(t1); const t2 = new TH.Mesh(new TH.TorusGeometry(R0 - 7, 1.4, 8, 200), dark); ring.add(t2); const t3 = new TH.Mesh(new TH.TorusGeometry(R0 + 6.5, 1.1, 8, 200), win); ring.add(t3);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, s = new TH.Mesh(new TH.CylinderGeometry(1.2, 1.2, R0 - 20, 10), dark); s.position.set(Math.cos(a) * (R0 / 2 + 8), Math.sin(a) * (R0 / 2 + 8), 0); s.rotation.z = a - Math.PI / 2; ring.add(s); }
  /* plating on the ring: an instanced shell of panels and blocks (real greebles, every one lit by the map's environment) */
  { const n = [700, 480, 300][O.tier], blk = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), dark, n), D = new TH.Object3D(), r = rnd(13);
    for (let i = 0; i < n; i++) { const a = r() * TAU, side = r() < .5 ? 1 : -1, th = r() * TAU, rr = R0 + Math.cos(th) * 4.8, z = Math.sin(th) * 4.8; D.position.set(Math.cos(a) * rr, Math.sin(a) * rr, z); D.lookAt(Math.cos(a) * R0, Math.sin(a) * R0, 0); D.scale.set(1.2 + r() * 4, .8 + r() * 2.4, .6 + r() * 1.6); D.updateMatrix(); blk.setMatrixAt(i, D.matrix); } ring.add(blk); }
  { const n = [260, 180, 110][O.tier], blk = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), hull, n), D = new TH.Object3D(), r = rnd(14);
    for (let i = 0; i < n; i++) { const y = -95 + r() * 200, a = r() * TAU, rr = 4 + r() * 1.5; D.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); D.rotation.set(0, -a, 0); D.scale.set(1 + r() * 2, 1 + r() * 6, 1 + r() * 2); D.updateMatrix(); blk.setMatrixAt(i, D.matrix); } g.add(blk); }
  /* dishes and masts */
  for (const [p, rx, s] of [[[18, 36, 6], -.6, 9], [[-14, -20, -8], .7, 7], [[0, 70, 12], -1.1, 5]]) { const d = add(new TH.SphereGeometry(s, 24, 12, 0, TAU, 0, Math.PI / 2.6), hull, p, [rx, 0, .4]); d.material = hull; add(new TH.CylinderGeometry(.35, .35, s * 1.4, 6), dark, [p[0], p[1] - s * .3, p[2]]); }
  /* engines at the foot (cold until the lattice fires them) */
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4, e = add(new TH.CylinderGeometry(2.2, 3.4, 8, 16), dark, [Math.cos(a) * 6, -104, Math.sin(a) * 6]); const gl = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("140,255,235", 1), color: 0x8ffff0, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false })); gl.position.set(Math.cos(a) * 6, -112, Math.sin(a) * 6); gl.scale.setScalar(18); g.add(gl); L.eng.push(gl); }
  /* running lights */
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, sp = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,210,160", 1), color: 0xffd0a0, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false })); sp.position.set(Math.cos(a) * (R0 + 6.5), Math.sin(a) * (R0 + 6.5), 0); sp.scale.setScalar(3.4); ring.add(sp); L.lights.push(sp); }
  /* the lattice: crystal shards that grow out of the hull in order, and veins that run ahead of them */
  { const n = [900, 600, 360][O.tier], geo = new TH.OctahedronGeometry(1, 0); geo.scale(.42, 2.3, .42); const mat = new TH.MeshStandardMaterial({ color: 0x0f5a52, emissive: 0x22c4ae, emissiveIntensity: .8, metalness: .1, roughness: .28, envMap: env, envMapIntensity: .4, flatShading: true });
    const m = new TH.InstancedMesh(geo, mat, n); m.frustumCulled = false; g.add(m); const r = rnd(21), C = [];
    for (let i = 0; i < n; i++) { let p, nrm; if (r() < .62) { const a = r() * TAU, th = r() * TAU; p = new TH.Vector3(Math.cos(a) * (R0 + Math.cos(th) * 5), Math.sin(a) * (R0 + Math.cos(th) * 5), Math.sin(th) * 5); nrm = new TH.Vector3(Math.cos(a) * Math.cos(th), Math.sin(a) * Math.cos(th), Math.sin(th)); }
      else { const y = -90 + r() * 180, a = r() * TAU; p = new TH.Vector3(Math.cos(a) * 5, y, Math.sin(a) * 5); nrm = new TH.Vector3(Math.cos(a), (r() - .5) * .6, Math.sin(a)).normalize(); }
      const q = new TH.Quaternion().setFromUnitVectors(new TH.Vector3(0, 1, 0), nrm.clone().add(new TH.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(.7)).normalize()); C.push({ p, q, s: .5 + r() * 1.5, at: Math.pow(r(), .8) }); }
    /* the infection starts where the crew opened the fragment: one point on the ring, spreading by distance */
    const src = new TH.Vector3(R0, 0, 0); for (const c of C) c.at = clamp(c.p.distanceTo(src) / 260 + (c.at - .5) * .2, 0, 1); L.cry = { m, C, mat }; }
  g.userData.L = L; return g; }
function fmVesperGrow(g, k, t) { const L = g.userData.L, C = L.cry, M = new TH.Matrix4(), S1 = new TH.Vector3(); C.C.forEach((c, i) => { const e = clamp((k - c.at) / .12, 0, 1), sc = c.s * e * e * (3 - 2 * e); S1.set(sc, sc, sc); M.compose(c.p, c.q, sc > 1e-3 ? S1 : S1.setScalar(1e-4)); C.m.setMatrixAt(i, M); }); C.m.instanceMatrix.needsUpdate = true; C.mat.emissiveIntensity = .7 + .35 * Math.sin(t * 2.2); }
/* the lights: warm, out, then teal */
function fmVesperLight(g, mode, e) { const L = g.userData.L, warm = new TH.Color(0xffc890), teal = new TH.Color(0x6ffff0); const c = mode === "teal" ? teal : warm, v = mode === "out" ? 0 : mode === "teal" ? 1.6 * e : 1.4; L.win.emissive.copy(c); L.win.emissiveIntensity = v; L.lights.forEach((s, i) => { s.material.color.copy(c); s.material.opacity = mode === "out" ? 0 : mode === "teal" ? (i / L.lights.length < e ? .95 : 0) : .9; }); }
/* ---------- the fragment, close up ---------- */
function fmFragment(O) { const g = new TH.Group(), K = rmKit(O.tier); const geo = new TH.IcosahedronGeometry(1, 3), P = geo.attributes.position, nz = opnNoise(99), v = new TH.Vector3();
  for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).normalize(); const u = Math.atan2(v.z, v.x) / TAU + .5, w = Math.acos(clamp(v.y, -1, 1)) / Math.PI, d = .8 + .35 * nz.fbm(u * 2, w * 2, 3, 4); v.multiplyScalar(d); v.y *= 1.6; P.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals();
  const vt = fmVeinTex(5).clone(); vt.needsUpdate = true; vt.wrapS = vt.wrapT = TH.RepeatWrapping; vt.repeat.set(3, 2); const core = new TH.Mesh(geo, new TH.MeshStandardMaterial({ color: 0x081414, emissive: 0x3fe8d0, emissiveMap: vt, emissiveIntensity: 1.1, metalness: .6, roughness: .2, envMap: O.env })); g.add(core);
  const halo = new TH.Mesh(new TH.IcosahedronGeometry(1.25, 3), fmFresnel(0x5fe8d0, 2.5, .8)); halo.scale.y = 1.6; g.add(halo);
  const tray = new TH.Mesh(new TH.BoxGeometry(14, .5, 9), new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0x6a7078, metalness: .85, roughness: .35, envMap: O.env })); tray.position.y = -2.1; g.add(tray);
  const n = 240, pp = new Float32Array(n * 3), r = rnd(3); for (let i = 0; i < n; i++) pp.set([(r() - .5) * 18, (r() - .3) * 9, (r() - .5) * 14], i * 3); const pg = new TH.BufferGeometry(); pg.setAttribute("position", new TH.BufferAttribute(pp, 3));
  const motes = new TH.Points(pg, new TH.PointsMaterial({ size: .09, map: glowTex("170,255,240", 1), color: 0x9ffff0, transparent: true, opacity: .7, blending: TH.AdditiveBlending, depthWrite: false })); g.add(motes);
  const lamp = new TH.PointLight(0x5fe8d0, 2.2, 30, 2); g.add(lamp); const key = new TH.PointLight(0xfff0e0, 1.2, 60, 1.5); key.position.set(-8, 10, 8); g.add(key);
  g.userData = { core, halo, motes, lamp }; return g; }
/* ---------- Nhalis ---------- */
function fmNhalis(O, R) { const g = new TH.Group(), K = rmKit(O.tier), U = {};
  U.ground = new TH.Mesh(new TH.SphereGeometry(R, 128, 96), new TH.MeshStandardMaterial({ map: fmPlanetTex(), normalMap: fmPlanetNrm(), normalScale: new TH.Vector2(1.4, 1.4), roughness: .85, metalness: .05, emissive: 0x6ffff0, emissiveMap: fmVeinTex(31), emissiveIntensity: 0, envMap: O.env })); g.add(U.ground);
  U.cloud = new TH.Mesh(new TH.SphereGeometry(R * 1.012, 80, 48), new TH.MeshStandardMaterial({ map: fmCloudTex(), transparent: true, opacity: .8, depthWrite: false, roughness: 1 })); g.add(U.cloud);
  U.atmo = new TH.Mesh(new TH.SphereGeometry(R * 1.06, 64, 40), fmFresnel(0x7fc8ff, 3, 1)); g.add(U.atmo);
  /* the spires: lattice towers that rise out of the crust, all leaning toward one point in orbit */
  { const n = [220, 160, 100][O.tier], geo = new TH.CylinderGeometry(.18, 1, 1, 6); geo.translate(0, .5, 0); const m = new TH.InstancedMesh(geo, new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0x6a7682, metalness: .8, roughness: .35, emissive: 0x2fd8c0, emissiveIntensity: .35, envMap: O.env }), n); m.frustumCulled = false; g.add(m);
    const r = rnd(41), focus = new TH.Vector3(0, 1, .35).normalize(), L = []; for (let i = 0; i < n; i++) { const d = focus.clone().add(new TH.Vector3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.3)).normalize(), p = d.clone().multiplyScalar(R * .995), tip = focus.clone().multiplyScalar(R * 1.9), dir = tip.clone().sub(p).normalize().lerp(d, .55).normalize();
      L.push({ p, q: new TH.Quaternion().setFromUnitVectors(new TH.Vector3(0, 1, 0), dir), h: R * (.05 + r() * .18), w: R * (.006 + r() * .01), at: r() }); } U.spires = { m, L, focus }; }
  /* the crust plates that will lift and close into the ring */
  { const n = [120, 90, 60][O.tier], m = new TH.InstancedMesh(K.plate, new TH.MeshStandardMaterial({ map: fmPlanetTex(), normalMap: K.K.rock.nrm, color: 0xb0a898, roughness: .9, metalness: .1, emissive: 0x3fe8d0, emissiveMap: fmVeinTex(32), emissiveIntensity: 1.2, envMap: O.env, side: TH.DoubleSide }), n); m.frustumCulled = false; g.add(m);
    const r = rnd(51), L = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, d = new TH.Vector3(Math.cos(a), (r() - .5) * .5, Math.sin(a)).normalize(); L.push({ d, a, s: R * (.09 + r() * .05), lag: r() * .35, tw: (r() - .5) * 2 }); } U.plates = { m, L }; }
  g.userData = U; return g; }
function fmNhalisTick(g, st, t) { const U = g.userData, R = U.ground.geometry.parameters.radius, M = new TH.Matrix4(), S1 = new TH.Vector3(), Q = new TH.Quaternion(), V = new TH.Vector3();
  U.ground.rotation.y = t * .006; U.cloud.rotation.y = t * .009; U.ground.material.emissiveIntensity = 1.1 * (st.vein || 0);
  U.spires.L.forEach((s, i) => { const e = clamp(((st.spire || 0) - s.at * .6) / .4, 0, 1); S1.set(s.w * (e > 0 ? 1 : 1e-4), s.h * e + 1e-4, s.w * (e > 0 ? 1 : 1e-4)); V.copy(s.p).applyAxisAngle(new TH.Vector3(0, 1, 0), U.ground.rotation.y); Q.copy(s.q).premultiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(0, 1, 0), U.ground.rotation.y)); M.compose(V, Q, S1); U.spires.m.setMatrixAt(i, M); }); U.spires.m.instanceMatrix.needsUpdate = true;
  /* lift: plates rise from the crust to an orbit ring; ring: they lock edge to edge */
  const lift = st.lift || 0, lock = st.lock || 0, RR = R * 1.2, CY = R * 2.4; U.plates.L.forEach((p, i) => { const e = clamp((lift - p.lag) / (1 - p.lag), 0, 1), ee = e * e * (3 - 2 * e); if (lift <= 0) { M.makeScale(1e-4, 1e-4, 1e-4); U.plates.m.setMatrixAt(i, M); return; }
    const onRing = new TH.Vector3(Math.cos(p.a) * RR, CY + Math.sin(p.a) * RR, 0), src = p.d.clone().multiplyScalar(R * 1.01); V.copy(src).lerp(onRing, ee); V.y += Math.sin(ee * Math.PI) * R * .25 * (1 - lock);
    const out = V.clone().normalize(), up = lock > 0 ? new TH.Vector3(0, 0, 1) : out; Q.setFromUnitVectors(new TH.Vector3(0, 0, 1), up.clone().lerp(out, 1 - lock).normalize()); Q.multiply(new TH.Quaternion().setFromAxisAngle(new TH.Vector3(0, 0, 1), p.tw * (1 - lock) + t * .05 * (1 - lock)));
    S1.setScalar(p.s * (1 + lock * .6)); M.compose(V, Q, S1); U.plates.m.setMatrixAt(i, M); }); U.plates.m.instanceMatrix.needsUpdate = true; }
/* ---------- the First Aperture: the closed ring, its glyph band and its horizon ---------- */
function fmAperture(O, RR) { const g = new TH.Group(), K = rmKit(O.tier), U = {};
  const stone = new TH.MeshStandardMaterial({ map: K.K.stone.map, normalMap: K.K.stone.nrm, color: 0x8a92a0, metalness: .5, roughness: .55, envMap: O.env, emissive: 0x2fd8c0, emissiveMap: fmVeinTex(61), emissiveIntensity: .9 });
  U.body = new TH.Mesh(new TH.TorusGeometry(RR, RR * .05, 24, 260), stone); g.add(U.body);
  { const n = [180, 130, 90][O.tier], blk = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), new TH.MeshStandardMaterial({ map: K.K.metal.map, normalMap: K.K.metal.nrm, color: 0x5a626c, metalness: .85, roughness: .35, envMap: O.env }), n), D = new TH.Object3D(), r = rnd(71);
    for (let i = 0; i < n; i++) { const a = i / n * TAU, big = i % 6 === 0; D.position.set(Math.cos(a) * RR * 1.07, Math.sin(a) * RR * 1.07, 0); D.rotation.set(0, 0, a); D.scale.set(RR * (big ? .05 : .024), RR * (big ? .03 : .016), RR * (big ? .13 : .075)); D.updateMatrix(); blk.setMatrixAt(i, D.matrix); } g.add(blk); }
  U.runes = rmRuneRing(O, RR * .92, "120,255,230", 0x7ffff0, 7); U.runes.rotation.x = Math.PI / 2; U.runes.scale.y = .3; g.add(U.runes);
  U.hz = new TH.Mesh(new TH.CircleGeometry(RR * .9, 96), new TH.MeshBasicMaterial({ map: fmSwirlTex(), transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide })); g.add(U.hz);
  U.glow = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("140,255,235", 1), color: 0x9ffff0, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false })); U.glow.scale.setScalar(RR * 3.4); g.add(U.glow);
  g.userData = U; return g; }
/* ---------- the screen: devices, transmissions, paintings, act cards ---------- */
function fmEl(cls) { const w = $("#chr"); if (!w) return null; let e = w.querySelector("." + cls); if (!e) { e = document.createElement("div"); e.className = cls; w.appendChild(e); } return e; }
function fmDevice(html) { const e = fmEl("fmdev"); if (!e) return; if (html == null) { e.classList.remove("on"); return; } e.innerHTML = html; void e.offsetWidth; e.classList.add("on"); }
function fmTx(list) { const e = fmEl("fmtx"); if (!e) return; if (!list) { e.classList.remove("on"); return; } e.innerHTML = list.map(([who, src, txt]) => `<div class="tx"><small>${esc(src)}</small><b>${esc(who)}</b><p data-t="${esc(txt)}"></p></div>`).join(""); void e.offsetWidth; e.classList.add("on"); }
function fmTxType(u) { const e = $("#chr .fmtx"); if (!e) return; const ps = [...e.querySelectorAll("p")]; ps.forEach((p, i) => { const t = p.dataset.t || "", k = clamp(u * ps.length * 1.25 - i * 1.05, 0, 1); p.textContent = t.slice(0, Math.round(t.length * k)); }); }
function fmArt(src, on) { const e = fmEl("fmart"); if (!e) return; if (!on) { e.classList.remove("on"); return; } if (e.dataset.src !== src) { e.innerHTML = `<img src="${src}" alt="">`; e.dataset.src = src; } void e.offsetWidth; e.classList.add("on"); }
function fmArtMove(u, from, to) { const i = $("#chr .fmart img"); if (!i) return; const e = u * u * (3 - 2 * u), s = from[0] + (to[0] - from[0]) * e, x = from[1] + (to[1] - from[1]) * e, y = from[2] + (to[2] - from[2]) * e; i.style.transform = `translate(${x}%,${y}%) scale(${s})`; }
function fmR(O, k, a, b) { O[k] = [a, b, O.sh]; }
function fmV(O, k, u) { const v = O[k]; return v ? (O.sh === v[2] ? v[0] + (v[1] - v[0]) * u : v[1]) : 0; }
function fmCard(h, sub) { chrTitle(sub || "", h || "", ""); }
/* ---------- the film ---------- */
const FILMS = {
  pm: { n: "Protocol Molecule", sub: "The Birth of a New Era", col: "#5fe8d0", pal: { root: 55, pad: [220, 277.18, 329.63, 415.3] }, poster: "art/aet/c_aperture.webp", syn: "A warm fragment from the Cube's debris wakes Vesper Station. The station crosses the galaxy, goes into Nhalis, and the planet rebuilds itself into the First Aperture.", ch: "The Aetherion Records" } };
function fmLines(k) { const L = (typeof ADV_SAY1 !== "undefined" && ADV_SAY1[k]) || []; return L.filter(chrVo); }
function fmArch(k, f) { try { const A = ARCH[k]; const v = A && A[f]; return (Array.isArray(v) ? v : [v]).filter(l => typeof l === "string" && chrVo(l)); } catch (e) { return []; } }
function fmStory(i) { try { return (STORY[i] && STORY[i].chr) || []; } catch (e) { return []; } }
function fmFilmPM() { const F = FILMS.pm, P0 = [0, 1600, 0], NR = 300, NH = [P0[0], P0[1], P0[2]], VS = [P0[0] + 700, P0[1] + 160, P0[2] - 900];
  const at = (b, o) => [b[0] + o[0], b[1] + o[1], b[2] + o[2]];
  const set = (O, name) => { for (const k in O.sets) O.sets[k].visible = k === name || (name === "nh+ap" && (k === "nh" || k === "ap")) || (name === "nh+vs" && (k === "nh" || k === "vs")) || (name === "ap+fl" && (k === "ap" || k === "fl" || k === "nh")); };
  const orbit = (c, r, y, a, fov, l) => ({ p: [c[0] + Math.cos(a) * r, c[1] + y, c[2] + Math.sin(a) * r], l: l || c, fov: fov || 40 });
  const shots = [
    /* opening device: the archive's survey recording */
    { id: "rec", min: 11000, set: "fr", enter: (O) => { rmVeil(.2, .01); O.au && O.au.padOn(.08); chrFx(O.au, "pulse"); fmDevice(`<div class="rec"><i></i>REC · SURVEY LOG</div><div class="hd">AETHERION RECORDS · ARCHIVE 001<br>VESPER STATION · THE FAR REACH</div><div class="fr">${esc(ARCH.ae_vesper ? ARCH.ae_vesper.frag : "")}</div><div class="tc"></div>`); rmAt(O, 2400, () => rmVeil(0, 2)); },
      tick: (O, u) => { const e = $("#chr .fmdev .tc"); if (e) { const s = Math.floor(O.st * 30) % 30, sec = Math.floor(O.st); e.textContent = `00:0${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}:${String(s).padStart(2, "0")}`; } },
      lines: () => fmLines("aetS0w1"), cam: (u, e, O) => orbit(O.FR, 7.5 - u * 2.2, 1.2 + u * .6, 1.1 + u * .35, 34) },
    /* I · the infection */
    { id: "hull", min: 9000, set: "vs", bl: .0, enter: (O) => { fmDevice(null); fmCard("The Infection", "I"); rmAt(O, 3500, () => fmCard("", "")); fmR(O, "grow", 0, .3); chrFx(O.au, "rumble"); O.au && O.au.padOn(.3); }, lines: () => fmLines("aetS0w2"), cam: (u, e, O) => { const c = at(O.VS, [92, 0, 0]); return { p: at(c, [18 - u * 6, 8 + u * 3, 26 - u * 4]), l: c, fov: 38 }; } },
    { id: "lattice", min: 9000, set: "vs", bl: .4, enter: (O) => { fmR(O, "grow", .3, .75); }, lines: () => fmLines("aetS0w3"), cam: (u, e, O) => orbit(O.VS, 200 + u * 60, 40 + u * 20, .9 + u * .35, 42) },
    { id: "reactor", min: 8000, set: "vs", bl: .4, enter: (O) => { fmR(O, "grow", .75, 1); chrFx(O.au, "rise"); }, lines: () => fmLines("aetS0w4"), cam: (u, e, O) => orbit(at(O.VS, [0, -60, 0]), 90 - u * 25, -10, 2.2 + u * .25, 40) },
    { id: "dark", min: 9500, set: "vs", bl: .3, enter: (O) => { O.light = "out"; rmHush(O, 1800); rmAt(O, 3300, () => { O.light = "teal"; O.lightT = O.st; chrFx(O.au, "chime"); }); rmAt(O, 6200, () => { O.eng = 1; chrFx(O.au, "boom"); O.kick = .6; }); }, lines: () => fmLines("aetFin0a").concat(fmLines("aetFin0b")), cam: (u, e, O) => orbit(O.VS, 330 - u * 40, 60, 1.6 + u * .2, 44) },
    { id: "art1", min: 5200, art: "art/aet/c_vesper_inf2.webp", kb: [[1.1, 0, 0], [1.25, -3, 2]], lines: () => fmArch("ae_vesper", "adv") },
    /* II · the station comes alive */
    { id: "move", min: 9500, set: "vs", bl: .3, enter: (O) => { fmCard("The Station Comes Alive", "II"); rmAt(O, 3500, () => fmCard("", "")); O.mv = 1; O.au && O.au.padTo(F.pal.pad.map(f => f * 1.06), .35); }, lines: () => fmLines("aetS1w1").concat(fmLines("aetS1w2")), cam: (u, e, O) => { const c = O.vsNow || O.VS; return { p: at(c, [-260 + u * 80, 30, 180]), l: c, fov: 44 }; } },
    { id: "course", min: 11000, set: "vs", bl: .3, enter: (O) => { const s = fmStory(11); fmTx(s.map(([w, t]) => [w, w === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", t])); }, tick: (O, u) => fmTxType(u), lines: () => fmLines("aetS1w3"), cam: (u, e, O) => { const c = O.vsNow || O.VS; return { p: at(c, [340, 90 + u * 40, -120]), l: c, fov: 40 }; } },
    { id: "brake", min: 8000, set: "nh+vs", bl: .3, enter: (O) => { fmTx(null); O.mv = 2; }, lines: () => fmLines("aetS1w4"), cam: (u, e, O) => { const c = O.vsNow || O.VS; return { p: at(c, [-150, -40 + u * 20, 260 - u * 30]), l: c, fov: 42 }; } },
    { id: "art2", min: 4600, art: "art/aet/c_descent.webp", kb: [[1.15, 0, -3], [1.3, 2, 3]] },
    /* III · the descent */
    { id: "descent", min: 8500, set: "nh+vs", bl: .2, enter: (O) => { fmCard("The Descent", "III"); rmAt(O, 3200, () => fmCard("", "")); O.mv = 3; O.mvT = O.st; chrFx(O.au, "rumble"); }, lines: () => fmLines("aetFin1a"), cam: (u, e, O) => { const c = O.vsNow || O.VS; return { p: at(c, [120, 70, 160]), l: c, fov: 46 }; } },
    { id: "impact", min: 9000, set: "nh+vs", bl: 0, enter: (O) => { O.ts = .3; rmHush(O, 1400); rmAt(O, 1500, () => { O.ts = 1; rmFlash(1); chrFx(O.au, "boom"); chrFx(O.au, "crack"); O.kick = 1.6; O.hit = O.st; }); }, lines: () => fmLines("aetFin1b"), cam: (u, e, O) => { const g = O.hitP || NH; return { p: at(g, [0, NR * .35 + u * 60, NR * 1.45 + u * 80]), l: at(NH, [0, NR * .4, NR * .6]), fov: 50 }; } },
    { id: "art3", min: 5000, art: "art/aet/c_impact.webp", kb: [[1.2, 3, 0], [1.35, -3, 1]], lines: () => fmArch("ae_living", "def") },
    /* IV · the reconstruction */
    { id: "veins", min: 9500, set: "nh", bl: .3, enter: (O) => { fmCard("The Reconstruction", "IV"); rmAt(O, 3500, () => fmCard("", "")); fmR(O, "vein", 0, .55); O.au && O.au.padTo(F.pal.pad.map(f => f * .94), .45); }, lines: () => fmLines("aetS2w1").concat(fmLines("aetS2w2")), cam: (u, e, O) => orbit(NH, NR * (3.6 - u * .4), NR * .9, 1.2 + u * .3, 40) },
    { id: "spires", min: 9000, set: "nh", bl: .4, enter: (O) => { fmR(O, "vein", .55, .8); fmR(O, "spire", 0, 1); }, lines: () => fmLines("aetS2w3"), cam: (u, e, O) => { const f = O.sets.nh.userData.spires.focus, c = at(NH, [f.x * NR, f.y * NR, f.z * NR]); return { p: at(c, [NR * .55, NR * .25 + u * 30, NR * .5]), l: c, fov: 44 }; } },
    { id: "art4", min: 4800, art: "art/aet/c_spires.webp", kb: [[1.1, 0, 2], [1.22, 0, -2]] },
    { id: "machine", min: 8500, set: "nh", bl: .3, enter: (O) => { fmR(O, "vein", .8, 1); }, lines: () => fmLines("aetS2w4"), cam: (u, e, O) => orbit(NH, NR * (3.9 - u * .2), NR * .6, 2.0 + u * .25, 40) },
    /* V · the ascension */
    { id: "lift", min: 11000, set: "nh", bl: .3, enter: (O) => { fmCard("The Ascension", "V"); rmAt(O, 3500, () => fmCard("", "")); fmR(O, "lift", 0, .75); chrFx(O.au, "rise"); rmAt(O, 4000, () => { O.kick = .5; chrFx(O.au, "rumble"); }); }, lines: () => fmLines("aetFin2a").concat(fmLines("aetFin2b")).concat(fmLines("aetS3w1")), cam: (u, e, O) => orbit(NH, NR * (3.6 + u * 1.3), NR * (.4 + u * 1.2), 2.4 + u * .35, 44, at(NH, [0, NR * .5 * u, 0])) },
    /* VI · the galaxy is watching (the Concord's own relays; no new voices) */
    { id: "watch", min: 13000, map: 1, bl: .3, enter: (O) => { fmCard("The Galaxy Is Watching", "VI"); rmAt(O, 3200, () => fmCard("", "")); const s = fmStory(12).concat(fmStory(13)); fmTx(s.slice(0, 3).map(([w, t]) => [w, w === "Ilsa Varn" ? "Lantern Nine · Rim relay" : "Concord fleet channel", t])); O.au && O.au.padOn(.5); }, tick: (O, u) => fmTxType(u), cam: (u) => { const k2 = chrE(u); return { p: opnLerp(chrP(900, 520, .4), chrP(1200, 900, .9), k2), l: [0, 0, 0], fov: 46 }; } },
    /* VII · the first ring */
    { id: "ring", min: 11000, set: "nh+ap", bl: .3, enter: (O) => { fmTx(null); fmCard("The First Ring", "VII"); rmAt(O, 3500, () => fmCard("", "")); fmR(O, "lift", .75, 1); fmR(O, "lock", 0, 1); O.echo = 1; }, lines: () => fmLines("aetS3w2").concat(fmLines("aetS3w3")), cam: (u, e, O) => ({ p: at(NH, [NR * (1.6 - u * .8), NR * (1.6 + u * .3), NR * (7.6 - u * .6)]), l: at(NH, [0, NR * 1.7, 0]), fov: 44 }) },
    { id: "complete", min: 8000, set: "nh+ap", bl: .3, enter: (O) => { O.echo = 0; fmR(O, "ap", 0, .5); chrFx(O.au, "chime"); }, lines: () => fmLines("aetS3w4").concat(fmLines("aetFin3a")), cam: (u, e, O) => ({ p: at(NH, [NR * (.6 - u * .5), NR * (1.9 + u * .2), NR * (6.6 - u * .5)]), l: at(NH, [0, NR * 2.0, 0]), fov: 44 }) },
    { id: "open", min: 10000, set: "nh+ap", bl: .3, enter: (O) => { fmR(O, "ap", .5, 1); chrFx(O.au, "boom"); O.kick = .8; rmFlash(.6); }, lines: () => fmLines("aetFin3b"), cam: (u, e, O) => ({ p: at(NH, [NR * (-.4 + u * .3), NR * 2.3, NR * (3.4 - u * .5)]), l: at(NH, [0, NR * 2.4, 0]), fov: 46 }) },
    { id: "art5", min: 5000, art: "art/aet/c_aperture.webp", kb: [[1.08, 0, 0], [1.2, 0, 3]], lines: () => fmArch("ae_aperture", "adv") },
    /* VIII · the flotilla (owner-approved bridge: the Aetherion's craft gather round the open ring) */
    { id: "flotilla", min: 10000, set: "ap+fl", bl: .3, enter: (O) => { fmCard("The Flotilla", "VIII"); rmAt(O, 3500, () => fmCard("", "")); O.fl = 1; O.au && O.au.padTo(F.pal.pad.map(f => f * 1.12), .55); }, cam: (u, e, O) => { const c = at(NH, [0, NR * 2.4, 0]); return { p: at(c, [NR * (1.2 - u * .5), NR * (.3 - u * .2), NR * (5.4 - u * .4)]), l: c, fov: 46 }; } },
    { id: "art6", min: 5000, art: "art/aet/c_transit.webp", kb: [[1.15, 2, 0], [1.3, -3, 0]] },
    /* closing device: through the Aperture, the archive logs it */
    { id: "close", min: 15000, set: "nh+ap", bl: .2, enter: (O) => { O.push = 1; rmAt(O, 5200, () => { rmFlash(1); fmArt("art/aet/r_interstice.webp", 1); O.artK = [[1.05, 0, 0], [1.2, 0, 2]]; O.artT = performance.now(); }); rmAt(O, 7000, () => fmDevice(`<div class="hd">AETHERION RECORDS · ARCHIVE 004</div><div class="fr big">${esc(ARCH.ae_aperture ? ARCH.ae_aperture.frag : "")}</div>`)); },
      lines: () => fmArch("ae_aperture", "interp").concat(fmLines("aetFin3b").slice(1)), cam: (u, e, O) => { const c = at(NH, [0, NR * 2.4, 0]), k2 = chrE(clamp(u * 1.6, 0, 1)); return { p: opnLerp(at(c, [0, 0, NR * 3.2]), at(c, [0, 0, NR * .05]), k2), l: c, fov: 46 - 10 * k2 }; } },
    { id: "title", min: 6500, map: 0, set: "none", enter: (O) => { fmArt(null, 0); fmDevice(null); rmVeil(.9, .8); fmDevice(`<div class="ttl"><small>${esc(F.ch)}</small><h1>${esc(F.n)}</h1><h2>${esc(F.sub)}</h2></div>`); chrFx(O.au, "chime"); }, cam: (u) => ({ p: [0, 1600, 3000], l: [0, 1600, 0], fov: 40 }) } ];
  return shots; }
function fmFilm(k) { const F = FILMS[k], shots = fmFilmPM(), P0 = [0, 1600, 0], NR = 300; const at = (b, o) => [b[0] + o[0], b[1] + o[1], b[2] + o[2]];
  for (const s of shots) { if (!/^(rec|close|title)$/.test(s.id)) { const e1 = s.enter; s.enter = (O) => { fmDevice(null); if (e1) e1(O); }; }
    if (s.art) { const kb = s.kb; s.enter0 = s.enter; s.enter = (O) => { fmArt(s.art, 1); O.artK = kb; O.artT = performance.now(); if (s.enter0) s.enter0(O); }; s.cam = s.cam || ((u, e, O) => O.camNow || { p: [0, 1600, 3000], l: [0, 1600, 0], fov: 40 }); }
    const c0 = s.cam; s.cam = (u, e, O) => { const P = c0(u, e, O), kk = O.kick || 0; if (kk > .01) { const j = 2.2 * kk; P.p = [P.p[0] + (Math.random() - .5) * j, P.p[1] + (Math.random() - .5) * j, P.p[2] + (Math.random() - .5) * j]; } return P; }; }
  return { col: F.col, cls: "open reel rm fm", pal: F.pal, shots,
    tidy: (W, O) => { fmArt(null, 0); fmDevice(null); fmTx(null); rmVeil(0, .01); try { if (O && O.fog0 !== undefined) W.scene.fog = O.fog0; } catch (e) {} try { for (const o of (O && O.keep) || []) o.traverse(q => q.layers.disable(CHR_LY)); } catch (e) {} },
    build(W, O) { O.g = new TH.Group(); W.scene.add(O.g); O.tier = G.fmTier != null ? G.fmTier : chrTier(); O.env = (() => { try { return wbEnv(W.renderer); } catch (e) { return null; } })(); O.st = 0; O.ts = 1; O.lt = performance.now(); O.kick = 0; O.fog0 = W.scene.fog; W.scene.fog = null;
      const K = rmKit(O.tier); O.pr = rmPool(O, K.rocks[0], K.M.rock, [80, 60, 40][O.tier]); O.pm = rmPool(O, K.plate, K.M.metal, [80, 60, 40][O.tier], 0x552008); O.ps = rmPool(O, new TH.TetrahedronGeometry(1, 0), K.M.stone, [60, 40, 30][O.tier], 0x2fd8c0);
      O.sets = {}; O.FR = [P0[0] + 2400, P0[1] + 400, P0[2] + 2400]; O.VS = [P0[0] + 700, P0[1] + 160, P0[2] - 900];
      const fr = fmFragment(O); fr.position.set(...O.FR); O.g.add(fr); O.sets.fr = fr;
      const vs = fmVesper(O); vs.position.set(...O.VS); vs.rotation.y = .5; O.g.add(vs); O.sets.vs = vs; fmVesperGrow(vs, 0, 0);
      const nh = fmNhalis(O, NR); nh.position.set(...P0); O.g.add(nh); O.sets.nh = nh;
      const ap = fmAperture(O, NR * 1.2); ap.position.set(P0[0], P0[1] + NR * 2.4, P0[2]); O.g.add(ap); O.sets.ap = ap;
      /* the flotilla: the game's own hulls, Aetherion-teal, in loose formation round the ring */
      { const fl = new TH.Group(); O.sets.fl = fl; O.g.add(fl); try { const Kt = fleetKit(W, "terran"), kinds = ["corvette", "destroyer", "corvette", "battleship"], n = [48, 36, 22][O.tier], r = rnd(91); O.flS = [];
          for (let i = 0; i < n; i++) { const kd = kinds[i % kinds.length], Gm = shipGeo(Kt, kd); const grp = new TH.Group(); for (const pn in Gm.parts) { const m = new TH.Mesh(Gm.parts[pn], (Kt.mats[pn] || Kt.mats.hull)); grp.add(m); } const s = (kd === "battleship" ? 64 : kd === "destroyer" ? 44 : 28) / Math.max(.1, Gm.len); grp.scale.setScalar(s); const eg = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("140,255,235", 1), color: 0x8ffff0, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false })); eg.scale.setScalar(6 / s); eg.position.z = -Gm.len * .55; grp.add(eg); fl.add(grp);
            O.flS.push({ grp, a: r() * TAU, rr: NR * (1.5 + r() * .7), y: (r() - .5) * NR * .6, w: (.02 + r() * .02) * (r() < .5 ? 1 : -1) }); } } catch (e) { console.warn(e); } }
      O.sets.none = new TH.Group(); O.g.add(O.sets.none);
      const sun = new TH.DirectionalLight(0xfff4e6, 2.4); sun.position.set(P0[0] + 2000, P0[1] + 800, P0[2] + 1400); sun.target.position.set(...P0); O.g.add(sun); O.g.add(sun.target); O.g.add(new TH.AmbientLight(0x30404a, .18));
      const vl = new TH.PointLight(0xfff0e0, 1.3, 900, 1); vl.position.set(O.VS[0] + 200, O.VS[1] + 220, O.VS[2] + 260); O.g.add(vl);
      const keep = [W.scene.userData.sky, ...(W.scene.userData.neb || [])].filter(Boolean); O.keep = keep; for (const o of keep) o.traverse(q => q.layers.enable(CHR_LY)); for (const o of W.scene.children) if (o.isLight) o.layers.enable(CHR_LY); O.mask0 = W.camera.layers.mask; O.g.traverse(q => q.layers.enable(CHR_LY)); },
    tick(W, O) { const n = performance.now(), dt0 = Math.min(.1, (n - O.lt) / 1000); O.lt = n; const dt = dt0 * O.ts; O.st += dt; O.sec = O.st; O.kick = Math.max(0, (O.kick || 0) - dt0 * 1.3);
      const s = O.F.shots[O.sh], u = O.u || 0; if (O.q) O.q = O.q.filter(x => { if (x.sh !== O.sh && x.at > n) return false; if (n >= x.at) { try { x.fn(); } catch (e) {} return false; } return true; });
      if (s && s.tick) try { s.tick(O, u); } catch (e) {}
      const map = s && s.map, art = s && s.art; W.camera.layers.mask = map ? O.mask0 : (1 << CHR_LY); if (!art && $("#chr .fmart.on") && !(s && s.id === "close")) fmArt(null, 0);
      if (s && s.set && O.setNow !== s.set) { O.setNow = s.set; for (const k in O.sets) O.sets[k].visible = false; const on = { fr: ["fr"], vs: ["vs"], "nh+vs": ["nh", "vs"], nh: ["nh"], "nh+ap": ["nh", "ap"], "ap+fl": ["nh", "ap", "fl"], none: [] }[s.set] || []; for (const k of on) O.sets[k].visible = true; }
      if (map) for (const k in O.sets) O.sets[k].visible = false; else if (s && s.set) { O.setNow = O.setNow; }
      if ((O.lyT || 0) < n) { O.lyT = n + 500; O.g.traverse(q => q.layers.enable(CHR_LY)); }
      if (art && O.artK) fmArtMove(clamp((n - O.artT) / Math.max(1, O.D || 5000), 0, 1), O.artK[0], O.artK[1]); else if (s && s.id === "close" && O.artK && O.artT) fmArtMove(clamp((n - O.artT) / 9000, 0, 1), O.artK[0], O.artK[1]);
      /* the fragment */
      { const fr = O.sets.fr, d = fr.userData; d.core.rotation.y = O.st * .25; d.halo.material.uniforms.k.value = .7 + .3 * Math.sin(O.st * 3.1); d.lamp.intensity = 1.8 + .6 * Math.sin(O.st * 3.1); d.motes.rotation.y = O.st * .02; }
      /* Vesper: growth, lights, engines, course, descent */
      { const vs = O.sets.vs, k = fmV(O, "grow", u); O.gk = Math.max(O.gk || 0, k); fmVesperGrow(vs, O.gk, O.st);
        fmVesperLight(vs, O.light || "warm", O.light === "teal" ? clamp((O.st - (O.lightT || 0)) / 2.2, 0, 1) : 1); vs.userData.L.eng.forEach(e => { e.material.opacity = O.eng ? .9 + .1 * Math.sin(O.st * 20) : 0; });
        vs.rotation.y = .5 + O.st * .01; let p = O.VS.slice();
        if (O.mv >= 1) { const t = O.mv === 1 ? u : 1; p = opnLerp(O.VS, at(O.VS, [-160, 0, 90]), t); }
        if (O.mv >= 2) { const hold = at(P0, [NR * .3, NR * 1.9, NR * .9]); p = O.mv === 2 ? opnLerp(at(O.VS, [-160, 0, 90]), hold, chrE(u)) : hold; }
        if (O.mv === 3) { const e2 = clamp((O.st - (O.mvT || O.st)) / 7.5, 0, 1), land = at(P0, [NR * .3 * .55, NR * .82, NR * .55]); p = opnLerp(at(P0, [NR * .3, NR * 1.9, NR * .9]), land, e2 * e2); vs.rotation.z = -.5 * e2; O.hitP = land;
          if (Math.random() < .5) rmEmit(O.pm, p, 2, 40, 6, [0, 1, 0]); if (!O.fire) { O.fire = [0, 1, 2].map(() => rmGlow(O, "255,150,70", 0xff8a40, 120, p, 0)); O.fire.forEach(f => f.layers.enable(CHR_LY)); } O.fire.forEach((f, i) => { f.position.set(p[0] + (i - 1) * 25, p[1] - 70, p[2]); f.material.opacity = .9 * e2 * (.7 + .3 * Math.sin(O.st * 17 + i)); f.scale.setScalar(160 + 80 * e2); }); }
        if (O.hit != null) { const t2 = O.st - O.hit, land = O.hitP; if (!O.hitDone) { O.hitDone = 1; rmEmit(O.pr, land, 50, 70, 8); rmEmit(O.pm, land, 40, 90, 7); O.shock = new TH.Mesh(new TH.TorusGeometry(1, .02, 8, 200), new TH.MeshBasicMaterial({ color: 0xffc890, transparent: true, opacity: .9, blending: TH.AdditiveBlending, depthWrite: false })); O.shock.position.set(...land); O.shock.lookAt(...P0); O.g.add(O.shock); O.shock.layers.enable(CHR_LY); O.dust = rmGlow(O, "255,200,150", 0xffc090, 10, land, .9); O.dust.layers.enable(CHR_LY); }
          p = opnLerp(land, at(P0, [NR * .3 * .5, NR * .74, NR * .5]), clamp(t2 / 6, 0, 1)); O.shock.scale.setScalar(20 + t2 * 70); O.shock.material.opacity = .9 * Math.exp(-t2 * .35); O.dust.scale.setScalar(60 + t2 * 60); O.dust.material.opacity = .8 * Math.exp(-t2 * .25); if (O.fire) O.fire.forEach(f => f.material.opacity *= .96); }
        vs.position.set(p[0], p[1], p[2]); O.vsNow = p; if (O.mv >= 2) vs.scale.setScalar(.55); }
      /* Nhalis */
      { const st = { vein: Math.max(O.hit != null ? .12 : 0, fmV(O, "vein", u)), spire: fmV(O, "spire", u), lift: fmV(O, "lift", u), lock: fmV(O, "lock", u) };
        O.nst = O.nst || {}; for (const kk in st) O.nst[kk] = Math.max(O.nst[kk] || 0, st[kk]); fmNhalisTick(O.sets.nh, O.nst, O.st); }
      /* the Aperture: visible once the ring is locked; its horizon opens */
      { const ap = O.sets.ap, U = ap.userData, lockNow = (O.nst && O.nst.lock) || 0, apk = fmV(O, "ap", u);
        U.body.visible = lockNow > .92; U.body.material.emissiveIntensity = .6 + 1.2 * apk; U.runes.material.opacity = clamp(apk * 2, 0, 1) * .9; U.runes.rotation.y = O.st * .05; U.hz.material.opacity = clamp((apk - .4) * 2, 0, 1); U.hz.rotation.z = -O.st * .12; U.glow.material.opacity = apk * .55;
        if (O.echo && Math.random() < .15) { const a = Math.random() * TAU, R2 = NR * 1.2; rmEmit(O.ps, [P0[0] + Math.cos(a) * R2, P0[1] + NR * 2.4 + Math.sin(a) * R2, P0[2] + (Math.random() - .5) * 20], 3, 30, 5); if (Math.random() < .3) { O.kick = Math.max(O.kick, .3); chrFx(O.au, "pulse"); } } }
      /* the flotilla */
      if (O.flS) { const c = at(P0, [0, NR * 2.4, 0]); O.flS.forEach(q => { const a = q.a + O.st * q.w; q.grp.position.set(c[0] + Math.cos(a) * q.rr, c[1] + q.y, c[2] + Math.sin(a) * q.rr); q.grp.lookAt(c[0] + Math.cos(a + Math.sign(q.w) * .1) * q.rr, c[1] + q.y, c[2] + Math.sin(a + Math.sign(q.w) * .1) * q.rr); }); }
      rmPoolTick(O, dt); } }; }
function filmPlay(k) { if (!FILMS[k]) return false; try { closeSheet(); } catch (e) {} return !!chrPlay(fmFilm(k)); }
/* the library: the Archives' Cinematic Chronicle shelf, and the Boss Lab preview */
setTimeout(() => { try { const l0 = labAllHTML; labAllHTML = function (T) { return `<h2 class="sec">Cinematic Chronicle</h2><div class="strows">${Object.keys(FILMS).map(k => `<div class="strow"><div style="flex:1;min-width:0"><b>🎬 ${esc(FILMS[k].n)}</b><div class="note">${esc(FILMS[k].sub)} · ${esc(FILMS[k].syn)}</div></div><button class="btn ghost" data-act="filmLab" data-k="${k}">▶ Watch</button></div>`).join("")}</div>` + l0(T); }; } catch (e) {}
  ACT.filmLab = d => { if (!duelOwner()) return; filmPlay(String(d.k || "pm")); }; }, 0);
