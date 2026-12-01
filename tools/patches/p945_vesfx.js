/* ---------- v945 Vespera drawn clean and in HDR (owner: "Clean him up, he looks super grainy and pixelly what can we do to make him have
   sharp crisp popping details with stunning visuals and HDR") ----------
   The grain came from the model itself: plate seams carved all over the chrome (a cobbled look that shimmers when small), and her
   glass's nebula, stars and veins baked into the mesh's corners, so they could only be as fine as the mesh (blotches and a grid of
   dots). Now the chrome is sculpted smooth and polished, and the glass is drawn per pixel: a deep nebula, crisp stars and thin veins
   of light, all sized to the pixel so they never shimmer. And she is rendered in HDR: the scene goes to a high-range buffer (kept
   anti-aliased), the brightest light blooms out of it, a little sharpening brings the edges forward, and it is tone mapped at the end. */
const VES_GLSL = "float vh3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }" +
  "float vn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(vh3(i), vh3(i + vec3(1, 0, 0)), f.x), mix(vh3(i + vec3(0, 1, 0)), vh3(i + vec3(1, 1, 0)), f.x), f.y)," +
  " mix(mix(vh3(i + vec3(0, 0, 1)), vh3(i + vec3(1, 0, 1)), f.x), mix(vh3(i + vec3(0, 1, 1)), vh3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }" +
  "float vfb(vec3 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn3(p); p = p * 2.07 + 1.7; a *= .5; } return s; }" +
  "float vpx(vec3 p) {\n#if __VERSION__ >= 300\nreturn max(length(fwidth(p)), 1e-4);\n#else\nreturn .02;\n#endif\n}";
/* the per-pixel look, added to any of her materials: glass where the baked metalness is low (but not the burning heart and sockets),
   polished chrome where it is high */
