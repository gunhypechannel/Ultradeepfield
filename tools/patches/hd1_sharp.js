/* ---------- v1321 SHARP FLAGSHIP (owner, looking at v1320's clean set effects: "the flagship still look a touch messy, can we clean them up
   to look sharper and even cleaner and higher resolution. All the effects and etc should be clean and not fuzzy or grainy highly dynamic").
   What was soft or grainy, and what changed (every capability, look, tier, blend, signature, weak-device fallback is kept):
   - Resolution: the Locker's turning flagship, its gun overlay and the Flagship tab / Set Book hero effect canvas were drawn at a 2x
     backing store on every screen, so a 2.625x phone stretched them 1.31x. They now render at the screen's own density (strong Android
     phones up to 2.75x, other phones and iPhones 2.5x, weak / memory-tier / GPU-safe devices 2x, computers up to 2.5x), inside a pixel
     budget (2.4 MP phones, 2 MP iPhones, 4.2 MP computers), and a frame-time governor steps back toward the old 2x if a device can't keep up.
   - The clean pass' rim: v1320 traced a soft fringe up to ~13 px wide (a 5x-radius outer glow) and also traced the engines' additive glow
     haze because it took any alpha as hull. The hull is now the solid coverage only, the rim is a 1-1.3 device-pixel edge with a short
     tight glow (about 4 px), the seams come from a 1.5 px gradient kept away from the rim (no per-pixel speckle), and the
     height above the hull that shapes flames, smoke, steam and storms is read in 10 steps instead of 5 (its 5 bands showed as stair edges).
   - Grain: the element's sparkle dots were 1-2 px specks on a dense grid (they read as noise); now fewer, each a crisp disc of at least
     ~3 px. The flagship portrait's bloom (a 1/4 and a 1/14 size blurred copy added back over the hull) is now one tight half-size glow.
   - Filtering: the ship picture the pass reads is mip-mapped (it was sampled 2.8-3.9x minified without mips, which aliased the rim and
     seams), the battle draws the flagship from a high-quality mip of its 1024 px portrait (it squeezed it 3.9x with low-quality smoothing
     every frame), the hull's textures take full anisotropic filtering, and every 2D scaling of the hull and its tint uses high quality.
   - The galaxy map's rim skin draws its plate lines with screen-space anti-aliasing (they shimmered).
   - Dynamic, clean motion: a slow light sweep travels along the hull's seams and rim (two bands, out of phase), and the Locker's flagship
     gets real engine plumes in 3D (a hot core and a long tapered plume per nozzle, hidden by the hull where it should be, a slow
     clean flicker, streaks running aft); the soft engine glow sprites are smaller. The Locker hull is lit a little brighter so its own
     paint and plating read (exposure .72 -> .84; no wash, no tint).
   - The fleet's set edges hug the solid hull (the glow haze was part of their silhouette) and turn with each banking hull (they lay flat
     beside it); the hero pictures are encoded at WebP .97 instead of .85 (block noise).
   Cost: on a 2.625x phone the Locker draws 1.72x the pixels (1008x1795 instead of 768x1368); 2x and 1x screens draw what they did.
   The Locker frame copy no longer keeps a CPU-side buffer. */
const HD = { k: 1, gov: 1, ema: 0, slowN: 0, lx: .84, fa: false, bc: null, pm: null, pmC: null, stat: { dp: 0, lkMs: 0, px: 0 } };
/* the backing-store density for the flagship's canvases */
function hdCap() { let cap = 2.5; try { if (MOBILE) cap = STRONG() && !IOS ? 2.75 : 2.5; if (WEAK || G.glSafe || (typeof MEMT !== "undefined" && MEMT >= 1)) cap = 2; } catch (e) {} return cap; }
function hdDp() { const d = window.devicePixelRatio || 1, c = Math.min(d, hdCap()), f = Math.min(d, 2); return Math.max(1, Math.max(f, c * HD.k)); }
/* the Locker canvas also keeps inside a pixel budget */
function hdLkDp(w, h) { const dp0 = hdDp(), bud = IOS ? 2e6 : MOBILE ? 2.4e6 : 4.2e6, px = w * h * dp0 * dp0; return px > bud ? Math.max(1, dp0 * Math.sqrt(bud / px)) : dp0; }

