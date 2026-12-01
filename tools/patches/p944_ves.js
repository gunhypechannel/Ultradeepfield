/* ---------- v944 Vespera remastered after her painting, a cinematic showdown (owner: "using all the same lessons, tools and techniques,
   how can we remaster vespera because that model is blocking the cube destroyer and i want that one to be another cinematic
   masterpiece that is more faithful and closer to reference art with all the glows effects and auras necessary ... sharp and crisp
   with popping details", "needs to have a similar pose as the art as well", "build it all") ----------
   THE SCULPT (tools/sculpt/pn_ves.py, in the painting's pose): wings raised and swept back, glass-violet membranes full of nebula and
   starlight with white veins, stretched over chrome bones (a leading spar ending in a hooked talon, an arm, three finger bones fanning
   to a scalloped trailing edge); a long chrome head with a crest of swept-back horns, a spined back, a blazing heart in her chest, a
   bladed tail, twelve glass streamers trailing beneath her. Sculpted fine (0.024) with a clear-coat chrome.
   THE PUPPET: each wing in four spans, its membrane on the same joints but as glass (see-through, light pulsing out along its veins);
   the twelve streamers in three joints each, flowing like hair under water; head, tail, heart.
   THE SHOWDOWN: filmed from a little below, as in the painting; the violet vortex turning behind her; star-dust streaming off her
   wings; her heart beating and lighting her from inside; a violet aura. The opening: she unfolds out of the vortex. A living camera.
   Act two: her wingbeats tear rifts in space. Act three: her membranes burn ultraviolet. Her signature: she wraps her wings round her
   heart, space crushes in, and she throws them open in a sweep that cuts across the screen and leaves the veil torn behind it. If she
   falls she comes apart into light; if the fleet falls the vortex swallows the screen. And she is held high, so her streamers never
   hang over your fleet. */
const VES_U = { t: { value: 0 }, uv: { value: 0 } };
function vesMemMat(ghost) { const K = ghost ? "G" : "M"; if (vesMemMat[K]) return vesMemMat[K]; const b0 = ghost ? cntGhostMat() : pnSculptMat(), base = b0.userData.obc;
  const m = ghost ? b0.clone() : new TH.MeshPhysicalMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: .55, clearcoat: .6, clearcoatRoughness: .05, transparent: true, opacity: .72, side: TH.DoubleSide, depthWrite: false });
  m.onBeforeCompile = sh => { base(sh); sh.uniforms.uVT = VES_U.t; sh.uniforms.uUV = VES_U.uv; sh.vertexShader = "varying vec3 vVP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvVP = position;");
    sh.fragmentShader = "uniform float uVT, uUV; varying vec3 vVP;\n" + sh.fragmentShader.replace("totalEmissiveRadiance += vEm;", "float vp = pow(max(0., sin(length(vVP.xz - vec2(1., 0.)) * 2.6 - uVT * 1.7)), 8.); totalEmissiveRadiance += vEm * (1. + 1.6 * vp + 2.2 * uUV) + vec3(.5, .35, 1.) * uUV * .35 * (.5 + .5 * vp);"); };
  m.userData.obc = m.onBeforeCompile; m.customProgramCacheKey = () => "vesmem" + K; return vesMemMat[K] = m; }
function vesChromeMat() { if (vesChromeMat.M) return vesChromeMat.M; const b0 = pnSculptMat(), m = new TH.MeshPhysicalMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: 1.5, clearcoat: .8, clearcoatRoughness: .04 }); m.onBeforeCompile = b0.userData.obc; m.userData.obc = b0.userData.obc; m.customProgramCacheKey = () => "veschrome"; return vesChromeMat.M = m; }
{ const b0 = pnPupBuild; pnPupBuild = k => { const g = b0(k); if (g && k === "pn_ves") { const sm = pnSculptMat(), gm = cntGhostMat(); g.traverse(o => { if (!o.isMesh) return; const mem = o.parent && /^pj_mw/.test(o.parent.name); if (o.material === sm) o.material = mem ? vesMemMat(0) : vesChromeMat(); else if (o.material === gm && mem) o.material = vesMemMat(1); }); } return g; }; }
CRC_FACE.pn_ves = -.42;
/* her motion: wings in four spans, each lagging the one before (a slow, heavy stroke), streamers flowing, head and tail; fold 0..1 folds
   the wings up and back (the opening, and the signature's wrap) */
