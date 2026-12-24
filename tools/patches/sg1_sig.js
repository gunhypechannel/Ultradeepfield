/* ---------- v1309 SET SIGNATURES (owner approved "Yes please build it all": "How do we enhance each set even further for pyramids
   monsters etc, they should be even more dynamic and high visual and special effects").
   On top of its element family (v1307), every set's hull effect gets a signature drawn from where the set comes from:
   - Pyramid sets (the Pyramid Overlord's Conduit Bastion, the Vaultkeeper set of the Depths): gold hieroglyph cracks glowing across the
     hull, fine sand pouring off its edges, and the pyramid's eye opening slowly on the hull while it attacks.
   - Depth-forged pieces add a heat shimmer and more gold cracks the deeper they were forged (the Warden floor of a Signature piece, else
     the piece's rarity); this shows over any set.
   - Monster sets look like their creature: the Kraken's shadowy tentacles drifting round the hull, the Space Shark's fin-shaped wake, a
     Starhive swarm of tiny glowing drones, the Ghost Whale passing faintly behind the ship, crystal shell plates growing over the hull for
     the Crystal Tortoise (sg2_bestiary.js gives every other monster, hunt, season and invasion set its own creature motif).
   - Cube sets: cube shards orbit the ship, lock into a lattice shield when its fleet takes a hit, then break apart again.
   - Pirate sets: smoke trails, scorch marks, flickering engine sparks, a rough salvaged hull.
   - Mastery shows on the hull, one detail per level: 1 a glyph ring, 2 a longer trail, 3 more motes, 4 brighter seams, 5 a second ring
     and a crown of light, so other commanders see it (tech.stx).
   - Each signature has its creature's or its source's sound (WebAudio, slow and quiet) when the flagship enters a battle and when the
     Locker shows it.
   Drawn in the same pipeline as v1307: one more small shader program in the studio renderer for the hull-surface layers (cracks, plates,
   scorch embers, scales, circuitry, veins, heat shimmer, mastery seams) and textured sprites on the 2D canvas for the rest. Shown on the
   flagship in battle, the Flagship tab's hero, the Set Book preview and the Locker. Weak devices keep only a few particles.
   Other code can read a set's signature with window.SFX_SIG(setKey) -> { kind, params }. ---------- */
const SG = { sig: new Map(), info: new WeakMap(), K: {}, V: {}, mat: null, sc: null, cam: null, quad: null, off: false, stat: { ms: 0, ms2: 0, n: 0 }, sil: {}, scor: new Map(), rgba: new Map(), g: {} };
const SG_SH = { "": 0, cracks: 1, plates: 2, scorch: 3, scales: 4, circuit: 5, veins: 6 };
/* the signature names the Set Book and the look card show */
const SG_NAME = { pyramid: "Pyramid glyphs", cube: "Cube lattice", pirate: "Salvaged and scorched", kraken: "Kraken tentacles", shark: "Fin wake", starhive: "Starhive swarm",
  whale: "Passing leviathan", tortoise: "Crystal shell" };
/* set key -> [kind, hull layer, variant, Bestiary painting (art/mon) for the creatures that pass behind the ship] */
const SG_DEF = { bovl: ["pyramid", "cracks", 0], vkp: ["pyramid", "cracks", 1],
  xcube: ["cube", "circuit", 0], bomg: ["cube", "circuit", 1], tcq: ["cube", "circuit", 2],
  xpirate: ["pirate", "scorch", 0], btyr: ["pirate", "scorch", 1],
  bkrk: ["kraken", "veins", 0], hsquid: ["kraken", "veins", 1], hkegg: ["kraken", "veins", 2], ckbreak: ["kraken", "veins", 3],
  hshark: ["shark", "scales", 0], hmanta: ["shark", "", 1], epred: ["shark", "scales", 2],
  hwasp: ["starhive", "", 0], bbrd: ["starhive", "veins", 1], eswarm: ["starhive", "circuit", 2],
  hghost: ["whale", "", 0, "ghostwhale"], hlevi: ["whale", "scales", 1, "slevi"],
  htort: ["tortoise", "plates", 0], hsent: ["tortoise", "plates", 1], bcol: ["tortoise", "plates", 2], ctyrant: ["tortoise", "plates", 3] };
const SG_GOLD = ["#a8681a", "#ffc94a", "#fff0c0"];
/* the Vaultkeeper set (the Depths) is not in BSET: it gets a look of its own, gold sand */
SFX_FAMK.vkp = "sand";
{ const s0 = sfxSet; sfxSet = function (k) { if (k !== "vkp") return s0.apply(this, arguments); let o = STFX.set.get(k); if (o) return o; const fam = "sand", h = ascHash("sfx:" + k), r = i => ascR(i, 17, h), C = ascRGB("#e8c25a"), P = SFX_PAL[fam];
    const c1 = ascMix(C, ascRGB(P[0]), .3), c2 = ascMix(C, ascRGB("#fff0c0"), .45), c3 = ascMix(C, ascRGB(P[1]), .55);
    o = { k, n: "Vaultkeeper", fam, fid: SFX_FAMS.indexOf(fam), col: "#e8c25a", c1, c2, c3, v1: sfxV3(c1), v2: sfxV3(c2), v3: sfxV3(c3), h, P: [.8 + r(1) * .5, .78 + r(2) * .44, (r(3) - .5) * .7, r(4)], spr: 10, snd: [r(5), r(6), r(7)] };
    STFX.set.set(k, o); return o; }; }
/* the same look as v1307, with the Vaultkeeper set counted */
const sgKnown = k => !!(BSET[k] || k === "vkp");
sfxDesc = function (c, mas) { if (!c) return null; const ks = Object.keys(c).filter(k => sgKnown(k) && c[k] >= 2).sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1)); if (!ks.length) return null;
  const a = sfxSet(ks[0]), na = Math.min(8, c[ks[0]]), k2 = ks[1] && c[ks[1]] >= 4 && na >= 4 ? ks[1] : null, b = k2 ? sfxSet(k2) : null; let hy = -1, hn = "";
  if (b) { const pair = [a.fam, b.fam].sort().join("+"), hf = SFX_HYB[pair]; if (hf) { hy = SFX_FAMS.indexOf(hf); hn = SFX_FAMN[hf]; } else hn = `${SFX_FAMN[a.fam]} and ${SFX_FAMN[b.fam]}`; }
  const ma = mas ? mas(a.k) : 0, mb = b && mas ? mas(b.k) : 0;
  return { a, na, b, nb: b ? c[k2] : 0, hy, hn, ma, mb, key: `${a.k}${na}${b ? "+" + b.k : ""}${hy}m${ma}${mb}` }; };

/* ---------- one set's signature ---------- */
function sgKindOf(k) { const d = SG_DEF[k]; if (d) return d; const kd = typeof MS_KIND !== "undefined" ? MS_KIND[k] : ""; return kd === "g" ? ["corona", "", ascHash(k) % 4] : ["swarmmotes", "", 0]; }
function sgSig(k) { if (!k || !sgKnown(k)) return null; let g = SG.sig.get(k); if (g) return g; const A = sfxSet(k); if (!A) return null; const d = sgKindOf(k), h = ascHash("sg:" + k), r = i => ascR(i, 23, h);
  const pyr = d[0] === "pyramid", c1 = pyr ? ascMix(ascRGB(SG_GOLD[0]), ascRGB(A.col), .25) : A.c1, c2 = pyr ? ascMix(ascRGB(SG_GOLD[1]), ascRGB(A.col), .2) : A.c2, c3 = pyr ? SG_GOLD[2] : A.c3;
  const src = ((BSET[k] || {}).src || []).find(x => /^m:[a-z]/i.test(x)), mon = d[3] || (src ? src.slice(2) : "");
  g = { k, A, kind: d[0], sh: d[1] || "", shid: SG_SH[d[1] || ""] || 0, v: d[2] | 0, mon, c1, c2, c3, col: A.col, h, r: [r(1), r(2), r(3), r(4), r(5), r(6)], dark: ascMix(ascRGB(A.col), [6, 4, 14], .78),
    v1: sfxV3(c1), v2: sfxV3(c2), v3: sfxV3(c3), name: (typeof SG_NAME !== "undefined" && SG_NAME[d[0]]) || "Signature" };
  SG.sig.set(k, g); return g; }
/* what other code can read: the kind of signature a set has and its parameters */
window.SFX_SIG = k => { try { const g = sgSig(k); if (!g) return null; return { kind: g.kind, params: { name: g.name, layer: g.sh || null, variant: g.v, creature: g.mon || null, colours: [g.c1, g.c2, g.c3], sound: g.kind } }; } catch (e) { return null; } };
const sgRgba = hex => { let s = SG.rgba.get(hex); if (!s) { const c = ascRGB(hex); s = `rgba(${c[0]},${c[1]},${c[2]},1)`; SG.rgba.set(hex, s); } return s; };
const sgTierK = n => n >= 8 ? 1 : n >= 6 ? .92 : n >= 4 ? .8 : .42;

