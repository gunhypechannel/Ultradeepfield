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
function qwQueenKit(tier) { if (qwQueenKit.K && qwQueenKit.K.tier === tier) return qwQueenKit.K; const N = tier === 2 ? 128 : 256, n = opnNoise(7313), cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
  const K = { tier }; K.s = opnSurf(N, (u, v) => { const gr = n.fbm(u * 2, v * 2, 6, 4), cr = Math.abs(n.fbm(u * 3 + 7, v * 3 + 1, 5, 3) - .5), seam = cr < .012 ? 1 : cr < .022 ? .45 : 0, g = 30 + gr * 42;
    return [cl(g), cl(g * .98), cl(g * 1.04), .55 + gr * .35 - seam * .35, cl(255 * seam), cl(178 * seam), cl(70 * seam)]; }, 3, 1); return qwQueenKit.K = K; }
function qwQueen(O, AB) { const K = qwQueenKit(O.tier), Q = new TH.Group(), P = {};
  const stone = new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffb848, emissiveIntensity: 1.6, metalness: .3, roughness: .42, color: 0x9a9eae });
  const armour = new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffbf5a, emissiveIntensity: 1.3, metalness: .75, roughness: .3, color: 0x5a5e6c });
  const gold = new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffb040, emissiveIntensity: 1.4, metalness: .95, roughness: .22, color: 0xb08a48 });
  const M = (g, m, x, y, z) => { const o = new TH.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); return o; }, G = (x, y, z) => { const g = new TH.Group(); g.position.set(x || 0, y || 0, z || 0); return g; };
  const lathe = (pts, seg) => new TH.LatheGeometry(pts.map(p => new TH.Vector2(p[0], p[1])), seg);
  /* robe and body: faceted like cut stone */
  const robe = M(lathe([[0, -70], [34, -70], [28, -30], [20, 0], [12, 20]], 8), stone); robe.scale.z = .72; Q.add(robe);
  const body = G(0, 20, 0); Q.add(body); P.body = body;
  const torso = M(lathe([[0, 0], [10, 0], [14, 14], [17, 28], [19, 38], [8, 46], [0, 47]], 6), armour); torso.scale.z = .66; body.add(torso);
  const gem = M(new TH.OctahedronGeometry(3.4, 0), gold, 0, 30, 11); gem.scale.set(.8, 1.4, .5); body.add(gem);
  for (let i = 0; i < 4; i++) { const st = M(new TH.BoxGeometry(22 - i * 3, 1.1, 1.2), gold, 0, 10 + i * 6, 9.6 - i * .4); body.add(st); }
  /* shoulders: three blades a side, gold edged */
  [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) { const b = M(new TH.ConeGeometry(3.4 - i * .6, 26 - i * 5, 4), i === 0 ? armour : gold); b.position.set(sd * (17 + i * 3), 44 + i * 3, -2 - i * 2); b.rotation.z = -sd * (.55 + i * .28); b.rotation.x = -.2; body.add(b); } });
  /* arms: shoulder, elbow, wrist joints; four clawed fingers of two segments each */
  const arm = sd => { const sh = G(sd * 19, 40, 0); body.add(sh); const up = M(new TH.CylinderGeometry(4.4, 3.6, 26, 6), armour, 0, -13, 0); sh.add(up);
    const pad = M(new TH.DodecahedronGeometry(6.4, 0), armour, 0, -1, 0); pad.scale.set(1.15, .8, 1); sh.add(pad);
    const el = G(0, -26, 0); sh.add(el); const fo = M(new TH.CylinderGeometry(3.6, 3, 24, 6), stone, 0, -12, 0); el.add(fo);
    for (let i = 0; i < 3; i++) { const sp = M(new TH.ConeGeometry(1, 7, 4), gold, sd * 3.2, -6 - i * 6, -1.5); sp.rotation.z = -sd * 1.2; el.add(sp); }
    const wr = G(0, -24, 0); el.add(wr); const palm = M(new TH.BoxGeometry(7, 7.5, 2.6), armour, 0, -4, 0); wr.add(palm); const fing = [];
    for (let f = 0; f < 4; f++) { const k1 = G(-2.6 + f * 1.75, -7.5, 0); wr.add(k1); const s1 = M(new TH.CylinderGeometry(.75, .6, 5, 5), stone, 0, -2.5, 0); k1.add(s1);
      const k2 = G(0, -5, 0); k1.add(k2); const cl = M(new TH.ConeGeometry(.62, 6.5, 5), gold, 0, -3.2, 0); k2.add(cl); fing.push([k1, k2]); }
    const th = G(sd * -3.8, -3, 1); wr.add(th); const tc = M(new TH.ConeGeometry(.8, 6, 5), gold, 0, -3, 0); th.add(tc); th.rotation.z = sd * .9;
    return { sh, el, wr, fing }; };
  P.R = arm(-1); P.L = arm(1);
  /* head: stone skull, the painted face as her mask, a ponytail of stone segments, a crown of spikes and orbiting cubes */
  const neck = G(0, 47, 0); body.add(neck); P.neck = neck; neck.add(M(new TH.CylinderGeometry(4.2, 5, 9, 8), stone, 0, 3, 0));
  const head = G(0, 8, 0); head.scale.setScalar(1.45); neck.add(head); P.head = head;
  const skull = M(new TH.SphereGeometry(8.2, 14, 12), stone, 0, 6, -1.2); skull.scale.set(.9, 1.12, .95); head.add(skull);
  const fm = new TH.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xffffff, opacity: 1 }); fm.color.setRGB(1.7, 1.6, 1.5); new TH.TextureLoader().load("art/queen/face.webp", t => { fm.map = t; fm.needsUpdate = true; });
  const face = M(new TH.CylinderGeometry(9.6, 9.6, 23, 24, 1, true, -.95, 1.9), fm, 0, 5.5, -1.6); head.add(face); P.face = face; P.fm = fm;
  const tail = [], tg = G(0, 10, -7); head.add(tg); let par = tg;
  for (let i = 0; i < 6; i++) { const s = M(new TH.BoxGeometry(5.2 - i * .6, 6, 3.4 - i * .3), stone, 0, -3, -1); const j = G(0, i ? -5.6 : 0, i ? -.6 : 0); par.add(j); j.add(s); tail.push(j); par = j; } P.tail = tail; tg.rotation.x = .5;
  const crown = G(0, 16, -.5); head.add(crown); P.crown = crown; const band = M(new TH.TorusGeometry(8.6, .9, 6, 18), gold); band.rotation.x = Math.PI / 2; crown.add(band);
  for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU, h = i === 0 ? 22 : 8 + ((i * 7) % 5) * 2.6, sp = M(new TH.ConeGeometry(1.3, h, 4), i % 2 ? armour : gold); sp.position.set(Math.sin(a) * 8.6, h / 2, Math.cos(a) * 8.6); sp.rotation.set(Math.cos(a) * .25, 0, -Math.sin(a) * .25); crown.add(sp); }
  P.orb = []; for (let i = 0; i < 7; i++) { const c = M(new TH.BoxGeometry(3, 3, 3), i % 2 ? gold : armour); crown.add(c); P.orb.push(c); }
  /* gold eyes: a soft light over the painted eyes */
  P.eyes = [-1, 1].map(sd => { const e = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,200,90", 1), color: 0xffffff, transparent: true, opacity: .8, blending: AB, depthWrite: false })); e.scale.set(4.2, 3, 1); e.position.set(sd * 3.3, 7.6, 8.4); head.add(e); return e; });
  /* the lattice rings and their square glyphs */
  P.rings = [[78, .35, .2], [104, .28, -.32]].map(([r, tb, tilt], k) => { const g = G(0, 40, 0); Q.add(g); const ring = M(new TH.TorusGeometry(r, tb, 6, 96), gold); ring.rotation.x = Math.PI / 2; g.add(ring);
    for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + k, fr = new TH.Group(); [[0, 3.2], [0, -3.2], [3.2, 0], [-3.2, 0]].forEach(([x, z]) => { const b = M(new TH.BoxGeometry(x ? .7 : 7, .7, z ? .7 : 7), gold, x, 0, z); fr.add(b); }); fr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); fr.rotation.set(Math.PI / 4, a, 0); g.add(fr); }
    g.rotation.z = tilt; return g; });
  /* the storm of cube fragments */
  const N = O.tier === 2 ? 90 : 170, im = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), armour, N), r = rnd(9191); P.frag = []; P.fim = im;
  for (let i = 0; i < N; i++) P.frag.push({ a: r() * TAU, rr: 52 + r() * 80, y: -40 + r() * 150, s: 1.2 + r() * 3.6, w: (.02 + r() * .05) * (r() < .5 ? -1 : 1), sp: r() * TAU });
  Q.add(im); P.m4 = new TH.Matrix4(); P.q4 = new TH.Quaternion(); P.e4 = new TH.Euler(); P.v4 = new TH.Vector3(); P.s4 = new TH.Vector3();
  const back = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,186,90", 1), color: 0xffffff, transparent: true, opacity: .55, blending: AB, depthWrite: false })); back.scale.set(190, 230, 1); back.position.set(0, 30, -40); Q.add(back); P.back = back;
  Q.userData.P = P; return Q; }
