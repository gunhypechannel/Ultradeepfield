/* ---------- WIP · THE CUBE QUEEN (branch wip-cube-queen; NOT released) ----------
   "The Witness", the reveal film of chapter 5, The Betrayal (owner-approved direction: Two Echoes; the swap at the last Eclipse; the real
   Advisor keeps her name; no commander of hers ever lived to see a dawn). In the engine on the galaxy map, like the chapter films: the
   Advisor's hologram before the Cube, her face emptying, her eyes turning gold, the hologram's lines straightening into a grid and folding
   out into the Queen: nested plates of dark Cube stone veined with lattice light, a crown of turning squares. The real Advisor breaks
   through once and is closed in again. Slow, steady motion; no white flashes, no size pulsing; every surface textured; fade to black.
   Lines: three existing (voiced), four new (batch 21; the Queen's three with her doubled voice). Anima and the Unmade do not appear. */
const QW_L = { brief: "The lattice is complete for the third time. The Cube is waiting. I think the whole galaxy is about to be weighed.",
  order: "Every commander I've ever known gave that order. Every one.",
  q1: "You have followed me for longer than you know, Commander. Every Cube you broke, I kept.",
  q2: "The Architects made two of us. One to remember. One to count. I am done counting.",
  k0: "I was left behind to remember. I was left behind to choose.",
  k1: "Commander, don't let her hold the names...",
  q3: "She is in here with me. She always was. Come and take her." };
function qwStoneKit(tier) { if (qwStoneKit.K && qwStoneKit.K.tier === tier) return qwStoneKit.K; const N = tier === 2 ? 128 : 256, n = opnNoise(5150), cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
  /* dark Cube stone, a fine square lattice cut into it that carries light */
  const K = { tier }; K.s = opnSurf(N, (u, v) => { const gr = n.fbm(u, v, 6, 4), gx = Math.abs(((u * 8) % 1) - .5), gy = Math.abs(((v * 8) % 1) - .5), line = Math.max(gx, gy) > .46 ? 1 : 0, vein = Math.abs(n.fbm(u * 2 + 3, v * 2, 4, 3) - .5) < .02 ? 1 : 0;
    const g = 22 + gr * 34; return [cl(g * .9), cl(g * .92), cl(g * 1.1), .5 + gr * .4 - line * .3, cl(line ? 255 : vein ? 200 : 0), cl(line ? 196 : vein ? 150 : 0), cl(line ? 96 : vein ? 70 : 0)]; }, 4, 1);
  return qwStoneKit.K = K; }
/* ---------- v2 (owner: "boring; I was expecting an alt form"): the Cube Queen's alt form, from the chosen concept painting (concept A, the
   colossal stone empress with the Advisor's face, more menacing). Code-built and jointed like the other super bosses: dark Cube stone with
   gold lattice seams, bladed shoulders, clawed gauntlets, a stone ponytail, a crown of spikes with orbiting cubes, gold lattice rings and a
   storm of cube fragments. Her face is the painted stone mask (art/queen/face.webp). Motion is slow and anatomical: no size pulsing. ---------- */
function qwQueenKit(tier) { if (qwQueenKit.K && qwQueenKit.K.tier === tier) return qwQueenKit.K; const N = tier === 2 ? 256 : 512, n = opnNoise(7313), cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
  /* polished dark stone with hair-thin gold seams, like her painted face (no lava) */
  const K = { tier }; K.s = opnSurf(N, (u, v) => { const gr = n.fbm(u * 3, v * 3, 6, 4), fine = n.fbm(u * 14, v * 14, 3, 2), cr = Math.abs(n.fbm(u * 2.2 + 7, v * 2.2 + 1, 5, 3) - .5), seam = cr < .006 ? 1 : cr < .011 ? .35 : 0, g = 46 + gr * 40 + fine * 14;
    return [cl(g), cl(g * .99), cl(g * 1.03), .6 + gr * .25 + fine * .1 - seam * .25, cl(255 * seam), cl(190 * seam), cl(96 * seam)]; }, 2, 1); return qwQueenKit.K = K; }
/* ---------- v3 (owner: "proper anatomy of a proper endgame doomsday goddess; as she steps cubes come up as stairs as she walks down a spiral
   staircase; all the auras and elemental effects"). Sculpted fully in code (owner's choice): a skeleton of hips, three-part spine, neck, head,
   collarbones, arms (shoulder, elbow, wrist, three-jointed fingers) and legs (hip, knee, ankle) under an open robe; heroic proportions
   (about eight heads). Legs are placed by two-bone IK on the stair cubes; robe panels, hair and back blades follow through slowly.
   Auras: a gold rim on all her stone, light travelling up her seams (never swelling), a halo-mandala of turning squares, rising embers,
   lattice lightning from her hands, black-gold smoke from her hem. ---------- */
