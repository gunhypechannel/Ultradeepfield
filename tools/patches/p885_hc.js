/* ---------- v885 THE HOLLOW CHOIR, remastered (owner: "choir models need a major remaster and revision ... amazing and unique and
   unimaginably grand in scale, a force with ancient black ships that leave nothing in their wake") ----------
   One surface for every Choir hull: black obsidian glass with a violet-to-gold sheen where it turns from the light, and hairline gold
   fractures through it that pulse, slowly, along the ship. Parts that hang free turn, slowly. On the map the great ships are vast, each
   with a swarm of escorts round it for scale, a pool of darkness behind it that swallows the stars, and the moving ones leave a wake of
   black. */
const HC_TU = { value: 0 }; /* the Choir's own clock (seconds), kept by the map */
const HC_MSC = { hcspire: 3.2, hcanc: 1.7, hcfrag: 1.4, hcpat: 1.6, hcanom: 1.4, hcharv: 3, hcconv: 1.6, hccantor: 3.5, hceater: 4.6 }; /* how much larger than an ordinary beast each stands on the map */
const HC_VH = `uniform float uHT; uniform vec4 uSp; uniform float uSpA; varying vec3 vHP;
vec3 hcRot(vec3 p, float a) { float c = cos(a), s = sin(a); if (uSpA < .5) return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); if (uSpA < 1.5) return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z); }`;
const HC_FH = `uniform float uHT; uniform vec3 uVein; varying vec3 vHP;
float hcH(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float hcN(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hcH(i), hcH(i + vec3(1., 0., 0.)), f.x), mix(hcH(i + vec3(0., 1., 0.)), hcH(i + vec3(1., 1., 0.)), f.x), f.y), mix(mix(hcH(i + vec3(0., 0., 1.)), hcH(i + vec3(1., 0., 1.)), f.x), mix(hcH(i + vec3(0., 1., 1.)), hcH(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }`;
/* the fractures: the half-way contour of a noise field, kept to patches, a slow pulse running stern to bow; the sheen: violet into gold at the rim */
const HC_FB = `{ vec3 q = vHP * 2.1; float n = hcN(q) * .62 + hcN(q * 2.7 + 7.3) * .38; float v = 1. - smoothstep(0., .028, abs(n - .5)); v *= v * smoothstep(.32, .62, hcN(q * .55 + 3.1));
  float pl = .3 + .7 * pow(.5 + .5 * sin(uHT * .42 - vHP.x * .8 + vHP.y * .5 + vHP.z * .3), 4.);
  vec3 vd = normalize(vViewPosition); float fr = pow(1. - abs(dot(normalize(normal), vd)), 3.);
  vec3 shn = mix(vec3(.42, .26, .95), vec3(1., .76, .38), .5 + .5 * sin(fr * 6. + vHP.y * 1.7 + vHP.x * .5));
  totalEmissiveRadiance += vec3(1., .74, .36) * v * pl * uVein.x + shn * fr * uVein.y; }`;
function hcObc(U) { return sh => { sh.uniforms.uHT = HC_TU; sh.uniforms.uSp = U.sp; sh.uniforms.uSpA = U.spa; sh.uniforms.uVein = U.vein;
  sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + HC_VH).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nif (uSp.w != 0.) objectNormal = hcRot(objectNormal, uHT * uSp.w);")
    .replace("#include <begin_vertex>", "#include <begin_vertex>\nvHP = position; if (uSp.w != 0.) transformed = hcRot(transformed - uSp.xyz, uHT * uSp.w) + uSp.xyz;");
  sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + HC_FH).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + HC_FB); }; }