/* ---------- the clean pass, sharpened: solid coverage, a 1-1.3 px rim, a ~4 px glow, clean seams, light sweeps ---------- */
const HD_DOTS = "float dots(vec2 p, float sc, float th, float rad) { sc *= .55; vec2 g = p * sc, i = floor(g), f = fract(g) - .5 + (h22(i) - .5) * .4; float rr = max(rad, 1.45 * gW * sc); return step(min(.985, th + .04), h21(i)) * ln(max(0., length(f) - rr), gW * sc); }";
const HD_MAIN = `
float hdC(float a) { return smoothstep(.42, .86, a); }
float C(vec2 o) { return hdC(A(o)); }
float Lu(vec2 o) { vec4 c = texture2D(uArt, vA + o * uDU); return dot(c.rgb, vec3(.3, .59, .11)); }
void hdMain() {
  vA = vUv * uAM.xy + uAM.zw; gP = uP0 + vUv.x * uPX + vUv.y * uPY; gW = uPxP;
  vec4 c0 = texture2D(uArt, vA); float a0 = hdC(c0.a * inb(vA)), r = clamp(uRimPx * .75, 1., 1.3), rc = r * 4.;
  float far = max(max(C(vec2(rc, 0.)), C(vec2(-rc, 0.))), max(C(vec2(0., rc)), C(vec2(0., -rc)))); far = max(far, max(C(vec2(0., -uReach * .5)), C(vec2(0., -uReach))));
  if (a0 < .004 && far < .004 && uFa != 11. && uFh != 11. && uFb != 11. && uEcho.z <= 0.) { gl_FragColor = vec4(0.); return; }
  float mn = 1., mi = 1., m1 = 0., m2 = 0.;
  for (int i = 0; i < 8; i++) { float an = float(i) * .7854; vec2 d = vec2(cos(an), sin(an)); mn = min(mn, C(d * r)); mi = min(mi, C(d * r * 2.6)); m1 = max(m1, C(d * r * 1.7)); m2 = max(m2, C(d * r * 3.)); }
  gH = a0; gRim = a0 * (1. - mn); gOut = (1. - a0) * (m1 * .6 + m2 * .22);
  float l0 = dot(c0.rgb, vec3(.3, .59, .11)), gx = Lu(vec2(1.5, 0.)) - Lu(vec2(-1.5, 0.)), gy = Lu(vec2(0., 1.5)) - Lu(vec2(0., -1.5));
  gSeam = smoothstep(.1, .26, length(vec2(gx, gy))) * a0 * mi; gHot = smoothstep(.74, .97, l0 / max(c0.a, .01)) * a0 * mi;
  float up = 0.; for (int k = 1; k <= 10; k++) { float fk = float(k); up = max(up, C(vec2(0., -uReach * fk / 10.)) * (1. - (fk - 1.) / 10.)); } gUp = up * (1. - a0);
  /* two slow light sweeps travelling along the hull, out of phase: they light the seams and run along the rim */
  float s1 = mod(uT * .1, 4.2) - 2.1, b1 = exp(-pow((gP.x - s1) * 6.5, 2.)), s2 = mod(uT * .1 + 2.1, 4.2) - 2.1, b2 = exp(-pow((gP.x - s2) * 6.5, 2.));
  vec3 rimC = mix(uA2, uA3, .45), col = rimC * gRim * (.95 + .45 * (b1 + b2)) + uA1 * gOut * .42 + uA3 * gHot * .14 + mix(uA2, uA3, .7) * gSeam * (.1 + .8 * b1);
`;
const HD_FS = (() => { try { const g = CFX_GLSL, i = g.indexOf("void clMain() {"), j = g.indexOf("  if (uRimOnly < .5) {"); if (i < 0 || j < i) return null;
  const head = g.slice(0, i).replace(/float dots\(vec2 p[^\n]*/, HD_DOTS); if (head.indexOf("sc *= .55") < 0) return null;
  return head + HD_MAIN + g.slice(j) + "\nvoid main() { hdMain(); }"; } catch (e) { return null; } })();
if (HD_FS) { const m0 = clMat; clMat = function () { if (CFX.mat) return CFX.mat; const m = m0.apply(this, arguments); m.fragmentShader = HD_FS; m.needsUpdate = true; return m; }; }
/* the ship picture the pass reads: mip-mapped, so a 1024 px portrait read at 300-400 px doesn't alias */
clArtTex = function (art) { const w = art.naturalWidth || art.width, h = art.naturalHeight || art.height; if (!w || !h) return null; const key = art, vk = w + "x" + h + (art.sgStamp || ""); let o = CFX.tex.get(key);
  if (o && o.vk === vk) { CFX.tex.delete(key); CFX.tex.set(key, o); return o.t; } if (o) try { o.t.dispose(); } catch (e) {} const t = art.getContext ? new TH.CanvasTexture(art) : new TH.Texture(art);
  t.minFilter = TH.LinearMipmapLinearFilter; t.magFilter = TH.LinearFilter; t.generateMipmaps = true; t.premultiplyAlpha = true; t.needsUpdate = true;
  CFX.tex.delete(key); CFX.tex.set(key, { t, vk }); while (CFX.tex.size > 12) { const k0 = CFX.tex.keys().next().value; try { CFX.tex.get(k0).t.dispose(); } catch (e) {} CFX.tex.delete(k0); } return t; };
/* every 2D scaling of the hull, its tint and the pass' output is high quality; the motifs' line widths follow the canvas density */
{ const d0 = sfxDraw2; sfxDraw2 = function (ctx) { let q0 = null; try { q0 = ctx.imageSmoothingQuality; ctx.imageSmoothingQuality = "high"; } catch (e) {} try { return d0.apply(this, arguments); } finally { try { if (q0) ctx.imageSmoothingQuality = q0; } catch (e) {} } }; }

/* ---------- the battle: the flagship from a high-quality mip of its portrait; its fuzzy halo lower while a set's rim edges it ---------- */
function hdFlagDraw(ctx, art, L0) { let q0 = null; try { q0 = ctx.imageSmoothingQuality; ctx.imageSmoothingQuality = "high"; } catch (e) {} let a = art; try { const m = ctx.getTransform(), s = Math.hypot(m.a, m.b) || 1; a = sprMip(art, L0 * 2 * s); } catch (e) {}
  ctx.drawImage(a, -L0, -L0 / 2, L0 * 2, L0); try { if (q0) ctx.imageSmoothingQuality = q0; } catch (e) {} }

/* ---------- the fleet in the set's look: the edge hugs the solid hull. v1320 took the picture's alpha as the silhouette, so the engines'
   glow haze became part of it and the edge traced stepped blobs round each squadron; the silhouette is now the solid coverage only,
   at 320 px (256 on weak devices) ---------- */
s3Spr = function (art, D) { const key = (art.src || "") + (art.__s3id || (art.__s3id = "a" + (++S3.id))) + D.a.k + (D.hy >= 0 ? D.hy : D.b ? D.b.k : "") + "h"; let o = S3.spr.get(key); if (o) return o; if (S3.bud <= 0) return null; S3.bud--;
  if (S3.spr.size > 40) { const k0 = S3.spr.keys().next().value, o0 = S3.spr.get(k0); S3.spr.delete(k0); try { o0.tn.width = o0.ed.width = 0; } catch (e) {} }
  const A = D.a, fam = s3Fam(D), W = WEAK ? 256 : 320, H = W / 2, kk = W / 256, mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const sil = mk(), sx = sil.getContext("2d", { willReadFrequently: true }); sx.imageSmoothingQuality = "high"; sx.drawImage(art, 0, 0, W, H);
  try { const id = sx.getImageData(0, 0, W, H), p = id.data; for (let i = 0; i < p.length; i += 4) { const t = Math.min(1, Math.max(0, (p[i + 3] / 255 - .42) / .44)); p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = t * t * (3 - 2 * t) * 255; } sx.putImageData(id, 0, 0); }
  catch (e) { sx.globalCompositeOperation = "source-in"; sx.fillStyle = "#fff"; sx.fillRect(0, 0, W, H); }
  const tn = mk(), tx = tn.getContext("2d"); tx.drawImage(sil, 0, 0); tx.globalCompositeOperation = "source-in"; tx.fillStyle = A.col; tx.fillRect(0, 0, W, H);
  const ed = mk(), ex = ed.getContext("2d"); for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283; ex.drawImage(sil, Math.cos(an) * 1.5 * kk, Math.sin(an) * 1.5 * kk, W, H); } ex.globalAlpha = .3; for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283 + .4; ex.drawImage(sil, Math.cos(an) * 2.8 * kk, Math.sin(an) * 2.8 * kk, W, H); }
  ex.globalAlpha = 1; ex.globalCompositeOperation = "destination-out"; ex.drawImage(sil, 0, 0, W, H); ex.globalCompositeOperation = "source-in"; const g2 = ex.createLinearGradient(0, 0, W, 0); g2.addColorStop(0, A.c2); g2.addColorStop(.6, A.c3); g2.addColorStop(1, D.b ? D.b.c2 : A.c2); ex.fillStyle = g2; ex.fillRect(0, 0, W, H);
  const up = /^(flame|magma|smoke|steam|storm|aurora|spore|obsidian)$/.test(fam), aft = fam === "sand" || fam === "tide"; if (up || aft) { ex.globalCompositeOperation = "destination-in"; const g3 = up ? ex.createLinearGradient(0, 0, 0, H) : ex.createLinearGradient(0, 0, W, 0); g3.addColorStop(0, "rgba(0,0,0,1)"); g3.addColorStop(.62, "rgba(0,0,0,.6)"); g3.addColorStop(1, "rgba(0,0,0,.3)"); ex.fillStyle = g3; ex.fillRect(0, 0, W, H); }
  sil.width = sil.height = 0; o = { tn, ed }; S3.spr.set(key, o); return o; };