function vesDetail(sh) { sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP = position;");
  sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOP; uniform float uVT2;\n" + VES_GLSL)
    .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{ float gm = smoothstep(.04, .1, vRM.y) * (1. - smoothstep(.35, .55, vRM.y)), cm = smoothstep(.75, .95, vRM.y), pw = vpx(vOP);" +
      /* glass: a deep nebula with brighter arms, thin veins of light and crisp stars, each faded out before it is finer than a pixel */
      "if (gm > 0.) { vec3 q = vOP * 1.5; float nb = vfb(q + vec3(0., 0., uVT2 * .02)), arm = smoothstep(.45, .8, vfb(q * .6 + 3.1));" +
      " vec3 neb = mix(vec3(.05, .01, .22), vec3(.42, .12, 1.), nb * nb * 1.6) + vec3(.9, .35, 1.) * arm * .35;" +
      " float vr = abs(vn3(vOP * 2.2 + 5.) - .5), vw = clamp(pw * 9., .006, .05), vein = (1. - smoothstep(0., vw, vr)) * smoothstep(.3, .6, vn3(vOP * .9 + 9.)) * (1. - smoothstep(.04, .12, pw));" +
      " vec3 sc = vOP * 9.; vec3 ci = floor(sc); vec3 sp = vec3(vh3(ci), vh3(ci + 7.1), vh3(ci + 13.7)); float sd = length(fract(sc) - sp) / 9., sr = max(.006, pw * 1.2), lit = step(.82, vh3(ci + 3.3));" +
      " float star = lit * (1. - smoothstep(sr * .3, sr, sd)) * (.6 + .4 * sin(uVT2 * (1.5 + 3. * vh3(ci + 1.9)) + vh3(ci) * 30.)) * (1. - smoothstep(.03, .09, pw));" +
      " diffuseColor.rgb *= mix(1., .45, gm); totalEmissiveRadiance += gm * (neb * .55 + vec3(.85, .65, 1.) * vein * 1.6 + vec3(1., .92, 1.) * star * 3.); }" +
      /* chrome: a cool violet sheen at the grazing edges, like the painting's reflections */
      "if (cm > 0.) { diffuseColor.rgb *= mix(1., .72, cm) * vec3(.94, .95, 1.06); float fr = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.); totalEmissiveRadiance += cm * vec3(.42, .26, 1.) * fr * .55; } }");
  sh.uniforms.uVT2 = VES_U.t; }
{ const m0 = vesMemMat; vesMemMat = ghost => { const had = vesMemMat[ghost ? "G" : "M"], m = m0(ghost); if (!had && !m.userData.v945) { m.userData.v945 = 1; const o = m.onBeforeCompile; m.onBeforeCompile = sh => { o(sh); vesDetail(sh); }; m.userData.obc = m.onBeforeCompile; const k = m.customProgramCacheKey; m.customProgramCacheKey = () => k() + "d"; } return m; }; }
{ const c0 = vesChromeMat; vesChromeMat = () => { const had = vesChromeMat.M, m = c0(); if (!had && !m.userData.v945) { m.userData.v945 = 1; const o = m.onBeforeCompile; m.onBeforeCompile = sh => { o(sh); vesDetail(sh); }; m.userData.obc = m.onBeforeCompile; m.customProgramCacheKey = () => "veschromed"; m.envMapIntensity = .95; } return m; }; }
/* ---- HDR: the scene into a high-range buffer, bloom, a touch of sharpening, ACES tone mapping at the end ---- */
const PHDR = { on: 0 };
function pnHdrInit(r) { if (PHDR.ok !== undefined) return PHDR.ok; PHDR.ok = false;
  try { const gl2 = r.capabilities.isWebGL2, hf = gl2 || r.extensions.get("OES_texture_half_float"), type = hf ? TH.HalfFloatType : TH.UnsignedByteType, o = { type, depthBuffer: true, minFilter: TH.LinearFilter, magFilter: TH.LinearFilter };
    PHDR.A = gl2 && TH.WebGLMultisampleRenderTarget ? new TH.WebGLMultisampleRenderTarget(2, 2, o) : new TH.WebGLRenderTarget(2, 2, o); if (PHDR.A.samples !== undefined) PHDR.A.samples = 4;
    const ob = { type, depthBuffer: false, minFilter: TH.LinearFilter, magFilter: TH.LinearFilter }; PHDR.B = new TH.WebGLRenderTarget(2, 2, ob); PHDR.C = new TH.WebGLRenderTarget(2, 2, ob);
    const vs = "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0., 1.); }", mk = fs => new TH.ShaderMaterial({ uniforms: { tA: { value: null }, tB: { value: null }, px: { value: new TH.Vector2() }, ex: { value: 1 }, bk: { value: .6 } }, vertexShader: vs, fragmentShader: fs, depthTest: false, depthWrite: false, transparent: true, blending: TH.NoBlending, toneMapped: false });
    /* bright pass, at a quarter size: only light above white blooms; faint additive glows (the vortex, auras) stay as they are */
    PHDR.bright = mk("uniform sampler2D tA; uniform vec2 px; uniform float ex; varying vec2 vU; void main() { vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 1 || i == 3 ? 1. : -1., i > 1 ? 1. : -1.) * px; c += texture2D(tA, vU + o).rgb; } c *= .25 * ex;" +
      " float l = max(c.r, max(c.g, c.b)), k = smoothstep(1.05, 2.2, l); gl_FragColor = vec4(c * k, 1.); }");
    PHDR.blur = mk("uniform sampler2D tA; uniform vec2 px; varying vec2 vU; void main() { vec3 c = texture2D(tA, vU).rgb * .227; c += (texture2D(tA, vU + px * 1.385).rgb + texture2D(tA, vU - px * 1.385).rgb) * .316; c += (texture2D(tA, vU + px * 3.23).rgb + texture2D(tA, vU - px * 3.23).rgb) * .07; gl_FragColor = vec4(c, 1.); }");
    /* the composite: sharpen (a gentle unsharp mask), add the bloom, ACES, sRGB; written premultiplied, the bloom lighting the clear air */
    PHDR.comp = mk("uniform sampler2D tA, tB; uniform vec2 px; uniform float ex, bk; varying vec2 vU; vec3 aces(vec3 c) { c *= ex / .6; mat3 i = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777); mat3 o = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602);" +
      " c = i * c; vec3 a = c * (c + .0245786) - .000090537, b = c * (.983729 * c + .4329510) + .238081; return clamp(o * (a / b), 0., 1.); } vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }" +
      " void main() { vec4 a = texture2D(tA, vU); vec4 n = (texture2D(tA, vU + vec2(px.x, 0.)) + texture2D(tA, vU - vec2(px.x, 0.)) + texture2D(tA, vU + vec2(0., px.y)) + texture2D(tA, vU - vec2(0., px.y))) * .25;" +
      " a = max(a + (a - n) * .45, 0.); float al = clamp(a.a, 0., 1.); vec3 t = srgb(aces(a.rgb)); vec3 bl = srgb(aces(texture2D(tB, vU).rgb * bk)); vec3 o = t + bl * (1. - al * .5);" +
      " gl_FragColor = vec4(min(o, vec3(1.)), clamp(al + max(bl.r, max(bl.g, bl.b)), 0., 1.)); }");
    PHDR.q = new TH.Mesh(new TH.PlaneGeometry(2, 2), PHDR.comp); PHDR.q.frustumCulled = false; PHDR.sc = new TH.Scene(); PHDR.sc.add(PHDR.q); PHDR.cam = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1); PHDR.ok = true;
  } catch (e) { console.warn("hdr", e && e.message); } return PHDR.ok; }
