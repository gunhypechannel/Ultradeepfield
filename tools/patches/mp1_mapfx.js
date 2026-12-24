/* ---------- v1317 SET EFFECTS IN 3D ON THE GALAXY MAP (owner approved "build it all": the galaxy map shows each worn set's real
   effect round the flying flagship, not a sheen). Needs st1_setfx.js and sg1_sig.js (families, colours, parameters and signatures).
   Every flagship on the map (yours, and other commanders' from the gear they publish, fsg and tech.stx) carries its set's element as it
   flies: flames licking up off the hull, frost crystals on the plates and snow round them, magma embers and dark smoke, sand streaming
   round the ship, holo glyph rings and blinking cells, sparks crawling the hull, bio-light spores, caustic spray, crystal shards, a light
   lattice, a gravity ring, star-dust; 4 + 4 of two sets blend as in battle (steam, obsidian glass, thunderstorm, aurora, or both mixed).
   Each set's signature shows where it is cheap: cube shards tumbling round the ship, Starhive drones, Kraken tentacle shadows, a fin wake,
   pyramid sand pouring off the edges, orbiting rocks, a corona, coiling serpents, wings, chains, eyes, claws, targeting rings and more.
   An element trail streams behind the flagship (4 pieces short, 6 longer, 8 the longest; mastery adds glyph rings).
   How it is drawn (three.js r128): GPU particles, one THREE.Points per flagship whose vertex shader moves every particle from static
   seeds (no per-frame CPU work), textured sprites from one shared atlas, soft additive (plus one darker normal-blend layer for smoke and
   tentacle shadows); the geometry is built once per look and shared by every fleet wearing it; two shared particle materials, one shared
   aura material per look on one shared sphere, and v1307's hull shell with one shared material per look.
   Budget: the nearest fleets get the full effect, the next ones the element without the extras, the far ones only the trail, the rest
   nothing; the hull shells only on the nearest one or two. Weak devices, low effects, memory-tier 2+ phones and iPhones with memory
   trouble keep only a short trail on a few fleets. Motion slow, no flashes, no swelling (particles only fade and shrink). ---------- */
const MFX = { atlas: null, mat: null, matD: null, sph: null, geo: new Map(), am: new Map(), sm: new Map(), off: false, legacy: false, m4: null, q: null, e: null, v: null, sv: null,
  stat: { fleets: 0, full: 0, core: 0, trail: 0, sh: 0, pts: 0 } };
const MFX_T = 1800, MFX_SZ = 1.7; /* time wraps every 30 min; sprite size factor */
/* device budget: 0 off, 1 a short trail only, 2 phone, 3 full */
function mfxQ() { const q = sfxQ(); if (!q || MFX.off) return 0; if (q < 2) return 1; try { if (IOS && typeof MEMT !== "undefined" && MEMT >= 1) return 1; } catch (e) {} return q; }
const MFX_B = { 3: { full: 5, core: 8, trail: 16, sh: 2, cap: 240 }, 2: { full: 3, core: 5, trail: 10, sh: 1, cap: 140 }, 1: { full: 0, core: 0, trail: 4, sh: 0, cap: 16 } };

/* ---------- the sprite atlas: 8 x 4 tiles of 64 px, drawn once in white and grey with texture, tinted per particle ---------- */
const MFX_TILE = { glow: 0, flame: 1, star: 2, smoke: 3, frost: 4, sand: 5, glyphA: 6, glyphB: 7, arc: 8, spore: 9, bubble: 10, shard: 11, hex: 12, cube: 13, drone: 14, rock: 15,
  eye: 16, claw: 17, ret: 18, link: 19, cloud: 20, streak: 21, rune: 22, ember: 23 };