S3.spr.clear();

/* ---------- the flagship portrait (battle, hero, Set Book): one tight glow instead of two wide blurred copies ---------- */
{ const s0 = shipArt; shipArt = function (k) { const p = HD.fa; HD.fa = k === "flagship"; try { return s0.apply(this, arguments); } finally { HD.fa = p; } }; }
{ const b0 = hdrBloom; hdrBloom = function (x, W, H, exposure, strength) { if (!HD.fa) return b0.apply(this, arguments); const S = studio(), ex = S.renderer.toneMappingExposure;
    S.renderer.toneMappingExposure = exposure * .05; S.renderer.render(S.scene, S.camera); S.renderer.toneMappingExposure = ex; const c = HD.bc || (HD.bc = document.createElement("canvas"));
    c.width = Math.max(8, Math.round(W / 2)); c.height = Math.max(4, Math.round(H / 2)); const cx = c.getContext("2d"); cx.globalCompositeOperation = "source-over"; cx.clearRect(0, 0, c.width, c.height); cx.imageSmoothingQuality = "high"; cx.drawImage(S.cv, 0, 0, c.width, c.height);
    cx.globalCompositeOperation = "multiply"; cx.drawImage(c, 0, 0); cx.drawImage(c, 0, 0); cx.drawImage(c, 0, 0); x.save(); x.globalCompositeOperation = "lighter"; x.globalAlpha = .62 * (strength || 1); x.imageSmoothingQuality = "high"; x.drawImage(c, 0, 0, W, H); x.restore();
    c.width = c.height = 1; }; }