function qwQueenPose(Q, sec, A) { const P = Q.userData.P, s = Math.sin, E = chrE, reach = A.reach || 0, spread = A.spread || 0;
  /* breathing as a slow rise and fall of the chest (rotation only), the head turning a little, the ponytail swaying */
  P.body.rotation.x = -.04 + s(sec * .55) * .012; P.neck.rotation.x = .05 + (A.down || 0) * .18; P.head.rotation.y = s(sec * .23) * .09 + (A.look || 0); P.head.rotation.z = s(sec * .17) * .025;
  P.tail.forEach((j, i) => { j.rotation.x = .16 + s(sec * .5 - i * .6) * .05; j.rotation.z = s(sec * .37 - i * .5) * .05; });
  /* her right arm reaches for the camera, her left opens to the side; both spread wide in the roar */
  P.R.sh.rotation.set(-.6 - 1.0 * reach - .2 * spread, 0, -.35 - .9 * spread); P.R.el.rotation.set(-.5 * (1 - reach) - .25, 0, 0); P.R.wr.rotation.set(-.3 + .5 * reach, 0, 0);
  P.L.sh.rotation.set(-.2 - .1 * spread, 0, .75 + .6 * spread); P.L.el.rotation.set(-.6 + .3 * spread, 0, 0); P.L.wr.rotation.set(-.2, 0, .3);
  const curl = .35 + .25 * s(sec * .6) + (A.clench || 0) * .5; [P.R, P.L].forEach(H => H.fing.forEach(([k1, k2], i) => { k1.rotation.x = curl * (.7 + i * .08); k2.rotation.x = curl * 1.1; }));
  P.crown.rotation.y = sec * .05; P.orb.forEach((c, i) => { const a = sec * (.25 + (A.storm || 0) * .2) + i * TAU / P.orb.length; c.position.set(Math.cos(a) * 17, 18 + s(sec * .4 + i) * 2.5, Math.sin(a) * 17); c.rotation.set(sec * .3 + i, sec * .2, 0); });
  P.rings[0].rotation.y = sec * .03; P.rings[1].rotation.y = -sec * .022;
  const st = 1 + (A.storm || 0) * .8; P.frag.forEach((f, i) => { const a = f.a + sec * f.w * st; P.v4.set(Math.cos(a) * f.rr, f.y + s(sec * .3 + f.sp) * 3, Math.sin(a) * f.rr); P.e4.set(sec * .2 + f.sp, sec * .15 + i, 0); P.q4.setFromEuler(P.e4); P.s4.set(f.s, f.s, f.s); P.m4.compose(P.v4, P.q4, P.s4); P.fim.setMatrixAt(i, P.m4); }); P.fim.instanceMatrix.needsUpdate = true;
  P.eyes.forEach(e => { e.material.opacity = .65 + .2 * s(sec * 1.3); }); }
