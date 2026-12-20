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
const QW_FILM = { n: "The Witness", col: "#e8b860", cls: "open", iso: 1, /* its own stage: nothing of the live map (Omens, events, fleets) shows; only the sky, the Void and what the film builds */ pal: { root: 49, pad: [196, 233.08, 293.66, 392] },
  build(W, O) { const g = O.g = new TH.Group(), AB = TH.AdditiveBlending; W.scene.add(g); const add = o => { g.add(o); return o; };
    let c = [0, 0, 0]; try { const q = P3(NEXUS, now()); c = [q.x, q.y, q.z]; } catch (e) {} O.C = c;
    const dl = Math.hypot(c[0], c[2]), dir = dl > 20 ? [c[0] / dl, 0, c[2] / dl] : [.8, 0, .6]; O.dir = dir; O.side = [-dir[2], 0, dir[0]];
    O.HP = [c[0] + dir[0] * 78, c[1] + 2, c[2] + dir[2] * 78]; O.at = (f, s, u) => [O.HP[0] + dir[0] * f + O.side[0] * s, O.HP[1] + u, O.HP[2] + dir[2] * f + O.side[2] * s];
    /* the Cube, built for the film: 26 blocks of Cube stone, green lattice light in the seams, turning slowly; its top layer turns a quarter in the silence */
    { const K0 = qwStoneKit(O.tier), cm = new TH.MeshStandardMaterial({ map: K0.s.map, normalMap: K0.s.nrm, emissiveMap: K0.s.emi, emissive: 0x6dffa8, emissiveIntensity: .75, metalness: .6, roughness: .38, color: 0x8c96b4 });
      const cg = O.cube = add(new TH.Group()), top = O.cubeTop = new TH.Group(), bg = new TH.BoxGeometry(14, 14, 14); cg.position.set(c[0], c[1] + 14, c[2]); cg.add(top);
      for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { if (!x && !y && !z) continue; const m = new TH.Mesh(bg, cm); m.position.set(x * 15, y * 15, z * 15); (y === 1 ? top : cg).add(m); }
      const glow = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("110,255,170", 1), color: 0xffffff, transparent: true, opacity: .35, blending: AB, depthWrite: false })); glow.scale.set(150, 150, 1); cg.add(glow); }
    const key = add(new TH.PointLight(0xffc880, 1.1, 400, 1.4)); key.position.set(...O.at(30, 20, 40)); const rim = add(new TH.PointLight(0x7fb8ff, .8, 400, 1.4)); rim.position.set(...O.at(-40, -18, 30));
    /* her hologram: faces the Cube (her back to us), dim from behind; uGold warms her face, uGrid straightens her scan lines into the Cube's grid */
    const hm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, side: TH.DoubleSide, uniforms: { map: { value: null }, uA: { value: 0 }, uGold: { value: 0 }, uGrid: { value: 0 }, uT: { value: 0 }, uBack: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform sampler2D map; uniform float uA, uGold, uGrid, uT, uBack; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); vec3 col = c.rgb * vec3(.8, .96, 1.14) + vec3(.02, .05, .08);\n float face = smoothstep(.56, .78, vUv.y) * (1.0 - smoothstep(.9, .99, vUv.y)) * (1.0 - smoothstep(.16, .3, abs(vUv.x - .5)));\n col = mix(col, col * vec3(1.45, 1.06, .5) + vec3(.06, .03, 0.0) * face, uGold * (.35 + .65 * face));\n vec2 gq = abs(fract(vUv * vec2(12.0, 20.0)) - .5); float gl = smoothstep(.45, .5, max(gq.x, gq.y));\n col = mix(col, vec3(1.0, .76, .34) * (.25 + .75 * gl) + c.rgb * .2, uGrid * .85);\n float scan = mix(.86 + .14 * sin(vUv.y * 480.0 + uT * 1.4), 1.0, uGrid); col *= mix(1.0, .26, uBack);\n gl_FragColor = vec4(col * scan, c.a * uA * (1.0 - uGrid * .7 * (1.0 - gl))); }" });
    new TH.TextureLoader().load(advArt(), t => { hm.uniforms.map.value = t; O.holoAsp = t.image ? t.image.width / t.image.height : .62; });
    const holo = O.holo = add(new TH.Mesh(new TH.PlaneGeometry(1, 1), hm)); O.holoH = 30; holo.position.set(O.HP[0], O.HP[1] + 15, O.HP[2]); holo.lookAt(c[0], O.HP[1] + 15, c[2]);
    /* the Queen: plates of Cube stone that fold out of the hologram, a crown of nested squares above */
    const K = qwStoneKit(O.tier), sm = new TH.MeshStandardMaterial({ map: K.s.map, normalMap: K.s.nrm, emissiveMap: K.s.emi, emissive: 0xffc868, emissiveIntensity: 1.7, metalness: .45, roughness: .36, color: 0xc4cce6, transparent: true, opacity: 0 });
    O.sm = sm; const Q = O.Q = add(new TH.Group()); Q.position.set(O.HP[0], O.HP[1], O.HP[2]); Q.lookAt(c[0], O.HP[1], c[2]); O.plates = [];
    const frame = (w, t) => { const f = new TH.Group(); const bx = (sx, sz, x, z) => { const m = new TH.Mesh(new TH.BoxGeometry(sx, t, sz), sm); m.position.set(x, 0, z); f.add(m); }; const b = Math.max(.3, w * .045); bx(w, b, 0, w / 2 - b / 2); bx(w, b, 0, -w / 2 + b / 2); bx(b, w - 2 * b, w / 2 - b / 2, 0); bx(b, w - 2 * b, -w / 2 + b / 2, 0); return f; };
    /* a tall figure's silhouette, low to high: the robe widening down, shoulders, the neck and the head */
    const prof = [[0, 13], [2.4, 12], [4.8, 10.8], [7.2, 9.6], [9.6, 8.6], [12, 7.8], [14.4, 7.2], [16.8, 7.4], [19.2, 9.4], [21.2, 8.2], [23, 3.6], [25, 5.4], [27, 5.6], [29, 4.4]];
    const lv = []; for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < 1; j++) { const a = prof[i], b = prof[i + 1], k = j / 2; lv.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } lv.push(prof[prof.length - 1]);
    lv.forEach(([y, w], i) => { const f = frame(w, .55); f.userData = { y, sp: (i % 2 ? 1 : -1) * (.025 + (i % 3) * .01), ph: i * .7, off: [Math.sin(i * 2.1) * 12, 4 + i * .6, Math.cos(i * 1.7) * 10] }; Q.add(f); O.plates.push(f); });
    O.crown = []; for (let i = 0; i < 4; i++) { const f = frame(6 + i * 3.2, .3); f.userData = { y: 33 + i * .9, sp: (i % 2 ? 1 : -1) * (.04 + i * .015), crown: 1, off: [0, 10 + i * 3, 0] }; Q.add(f); O.crown.push(f); O.plates.push(f); }
    /* v2 art pass: a gold light behind her that draws her silhouette, and a warm key light on her as she forms */
    { const qg = O.qglow = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,190,96", 1), color: 0xffffff, transparent: true, opacity: 0, blending: AB, depthWrite: false })); qg.scale.set(44, 72, 1); qg.position.set(0, 17, -5); Q.add(qg);
      const ql = O.qlight = add(new TH.PointLight(0xffc070, 0, 220, 1.2)); ql.position.set(...O.at(-34, 36, 30)); const qr = O.qrim = add(new TH.PointLight(0x9fd0ff, 0, 200, 1.2)); qr.position.set(...O.at(24, -30, 34)); }
    /* her mask: the Advisor's face drawn in light on smooth stone */
    const mm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: hm.uniforms.map, uA: { value: 0 } }, vertexShader: hm.vertexShader,
      fragmentShader: "uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec2 uv = vec2(.36 + vUv.x * .28, .7 + vUv.y * .2); vec4 c = texture2D(map, uv); float l = dot(c.rgb, vec3(.3, .59, .11)); vec3 st = vec3(.1, .1, .13) + vec3(1.0, .74, .32) * smoothstep(.35, .8, l); float e = smoothstep(.0, .2, vUv.x) * smoothstep(1.0, .8, vUv.x) * smoothstep(.0, .2, vUv.y) * smoothstep(1.0, .8, vUv.y); gl_FragColor = vec4(st, uA * e); }" });
    const mask = O.mask = new TH.Mesh(new TH.PlaneGeometry(4.6, 4.6), mm); add(mask);
    /* the lattice: threads from the Cube out across the galaxy, lit region by region; they lean toward her */
    const r = rnd(7707), N = 44, pos = new Float32Array(N * 6), col = new Float32Array(N * 6); O.thr = [];
    for (let i = 0; i < N; i++) { const a = r() * TAU, d = 160 + r() * 520, p = [Math.cos(a) * d, (r() - .5) * 30, Math.sin(a) * d]; pos.set([c[0], c[1], c[2], p[0], p[1], p[2]], i * 6); O.thr.push({ t: r() }); }
    const lg = new TH.BufferGeometry(); lg.setAttribute("position", new TH.BufferAttribute(pos, 3)); lg.setAttribute("color", new TH.BufferAttribute(col, 3)); O.lcol = col; O.lg = lg;
    add(new TH.LineSegments(lg, new TH.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: AB, depthWrite: false })));
    const fd = document.createElement("div"); fd.id = "qwfade"; fd.style.cssText = "position:fixed;inset:0;background:#000;opacity:0;transition:opacity 3.2s ease;pointer-events:none;z-index:9"; document.body.appendChild(fd); O.fd = fd; },
  tidy(W, O) { try { O.fd.remove(); } catch (e) {} },
  tick(W, O, t) { const s = O.F.shots[O.sh]; if (!s) return; const id = s.id, u = O.u, sec = performance.now() / 1000, E = chrE, cl = clamp, hm = O.holo.material.uniforms, h = O.holoH;
    O.holo.scale.set(h * (O.holoAsp || .62), h, 1); if (O.cube) { O.cube.rotation.y = sec * .018; O.cubeTop.rotation.y = id === "brief" ? 0 : id === "silence" ? Math.PI / 2 * E(u) : Math.PI / 2; } hm.uT.value = sec; const cp = O.camNow ? O.camNow.p : [W.camera.position.x, W.camera.position.y, W.camera.position.z], yaw = Math.atan2(cp[0] - O.HP[0], cp[2] - O.HP[2]); O.holo.rotation.set(0, yaw, 0); /* upright, turned to the film's own camera (the map's camera is tilted until the film moves it) */ /* she always faces the lens; in the first scenes she is a dim figure against the Cube, her face comes up as we come round to her */
    hm.uBack.value = id === "brief" || id === "silence" ? .85 : id === "face" ? .85 * (1 - chrE(cl(u / .35, 0, 1))) : 0;
    O.mask.position.set(O.HP[0] + Math.sin(yaw) * 3.4, O.HP[1] + 26, O.HP[2] + Math.cos(yaw) * 3.4); O.mask.rotation.set(0, yaw, 0);
    /* the hologram, by scene */
    const A = { brief: cl(u * 3, 0, 1), silence: 1, face: 1, crown: 1 - .85 * E(cl((u - .1) / .5, 0, 1)), break: 0, mission: .15 }[id];
    let gold = { brief: 0, silence: 0, face: E(cl((u - .18) / .3, 0, 1)), crown: 1, break: 1, mission: 1 }[id], grid = { brief: 0, silence: 0, face: 0, crown: E(cl(u / .4, 0, 1)), break: 1, mission: 1 }[id], qa = { brief: 0, silence: 0, face: 0, crown: E(cl((u - .12) / .5, 0, 1)), break: 1, mission: 1 }[id];
    let ha = A;
    if (id === "break") { /* she breaks through: the plates thin, the hologram comes back warm and frightened, then closes again (slow, no flash) */
      const inn = E(cl(u / .12, 0, 1)), out = E(cl((u - .82) / .14, 0, 1)), k = inn * (1 - out); ha = .15 + .85 * k; gold = 1 - k; grid = 1 - k; qa = 1 - .75 * k; O.stut = k; }
    hm.uA.value = ha; hm.uGold.value = gold; hm.uGrid.value = grid; O.sm.opacity = qa; O.mask.material.uniforms.uA.value = qa * (id === "crown" ? E(cl((u - .45) / .3, 0, 1)) : 1);
    O.Q.visible = qa > .01; O.qglow.material.opacity = qa * .5 * (1 - .6 * (O.stut || 0)); O.qlight.intensity = qa * 2.6; O.qrim.intensity = qa * 1.6;
    O.plates.forEach(f => { const d = f.userData, fold = id === "crown" ? E(cl((u - .08 - (d.crown ? .25 : d.y * .006)) / .45, 0, 1)) : (qa > 0 ? 1 : 0), st = 1 - .7 * (O.stut || 0);
      f.position.set(d.off[0] * (1 - fold), d.y + d.off[1] * (1 - fold), d.off[2] * (1 - fold)); f.rotation.y = (d.ph || 0) * (1 - fold) + sec * d.sp * st; });
    /* the lattice: dim, then region by region as she names the Cubes you broke, bright in the end */
    const lit = { brief: .15, silence: .25, face: u > .5 ? .25 + .75 * E((u - .5) / .45) : .25, crown: 1, break: .6, mission: 1 }[id], C = O.lcol;
    O.thr.forEach((x, i) => { const on = x.t < lit ? 1 : .12, w = (.55 + .45 * Math.sin(sec * .6 + i)) * on; C.set([1 * w, .72 * w, .3 * w, .5 * w, .35 * w, .12 * w], i * 6); }); O.lg.attributes.color.needsUpdate = true;
    if (id === "mission" && u > .72 && !O.faded) { O.faded = 1; O.fd.style.opacity = "1"; } },
  shots: [
    { id: "brief", min: 26000, enter: (O) => { O.au && O.au.padOn(.3); }, lines: [QW_L.brief], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.at(200, 22, 18), O.at(112, 14, 20), k), l: opnLerp([O.C[0], O.C[1] + 10, O.C[2]], O.at(-40, 0, 17), k), fov: 42 }; } },
    { id: "silence", min: 10000, bl: .3, enter: (O) => { try { O.au.padTo([196], .25); } catch (e) {} }, cam: (u, e, O) => ({ p: O.at(50 - u * 4, 10, 24), l: O.at(0, 0, 20), fov: 38 }) },
    { id: "face", min: 30000, bl: .2, lines: [QW_L.order, QW_L.q1], cam: (u, e, O) => { const a = 2.1 * chrE(Math.min(1, u * 1.5)), r = 54; return { p: O.at(Math.cos(a) * r, Math.sin(a) * r, 22), l: O.at(0, 0, 21), fov: 38 }; } },
    { id: "crown", min: 30000, bl: .2, enter: (O) => { try { chrFx(O.au, "rumble"); } catch (e) {} setTimeout(() => { if (G.chr === O) { chrTitle("The Ten Seals · Chapter 5", "The Cube Queen", "The Betrayal of the Advisor"); } }, 9000); }, lines: [QW_L.q2],
      cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.at(-26, 46, 21), O.at(-34, 76, 25), k), l: opnLerp(O.at(0, 0, 20), O.at(0, 0, 19), k), fov: 40 }; } },
    { id: "break", min: 19000, bl: .25, lines: [QW_L.k0, QW_L.k1], cam: (u, e, O) => ({ p: O.at(-26, 42 - u * 4, 24), l: O.at(0, 0, 23), fov: 36 }) },
    { id: "mission", min: 17000, bl: .3, lines: [QW_L.q3], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(O.at(-34, 58, 22), [O.C[0] + O.dir[0] * 900, 760, O.C[2] + O.dir[2] * 900], Math.pow(k, 1.6)), l: opnLerp(O.at(0, 0, 18), [0, 0, 0], k), fov: 44 }; } }
  ] };
function qwPlay(done) { return chrPlay(QW_FILM, { done }); }