PN_ANIM.ves = (J, s, a, k) => { const wu = a.wu || 0, st = a.st || 0, fold = a.fold || 0, wrap = a.wrap || 0, ph = s * .95, f = x => Math.sin(x) + .25 * Math.sin(2 * x);
  ppR(J.body, .35 + .03 * Math.sin(s * .45), .05 * Math.sin(s * .3), .14 + .04 * Math.sin(ph) + wu * .12 - st * .18); ppP(J.body, st * .5 - wu * .2, .16 * Math.sin(ph - 1.3) + wu * .2, 0);
  const AMP = [.16, .15, .15, .16], WU = [.35, .25, .25, .3], ST = [.5, .35, .3, .3];
  for (const [n, sg] of [["R", 1], ["L", -1]]) for (let q = 0; q < 4; q++) { const lift = AMP[q] * f(ph - q * .5) * (1 + st * .7) * (1 - fold) + wu * WU[q] - st * ST[q] * (.6 + .4 * Math.sin(s * 7)) + fold * [.9, .5, .4, .3][q] - wrap * [.2, .7, .8, .8][q];
    ppR(J["w" + (q + 1) + n], -sg * lift, sg * (.05 * Math.sin(ph - q * .5 + 1) - st * .1 + fold * .35 + wrap * .5), wrap * .35 * (q ? 1 : 0)); }
  for (let i = 0; i < 12; i++) ["a", "b", "c"].forEach((c, q) => ppR(J["s" + i + c], .1 * Math.sin(s * 1.05 - q * .8 + i * .7), .06 * Math.sin(s * .8 - q * .7 + i), .12 * Math.sin(s * 1.25 - q * .9 - i * .4) + st * .12 * (q + 1) - wu * .05));
  for (let q = 1; q <= 3; q++) ppR(J["tail" + q], 0, .16 * Math.sin(s * 1.1 - q * .7), .07 * Math.sin(ph - q * .6 + 1) + wu * .12 - st * .08);
  ppR(J.head, 0, .1 * Math.sin(s * .5), .07 * Math.sin(ph + .8) + wu * .22 - st * .3); };
/* the live parts, per copy */
const VES_X = new WeakMap();
function vesFx(o, J, s, a, C) { let X = VES_X.get(o); if (!J.body) return;
  if (!X) { X = { g: new TH.Group() }; J.body.add(X.g);
    const sp = (c, sc, op, par) => { const m = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(c, 1), transparent: true, opacity: op, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.scale.setScalar(sc); (par || X.g).add(m); return m; };
    X.heart = new TH.Group(); X.heart.position.set(1.0, -.32, 0); X.g.add(X.heart); X.hc = sp("255,230,255", .8, 1, X.heart); X.hh = sp("190,110,255", 2.2, .8, X.heart); X.aura = sp("150,90,255", 9, .22);
    X.pl = new TH.PointLight(0xb070ff, 4, 9, 1.3); X.heart.add(X.pl);
    const N = 180, P = new Float32Array(N * 3), Cc = new Float32Array(N * 3), ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(P, 3)); ge.setAttribute("color", new TH.BufferAttribute(Cc, 3));
    X.dust = new TH.Points(ge, new TH.PointsMaterial({ size: .09, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false })); X.dust.frustumCulled = false; X.dN = N; X.dS = Array.from({ length: N }, (_, i) => [Math.random(), Math.random(), i % 2 ? 1 : -1, Math.random()]);
    VES_X.set(o, X); }
  const wu = a.wu || 0, st = a.st || 0, hb = Math.pow(Math.max(0, Math.sin(s * 2.2)), 10) + .6 * Math.pow(Math.max(0, Math.sin(s * 2.2 - .45)), 10);
  X.hc.scale.setScalar(.7 + hb * .35 + st * .5); X.hh.scale.setScalar(2 + hb * .6 + wu * 1.2 + st * 2); X.hh.material.opacity = .7 + .3 * hb; X.pl.intensity = 3.5 + hb * 3 + st * 6 + (VES_U.uv.value) * 5; X.aura.material.opacity = .18 + .1 * hb + st * .2 + VES_U.uv.value * .2; X.aura.visible = !!C; /* the wide aura only in her fight (on the map it would cover her neighbours) */
  /* star-dust off the wings: born along the spans, drifting back and down */
  if (C) { if (!X.dust.parent) PNR.sc.add(X.dust); const P = X.dust.geometry.attributes.position.array, Cc = X.dust.geometry.attributes.color.array, v = new TH.Vector3(), w = new TH.Vector3();
    for (let i = 0; i < X.dN; i++) { const d = X.dS[i], u = ((s * (.12 + d[3] * .1) + d[0]) % 1 + 1) % 1, q = 2 + Math.floor(d[1] * 3), j = J["w" + q + (d[2] > 0 ? "R" : "L")], j2 = J["w" + Math.min(4, q + 1) + (d[2] > 0 ? "R" : "L")]; if (!j) continue;
      j.getWorldPosition(v); if (j2) { j2.getWorldPosition(w); v.lerp(w, d[3]); } v.x -= u * 3.2; v.y -= u * 1.1 + (d[3] - .5) * .6; v.z += (d[0] - .5) * .8; P.set([v.x, v.y, v.z], i * 3); const l = Math.sin(Math.PI * u) * (.7 + .5 * st); Cc.set([.75 * l, .55 * l, 1 * l], i * 3); }
    X.dust.geometry.attributes.position.needsUpdate = true; X.dust.geometry.attributes.color.needsUpdate = true; } }