/* ---------- the Locker's flagship: native density, full anisotropic hull textures, smaller glow sprites, 3D engine plumes ---------- */
const HD_PVS = "varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }";
const HD_PFS = `uniform vec3 uC; uniform float uA, uT, uCore; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() { float s = abs(dot(normalize(vN), normalize(vV))), len = 1. - vUv.y, e = smoothstep(.04, .5, s), st = .84 + .16 * sin(vUv.y * 26. - uT * 2.6 + vUv.x * 12.566);
  float a = e * pow(len, uCore > .5 ? 1.7 : 1.25) * uA * st * (uCore > .5 ? 1. : .55); vec3 c = mix(uC, vec3(1.), uCore > .5 ? .42 * len : .12 * len * s);
  gl_FragColor = vec4(c * a, a * .3); }`;
function hdPlumeMat(core) { const k = core ? "pc" : "po"; if (HD[k]) return HD[k]; return (HD[k] = new TH.ShaderMaterial({ uniforms: { uC: { value: new TH.Color(1, 1, 1) }, uA: { value: 1 }, uT: { value: 0 }, uCore: { value: core ? 1 : 0 } },
  vertexShader: HD_PVS, fragmentShader: HD_PFS, transparent: true, depthWrite: false, depthTest: true, side: TH.DoubleSide, blending: TH.CustomBlending, blendEquation: TH.AddEquation,
  blendSrc: TH.OneFactor, blendDst: TH.OneFactor, blendSrcAlpha: TH.OneFactor, blendDstAlpha: TH.OneFactor })); }
