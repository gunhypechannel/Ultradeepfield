/* ---------- v946 Vespera, lit from within (owner: "What can we do to make his body glow more brilliant, any suggestions on what other
   elements or details we can capture to make him looks realistic and convincing?", then "Yes build it all") ----------
   Sculpt (pn_ves.py): her body is violet glass now, caged in nine chrome ribs and open beneath so the heart shows; a chrome keel along
   the back and the belly; the neck glass ringed with three chrome collars; silver filigree scrolling over the flanks and the head.
   Here: each heartbeat sends a wave of light out from the heart through her glass and veins (two beats, lub-dub, the second softer),
   and a flush across the chrome; her chrome and glass reflect a violet nebula sky instead of the white studio; the vortex behind her
   shines through the thin glass; a bright rim of light traces her silhouette; motes of light circle the heart and dust trails slowly
   off the tips of her streamers. */
const VES_G = { hp: { value: null }, hs: { value: 1 }, on: { value: 0 }, bl: { value: 0 }, rim: { value: .5 } };
{ const d0 = vesDetail; vesDetail = sh => { d0(sh); if (!VES_G.hp.value) VES_G.hp.value = new TH.Vector3(); Object.assign(sh.uniforms, { uHP: VES_G.hp, uHS: VES_G.hs, uHO: VES_G.on, uBL: VES_G.bl, uRim: VES_G.rim });
  sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP;").replace("#include <fog_vertex>", "#include <fog_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;");
  sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vWP; uniform vec3 uHP; uniform float uHS, uHO, uBL, uRim;")
    .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{ float gm = smoothstep(.04, .1, vRM.y) * (1. - smoothstep(.35, .55, vRM.y)), cm = smoothstep(.75, .95, vRM.y);" +
      /* the heartbeat's wave: a ring of light running out from the heart at 4 units a second, fading by 9 units out */
      " float hd = distance(vWP, uHP) / max(uHS, 1e-4), t1 = mod(uVT2 * 2.2 - 1.5708, 6.2832) / 2.2, t2 = mod(uVT2 * 2.2 - 2.0208, 6.2832) / 2.2;" +
      " float pu = uHO * (exp(-pow((hd - t1 * 4.) * 1.5, 2.)) * max(0., 1. - t1 * 4. / 9.) + .6 * exp(-pow((hd - t2 * 4.) * 1.5, 2.)) * max(0., 1. - t2 * 4. / 9.));" +
      " float ndv = saturate(abs(dot(normal, normalize(vViewPosition)))), rim = pow(1. - ndv, 4.);" +
      " totalEmissiveRadiance += gm * (vec3(.75, .42, 1.) * pu * 1.5 + vec3(.5, .28, 1.) * uBL * .28 * (.4 + .6 * (1. - ndv)) + vec3(.8, .62, 1.) * rim * uRim * .9) + cm * (vec3(.55, .32, 1.) * pu * .35 + vec3(.78, .66, 1.) * rim * uRim * 1.1); }"); }; }
/* a violet nebula sky for her reflections: deep violet, clouds of magenta and blue, the vortex's ring low behind, stars, and two long
   soft lights overhead so the chrome keeps crisp highlights */