/* ---------- Depth-forged: how deep the worn pieces were forged (0 none .. 5), mine from my gear, others from tech.stx ("df3") ---------- */
function sgDepthOf(items) { let dl = 0, n = 0; for (const it of items || []) { if (it.df) { n++; dl = Math.max(dl, Math.max(1, (it.t | 0) - 4)); } if (it.set === "vkp") dl = Math.max(dl, it.sgf ? Math.ceil(Math.min(100, it.sgf) / 20) : Math.max(1, (it.t | 0) - 4)); }
  if (n >= 4) dl++; return Math.max(0, Math.min(5, dl)); }
function sgDepthMine() { try { if (!S || !S.fs || !fsBuilt()) return 0; const f = fsOf(), key = f.v + "|" + JSON.stringify(f.eq); if (SG.dmK === key) return SG.dm; SG.dmK = key; SG.dm = sgDepthOf(fsEquipped(f)); return SG.dm; } catch (e) { return 0; } }
const sgPubX = x => { try { const d = sgDepthMine(); return d ? ("df" + d + (x ? "." + x : "")).slice(0, 60) : x; } catch (e) { return x; } };
{ const u0 = sfxOfU; sfxOfU = function (u, L) { const D = u0.apply(this, arguments); try { if (D && u && u !== G.me) { const p = G.players && G.players[u], m = /(?:^|\.)df(\d)/.exec(String(((p || {}).tech || {}).stx || "")); D.sgDl = m ? Math.min(5, +m[1]) : 0; } } catch (e) {} return D; }; }

/* the description a draw works from, cached per look */
function sgInfo(D) { let I = SG.info.get(D); if (I) return I; const g = sgSig(D.a.k); if (!g) return null; const mine = D === STFX.mine || D === STFX.force;
  I = { g, g2: D.b ? sgSig(D.b.k) : null, n: D.na, tk: sgTierK(D.na), ma: Math.max(D.ma | 0, D.mb | 0), dl: mine && !STFX.force ? sgDepthMine() : (D.sgDl | 0) };
  if (STFX.force && STFX.force.sgDl) I.dl = STFX.force.sgDl; SG.info.set(D, I); return I; }

/* ---------- when it attacks and when its fleet is hit: from the battle, or a slow rhythm in the previews ---------- */
const sgEnv = (ms, a, h, c) => ms < 0 ? 0 : ms < a ? ascSS(0, 1, ms / a) : ms < h ? 1 : ms < c ? 1 - ascSS(0, 1, (ms - h) / (c - h)) : 0;
function sgState(o, now) { const st = o.sgSt || (o.sgSt = { atk: 0, hit: -1, hk: 0 }); let aT = o.sgAt, hT = o.sgHt;
  if (!o.idx) { if (!o.sgT0) o.sgT0 = now; const ph = (now - o.sgT0) / 1000; aT = ph > 2.5 ? now - ((ph - 2.5) % 9) * 1000 : null; hT = ph > 5 ? now - ((ph - 5) % 8) * 1000 : null; }
  st.atk = aT ? sgEnv(now - aT, 1300, 3600, 5200) : 0; st.hit = hT ? (now - hT) / 1000 : -1; return st; }

/* ---------- the hull-surface layers: one shader, fed the same hull features as v1307 ---------- */
const SG_FS = `uniform sampler2D uF; uniform vec2 uTx, uBox; uniform float uT, uK, uV, uN, uDf, uMs, uHit, uAtk, uQ, uSeed, uAmp; uniform vec3 uC1, uC2, uC3; varying vec2 vUv;
float h21(vec2 p) { p = mod(p, 289.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h22(vec2 p) { p = mod(p, 289.); return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { if (float(i) >= uQ) break; s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7); a *= .5; } return s / (1. - pow(.5, uQ)); }
vec3 vor(vec2 p) { vec2 i = floor(p), f = fract(p); float d1 = 8., d2 = 8.; vec2 id = vec2(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 r = g + h22(i + g) - f; float d = dot(r, r); if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d; } return vec3(sqrt(d1), sqrt(d2), h21(id)); }
float seg(vec2 c, vec2 a, vec2 b, float w) { vec2 pa = c - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return smoothstep(w, w * .3, length(pa - ba * h)); }
float bit(float v, float k) { return mod(floor(v / pow(2., k)), 2.); }
/* a hieroglyph in a cell: an eye, a reed, a wave, an ankh-like loop, a bird's line, drawn from strokes */
float glyph(vec2 c, float hb) { float w = .07, g = 0.;
  g += bit(hb, 0.) * seg(c, vec2(-.3, .05), vec2(.3, .05), w); g += bit(hb, 1.) * seg(c, vec2(0., -.35), vec2(0., .35), w); g += bit(hb, 2.) * smoothstep(.07, .02, abs(length(c - vec2(0., .18)) - .14));
  g += bit(hb, 3.) * seg(c, vec2(-.3, -.3), vec2(-.1, -.1), w) + bit(hb, 3.) * seg(c, vec2(-.1, -.1), vec2(.1, -.3), w) + bit(hb, 3.) * seg(c, vec2(.1, -.3), vec2(.3, -.1), w);
  g += bit(hb, 4.) * seg(c, vec2(-.3, .3), vec2(.3, .25), w); g += bit(hb, 5.) * smoothstep(.08, .02, abs(length(c * vec2(1., 1.8)) - .22)); return min(g, 1.); }
/* glowing cracks across the hull; n of them lit (0..1), each with glyphs along it and light running through */
vec3 cracks(vec2 p, float n, float H, float sc, vec3 cA, vec3 cB, vec3 cC) { vec2 pw = p * sc + uSeed * 3.; pw += (vec2(vn(pw * 2.3), vn(pw * 2.3 + 5.2)) - .5) * .45; vec3 v = vor(pw); float d = v.y - v.x, e = 1. - smoothstep(0., .08, d), lit = step(v.z, n), halo = exp(-d * 14.) * lit * H;
  float run = .55 + .45 * sin(uT * 1.1 - p.x * 4. - v.z * 30.), c = e * lit * H; vec2 gq = p * sc * 1.6; vec2 gi = floor(gq); float near = (1. - smoothstep(.12, .45, d)) * lit * H;
  float gl = glyph(fract(gq) - .5, floor(h21(gi + uSeed) * 64.)) * near * step(.3, h21(gi * 1.7)) * (.65 + .35 * sin(uT * .7 + h21(gi) * 9.));
  return cA * (c * .7 + halo * .35) + cB * c * run * 1.7 + cC * pow(e, 4.) * lit * H * run * .8 + cB * gl * 1.1; }
void main() { vec3 F = texture2D(uF, vUv).rgb; float H = F.r, S = F.g < .5 ? F.g * 2. * step(.5, F.r) : 0., Up = F.g > .5 ? (F.g - .5) * 2. : step(.5, F.r), Ha = F.b; vec2 p = (vUv - .5) * 2. * uBox;
  float dx = texture2D(uF, vUv + vec2(uTx.x, 0.)).r - texture2D(uF, vUv - vec2(uTx.x, 0.)).r, dy = texture2D(uF, vUv + vec2(0., uTx.y)).r - texture2D(uF, vUv - vec2(0., uTx.y)).r, R = clamp(length(vec2(dx, dy)) * 1.6, 0., 1.);
  vec3 col = vec3(0.); float t = uT;
  if (uK > .5 && uK < 1.5) { col += cracks(p * vec2(1., 1.4), uN, H, 5.2 + uV * .8, uC1, uC2, uC3); col += uC2 * uAtk * H * .12 * (.6 + .4 * sin(t * 2.)); }
  else if (uK < 2.5 && uK > .5) { /* shell plates growing over the hull: crystal, stone, crystal shards, coral, ice */
    vec3 v = vor(p * vec2(1., 1.4) * (5.6 + uV * .5) + uSeed * 5.); float edge = 1. - smoothstep(0., .06, v.y - v.x), cyc = fract(t / 30. + uSeed), grow = smoothstep(0., .4, cyc) * (1. - smoothstep(.9, 1., cyc));
    float ord = v.z * .45 + clamp(abs(p.x) / 1.3, 0., 1.) * .55, on = H * smoothstep(ord - .06, ord + .02, grow * 1.08), front = H * smoothstep(.1, 0., abs(grow * 1.08 - ord)) * step(.02, grow);
    float lt = .5 + .5 * sin(t * .35 + v.z * 6.283 + p.x * 1.3), sh = uV == 1. ? .25 : uV == 3. ? .45 : 1.;
    vec3 fc = uV == 3. ? uC2 * smoothstep(.35, .05, v.x) * .5 : uC1 * (.18 + .3 * v.z) * lt;
    col += on * (fc * (1.2 - v.x) + uC3 * pow(lt, 8.) * .55 * sh + uC2 * edge * (uV == 1. ? .25 : .45)) + uC3 * front * .5 + uC2 * R * on * .3; }
  else if (uK < 3.5 && uK > .5) { /* scorch: embers glowing at the edges of burnt patches, weld lines on the salvaged plates */
    float sc = fbm(p * vec2(3., 4.) + uSeed * 4.), ring = smoothstep(.06, 0., abs(sc - .56)), fl = .45 + .55 * vn(vec2(p.x * 5. + uSeed, t * 1.6));
    vec2 pg = p * vec2(3.2, 5.); vec2 pi = floor(pg + vec2(h21(vec2(floor(pg.y), 1.)) * .7, 0.)); vec2 pf = fract(pg + vec2(h21(vec2(floor(pg.y), 1.)) * .7, 0.));
    float weld = (smoothstep(.04, 0., min(pf.x, 1. - pf.x)) + smoothstep(.05, 0., min(pf.y, 1. - pf.y))) * step(.55, h21(pi)) * (.4 + .6 * vn(vec2(pf.x * 30. + pi.y, t * .4)));
    float burn = H * smoothstep(.5, .62, sc) * (.25 + .2 * fl); col += H * (ring * fl * mix(uC1, uC3, fl) * 1.8 + weld * uC2 * .55) + uC1 * burn * .5 + uC1 * R * .3 * fl; }
  else if (uK < 4.5 && uK > .5) { /* scales, with a glint sweeping along them */
    vec2 q = p * vec2(8., 12.); float row = floor(q.y); vec2 c = fract(q + vec2(mod(row, 2.) * .5, 0.)) - .5; float d = length(c * vec2(1., 1.25) - vec2(0., -.45)), ed = smoothstep(.06, 0., abs(d - .55));
    float gl = exp(-pow((p.x - (mod(t * .3 + uSeed * 4., 4.) - 2.)) * 2.6, 2.)); col += H * ed * (uC1 * .22 + uC3 * gl * 1.1) + uC2 * R * .25; }
  else if (uK < 5.5 && uK > .5) { /* circuitry: traces running over the plates with light pulsing along them */
    vec2 q = p * vec2(9., 13.) + uSeed * 9.; vec2 ci = floor(q), cf = fract(q); float hx = step(.4, h21(ci)), hy = step(.5, h21(ci + 7.3));
    float tr = hx * smoothstep(.07, 0., abs(cf.y - .5)) + hy * smoothstep(.07, 0., abs(cf.x - .5)), node = step(.8, h21(ci + 3.1)) * smoothstep(.16, .08, length(cf - .5));
    float pl = pow(.5 + .5 * sin((ci.x + ci.y) * .9 - t * 2.2), 6.); col += H * (tr * (uC1 * .3 + uC3 * pl * 1.1) + node * uC2 * (.6 + .4 * pl)) + uC2 * R * .3 + uC3 * uHit * H * tr * .8; }
  else if (uK < 6.5 && uK > .5) { /* veins: living veins under the plates, pulsing */
    float r = 1. - abs(fbm(p * 2.4 + vec2(t * .03, uSeed * 3.)) * 2. - 1.), vein = pow(r, 11.), pl = .6 + .4 * sin(t * 1.2 - p.x * 3.5 + uSeed * 6.);
    col += H * vein * pl * mix(uC1, uC3, vein) * 1.3 + uC1 * R * .2; }
  if (uDf > 0.) { /* Depth-forged: gold cracks, more of them the deeper it was forged, and heat shimmer rising off the hull */
    col += cracks(p * vec2(1.1, 1.5) + 4.2, uDf, H, 6.5, vec3(.55, .32, .08), vec3(1., .74, .3), vec3(1., .93, .75)) * .8;
    float hz = (1. - H) * smoothstep(.05, .45, Up) * smoothstep(1., .55, Up) * smoothstep(.04, .4, Ha), w = sin(p.y * 34. + fbm(vec2(p.x * 2.6, p.y * 1.6 - t * .5)) * 7. - t * 2.4);
    col += vec3(1., .62, .25) * hz * smoothstep(.8, 1., w) * smoothstep(.45, .7, vn(vec2(p.x * 4., p.y * 3. - t * .7))) * (.2 + .12 * uDf) + vec3(1., .45, .12) * H * S * .25 * uDf + vec3(1., .5, .2) * R * .18 * uDf; }
  if (uMs > 0.) col += uC3 * S * .7 * (.75 + .25 * sin(t * .8 + p.x * 2.)) + uC2 * R * .25;
  col = min(col * uAmp, vec3(.92)); gl_FragColor = vec4(col, max(col.r, max(col.g, col.b))); }`;
