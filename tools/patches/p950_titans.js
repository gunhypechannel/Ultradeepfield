/* ---------- v950 every Titan drawn the way Solarion and Vespera are: HDR, crisp per-pixel detail, its own light, three stages (owner:
   "Using all the new lessons and techniques of building solarion and vespara can we remaster each of the other titans similarly? They
   should have 3 stages, be even more faithful and accurate to their reference arts and have popping details and HDR") ----------
   The shared engine. Each Titan gets: its own copy of the sculpt material with per-pixel detail (its glowing parts carry a living
   shimmer of light and fine veins, sized to the pixel so nothing shimmers into grain), a rim of its own colour tracing the silhouette,
   reflections of a sky painted in its own colours instead of the white studio, the studio lights dimmed and tinted toward its palette,
   the HDR pass (bloom, a touch of sharpening, ACES), and three stages through the fight: the opening, enraged from 36% (its light
   swells and runs faster), the last stand from 68% (it burns: cracks of its hot colour open across the whole body, the bloom widens).
   Solarion and Vespera keep their own materials; they take the stages' bloom only. */
const TT = {  /* ac: rim and sheen; sky: four cloud colours; hot: the last stand's cracks; ex: exposure */
  pn_nex: { ac: [.35, 1, .5], sky: ["30,150,70", "110,230,120", "20,90,80", "60,200,140"], hot: [.75, 1, .35], ex: 1.05 },
  pn_xer: { ac: [.85, .45, 1], sky: ["150,60,255", "220,80,230", "80,40,200", "120,70,255"], hot: [1, .45, 1], ex: 1.0 },
  pn_aur: { ac: [.55, .75, 1], sky: ["70,110,255", "200,170,110", "40,70,170", "120,150,255"], hot: [1, .85, .5], ex: 1.0 },
  pn_aurs: { ac: [.5, .7, 1], sky: ["60,100,255", "120,160,255", "30,50,160", "200,170,110"], hot: [.6, .8, 1], ex: 1.0 },
  pn_shv: { ac: [.6, .8, 1], sky: ["80,120,230", "210,190,140", "40,60,150", "140,170,255"], hot: [1, .85, .55], ex: 1.0 },
  pn_shvf: { ac: [1, .45, .2], sky: ["200,50,30", "255,120,40", "90,20,60", "160,40,160"], hot: [1, .45, .12], ex: 1.0 },
  pn_qtz: { ac: [.55, .6, 1], sky: ["70,90,255", "150,80,255", "30,40,150", "120,180,255"], hot: [.7, .8, 1], ex: 1.0 },
  pn_qtzf: { ac: [1, .55, .25], sky: ["60,90,255", "255,140,50", "30,30,120", "200,90,40"], hot: [1, .6, .2], ex: 1.0 },
  pn_tha: { ac: [.4, .85, 1], sky: ["40,120,220", "80,200,255", "20,50,120", "140,220,255"], hot: [.5, .9, 1], ex: 1.0 },
  pn_ifx: { ac: [1, .85, .5], sky: ["220,170,80", "255,220,140", "120,80,40", "150,90,200"], hot: [1, .8, .4], ex: .95 },
  pn_ifxf: { ac: [1, .35, .15], sky: ["220,40,20", "255,110,30", "100,10,20", "120,30,120"], hot: [1, .4, .1], ex: .95 } };
const TTU = { t: { value: 0 }, rim: { value: 0 }, stg: { value: 0 }, ac: { value: null }, hot: { value: null } };
const TT_GLSL = "float th3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }" +
  "float tn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(th3(i), th3(i + vec3(1, 0, 0)), f.x), mix(th3(i + vec3(0, 1, 0)), th3(i + vec3(1, 1, 0)), f.x), f.y)," +
  " mix(mix(th3(i + vec3(0, 0, 1)), th3(i + vec3(1, 0, 1)), f.x), mix(th3(i + vec3(0, 1, 1)), th3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }" +
  "float tpx(vec3 p) {\n#if __VERSION__ >= 300\nreturn max(length(fwidth(p)), 1e-4);\n#else\nreturn .02;\n#endif\n}";
function ttDetail(sh) { Object.assign(sh.uniforms, { uTT: TTU.t, uTRim: TTU.rim, uTStg: TTU.stg, uTAc: TTU.ac, uTHot: TTU.hot });
  sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vTOP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvTOP = position;");
  sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vTOP; uniform float uTT, uTRim, uTStg; uniform vec3 uTAc, uTHot;\n" + TT_GLSL)
    .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{ float pw = tpx(vTOP), em = max(vEm.r, max(vEm.g, vEm.b)), gl = smoothstep(.03, .15, em);" +
      /* its light lives: a slow shimmer through the glowing parts and fine veins of brighter light, faded before they are finer than a pixel */
      " float sh = tn3(vTOP * 2.3 + vec3(0., uTT * .25, 0.)) * .6 + tn3(vTOP * 5.1 - vec3(uTT * .4, 0., 0.)) * .4, vr = abs(tn3(vTOP * 3.4 + 2.) - .5), vw = clamp(pw * 9., .008, .05);" +
      " float vein = (1. - smoothstep(0., vw, vr)) * (1. - smoothstep(.04, .12, pw)); float st = uTStg, sp = 1. + st * .35;" +
      " totalEmissiveRadiance += vEm * gl * ((sh - .45) * .9 + vein * 1.4 + st * .45 * (.5 + .5 * sin(uTT * 2.6 * sp + sh * 6.)));" +
      /* the last stand: cracks of its hot colour opening across the whole body */
      " float ck = (1. - smoothstep(0., clamp(pw * 7., .01, .04), abs(tn3(vTOP * 1.7 + 7.) - .5))) * smoothstep(1.05, 1.9, st) * (1. - smoothstep(.05, .14, pw)) * (.6 + .4 * sin(uTT * 5. + vTOP.y * 3.));" +
      " totalEmissiveRadiance += uTHot * ck * 2.2;" +
      /* a rim of its own colour on the silhouette, swelling with each stage */
      " float ndv = saturate(abs(dot(normal, normalize(vViewPosition)))); totalEmissiveRadiance += uTAc * pow(1. - ndv, 3.5) * uTRim * (.7 + st * .35); }"); }