function hcFxMat(m, vein, sheen) { const U = { sp: { value: new TH.Vector4(0, 0, 0, 0) }, spa: { value: 0 }, vein: { value: new TH.Vector3(vein, sheen, 0) } }; m.userData.hcU = U; m.userData.obc = m.onBeforeCompile = hcObc(U); return m; }
function hcFx(C) { C.glass.emissiveMap = null; C.glass.emissive.set(0x000000); C.glass.envMapIntensity = .75; C.glass.roughness = .14; hcFxMat(C.glass, 1.15, .6); hcFxMat(C.bone, .28, .22); hcFxMat(C.silver, .14, .42);
  for (const k of ["gold", "goldS", "uv"]) hcFxMat(C[k], 0, 0); }
/* a part that turns: its own copy of the material, the axis (0 x, 1 y, 2 z) through a point, radians a second */
const HC_SPC = new Map();
function hcSpinM(base, a, p, w) { const key = base.uuid + "|" + a + "|" + p.map(v => v.toFixed(3)).join() + "|" + w.toFixed(4); if (HC_SPC.has(key)) return HC_SPC.get(key);
  const m = base.clone(), U = { sp: { value: new TH.Vector4(p[0], p[1], p[2], w) }, spa: { value: a }, vein: base.userData.hcU ? base.userData.hcU.vein : { value: new TH.Vector3() } };
  m.userData.hcU = U; m.userData.hcSpin = { base, a, p, w }; m.userData.obc = m.onBeforeCompile = hcObc(U); HC_SPC.set(key, m); return m; }
/* bake the part into the model's frame (so it turns about the same point whether merged for the map or drawn as is in battle) */
function hcSpin(mesh, a, px, py, pz, w) { mesh.updateMatrix(); mesh.geometry = mesh.geometry.clone(); mesh.geometry.applyMatrix4(mesh.matrix); mesh.position.set(0, 0, 0); mesh.rotation.set(0, 0, 0); mesh.scale.set(1, 1, 1);
  mesh.material = hcSpinM(mesh.material, a, [px, py, pz], w); return mesh; }