function sgMat() { if (SG.mat) return SG.mat; const u = {}; for (const k of ["uT", "uK", "uV", "uN", "uDf", "uMs", "uHit", "uAtk", "uQ", "uSeed", "uAmp"]) u[k] = { value: 0 }; for (const k of ["uC1", "uC2", "uC3"]) u[k] = { value: new TH.Vector3() };
  u.uF = { value: null }; u.uTx = { value: new TH.Vector2() }; u.uBox = { value: new TH.Vector2(SFX_PX, SFX_PY) };
  SG.mat = new TH.ShaderMaterial({ uniforms: u, vertexShader: SFX_VS2, fragmentShader: SG_FS, transparent: true, depthTest: false, depthWrite: false, blending: TH.NoBlending });
  SG.quad = new TH.Mesh(new TH.PlaneGeometry(2, 2), SG.mat); SG.quad.frustumCulled = false; SG.sc = new TH.Scene(); SG.sc.add(SG.quad); SG.cam = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1); return SG.mat; }
/* render the hull layers with the studio renderer into its corner and hand back the rectangle to copy (like sfxRender2) */
function sgRender2(o, I, F, w, h, st, q, amp, x0) { x0 = x0 | 0; const St = studio(); if (!St || !St.renderer || !F || !F.tex) return false; const R = St.renderer, g = I.g, u = sgMat().uniforms, t0 = performance.now();
  u.uT.value = ascNow(); u.uK.value = g.shid; u.uV.value = g.v; u.uN.value = g.kind === "pyramid" ? Math.min(1, .3 + .1 * Math.min(8, I.n) / 2 + .09 * I.ma + (g.v ? .05 * I.dl : 0)) : 0; u.uDf.value = I.dl ? .18 + I.dl * .16 : 0;
  u.uMs.value = I.ma >= 4 ? 1 : 0; u.uHit.value = st.hit >= 0 && st.hit < 2.4 ? 1 - st.hit / 2.4 : 0; u.uAtk.value = st.atk; u.uQ.value = q >= 3 ? 4 : 3; u.uSeed.value = (g.h % 997) / 997; u.uAmp.value = amp * (.75 + .25 * I.tk);
  u.uC1.value.fromArray(g.v1); u.uC2.value.fromArray(g.v2); u.uC3.value.fromArray(g.v3); u.uF.value = F.tex; u.uTx.value.set(1.5 / F.W, 1.5 / F.H); u.uBox.value.fromArray(F.box);
  const cv = R.domElement; if (cv.width < x0 + w || cv.height < h) R.setSize(Math.max(cv.width, x0 + w), Math.max(cv.height, h), false); const ch = cv.height, ac = R.autoClear; R.autoClear = false; R.setRenderTarget(null);
  R.setViewport(x0, 0, w, h); R.setScissor(x0, 0, w, h); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(true, false, false); try { R.render(SG.sc, SG.cam); } catch (e) {} R.setScissorTest(false); R.autoClear = ac; R.setViewport(0, 0, cv.width, cv.height);
  o.sgSrc = [cv, x0, ch - h, w, h]; SG.stat.ms = SG.stat.ms * .9 + (performance.now() - t0) * .1; return true; }
const sgNeedsSh = I => I.g.shid || I.dl || I.ma >= 4;

/* ---------- the 2D layers: a shared drawing context in hull units (x forward, y down, 1 = half the ship picture's width) ---------- */
function sgG(ctx, L, s, k, q, lo, st, I, pass) { const g = SG.g; g.c = ctx; g.L = L; g.px = 1 / L; g.s = s; g.k = k; g.q = q; g.lo = lo; g.st = st; g.I = I; g.pass = pass; return g; }
SG.g.spr = function (t, col, x, y, z, a) { if (a <= .004 || z <= 0) return; const c = this.c; c.globalAlpha = Math.min(1, a * this.k); c.drawImage(ascSpr(t, col), x - z / 2, y - z / 2, z, z); };
SG.g.glow = function (col, x, y, w, h, a) { if (a <= .004) return; const c = this.c; c.globalAlpha = Math.min(1, a * this.k); c.drawImage(glowSprite(sgRgba(col)), x - w / 2, y - h / 2, w, h); };
SG.g.N = function (n) { return Math.max(1, Math.round(n * (this.q >= 3 ? 1 : .65) * (this.lo ? .5 : 1) * (this.I.ma >= 3 ? 1.45 : 1))); };
SG.g.lw = function (px) { return Math.max(px, .6) * this.px * (this.L > 160 ? this.L / 160 : 1); };
const sgR = (i, k, h) => ascR(i, k, h);
/* a colour as a noisy texture to fill shapes with (never a flat colour), scaled to hull units */
function sgPat(hex, g) { const key = "p" + hex; let P = SG.rgba.get(key); if (!P) { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = hex; x.fillRect(0, 0, 64, 64); x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(64, true), 0, 0);
    x.globalCompositeOperation = "source-over"; x.globalAlpha = .35; x.fillStyle = sgRgba(ascMix(ascRGB(hex), [255, 255, 255], .3)); for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(sgR(i, 1, 5) * 64, sgR(i, 2, 5) * 64, 1 + sgR(i, 3, 5) * 2.5, 0, 6.283); x.fill(); }
    P = { c, p: null }; SG.rgba.set(key, P); } const pat = g.c.createPattern(P.c, "repeat"); try { pat.setTransform(new DOMMatrix([.005, 0, 0, .005, 0, 0])); } catch (e) {} return pat; }