function ttMat(k) { if (!TTU.ac.value) { TTU.ac.value = new TH.Vector3(); TTU.hot.value = new TH.Vector3(); } const C = ttMat.C || (ttMat.C = {}); if (C[k]) return C[k]; const b0 = pnSculptMat(), m = b0.clone(), o = b0.userData.obc;
  m.onBeforeCompile = sh => { o(sh); ttDetail(sh); }; m.userData.obc = m.onBeforeCompile; m.customProgramCacheKey = () => "pntt"; m.envMapIntensity = .8; return C[k] = m; }
{ const b0 = pnPupBuild; pnPupBuild = k => { const g = b0(k); if (g && TT[k]) { const sm = pnSculptMat(), m = ttMat(k); g.traverse(o => { if (o.isMesh && o.material === sm) o.material = m; }); } return g; }; }
/* a sky in its own colours for its reflections (as Vespera's), built once per Titan per renderer */
function ttEnv(r, k) { const E = ttEnv.E || (ttEnv.E = new Map()); if (ttEnv.r !== r) { E.clear(); ttEnv.r = r; } if (E.has(k)) return E.get(k); let tex = null;
  try { const P = TT[k].sky, c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, `rgb(${P[2]})`); g.addColorStop(.5, "#06060c"); g.addColorStop(1, "#030306");
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512); x.globalAlpha = .25; x.fillStyle = `rgb(${P[2]})`; x.fillRect(0, 0, 1024, 512); x.globalAlpha = 1; let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) { const px = R() * 1024, py = 110 + R() * 300, rr = 40 + R() * 130, h = P[i % 4], rg = x.createRadialGradient(px, py, 0, px, py, rr); rg.addColorStop(0, `rgba(${h},.32)`); rg.addColorStop(1, `rgba(${h},0)`); x.fillStyle = rg; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
    for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(255,250,240,${.4 + R() * .6})`; x.fillRect(R() * 1024, R() * 512, 1 + (R() > .9), 1); }
    for (const [px, w] of [[260, 220], [700, 160]]) { const sg = x.createLinearGradient(px - w / 2, 0, px + w / 2, 0); sg.addColorStop(0, "rgba(255,250,240,0)"); sg.addColorStop(.5, "rgba(255,250,240,1)"); sg.addColorStop(1, "rgba(255,250,240,0)"); x.fillStyle = sg; x.fillRect(px - w / 2, 30, w, 34); }
    const t = new TH.CanvasTexture(c); t.mapping = TH.EquirectangularReflectionMapping; t.encoding = TH.sRGBEncoding; const pm = new TH.PMREMGenerator(r); tex = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose(); } catch (e) { tex = null; }
  E.set(k, tex); return tex; }
/* the fight's stage, eased: 0 the opening, 1 enraged from 36%, 2 the last stand from 68% */
function ttStage(T, b) { const end = (b && b.end) || 30; return clamp((T - end * .36) / 2.5, 0, 1) + clamp((T - end * .68) / 2.5, 0, 1); }
/* while a Titan is drawn live: its material's light, its sky, its lights dimmed and tinted, its stage; then back to calm for the map */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = PNR.r, C = TT[k]; if (!PNR.sc || !r) return l0(k, t, T, b); const st = b && b.end ? ttStage(T, b) : 0; PHDR.bk = .6 + st * .25;
    if (!C) return l0(k, t, T, b); const m = ttMat(k), E = ttEnv(r, k); if (!TTU.ac.value) { TTU.ac.value = new TH.Vector3(); TTU.hot.value = new TH.Vector3(); }
    TTU.ac.value.fromArray(C.ac); TTU.hot.value.fromArray(C.hot); TTU.t.value = performance.now() / 1000; TTU.rim.value = 1; TTU.stg.value = st; if (E) { m.envMap = E; m.envMapIntensity = 1.05; }
    const Ls = []; PNR.sc.traverse(l => { if (l.isDirectionalLight || l.isAmbientLight) { Ls.push([l, l.intensity, l.color.getHex()]); l.intensity *= l.isAmbientLight ? 1 : .55; l.color.lerp(new TH.Color().setRGB(C.ac[0], C.ac[1], C.ac[2]), .25); } });
    const ex = r.toneMappingExposure; r.toneMappingExposure = 1.2 * (C.ex || 1);
    try { return l0(k, t, T, b); } finally { for (const [l, i, c] of Ls) { l.intensity = i; l.color.setHex(c); } r.toneMappingExposure = ex; TTU.rim.value = 0; TTU.stg.value = 0; if (E) { m.envMap = null; m.envMapIntensity = .8; } } }; }