function qwRimMat(m, U) { m.onBeforeCompile = sh => { sh.uniforms.uT = U.uT; sh.uniforms.uRim = U.uRim; sh.uniforms.uBY = U.uBY;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vQY;").replace("#include <project_vertex>", "#include <project_vertex>\nvQY = (modelMatrix * vec4(transformed, 1.0)).y;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uT, uRim, uBY; varying float vQY;").replace("#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n totalEmissiveRadiance *= .55 + .45 * smoothstep(-.2, 1.0, sin((vQY - uBY) * .045 - uT * 1.1));\n totalEmissiveRadiance += vec3(1.0, .7, .3) * pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0) * uRim;"); };
  m.customProgramCacheKey = () => "qwrim"; return m; }
function qwGoddess(O, AB) { const K = qwQueenKit(O.tier), Q = new TH.Group(), P = {}, U = P.U = { uT: { value: 0 }, uRim: { value: .55 }, uBY: { value: 0 } };
  const stone = qwRimMat(new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffc060, emissiveIntensity: 1.3, metalness: .08, roughness: .42, color: 0xd2d4dc }), U);
  const armour = qwRimMat(new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffc060, emissiveIntensity: .95, metalness: .3, roughness: .34, color: 0x8a8e9c }), U);
  const gold = qwRimMat(new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissive: 0xa06a20, emissiveIntensity: .6, metalness: .55, roughness: .28, color: 0xe0b468 }), U);
  const M = (g, m, x, y, z) => { const o = new TH.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); return o; }, G = (x, y, z) => { const g = new TH.Group(); g.position.set(x || 0, y || 0, z || 0); return g; };
  const lathe = (pts, seg) => new TH.LatheGeometry(pts.map(p => new TH.Vector2(p[0], p[1])), seg), cyl = (a, b, h, s) => new TH.CylinderGeometry(a, b, h, s || 16);
  const plate = (pts, depth, m) => { const sh = new TH.Shape(); pts.forEach((p, i) => i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])); const g = new TH.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: .4, bevelSize: .35, bevelSegments: 2 }); g.translate(0, 0, -depth / 2); return new TH.Mesh(g, m); };
  /* hips and the open robe (panels behind and at the sides; the legs show at the front) */
  const hips = G(0, 60, 0); Q.add(hips); P.hips = hips; const pel = M(lathe([[0, -9], [8, -9], [11.5, -3], [10.5, 5], [8, 10], [0, 10]], 28), stone); pel.scale.z = .72; hips.add(pel);
  const belt = M(new TH.TorusGeometry(9.6, .9, 8, 40), gold, 0, 6, 0); belt.rotation.x = Math.PI / 2; belt.scale.y = .72; hips.add(belt);
  for (let i = 0; i < 5; i++) { const a = (i - 2) * .5, f = plate([[-3, 0], [3, 0], [2.6, -11], [0, -14], [-2.6, -11]], .8, i % 2 ? armour : gold); f.position.set(Math.sin(a) * 10.4, 4, Math.cos(a) * 7.4); f.rotation.set(-.3, a, 0); hips.add(f); }
  P.panels = []; for (let i = 0; i < 7; i++) { const a = Math.PI * (.62 + i * .127), root = G(Math.sin(a) * 10, 5, Math.cos(a) * 7.6); root.rotation.y = a; hips.add(root); const ch = []; let par = root;
    for (let j = 0; j < 4; j++) { const jn = G(0, j ? -15 : 0, 0); par.add(jn); jn.add(M(new TH.BoxGeometry(8.6 + j * 1.6, 15.4, .9), j === 3 ? armour : stone, 0, -7.5, .2)); ch.push(jn); par = jn; } P.panels.push(ch); }
  /* legs: thigh, knee, shin greave, ankle, pointed sabaton */
  P.legs = [-1, 1].map(sd => { const hj = G(sd * 6.8, -3, 0); hips.add(hj); hj.add(M(cyl(5.2, 4, 31), stone, 0, -15.5, 0)); const kn = G(0, -31, 0); hj.add(kn); kn.add(M(new TH.SphereGeometry(4.3, 16, 12), armour));
    kn.add(M(cyl(4.3, 3, 29), armour, 0, -14.5, 0)); const gr = M(new TH.TorusGeometry(3.1, .4, 6, 20), gold, 0, -26, 0); gr.rotation.x = Math.PI / 2; kn.add(gr); const an = G(0, -29, 0); kn.add(an);
    an.add(M(new TH.BoxGeometry(6, 4, 13), armour, 0, -2, 3.4)); const toe = M(new TH.ConeGeometry(2.8, 7, 4), gold, 0, -2.4, 12.4); toe.rotation.x = Math.PI / 2; an.add(toe); return { hj, kn, an, l1: 31, l2: 29 }; });
  /* spine and torso */
  const s1 = G(0, 10, 0); hips.add(s1); P.s1 = s1; const torso = M(lathe([[0, 0], [8, 0], [11.4, 8], [14, 16], [15.4, 22], [14.2, 27], [7, 31], [0, 32]], 28), stone); torso.scale.z = .62; s1.add(torso);
  const s2 = G(0, 12, 0); s1.add(s2); P.s2 = s2;
  const bp = plate([[-10, 14], [10, 14], [11.5, 6], [0, -8], [-11.5, 6]], 2, armour); bp.position.set(0, 0, 7.2); bp.rotation.x = -.08; s2.add(bp);
  const bp2 = plate([[-5, 12], [5, 12], [6, 6], [0, -2], [-6, 6]], 1.4, gold); bp2.position.set(0, 0, 9); bp2.rotation.x = -.08; s2.add(bp2);
  const gem = M(new TH.OctahedronGeometry(2, 0), gold, 0, 6, 10.5); gem.scale.set(.8, 1.5, .5); s2.add(gem);
  const gor = M(new TH.TorusGeometry(6.2, 1.5, 10, 28, Math.PI * 1.25), armour, 0, 18.5, 0); gor.rotation.set(Math.PI / 2, 0, -Math.PI * .125 - Math.PI / 2); s2.add(gor);
  /* back blades: six long blades fanned like wings */
  const wg = G(0, 14, -7); s2.add(wg); P.wings = []; for (let i = 0; i < 6; i++) { const sd = i < 3 ? -1 : 1, k = i % 3, w = G(sd * 3, 0, 0); wg.add(w); const b = M(new TH.ConeGeometry(1.8, 50 - k * 8, 4), k === 1 ? gold : armour, 0, (50 - k * 8) / 2, 0); b.scale.z = .3; w.add(b); w.userData = { sd, k }; P.wings.push(w); }
  /* arms */
  const arm = sd => { const sh = G(sd * 15.6, 16, 0); s2.add(sh); for (let i = 0; i < 3; i++) { const pl = M(new TH.SphereGeometry(6.4 - i * 1.1, 18, 10, 0, TAU, 0, Math.PI * .5), i === 1 ? gold : armour, sd * i * 1.4, 1 - i * 2.4, 0); pl.scale.set(1.15, .55, 1); pl.rotation.z = -sd * (.38 + i * .16); sh.add(pl); }
    sh.add(M(cyl(3.6, 3, 24), stone, 0, -12, 0)); const el = G(0, -24, 0); sh.add(el); el.add(M(new TH.SphereGeometry(3.3, 14, 10), armour)); el.add(M(cyl(3.3, 2.6, 21, 14), armour, 0, -10.5, 0));
    const rim = M(new TH.TorusGeometry(2.9, .4, 6, 20), gold, 0, -20.5, 0); rim.rotation.x = Math.PI / 2; el.add(rim); for (let i = 0; i < 3; i++) { const sp = M(new TH.ConeGeometry(.6, 6, 4), gold, sd * 2.9, -4 - i * 5.5, -1.4); sp.rotation.z = -sd * 1.25; el.add(sp); }
    const wr = G(0, -21, 0); el.add(wr); wr.add(M(new TH.BoxGeometry(5.4, 6, 2), armour, 0, -3.2, 0)); const fing = [];
    for (let f = 0; f < 4; f++) { const k1 = G(-2 + f * 1.33, -6.2, 0); wr.add(k1); k1.add(M(cyl(.56, .5, 3.2, 8), stone, 0, -1.6, 0)); const k2 = G(0, -3.2, 0); k1.add(k2); k2.add(M(cyl(.5, .44, 2.6, 8), stone, 0, -1.3, 0));
      const k3 = G(0, -2.6, 0); k2.add(k3); k3.add(M(new TH.ConeGeometry(.46, 4.6, 8), gold, 0, -2.3, 0)); fing.push([k1, k2, k3]); }
    const th = G(sd * -3, -2.2, .9); wr.add(th); th.add(M(new TH.ConeGeometry(.62, 5.4, 8), gold, 0, -2.7, 0)); th.rotation.z = sd * .9; const hand = G(0, -10, 0); wr.add(hand); return { sh, el, wr, fing, hand }; };
  P.R = arm(-1); P.L = arm(1);
  /* neck, head, the stone face, ponytail, crown, halo-mandala */
  const neck = G(0, 20, 0); s2.add(neck); P.neck = neck; neck.add(M(cyl(3.2, 3.8, 8), stone, 0, 3, 0));
  const head = G(0, 6.5, 0); head.scale.setScalar(.92); neck.add(head); P.head = head; const skull = M(new TH.SphereGeometry(8.2, 24, 18), stone, 0, 6, -1.2); skull.scale.set(.9, 1.12, .95); head.add(skull);
  /* carved stone hair swept back over the skull, gathered into the ponytail */
  for (let i = 0; i < 9; i++) { const a = (i - 4) * .3, hr = M(new TH.SphereGeometry(8.9 - Math.abs(i - 4) * .18, 20, 14, Math.PI * .5 + a * .2 - .5, 1, 0, Math.PI * .62), stone, 0, 6.6, -1.6); hr.scale.set(.95, 1.14, 1.02); hr.rotation.y = a; head.add(hr); }
  const fm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: null }, uA: { value: 1 }, uK: { value: 0 }, uT: { value: 0 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform float uA, uK, uT; varying vec2 vUv; void main(){ float j = uK * .004 * sin(floor(vUv.y * 40.0) * 7.0 + uT * 3.0); vec4 c = texture2D(map, vUv + vec2(j, 0.0)); vec3 col = c.rgb * 1.55;\n float l = dot(c.rgb, vec3(.3, .59, .11)), warm = smoothstep(.06, .22, c.r - c.b) * smoothstep(.22, .5, l);\n vec3 keep = vec3(l * .55, l * 1.0, l * 1.6) * 1.5 + vec3(.04, .1, .18) * warm; col = mix(col, mix(col * vec3(.82, .9, 1.04), keep, warm), uK);\n col *= 1.0 - uK * .06 * (.5 + .5 * sin(vUv.y * 300.0 + uT * 2.0)); gl_FragColor = vec4(col, c.a * uA); }" });
  new TH.TextureLoader().load("art/queen/face.webp", t => { fm.uniforms.map.value = t; }); head.add(M(new TH.CylinderGeometry(9.6, 9.6, 23, 32, 1, true, -.95, 1.9), fm, 0, 5.5, -1.6)); P.fm = fm;
  const tail = [], tg = G(0, 10, -7); head.add(tg); let par = tg; for (let i = 0; i < 8; i++) { const r0 = 2.8 - i * .28, j = G(0, i ? -5.2 : 0, i ? -.5 : 0); par.add(j); j.add(M(cyl(r0, r0 - .28, 5.6, 10), stone, 0, -2.8, -.6)); tail.push(j); par = j; } P.tail = tail; tg.rotation.x = .5;
  const crown = G(0, 16, -.5); head.add(crown); P.crown = crown; const band = M(new TH.TorusGeometry(8.6, .8, 8, 32), gold); band.rotation.x = Math.PI / 2; crown.add(band);
  for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU, h = i === 0 ? 22 : 8 + ((i * 7) % 5) * 2.6, sp = M(new TH.ConeGeometry(1.2, h, 4), i % 2 ? armour : gold); sp.position.set(Math.sin(a) * 8.6, h / 2, Math.cos(a) * 8.6); sp.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); crown.add(sp); }
  P.orb = []; for (let i = 0; i < 7; i++) { const c = M(new TH.BoxGeometry(3, 3, 3), i % 2 ? gold : armour); crown.add(c); P.orb.push(c); }
  P.eyes = [-1, 1].map(sd => { const e = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,200,90", 1), color: 0xffffff, transparent: true, opacity: .8, blending: AB, depthWrite: false })); e.scale.set(3.6, 2.6, 1); e.position.set(sd * 3.3, 7.6, 8.4); head.add(e); return e; });
  const halo = G(0, 10, -18); head.add(halo); P.halo = []; const hm = new TH.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: .6, blending: AB, depthWrite: false });
  [34, 25, 17].forEach((w, i) => { const f = new TH.Group(); [[0, w / 2], [0, -w / 2], [w / 2, 0], [-w / 2, 0]].forEach(([x, y]) => f.add(M(new TH.BoxGeometry(x ? .5 : w, x ? w : .5, .3), hm, x, y, 0))); f.rotation.z = i % 2 ? Math.PI / 4 : 0; halo.add(f); P.halo.push(f); });
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12, ray = M(new TH.BoxGeometry(.28, 10, .2), hm, Math.sin(a) * 33, Math.cos(a) * 33, -.5); ray.rotation.z = -a; halo.add(ray); }
  /* lattice rings and the storm of cube fragments */
  P.rings = [[96, .32, .2], [126, .26, -.32]].map(([r, tb, tilt], k) => { const g = G(0, 82, 0); Q.add(g); const ring = M(new TH.TorusGeometry(r, tb, 6, 128), gold); ring.rotation.x = Math.PI / 2; g.add(ring); g.rotation.z = tilt; return g; });
  const N = O.tier === 2 ? 90 : 170, im = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), armour, N), r = rnd(9191); P.frag = []; P.fim = im;
  for (let i = 0; i < N; i++) P.frag.push({ a: r() * TAU, rr: 60 + r() * 90, y: r() * 170, s: 1.2 + r() * 3.6, w: (.02 + r() * .05) * (r() < .5 ? -1 : 1), sp: r() * TAU });
  Q.add(im); P.m4 = new TH.Matrix4(); P.q4 = new TH.Quaternion(); P.e4 = new TH.Euler(); P.v4 = new TH.Vector3(); P.s4 = new TH.Vector3();
  /* embers rising off her (moved on the GPU) */
  const NE = O.tier === 2 ? 140 : 280, eg = new TH.BufferGeometry(), ea = new Float32Array(NE * 3), es = new Float32Array(NE * 3); for (let i = 0; i < NE; i++) { ea.set([0, 0, 0], i * 3); es.set([r() * TAU, 8 + r() * 60, r()], i * 3); }
  eg.setAttribute("position", new TH.BufferAttribute(ea, 3)); eg.setAttribute("seed", new TH.BufferAttribute(es, 3));
  const em = new TH.ShaderMaterial({ transparent: true, depthWrite: false, blending: AB, uniforms: { uT: U.uT, uA: { value: .9 } },
    vertexShader: "attribute vec3 seed; uniform float uT; varying float vF; void main(){ float h = mod(seed.z * 180.0 + uT * (4.0 + seed.z * 5.0), 180.0); vF = 1.0 - h / 180.0; float a = seed.x + uT * .05 + h * .01; vec3 p = vec3(cos(a) * seed.y, h - 10.0, sin(a) * seed.y * .7);\n vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = 220.0 / -mv.z; gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform float uA; varying float vF; void main(){ vec2 d = gl_PointCoord - .5; float k = smoothstep(.5, .0, length(d)); gl_FragColor = vec4(vec3(1.0, .72, .32) * k, k * uA * vF); }" });
  const emb = new TH.Points(eg, em); emb.frustumCulled = false; Q.add(emb); P.emb = em;
  /* lattice lightning from her hands to the rings */
  const bg = new TH.BufferGeometry(); bg.setAttribute("position", new TH.BufferAttribute(new Float32Array(2 * 14 * 6), 3)); P.bolt = new TH.LineSegments(bg, new TH.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: AB, depthWrite: false })); P.bolt.frustumCulled = false; Q.add(P.bolt);
  const back = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,186,90", 1), color: 0xffffff, transparent: true, opacity: .45, blending: AB, depthWrite: false })); back.scale.set(200, 260, 1); back.position.set(0, 90, -40); Q.add(back);
  Q.userData.P = P; return Q; }