/* the whole signature for one ship: layer 0 behind the hull, 1 over it; pass 2 (a picture under the canvas) draws both, the back one dimmer */
function sgDraw(ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { if (SG.off || !D || fade <= 0 || !L) return; const q = sfxQ(); if (!q) return; const I = sgInfo(D); if (!I) return;
  const t0 = performance.now(), lo = !!(opt && opt.lo), s = ascNow(), st = sgState(o, t0), sx = (opt && opt.fx) || 1;
  if ((pass === 1 || pass === 2) && I.n >= 4 && q >= 2 && !lo && sgNeedsSh(I)) { const F = (opt && opt.F) || (art ? (() => { try { return sfxFeat(art, q); } catch (e) { return null; } })() : null);
    const W = Math.round(Math.min(q >= 3 ? 560 : 320, Math.max(96, L * 2 * SFX_PX * (q >= 3 ? 1 : .6)))), Hh = Math.round(W * SFX_PY / SFX_PX);
    const pre = o.sgPreOk; o.sgPreOk = false;
    if (opt && opt.F) { if (pre || sgRender2(o, I, F, opt.w, opt.h, st, q, .95)) { const r = o.sgSrc; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1; ctx.drawImage(r[0], r[1], r[2], r[3], r[4], 0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore(); } }
    else if (pre || (F && sgRender2(o, I, F, W, Hh, st, q, (opt && opt.amp) || 1))) { const r = o.sgSrc; ctx.save(); ctx.translate(cx, cy); ctx.scale(face, 1); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = Math.min(1, fade);
      ctx.drawImage(r[0], r[1], r[2], r[3], r[4], -L * SFX_PX, -L * SFX_PY, L * 2 * SFX_PX, L * 2 * SFX_PY); ctx.restore(); } }
  ctx.save(); ctx.translate(cx, cy); ctx.scale(face * L * sx, L); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  const g = sgG(ctx, L, s, fade * I.tk, q, lo, st, I, pass); g.art = art; g.o = o; g.face = face;
  const run = (G2, k, lay) => { const f = SG.K[G2.kind]; if (f) try { g.k = k; f(g, G2, lay); } catch (e) { if (!SG.err) { SG.err = 1; console.warn("sg draw", G2.kind, e); } } };
  const back = pass === 2 ? .7 : 1, layers = pass === 0 ? [0] : pass === 1 ? [1] : [0, 1];
  for (const lay of layers) { const kk = fade * I.tk * (lay === 0 ? back : 1); ctx.globalCompositeOperation = "lighter";
    run(I.g, kk, lay); if (I.g2 && I.g2.kind !== I.g.kind) run(I.g2, kk * .55, lay); g.k = kk; g.G = I.g;
    try { if (I.dl) sgDepth2D(g, I.dl, lay); if (I.ma) sgMastery(g, I.g, I.ma, lay); } catch (e) {} }
  ctx.restore(); SG.stat.ms2 = SG.stat.ms2 * .9 + (performance.now() - t0) * .1; SG.stat.n++; }
/* the hull layers are rendered BEFORE v1307's own pass, beside it in the studio canvas, so both are copied out with one read of the WebGL
   canvas (a second read after new GPU work would cost a second full read-back on software GL) */
function sgPre(o, D, art, L, pass, opt) { o.sgPreOk = false; if (SG.off || !D || !art || pass === 0 || (opt && (opt.lo || opt.F))) return; const q = sfxQ(); if (q < 2) return; const I = sgInfo(D); if (!I || I.n < 4 || !sgNeedsSh(I)) return;
  let F = null; try { F = sfxFeat(art, q); } catch (e) { return; } const W = Math.round(Math.min(q >= 3 ? 560 : 320, Math.max(96, L * 2 * SFX_PX * (q >= 3 ? 1 : .6)))), Hh = Math.round(W * SFX_PY / SFX_PX);
  o.sgPreOk = sgRender2(o, I, F, W, Hh, sgState(o, performance.now()), q, (opt && opt.amp) || 1, W + 2); }
{ const d0 = sfxDraw2; sfxDraw2 = function (ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { try { sgPre(o, D, art, L, pass, opt); } catch (e) { o.sgPreOk = false; } const r = d0.apply(this, arguments); try { sgDraw(ctx, o, D, art, cx, cy, L, face, fade, pass, opt); } catch (e) { if (!SG.errD) { SG.errD = 1; console.warn("sg", e); } } return r; }; }

/* ---------- mastery on the hull: one visible detail per level ---------- */
function sgRing(g, G2, rx, ry, n, sp, h, lay, al) { const c = g.c, s = g.s; c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.3);
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * sp, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * rx, y = z * ry - .04;
    c.globalAlpha = Math.min(1, al * g.k * (.55 + .45 * Math.abs(z)) * (.75 + .25 * Math.sin(s * 1.3 + i))); ascRune(c, (G2.h + i * 7) % 24, x, y, h, Math.sin(s * .2 + i) * .3); c.stroke(); } }
function sgMastery(g, G2, m, lay) { const c = g.c, s = g.s;
  sgRing(g, G2, 1.18, .44, 16, .08, .07, lay, .8);
  if (m >= 2 && lay === 0) { const nt = g.N(10 + m * 3), len = .45 + .22 * m; for (let i = 0; i < nt; i++) { const ph = (s * .45 + i / nt) % 1, j = sgR(i, 71, G2.h) - .5; g.spr(G2.A.spr, i % 2 ? G2.c2 : G2.c3, -.8 - ph * len, -.02 + j * .08 + Math.sin(s + i) * .015 * ph, .07 * (1 - ph * .5), (1 - ph) * .7); } }
  if (m >= 3) { const nm = g.N(10); for (let i = 0; i < nm; i++) { const an = sgR(i, 72, G2.h) * 6.283 + s * (.1 + .05 * sgR(i, 73, G2.h)) * (i % 2 ? 1 : -1), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue;
      g.spr(8, i % 3 ? G2.c3 : G2.c2, Math.cos(an) * (.9 + .5 * sgR(i, 74, G2.h)), z * .3 - .05 + Math.sin(s * .5 + i) * .05, .055, .65 + .3 * Math.sin(s * 1.7 + i)); } }
  if (m >= 5) { sgRing(g, G2, 1.38, .5, 22, -.05, .055, lay, .6);
    if (lay === 1) { const y = -.5, w = .16, h = .1, pul = .75 + .25 * Math.sin(s * .9); c.globalAlpha = .85 * g.k * pul; c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.6);
      c.beginPath(); c.moveTo(-w, y + h * .5); c.lineTo(-w, y - h * .2); c.lineTo(-w * .5, y + h * .1); c.lineTo(0, y - h * .5); c.lineTo(w * .5, y + h * .1); c.lineTo(w, y - h * .2); c.lineTo(w, y + h * .5); c.closePath(); c.stroke();
      g.glow(G2.c2, 0, y, .5, .3, .35 * pul); for (const x of [-w, 0, w]) g.spr(2, G2.c3, x, x ? y - h * .2 : y - h * .5, .07, .8 * pul); } } }

/* ---------- Depth-forged over any set: gold flecks and heat rising off the hull ---------- */
function sgDepth2D(g, dl, lay) { if (lay !== 1) return; const s = g.s, n = g.N(4 + dl * 3);
  for (let i = 0; i < n; i++) { const ph = (s * (.12 + .05 * sgR(i, 81, 7)) + sgR(i, 82, 7)) % 1, x = -.7 + sgR(i, 83, 7) * 1.5 + Math.sin(s * .7 + i) * .03, y = -.12 - ph * .55;
    g.spr(i % 3 ? 0 : 2, i % 2 ? "#ffb347" : "#ffe2a0", x, y, .035 + .02 * sgR(i, 84, 7), (1 - ph) * Math.min(1, ph * 5) * .7); } }