/* a model placed inside another (scouts round a Reaver, the Weaver at the head of a convoy): its turning parts turn about their new place */
function hcRepivot(c) { c.updateMatrix(); c.traverse(m => { const s = m.material && m.material.userData && m.material.userData.hcSpin; if (!s) return; const v = new TH.Vector3(s.p[0], s.p[1], s.p[2]).applyMatrix4(c.matrix); m.material = hcSpinM(s.base, s.a, [v.x, v.y, v.z], s.w); }); }
/* ---------- on the map: darkness behind every Choir ship, escorts round the great ones, a black wake behind the moving ones ---------- */
let HC_DM = null;
function hcDressMats() { if (HC_DM) return HC_DM; const px = { value: 800 };
  const voidM = new TH.ShaderMaterial({ uniforms: { uR: { value: 1 } }, transparent: true, depthWrite: false,
    vertexShader: "uniform float uR; varying vec2 vU; void main() { vU = position.xy; vec4 mv = modelViewMatrix * vec4(0., 0., 0., 1.); float s = length(modelMatrix[0].xyz); mv.xy += position.xy * uR * s; mv.z -= uR * s * .85; gl_Position = projectionMatrix * mv; }",
    fragmentShader: "varying vec2 vU; void main() { float d = length(vU); if (d > 1.) discard; float a = smoothstep(1., .25, d); gl_FragColor = vec4(0., 0., 0., a * .82); }" });
  const swarmM = new TH.ShaderMaterial({ uniforms: { uT: HC_TU, uPx: px }, transparent: true, depthWrite: false,
    vertexShader: "uniform float uT, uPx; attribute vec4 aO; varying float vA; void main() { float a = aO.y + uT * aO.z; vec3 p = vec3(cos(a) * aO.x, position.y + sin(uT * .3 + aO.y * 3.) * .15 * aO.x, sin(a) * aO.x); vec4 mv = modelViewMatrix * vec4(p, 1.); vA = aO.w; gl_PointSize = clamp(uPx * aO.w * length(modelMatrix[0].xyz) / -mv.z, 2.5, 30.); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "varying float vA; void main() { vec2 q = gl_PointCoord - .5; float o = length(q), i = length(q - vec2(.16, 0.)); float c = step(o, .42) * step(.3, i); if (c < .5) discard; float rim = smoothstep(.3, .38, i) * step(o, .42); gl_FragColor = vec4(mix(vec3(.01), vec3(1., .8, .45), rim * .8), 1.); }" });
  const wakeM = new TH.ShaderMaterial({ uniforms: { uT: HC_TU, uPx: px }, transparent: true, depthWrite: false,
    vertexShader: "uniform float uT, uPx; attribute vec4 aW; varying float vA; varying float vG; void main() { float u = fract(aW.x + uT * .06); vec3 p = vec3(-aW.w * (.3 + u * 3.2), aW.y * (.2 + u) * aW.w * .5, aW.z * (.2 + u) * aW.w * .5); vec4 mv = modelViewMatrix * vec4(p, 1.); vA = (1. - u) * smoothstep(0., .08, u); vG = step(.93, fract(aW.x * 37.)); gl_PointSize = clamp(uPx * aW.w * length(modelMatrix[0].xyz) * (.6 + u * 1.6) / -mv.z, 2., 90.); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "varying float vA; varying float vG; void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; float f = smoothstep(.5, 0., d); gl_FragColor = vG > .5 ? vec4(vec3(1., .75, .4) * f * 2., f * vA * .7) : vec4(0., 0., 0., f * vA * .55); }" });
  return HC_DM = { voidM, swarmM, wakeM, px }; }
function hcDress(g, k) { try { const M = hcDressMats(), bb = new TH.Box3().setFromObject(g), sp = bb.getBoundingSphere(new TH.Sphere()), R = Math.max(.8, sp.radius);
    const v = new TH.Mesh(new TH.PlaneGeometry(2, 2), M.voidM.clone()); v.material.uniforms.uR.value = R * 1.25; v.position.copy(sp.center); v.frustumCulled = false; v.userData.sculpt = 1; v.renderOrder = -1; g.add(v); /* darkness behind it: the stars there are simply gone */
    const n = { hcspire: 28, hcharv: 22, hccantor: 34, hceater: 40 }[k] || 0;
    if (n) { const P = new Float32Array(n * 3), O = new Float32Array(n * 4), r = rnd(hash("sw" + k)); for (let i = 0; i < n; i++) { P[i * 3 + 1] = sp.center.y + (r() - .5) * R * .9; O[i * 4] = R * (1.05 + r() * .7); O[i * 4 + 1] = r() * TAU; O[i * 4 + 2] = (r() < .5 ? -1 : 1) * (.02 + r() * .05); O[i * 4 + 3] = R * (.04 + r() * .04); }
      const sg = new TH.BufferGeometry(); sg.setAttribute("position", new TH.BufferAttribute(P, 3)); sg.setAttribute("aO", new TH.BufferAttribute(O, 4)); const s = new TH.Points(sg, M.swarmM); s.frustumCulled = false; s.renderOrder = 5; g.add(s); } /* escorts, each the size of a cruiser, circling it */
    if (k === "hcpat" || k === "hcconv") { const m = 70, A = new Float32Array(m * 4), P = new Float32Array(m * 3), r = rnd(hash("wk" + k)); for (let i = 0; i < m; i++) { A[i * 4] = r(); A[i * 4 + 1] = r() * 2 - 1; A[i * 4 + 2] = r() * 2 - 1; A[i * 4 + 3] = R; }
      const wg = new TH.BufferGeometry(); wg.setAttribute("position", new TH.BufferAttribute(P, 3)); wg.setAttribute("aW", new TH.BufferAttribute(A, 4)); const w = new TH.Points(wg, M.wakeM); w.frustumCulled = false; w.renderOrder = 4; g.add(w); } /* a wake of black, with the odd ember of stolen light dying in it */
  } catch (e) {} return g; }