/* two-bone leg IK in the hips' space: thigh forward, knee back, foot kept level */
function qwLegIK(L, t) { const d0 = [t[0] - L.hj.position.x, t[1] - L.hj.position.y, t[2] - L.hj.position.z], dy = d0[1], dz = d0[2], l1 = L.l1, l2 = L.l2;
  let d = Math.hypot(dy, dz); d = clamp(d, (l1 + l2) * .35, (l1 + l2) * .995); const a1 = Math.atan2(dz, -dy), al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), kb = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  L.hj.rotation.set(-(a1 + al), 0, 0); L.kn.rotation.set(kb, 0, 0); L.an.rotation.set(-(L.hj.rotation.x + kb), 0, 0); }
function qwGoddessPose(Q, sec, A) { const P = Q.userData.P, s = Math.sin, reach = A.reach || 0, spread = A.spread || 0, walk = A.walk || 0, st = A.storm || 0;
  P.U.uT.value = sec; P.U.uBY.value = Q.position.y;
  /* breathing and the walk's weight shift are rotations only (no size change) */
  P.hips.rotation.set(0, s(A.ph || 0) * .06 * walk, s(A.ph || 0) * .035 * walk + (1 - walk) * (.035 + s(sec * .3) * .012)); P.s1.rotation.set(.03 + s(sec * .55) * .01, -s(A.ph || 0) * .05 * walk, 0); P.s2.rotation.set(-.05 + s(sec * .55 + .4) * .012 - spread * .08, 0, 0);
  P.neck.rotation.x = .06 + (A.down || 0) * .2 + walk * .08; P.head.rotation.set(0, s(sec * .23) * .08 + (A.look || 0), s(sec * .17) * .02);
  if (!A.feet) P.legs.forEach((L, i) => { L.hj.rotation.set(-.1 + spread * .05 * (i ? 1 : -1), 0, (i ? -1 : 1) * (.04 + spread * .06)); L.kn.rotation.set(.18, 0, 0); L.an.rotation.set(-.08, 0, 0); });
  else A.feet.forEach((t, i) => qwLegIK(P.legs[i], t));
  /* arms: at rest beside her as she walks; right reaches for the camera; both spread in the roar */
  const sw = s(A.ph || 0) * .22 * walk; P.R.sh.rotation.set(-.15 + sw - 1.25 * reach - .25 * spread, 0, -.3 - .95 * spread - Math.sin(sec * .4) * .03); P.R.el.rotation.set(-.35 - .3 * (1 - reach), 0, 0); P.R.wr.rotation.set(-.2 + .5 * reach, 0, 0);
  P.L.sh.rotation.set(-.15 - sw - .25 * spread, 0, .3 + .95 * spread + Math.sin(sec * .4 + 1) * .03); P.L.el.rotation.set(-.4 + .2 * spread, 0, 0); P.L.wr.rotation.set(-.2, 0, .2);
  const curl = .35 + .25 * s(sec * .6) + (A.clench || 0) * .55; [P.R, P.L].forEach(H => H.fing.forEach(([a, b, c], i) => { a.rotation.x = curl * (.6 + i * .08); b.rotation.x = curl * .9; c.rotation.x = curl * .7; }));
  P.panels.forEach((ch, i) => ch.forEach((j, k) => { j.rotation.x = .1 + walk * .12 + s(sec * .7 - k * .8 + i) * (.025 + walk * .05) * (k + 1) * .5 + spread * .04 * k; }));
  P.tail.forEach((j, i) => { j.rotation.x = .14 + s(sec * .5 - i * .6) * .05; j.rotation.z = s(sec * .37 - i * .5) * .05 + s(A.ph || 0) * .03 * walk; });
  P.wings.forEach(w => { const u = w.userData; w.rotation.set(-.25 - u.k * .12, 0, -u.sd * (.35 + u.k * .3 + spread * .35 + s(sec * .3 + u.k) * .03)); });
  P.halo.forEach((f, i) => { f.rotation.z = (i % 2 ? Math.PI / 4 : 0) + sec * (i % 2 ? -.05 : .04) * (1 + st * .6); });
  P.crown.rotation.y = sec * .05; P.orb.forEach((c, i) => { const a = sec * (.25 + st * .2) + i * TAU / P.orb.length; c.position.set(Math.cos(a) * 17, 18 + s(sec * .4 + i) * 2.5, Math.sin(a) * 17); c.rotation.set(sec * .3 + i, sec * .2, 0); });
  P.rings[0].rotation.y = sec * .03; P.rings[1].rotation.y = -sec * .022;
  const sf = 1 + st * .8; P.frag.forEach((f, i) => { const a = f.a + sec * f.w * sf; P.v4.set(Math.cos(a) * f.rr, f.y + s(sec * .3 + f.sp) * 3, Math.sin(a) * f.rr); P.e4.set(sec * .2 + f.sp, sec * .15 + i, 0); P.q4.setFromEuler(P.e4); P.s4.set(f.s, f.s, f.s); P.m4.compose(P.v4, P.q4, P.s4); P.fim.setMatrixAt(i, P.m4); }); P.fim.instanceMatrix.needsUpdate = true;
  P.eyes.forEach(e => { e.material.opacity = .65 + .2 * s(sec * 1.3); });
  /* lightning: two jagged bolts from her hands to the inner ring, redrawn a few times a second */
  const bo = A.bolt || 0; P.bolt.material.opacity = bo * (.55 + .45 * s(sec * 9)); if (bo > .01 && (!P.boltT || sec - P.boltT > .18)) { P.boltT = sec; const pa = P.bolt.geometry.attributes.position, v = P.v4; let o = 0;
    [P.R, P.L].forEach((H, hi) => { H.hand.getWorldPosition(v); Q.worldToLocal(v); const a = [v.x, v.y, v.z], an = (hi ? .3 : Math.PI - .3) + s(sec + hi) * .4, b = [Math.cos(an) * 96, 82 + Math.sin(an * 2) * 6, Math.sin(an) * 96]; let p = a;
      for (let k = 1; k <= 14; k++) { const t = k / 14, q = [a[0] + (b[0] - a[0]) * t + (k < 14 ? (Math.random() - .5) * 10 : 0), a[1] + (b[1] - a[1]) * t + (k < 14 ? (Math.random() - .5) * 10 : 0), a[2] + (b[2] - a[2]) * t + (k < 14 ? (Math.random() - .5) * 10 : 0)]; pa.array.set([...p, ...q], o); o += 6; p = q; } }); pa.needsUpdate = true; } }