/* ---------- pyramid: gold glyph cracks (shader), sand pouring off the edges, the eye opening while it attacks ---------- */
SG.K.pyramid = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 1) { const ns = g.N(6), M = g.q >= 3 ? 14 : 9; for (let i = 0; i < ns; i++) { const x0 = -.62 + i * (1.35 / Math.max(1, ns - 1)) + (sgR(i, 1, h) - .5) * .1, y0 = .2 + Math.abs(x0 - .1) * -.06, rate = .22 + .1 * sgR(i, 2, h);
      for (let j = 0; j < M; j++) { const ph = (s * rate + j / M + sgR(i, 3, h)) % 1, x = x0 - ph * .3 + Math.sin(s * 1.3 + j + i) * .01, y = y0 + ph * .5 + ph * ph * .25;
        g.spr(j % 4 ? 10 : 3, j % 3 ? G2.c2 : G2.c3, x, y, (j % 4 ? .022 : .06) * (1 + ph * .6), (1 - ph) * (j % 4 ? .9 : .3)); } }
    const a = g.st.atk; if (a > .01) { const ex = .12, ey = -.03, w = .2, oh = .085 * a, pul = .8 + .2 * Math.sin(s * 2.2);
      c.lineWidth = g.lw(1.6); c.strokeStyle = sgRgba(G2.c2); c.globalAlpha = Math.min(1, .25 + .6 * a) * g.k;
      c.beginPath(); c.moveTo(ex, ey - .3); c.lineTo(ex - .34, ey + .17); c.lineTo(ex + .34, ey + .17); c.closePath(); c.stroke();
      c.globalAlpha = Math.min(1, .9 * a) * g.k; c.strokeStyle = sgRgba(G2.c3); c.beginPath(); c.moveTo(ex - w, ey); c.quadraticCurveTo(ex, ey - oh * 2, ex + w, ey); c.quadraticCurveTo(ex, ey + oh * 2, ex - w, ey); c.stroke();
      if (a > .2) { const ir = .055 * ascSS(.2, 1, a); g.glow(G2.c2, ex, ey, ir * 5, ir * 5, .55 * pul); g.spr(8, G2.c3, ex, ey, ir * 2.2, .9);
        c.globalCompositeOperation = "source-over"; c.globalAlpha = .7 * a * g.k; c.fillStyle = "rgba(20,10,4,1)"; c.beginPath(); c.ellipse(ex, ey, ir * .28, Math.min(oh, ir) * .95, 0, 0, 6.283); c.fill(); c.globalCompositeOperation = "lighter"; }
      c.globalAlpha = .7 * a * g.k; c.beginPath(); c.moveTo(ex + .02, ey + oh); c.quadraticCurveTo(ex + .05, ey + .09, ex + .01, ey + .13); c.moveTo(ex - .05, ey + oh * .8); c.lineTo(ex - .1, ey + .1); c.stroke(); } }
  else { const n = g.N(10); for (let i = 0; i < n; i++) { const ph = (s * .05 + sgR(i, 5, h)) % 1, an = ph * 6.283; g.spr(10, G2.c3, Math.cos(an) * (1.1 + .2 * sgR(i, 6, h)), Math.sin(an) * .3 + .05, .04, .45 * (.5 + .5 * Math.sin(s + i))); } } };

/* ---------- cube: shards orbiting, locking into a lattice shield when the fleet is hit, breaking apart again ---------- */
function sgCube(c, x, y, z, rot, C, al, k, g) { if (al <= .01) return; const w = z * .87, A = [0, -z], B = [w, -z / 2], Cc = [w, z / 2], Dd = [0, z], E = [-w, z / 2], Fp = [-w, -z / 2], O = [0, 0];
  c.save(); c.translate(x, y); c.rotate(Math.sin(rot) * .5); c.globalCompositeOperation = "source-over";
  const face = (P, col, a2) => { c.globalAlpha = Math.min(1, al * a2 * k); const gr = c.createLinearGradient(P[0][0], P[0][1], P[2][0], P[2][1]); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); c.fillStyle = gr; c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < 4; i++) c.lineTo(P[i][0], P[i][1]); c.closePath(); c.fill(); };
  face([A, B, O, Fp], [C[2], C[0]], .92); face([Fp, O, Dd, E], [C[0], C[1]], .92); face([O, B, Cc, Dd], [C[1], C[0]], .92);
  c.globalCompositeOperation = "lighter"; c.globalAlpha = Math.min(1, al * k); c.lineWidth = g.lw(1); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.lineTo(Cc[0], Cc[1]); c.lineTo(Dd[0], Dd[1]); c.lineTo(E[0], E[1]); c.lineTo(Fp[0], Fp[1]); c.closePath();
  c.moveTo(0, 0); c.lineTo(Dd[0], Dd[1]); c.moveTo(0, 0); c.lineTo(B[0], B[1]); c.moveTo(0, 0); c.lineTo(Fp[0], Fp[1]); c.stroke();
  c.globalAlpha = Math.min(1, al * .55 * k); c.beginPath(); c.moveTo(w * .3, z * .05); c.lineTo(w * .3, z * .4); c.lineTo(w * .65, z * .25); c.moveTo(-w * .55, z * .05); c.lineTo(-w * .25, z * .2); c.lineTo(-w * .25, z * .5); c.stroke(); c.restore(); }
SG.K.cube = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, n = g.N(14), hk = g.st.hit, cols = G2.cubeC || (G2.cubeC = [ascMix(ascRGB(G2.col), [10, 14, 20], .45), ascMix(ascRGB(G2.col), [4, 8, 14], .72), ascMix(ascRGB(G2.c3), [10, 14, 20], .3)]);
  /* lock: 0 orbiting .. 1 in the lattice; assembles in .6 s, holds, breaks apart over 1.2 s */
  const lock = hk < 0 ? 0 : hk < .6 ? ascSS(0, .6, hk) : hk < 1.5 ? 1 : hk < 2.7 ? 1 - ascSS(1.5, 2.7, hk) : 0, brk = hk >= 1.5 && hk < 2.7 ? ascSS(1.5, 2.7, hk) : 0;
  const P = G2.cubeP || (G2.cubeP = []); P.length = 0; c.lineWidth = g.lw(1); c.strokeStyle = sgRgba(G2.c3);
  for (let i = 0; i < n; i++) { const an = sgR(i, 1, h) * 6.283 + s * (.16 + .08 * sgR(i, 2, h)) * (i % 3 ? 1 : -1), rx = 1.05 + .35 * sgR(i, 3, h), ry = .34 + .16 * sgR(i, 4, h);
    const ox = Math.cos(an) * rx, oy = Math.sin(an) * ry * .5 - .04, oz = Math.sin(an), la = (i / n) * 6.283, lx = Math.cos(la) * 1.12, ly = Math.sin(la) * .5 - .04, lz = Math.sin(la);
    const sc = 1 + brk * (1 - brk) * (.9 + .6 * sgR(i, 5, h)), x = (ox + (lx - ox) * lock) * sc, y = (oy + (ly - oy) * lock) * sc, z = oz + (lz - oz) * lock; P.push([x, y, z]);
    if ((z < 0) !== (lay === 0)) continue; sgCube(c, x, y, .045 + .02 * sgR(i, 6, h), s * (.5 + sgR(i, 7, h)) + i, cols, .85 * (lay === 0 ? .7 : 1), g.k, g); }
  if (lock > .05) { c.globalCompositeOperation = "lighter"; c.lineWidth = g.lw(1.2); c.strokeStyle = sgRgba(G2.c3);
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], d = P[(i + 2) % P.length]; if (((a[2] + b[2]) < 0) !== (lay === 0)) continue; c.globalAlpha = Math.min(1, lock * .8 * g.k);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); if (i % 2 === 0) { c.moveTo(a[0], a[1]); c.lineTo(d[0] * .78, d[1] * .78); } c.stroke(); }
    if (lay === 1) { g.glow(G2.c2, 0, -.04, 2.6, 1.2, lock * .18); if (hk >= 0 && hk < .7) { const r = hk / .7; c.globalAlpha = (1 - r) * .6 * g.k; c.beginPath(); c.ellipse(0, -.04, 1.12 + r * .2, .5 + r * .1, 0, 0, 6.283); c.stroke(); } } } };