function hdPrep(L) { if (!L || L.hd) return; L.hd = 1; const S = studio(); let an = 8; try { an = S.renderer.capabilities.getMaxAnisotropy() || 8; } catch (e) {} const seen = new Set();
  L.ship.traverse(o => { if (o.isSprite && o.material && o.material.map) { const m = o.material.map; if (m === S.glowT) o.scale.multiplyScalar(.55); else if (m === S.glowW) { o.scale.multiplyScalar(.7); o.material.opacity *= .8; } }
    if (o.isMesh && o.material) for (const mt of (Array.isArray(o.material) ? o.material : [o.material])) for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "bumpMap"]) { const t = mt[k]; if (t && !seen.has(t)) { seen.add(t); if (t.anisotropy < an) { t.anisotropy = an; t.needsUpdate = true; } } } });
  if (WEAK || typeof sfxQ === "function" && sfxQ() < 1) return; const E = L.ship.userData.eng || [];
  for (const [x, y, z, rr] of E.slice(0, 6)) for (const core of [0, 1]) { const len = rr * (core ? 3.6 : 7.5), rb = rr * (core ? .4 : .82), g = new TH.CylinderGeometry(rr * (core ? .05 : .12), rb, len, 28, 1, true);
    const m = new TH.Mesh(g, hdPlumeMat(core)); m.rotation.z = Math.PI / 2; m.position.set(x - rr * .15 - len / 2, y, z); m.renderOrder = 5 + core; m.frustumCulled = false; m.userData.hdPl = 1; L.ship.add(m); } }
{ const m0 = lkfsModel; lkfsModel = function () { const L = m0.apply(this, arguments); try { hdPrep(L); } catch (e) {} return L; }; }
/* the plume's slow clean flicker and colour, set before each frame; the Locker's frame time steers the density */
{ const d0 = lkfsDraw; lkfsDraw = function (cv, t) { const t0 = performance.now(); try { const L = LKFS.m || null, fg = L && L.FG; if (fg) { const T = t0 / 1000, fl = .9 + .06 * Math.sin(T * 9.3) + .04 * Math.sin(T * 23.1 + 1.3);
      for (const k of ["pc", "po"]) if (HD[k]) { const u = HD[k].uniforms; u.uC.value.copy(fg); u.uA.value = fl * (k === "pc" ? .95 : .8); u.uT.value = T % 1000; } } } catch (e) {}
    const r = d0.apply(this, arguments); const ms = performance.now() - t0; HD.stat.lkMs = HD.stat.lkMs * .9 + ms * .1;
    if (HD.gov && r) { HD.ema = HD.ema ? HD.ema * .95 + ms * .05 : ms; if (HD.ema > 30 && HD.k > .5) { if (++HD.slowN > 90) { HD.slowN = 0; HD.ema = 0; HD.k = Math.max(.5, HD.k - .12); } } else HD.slowN = Math.max(0, HD.slowN - 1); }
    try { HD.stat.dp = cv.width / Math.max(1, cv.clientWidth); HD.stat.px = cv.width * cv.height; } catch (e) {} return r; }; }