/* her footsteps and her roar, on the film's own sound (so they are in the film and its recordings) */
function qwStep(A, k) { try { if (!A || !A.c) return; const c = A.c, t = c.currentTime, out = A.fx || A.out || c.destination; const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(64, t); o.frequency.exponentialRampToValueAtTime(30, t + .7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55 * (k || 1), t + .02); g.gain.setTargetAtTime(0, t + .08, .22); o.connect(g); g.connect(out); o.start(t); o.stop(t + 1.4);
    const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * .6 | 0, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.5);
    const f = c.createBiquadFilter(), ng = c.createGain(); f.type = "lowpass"; f.frequency.value = 900; ng.gain.value = .22 * (k || 1); n.buffer = b; n.connect(f); f.connect(ng); ng.connect(out); n.start(t); } catch (e) {} }
function qwRoar(A) { try { if (!A || !A.c) { levRoar(); return; } const c = A.c, t = c.currentTime, out = A.fx || A.out || c.destination;
  /* the beast under it: the Leviathan's growl, lower and longer */
  for (const [f0, ty, a] of [[52, "sawtooth", .3], [78, "sawtooth", .18], [39, "square", .14]]) { const o = c.createOscillator(), fl = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain();
    o.type = ty; o.frequency.setValueAtTime(f0 * 1.35, t); o.frequency.exponentialRampToValueAtTime(f0, t + .6); o.frequency.exponentialRampToValueAtTime(f0 * .5, t + 4);
    lfo.frequency.value = 17 + f0 % 7; lg.gain.value = f0 * .1; lfo.connect(lg); lg.connect(o.frequency); fl.type = "lowpass"; fl.frequency.setValueAtTime(240, t); fl.frequency.linearRampToValueAtTime(1300, t + .5); fl.frequency.exponentialRampToValueAtTime(180, t + 4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * 1.6, t + .25); g.gain.setTargetAtTime(0, t + 2.6, .7); o.connect(fl); fl.connect(g); g.connect(out); o.start(t); lfo.start(t); o.stop(t + 5); lfo.stop(t + 5); }
  /* the goddess over it: a voice-like cry through two formants, falling */
  for (const [f0, a] of [[196, .16], [147, .12]]) { const o = c.createOscillator(), b1 = c.createBiquadFilter(), b2 = c.createBiquadFilter(), g = c.createGain(), vib = c.createOscillator(), vg = c.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(f0 * 1.5, t + .15); o.frequency.exponentialRampToValueAtTime(f0, t + 1.2); o.frequency.exponentialRampToValueAtTime(f0 * .7, t + 4); vib.frequency.value = 5.2; vg.gain.value = f0 * .015; vib.connect(vg); vg.connect(o.frequency);
    b1.type = "bandpass"; b1.frequency.value = 760; b1.Q.value = 6; b2.type = "bandpass"; b2.frequency.value = 1180; b2.Q.value = 7; g.gain.setValueAtTime(0, t + .15); g.gain.linearRampToValueAtTime(a, t + .6); g.gain.setTargetAtTime(0, t + 2.8, .6);
    o.connect(b1); o.connect(b2); b1.connect(g); b2.connect(g); g.connect(out); o.start(t + .15); vib.start(t + .15); o.stop(t + 5); vib.stop(t + 5); }
  chrFx(A, "rumble"); } catch (e) {} }