/* ---------- pirate: smoke trails, scorch marks, flickering engine sparks, a salvaged hull ---------- */
function sgScorch(art, G2) { let M = SG.scor.get(art); if (!M) { if (SG.scor.size > 12) SG.scor.clear(); SG.scor.set(art, M = {}); } let c = M[G2.v]; if (c && (!art.sgLive || c.sgStamp === art.sgStamp)) return c;
  const aw = art.naturalWidth || art.width, ah = art.naturalHeight || art.height; if (!aw || !ah) return null; c = c || document.createElement("canvas"); c.sgStamp = art.sgStamp; c.width = Math.min(384, aw); c.height = Math.round(c.width * ah / aw);
  const x = c.getContext("2d"), W = c.width, H = c.height, h = G2.h; x.clearRect(0, 0, W, H); x.globalCompositeOperation = "source-over";
  for (let i = 0; i < 14; i++) { const px = (.15 + .7 * sgR(i, 11, h)) * W, py = (.3 + .4 * sgR(i, 12, h)) * H, r = (.05 + .09 * sgR(i, 13, h)) * W, gr = x.createRadialGradient(px, py, 0, px, py, r);
    gr.addColorStop(0, "rgba(14,9,6,.95)"); gr.addColorStop(.55, "rgba(30,18,10,.6)"); gr.addColorStop(1, "rgba(30,18,10,0)"); x.fillStyle = gr; x.beginPath(); x.ellipse(px, py, r * 1.6, r * .7, (sgR(i, 14, h) - .5) * .6, 0, 6.283); x.fill(); }
  x.strokeStyle = "rgba(20,14,10,.8)"; x.lineWidth = Math.max(1, W / 220); for (let i = 0; i < 7; i++) { const px = (.2 + .6 * sgR(i, 15, h)) * W, py = (.32 + .3 * sgR(i, 16, h)) * H, w = (.06 + .08 * sgR(i, 17, h)) * W, hh = (.05 + .06 * sgR(i, 18, h)) * H;
    x.strokeRect(px, py, w, hh); x.fillStyle = "rgba(200,180,150,.55)"; for (let k = 0; k < 6; k++) x.fillRect(px + (k % 3) * w / 2 - 1, py + (k < 3 ? 0 : hh) - 1, 2, 2); }
  x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(64, true), 0, 0, W, H); x.drawImage(art, 0, 0, W, H); M[G2.v] = c; return c; }
SG.K.pirate = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, thr = (g.art && g.art.thr) || [[-.9, -.04], [-.9, .04]];
  if (lay === 0) { const n = g.N(16); c.globalCompositeOperation = "source-over";
    for (let i = 0; i < n; i++) { const e = thr[i % thr.length], ph = (s * .3 + i / n) % 1, x = e[0] - ph * 1.1, y = e[1] - ph * ph * .25 + Math.sin(s * .6 + i) * .03 * ph, z = .12 + ph * .38;
      g.spr(3, i % 3 ? "#4a3e38" : "#6a5a50", x, y, z * 1.3, (1 - ph) * .7); }
    c.globalCompositeOperation = "lighter"; }
  else { if (g.art && g.I.n >= 4) { const sc = sgScorch(g.art, G2); if (sc) { c.save(); c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, .62 * g.k); if (g.art.sgLive) { c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(sc, 0, 0, c.canvas.width, c.canvas.height); } else c.drawImage(sc, -1, -.5, 2, 1); c.restore(); } }
    const n = g.N(12); for (let i = 0; i < n; i++) { const e = thr[i % thr.length], ph = ((s * (1.4 + sgR(i, 21, h))) + sgR(i, 22, h)) % 1, on = sgR(Math.floor(s * 6 + i * 3), 23, h) > .35;
      if (!on) continue; const vx = -.5 - .6 * sgR(i, 24, h), vy = (sgR(i, 25, h) - .6) * .5; g.spr(2, i % 3 ? "#ffb04a" : "#fff0c0", e[0] + vx * ph * .5, e[1] + vy * ph * .5 + ph * ph * .2, .05 * (1 - ph * .6), (1 - ph) * .95); }
    for (const e of thr) g.glow("#ff7a30", e[0] - .02, e[1], .16, .1, .35 + .35 * sgR(Math.floor(s * 9), 26, h)); } };

/* ---------- Kraken: shadowy tentacles drifting round the hull ---------- */
function sgTent(g, G2, i, n, lay, len, wid) { const c = g.c, s = g.s, h = G2.h, up = i % 4 === 3, bx = -.6 + 1.05 * ((i * .618) % 1), by = up ? -.22 : .16, side = up ? -1 : 1, ph = s * (.3 + .12 * sgR(i, 31, h)) + i * 1.7;
  const pts = [], N = 16, ds = len / N; let x = bx, y = by, th = side * (1.35 + .5 * sgR(i, 32, h)) + Math.PI * .25 * (sgR(i, 33, h) > .5 ? 1 : -.2);
  for (let j = 0; j <= N; j++) { const u = j / N; pts.push([x, y]); th += side * (u * u * 2.4 + .35 * Math.sin(ph + u * 3.4)) * (1 / N) * 2.2 * (i % 2 ? 1 : -1); x += Math.cos(th) * ds; y += Math.sin(th) * ds; }
  const W = j => wid * Math.pow(1 - j / N, .85) + .004, side2 = sgRgba(G2.c2);
  c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, (lay === 0 ? .85 : .5) * g.k); c.fillStyle = sgPat(G2.tdk || (G2.tdk = ascMix(ascRGB(G2.col), [14, 8, 26], .55)), g);
  const edge = (sg) => { for (let j = 0; j <= N; j++) { const p = pts[j], q = pts[Math.min(N, j + 1)], p0 = pts[Math.max(0, j - 1)], dx = q[0] - p0[0], dy = q[1] - p0[1], l = Math.hypot(dx, dy) || 1; c.lineTo(p[0] - sg * dy / l * W(j), p[1] + sg * dx / l * W(j)); } };
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); edge(1); for (let j = N; j >= 0; j--) { const p = pts[j], q = pts[Math.min(N, j + 1)], p0 = pts[Math.max(0, j - 1)], dx = q[0] - p0[0], dy = q[1] - p0[1], l = Math.hypot(dx, dy) || 1; c.lineTo(p[0] + dy / l * W(j), p[1] - dx / l * W(j)); } c.closePath(); c.fill();
  c.globalCompositeOperation = "lighter"; c.globalAlpha = Math.min(1, .55 * g.k); c.strokeStyle = side2; c.lineWidth = g.lw(1.1); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); edge(-1); c.stroke();
  for (let j = 1; j < N - 1; j += 2) { const p = pts[j], q = pts[j + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, w = W(j) * .55; g.spr(4, G2.c3, p[0] + dy / l * w, p[1] - dx / l * w, W(j) * 1.1, .6); } }
SG.K.kraken = function (g, G2, lay) { const v = G2.v, n = g.N(v === 1 ? 8 : 7), s = g.s;
  for (let i = 0; i < n; i++) { if ((i % 3 === 1) !== (lay === 1)) continue; sgTent(g, G2, i, n, lay, (v === 1 ? .95 : .8) * (.8 + .4 * sgR(i, 34, G2.h)), v === 1 ? .05 : .07); }
  if (v === 2 && lay === 0) for (let i = 0; i < g.N(9); i++) { const x = -.75 - .25 * sgR(i, 35, G2.h), y = (sgR(i, 36, G2.h) - .5) * .4; g.glow(G2.c2, x, y, .14, .14, .3 + .2 * Math.sin(s * .8 + i)); g.spr(4, G2.c3, x, y, .09, .7); }
  if (lay === 0) g.glow(G2.dark, -.1, 0, 2.6, 1.3, .25); };

/* ---------- Space Shark: a fin-shaped wake (Void Manta: two wing wakes) ---------- */
SG.K.shark = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 0) { const fins = G2.v === 1 ? [-1, 1] : [-1];
    for (const sd of fins) { const sway = Math.sin(s * .5) * .04, x0 = -.15, y0 = sd * .12, tipX = -.85 + sway, tipY = sd * (G2.v === 1 ? .55 + .08 * Math.sin(s * .7) : .62);
      c.globalAlpha = Math.min(1, .55 * g.k); const gr = c.createLinearGradient(x0, y0, tipX, tipY); gr.addColorStop(0, sgRgba(G2.c2).replace(",1)", ",.0)")); gr.addColorStop(.35, sgRgba(G2.c2).replace(",1)", ",.45)")); gr.addColorStop(1, sgRgba(G2.c3).replace(",1)", ",.05)"));
      c.fillStyle = gr; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 - .25, y0 + (tipY - y0) * .9, tipX, tipY); c.quadraticCurveTo(-.55, y0 + (tipY - y0) * .4, -1.5, y0 + sd * .05); c.closePath(); c.fill();
      c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.4); c.globalAlpha = Math.min(1, .7 * g.k); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 - .25, y0 + (tipY - y0) * .9, tipX, tipY); c.stroke();
      const n = g.N(12); for (let i = 0; i < n; i++) { const ph = (s * .5 + i / n) % 1, u = ph; g.spr(5, i % 2 ? G2.c2 : G2.c3, x0 - .1 - u * 1.3, y0 + (tipY - y0) * (1 - Math.abs(u - .55) * 1.3) * (.4 + .6 * sgR(i, 41, h)), .05, (1 - ph) * .6); } }
    for (let j = 0; j < 4; j++) { const ph = (s * .35 + j / 4) % 1; c.globalAlpha = Math.min(1, (1 - ph) * .45 * g.k); c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1);
      c.beginPath(); c.moveTo(-.9 - ph * .9, -.05 - ph * .45); c.quadraticCurveTo(-.7 - ph * .5, 0, -.9 - ph * .9, .05 + ph * .45); c.stroke(); } } };