/* the vortex behind her: a slow spiral of violet nebula with a bright ring, always behind her from the camera */
function vesVortex() { if (PNR.vtx) return PNR.vtx; const m = new TH.Mesh(new TH.PlaneGeometry(1, 1), new TH.ShaderMaterial({ uniforms: { uT: { value: 0 }, uI: { value: 1 } }, transparent: true, depthWrite: false, blending: TH.CustomBlending, blendSrc: TH.OneFactor, blendDst: TH.OneFactor, blendSrcAlpha: TH.OneFactor, blendDstAlpha: TH.OneFactor, toneMapped: false,
    vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "uniform float uT, uI; varying vec2 vU; float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }" +
      "float fb(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n(p); p *= 2.03; a *= .5; } return s; } void main() { vec2 d = vU - .5; float r = length(d) * 2., an = atan(d.y, d.x); float sw = an + r * 4.2 - uT * .12;" +
      "vec2 q = vec2(cos(sw), sin(sw)) * r * 3.; float neb = fb(q + uT * .02) * smoothstep(1., .25, r); float arms = pow(.5 + .5 * sin(sw * 2. + fb(q * 1.5) * 3.), 3.); float ring = exp(-pow((r - .42) * 9., 2.)) * (.7 + .3 * sin(an * 9. + uT * .3));" +
      "float lr = log(r + .03); vec2 cs = vec2(cos(an), sin(an)); float sp = an * 2. + lr * 5.5 - uT * .1; float arms2 = pow(.5 + .5 * sin(sp + fb(cs * 2. + lr * 2.) * 2.5), 2.5); float fil = fb(cs * 4. + vec2(lr * 6. - uT * .05, 0.)); neb = mix(neb, fil, .6);" +
      "float core = exp(-r * r * 30.) * .6; vec3 c = mix(vec3(.2, .05, .5), vec3(.6, .4, 1.), arms2) * neb * (.45 + 1.1 * arms2) + vec3(.8, .6, 1.) * ring * .9 + vec3(.9, .8, 1.) * core; float a = smoothstep(1., .6, r); vec3 o = min(c * a * uI, vec3(1.)); gl_FragColor = vec4(o, max(o.r, max(o.g, o.b))); }" }));
  m.renderOrder = -1; PNR.sc.add(m); return PNR.vtx = m; }