const QW_N = 12; /* the stair: twelve cubes spiralling down from the top of the opened Cube */
function qwStair(O, k) { const c = O.C, t = k / (QW_N - 1), th = O.th0 + t * Math.PI * 1.25, R = 24 + t * 130, y = c[1] + 62 - t * 170; return [c[0] + Math.cos(th) * R, y, c[2] + Math.sin(th) * R, th]; }
const QW_FILM = { n: "The Witness", col: "#e8b860", cls: "open", iso: 1, /* its own stage: nothing of the live map (Omens, events, fleets) shows */
  build(W, O) { const g = O.g = new TH.Group(), AB = TH.AdditiveBlending; W.scene.add(g); const add = o => { g.add(o); return o; };
    let c = [0, 0, 0]; try { const q = P3(NEXUS, now()); c = [q.x, q.y, q.z]; } catch (e) {} O.C = c;
    const dl = Math.hypot(c[0], c[2]), dir = dl > 20 ? [c[0] / dl, 0, c[2] / dl] : [.8, 0, .6]; O.dir = dir; O.side = [-dir[2], 0, dir[0]];
    O.HP = [c[0] + dir[0] * 90, c[1] + 2, c[2] + dir[2] * 90]; O.at = (f, s, u) => [O.HP[0] + dir[0] * f + O.side[0] * s, O.HP[1] + u, O.HP[2] + dir[2] * f + O.side[2] * s];
    O.atC = (f, s, u) => [c[0] + dir[0] * f + O.side[0] * s, c[1] + u, c[2] + dir[2] * f + O.side[2] * s]; O.th0 = Math.atan2(dir[2], dir[0]) - Math.PI * .9;
    add(new TH.AmbientLight(0x6a7090, .7)); add(new TH.HemisphereLight(0xffe2b8, 0x283048, .85)); const key = add(new TH.PointLight(0xffc880, 2.2, 1100, 1)); key.position.set(...O.atC(220, 90, 200)); const rim = add(new TH.PointLight(0x7fb8ff, 1, 900, 1.1)); rim.position.set(...O.atC(-160, -120, 140));
    /* the Cube, in her stone (green lattice light in the seams), opening like a lock */
    const K0 = qwQueenKit(O.tier), cm = qwRimMat(new TH.MeshStandardMaterial({ map: K0.s.map, normalMap: K0.s.nrm, emissiveMap: K0.s.emi, emissive: 0x6dffa8, emissiveIntensity: 1.5, metalness: .3, roughness: .32, color: 0x9aa2b8 }), { uT: { value: 0 }, uRim: { value: .3 }, uBY: { value: 0 } });
    const cg = O.cube = add(new TH.Group()), bg = new TH.BoxGeometry(21, 21, 21); cg.position.set(c[0], c[1], c[2]); O.blocks = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { if (!x && !y && !z) continue; const m = new TH.Mesh(bg, cm), h = [x * 22, y * 22, z * 22]; m.position.set(...h); cg.add(m); O.blocks.push({ m, h, d: [x, y, z], r: Math.sin(x * 3.1 + y * 5.7 + z * 2.3) }); }
    const core = O.core = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,196,100", 1), color: 0xffffff, transparent: true, opacity: 0, blending: AB, depthWrite: false })); core.scale.set(140, 140, 1); cg.add(core); O.coreL = add(new TH.PointLight(0xffc070, 0, 500, 1.2)); O.coreL.position.set(c[0], c[1] + 10, c[2]);
    /* the stair cubes: each rises into place under her next step, lights as she lands, and crumbles away behind her */
    const sg = new TH.BoxGeometry(30, 13, 30); O.steps = []; for (let k = 0; k < QW_N; k++) { const m = new TH.MeshStandardMaterial({ map: K0.s.map, normalMap: K0.s.nrm, emissiveMap: K0.s.emi, emissive: 0xffc060, emissiveIntensity: .5, metalness: .55, roughness: .34, color: 0x8c96b4, transparent: true, opacity: 0 });
      const p = qwStair(O, k), b = add(new TH.Mesh(sg, m)); b.position.set(p[0], p[1] - 6.5, p[2]); b.rotation.y = -p[3]; b.visible = false; O.steps.push({ b, p, m, r: Math.sin(k * 2.7) }); }
    /* the Advisor's hologram (her last moments as the Advisor) */
    const hm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, side: TH.DoubleSide, uniforms: { map: { value: null }, uA: { value: 0 }, uGold: { value: 0 }, uGrid: { value: 0 }, uT: { value: 0 }, uBack: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform sampler2D map; uniform float uA, uGold, uGrid, uT, uBack; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); vec3 col = c.rgb * vec3(.8, .96, 1.14) + vec3(.02, .05, .08);\n float face = smoothstep(.56, .78, vUv.y) * (1.0 - smoothstep(.9, .99, vUv.y)) * (1.0 - smoothstep(.16, .3, abs(vUv.x - .5)));\n col = mix(col, col * vec3(1.45, 1.06, .5) + vec3(.06, .03, 0.0) * face, uGold * (.35 + .65 * face));\n vec2 gq = abs(fract(vUv * vec2(12.0, 20.0)) - .5); float gl = smoothstep(.45, .5, max(gq.x, gq.y));\n col = mix(col, vec3(1.0, .76, .34) * (.25 + .75 * gl) + c.rgb * .2, uGrid * .85);\n float scan = mix(.86 + .14 * sin(vUv.y * 480.0 + uT * 1.4), 1.0, uGrid); col *= mix(1.0, .26, uBack);\n gl_FragColor = vec4(col * scan, c.a * uA * (1.0 - uGrid * .7 * (1.0 - gl))); }" });
    new TH.TextureLoader().load(advArt(), t => { hm.uniforms.map.value = t; O.holoAsp = t.image ? t.image.width / t.image.height : .27; });
    O.holo = add(new TH.Mesh(new TH.PlaneGeometry(1, 1), hm)); O.holoH = 30; O.holo.position.set(O.HP[0], O.HP[1] + 15, O.HP[2]);
    /* the goddess */
    const Q = O.Q = qwGoddess(O, AB); O.QS = 1.55; Q.scale.setScalar(O.QS); add(Q); try { W.renderer.compile(W.scene, W.camera); } catch (e) {} Q.visible = false; /* her materials are compiled while the film loads, so her rise does not hitch */
    /* black-gold smoke from her hem as she walks */
    O.smoke = []; for (let i = 0; i < 30; i++) { const sp = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("40,30,20", 1), color: 0x2a2018, transparent: true, opacity: 0, depthWrite: false })); sp.scale.set(40, 40, 1); add(sp); O.smoke.push({ sp, t: -1 }); } O.smI = 0;
    /* the lattice threads */
    const r = rnd(7707), N = 48, pos = new Float32Array(N * 6), col = new Float32Array(N * 6); O.thr = [];
    for (let i = 0; i < N; i++) { const a = r() * TAU, d = 240 + r() * 640, p = [c[0] + Math.cos(a) * d, c[1] + (r() - .5) * 80, c[2] + Math.sin(a) * d]; pos.set([c[0], c[1], c[2], p[0], p[1], p[2]], i * 6); O.thr.push({ t: r() }); }
    const lg = new TH.BufferGeometry(); lg.setAttribute("position", new TH.BufferAttribute(pos, 3)); lg.setAttribute("color", new TH.BufferAttribute(col, 3)); O.lcol = col; O.lg = lg;
    add(new TH.LineSegments(lg, new TH.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: AB, depthWrite: false })));
    const fd = document.createElement("div"); fd.id = "qwfade"; fd.style.cssText = "position:fixed;inset:0;background:#000;opacity:0;transition:opacity 2.6s ease;pointer-events:none;z-index:9"; document.body.appendChild(fd); O.fd = fd; },
  tidy(W, O) { try { O.fd.remove(); } catch (e) {} G.qwBoss = 0; try { bossTheme(); } catch (e) {} },
  tick(W, O, t) { const s = O.F.shots[O.sh]; if (!s) return; const id = s.id, u = O.u, sec = performance.now() / 1000, E = chrE, cl = clamp, hm = O.holo.material.uniforms, h = O.holoH, c = O.C, Q = O.Q, S = O.QS;
    const cp = O.camNow ? O.camNow.p : [W.camera.position.x, W.camera.position.y, W.camera.position.z]; O.holo.rotation.set(0, Math.atan2(cp[0] - O.HP[0], cp[2] - O.HP[2]), 0); O.holo.scale.set(h * (O.holoAsp || .27), h, 1); hm.uT.value = sec;
    hm.uA.value = { brief: cl(u * 3, 0, 1), turn: 1, crack: 1 - E(cl((u - .2) / .5, 0, 1)) }[id] || 0; hm.uBack.value = id === "brief" ? .8 : 0;
    hm.uGold.value = id === "turn" ? E(cl((u - .25) / .35, 0, 1)) : id === "crack" ? 1 : 0; hm.uGrid.value = id === "crack" ? E(cl(u / .4, 0, 1)) : 0;
    const open = id === "brief" || id === "turn" ? 0 : id === "crack" ? E(cl((u - .25) / .7, 0, 1)) : 1; O.cube.rotation.y = sec * .015;
    O.blocks.forEach(b => { const k = open, top = b.d[1] === 1; b.m.position.set(b.h[0] + b.d[0] * k * (top ? 58 : 44 + b.r * 8), b.h[1] + (top ? k * 104 : b.d[1] * k * 14), b.h[2] + b.d[2] * k * (top ? 58 : 44 + b.r * 8)); b.m.rotation.set(k * b.r * .35, k * b.r * .2, k * b.r * .3); });
    O.core.material.opacity = .15 + .7 * open; O.coreL.intensity = 3 * open;
    /* walking: w counts stair steps; the left foot takes even steps, the right odd */
    const walkU = id === "descent" ? cl((u - .04) / .9, 0, 1) : id === "break" || id === "roar" ? 1 : 0, w = walkU * (QW_N - 1), f = Math.min(QW_N - 2, Math.floor(w)), fr = w - f, sm = x => x * x * (3 - 2 * x);
    const SP = k => qwStair(O, clamp(k, 0, QW_N - 1)); let pos, yaw;
    if (id === "rise") { const p0 = SP(0), k = E(cl((u - .05) / .75, 0, 1)); pos = [p0[0], c[1] - 150 + (p0[1] + 150 - c[1]) * k, p0[2]]; yaw = Math.atan2(O.dir[0], O.dir[2]); }
    else if (walkU > 0) { const a = SP(f), b = SP(f + 1), e = sm(fr); pos = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(Math.PI * fr) * 1.5 * (walkU < 1 ? 1 : 0), a[2] + (b[2] - a[2]) * e]; const n = SP(Math.min(QW_N - 1, f + 2));
      yaw = walkU < 1 ? Math.atan2(n[0] - a[0], n[2] - a[2]) : Math.atan2(O.dir[0], O.dir[2]); if (walkU >= 1) { const z = SP(QW_N - 1); pos = [z[0], z[1], z[2]]; } }
    Q.visible = !!pos; if (pos) { Q.position.set(pos[0], pos[1] + 4 * S, pos[2]); O.qyaw = O.qyaw == null ? yaw : O.qyaw + Math.atan2(Math.sin(yaw - O.qyaw), Math.cos(yaw - O.qyaw)) * .04; Q.rotation.y = O.qyaw; }
    /* the stair cubes */
    O.steps.forEach((st, k) => { const show = id === "rise" ? (k === 0 ? E(cl(u / .3, 0, 1)) : 0) : walkU > 0 ? cl((w - k + 1.6) / 1.1, 0, 1) : 0, gone = walkU > 0 && walkU < 1 ? cl((w - k - 2.4) / 1.4, 0, 1) : 0;
      st.b.visible = show > 0 && gone < 1; if (!st.b.visible) return; const e = E(show); st.b.position.set(st.p[0], st.p[1] - 6.5 - (1 - e) * 70 - gone * gone * 90, st.p[2]); st.b.rotation.set(gone * st.r * .5, -st.p[3] + (1 - e) * st.r, gone * st.r * .4);
      st.m.opacity = Math.min(1, e * 1.2) * (1 - gone); const land = walkU > 0 ? Math.max(0, 1 - Math.abs(w - k) * 1.6) : k === 0 ? 1 : 0; st.m.emissiveIntensity = .5 + 2.2 * land;
      if (walkU > 0 && walkU < 1 && !st.stepped && w >= k - .05 && k > 0) { st.stepped = 1; qwStep(O.au, .9); } });
    /* her feet on the stairs (IK), in her hips' space */
    let feet = null; if (walkU > 0 && walkU < 1 && Q.visible) { Q.updateMatrixWorld(true); const P = Q.userData.P; feet = [0, 1].map(q => { let tp; const onS = k => { const p = SP(k); return [p[0], p[1] + 4 * S, p[2]]; };
        if (f % 2 === q) tp = onS(f); else { const a = onS(Math.max(0, f - 1)), b = onS(f + 1), e = sm(fr); tp = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + Math.sin(Math.PI * fr) * 14, a[2] + (b[2] - a[2]) * e]; }
        const hl = P.hips.worldToLocal(new TH.Vector3(tp[0], tp[1], tp[2])); return [P.legs[q].hj.position.x, hl.y, hl.z]; }); }
    if (Q.visible) qwGoddessPose(Q, sec, { walk: walkU > 0 && walkU < 1 ? 1 : 0, ph: w * Math.PI, feet, reach: id === "rise" ? .8 * E(cl((u - .5) / .4, 0, 1)) : id === "break" ? .15 : 0, spread: id === "roar" ? E(cl(u / .5, 0, 1)) : 0,
      storm: id === "roar" ? 1 : id === "descent" ? .6 : .3, down: id === "break" ? .45 : id === "descent" ? .35 : 0, clench: id === "roar" ? E(cl((u - .6) / .3, 0, 1)) : 0, bolt: id === "roar" ? E(cl((u - .3) / .3, 0, 1)) : id === "descent" ? .35 : 0 });
    if (Q.visible) { const P = Q.userData.P, ab = id === "break" ? E(cl((u - .1) / .12, 0, 1)) * (1 - E(cl((u - .78) / .14, 0, 1))) : 0; P.fm.uniforms.uK.value = ab; P.fm.uniforms.uT.value = sec; P.U.uRim.value = .55 + (id === "roar" ? .4 : 0) - ab * .3;
      P.eyes.forEach(e => e.material.color.setRGB(1 - .6 * ab, 1 - .05 * ab, 1 + .9 * ab)); }
    /* smoke from her hem while she walks */
    if (walkU > 0 && walkU < 1 && Q.visible && (!O.smT || sec - O.smT > .22)) { O.smT = sec; const z = O.smoke[O.smI++ % O.smoke.length]; z.t = sec; z.p = [Q.position.x + (Math.random() - .5) * 30, Q.position.y + 10 + Math.random() * 20, Q.position.z + (Math.random() - .5) * 30]; }
    O.smoke.forEach(z => { if (z.t < 0) return; const a = sec - z.t; if (a > 5) { z.t = -1; z.sp.material.opacity = 0; return; } z.sp.position.set(z.p[0], z.p[1] + a * 6, z.p[2]); z.sp.material.opacity = .5 * Math.sin(Math.PI * a / 5); z.sp.material.rotation = a * .1; });
    const lit = { brief: .12, turn: .3, crack: .55, rise: .7, descent: .45, break: .35, roar: .8 }[id], C = O.lcol, bl = id === "roar" ? 1.4 : 1;
    O.thr.forEach((x, i) => { const on = x.t < lit ? 1 : .1, wv = Math.min(1.4, (.55 + .45 * Math.sin(sec * .6 + i)) * on * bl); C.set([1 * wv, .72 * wv, .3 * wv, .5 * wv, .35 * wv, .12 * wv], i * 6); }); O.lg.attributes.color.needsUpdate = true;
    if (id === "roar" && u > .84 && !O.faded) { O.faded = 1; O.fd.style.opacity = "1"; } },
  shots: [
    { id: "brief", min: 12000, enter: (O) => { O.au && O.au.padOn(.3); }, lines: [QW_L.brief], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.at(170, 20, 16), O.at(96, 12, 20), k), l: opnLerp([O.C[0], O.C[1], O.C[2]], O.at(-40, 0, 16), k), fov: 44 }; } },
    { id: "turn", min: 11000, bl: .25, lines: [QW_L.q1], cam: (u, e, O) => { const a = 2.05 * chrE(Math.min(1, u * 1.5)), r = 50; return { p: O.at(Math.cos(a) * r, Math.sin(a) * r, 22), l: O.at(0, 0, 21), fov: 38 }; } },
    { id: "crack", min: 11000, bl: .3, enter: (O) => { try { chrFx(O.au, "rumble"); } catch (e) {} }, lines: [QW_L.q2], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.atC(170, 70, 40), O.atC(230, 90, 30), k), l: opnLerp(O.at(0, 0, 18), [O.C[0], O.C[1] + 10, O.C[2]], k), fov: 46 }; } },
    { id: "rise", min: 13000, bl: .3, enter: (O) => { G.qwBoss = 1; try { bossTheme(); } catch (e) {} try { chrFx(O.au, "rumble"); } catch (e) {} setTimeout(() => { if (G.chr === O) chrTitle("The Ten Seals · Chapter 5", "The Cube Queen", "The Betrayal of the Advisor"); }, 8500); },
      cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.atC(210, 40, 10), O.atC(300, 70, 30), k), l: opnLerp([O.C[0], O.C[1] + 40, O.C[2]], [O.C[0], O.C[1] + 150, O.C[2]], k), fov: 52 }; } },
    { id: "descent", min: 22000, bl: .3, cam: (u, e, O) => { const Q = O.Q, k = chrE(u), y = O.qyaw || 0, a = y + .55 - k * .25, d = 330 - k * 40, q = Q.position;
        return { p: [q.x + Math.sin(a) * d, q.y + 120 - k * 30, q.z + Math.cos(a) * d], l: [q.x, q.y + 110, q.z], fov: 50 }; } },
    { id: "break", min: 10000, bl: .3, lines: [QW_L.k1], cam: (u, e, O) => { const P = O.Q.userData.P, v = new TH.Vector3(); P.head.getWorldPosition(v); const y = O.Q.rotation.y, f = [Math.sin(y), Math.cos(y)], d = 100 - u * 14;
        return { p: [v.x + f[0] * d, v.y + 14, v.z + f[1] * d], l: [v.x, v.y + 10, v.z], fov: 30 }; } },
    { id: "roar", min: 13000, bl: .3, lines: [QW_L.q3], enter: (O) => { setTimeout(() => { if (G.chr === O) { qwRoar(O.au); chrTitle("Battle for the Cube", "Face the Cube Queen", "Rally your alliance"); } }, 7600); },
      cam: (u, e, O) => { const Q = O.Q, y = Q.rotation.y, f = [Math.sin(y), Math.cos(y)], k = chrE(u), d = 260 + k * 110; return { p: [Q.position.x + f[0] * d, Q.position.y + 70 - k * 30, Q.position.z + f[1] * d], l: [Q.position.x, Q.position.y + 120 - k * 20, Q.position.z], fov: 48 }; } }
  ] };
setTimeout(() => { try { const bw = bossWant; bossWant = function () { return G.qwBoss ? true : bw.apply(this, arguments); }; } catch (e) {} }, 0);
function qwPlay(done) { return chrPlay(QW_FILM, { done }); }