function vesEnvTex() { if (vesEnvTex.T) return vesEnvTex.T; const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#1a0b3a"); g.addColorStop(.5, "#0a0418"); g.addColorStop(1, "#05020c"); x.fillStyle = g; x.fillRect(0, 0, 1024, 512); let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 46; i++) { const px = R() * 1024, py = 120 + R() * 300, r = 40 + R() * 130, h = [["150,60,255", .35], ["220,80,230", .25], ["70,90,255", .25], ["110,40,200", .4]][i % 4], rg = x.createRadialGradient(px, py, 0, px, py, r);
    rg.addColorStop(0, `rgba(${h[0]},${h[1]})`); rg.addColorStop(1, `rgba(${h[0]},0)`); x.fillStyle = rg; x.fillRect(px - r, py - r, r * 2, r * 2); }
  const bg = x.createLinearGradient(0, 270, 0, 330); bg.addColorStop(0, "rgba(190,140,255,0)"); bg.addColorStop(.5, "rgba(215,170,255,.75)"); bg.addColorStop(1, "rgba(190,140,255,0)"); x.fillStyle = bg; x.fillRect(0, 270, 1024, 60);
  for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(255,${230 + R() * 25},255,${.4 + R() * .6})`; x.fillRect(R() * 1024, R() * 512, 1 + (R() > .9), 1); }
  for (const [px, w] of [[260, 220], [700, 160]]) { const sg = x.createLinearGradient(px - w / 2, 0, px + w / 2, 0); sg.addColorStop(0, "rgba(255,245,255,0)"); sg.addColorStop(.5, "rgba(255,245,255,1)"); sg.addColorStop(1, "rgba(255,245,255,0)"); x.fillStyle = sg; x.fillRect(px - w / 2, 30, w, 34); }
  const t = new TH.CanvasTexture(c); t.mapping = TH.EquirectangularReflectionMapping; t.encoding = TH.sRGBEncoding; return vesEnvTex.T = t; }
function vesEnv(r) { if (vesEnv.r === r && vesEnv.E) return vesEnv.E; try { const pm = new TH.PMREMGenerator(r); vesEnv.E = pm.fromEquirectangular(vesEnvTex()).texture; pm.dispose(); vesEnv.r = r; } catch (e) { vesEnv.E = null; } return vesEnv.E; }
/* motes round the heart, and dust off the streamers' tips */
{ const f0 = vesFx; vesFx = (o, J, s, a, C) => { f0(o, J, s, a, C); const X = VES_X.get(o); if (!X || !J.body) return;
    if (!X.mo) { const N = 36, ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(new Float32Array(N * 3), 3));
      X.mo = new TH.Points(ge, new TH.PointsMaterial({ size: .07, map: glowTex("255,200,255", 1), color: 0xe0a8ff, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); X.mo.frustumCulled = false; X.g.add(X.mo);
      X.moS = Array.from({ length: N }, (_, i) => [((i * 47) % 36) / 36 * 6.283, .45 + ((i * 13) % 11) / 11 * .9, ((i * 29) % 17) / 17 - .5, .06 + ((i * 7) % 5) / 5 * .1]);
      const M2 = 96, g2 = new TH.BufferGeometry(); g2.setAttribute("position", new TH.BufferAttribute(new Float32Array(M2 * 3), 3)); g2.setAttribute("color", new TH.BufferAttribute(new Float32Array(M2 * 3), 3));
      X.sd = new TH.Points(g2, new TH.PointsMaterial({ size: .07, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); X.sd.frustumCulled = false; X.sdN = M2; }
    const P = X.mo.geometry.attributes.position.array; for (let i = 0; i < X.moS.length; i++) { const [a0, r, y, sp] = X.moS[i], an = a0 + s * sp; P.set([1.0 + Math.cos(an) * r * .8, -.32 + y * .7 + .08 * Math.sin(s * .5 + a0), Math.sin(an) * r], i * 3); }
    X.mo.geometry.attributes.position.needsUpdate = true; X.mo.material.opacity = .55 + .45 * (VES_G.on.value ? Math.pow(Math.max(0, Math.sin(s * 2.2)), 4) : .3);
    if (C) { if (!X.sd.parent) PNR.sc.add(X.sd); const Q = X.sd.geometry.attributes.position.array, Cc = X.sd.geometry.attributes.color.array, v = new TH.Vector3();
      for (let i = 0; i < X.sdN; i++) { const st = i % 12, j = J["s" + st + "c"]; if (!j) continue; const ph = ((i * .618) % 1), u = ((s * .1 + ph) % 1 + 1) % 1; j.getWorldPosition(v);
        v.x -= u * 1.6 + (ph - .5) * .3; v.y -= u * 1.4; v.z += Math.sin(i * 2.4) * u * .5; Q.set([v.x, v.y, v.z], i * 3); const l = Math.sin(Math.PI * u) * .8; Cc.set([.8 * l, .55 * l, 1 * l], i * 3); }
      X.sd.geometry.attributes.position.needsUpdate = true; X.sd.geometry.attributes.color.needsUpdate = true; } else if (X.sd.parent) X.sd.parent.remove(X.sd); }; }
/* while she is drawn live: where her heart is, the nebula sky in her chrome and glass, the light through her wings, her rim light */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k !== "pn_ves" || !PNR.r) return l0(k, t, T, b); const ms = [vesChromeMat(), vesMemMat(0)], E = vesEnv(PNR.r);
    const p0 = pnPupPose; pnPupPose = (o, kk, s, a) => { const r = p0(o, kk, s, a); if (kk === "pn_ves" && o === PNR.o) { try { const J = pnPupJ(o); if (J.body) { o.updateMatrixWorld(true); if (!VES_G.hp.value) VES_G.hp.value = new TH.Vector3(); J.body.localToWorld(VES_G.hp.value.set(1.0, -.32, 0)); const w = new TH.Vector3(); J.body.getWorldScale(w); VES_G.hs.value = w.x; } } catch (e) {} } return r; };
    VES_G.on.value = 1; VES_G.bl.value = PNR.vtx && PNR.vtx.visible !== false ? 1 : 0; VES_G.rim.value = 1; if (E) ms.forEach(m => { m.envMap = E; m.envMapIntensity = m === ms[0] ? 1.15 : .7; });
    try { return l0(k, t, T, b); } finally { pnPupPose = p0; VES_G.on.value = 0; VES_G.bl.value = 0; VES_G.rim.value = .5; if (E) ms.forEach(m => { m.envMap = null; m.envMapIntensity = m === ms[0] ? .95 : .55; }); } }; }
/* held a little lower in her fight, so the camera's close moves don't crop her crest */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => s0(ctx, b, q, i, cx, q && q.k === "pn_ves" ? cy + Lr * .07 : cy, Lr, T, real); }