function vesSig(b, T) { for (const m of (b && b.bmA) || []) { if (!m.sig) continue; const u = (T - m.t0) / ((BMV_DUR[m.a] || 2) + .5); if (u > -.45 && u < 1) return u; } return null; }
/* the showdown, while she is drawn in battle */
{ const p0 = pnPupPose; pnPupPose = (o, k, s, a) => { const C = PNR.vesCtx, live = !!(C && k === "pn_ves" && o === PNR.o); if (k === "pn_ves") { a = Object.assign({}, a || {}); VES_U.t.value = s;
      if (live) { const { T, b } = C, end = (b && b.end) || 30, u = vesSig(b, T); a.fold = T < 4 ? 1 - pnSm((T - .4) / 3.2) : 0; a.wrap = u == null ? 0 : u < 0 ? pnSm((u + .45) / .4) : Math.max(0, 1 - u / .07); VES_U.uv.value = clamp((T - end * .68) / 3, 0, 1); a.T = T; a.u = u; a.end = end; } }
    p0(o, k, s, a); if (k !== "pn_ves") return; const J = pnPupJ(o); try { vesFx(o, J, s, a, live ? C : null); } catch (e) {}
    if (!live) return; const { T, b } = C, E = (b && b.epic) || {}, u = a.u, bang = u == null || u < 0 ? 0 : Math.max(0, 1 - u / .5);
    /* the vortex: behind her, turning; flaring as she unfolds out of it, swelling to swallow the fleet if it wins */
    const V = vesVortex(), M = PNR.M && PNR.M.pn_ves; if (M) { if (!M.low) { M.low = 1; M.cp = new TH.Vector3(.06, -.12, 1).normalize().multiplyScalar(M.cp.length()); }
      const dir = M.cp.clone().normalize(), sc = 14 * (1 + (T < 3 ? (1 - T / 3) * .4 : 0)) * (E.fin && !E.win ? 1 + pnSm((T - E.fin) / 2) * 3 : 1); V.position.copy(dir).multiplyScalar(-4.5); V.lookAt(PNR.cam.position); V.scale.setScalar(sc);
      V.material.uniforms.uT.value = s; V.material.uniforms.uI.value = .85 + (T < 3 ? (1 - T / 3) * .8 : 0) + VES_U.uv.value * .5 + bang * .8 + (a.wrap || 0) * .4;
      /* the camera: from a little below as in the painting, drifting, leaning in, shaking; the opening pulls back as she unfolds */
      const op = T < 4 ? .6 + .4 * pnSm(T / 4) : 1, dol = op * (1 - (a.wu || 0) * .1 - (a.wrap || 0) * .1 + bang * .08), yaw = .2 * Math.sin(s * .07) + .07 * Math.sin(s * .19), pit = .05 * Math.sin(s * .11), sh = (a.st || 0) * .015 + bang * .05;
      PNR.cam.position.copy(M.cp).applyAxisAngle(new TH.Vector3(0, 1, 0), yaw).applyAxisAngle(new TH.Vector3(1, 0, 0), pit).multiplyScalar(dol); PNR.cam.position.x += (Math.random() - .5) * sh * M.cp.length(); PNR.cam.position.y += (Math.random() - .5) * sh * M.cp.length(); PNR.cam.lookAt(0, 0, 0); }
    PNR.r.toneMappingExposure = .92; if (!PNR.vDim) { PNR.vDim = 1; PNR.sc.traverse(l => { if (l.isDirectionalLight) { l.userData.i0 = l.userData.i0 || l.intensity; l.intensity = l.userData.i0 * .5; } }); }
    /* if she falls she comes apart into light */
    if (E.fin && E.win && J.body) { const e2 = clamp((T - E.fin) / 1.6, 0, 1); o.scale.setScalar(1 - e2 * .35); vesMemMat(0).opacity = .72 * (1 - e2); } else vesMemMat(0).opacity = .72; }; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { PNR.vesCtx = k === "pn_ves" ? { T, b } : null; try { const c = l0(k, t, T, b); if (k !== "pn_ves" && PNR.vtx) PNR.vtx.visible = false; else if (PNR.vtx) PNR.vtx.visible = true; return c; } finally { PNR.vesCtx = null; } }; }