const QW_FILM = { n: "The Witness", col: "#e8b860", cls: "open", iso: 1, /* its own stage: nothing of the live map (Omens, events, fleets) shows */
  build(W, O) { const g = O.g = new TH.Group(), AB = TH.AdditiveBlending; W.scene.add(g); const add = o => { g.add(o); return o; };
    let c = [0, 0, 0]; try { const q = P3(NEXUS, now()); c = [q.x, q.y, q.z]; } catch (e) {} O.C = c;
    const dl = Math.hypot(c[0], c[2]), dir = dl > 20 ? [c[0] / dl, 0, c[2] / dl] : [.8, 0, .6]; O.dir = dir; O.side = [-dir[2], 0, dir[0]];
    O.HP = [c[0] + dir[0] * 90, c[1] + 2, c[2] + dir[2] * 90]; O.at = (f, s, u) => [O.HP[0] + dir[0] * f + O.side[0] * s, O.HP[1] + u, O.HP[2] + dir[2] * f + O.side[2] * s];
    O.atC = (f, s, u) => [c[0] + dir[0] * f + O.side[0] * s, c[1] + u, c[2] + dir[2] * f + O.side[2] * s];
    add(new TH.AmbientLight(0x6a7090, .55)); const key = add(new TH.PointLight(0xffc880, 1.4, 600, 1.2)); key.position.set(...O.atC(160, 60, 120)); const rim = add(new TH.PointLight(0x7fb8ff, 1, 600, 1.2)); rim.position.set(...O.atC(-120, -90, 80));
    /* the Cube: 26 blocks of Cube stone with green lattice light; in the crack it opens like a lock, blocks sliding out and the top lifting away */
    const K0 = qwStoneKit(O.tier), cm = new TH.MeshStandardMaterial({ map: K0.s.map, normalMap: K0.s.nrm, emissiveMap: K0.s.emi, emissive: 0x6dffa8, emissiveIntensity: .8, metalness: .6, roughness: .38, color: 0x8c96b4 });
    const cg = O.cube = add(new TH.Group()), bg = new TH.BoxGeometry(21, 21, 21); cg.position.set(c[0], c[1], c[2]); O.blocks = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { if (!x && !y && !z) continue; const m = new TH.Mesh(bg, cm), h = [x * 22, y * 22, z * 22]; m.position.set(...h); cg.add(m); O.blocks.push({ m, h, d: [x, y, z], r: Math.sin(x * 3.1 + y * 5.7 + z * 2.3) }); }
    const core = O.core = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,196,100", 1), color: 0xffffff, transparent: true, opacity: 0, blending: AB, depthWrite: false })); core.scale.set(120, 120, 1); cg.add(core); O.coreL = add(new TH.PointLight(0xffc070, 0, 400, 1.3)); O.coreL.position.set(c[0], c[1] + 10, c[2]);
    /* the Advisor's hologram (her last moments as the Advisor) */
    const hm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, side: TH.DoubleSide, uniforms: { map: { value: null }, uA: { value: 0 }, uGold: { value: 0 }, uGrid: { value: 0 }, uT: { value: 0 }, uBack: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform sampler2D map; uniform float uA, uGold, uGrid, uT, uBack; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); vec3 col = c.rgb * vec3(.8, .96, 1.14) + vec3(.02, .05, .08);\n float face = smoothstep(.56, .78, vUv.y) * (1.0 - smoothstep(.9, .99, vUv.y)) * (1.0 - smoothstep(.16, .3, abs(vUv.x - .5)));\n col = mix(col, col * vec3(1.45, 1.06, .5) + vec3(.06, .03, 0.0) * face, uGold * (.35 + .65 * face));\n vec2 gq = abs(fract(vUv * vec2(12.0, 20.0)) - .5); float gl = smoothstep(.45, .5, max(gq.x, gq.y));\n col = mix(col, vec3(1.0, .76, .34) * (.25 + .75 * gl) + c.rgb * .2, uGrid * .85);\n float scan = mix(.86 + .14 * sin(vUv.y * 480.0 + uT * 1.4), 1.0, uGrid); col *= mix(1.0, .26, uBack);\n gl_FragColor = vec4(col * scan, c.a * uA * (1.0 - uGrid * .7 * (1.0 - gl))); }" });
    new TH.TextureLoader().load(advArt(), t => { hm.uniforms.map.value = t; O.holoAsp = t.image ? t.image.width / t.image.height : .27; });
    O.holo = add(new TH.Mesh(new TH.PlaneGeometry(1, 1), hm)); O.holoH = 30; O.holo.position.set(O.HP[0], O.HP[1] + 15, O.HP[2]);
    /* the Queen, rising out of the Cube; facing the side we watch from */
    const Q = O.Q = qwQueen(O, AB); Q.position.set(c[0], c[1] - 150, c[2]); Q.rotation.y = Math.atan2(dir[0], dir[2]); Q.scale.setScalar(1.25); Q.visible = false; add(Q);
    O.qface = O.qfaceAdv = null; /* the Advisor's face over hers in the breakthrough */
    const am = new TH.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, color: 0xffffff }); new TH.TextureLoader().load(advArt(), t => { t.repeat.set(.5, .17); t.offset.set(.42, .78); am.map = t; am.needsUpdate = true; });
    const af = O.advFace = new TH.Mesh(new TH.CylinderGeometry(9.7, 9.7, 23, 24, 1, true, -.95, 1.9), am); af.position.set(0, 5.5, -1.5); Q.userData.P.head.add(af);
    /* the lattice: threads from the Cube out across the galaxy */
    const r = rnd(7707), N = 48, pos = new Float32Array(N * 6), col = new Float32Array(N * 6); O.thr = [];
    for (let i = 0; i < N; i++) { const a = r() * TAU, d = 220 + r() * 620, p = [c[0] + Math.cos(a) * d, c[1] + (r() - .5) * 60, c[2] + Math.sin(a) * d]; pos.set([c[0], c[1], c[2], p[0], p[1], p[2]], i * 6); O.thr.push({ t: r() }); }
    const lg = new TH.BufferGeometry(); lg.setAttribute("position", new TH.BufferAttribute(pos, 3)); lg.setAttribute("color", new TH.BufferAttribute(col, 3)); O.lcol = col; O.lg = lg;
    add(new TH.LineSegments(lg, new TH.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: AB, depthWrite: false })));
    const fd = document.createElement("div"); fd.id = "qwfade"; fd.style.cssText = "position:fixed;inset:0;background:#000;opacity:0;transition:opacity 2.6s ease;pointer-events:none;z-index:9"; document.body.appendChild(fd); O.fd = fd; },
  tidy(W, O) { try { O.fd.remove(); } catch (e) {} G.qwBoss = 0; try { bossTheme(); } catch (e) {} },
  tick(W, O, t) { const s = O.F.shots[O.sh]; if (!s) return; const id = s.id, u = O.u, sec = performance.now() / 1000, E = chrE, cl = clamp, hm = O.holo.material.uniforms, h = O.holoH, c = O.C;
    /* the hologram, upright and turned to the film's own camera */
    const cp = O.camNow ? O.camNow.p : [W.camera.position.x, W.camera.position.y, W.camera.position.z]; O.holo.rotation.set(0, Math.atan2(cp[0] - O.HP[0], cp[2] - O.HP[2]), 0); O.holo.scale.set(h * (O.holoAsp || .27), h, 1); hm.uT.value = sec;
    hm.uA.value = { brief: cl(u * 3, 0, 1), turn: 1, crack: 1 - E(cl((u - .2) / .5, 0, 1)) }[id] || 0; hm.uBack.value = id === "brief" ? .8 : 0;
    hm.uGold.value = id === "turn" ? E(cl((u - .25) / .35, 0, 1)) : id === "crack" ? 1 : 0; hm.uGrid.value = id === "crack" ? E(cl(u / .4, 0, 1)) : 0;
    /* the Cube opens */
    const open = id === "brief" || id === "turn" ? 0 : id === "crack" ? E(cl((u - .25) / .7, 0, 1)) : 1; O.cube.rotation.y = sec * .015;
    O.blocks.forEach(b => { const k = open, top = b.d[1] === 1; b.m.position.set(b.h[0] + b.d[0] * k * (top ? 58 : 40 + b.r * 8), b.h[1] + (top ? k * 104 : b.d[1] * k * 12), b.h[2] + b.d[2] * k * (top ? 58 : 40 + b.r * 8)); b.m.rotation.set(k * b.r * .35, k * b.r * .2, k * b.r * .3); });
    O.core.material.opacity = .15 + .75 * open; O.coreL.intensity = 3.2 * open;
    /* the Queen rises */
    const Q = O.Q, rise = id === "rise" ? E(cl((u - .05) / .75, 0, 1)) : id === "break" || id === "roar" ? 1 : 0; Q.visible = rise > 0; Q.position.y = c[1] - 150 + 150 * rise - 30;
    if (Q.visible) qwQueenPose(Q, sec, { reach: id === "break" ? .2 : id === "roar" ? 0 : .8 * E(cl((u - .45) / .4, 0, 1)), spread: id === "roar" ? E(cl(u / .5, 0, 1)) : 0, storm: id === "roar" ? 1 : rise * .4, down: id === "break" ? .5 : 0, clench: id === "roar" ? E(cl((u - .6) / .3, 0, 1)) : 0 });
    const ab = id === "break" ? E(cl((u - .1) / .12, 0, 1)) * (1 - E(cl((u - .78) / .14, 0, 1))) : 0; O.advFace.material.opacity = ab * .92; Q.userData.P.fm.opacity = 1 - ab * .85; Q.userData.P.eyes.forEach(e => { e.material.opacity *= 1 - ab; });
    /* the lattice */
    const lit = { brief: .12, turn: .3, crack: .55, rise: 1, break: .5, roar: 1 }[id], C = O.lcol, bl = id === "roar" ? 1.4 : 1;
    O.thr.forEach((x, i) => { const on = x.t < lit ? 1 : .1, w = Math.min(1.4, (.55 + .45 * Math.sin(sec * .6 + i)) * on * bl); C.set([1 * w, .72 * w, .3 * w, .5 * w, .35 * w, .12 * w], i * 6); }); O.lg.attributes.color.needsUpdate = true;
    if (id === "roar" && u > .82 && !O.faded) { O.faded = 1; O.fd.style.opacity = "1"; } },
  shots: [
    { id: "brief", min: 13000, enter: (O) => { O.au && O.au.padOn(.3); }, lines: [QW_L.brief], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.at(170, 20, 16), O.at(96, 12, 20), k), l: opnLerp([O.C[0], O.C[1], O.C[2]], O.at(-40, 0, 16), k), fov: 44 }; } },
    { id: "turn", min: 12000, bl: .25, lines: [QW_L.q1], cam: (u, e, O) => { const a = 2.05 * chrE(Math.min(1, u * 1.5)), r = 50; return { p: O.at(Math.cos(a) * r, Math.sin(a) * r, 22), l: O.at(0, 0, 21), fov: 38 }; } },
    { id: "crack", min: 13000, bl: .3, enter: (O) => { try { chrFx(O.au, "rumble"); } catch (e) {} }, lines: [QW_L.q2], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.atC(150, 60, 30), O.atC(200, 80, 10), k), l: opnLerp(O.at(0, 0, 18), [O.C[0], O.C[1] + 10, O.C[2]], k), fov: 44 }; } },
    { id: "rise", min: 16000, bl: .3, enter: (O) => { G.qwBoss = 1; try { bossTheme(); } catch (e) {} try { chrFx(O.au, "rumble"); } catch (e) {} setTimeout(() => { if (G.chr === O) chrTitle("The Ten Seals · Chapter 5", "The Cube Queen", "The Betrayal of the Advisor"); }, 9500); },
      cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.atC(170, 40, -10), O.atC(240, 70, 0), k), l: opnLerp([O.C[0], O.C[1] + 20, O.C[2]], [O.C[0], O.C[1] + 62, O.C[2]], k), fov: 50 }; } },
    { id: "break", min: 10000, bl: .3, lines: [QW_L.k1], cam: (u, e, O) => ({ p: O.atC(112 - u * 6, 10, 78), l: O.atC(14, 0, 76), fov: 30 }) },
    { id: "roar", min: 13000, bl: .3, lines: [QW_L.q3], enter: (O) => { setTimeout(() => { if (G.chr === O) { qwRoar(O.au); chrTitle("Battle for the Cube", "Face the Cube Queen", "Rally your alliance"); } }, 7600); },
      cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.atC(140, 18, 66), O.atC(250, -36, 80), k), l: opnLerp(O.atC(10, 0, 78), O.atC(0, 0, 60), k), fov: 46 }; } }
  ] };