/* ---------- Starhive: tiny glowing drones orbiting like a swarm ---------- */
SG.K.starhive = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, n = g.N(G2.v === 1 ? 26 : 32), atk = g.st.atk;
  for (let i = 0; i < n; i++) { const a = sgR(i, 51, h) * 6.283 + s * (.35 + .25 * sgR(i, 52, h)) * (i % 2 ? 1 : -1), rr = .95 + .45 * sgR(i, 53, h) + .1 * Math.sin(s * 1.3 + i * 2.1);
    const z = Math.sin(a + Math.sin(s * .9 + i) * .4); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(a) * rr + atk * .35 * (sgR(i, 54, h) > .5 ? 1 : 0), y = z * .32 + Math.sin(s * 2.3 + i * 1.7) * .05 - .04;
    const fl = .6 + .4 * Math.sin(s * 40 + i * 3), sz = .022 + .012 * sgR(i, 55, h);
    c.globalAlpha = Math.min(1, .35 * g.k * fl); c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(.8); c.beginPath(); c.ellipse(x - sz * .3, y - sz * .9, sz * 1.1, sz * .45 * fl, -.5, 0, 6.283); c.ellipse(x + sz * .3, y - sz * .9, sz * 1.1, sz * .45 * fl, .5, 0, 6.283); c.stroke();
    g.glow(G2.c2, x, y, sz * 5, sz * 5, .45); g.spr(G2.v === 2 ? 7 : 2, G2.c3, x, y, sz * 2.6, .9); } };

/* ---------- Ghost Whale: a faint whale passing slowly behind the ship (drawn in code: body, flukes beating, fin, throat grooves) ---------- */
function sgWhale(g, G2, x, y, len, al, beat, spikes) { const c = g.c, N = 22, top = [], bot = [];
  for (let j = 0; j <= N; j++) { const u = j / N, T = .17 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08)), .65) * (1 - .62 * u) + .012, sw = Math.sin(beat - u * 2.4) * .05 * u * u;
    top.push([x + u * len, y - T * len * .5 + sw * len * .5 - (u < .12 ? (.12 - u) * .1 : 0)]); bot.push([x + u * len, y + T * len * .62 + sw * len * .5]); }
  const tl = top[N], fl = Math.sin(beat - 2.4) * .06; c.beginPath(); c.moveTo(top[0][0], top[0][1]); for (const p of top) c.lineTo(p[0], p[1]);
  c.quadraticCurveTo(tl[0] + len * .06, tl[1] - len * (.1 + fl), tl[0] + len * .13, tl[1] - len * (.14 + fl)); c.quadraticCurveTo(tl[0] + len * .05, tl[1] - len * .02, tl[0] + len * .05, tl[1] + len * .01);
  c.quadraticCurveTo(tl[0] + len * .05, bot[N][1] + len * .02, tl[0] + len * .13, bot[N][1] + len * (.1 - fl)); c.quadraticCurveTo(tl[0] + len * .06, bot[N][1] + len * (.08 - fl), bot[N][0], bot[N][1]);
  for (let j = N; j >= 0; j--) c.lineTo(bot[j][0], bot[j][1]); c.closePath();
  c.globalAlpha = Math.min(1, al * .32 * g.k); c.fillStyle = sgPat(G2.c2, g); c.fill(); c.globalAlpha = Math.min(1, al * g.k); c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.4); c.stroke();
  const pf = bot[6]; c.beginPath(); c.moveTo(pf[0], pf[1]); c.quadraticCurveTo(pf[0] + len * .05, pf[1] + len * .1, pf[0] + len * .14, pf[1] + len * (.12 + Math.sin(beat * .7) * .02)); c.quadraticCurveTo(pf[0] + len * .08, pf[1] + len * .04, bot[9][0], bot[9][1]); c.stroke();
  c.globalAlpha = Math.min(1, al * .5 * g.k); c.lineWidth = g.lw(.9); c.beginPath(); for (let k2 = 1; k2 <= 4; k2++) { const yy = k2 * .022 * len; c.moveTo(bot[1][0] + len * .02, bot[1][1] - yy * .3); c.quadraticCurveTo(bot[4][0], bot[4][1] - yy * .9, bot[8][0], bot[8][1] - yy * 1.2); } c.stroke();
  if (spikes) { c.beginPath(); for (let j = 3; j < N - 3; j += 2) { const p = top[j]; c.moveTo(p[0] - len * .015, p[1]); c.lineTo(p[0] + len * .01, p[1] - len * .035 * (1 - j / N)); c.lineTo(p[0] + len * .02, p[1]); } c.stroke(); }
  g.glow(G2.c2, x + len * .32, y, len * .9, len * .3, al * .35); g.spr(2, G2.c3, x + len * .07, y - len * .01, len * .05, al); }
SG.K.whale = function (g, G2, lay) { const s = g.s, h = G2.h, per = 26, ph = ((s + (h % 13)) % per) / per;
  if (lay === 0) { const u = ph, len = G2.v === 1 ? 1.9 : 2.1, x = 2 - u * (4 + len), y = -.3 + Math.sin(ph * 6.283) * .06, al = Math.sin(Math.PI * ph) * .62;
    if (al > .02) sgWhale(g, G2, x, y, len, al, s * 1.1, G2.v === 1);
    const n = g.N(14); for (let i = 0; i < n; i++) { const q = (s * .08 + i / n) % 1, xx = x + len * .9 + q * 1.4, yy = y + (sgR(i, 61, h) - .5) * .4; g.spr(i % 2 ? 4 : 8, G2.c3, xx, yy, .04, al * (1 - q)); } }
  else { const n = g.N(8); for (let i = 0; i < n; i++) { const an = sgR(i, 62, h) * 6.283 + s * .07, x = Math.cos(an) * 1.05, y = Math.sin(an) * .32; if (Math.sin(an) < 0) continue; g.spr(4, G2.c3, x, y, .05, .5 + .3 * Math.sin(s + i)); } } };

/* ---------- Crystal Tortoise: crystal shell plates growing over the hull (shader), spines at the rim, glints ---------- */
SG.K.tortoise = function (g, G2, lay) { const s = g.s, h = G2.h; if (lay !== 1) return; const cyc = (s / 30 + (h % 997) / 997) % 1, grow = ascSS(0, .4, cyc) * (1 - ascSS(.9, 1, cyc)), n = g.N(9), t = G2.v === 1 ? 10 : 6;
  for (let i = 0; i < n; i++) { const x = -.6 + 1.25 * (i / Math.max(1, n - 1)), top = -.3 + Math.abs(x - .1) * .12, k = ascSS(sgR(i, 71, h) * .6, sgR(i, 71, h) * .6 + .35, grow), z = (.05 + .04 * sgR(i, 72, h)) * k;
    g.spr(t, i % 2 ? G2.c3 : G2.c2, x, top - z * .3, z * 1.5, .6 * k); if (k > .9 && sgR(Math.floor(s * .7 + i), 73, h) > .8) g.spr(2, "#ffffff", x, top - z * .8, z, .8); } };

/* the passing ones also leave a faint glow when there is no painting yet */
SG.K.swarmmotes = function (g, G2, lay) { const n = g.N(12), s = g.s, h = G2.h; for (let i = 0; i < n; i++) { const an = sgR(i, 91, h) * 6.283 + s * .2 * (i % 2 ? 1 : -1), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; g.spr(G2.A.spr, G2.c3, Math.cos(an) * 1.15, z * .35 - .04, .06, .7); } };

/* ---------- battle: when the flagship fires and when its fleet loses ships; the signature's sound once it is in the fight ---------- */
{ const d0 = drawBattleFlags; drawBattleFlags = function (ctx, b) { const r = d0.apply(this, arguments); try { sgBatTick(b); } catch (e) {} return r; }; }
function sgBatTick(b) { if (!b || !b.flags || SG.off) return; const now = performance.now();
  for (const sd of ["a", "d"]) for (const e of b.flags[sd] || []) { if (!e.sfx) continue; let n = 0; for (const i of e.idx || []) n += Math.max(0, b.n[i] || 0);
    const I = sgInfo(e.sfx), g = I && I.g; if (e.sgN != null && n < e.sgN - .5 && now - (e.sgHt || 0) > 3200) { e.sgHt = now; if (g && g.kind === "cube" && e.u === G.me) sgSound(g, "lock"); } e.sgN = n;
    if (e.fired !== e.sgF) { e.sgF = e.fired; if (now - (e.sgAt || 0) > 7500) { e.sgAt = now; if (g && g.kind === "pyramid" && e.u === G.me) sgSound(g, "eye"); } }
    if (g && e.u === G.me && !e.sgSnd && I.n >= 4 && !(b.intro > 0)) { e.sgSnd = 1; setTimeout(() => { try { sgSound(g, "enter"); } catch (er) {} }, 900); } } }