function mfxAtlas() { if (MFX.atlas) return MFX.atlas; const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d"), r = (i, k) => ascR(i, k, 1317);
  const W = (a) => `rgba(255,255,255,${a})`, G = (v, a) => `rgba(${v},${v},${v},${a})`;
  const grain = (n, a, rad) => { for (let i = 0; i < n; i++) { const an = r(i, 1) * 6.283, d = Math.sqrt(r(i, 2)) * rad; x.fillStyle = W(a * (.4 + .6 * r(i, 3))); x.beginPath(); x.arc(32 + Math.cos(an) * d, 32 + Math.sin(an) * d, .6 + r(i, 4) * 1.3, 0, 6.283); x.fill(); } };
  const rad = (r0, r1, stops) => { const g = x.createRadialGradient(32, 32, r0, 32, 32, r1); stops.forEach(([o, a]) => g.addColorStop(o, W(a))); return g; };
  const noiseMask = (k) => { x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,0,${.12 + .25 * r(i + k * 100, 5)})`; x.beginPath(); x.arc(r(i + k * 100, 6) * 64, r(i + k * 100, 7) * 64, 1 + r(i + k * 100, 8) * 4, 0, 6.283); x.fill(); } x.globalCompositeOperation = "source-over"; };
  const T = [];
  T[0] = () => { x.fillStyle = rad(0, 30, [[0, .95], [.25, .55], [.6, .14], [1, 0]]); x.fillRect(0, 0, 64, 64); grain(18, .25, 20); };
  T[1] = () => { /* flame: three wispy tongues of different height, hot at the base, eroded by noise */ for (const [ox, h, w, a] of [[-7, 34, 9, .5], [6, 46, 10, .6], [0, 56, 12, .75]]) { const g = x.createLinearGradient(0, 62, 0, 62 - h);
      g.addColorStop(0, W(0)); g.addColorStop(.12, W(a)); g.addColorStop(.5, W(a * .65)); g.addColorStop(1, W(0)); x.fillStyle = g; const b = 60, tx = 32 + ox * .4 + (ox ? ox * .35 : 3), ty = b - h;
      x.beginPath(); x.moveTo(32 + ox - w, b); x.bezierCurveTo(32 + ox - w * 1.1, b - h * .45, tx - w * .5, b - h * .7, tx, ty); x.bezierCurveTo(tx + w * .2, b - h * .62, 32 + ox + w * 1.05, b - h * .4, 32 + ox + w, b); x.closePath(); x.fill(); }
    noiseMask(1); noiseMask(2); };
  T[2] = () => { x.fillStyle = rad(0, 10, [[0, 1], [.4, .5], [1, 0]]); x.fillRect(0, 0, 64, 64); x.strokeStyle = W(.7); x.lineCap = "round"; for (const [a, l] of [[0, 28], [1.5708, 28], [.785, 14], [2.356, 14]]) { x.lineWidth = l > 20 ? 1.6 : 1; x.beginPath(); x.moveTo(32 - Math.cos(a) * l, 32 - Math.sin(a) * l); x.lineTo(32 + Math.cos(a) * l, 32 + Math.sin(a) * l); x.stroke(); } };
  T[3] = () => { for (let i = 0; i < 9; i++) { const cx = 32 + (r(i, 11) - .5) * 26, cy = 32 + (r(i, 12) - .5) * 22, rr = 9 + r(i, 13) * 9, g = x.createRadialGradient(cx, cy, 0, cx, cy, rr); g.addColorStop(0, W(.32)); g.addColorStop(1, W(0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); } noiseMask(3); };
  T[4] = () => { x.strokeStyle = W(.85); x.lineCap = "round"; for (let k = 0; k < 6; k++) { const a = k * 1.0472, ca = Math.cos(a), sa = Math.sin(a); x.lineWidth = 1.8; x.beginPath(); x.moveTo(32, 32); x.lineTo(32 + ca * 26, 32 + sa * 26); x.stroke(); x.lineWidth = 1.1;
      for (const d of [11, 18]) { const px = 32 + ca * d, py = 32 + sa * d, l = d === 11 ? 7 : 5; for (const s of [-1, 1]) { const b = a + s * .75; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(b) * l, py + Math.sin(b) * l); x.stroke(); } } } x.fillStyle = rad(0, 9, [[0, .9], [1, 0]]); x.fillRect(0, 0, 64, 64); };
  T[5] = () => { for (let i = 0; i < 22; i++) { const an = r(i, 21) * 6.283, d = Math.sqrt(r(i, 22)) * 22; x.fillStyle = G(200 + (r(i, 23) * 55 | 0), .5 + .5 * r(i, 24)); x.beginPath(); x.ellipse(32 + Math.cos(an) * d * 1.2, 32 + Math.sin(an) * d * .6, 1 + r(i, 25) * 2, .8 + r(i, 26) * 1.4, r(i, 27) * 3, 0, 6.283); x.fill(); } };
  const glyph = (seed) => { x.strokeStyle = W(.9); x.lineWidth = 2.4; x.lineCap = "square"; const P = [[16, 14], [32, 14], [48, 14], [16, 32], [32, 32], [48, 32], [16, 50], [32, 50], [48, 50]];
    for (let i = 0; i < 7; i++) { const a = P[(r(i, seed) * 9) | 0], b = P[(r(i, seed + 1) * 9) | 0]; if (a === b) continue; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
    x.globalAlpha = .35; x.lineWidth = 1; x.strokeRect(8, 7, 48, 50); x.globalAlpha = 1; for (let y = 8; y < 58; y += 4) { x.fillStyle = "rgba(0,0,0,.35)"; x.globalCompositeOperation = "destination-out"; x.fillRect(0, y, 64, 1.4); x.globalCompositeOperation = "source-over"; } };
  T[6] = () => glyph(31); T[7] = () => glyph(37);
  T[8] = () => { const pts = [[4, 30]]; for (let i = 1; i < 9; i++) pts.push([4 + i * 7, 32 + (r(i, 41) - .5) * 26]); for (const [lw, a] of [[5, .18], [2.2, .55], [1, 1]]) { x.strokeStyle = W(a); x.lineWidth = lw; x.lineJoin = "round"; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); }
    x.lineWidth = 1; x.strokeStyle = W(.6); x.beginPath(); x.moveTo(pts[4][0], pts[4][1]); x.lineTo(pts[4][0] + 8, pts[4][1] + 14); x.lineTo(pts[4][0] + 6, pts[4][1] + 22); x.stroke(); };
  T[9] = () => { x.strokeStyle = W(.7); x.lineWidth = 2; x.beginPath(); x.arc(32, 32, 14, 0, 6.283); x.stroke(); x.fillStyle = rad(0, 11, [[0, 1], [.5, .45], [1, 0]]); x.fillRect(0, 0, 64, 64); for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3; x.fillStyle = W(.7); x.beginPath(); x.arc(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22, 1.6, 0, 6.283); x.fill(); } };
  T[10] = () => { x.strokeStyle = W(.75); x.lineWidth = 2.2; x.beginPath(); x.arc(32, 32, 20, 0, 6.283); x.stroke(); x.fillStyle = rad(12, 26, [[0, 0], [.55, .25], [1, 0]]); x.fillRect(0, 0, 64, 64); x.fillStyle = W(.9); x.beginPath(); x.ellipse(25, 24, 5, 2.5, -.7, 0, 6.283); x.fill(); };
  T[11] = () => { const g = x.createLinearGradient(20, 6, 44, 58); g.addColorStop(0, W(.95)); g.addColorStop(.5, W(.45)); g.addColorStop(1, W(.75)); x.fillStyle = g; x.beginPath(); x.moveTo(32, 3); x.lineTo(44, 26); x.lineTo(36, 61); x.lineTo(22, 30); x.closePath(); x.fill();
    x.strokeStyle = W(1); x.lineWidth = 1.2; x.stroke(); x.beginPath(); x.moveTo(32, 3); x.lineTo(33, 34); x.lineTo(36, 61); x.moveTo(22, 30); x.lineTo(33, 34); x.lineTo(44, 26); x.stroke(); };
  T[12] = () => { for (const [lw, a] of [[6, .18], [2.2, .8]]) { x.strokeStyle = W(a); x.lineWidth = lw; x.beginPath(); for (let k = 0; k <= 6; k++) { const an = k * 1.0472 + .5236, px = 32 + Math.cos(an) * 22, py = 32 + Math.sin(an) * 22; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } grain(10, .3, 14); };
  T[13] = () => { /* a cube, three shaded faces with bright edges */ const z = 22, w = z * .87, A = [32, 32 - z], B = [32 + w, 32 - z / 2], C = [32 + w, 32 + z / 2], D = [32, 32 + z], E = [32 - w, 32 + z / 2], F = [32 - w, 32 - z / 2], O = [32, 32];
    const face = (P, v) => { x.fillStyle = G(v, .9); x.beginPath(); P.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); };
    face([A, B, O, F], 235); face([F, O, D, E], 150); face([O, B, C, D], 95); noiseMask(13); x.strokeStyle = W(1); x.lineWidth = 1.6; x.beginPath(); [A, B, C, D, E, F, A].forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.moveTo(O[0], O[1]); x.lineTo(D[0], D[1]); x.moveTo(O[0], O[1]); x.lineTo(B[0], B[1]); x.moveTo(O[0], O[1]); x.lineTo(F[0], F[1]); x.stroke(); };
  T[14] = () => { x.fillStyle = rad(0, 18, [[0, .5], [1, 0]]); x.fillRect(0, 0, 64, 64); x.strokeStyle = W(.7); x.lineWidth = 1.2; x.beginPath(); x.ellipse(24, 24, 11, 5, -.5, 0, 6.283); x.ellipse(40, 24, 11, 5, .5, 0, 6.283); x.stroke();
    x.fillStyle = W(.95); x.beginPath(); x.ellipse(32, 34, 4, 8, 0, 0, 6.283); x.fill(); };
  T[15] = () => { x.fillStyle = G(205, 1); x.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283, rr = 16 + r(k, 51) * 10; k ? x.lineTo(32 + Math.cos(a) * rr, 32 + Math.sin(a) * rr * .85) : x.moveTo(32 + Math.cos(a) * rr, 32 + Math.sin(a) * rr * .85); } x.closePath(); x.fill();
    x.globalCompositeOperation = "source-atop"; const g = x.createLinearGradient(14, 12, 50, 54); g.addColorStop(0, G(255, .5)); g.addColorStop(1, G(40, .8)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); for (let i = 0; i < 30; i++) { x.fillStyle = G(r(i, 52) > .5 ? 255 : 30, .35); x.beginPath(); x.arc(r(i, 53) * 64, r(i, 54) * 64, 1 + r(i, 55) * 3, 0, 6.283); x.fill(); } x.globalCompositeOperation = "source-over"; };
  T[16] = () => { x.strokeStyle = W(.9); x.lineWidth = 2; x.beginPath(); x.moveTo(6, 32); x.quadraticCurveTo(32, 10, 58, 32); x.quadraticCurveTo(32, 54, 6, 32); x.stroke(); x.fillStyle = rad(0, 12, [[0, .95], [.6, .6], [1, 0]]); x.beginPath(); x.arc(32, 32, 12, 0, 6.283); x.fill();
    x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.95)"; x.beginPath(); x.ellipse(32, 32, 2.6, 7, 0, 0, 6.283); x.fill(); x.globalCompositeOperation = "source-over"; };
  T[17] = () => { x.fillStyle = W(.85); x.beginPath(); x.moveTo(10, 50); x.quadraticCurveTo(14, 8, 52, 10); x.quadraticCurveTo(30, 18, 30, 30); x.lineTo(46, 26); x.quadraticCurveTo(34, 44, 10, 50); x.fill(); noiseMask(17); x.strokeStyle = W(1); x.lineWidth = 1; x.stroke(); };
  T[18] = () => { x.strokeStyle = W(.85); x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(32, 32, 22, k * 1.5708 + .25, k * 1.5708 + 1.32); x.stroke(); } x.lineWidth = 1.4; for (let k = 0; k < 4; k++) { const a = k * 1.5708; x.beginPath(); x.moveTo(32 + Math.cos(a) * 26, 32 + Math.sin(a) * 26); x.lineTo(32 + Math.cos(a) * 16, 32 + Math.sin(a) * 16); x.stroke(); }
    x.beginPath(); x.arc(32, 32, 7, 0, 6.283); x.stroke(); };
  T[19] = () => { for (const [lw, a] of [[8, .2], [4, .85]]) { x.strokeStyle = W(a); x.lineWidth = lw; x.beginPath(); x.ellipse(32, 32, 12, 22, .5, 0, 6.283); x.stroke(); } grain(8, .3, 20); };
  T[20] = () => { for (let i = 0; i < 12; i++) { const cx = 32 + (r(i, 61) - .5) * 30, cy = 32 + (r(i, 62) - .5) * 26, rr = 10 + r(i, 63) * 10, g = x.createRadialGradient(cx, cy, 0, cx, cy, rr); g.addColorStop(0, G(170, .45)); g.addColorStop(1, G(170, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); } noiseMask(20); };
  T[21] = () => { const g = x.createLinearGradient(0, 2, 0, 62); g.addColorStop(0, W(0)); g.addColorStop(.35, W(.8)); g.addColorStop(1, W(0)); x.fillStyle = g; x.beginPath(); x.ellipse(32, 32, 5, 30, 0, 0, 6.283); x.fill(); x.strokeStyle = W(.35); x.lineWidth = 1;
    for (let i = 0; i < 8; i++) { const y = 10 + i * 6; x.beginPath(); x.moveTo(32, y); x.lineTo(32 + (i % 2 ? 9 : -9), y + 6); x.stroke(); } };
  T[22] = () => { x.strokeStyle = W(.85); x.lineWidth = 1.8; x.beginPath(); x.arc(32, 32, 24, 0, 6.283); x.stroke(); x.lineWidth = 2.2; const s = 71; for (let i = 0; i < 5; i++) { const a = r(i, s) * 6.283, b = a + 1.2 + r(i, s + 1) * 2; x.beginPath(); x.moveTo(32 + Math.cos(a) * 15, 32 + Math.sin(a) * 15); x.lineTo(32 + Math.cos(b) * 12, 32 + Math.sin(b) * 12); x.stroke(); } };
  T[23] = () => { const g = x.createLinearGradient(0, 8, 0, 58); g.addColorStop(0, W(0)); g.addColorStop(.7, W(.7)); g.addColorStop(1, W(1)); x.fillStyle = g; x.beginPath(); x.ellipse(32, 36, 3.5, 22, 0, 0, 6.283); x.fill(); const e = x.createRadialGradient(32, 54, 0, 32, 54, 8); e.addColorStop(0, W(1)); e.addColorStop(1, W(0)); x.fillStyle = e; x.fillRect(0, 44, 64, 20); };
  for (let i = 0; i < T.length; i++) { x.save(); x.translate((i % 8) * 64, (i >> 3) * 64); x.beginPath(); x.rect(0, 0, 64, 64); x.clip(); try { T[i](); } catch (e) {} x.restore(); }
  const t = new TH.CanvasTexture(c); t.minFilter = TH.LinearFilter; t.magFilter = TH.LinearFilter; t.generateMipmaps = false; MFX.atlas = t; return t; }

/* ---------- the particle program: every motion in one vertex shader, fed static seeds ---------- */
const MFX_VS = `uniform float uT, uScale, uFade; uniform vec3 uHull;
attribute vec4 aB; attribute vec4 aC; attribute vec4 aE; attribute vec4 aD;
varying vec4 vC; varying vec3 vT;
#define TAU 6.2831853
float hs(float n) { return fract(sin(n) * 43758.5453); }
vec3 surfZ(float z, float ph) { float r = sqrt(max(0., 1. - z * z)); return vec3(cos(ph) * r * uHull.x, sin(ph) * r * uHull.y, z); }
void main() { vec3 s = position; float k = aB.x, sz = aB.z, life = fract(uT * aB.w + s.x), a = aC.a, lc = 0.; vec4 P = aD; vec3 p = vec3(0.); float hx = uHull.x;
  if (k < .5) { /* rise off the top of the hull */ vec3 b = surfZ((s.y * 2. - 1.) * .85, mix(.35, 2.8, s.z)); p = b + vec3(sin(uT * .7 + s.y * 20.) * .04 * life + P.z * life * (s.z - .5), life * P.x, -life * P.y);
    sz *= 1. - .5 * life; a *= smoothstep(0., .14, life) * (1. - life); lc = life; }
  else if (k < 1.5) { /* orbit */ float an = s.y * TAU + uT * P.x, rr = P.y * (1. + .15 * s.z); p = vec3(sin(an) * (hx + .3) * rr * 1.25, P.z + sin(uT * .4 + s.z * TAU) * .05, cos(an) * 1.1 * rr);
    a *= P.w > 0. ? .6 + .4 * sin(uT * P.w + s.x * TAU) : 1.; }
  else if (k < 2.5) { /* trail behind the engines */ float sp = .25 + life; p = vec3((s.y - .5) * P.y * sp + sin(uT * .8 + s.z * 9.) * .03 * life, (s.z - .5) * P.y * .6 * sp + P.z, -.92 - life * P.x);
    sz *= 1. - .6 * life; a *= smoothstep(0., .07, life) * (1. - life); lc = life; }
  else if (k < 3.5) { /* streams swirling round the hull */ float an = s.y * TAU + uT * P.x * (.8 + .4 * s.z), rr = P.y * (.9 + .35 * fract(s.x * 7.)); p = vec3(cos(an) * (hx + .25) * rr * 1.35, (s.z - .5) * P.z + sin(an * 2. + uT * .3) * .05, sin(an) * 1.15 * rr);
    a *= .55 + .45 * sin(an * 3. + s.x * 20.); }
  else if (k < 4.5) { /* on the hull: still and glinting, or jumping from place to place */ float r1 = s.y, r2 = s.z;
    if (P.x > 0.) { float cy = uT * P.x + s.x * 13., c = floor(cy); r1 = hs(c * 1.7 + s.y * 91.); r2 = hs(c * 2.3 + s.z * 57.); a *= sin(fract(cy) * 3.1416); }
    else a *= .35 + .65 * pow(.5 + .5 * sin(uT * P.y + s.x * TAU), 3.);
    p = surfZ(r1 * 1.8 - .9, mix(-.3, 3.45, r2)); p += normalize(p + vec3(0., .001, 0.)) * P.z; }
  else if (k < 5.5) { /* a swarm of drones */ float dir = s.x > .5 ? 1. : -1., an = s.y * TAU + uT * P.x * (.7 + .6 * s.z) * dir, rr = P.y * (1. + .2 * sin(uT * 1.3 + s.x * 30.));
    p = vec3(cos(an) * (hx + .4) * rr * 1.25, P.z + sin(uT * .9 + s.x * 40.) * .12, sin(an) * 1.15 * rr); }
  else if (k < 6.5) { /* a tentacle: P.w is how far along it, s.y which one */ float c = s.y, u = P.w, sd = c < .5 ? -1. : 1., sw = uT * .35 + c * 20.;
    vec3 b = vec3(sd * hx * .55, -uHull.y * .4, (fract(c * 7.) * 2. - 1.) * .6); p = b + vec3(sd * (u * .55 + sin(sw + u * 3.) * .14 * u), -u * .5 + sin(sw * .8 + u * 2.5) * .1 * u, -u * .45 + cos(sw * .7 + u * 2.) * .16 * u) * P.x; sz *= 1. - .65 * u; }
  else if (k < 7.5) { /* pouring off the edges */ float sd = s.z < .5 ? -1. : 1.; p = vec3(sd * hx * .92, uHull.y * .1, (s.y * 2. - 1.) * .75) + vec3(sd * life * .12, -life * life * P.x - life * .1, -life * P.y);
    a *= smoothstep(0., .1, life) * (1. - life); lc = life; }
  else if (k < 8.5) { /* a ring: flat round the hull (P.w 0) or upright round its length (P.w 1) */ float an = s.y * TAU + uT * P.x, R = P.y;
    p = P.w < .5 ? vec3(cos(an) * R * (hx + .45) * 1.1, P.z, sin(an) * R * 1.15) : vec3(cos(an) * R * (hx + .25), sin(an) * R * (uHull.y + .25), P.z); a *= .6 + .4 * sin(an * 3. - uT * .8); }
  else if (k < 9.5) { /* falling into a dark core behind the ship */ float r = 1.5 * (1. - life) + .08, an = s.y * TAU + life * 7. + uT * .2; p = vec3(cos(an) * r * .95, sin(an) * r * .4, -.65 + sin(an) * r * .25);
    a *= smoothstep(0., .25, life) * smoothstep(1., .85, life); lc = life; }
  else if (k < 10.5) { /* coiling round the hull */ float u = fract(s.y + uT * P.x), an = u * P.y * TAU + s.z * TAU, r = hx + .22 + .1 * sin(u * 9.); p = vec3(cos(an) * r * 1.15, sin(an) * (uHull.y + .2) * 1.1, mix(1.25, -1.5, u));
    a *= smoothstep(0., .1, u) * smoothstep(1., .82, u); }
  else if (k < 11.5) { /* wings of light, beating slowly */ float sd = s.z < .5 ? -1. : 1., u = s.y, v = fract(s.x * 5.3), fl = sin(uT * .55) * .22;
    p = vec3(sd * (hx * .8 + u * P.x), .08 + u * (.3 + fl) - v * .05, .35 - u * .45 - v * (.65 * (1. - u * .55))); a *= (1. - u * .45) * (.55 + .45 * sin(uT * .8 - u * 4. + v * 3.)); }
  else if (k < 12.5) { /* a corona: light streaming out from a ring */ float an = s.y * TAU + uT * .05, r = P.y + life * P.x; p = vec3(cos(an) * r * (hx + .45) * 1.1, (s.z - .5) * .12 + life * .1, sin(an) * r * 1.15);
    sz *= 1. - .5 * life; a *= smoothstep(0., .15, life) * (1. - life); lc = life; }
  else if (k < 13.5) { if (P.w < .5) { /* a chevron wake */ float sd = s.z < .5 ? -1. : 1.; p = vec3(sd * life * P.x * (.5 + .5 * fract(s.x * 3.)), sin(uT * .9 + life * 6.) * .03, -.7 - life * P.y); a *= smoothstep(0., .08, life) * (1. - life); lc = life; }
    else { /* a fin rising off the back */ float u = s.y, h = s.z * (1. - u * .8); p = vec3(sin(uT * .5) * .03 * u, uHull.y * .6 + h * P.z, .1 - u * .85 - h * .25); a *= .5 + .5 * sin(u * 8. - uT * 1.4); } }
  else { /* bars of a cage turning slowly */ float b = floor(s.y * P.w) / P.w, an = b * TAU + uT * P.x; p = vec3(cos(an) * P.y * (hx + .45) * 1.15, (s.z * 2. - 1.) * P.z, sin(an) * P.y * 1.15); a *= .7 + .3 * sin(s.z * 9. + uT); }
  vC = vec4(mix(aC.rgb, aE.rgb, lc), a * uFade);
  float sp = aE.w > 50. ? aE.w - 100. : aE.w, rot = (aE.w > 50. ? s.x * 44. : 0.) + uT * sp; vT = vec3(aB.y, cos(rot), sin(rot));
  vec4 mv = modelViewMatrix * vec4(p, 1.); float ps = sz * length(modelMatrix[0].xyz) * uScale / max(.001, -mv.z);
  if (ps < 1.4) { vC.a *= ps / 1.4; ps = 1.4; } gl_PointSize = min(ps, 84.); gl_Position = projectionMatrix * mv; }`;
const MFX_FS = `uniform sampler2D uMap; varying vec4 vC; varying vec3 vT;
void main() { vec2 q = gl_PointCoord - .5; q = vec2(q.x * vT.y - q.y * vT.z, q.x * vT.z + q.y * vT.y) + .5; if (q.x < .02 || q.y < .02 || q.x > .98 || q.y > .98) discard;
  vec2 cell = vec2(mod(vT.x, 8.), floor(vT.x / 8.)); vec4 t = texture2D(uMap, vec2((cell.x + q.x) / 8., 1. - (cell.y + q.y) / 4.)); float a = vC.a * t.a; if (a < .004) discard;
  gl_FragColor = vec4(min(vC.rgb * t.rgb * 1.25, vec3(.92)), a); }`;
function mfxMat(dark) { const key = dark ? "matD" : "mat"; if (MFX[key]) return MFX[key];
  const m = new TH.ShaderMaterial({ uniforms: { uT: { value: 0 }, uScale: { value: 500 }, uFade: { value: 1 }, uHull: { value: new TH.Vector3(.3, .15, 1) }, uMap: { value: mfxAtlas() } }, vertexShader: MFX_VS, fragmentShader: MFX_FS,
    transparent: true, depthWrite: false, blending: dark ? TH.NormalBlending : TH.AdditiveBlending, toneMapped: false });
  MFX[key] = m; if (!MFX.m4) { MFX.m4 = new TH.Matrix4(); MFX.q = new TH.Quaternion(); MFX.e = new TH.Euler(); MFX.v = new TH.Vector3(); MFX.sv = new TH.Vector3(); } return m; }

/* ---------- each look's recipe: groups of particles (kind, count, tiles, sizes, rates, colours, parameters), trail first, then the element, then the extras ---------- */
const MFX_K = { rise: 0, orbit: 1, trail: 2, swirl: 3, surf: 4, drone: 5, tent: 6, fall: 7, ring: 8, spiral: 9, coil: 10, wings: 11, corona: 12, wake: 13, cage: 14 };
const MFX_TR = { flame: [1, 0], frost: [4, 0], magma: [0, 23], sand: [5, 3], holo: [6, 7], arc: [23, 8], smoke: [3, 0], spore: [9, 0], tide: [10, 0], shard: [11, 2], lattice: [12, 0], lens: [0, 2], dust: [2, 0],
  steam: [3, 0], obsidian: [11, 23], storm: [8, 23], aurora: [21, 0] };
const MFX_DK = hex => ascMix(ascRGB(hex), [8, 6, 12], .72);
/* g(kind, n, tiles, [size lo, hi], [rate lo, hi], start colours, end colours, alpha, params(i, r) -> [4], options { dark, spin, rnd }) */
function mfxFam(fam, A, B, out, sec, m) { const g = (k, n, ti, sz, rt, cs, ce, al, P, o) => { n = Math.round(n * m); if (n > 0) out.push({ sec, k: MFX_K[k], n, ti, sz, rt, cs, ce: ce || cs, al, P, o: o || {} }); };
  const a1 = A.c1, a2 = A.c2, a3 = A.c3, b = B || A;
  switch (fam) {
    case "flame": g("rise", 40, [1], [.24, .4], [.5, .75], [a3, a2], [a1], .6, (i, r) => [.5 + .25 * r(1), .3, .15, 0]); g("surf", 10, [0], [.16, .2], [0, 0], [a2], null, .5, () => [0, .7, 0, 0]); if (sec === "core") { g("rise", 14, [23], [.05, .08], [.35, .5], [a3], [a2], .9, (i, r) => [.95, .6, .45, 0]); g("rise", 8, [20], [.3, .42], [.18, .24], [MFX_DK(A.col)], null, .32, () => [.9, .8, .3, 0], { dark: 1, rnd: 1, spin: .1 }); } break;
    case "frost": g("surf", 18, [4], [.1, .16], [0, 0], [a3, a2], null, .9, (i, r) => [0, .6 + r(1) * .8, .02, 0], { rnd: 1, spin: .08 }); g("orbit", 16, [4, 0], [.06, .1], [0, 0], [a2, a3], null, .8, (i, r) => [(i % 2 ? 1 : -1) * (.1 + .05 * r(1)), 1.05 + .15 * r(2), (r(3) - .5) * .3, 1.2], { rnd: 1, spin: .2 });
      if (sec === "core") g("rise", 10, [3], [.28, .36], [.1, .14], [a2], [a1], .25, () => [.25, .3, .4, 0], { rnd: 1 }); break;
    case "magma": g("surf", 14, [0], [.1, .14], [0, 0], [a3, a1], null, .85, (i, r) => [0, .4 + .3 * r(1), 0, 0]); g("rise", 22, [23], [.05, .07], [.25, .4], [a3], [a1], .9, () => [.7, .3, .3, 0]);
      if (sec === "core") { g("rise", 10, [20], [.3, .45], [.12, .18], [MFX_DK(A.col)], null, .45, () => [.8, .5, .35, 0], { dark: 1, rnd: 1, spin: .1 }); g("fall", 8, [0], [.06, .07], [.3, .36], [a3], [a1], .8, () => [.5, .2, 0, 0]); } break;
    case "sand": g("swirl", 56, [5], [.1, .16], [0, 0], [a2, a3], null, .7, (i, r) => [(i % 3 ? 1 : -1) * (.35 + .25 * r(1)), 1 + .2 * r(2), .5, 0], { rnd: 1, spin: .3 }); if (sec === "core") g("swirl", 12, [3], [.3, .4], [0, 0], [a1], null, .25, (i, r) => [.25, 1.1, .4, 0], { rnd: 1 }); break;
    case "holo": g("ring", 12, [6, 7], [.13, .15], [0, 0], [a2, a3], null, .85, () => [.15, 1.12, .12, 0]); g("ring", 10, [7, 6], [.11, .13], [0, 0], [a3], null, .7, () => [-.12, .92, -.1, 0]); g("surf", 14, [12, 6], [.09, .11], [0, 0], [a3], null, .9, () => [1.2, 0, .03, 0]);
      if (sec === "core") g("orbit", 10, [2], [.05, .07], [0, 0], [a3], null, .8, (i, r) => [(i % 2 ? 1 : -1) * .4, 1.2, (r(1) - .5) * .3, 3]); break;
    case "arc": g("surf", 22, [8], [.16, .24], [0, 0], [a3, a2], null, .9, () => [2.2, 0, .04, 0], { rnd: 1 }); g("orbit", 12, [2], [.05, .07], [0, 0], [a3], null, .9, (i, r) => [(i % 2 ? 1 : -1) * .6, 1.1, (r(1) - .5) * .3, 6]); break;
    case "smoke": g("rise", 22, [20], [.28, .42], [.15, .22], [MFX_DK(A.col)], null, .55, () => [.7, .4, .35, 0], { dark: 1, rnd: 1, spin: .08 }); g("rise", 14, [0], [.09, .12], [.18, .24], [a2], [a1], .6, () => [.6, .3, .3, 0]);
      if (sec === "core") g("orbit", 8, [3], [.3, .36], [0, 0], [a2], null, .3, (i, r) => [.08, 1.15, (r(1) - .5) * .2, 0], { rnd: 1 }); break;
    case "spore": g("rise", 22, [9], [.07, .11], [.12, .2], [a3], [a2], .85, () => [.5, .25, .5, 0], { rnd: 1, spin: .15 }); g("surf", 12, [9], [.12, .15], [0, 0], [a2], null, .8, () => [0, .9, 0, 0], { rnd: 1 }); break;
    case "tide": g("swirl", 34, [10], [.07, .12], [0, 0], [a2, a3], null, .7, (i, r) => [(i % 2 ? 1 : -1) * .4, 1.05, .35, 0]); g("rise", 12, [10], [.05, .07], [.22, .3], [a3], [a2], .7, () => [.5, .3, .3, 0]);
      if (sec === "core") g("surf", 10, [0], [.12, .15], [0, 0], [a2], null, .6, () => [0, 1.1, 0, 0]); break;
    case "shard": g("orbit", 18, [11], [.14, .2], [0, 0], [a3, a2], null, .85, (i, r) => [(i % 2 ? 1 : -1) * .15, 1.1 + .2 * r(1), (r(2) - .5) * .35, .8], { rnd: 1, spin: .4 }); g("surf", 10, [2], [.08, .1], [0, 0], [a3], null, .9, () => [0, 1.4, .02, 0]); break;
    case "lattice": g("ring", 18, [12], [.13, .15], [0, 0], [a2, a3], null, .8, () => [.1, 1.2, 0, 0]); g("surf", 10, [0], [.1, .12], [0, 0], [a3], null, .8, () => [0, .9, 0, 0]); if (sec === "core") g("ring", 12, [12], [.09, .1], [0, 0], [a3], null, .6, () => [-.08, .95, .18, 0]); break;
    case "lens": g("ring", 40, [0, 2], [.08, .12], [0, 0], [a1, a2, a3], null, .8, () => [.3, 1.3, 0, 0]); g("spiral", 16, [2], [.05, .06], [.08, .12], [a3], [a2], .8, () => [0, 0, 0, 0]); break;
    case "dust": g("orbit", 30, [2, 0], [.05, .09], [0, 0], [a3, a2], null, .85, (i, r) => [(i % 2 ? 1 : -1) * .08, 1 + .4 * r(1), (r(2) - .5) * .5, 1.5]); if (sec === "core") g("rise", 8, [3], [.36, .44], [.06, .09], [a1], null, .2, () => [.2, .2, .6, 0], { rnd: 1 }); break;
    case "steam": g("rise", 30, [3], [.25, .38], [.25, .35], [ascMix(ascRGB(a3), ascRGB(b.c3), .5)], [b.c1], .5, () => [.6, .4, .35, 0], { rnd: 1, spin: .1 }); g("rise", 12, [0], [.08, .1], [.25, .3], [a2], [b.c2], .6, () => [.5, .3, .3, 0]); break;
    case "obsidian": g("orbit", 14, [11], [.15, .19], [0, 0], [MFX_DK(A.col)], null, .85, (i, r) => [(i % 2 ? 1 : -1) * .12, 1.15 + .2 * r(1), (r(2) - .5) * .3, 0], { dark: 1, rnd: 1, spin: .3 });
      g("orbit", 14, [11], [.15, .19], [0, 0], [b.c3], null, .3, (i, r) => [(i % 2 ? 1 : -1) * .12, 1.15 + .2 * r(1), (r(2) - .5) * .3, 0], { rnd: 1, spin: .3 }); g("rise", 14, [23], [.05, .07], [.3, .4], [a3], [a1], .9, () => [.7, .3, .3, 0]); break;
    case "storm": g("swirl", 14, [20], [.32, .4], [0, 0], [MFX_DK(b.col)], null, .5, () => [.2, 1, .25, 0], { dark: 1, rnd: 1 }); g("surf", 16, [8], [.18, .24], [0, 0], [a3, a2], null, .9, () => [2.5, 0, .05, 0], { rnd: 1 }); break;
    case "aurora": g("ring", 30, [21], [.26, .32], [0, 0], [a2, b.c2, a3], null, .55, (i) => [.08, 1.15, .22 + .12 * (i % 3), 0]); break;
  } }
/* the creature's or source's motif (sg1/sg2's signature kinds), cheap versions */
function mfxSig(G2, out, m) { if (!G2) return; const g = (k, n, ti, sz, rt, cs, ce, al, P, o) => { n = Math.round(n * m); if (n > 0) out.push({ sec: "sig", k: MFX_K[k], n, ti, sz, rt, cs, ce: ce || cs, al, P, o: o || {} }); };
  const c1 = G2.c1, c2 = G2.c2, c3 = G2.c3, sgn = i => i % 2 ? 1 : -1;
  switch (G2.kind) {
    case "pyramid": g("fall", 18, [5], [.08, .12], [.3, .4], [c2], [c1], .8, () => [.6, .25, 0, 0], { rnd: 1 }); g("ring", 10, [6], [.12, .14], [0, 0], [c3], null, .8, () => [.08, 1.25, .15, 0]); break;
    case "cube": g("orbit", 14, [13], [.13, .17], [0, 0], [ascMix(ascRGB(G2.col), [200, 220, 240], .5), c3], null, .85, (i, r) => [sgn(i) * (.16 + .1 * r(1)), 1.15 + .3 * r(2), (r(3) - .5) * .3, 0], { rnd: 1, spin: .5 }); break;
    case "pirate": g("trail", 14, [20], [.25, .4], [.3, .4], ["#4a3e38", "#6a5a50"], null, .55, () => [1.6, .5, .05, 0], { dark: 1, rnd: 1 }); g("rise", 8, [23], [.04, .06], [.5, .7], ["#ffb04a"], ["#ff7a30"], .9, () => [.5, .7, .4, 0]); break;
    case "kraken": for (let c = 0; c < 6; c++) for (let j = 0; j < 9; j++) { const u = j / 8, cs = (c + .5) / 6;
        out.push({ sec: "sig", k: MFX_K.tent, n: 1, ti: [20], sz: [.22, .22], rt: [0, 0], cs: [G2.tdk || ascMix(ascRGB(G2.col), [14, 8, 26], .55)], ce: null, al: .75, P: () => [.95, 0, 0, u], fix: cs, o: { dark: 1, rnd: 1 } });
        out.push({ sec: "sig", k: MFX_K.tent, n: 1, ti: [j % 2 ? 9 : 0], sz: j % 2 ? [.09, .09] : [.2, .2], rt: [0, 0], cs: [j % 2 ? c3 : c2], ce: null, al: j % 2 ? .6 : .3, P: () => [.95, 0, 0, u], fix: cs, o: {} }); } break;
    case "shark": g("wake", 16, [21], [.14, .18], [.3, .36], [c2], [c3], .6, () => [.6, 1.8, 0, 0]); g("wake", 14, [0], [.07, .09], [0, 0], [c3], null, .7, () => [0, 0, .45, 1]); break;
    case "starhive": g("drone", 22, [14], [.07, .09], [0, 0], [c3, c2], null, .9, (i, r) => [sgn(i) * 1.2, 1.1 + .3 * r(1), (r(2) - .5) * .4, 0]); break;
    case "whale": g("orbit", 5, [20], [.5, .6], [0, 0], [c2], null, .14, () => [.05, 1.4, .1, 0], { rnd: 1 }); g("rise", 8, [10], [.06, .08], [.15, .2], [c3], null, .6, () => [.5, .3, .4, 0]); break;
    case "tortoise": g("surf", 14, [11], [.14, .17], [0, 0], [c2, c3], null, .7, () => [0, .6, .05, 0], { rnd: 1 }); break;
    case "maw": g("spiral", 26, [2, 0], [.05, .08], [.08, .12], [c3, c2], [c1], .85, () => [0, 0, 0, 0]); out.push({ sec: "sig", k: MFX_K.ring, n: 1, ti: [20], sz: [.75, .75], rt: [0, 0], cs: ["#06030c"], ce: null, al: .7, P: () => [0, 0, -.65, 1], o: { dark: 1, rnd: 1 } }); break;
    case "cage": g("cage", 48, [20], [.11, .13], [0, 0], [MFX_DK(G2.col)], null, .6, () => [.08, 1.05, .35, 8], { dark: 1, rnd: 1 }); g("cage", 32, [0], [.05, .06], [0, 0], [c2], null, .7, () => [.08, 1.08, .35, 8]); break;
    case "serpent": g("coil", 30, [11, 0], [.1, .13], [0, 0], [c2, c3], null, .8, () => [.04, 1.5, 0, 0], { rnd: 1 }); break;
    case "seals": g("ring", 5, [22], [.24, .28], [0, 0], [c3], null, .85, () => [.12, 1.3, .1, 0]); break;
    case "web": for (const R of [.75, 1.05, 1.35]) g("ring", 16, [2], [.04, .05], [0, 0], [c3], null, .7, () => [.02, R, -.05, 0]); g("drone", 1, [14], [.12, .12], [0, 0], [c2], null, .9, () => [.15, 1.2, 0, 0]); break;
    case "wings": g("wings", 28, [21], [.16, .2], [0, 0], [c2, c3], null, .6, () => [.95, 0, 0, 0]); break;
    case "comet": g("trail", 22, [0], [.12, .2], [.25, .3], [c3], [c1], .7, () => [4, .35, 0, 0]); out.push({ sec: "sig", k: MFX_K.ring, n: 1, ti: [0], sz: [.6, .6], rt: [0, 0], cs: [c2], ce: null, al: .35, P: () => [0, 0, .9, 1], o: {} }); break;
    case "rocks": g("orbit", 10, [15], [.12, .2], [0, 0], [ascMix(ascRGB(G2.col), [110, 90, 70], .6)], null, .95, (i, r) => [sgn(i) * .1, 1.3 + .3 * r(1), (r(2) - .5) * .3, 0], { dark: 1, rnd: 1, spin: .3 }); break;
    case "corona": g("corona", 30, [0, 1], [.1, .16], [.25, .35], [c3, c2], [c1], .7, () => [.6, 1.15, 0, 0]); break;
    case "ice": g("surf", 14, [4], [.15, .17], [0, 0], [c3], null, .9, () => [0, 1, .06, 0], { rnd: 1 }); g("orbit", 10, [4], [.06, .08], [0, 0], [c2], null, .7, (i, r) => [sgn(i) * .1, 1.15, (r(1) - .5) * .3, 1], { rnd: 1, spin: .2 }); break;
    case "vines": g("coil", 26, [9], [.08, .1], [0, 0], [c2, c3], null, .8, () => [.03, 2.2, 0, 0], { rnd: 1 }); break;
    case "storm": g("surf", 14, [8], [.18, .22], [0, 0], [c3], null, .9, () => [2.6, 0, .05, 0], { rnd: 1 }); g("swirl", 8, [20], [.3, .36], [0, 0], [MFX_DK(G2.col)], null, .45, () => [.2, 1, .2, 0], { dark: 1, rnd: 1 }); break;
    case "halo": g("ring", 24, [0, 2], [.06, .08], [0, 0], [c3, c2], null, .85, () => [.06, .55, .45, 0]); break;
    case "mimic": g("orbit", 6, [11], [.14, .16], [0, 0], [c2], null, .4, (i, r) => [sgn(i) * .1, 1.2, (r(1) - .5) * .2, 0], { rnd: 1 }); break;
    case "eyes": g("surf", 8, [16], [.15, .18], [0, 0], [c3], null, .9, () => [0, .5, .07, 0]); break;
    case "claws": g("orbit", 6, [17], [.18, .22], [0, 0], [c2, c3], null, .85, (i, r) => [sgn(i) * .12, 1.25, (r(1) - .5) * .2, 0], { rnd: 1, spin: .2 }); g("rise", 10, [10], [.05, .07], [.2, .28], [c3], null, .6, () => [.5, .3, .35, 0]); break;
    case "reticle": g("ring", 3, [18], [.4, .46], [0, 0], [c3], null, .6, () => [.1, .95, .12, 0], { rnd: 1 }); g("surf", 6, [18], [.12, .14], [0, 0], [c2], null, .8, () => [.6, 0, .05, 0]); break;
    case "rings": for (const R of [.9, 1.2, 1.5]) g("ring", 16, [0], [.06, .07], [0, 0], [c2, c3], null, .7, () => [.05 * (R > 1 ? -1 : 1), R, 0, 0]); break;
    case "chains": g("coil", 24, [19], [.1, .12], [0, 0], [c3], null, .8, () => [.02, 1.2, 0, 0], { rnd: 1 }); break;
    default: g("orbit", 12, [0], [.06, .08], [0, 0], [c3], null, .7, (i, r) => [sgn(i) * .2, 1.15, (r(1) - .5) * .3, 1.4]); } }
function mfxRecipe(D, q, lite, dl) { const out = [], A = D.a, B = D.b, tier = sfxTier(D), ma = Math.max(D.ma | 0, D.mb | 0), mm = (lite ? .72 : 1) * (q >= 3 ? 1 : .62) * (ma >= 3 ? 1.2 : 1), hy = D.hy >= 0 ? SFX_FAMS[D.hy] : null;
  const fam = hy || A.fam, TT = MFX_TR[fam] || [0, 2], TA = A, TB = B || A;
  /* the trail: 4 pieces short, 6 longer, 8 the longest; mastery 2+ longer still */
  const tn = tier >= 8 ? 30 : tier >= 6 ? 22 : tier >= 4 ? 16 : 6, tl = (tier >= 8 ? 3.2 : tier >= 6 ? 2.3 : tier >= 4 ? 1.6 : .9) + (ma >= 2 ? .5 : 0);
  out.push({ sec: "trail", k: MFX_K.trail, n: Math.max(4, Math.round(tn * Math.min(1, mm * 1.1))), ti: TT, sz: [.13, .22], rt: [.32, .42], cs: [TA.c3, TB.c3], ce: [TA.c1], al: tier >= 4 ? .75 : .45, P: () => [tl, .32, 0, 0], o: { rnd: TT[0] !== 1 && TT[0] !== 21 } });
  if (tier < 4) { out.push({ sec: "core", k: MFX_K.orbit, n: Math.round(10 * mm), ti: [0, 2], sz: [.07, .1], rt: [0, 0], cs: [A.c3, A.c2], ce: null, al: .8, P: (i, r) => [(i % 2 ? 1 : -1) * .08, 1.1 + .2 * r(1), (r(2) - .5) * .3, 1.2], o: {} }); return out; }
  const tk = tier >= 6 ? 1 : .7;
  if (hy) mfxFam(hy, A, B, out, "core", mm * tk);
  else if (B) { mfxFam(A.fam, A, null, out, "core", mm * tk * .6); mfxFam(B.fam, B, null, out, "core", mm * tk * .5); }
  else mfxFam(A.fam, A, null, out, "core", mm * tk);
  if (tier >= 6 && !B) mfxFam(A.fam, A, null, out, "detail", mm * (tier >= 8 ? .5 : .3));
  try { const G2 = sgSig(A.k); mfxSig(G2, out, mm * (tier >= 6 ? 1 : .6)); } catch (e) {}
  if (ma >= 1) out.push({ sec: "detail", k: MFX_K.ring, n: 12, ti: [22], sz: [.07, .08], rt: [0, 0], cs: [A.c3], ce: null, al: .75, P: () => [.1, 1.35, -.05, 0], o: {} });
  if (ma >= 5) out.push({ sec: "detail", k: MFX_K.ring, n: 16, ti: [22, 2], sz: [.06, .07], rt: [0, 0], cs: [A.c2, A.c3], ce: null, al: .65, P: () => [-.06, 1.6, .08, 0], o: {} });
  if (dl) out.push({ sec: "detail", k: MFX_K.rise, n: Math.round((4 + dl * 3) * mm), ti: [2, 23], sz: [.04, .06], rt: [.15, .22], cs: ["#ffb347", "#ffe2a0"], ce: ["#ff8a30"], al: .7, P: () => [.55, .2, .5, 0], o: {} });
  return out; }
/* the shared geometry for one look: additive and dark particles, ordered trail, element, extras (the draw range picks how much) */
function mfxGeo(D, q, lite, dl) { const key = D.key + "|" + q + (lite ? "l" : "") + "|" + (dl | 0); let G0 = MFX.geo.get(key); if (G0) { G0.ref++; return G0; }
  const rec = mfxRecipe(D, q, lite, dl), cap = Math.round(MFX_B[q].cap * (lite ? .8 : 1)), ord = { trail: 0, core: 1, sig: 2, detail: 3 }; rec.sort((a, b) => ord[a.sec] - ord[b.sec]);
  const build = (dark) => { const L = rec.filter(g => !!g.o.dark === dark); let N = 0; for (const g2 of L) N += g2.n; N = Math.min(N, dark ? Math.round(cap * .3) : cap); const pos = new Float32Array(N * 3), aB = new Float32Array(N * 4), aC = new Float32Array(N * 4), aE = new Float32Array(N * 4), aD = new Float32Array(N * 4);
    const ends = { trail: 0, core: 0, sig: 0, detail: 0 }; let n = 0, gi = 0;
    for (const g2 of L) { const h = ascHash("mfx" + key + gi++), rr = (i, kk) => ascR(i, kk, h);
      for (let i = 0; i < g2.n && n < N; i++, n++) { const r = kk => rr(i, kk), cs = ascC3(g2.cs[i % g2.cs.length]), ce = ascC3((g2.ce || g2.cs)[i % (g2.ce || g2.cs).length]), P = g2.P(i, r);
        pos[n * 3] = r(1); pos[n * 3 + 1] = g2.fix != null ? g2.fix : (g2.k === MFX_K.orbit || g2.k === MFX_K.ring || g2.k === MFX_K.cage || g2.k === MFX_K.drone) ? (i + r(2) * .5) / g2.n : r(2); pos[n * 3 + 2] = r(3);
        aB[n * 4] = g2.k; aB[n * 4 + 1] = g2.ti[i % g2.ti.length]; aB[n * 4 + 2] = (g2.sz[0] + (g2.sz[1] - g2.sz[0]) * r(4)) * MFX_SZ; aB[n * 4 + 3] = g2.rt[0] + (g2.rt[1] - g2.rt[0]) * r(5);
        aC[n * 4] = cs.r; aC[n * 4 + 1] = cs.g; aC[n * 4 + 2] = cs.b; aC[n * 4 + 3] = g2.al; aE[n * 4] = ce.r; aE[n * 4 + 1] = ce.g; aE[n * 4 + 2] = ce.b; aE[n * 4 + 3] = (g2.o.spin || 0) * (r(6) > .5 ? 1 : -1) + (g2.o.rnd ? 100 : 0);
        aD.set(P, n * 4); }
      ends[g2.sec] = n; }
    if (!n) return null; const ge = new TH.BufferGeometry(); ge.setAttribute("position", new TH.BufferAttribute(pos, 3)); ge.setAttribute("aB", new TH.BufferAttribute(aB, 4)); ge.setAttribute("aC", new TH.BufferAttribute(aC, 4));
    ge.setAttribute("aE", new TH.BufferAttribute(aE, 4)); ge.setAttribute("aD", new TH.BufferAttribute(aD, 4)); ge.boundingSphere = new TH.Sphere(new TH.Vector3(), 6);
    const t = ends.trail; ge.userData.ends = [t, Math.max(t, ends.core, ends.sig), n]; return ge; };
  G0 = { key, ref: 1, add: build(false), dark: build(true) }; MFX.geo.set(key, G0); MFX.stat.pts += (G0.add ? G0.add.attributes.position.count : 0) + (G0.dark ? G0.dark.attributes.position.count : 0); return G0; }
function mfxGeoFree(G0) { if (!G0) return; G0.ref--; if (G0.ref > 0) return; /* kept for a while: fleets are rebuilt often; the oldest unused looks go once there are many */
  let n = 0; for (const v of MFX.geo.values()) if (v.ref <= 0) n++; if (n <= 12) return; for (const [k, v] of MFX.geo) { if (v.ref > 0) continue; try { v.add && v.add.dispose(); v.dark && v.dark.dispose(); } catch (e) {} MFX.geo.delete(k); if (--n <= 8) break; } }

/* ---------- the aura: an animated noise shell round the hull, one shared sphere, one material per look ---------- */
const MFX_AVS = `varying vec3 vO; varying vec3 vN; varying vec3 vV; void main() { vO = position; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const MFX_AFS = `uniform float uT, uMode, uAmp; uniform vec3 uC1, uC2, uC3; varying vec3 vO; varying vec3 vN; varying vec3 vV;
float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * .55 + vn(p * 2.1 + 3.7) * .3 + vn(p * 4.3 + 7.1) * .15; }
void main() { float fr = 1. - abs(dot(normalize(vN), normalize(vV))), rim = pow(fr, 1.5), t = uT; vec3 p = vO; vec2 w = vec2(p.x * 1.7 + p.z * 2.3, p.y); float m = 0.; vec3 col = uC2;
  if (uMode < .5) { float n = fbm(vec2(w.x * 1.6, w.y * 2.4 - t * .55)); m = smoothstep(.5, .85, n + p.y * .4) * smoothstep(-.6, .2, p.y); col = mix(uC1, uC3, smoothstep(.55, .9, n)); }
  else if (uMode < 1.5) { vec2 g = w * vec2(3., 4.) + vec2(t * .03, 0.); vec2 c = abs(fract(g) - .5); float e = smoothstep(.08, 0., min(.5 - c.x, .5 - c.y) * (.6 + .8 * h21(floor(g)))); m = e * (.4 + .6 * vn(g * .5 + t * .1)); col = mix(uC2, uC3, h21(floor(g))); }
  else if (uMode < 2.5) { float n = fbm(vec2(w.x * 1.3 - t * .3, p.y * 5. + sin(w.x * 2. + t * .2))); m = smoothstep(.5, .82, n); col = mix(uC1, uC2, n); }
  else { float sc = .5 + .5 * sin(p.y * 46. - t * 2.), gr = smoothstep(.04, 0., abs(fract(w.x * 3.) - .5) - .45), bar = exp(-pow(fract(t * .08) * 2.6 - 1.3 - w.x * .4, 2.) * 8.); m = (sc * .35 + gr * .5) * (.4 + bar) + smoothstep(.03, 0., abs(fbm(w * 2.5 + t * .4) - .5)) * .8; col = mix(uC2, uC3, bar); }
  float a = clamp(m * rim * (1. - smoothstep(.7, .98, fr)) * uAmp, 0., .6); /* fades out at the very edge: no bubble outline */ gl_FragColor = vec4(min(col * a * 1.4, vec3(.9)), a); }`;
const MFX_AMODE = { flame: 0, magma: 0, steam: 2, frost: 1, shard: 1, lattice: 1, obsidian: 1, lens: 1, sand: 2, smoke: 2, spore: 2, tide: 2, dust: 2, storm: 3, aurora: 2, holo: 3, arc: 3 };
function mfxAura(D) { let A = MFX.am.get(D.key); if (A) { A.ref++; return A; } const fam = D.hy >= 0 ? SFX_FAMS[D.hy] : D.a.fam, B = D.b || D.a;
  const m = new TH.ShaderMaterial({ uniforms: { uT: { value: 0 }, uMode: { value: MFX_AMODE[fam] || 0 }, uAmp: { value: sfxTier(D) >= 8 ? .9 : sfxTier(D) >= 6 ? .75 : .6 }, uC1: { value: new TH.Vector3().fromArray(D.a.v1) }, uC2: { value: new TH.Vector3().fromArray(B.v2) }, uC3: { value: new TH.Vector3().fromArray(D.a.v3) } },
    vertexShader: MFX_AVS, fragmentShader: MFX_AFS, transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false });
  A = { key: D.key, ref: 1, m }; MFX.am.set(D.key, A); return A; }
function mfxAuraFree(A) { if (!A) return; if (--A.ref > 0) return; try { A.m.dispose(); } catch (e) {} MFX.am.delete(A.key); }
/* v1307's hull shell, with one shared material per look (was one per fleet) */
function mfxShellMat(D, G1, q, lite) { const key = D.key + "|" + q + (lite ? "l" : "") + "|" + (G1.len || 1).toFixed(2); let S0 = MFX.sm.get(key); if (S0) { S0.ref++; return S0; }
  S0 = { key, ref: 1, m: sfxMat3(D, (G1.len || 1) * .5, (G1.len || 1) * .006, q), t: -1, D, q, lite }; MFX.sm.set(key, S0); return S0; }
function mfxShellFree(S0) { if (!S0) return; if (--S0.ref > 0) return; try { S0.m.dispose(); } catch (e) {} MFX.sm.delete(S0.key); }

/* ---------- the map: one flagship's effect ---------- */
function mfxPlace(o, s0, k, sx, sy, sz) { const M = MFX.m4; MFX.e.set(s0.rx || 0, s0.ry || 0, s0.rz || 0); MFX.q.setFromEuler(MFX.e); MFX.v.set(s0.px || 0, s0.py || 0, s0.pz || 0); MFX.sv.set(k * (sx || 1), k * (sy || 1), k * (sz || 1)); M.compose(MFX.v, MFX.q, MFX.sv); o.matrixWorld.multiplyMatrices(o.userData.grp.matrixWorld, M); }
function mfxMapAdd(grp, eng, slots, G1, look, flag) { const s0 = slots.find(q => q.k === "flagship"); if (!s0 || !eng || !TH) return; const q = mfxQ(); if (!q) return;
  const u = look.__u, D = look.sfxD || (u === G.me ? sfxMine() : u ? sfxOfU(u, look) : sfxOfLook(look)); if (!D) return; const lite = !!look.lite, tier = sfxTier(D);
  let dl = 0; try { const I = sgInfo(D); dl = I ? I.dl | 0 : 0; } catch (e) {}
  const G0 = mfxGeo(D, q, lite, dl), Lm = (G1.len || 1) * .5, hw = Math.max(.16, Math.min(.7, (G1.wid || .4) / (G1.len || 1))), hull = [hw, Math.max(.12, hw * .5), 1];
  const o = { D, q, G0, tier, lv: 2, sh: false, grp, s0, hull, pts: [], shells: [], aura: null, A: null, S0: null, e: null, k: 1, fade: lite ? .8 : 1 };
  const kOf = () => Lm * (grp.userData.fz || 1) * FLAG_K;
  const mk = (geo, dark) => { if (!geo) return; const P = new TH.Points(geo, mfxMat(dark)); P.frustumCulled = false; P.matrixAutoUpdate = false; P.renderOrder = dark ? 11 : 13; P.userData.grp = grp; const ends = geo.userData.ends;
    P.onBeforeRender = (r, sc, cam, ge, m) => { mfxPlace(P, s0, kOf()); const U = m.uniforms; U.uT.value = ascNow() % MFX_T; U.uScale.value = eng.material.uniforms.uScale.value / Math.max(1e-6, grp.scale.x); /* the engines' scale already holds the fleet's size; the matrix holds it here */ U.uFade.value = s0.dead ? 0 : o.fade; U.uHull.value.fromArray(hull); m.uniformsNeedUpdate = true;
      ge.setDrawRange(0, dark ? (o.lv >= 1 ? ends[2] : 0) : o.lv >= 2 ? ends[2] : o.lv >= 1 ? ends[1] : ends[0]); };
    grp.add(P); o.pts.push(P); };
  mk(G0.add, false); mk(G0.dark, true);
  /* the noise shells: on the hull (v1307's shader on copies of the flagship's parts) and round it (the aura), only near and within budget */
  if (tier >= 4 && q >= 2) { const S0 = o.S0 = mfxShellMat(D, G1, q, lite), parts = new Set(Object.values(G1.parts || {}));
    for (const c of grp.children.slice()) { if (!c.isInstancedMesh || !parts.has(c.geometry)) continue; const im = new TH.InstancedMesh(c.geometry, S0.m, c.count); im.instanceMatrix = c.instanceMatrix;
      im.frustumCulled = false; im.matrixAutoUpdate = false; im.renderOrder = 12; Object.defineProperty(im, "visible", { get: () => c.visible && o.sh, set: () => {} });
      im.onBeforeRender = () => { const s = ascNow(); if (S0.t !== s) { S0.t = s; sfxSetU(S0.m.uniforms, D, s, q, lite ? .7 : 1, 1); } }; grp.add(im); o.shells.push(im); }
    if (!MFX.sph) MFX.sph = new TH.SphereGeometry(1, 28, 18); const A = o.A = mfxAura(D), am = new TH.Mesh(MFX.sph, A.m); am.frustumCulled = false; am.matrixAutoUpdate = false; am.renderOrder = 12; am.userData.grp = grp;
    Object.defineProperty(am, "visible", { get: () => o.sh && !s0.dead, set: () => {} });
    am.onBeforeRender = () => { mfxPlace(am, s0, kOf(), hw * 1.3 + .14, hull[1] * 2.2 + .16, 1.2); A.m.uniforms.uT.value = ascNow() % MFX_T; }; grp.add(am); o.aura = am; }
  grp.userData.sfx = o; grp.userData.mfx = o; }
function mfxMapFree(grp) { const o = grp && grp.userData.mfx; if (!o) { const r = MFX.free0 ? MFX.free0(grp) : null; return r; }
  try { for (const P of o.pts) { if (P.parent) P.parent.remove(P); } for (const s of o.shells) { if (s.parent) s.parent.remove(s); } if (o.aura && o.aura.parent) o.aura.parent.remove(o.aura); } catch (e) {}
  mfxGeoFree(o.G0); mfxAuraFree(o.A); mfxShellFree(o.S0); o.pts.length = 0; o.shells.length = 0; grp.userData.mfx = null; grp.userData.sfx = null; }
{ const a0 = sfxMapAdd, f0 = sfxMapFree; MFX.add0 = a0; MFX.free0 = f0;
  sfxMapAdd = function (grp, eng, slots, G1, look, flag) { if (MFX.legacy) return a0.apply(this, arguments); try { return mfxMapAdd(grp, eng, slots, G1, look, flag); } catch (e) { if (!MFX.err) { MFX.err = 1; console.warn("mfx map", e); } } };
  sfxMapFree = function (grp) { try { return mfxMapFree(grp); } catch (e) {} }; }

/* ---------- the budget, every map frame after the fleets' own level of detail: nearest full, then the element, then the trail ---------- */
{ const f0 = fleetLod; fleetLod = function (W, pxK) { const r = f0.apply(this, arguments); try { mfxLod(W, pxK); } catch (e) { if (!MFX.errL) { MFX.errL = 1; console.warn("mfx lod", e); } } return r; }; }
const MFX_L = [];
function mfxLod(W, pxK) { if (MFX.dead) return; const set = W.fleetSet; if (!set || !set.size) return; const cp = W.camera.position, L = MFX_L; L.length = 0;
  for (const g of set) { const o = g.userData.mfx; if (!o) continue; if (!o.e) o.e = (g.userData.groups || []).find(e => e.flag) || null; const e = o.e; let px = 0, ok = !!g.parent && !o.s0.dead;
    if (ok && e) { if (e.lv == null || e.lv >= 3) ok = false; else { const sc = g.matrixWorld.getMaxScaleOnAxis(); FL_S.center.setFromMatrixPosition(g.matrixWorld); px = e.len * FLAG_K * sc / Math.max(.1, FL_S.center.distanceTo(cp)) * pxK; } }
    o.px = px; if (ok && px > 2.5) L.push(o); else { o.lv = -1; o.sh = false; for (const P of o.pts) P.visible = false; } }
  L.sort((a, b) => b.px - a.px); const st = MFX.stat; st.fleets = L.length; st.full = st.core = st.trail = st.sh = 0;
  for (const o of L) { const B = MFX_B[o.q]; let lv = -1; if (st.full < B.full && o.px >= 26) { lv = 2; st.full++; } else if (st.core < B.core && o.px >= 11) { lv = 1; st.core++; } else if (st.trail < B.trail) { lv = 0; st.trail++; }
    o.lv = lv; o.sh = lv === 2 && o.tier >= 4 && o.q >= 2 && o.px >= 70 && st.sh < B.sh && !!(o.shells.length || o.aura); if (o.sh) st.sh++;
    for (const P of o.pts) P.visible = lv >= 0 && (P.material === MFX.mat || lv >= 1); } }