/* on the battle screen: held high above the fleet; letterbox for the opening and the signature; act two's rifts; the signature's sweep and the torn veil */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (q.k !== "pn_ves") return s0(ctx, b, q, i, cx, cy, Lr, T, real); const lift = Lr * .14, sx = Lr * .1; cx += sx; const r = s0(ctx, b, q, i, cx, cy - lift, Lr * .84, T, real); if (!r || !PNR.r) return r;
    const t = performance.now(), A = pnAtkPh(b, T), L = Lr * .84 * MBF_Z, X0 = cx, Y0 = cy - lift, cvs = ctx.canvas, end = b.end || 30, u = vesSig(b, T), lo = b.lowFx, seed = j => Math.sin(j * 12.9898) * 43758.5453 % 1;
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    const tear = (x, y, len, an, al, w, sd) => { const P = []; for (let j = 0; j <= 10; j++) { const v = j / 10, o = j && j < 10 ? (seed(sd + j) - .5) * len * .12 : 0; P.push([x + Math.cos(an) * len * v - Math.sin(an) * o, y + Math.sin(an) * len * v + Math.cos(an) * o]); }
      for (const [c, ww, aa] of [["rgba(160,90,255,1)", w * 3, .4], ["rgba(235,210,255,1)", w, .9]]) { ctx.globalAlpha = al * aa; ctx.strokeStyle = c; ctx.lineWidth = ww; ctx.beginPath(); P.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = al * .85; ctx.strokeStyle = "#04000a"; ctx.lineWidth = w * .7; ctx.beginPath(); P.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); ctx.globalCompositeOperation = "lighter"; };
    /* act two: rifts torn open round her on her wingbeats */
    if (!lo && T > end * .36) for (let j = 0; j < 3; j++) { const per = 3.4, ph2 = ((t / 1000 + j * 1.13) % per) / per; if (ph2 > .45) continue; const al = Math.sin(Math.PI * ph2 / .45) * .9, cyc = Math.floor((t / 1000 + j * 1.13) / per); const sd = cyc * 7 + j * 31;
      tear(X0 + (seed(sd) - .5) * L * 1.6, Y0 + (seed(sd + 3) - .3) * L * .7, L * (.25 + .2 * seed(sd + 5)), seed(sd + 9) * TAU, al, 4, sd); }
    /* her signature: the sweep across the screen and the veil torn behind it */
    if (u != null && u >= 0 && u < 1) { const k2 = u, sx = X0 + (cvs.clientWidth || cvs.width) * (.6 - k2 * 1.8); if (!b.vesSw || b.vesSw < T - 3) { b.vesSw = T; b.shake = Math.max(b.shake || 0, 30); b.flash = Math.max(b.flash || 0, .6); b.slowUntil = Math.max(b.slowUntil || 0, t + 2000); try { SFX.megaBeam && SFX.megaBeam(0); SFX.blast && SFX.blast(2.6, 0); } catch (e) {} }
      ctx.globalAlpha = (1 - k2) * .8; const g = ctx.createLinearGradient(sx - L * .3, 0, sx + L * .3, 0); g.addColorStop(0, "rgba(140,70,255,0)"); g.addColorStop(.5, "rgba(230,200,255,1)"); g.addColorStop(1, "rgba(140,70,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(sx, Y0 + L * .35, L * .3, L * 1.3, -.2, 0, TAU); ctx.fill();
      for (let j = 0; j < 5; j++) tear(X0 + L * .4 - j * L * .35, Y0 + L * (.1 + seed(j + 40) * .6), L * .7, Math.PI + (seed(j + 50) - .5) * .7, (1 - k2) * Math.min(1, k2 * 6), 5, 100 + j); }
    ctx.restore();
    const bar = Math.max(T < 4.4 ? 1 - pnSm((T - 3.6) / .8) : 0, u != null ? pnSm((u + .45) / .25) * (1 - pnSm((u - .7) / .3)) : 0); if (bar > .01) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#000"; const bh = cvs.height * .085 * bar; ctx.fillRect(0, 0, cvs.width, bh); ctx.fillRect(0, cvs.height - bh, cvs.width, bh); ctx.restore(); }
    return r; }; }