/* ---------- the Locker: the same layers over the turning 3D flagship, framed by its hull features ---------- */
{ const l0 = sfxLocker; sfxLocker = function (cv) { try { sgLockPre(); } catch (e) {} try { sgLockSh(cv); } catch (e) {} const r = l0.apply(this, arguments); try { sgLocker(cv); } catch (e) { if (!SG.errL) { SG.errL = 1; console.warn("sg locker", e); } } return r; }; }
/* the model's own frame, kept a few times a second (the scorch marks and the mimic's copy are cut to it) */
function sgLockPre() { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(); if (!L || !St || !St.cv || !St.cv.width) return; const now = performance.now(); if (L.sgFr && now - (L.sgFrT || 0) < 420) return;
  /* only the pirate's scorch and the mimic's copy need the frame: skip the read-back otherwise */
  const D = sfxQ() ? sfxMine() : null, I = D && sgInfo(D), need = k => k === "pirate" || k === "mimic"; if (!I || !(need(I.g.kind) || (I.g2 && need(I.g2.kind)))) { L.sgFr = null; return; } L.sgFrT = now;
  const c = L.sgFr || (L.sgFr = document.createElement("canvas")), w = Math.min(480, St.cv.width), h = Math.round(w * St.cv.height / St.cv.width); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const x = c.getContext("2d"); x.clearRect(0, 0, w, h); x.drawImage(St.cv, 0, 0, w, h); c.sgLive = 1; c.sgStamp = now; }
function sgLockSh(cv) { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(), o = L && (L.sgO || (L.sgO = {})); if (!o) return; o.sgPreOk = false; const q = sfxQ(), D = q >= 2 ? sfxMine() : null, F = L.sfxF; if (!D || !F || !F.tex || !St) return;
  const I = sgInfo(D); if (!I || I.n < 4 || !sgNeedsSh(I) || SG.off) return; const Wc = cv.width;
  /* v1307 reads the hull from the studio canvas a few times a second: on those frames render after it instead */
  if (performance.now() - (L.sfxFt || 0) > 380 || L.sfxFk !== Wc + "x" + cv.height) return; const Hc = cv.height, w = Math.min(q >= 3 ? 420 : 280, Wc), h = Math.round(w * Hc / Wc), x0 = Math.min(q >= 3 ? 640 : 360, Wc) + 2, R = St.renderer.domElement;
  if (R.width < x0 + w || R.height < h) return; o.sgPreOk = sgRender2(o, I, F, w, h, sgState(o, performance.now()), q, .95, x0); }
function sgLocker(cv) { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(); if (!L || !St || !cv.width) return; const q = sfxQ(), D = q ? sfxMine() : null, F = L.sfxF; if (!D || !F || !(F.lp > 4)) return;
  const Wc = cv.width, Hc = cv.height, k = Wc / F.W, Lb = F.lp * k, x = cv.getContext("2d"); let face = 1, fx = 1;
  let Lt = Lb; try { const th = L.grp.rotation.y, cam = St.camera, v = new TH.Vector3(Math.sin(th), 0, Math.cos(th)).multiplyScalar(L.span * .5), a = v.clone().project(cam), b = v.clone().negate().project(cam), dx = (a.x - b.x) * Wc / 4;
    const rt = new TH.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(L.span * .5), ra = rt.clone().project(cam), rb = rt.clone().negate().project(cam); Lt = Math.max(Lb * .5, Math.hypot((ra.x - rb.x) * Wc / 4, (ra.y - rb.y) * Hc / 4));
    face = dx >= 0 ? 1 : -1; fx = Math.max(.3, Math.min(1, Math.abs(dx) / Lt)); } catch (e) {}
  const Lh = Lt / .86, cx = F.cx * Wc - face * .1 * Lh * fx, cy = F.cy * Hc + .045 * Lh, o = L.sgO || (L.sgO = {}), w = Math.min(q >= 3 ? 420 : 280, Wc), h = Math.round(w * Hc / Wc);
  x.save(); sgDraw(x, o, D, L.sgFr || null, cx, cy, Lh, face, 1, 2, { F, w, h, fx }); x.restore();
  if (L.sgSndK !== D.key) { L.sgSndK = D.key; const I = sgInfo(D); if (I && I.n >= 4) setTimeout(() => { try { if (LKFS.m === L) sgSound(I.g, "enter"); } catch (e) {} }, 600); } }

/* ---------- sound: each signature its own voice (slow, quiet), pitched by the set ---------- */
function sgSound(G2, ev) { if (!G2 || typeof SFX === "undefined") return; try { if (!SFX.ok()) return; } catch (e) { return; } const now = performance.now(), key = G2.kind + ev; if (now - (SG["snd" + key] || 0) < (ev === "enter" ? 6000 : 4000)) return; SG["snd" + key] = now;
  const c = AU.ctx, t = c.currentTime + .03, r = G2.r, f0 = 55 * Math.pow(2, Math.round(r[0] * 12) / 12);
  const env = (node, t1, a, d, at) => { const gn = c.createGain(); gn.gain.setValueAtTime(.0001, t1); gn.gain.exponentialRampToValueAtTime(a, t1 + (at || .25)); gn.gain.exponentialRampToValueAtTime(.0001, t1 + d); node.connect(gn); gn.connect(AU.sfx); return gn; };
  const os = (type, f, a, d, t1, f2, at) => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t1); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t1 + d); env(o, t1, a, d, at); o.start(t1); o.stop(t1 + d + .1); return o; };
  const nz = (type, f, Q, a, d, t1, f2, at) => { const n = noiseSrc(), fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t1); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t1 + d); fl.Q.value = Q; n.connect(fl); env(fl, t1, a, d, at); n.start(t1); n.stop(t1 + d + .1); };
  const V = SG.V[G2.kind]; if (V) try { V({ c, t, r, f0, os, nz, env, ev, G: G2 }); } catch (e) {} }
SG.V.pyramid = ({ t, f0, os, nz, ev }) => { if (ev === "eye") { os("sine", f0 * 2, .07, 3.2, t, f0 * 1.98, .9); os("sine", f0 * 3, .035, 2.6, t + .2, null, .9); return; } os("sine", f0, .08, 4, t, null, 1.2); os("sine", f0 * 1.5, .04, 3.6, t + .4, null, 1.2); nz("bandpass", 2600, 1.5, .05, 3.4, t + .2, 900, 1); };
SG.V.cube = ({ t, f0, os, ev }) => { if (ev === "lock") { for (let i = 0; i < 5; i++) os("square", f0 * 8 * (1 + i * .25), .02, .12, t + i * .06, null, .01); os("sine", f0 * 4, .05, .9, t + .3, null, .05); return; } os("sine", f0 * 2, .06, 2.8, t, null, .8); for (let i = 0; i < 6; i++) os("triangle", f0 * 6 * Math.pow(2, (i % 3) / 12), .018, .2, t + .5 + i * .3, null, .02); };
SG.V.pirate = ({ t, f0, os, nz }) => { nz("lowpass", 240, 1, .09, 2.8, t, 120, .5); for (let i = 0; i < 7; i++) nz("bandpass", 1800 + i * 300, 4, .05, .06, t + .3 + i * .27 + (i % 2) * .07, null, .01); os("sawtooth", f0 * .5, .03, 2.2, t, f0 * .45, .4); };
SG.V.kraken = ({ t, f0, os, nz }) => { os("sawtooth", f0 * .5, .05, 3.8, t, f0 * .4, 1.2); nz("lowpass", 300, 2, .07, 3.6, t + .3, 140, 1); for (let i = 0; i < 6; i++) os("sine", 300 + i * 90, .025, .25, t + 1 + i * .35, 520 + i * 60, .05); };
SG.V.shark = ({ t, nz, os, f0 }) => { nz("bandpass", 500, 1.2, .08, 2.2, t, 1600, .9); nz("bandpass", 1600, 1.2, .04, 1.6, t + 1, 500, .6); os("sine", f0, .04, 2.5, t, f0 * .8, 1); };
SG.V.starhive = ({ t, f0, c, env }) => { const o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), fl = c.createBiquadFilter(); o.type = "sawtooth"; o.frequency.value = f0 * 4; l.frequency.value = 23; lg.gain.value = f0 * .3; l.connect(lg); lg.connect(o.frequency); fl.type = "bandpass"; fl.frequency.value = f0 * 8; fl.Q.value = 3; o.connect(fl); env(fl, t, .035, 3, 1); o.start(t); l.start(t); o.stop(t + 3.1); l.stop(t + 3.1); };
SG.V.whale = ({ t, f0, os }) => { os("sine", f0 * 3, .07, 3.4, t, f0 * 4.2, 1); os("sine", f0 * 4.2, .05, 2.8, t + 2.4, f0 * 2.6, 1); os("sine", f0 * 1.5, .03, 5, t, f0 * 1.45, 1.5); };
SG.V.tortoise = ({ t, f0, os }) => { for (let i = 0; i < 5; i++) os("sine", f0 * 8 * Math.pow(2, [0, 3, 7, 10, 12][i] / 12), .035, 1.8, t + i * .4, null, .05); os("triangle", f0, .05, 3, t, null, 1); };
SG.V.swarmmotes = ({ t, f0, os }) => { for (let i = 0; i < 4; i++) os("sine", f0 * 6 * (1 + i * .19), .03, 1.4, t + i * .35, null, .3); };

(() => { const st = document.createElement("style"); st.textContent = `.sgsig{color:#e8f2fb;opacity:.85;font-weight:500}`; document.head.appendChild(st); })();