function pnHdrRender(r, sc, cam, R0) { const v = r.getDrawingBufferSize(new TH.Vector2()), W = v.x, H = v.y, w = Math.max(2, W >> 2), h = Math.max(2, H >> 2);
  if (PHDR.A.width !== W || PHDR.A.height !== H) PHDR.A.setSize(W, H); if (PHDR.B.width !== w || PHDR.B.height !== h) { PHDR.B.setSize(w, h); PHDR.C.setSize(w, h); }
  const ex = r.toneMappingExposure, pass = (m, src, dst) => { PHDR.q.material = m; m.uniforms.tA.value = src; r.setRenderTarget(dst); R0(PHDR.sc, PHDR.cam); };
  const tm = r.toneMapping; r.toneMapping = TH.NoToneMapping; r.setRenderTarget(PHDR.A); r.clear(); const vu = PNR.vtx && PNR.vtx.visible && PNR.vtx.material.uniforms.uI, v0 = vu ? vu.value : 0; if (vu) vu.value = v0 * .5; /* the vortex was tuned for a picture without bloom */
  try { R0(sc, cam); } finally { r.toneMapping = tm; if (vu) vu.value = v0; }
  PHDR.bright.uniforms.px.value.set(1 / W, 1 / H); PHDR.bright.uniforms.ex.value = ex; pass(PHDR.bright, PHDR.A.texture, PHDR.B);
  for (let i = 0; i < 2; i++) { PHDR.blur.uniforms.px.value.set((1 + i) / w, 0); pass(PHDR.blur, PHDR.B.texture, PHDR.C); PHDR.blur.uniforms.px.value.set(0, (1 + i) / h); pass(PHDR.blur, PHDR.C.texture, PHDR.B); }
  const c = PHDR.comp.uniforms; c.tB.value = PHDR.B.texture; c.px.value.set(1 / W, 1 / H); c.ex.value = ex; c.bk.value = PHDR.bk || .6; r.setRenderTarget(null); r.clear(); pass(PHDR.comp, PHDR.A.texture, null); }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const r = PNR.r, on = k === "pn_ves"; if (!r || !on || !pnHdrInit(r)) return l0(k, t, T, b);
    const R0 = r.render; r.render = function (sc, cam) { if (sc === PNR.sc) { r.render = R0; try { pnHdrRender(r, sc, cam, (s, c) => R0.call(r, s, c)); } catch (e) { r.setRenderTarget(null); R0.call(r, sc, cam); } return; } return R0.call(r, sc, cam); };
    try { return l0(k, t, T, b); } finally { r.render = R0; } }; }