/* the motifs' device-pixel line widths in the Locker follow its real density */
{ const l0 = sfxLocker; sfxLocker = function (cv) { const p = CFX.dp; try { CFX.dp = cv.width / Math.max(1, cv.clientWidth); } catch (e) {} try { return l0.apply(this, arguments); } finally { CFX.dp = p; } }; }
/* the Locker frame copy keeps no CPU-side buffer once it is on the GPU (it is only ever written by the GPU copy) */
{ const t0 = clFbTex; clFbTex = function (R, W, H) { const t = t0.apply(this, arguments); if (t && !t.hdF) { t.hdF = 1; t.onUpdate = () => { try { t.image = { data: null, width: W, height: H }; } catch (e) {} }; } return t; }; }
{ const f0 = lkfsFree; lkfsFree = function () { const L = LKFS.m; try { if (L) L.ship.traverse(o => { if (o.userData && o.userData.hdPl && o.geometry) o.geometry.dispose(); }); } catch (e) {} return f0.apply(this, arguments); }; }

/* ---------- the galaxy map: the rim skin's plate lines anti-aliased in screen space ---------- */
{ const m0 = sfxMat3; sfxMat3 = function () { const m = m0.apply(this, arguments); try { if (m && m.fragmentShader && m.fragmentShader.indexOf("smoothstep(.465, .49,") > 0) {
      m.fragmentShader = m.fragmentShader.replace("vec3 pl = abs(fract(vP * 9.) - .5); float sm = smoothstep(.465, .49, max(pl.x, max(pl.y, pl.z)));",
        "vec3 pq = vP * 9., pl = abs(fract(pq) - .5), fw = max(fwidth(pq), vec3(1e-4)); vec3 ed = clamp((pl - (.5 - 1.2 * fw)) / fw, 0., 1.) * clamp(.06 / max(fw, vec3(.06)), 0., 1.); float sm = max(ed.x, max(ed.y, ed.z));");
      m.extensions = Object.assign(m.extensions || {}, { derivatives: true }); m.needsUpdate = true; } } catch (e) {} return m; }; }

window.HD = HD;
/* the squadron's bank (as drawBattle turns each hull) for the fleet's set edges */
function hdBank(b, r, t, j) { return ((b && b.bk && b.bk[r.i]) || 0) * r.face + (r.small ? Math.cos(t * .0024 + r.i * 1.7 + j * 2.3) * .2 * r.face : 0); }
/* the map's particle atlas drawn at twice the size (128 px tiles, the same drawing scaled), mip-mapped so a tile shrunk to a few pixels
   doesn't sparkle (it was 64 px tiles minified without mips) */
if (typeof mfxAtlas === "function") { const a0 = mfxAtlas; mfxAtlas = function () { if (MFX.atlas || WEAK) return a0.apply(this, arguments);
  const ce = Document.prototype.createElement, pw = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, "width"), ph = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, "height"); let c = null, t = null;
  document.createElement = function (tag) { const el = ce.call(this, tag); if (!c && /^canvas$/i.test(tag)) { c = el; Object.defineProperty(el, "width", { configurable: true, get() { return pw.get.call(el); }, set(v) { pw.set.call(el, v * 2); } });
      Object.defineProperty(el, "height", { configurable: true, get() { return ph.get.call(el); }, set(v) { ph.set.call(el, v * 2); } }); const g0 = el.getContext; el.getContext = function () { const x = g0.apply(el, arguments); if (x && !x.__hd) { x.__hd = 1; x.scale(2, 2); } return x; }; } return el; };
  try { t = a0.apply(this, arguments); } finally { try { delete document.createElement; } catch (e) {} if (document.createElement !== ce) document.createElement = ce; if (c) { delete c.width; delete c.height; delete c.getContext; } }
  try { if (t) { t.generateMipmaps = true; t.minFilter = TH.LinearMipmapLinearFilter; t.needsUpdate = true; } } catch (e) {} return t; }; }