setTimeout(() => { try { const bw = bossWant; bossWant = function () { return G.qwBoss ? true : bw.apply(this, arguments); }; } catch (e) {} }, 0);
/* her roar, on the film's own sound (so it is in the film and its recordings): the Leviathan's roar, lower and longer, over a rumble */
function qwRoar(A) { try { if (!A || !A.c) { levRoar(); return; } const c = A.c, t = c.currentTime;
  for (const [f0, ty, a] of [[52, "sawtooth", .34], [78, "sawtooth", .2], [39, "square", .16], [104, "triangle", .1]]) { const o = c.createOscillator(), fl = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain();
    o.type = ty; o.frequency.setValueAtTime(f0 * 1.35, t); o.frequency.exponentialRampToValueAtTime(f0, t + .6); o.frequency.exponentialRampToValueAtTime(f0 * .5, t + 3.6);
    lfo.frequency.value = 17 + f0 % 7; lg.gain.value = f0 * .1; lfo.connect(lg); lg.connect(o.frequency); fl.type = "lowpass"; fl.frequency.setValueAtTime(240, t); fl.frequency.linearRampToValueAtTime(1300, t + .5); fl.frequency.exponentialRampToValueAtTime(180, t + 3.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * 1.6, t + .25); g.gain.setTargetAtTime(0, t + 2.2, .6); o.connect(fl); fl.connect(g); g.connect(A.fx || A.out || c.destination); o.start(t); lfo.start(t); o.stop(t + 4.2); lfo.stop(t + 4.2); }
  chrFx(A, "rumble"); } catch (e) {} }
function qwPlay(done) { return chrPlay(QW_FILM, { done }); }
