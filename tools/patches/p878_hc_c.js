/* ---------- the Choir in 3D, built in code: obsidian glass, bone-white ceramic, weathered silver, thin white-gold light ---------- */
Object.assign(CPROF, { hcseek: ["interceptor", "laser", .06, .3, 9.5, 0], hcreav: ["frigate", "plasma", .16, .14, 6, 1], hcfrag: ["station", "ion", .3, 0, 0, 2] });
Object.assign(BOSSK, { hcseek: 1.5, hcreav: 1.75, hcfrag: 2.0 });
Object.assign(MIM_HULL, { hcseek: .8, hcreav: 1.2, hcfrag: 1.6 });
Object.assign(MIM_PACK, { hcseek: 1 }); MIM_STA.hcfrag = .44;
Object.assign(MON_ATK, { hcseek: [["laser", 3, "#fff2c8", .1, {}], ["ion", 2, "#b89aff", .14, {}]], hcreav: [["laser", 4, "#ffe8b0", .14, { hv: 1 }], ["plasma", 2, "#fff6dc", .22, { hv: 1 }]], hcfrag: [["ion", 4, "#e8d49a", .18, { flank: 1 }], ["laser", 3, "#b89aff", .14, {}]] });
Object.assign(MON_EL, { hcfrag: "spirit", hcpat: "spirit", hcanom: "spirit" });
Object.assign(MON_MV, { hcpat: [1.7, .6, 1.3, .15] }); /* the scouts sweep a long, low arc between the dying stars */
let HC_MC = null;
function hcMats() { if (HC_MC) return HC_MC; const C = HC_MC = {}, tex = (w, h, draw) => { const t = texCanvas(w, h, draw); t.wrapS = t.wrapT = TH.RepeatWrapping; return t; };
  /* gold hairline seams across the black glass, like the concept art's fractures */
  const sE = tex(256, 128, (x, W, H) => { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); const r = rnd(8781); x.strokeStyle = "rgba(255,236,190,.9)"; x.lineWidth = 1;
    for (let i = 0; i < 9; i++) { x.beginPath(); let px = r() * W, py = r() * H; x.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (r() - .5) * 60; py += (r() - .5) * 30; x.lineTo(px, py); } x.stroke(); } });
  C.glass = new TH.MeshPhysicalMaterial({ color: 0x040405, emissiveMap: sE, emissive: 0xe8c27a, emissiveIntensity: .8, metalness: .3, roughness: .2, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .45 });
  C.bone = new TH.MeshPhysicalMaterial({ color: 0xcfc6b2, metalness: .1, roughness: .42, clearcoat: .5, clearcoatRoughness: .3, envMapIntensity: .6 });
  C.silver = new TH.MeshPhysicalMaterial({ color: 0xa9adb8, metalness: .92, roughness: .34, clearcoat: .5, envMapIntensity: 1.3 });
  C.gold = new TH.MeshBasicMaterial({ color: 0xd9b56c, toneMapped: false });
  C.goldS = new TH.MeshBasicMaterial({ color: 0xc89a50, transparent: true, opacity: .12, toneMapped: false, blending: TH.AdditiveBlending, depthWrite: false });
  C.uv = new TH.MeshBasicMaterial({ color: 0x8a6ad8, transparent: true, opacity: .09, toneMapped: false, blending: TH.AdditiveBlending, depthWrite: false });
  C.void = new TH.MeshBasicMaterial({ color: 0x000000 });
  const fE = tex(512, 256, (x, W, H) => { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); const r = rnd(8782); /* a dead star's fractures */
    for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,${200 + r() * 40 | 0},${120 + r() * 60 | 0},${.5 + r() * .5})`; x.lineWidth = .6 + r() * 2.2; x.beginPath(); let px = r() * W, py = H * (.2 + r() * .6); x.moveTo(px, py); for (let j = 0; j < 9; j++) { px += (r() - .5) * 70; py += (r() - .5) * 26; x.lineTo(px, py); } x.stroke(); } });
  C.dead = new TH.MeshStandardMaterial({ color: 0x000000, emissiveMap: fE, emissive: 0xe8bc6a, emissiveIntensity: 1.2, roughness: 1, metalness: 0, envMapIntensity: .05 }); C.dead.userData.pulse = "(.75 + .25 * sin(uMT * .6))";
  return C; }
function buildChoir(k) { const C = hcMats(), g = new TH.Group(), r = rnd(hash("hc" + k)); g.userData.eng = []; g.userData.engCol = [0xfff6dc, 0xe8d49a];
  const V = (x, y, z) => new TH.Vector3(x, y, z), add = (m, x, y, z) => { if (x != null) m.position.set(x, y || 0, z || 0); g.add(m); return m; };
  /* a crescent: a flattened, tapered arc of black glass with a bone-white inner edge (head toward +x, the battle frame) */
  const crescent = (R, th, arc, mat, x, y, z, rx, ry, rz, edge) => { const geo = new TH.TorusGeometry(R, th, 10, 40, arc), P = geo.attributes.position;
    for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getY(i), P.getX(i)), t = Math.max(0, Math.min(1, a / arc)), taper = Math.sin(Math.PI * t) * .85 + .15, cx = Math.cos(a) * R, cy = Math.sin(a) * R; P.setX(i, cx + (P.getX(i) - cx) * taper); P.setY(i, cy + (P.getY(i) - cy) * taper); P.setZ(i, P.getZ(i) * taper * .35); }
    geo.computeVertexNormals(); const m = add(new TH.Mesh(geo, mat), x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0);
    if (edge) { const e = add(new TH.Mesh(new TH.TorusGeometry(R * .96, th * .18, 6, 40, arc * .9), C.gold), x, y, z); e.rotation.copy(m.rotation); e.rotateZ(arc * .05); } return m; };
  const halo = (R, x, y, z, rx, ry) => { const h = add(new TH.Mesh(new TH.TorusGeometry(R, R * .012, 6, 72), C.gold), x, y, z); h.rotation.set(rx || 0, ry || 0, 0); const s = add(new TH.Mesh(new TH.TorusGeometry(R, R * .028, 6, 72), C.goldS), x, y, z); s.rotation.copy(h.rotation); return h; };
  const shard = (s, mat, x, y, z) => { const m = add(new TH.Mesh(new TH.OctahedronGeometry(1, 0), mat), x, y, z); m.scale.set(s * .35, s, s * .35); m.rotation.set(r() * 3, r() * 3, r() * 3); return m; };
  const eng = (x, y, z, s) => { g.userData.eng.push([x, y, z, s]); };
  if (k === "hcseek") { /* the Null Seeker: one narrow crescent of black glass, blade-thin, a pale-gold sensor core in its hollow */
    crescent(1.1, .22, Math.PI * 1.25, C.glass, -.2, 0, 0, Math.PI / 2, 0, Math.PI * .38, 1);
    for (const s of [1, -1]) { const b = add(new TH.Mesh(new TH.ConeGeometry(.08, 1.4, 4), C.bone), .2, 0, s * .62); b.rotation.set(0, 0, -Math.PI / 2); b.scale.set(1, 1, .35); }
    add(new TH.Mesh(new TH.SphereGeometry(.12, 14, 10), C.gold), .15, 0, 0); add(new TH.Mesh(new TH.SphereGeometry(.22, 12, 8), C.goldS), .15, 0, 0); eng(-.9, 0, 0, .07); }
  else if (k === "hcreav") { /* the Eclipse Reaver: a hollow obsidian core with a black aperture, two great crescent wings hung free of it, a thin halo */
    const core = add(new TH.Mesh(new TH.TorusGeometry(.62, .2, 14, 40), C.glass)); core.rotation.y = Math.PI / 2;
    const ap = add(new TH.Mesh(new TH.CircleGeometry(.48, 32), C.void)); ap.rotation.y = Math.PI / 2;
    add(new TH.Mesh(new TH.TorusGeometry(.5, .025, 6, 40), C.gold)).rotation.y = Math.PI / 2;
    for (const s of [1, -1]) { crescent(1.9, .34, Math.PI * .9, C.glass, -.4, 0, s * 1.15, Math.PI / 2, 0, s > 0 ? Math.PI * .58 : -Math.PI * 1.48, 1); crescent(1.5, .12, Math.PI * .7, C.bone, -.3, s * .1, s * 1.35, Math.PI / 2, 0, s > 0 ? Math.PI * .65 : -Math.PI * 1.35); }
    for (const s of [1, -1]) { const p = add(new TH.Mesh(new TH.ConeGeometry(.1, 1.1, 4), C.silver), 1.0, 0, s * .32); p.rotation.z = -Math.PI / 2; }
    add(new TH.Mesh(new TH.SphereGeometry(.1, 12, 8), C.gold), .9, 0, 0); halo(1.25, -.1, 0, 0, 0, Math.PI / 2); eng(-.9, 0, .35, .08); eng(-.9, 0, -.35, .08); }
  else if (k === "hcfrag") { /* a Null Fragment cluster: black shards in slow orbit round a warm gold core */
    add(new TH.Mesh(new TH.SphereGeometry(.28, 18, 12), C.gold), 0, 1.0, 0); add(new TH.Mesh(new TH.SphereGeometry(.5, 14, 10), C.goldS), 0, 1.0, 0); add(new TH.Mesh(new TH.SphereGeometry(.95, 12, 8), C.uv), 0, 1.0, 0);
    for (let i = 0; i < 16; i++) { const a = r() * TAU, d = .8 + r() * 1.5, y = 1.0 + (r() - .5) * 1.4; shard(.35 + r() * .55, i % 4 ? C.glass : C.bone, Math.cos(a) * d, y, Math.sin(a) * d); }
    halo(1.6, 0, 1.0, 0, Math.PI / 2 - .3, 0); }
  else if (k === "hcanom") { /* a Silent Star: a dead black sphere netted with pale-gold fractures, one thin eclipse ring, ultraviolet haze */
    add(new TH.Mesh(new TH.SphereGeometry(1.3, 40, 26), C.dead), 0, 1.4, 0); add(new TH.Mesh(new TH.SphereGeometry(1.55, 24, 16), C.uv), 0, 1.4, 0);
    halo(2.1, 0, 1.4, 0, Math.PI / 2 - .35, .2); halo(2.5, 0, 1.4, 0, Math.PI / 2 + .25, -.4);
    for (let i = 0; i < 10; i++) { const a = r() * TAU, d = 2.0 + r() * 1.2; shard(.18 + r() * .3, C.glass, Math.cos(a) * d, 1.4 + (r() - .5) * 1.6, Math.sin(a) * d); } }
  else if (k === "hcpat") { /* scouts on the map: a Reaver with two Seekers at its wingtips */
    g.add(buildChoir("hcreav")); for (const s of [1, -1]) { const c = buildChoir("hcseek"); c.scale.setScalar(.75); c.position.set(-1.6, .3, s * 2.6); g.add(c); } }
  return g; }
