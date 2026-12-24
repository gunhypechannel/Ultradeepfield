/* ---------- v1307 SET HULL EFFECTS (owner: "Really want to focus on sets and set bonuses, each should give unique hull effects like flames,
   sparks, ice, magma, sandstorm, holo glyph glow effects, all should be highly unique to each them and everyone should want to grind for
   each set", "want all the effects to be high visual effects", "Build it all and release it").
   Every set builds its own look piece by piece on the flagship:
   - 2 pieces: the hull takes the set's tint (textured, never flat) and motes in the set's colours drift slowly round it;
   - 4 pieces: the element on the hull itself, drawn on the GPU (a three.js ShaderMaterial with animated noise): flames licking up from the
     seams, frost creeping over the plates, glowing magma veins, sand swirling round the ship, holographic glyphs under a scanning bar,
     sparks crawling the seams, void smoke, bio-light, caustic tide, crystal facets, a gold lattice, a gravity lens or star-dust;
   - 6 pieces: the flagship's shots and their hits carry the element;
   - 8 pieces: the full Ascension (v1289), a battle entrance of its own (the element sweeps over the hull, with the set's sound) and a trail
     of the element behind the flagship on the galaxy map.
   No two sets alike: each set's family (SFX_FAMK) is drawn with the set's own colours and its own scale, speed, lean, variant and sprite,
   all derived from the set key. Wearing 4 pieces of two sets blends them: fire + ice = steam, magma + sand = obsidian glass, sparks + sea or
   sand = thunderstorm, frost + glyphs, dust or lens = aurora; any other pair mixes the two along a slow drifting seam.
   Set mastery (wins while wearing 4+ of a set, S.stMas) makes the effect brighter and more detailed.
   Where it shows: battle (the flagship), the galaxy map fleet, the Locker's 3D flagship, the Flagship tab's hero and the Set Book preview.
   Cost: one shader program (2D) plus one (3D) in the studio renderer that bakes ship art anyway, no new WebGL context; phones render it at
   about 60% size; weak devices, low effects and memory-tier 2+ phones keep the tint and motes only. ---------- */
const SFX_FAMS = ["flame", "frost", "magma", "sand", "holo", "arc", "smoke", "spore", "tide", "shard", "lattice", "lens", "dust", "steam", "obsidian", "storm", "aurora"];
const SFX_FAMN = { flame: "Flames", frost: "Frost", magma: "Magma veins", sand: "Sandstorm", holo: "Holo glyphs", arc: "Sparks", smoke: "Void smoke", spore: "Bio-light", tide: "Caustic tide",
  shard: "Crystal facets", lattice: "Light lattice", lens: "Gravity lens", dust: "Star-dust", steam: "Steam", obsidian: "Obsidian glass", storm: "Thunderstorm", aurora: "Aurora" };
/* the owner's named looks: sets moved off their Ascension family onto magma, sandstorm, holo glyphs, sparks, flames */
const SFX_FAMK = { tifx: "magma", gscald: "magma", gscrown: "magma", ecolos: "magma", hrock: "sand", tvor: "sand", qark: "sand", ckorvax: "sand", qcantor: "sand",
  bpen: "holo", mnexus: "holo", eintel: "holo", ncmd: "holo", eaeth: "holo", xcube: "holo", btyr: "arc" };
const SFX_FROMASC = { ember: "flame", frost: "frost", arc: "arc", smoke: "smoke", spore: "spore", tide: "tide", shard: "shard", lattice: "lattice", lens: "lens", dust: "dust" };
/* deep and hot targets each family's colours lean toward */
const SFX_PAL = { flame: ["#ff3a10", "#ffe2a0"], frost: ["#2a6aff", "#e8f8ff"], magma: ["#ff2a08", "#ffc060"], sand: ["#a06a30", "#ffe8b8"], holo: ["#2060ff", "#c8fff8"], arc: ["#4a6aff", "#e8f4ff"],
  smoke: ["#301060", "#c8a0ff"], spore: ["#106a30", "#e0ffb0"], tide: ["#0a4a80", "#c8faff"], shard: ["#3a2a90", "#f0e8ff"], lattice: ["#8a5a10", "#fff0c0"], lens: ["#20104a", "#d8e8ff"], dust: ["#4a3a80", "#fff4d8"] };
/* the textured sprites (as1_asc's ascSpr kinds) a family's motes may take; each set picks one by its key */
const SFX_SPR = { flame: [0, 2], frost: [1], magma: [0, 6], sand: [10, 3], holo: [8, 7], arc: [2], smoke: [3], spore: [4], tide: [5], shard: [6], lattice: [7, 9], lens: [10, 2], dust: [8, 10] };
/* the blends: two families worn 4 + 4 */
const SFX_HYB = { "flame+frost": "steam", "frost+magma": "steam", "flame+tide": "steam", "magma+tide": "steam", "magma+sand": "obsidian", "magma+shard": "obsidian", "flame+sand": "obsidian",
  "arc+tide": "storm", "arc+sand": "storm", "arc+smoke": "storm", "frost+holo": "aurora", "dust+frost": "aurora", "frost+lens": "aurora", "holo+lens": "aurora" };
const SFX_MAS = [5, 15, 40, 90, 180]; /* wins while wearing 4+ pieces for mastery 1..5 */
const STFX = { set: new Map(), feat: new Map(), tint: new Map(), mat2: null, mat3: null, sc2: null, cam2: null, quad: null, off: false, stat: { ms: 0, n: 0, prog: 0 }, mine: null, mineK: "", force: null, snd: {} };
const sfxV3 = hex => { const c = ascRGB(hex); return [c[0] / 255, c[1] / 255, c[2] / 255]; };
function sfxFamOf(k) { return SFX_FAMK[k] || SFX_FROMASC[(typeof ASC_FAM !== "undefined" && ASC_FAM[k]) || "dust"] || "dust"; }
/* one set's look: family, three colours and its own parameters, all from its key */
function sfxSet(k) { if (!k || typeof BSET === "undefined" || !BSET[k]) return null; let o = STFX.set.get(k); if (o) return o; const B = BSET[k], fam = sfxFamOf(k), h = ascHash("sfx:" + k), r = i => ascR(i, 17, h), C = ascRGB(B.col), P = SFX_PAL[fam];
  const c1 = ascMix(C, ascRGB(P[0]), .3), c2 = B.col2 ? ascMix(ascRGB(B.col2), C, .45) : ascMix(C, ascRGB(P[1]), .18), c3 = ascMix(C, ascRGB(P[1]), .55), sp = SFX_SPR[fam];
  o = { k, n: B.n, fam, fid: SFX_FAMS.indexOf(fam), col: B.col, c1, c2, c3, v1: sfxV3(c1), v2: sfxV3(c2), v3: sfxV3(c3), h,
    P: [.8 + r(1) * .5, .78 + r(2) * .44, (r(3) - .5) * .7, r(4)], spr: sp[h % sp.length], snd: [r(5), r(6), r(7)] };
  STFX.set.set(k, o); return o; }
const sfxMasLvl = w => { let l = 0; for (const n of SFX_MAS) if ((w | 0) >= n) l++; return l; };
const sfxMasMine = k => { try { return sfxMasLvl(S && S.stMas && S.stMas[k]); } catch (e) { return 0; } };
/* the look a ship wears: from worn set counts, the best set (2+) and, when both have 4+, a second one blended in */
function sfxDesc(c, mas) { if (!c) return null; const ks = Object.keys(c).filter(k => BSET[k] && c[k] >= 2).sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1)); if (!ks.length) return null;
  const a = sfxSet(ks[0]), na = Math.min(8, c[ks[0]]), k2 = ks[1] && c[ks[1]] >= 4 && na >= 4 ? ks[1] : null, b = k2 ? sfxSet(k2) : null; let hy = -1, hn = "";
  if (b) { const pair = [a.fam, b.fam].sort().join("+"), hf = SFX_HYB[pair]; if (hf) { hy = SFX_FAMS.indexOf(hf); hn = SFX_FAMN[hf]; } else hn = `${SFX_FAMN[a.fam]} and ${SFX_FAMN[b.fam]}`; }
  const ma = mas ? mas(a.k) : 0, mb = b && mas ? mas(b.k) : 0;
  return { a, na, b, nb: b ? c[k2] : 0, hy, hn, ma, mb, key: `${a.k}${na}${b ? "+" + b.k : ""}${hy}m${ma}${mb}` }; }
/* mine, cached until the flagship's gear changes */
function sfxMine() { if (STFX.force) return STFX.force; try { if (!S || !S.fs || !fsBuilt()) return null; const f = fsOf(), key = f.v + "|" + JSON.stringify(f.eq) + "|" + JSON.stringify(S.stMas || {}); if (STFX.mineK === key) return STFX.mine;
  STFX.mineK = key; STFX.mine = sfxDesc(fsSetCounts(fsEquipped(f)), sfxMasMine); return STFX.mine; } catch (e) { return null; } }
/* another commander's, from the gear they publish (tech.stx carries their mastery) */
function sfxOfU(u, L) { try { if (u && u === G.me) return sfxMine(); if (!u) return sfxOfLook(L);
    const p = u && G.players && G.players[u]; if (p && p.fsg) { const key = p.fsg + "|" + ((p.tech || {}).stx || ""); if (p.__sfxK === key) return p.__sfx; const mm = {}; String((p.tech || {}).stx || "").split(".").forEach(x => { const m = /^([a-z]+)(\d)$/.exec(x); if (m) mm[m[1]] = +m[2]; });
      p.__sfxK = key; p.__sfx = sfxDesc(fsSetCounts(bsGearParse(p.fsg, p.fac)), k => mm[k] || 0); return p.__sfx; } } catch (e) {}
  return sfxOfLook(L); }
/* a look code alone (previews, demo flagships): its set at its tier */
function sfxOfLook(L) { if (!L || !L.s || !BSET[L.s]) return null; const n = L.t >= 3 ? 8 : L.t >= 2 ? 4 : L.t >= 1 ? 2 : 0; return n ? sfxDesc({ [L.s]: n }, null) : null; }
const sfxTier = D => !D ? 0 : D.na >= 8 ? 8 : D.na >= 6 ? 6 : D.na >= 4 ? 4 : 2;
/* device budget: 0 off, 1 tint and motes only, 2 phone shader (about 60% size, fewer octaves), 3 full */
function sfxQ() { if (STFX.off) return 0; try { if (typeof WEAK !== "undefined" && WEAK) return 1; if (typeof MEMT !== "undefined" && MEMT >= 2) return 1; if (evxLow()) return 1; if (typeof TH === "undefined" || !TH) return 1; return MOBILE ? 2 : 3; } catch (e) { return 1; } }

/* ---------- the shader: every family in one program, fed hull features (2D) or the surface itself (3D) ---------- */
const SFX_GLSL = `
uniform float uT, uAmp, uLvl, uRev, uFa, uFb, uFh, uQ, uTier; uniform vec2 uBox;
uniform vec3 uA1, uA2, uA3, uB1, uB2, uB3;
uniform vec4 uPa, uPb;
float gH, gS, gHa, gHb, gR, gU, gUp; vec2 gP;
float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 6; i++) { if (float(i) >= uQ) break; s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7); a *= .5; } return s / (1. - pow(.5, uQ)); }
vec3 vor(vec2 p) { vec2 i = floor(p), f = fract(p); float d1 = 8., d2 = 8.; vec2 id = vec2(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 r = g + h22(i + g) - f; float d = dot(r, r); if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d; } return vec3(sqrt(d1), sqrt(d2), h21(id)); }
float seg(vec2 c, vec2 a, vec2 b, float w) { vec2 pa = c - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return smoothstep(w, w * .3, length(pa - ba * h)); }
float bit(float v, float k) { return mod(floor(v / pow(2., k)), 2.); }
vec3 FX(float id, vec3 c1, vec3 c2, vec3 c3, vec4 P) {
  float t = uT * P.y, v = P.w, H = gH, Ha = gHa, Rm = gR; vec2 p = gP, q = p * P.x + v * 7.; vec3 col = vec3(0.); float det = .7 + .3 * uLvl;
  if (id < .5) { /* flames: tongues rising off the top of the hull, each its own length, licking upward; the seams smoulder */
    float gU2 = max(gUp, gHb * .7) * smoothstep(.02, .35, gHb), dist = 1. - gU2, col0 = vn(vec2(q.x * (4.2 + v * 2.) + p.y * P.z * 3., t * .35 + v * 5.)), reach = .1 + .62 * col0 * sqrt(col0);
    vec2 fq = vec2(q.x * 5. + p.y * P.z * 2., q.y * 2.6 - t * 1.1); float n = fbm(fq + vec2(fbm(fq * .7 + t * .2) * 1.2, 0.)), n2 = fbm(q * vec2(7., 4.) - vec2(0., t * .9));
    float dd = dist + (.5 - n) * .55 * (1. + dist), k = clamp(1. - dd / reach, 0., 1.), f = smoothstep(0., .3, k) * smoothstep(.0, .25, gU2) * (1. - H * .85) * (.25 + .75 * smoothstep(.32, .72, n));
    float sm = gS * smoothstep(.45, .8, n2) * .9 + gU * smoothstep(.35, .75, n) * .6;
    vec2 eg = vec2(q.x * 8., q.y * 8. - t * 1.4); vec2 ei = floor(eg), ef = fract(eg) - .5 + (h22(ei) - .5) * .5; float em = step(.9, h21(ei)) * smoothstep(.15, .02, length(ef)) * smoothstep(.0, .3, gUp) * (1. - gUp * .5) * (1. - H) * det;
    col = mix(c1 * .8, c2, smoothstep(.05, .5, k)); col = mix(col, c3, smoothstep(.55, .95, k)) * f * (.45 + .55 * k) * 1.45 + mix(c1, c2, n2) * sm + c3 * em + c1 * gHa * (1. - H) * .07;
  } else if (id < 1.5) { /* frost: crystal plates creeping over the hull, needles at the rim, cold mist */
    vec3 vr = vor(q * (3.2 + v * 2.)); float crack = 1. - smoothstep(0., .07, vr.y - vr.x), grow = smoothstep(.38, .62, fbm(q * 1.2 + vec2(0., t * .025)) + .22 * sin(t * .12 + vr.z * 6.283));
    float fern = fbm(q * 13. + vr.z * 9.), plate = H * grow, gl = pow(max(0., 1. - vr.x * 5.), 6.) * (.5 + .5 * sin(t * 1.1 + vr.z * 40.)) * plate * det;
    float ndl = Rm * (.45 + .8 * smoothstep(.45, .8, vn(vec2(atan(p.y, p.x) * 34., length(p) * 3.)))), mist = Ha * (1. - H) * smoothstep(.35, .8, fbm(q * 1.8 + vec2(t * .05, -t * .035))) * .45;
    col = plate * (c1 * .22 * fern + c2 * .55 * crack) + c3 * (gl * .9 + ndl * .55) + c1 * mist;
  } else if (id < 2.5) { /* magma: veins of molten rock flowing slowly under a dark crust */
    vec2 w = q * 2. + vec2(fbm(q * 1.2 + t * .05), fbm(q * 1.2 - t * .04)) * 1.5; float r = 1. - abs(fbm(w) * 2. - 1.), vein = pow(r, 9. - v * 4.), pls = .72 + .28 * sin(t * .55 + fbm(q * .7) * 6.283);
    float cin = Ha * (1. - H) * smoothstep(.55, .85, fbm(q * 2.4 - vec2(0., t * .5))) * .55;
    col = H * vein * pls * mix(c1, c3, vein) * 1.7 + H * gS * c1 * .45 * fbm(q * 5. + t * .2) + c1 * cin + c2 * Rm * .25;
  } else if (id < 3.5) { /* sandstorm: streams of sand swirling round the hull, grains and a dusting over the plates */
    float a = atan(p.y * 2.1, p.x), rr = length(p * vec2(.78, 1.7)); vec2 sw = mix(vec2(p.x * 1.2 - t * 1.1, p.y * 7.), vec2(a * 2.4 - t * .75, rr * 6.), v);
    float wv = fbm(sw * vec2(.6, .5) + vec2(0., t * .1)), st = smoothstep(.5, .76, fbm(vec2(sw.x * .8, sw.y * 1.7 + wv * 2.))), band = smoothstep(.03, .42, Ha) * (1. - smoothstep(.6, 1., H) * .7);
    vec2 g = vec2(sw.x * 11. - t * 2., sw.y * 3.); vec2 gi = floor(g), gf = fract(g) - .5 + (h22(gi) - .5) * .5; float gr = step(.8, h21(gi)) * smoothstep(.2, .03, length(gf * vec2(1., 1.6))) * det;
    float dust = smoothstep(.35, .7, wv) * band * .35;
    col = (st * 1.05 + gr * 1.2) * band * mix(c2, c3, st * .5) + c1 * dust + H * .32 * st * c2 * smoothstep(.4, .7, wv) + Rm * c2 * .25;
  } else if (id < 4.5) { /* holo glyphs: a grid of glyph cells lit by a slow scanning bar, scanlines and a lit outline */
    vec2 g = q * (8. + v * 5.); vec2 gi = floor(g), c = fract(g) - .5; float hb = floor(h21(gi + floor(t * .18 + h21(gi) * 3.)) * 64.), w = .075, gy = 0.;
    gy += bit(hb, 0.) * seg(c, vec2(-.28, .32), vec2(.28, .32), w); gy += bit(hb, 1.) * seg(c, vec2(-.28, 0.), vec2(.28, 0.), w); gy += bit(hb, 2.) * seg(c, vec2(-.28, -.32), vec2(.28, -.32), w);
    gy += bit(hb, 3.) * seg(c, vec2(-.28, -.32), vec2(-.28, .32), w); gy += bit(hb, 4.) * seg(c, vec2(.28, -.32), vec2(.28, .32), w); gy += bit(hb, 5.) * seg(c, vec2(-.28, .32), vec2(.28, -.32), w);
    float sx = fract(t * .07) * 3.2 - 1.6, bar = exp(-pow((p.x - sx) * 5., 2.)), scan = .55 + .45 * sin(p.y * 190. - t * 4.), lit = H * min(gy, 1.) * (.5 + bar * 1.3) * scan, grid = H * max(smoothstep(.47, .5, abs(c.x)), smoothstep(.47, .5, abs(c.y))) * .22;
    float rimf = Rm * (.55 + .45 * sin(p.x * 30. - t * 2.)), halo = Ha * (1. - H) * bar * .3;
    col = c2 * lit * 1.7 + c1 * grid * (.9 + bar * 1.4) + c3 * bar * H * .22 * scan + c1 * rimf * 1.1 + c2 * halo;
  } else if (id < 5.5) { /* sparks: arcs crawling the seams and edges, sparks jumping off */
    float a1 = abs(fbm(q * 2.8 + vec2(t * .9, -t * .6)) - .5), a2 = abs(fbm(q * 4.1 - vec2(t * .7, t * .5)) - .5), ln = smoothstep(.055, 0., a1) + smoothstep(.04, 0., a2) * .7 * det, fl = .62 + .38 * vn(vec2(t * 3., v * 9.));
    float arcs = ln * (gS * 1.6 + Rm * 1.5 + H * .35 + Ha * (1. - H) * .35) * fl; vec2 sg = vec2(q.x * 8., q.y * 8.); vec2 si = floor(sg), sf = fract(sg) - .5 + (h22(si + floor(t * 1.5)) - .5) * .6;
    float sp = step(.9, h21(si + floor(t * 1.5))) * smoothstep(.12, .02, length(sf)) * (Rm + Ha * (1. - H) * .6) * det;
    col = mix(c2, c3, clamp(ln, 0., 1.)) * arcs * 1.6 + c3 * sp * 1.2 + c1 * (gS + Rm) * .2;
  } else if (id < 6.5) { /* void smoke: tendrils curling up and off the hull */
    vec2 w = q * 1.6 + vec2(fbm(q * 2. + t * .09), fbm(q * 2. - t * .07)) * 1.9 - vec2(0., t * .2); float s = fbm(w), ten = smoothstep(.45, .8, s), gU2 = max(gUp, gHb * .8) * smoothstep(.02, .35, gHb);
    float k = clamp(1. - ((1. - gU2) + (.55 - s) * .9) / (.3 + .45 * vn(vec2(q.x * 2., t * .1))), 0., 1.), pl = smoothstep(0., .5, k) * ten * (1. - H * .8);
    col = (pl * 1.3 + Ha * (1. - H) * ten * .45) * mix(c1, c2, s) + Rm * c2 * .5 + H * gS * c2 * .45 * s + c3 * ten * H * .1;
  } else if (id < 7.5) { /* bio-light: glowing pods breathing on the plates, spores drifting */
    vec3 vr = vor(q * (4.5 + v * 3.)); float spot = smoothstep(.3, .05, vr.x) * step(.42, vr.z), br = .5 + .5 * sin(t * .7 + vr.z * 30.);
    vec3 v2 = vor(q * 4. + vec2(t * .12, t * .17)); float spo = smoothstep(.12, .02, v2.x) * step(.6, v2.z) * Ha * (1. - H) * det;
    col = H * spot * br * mix(c1, c3, br) * 1.6 + c2 * spo * 1.3 + c1 * gS * H * .35 + c2 * Rm * .4 + c1 * Ha * (1. - H) * .12;
  } else if (id < 8.5) { /* caustic tide: pool light rippling over the hull, a wake of spray curling round it */
    vec3 vr = vor(q * 2.6 + vec2(t * .14, t * .09)), vr2 = vor(q * 3.7 - vec2(t * .11, -t * .07)); float cst = smoothstep(.14, 0., vr.y - vr.x) * .65 + smoothstep(.1, 0., vr2.y - vr2.x) * .45;
    float an = atan(p.y * 2., p.x), wv = smoothstep(.5, .8, fbm(vec2(an * 3. - t * .5, length(p * vec2(.8, 1.7)) * 5.))) * smoothstep(.05, .5, Ha) * (1. - H);
    col = H * cst * mix(c1, c2, cst) * 1.25 + H * c1 * .12 + c2 * Rm * .45 + mix(c1, c2, wv) * wv * .8;
  } else if (id < 9.5) { /* crystal facets: the light turning across faceted plates, crystal spikes at the rim */
    vec3 vr = vor(q * (2.8 + v * 2.)); float lt = .5 + .5 * sin(t * .28 + vr.z * 6.283 + p.x * 1.4), ed = 1. - smoothstep(0., .05, vr.y - vr.x);
    float spk = Rm * smoothstep(.55, .9, vn(vec2(atan(p.y, p.x) * 18., 1.))) * det;
    col = H * (pow(lt, 4.) * c3 * 1.1 * (.4 + vr.z) + ed * c2 * .8) + c3 * spk * 1.1 + c1 * Rm * .35 + c2 * Ha * (1. - H) * .1;
  } else if (id < 10.5) { /* gold lattice: a hex frame over the hull with light running along it */
    vec2 qq = q * (4. + v * 2.), r = vec2(1., 1.732), hh = r * .5, a = mod(qq, r) - hh, b = mod(qq - hh, r) - hh, gv = dot(a, a) < dot(b, b) ? a : b; vec2 gid = qq - gv;
    vec2 av = abs(gv); float hd = max(dot(av, vec2(.5, .866)), av.x), ed = smoothstep(.09, 0., abs(.5 - hd)), pl = pow(.5 + .5 * sin(p.x * 3.5 - t * 1.6 + h21(floor(gid)) * 6.283), 4.);
    col = H * ed * (c2 * 1. + c3 * pl * 2.) + c2 * Rm * .55 + c3 * Ha * (1. - H) * pl * .15 + c1 * H * .08;
  } else if (id < 11.5) { /* gravity lens: an Einstein ring round the hull with light swirling into it */
    float rr = length(p * vec2(.82, 1.5)), ring = exp(-pow((rr - .95 - .03 * sin(t * .2)) * 9., 2.)) * smoothstep(1.38, 1.2, abs(p.x)), an = atan(p.y, p.x), swl = fbm(vec2(an * 3. + t * .15, rr * 4. - t * .1));
    col = ring * mix(c1, c2, swl) * (.5 + .7 * swl) + H * Rm * c3 * .7 + H * .22 * c1 * fbm(q * 3. + vec2(an, t * .08)) + c3 * ring * smoothstep(.65, .9, swl) * .5 + c2 * Ha * (1. - H) * .12;
  } else if (id < 12.5) { /* star-dust: a nebula haze with slow twinkling motes */
    float neb = fbm(q * 1.8 + t * .03) * Ha * .6; vec2 g = q * 11.; vec2 gi = floor(g), gf = fract(g) - .5 + (h22(gi) - .5) * .6; float hs = h21(gi);
    float st = step(.8, hs) * smoothstep(.15, .02, length(gf)) * (.45 + .55 * sin(t * 1.1 + hs * 50.)) * (Ha + H * .6);
    col = c1 * neb + c3 * st * 1.4 + c2 * Rm * .45 + H * gS * c2 * .4;
  } else if (id < 13.5) { /* steam: vapour billowing off the hull, warm at the base and cold where it thins */
    vec2 w = q * 1.6 - vec2(p.y * .25, t * .28); float s = fbm(w + vec2(fbm(w * 1.6 + t * .05), 0.) * .9), gU2 = max(gUp, gHb * .7) * smoothstep(.02, .35, gHb), dist = 1. - gU2, reach = .2 + .4 * vn(vec2(q.x * 1.8, t * .12));
    float k = clamp(1. - (dist + (.55 - s) * .8) / reach, 0., 1.), puff = smoothstep(0., .5, k) * smoothstep(0., .4, gU2) * (1. - H * .9) * smoothstep(.4, .75, s) + Ha * (1. - H) * smoothstep(.55, .85, s) * .25;
    col = mix(uB1, uA2, smoothstep(.15, .8, k)) * puff * .8 + uA2 * k * puff * .25 + H * gS * uB1 * .35 + uA3 * Rm * .15;
  } else if (id < 14.5) { /* obsidian glass: a black glass sheen sweeping over the hull, molten cracks between the panes */
    float band = pow(.5 + .5 * sin(p.x * 2.4 - p.y * 4. + t * .3), 8.); vec3 vr = vor(q * 2.8); float ck = smoothstep(.05, 0., vr.y - vr.x) * (.6 + .4 * sin(t * .45 + vr.z * 9.));
    vec2 g = q * 14. + vec2(t * .6, 0.); vec2 gi = floor(g), gf = fract(g) - .5; float gl = step(.9, h21(gi)) * smoothstep(.18, .03, length(gf)) * Ha * (1. - H) * .9;
    col = H * (band * mix(uB2, vec3(.8), .3) * .9 + ck * uA3 * 1.4 + uA1 * .06) + uB3 * gl + uB2 * Rm * .3;
  } else if (id < 15.5) { /* thunderstorm: a cloud bank over the hull, lightning forking through it */
    float cl = fbm(q * 1.3 + vec2(t * .08, 0.)), gU2 = max(gUp, gHb * .8) * smoothstep(.02, .35, gHb), k = clamp(1. - ((1. - gU2) + (.55 - cl) * .9) / .6, 0., 1.), cloud = smoothstep(0., .6, k) * smoothstep(.48, .78, cl) * (1. - H * .8);
    float env = smoothstep(.5, .85, vn(vec2(t * .45, 3.))), bl = smoothstep(.035, 0., abs(fbm(vec2(q.x * 1.7, t * .6)) - .5 - q.y * .15)) * env * (gU2 + H * .6);
    col = mix(uB1, uB2, cl) * cloud * .9 + mix(uA2, uA3, .5) * bl * 1.6 + uA2 * gS * H * .5 * (.4 + env) + uB2 * Rm * .3;
  } else { /* aurora: curtains of light hanging over the hull, rayed and folding slowly */
    float x = p.x * 1.6 + fbm(vec2(p.x * 1.2, t * .07)) * 1.8, gU2 = max(gUp, gHb * .8) * smoothstep(.02, .35, gHb), fold = .5 + .5 * sin(x * 3. + t * .22);
    float ray = .6 + .4 * vn(vec2(x * 9., p.y * 1.5 - t * .05)), cur = fold * ray * smoothstep(0., .3, gU2) * smoothstep(0., .8, gU2) * (1. - H * .85);
    vec3 ca = mix(uA1, uB1, .5 + .5 * sin(x * .7 + t * .15)), cb = mix(uA2, uB2, fold);
    col = mix(ca, cb, smoothstep(.2, .9, gU2)) * cur * 1.2 + uA3 * Rm * .4 + uB1 * H * gS * .4;
  }
  return col;
}
vec4 sfxOut() {
  vec3 a = FX(uFa, uA1, uA2, uA3, uPa), col = a;
  if (uFb > -.5) { if (uFh > -.5) { col = FX(uFh, uA1, uA2, uA3, mix(uPa, uPb, .5)) * .82 + (a + FX(uFb, uB1, uB2, uB3, uPb)) * .12; }
    else { float m = smoothstep(.38, .62, fbm(gP * 1.1 + vec2(uT * .02, -uT * .015))); col = mix(a, FX(uFb, uB1, uB2, uB3, uPb), m); } }
  float rv = uRev >= 1. ? 1. : smoothstep(uRev * 3.4 - 1.9, uRev * 3.4 - 1.6, gP.x + .25 * fbm(gP * 3.));
  float fr = uRev >= 1. ? 0. : smoothstep(.12, 0., abs(gP.x - (uRev * 3.4 - 1.75))) * (gH + gHa * .5) * .5;
  col = col * uAmp * (.82 + .3 * uLvl) * (uTier >= 8. ? 1.12 : uTier >= 6. ? 1. : .86) * rv + (uA3 * .6) * fr * uAmp;
  col = min(col, vec3(.92));
  return vec4(col, max(col.r, max(col.g, col.b)));
}`;
const SFX_VS2 = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const SFX_FS2 = "uniform sampler2D uF; uniform vec2 uTx; varying vec2 vUv;" + SFX_GLSL + `
void main() { vec3 F = texture2D(uF, vUv).rgb; gH = F.r; gS = F.g < .5 ? F.g * 2. * step(.5, F.r) : 0.; gUp = F.g > .5 ? (F.g - .5) * 2. : step(.5, F.r); gHa = F.b; gP = (vUv - .5) * 2. * uBox;
  float dx = texture2D(uF, vUv + vec2(uTx.x, 0.)).r - texture2D(uF, vUv - vec2(uTx.x, 0.)).r, dy = texture2D(uF, vUv + vec2(0., uTx.y)).r - texture2D(uF, vUv - vec2(0., uTx.y)).r;
  gR = clamp(length(vec2(dx, dy)) * 1.6, 0., 1.); gU = clamp(-dy * 2.2, 0., 1.); gHb = max(texture2D(uF, vUv - vec2(0., .06)).b, texture2D(uF, vUv - vec2(0., .15)).b * .8);
  gl_FragColor = sfxOut(); }`;
const SFX_VS3 = `uniform float uPush, uSpan; varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main() { vec4 lp = vec4(position + normal * uPush, 1.);
  #ifdef USE_INSTANCING
  lp = instanceMatrix * lp; vec3 nn = mat3(instanceMatrix) * normal;
  #else
  vec3 nn = normal;
  #endif
  vP = position / uSpan; vec4 mv = modelViewMatrix * lp; vN = normalize(normalMatrix * nn); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const SFX_FS3 = SFX_GLSL + `
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main() { float fr = pow(1. - abs(dot(vN, vV)), 1.8); vec3 pp = vP; gP = vec2((pp.z + pp.x) * 1.4, pp.y * 2.4 + .1); vec3 pl = abs(fract(pp * 9.) - .5); float upw = clamp(vN.y * .5 + .5, 0., 1.);
  gH = .5 - fr * .3; gS = smoothstep(.46, .5, max(pl.x, pl.z)) * .9; gHa = .35 + fr * .65; gUp = clamp(.2 + fr * .45 + upw * .35, 0., 1.); gHb = gUp; gR = fr; gU = fr * upw;
  vec4 o = sfxOut(); gl_FragColor = vec4(o.rgb, o.a); }`;
function sfxUni() { const u = {}; for (const k of ["uT", "uAmp", "uLvl", "uRev", "uFa", "uFb", "uFh", "uQ", "uTier"]) u[k] = { value: 0 }; for (const k of ["uA1", "uA2", "uA3", "uB1", "uB2", "uB3"]) u[k] = { value: new TH.Vector3() };
  u.uPa = { value: new TH.Vector4() }; u.uBox = { value: new TH.Vector2(SFX_PX, SFX_PY) }; u.uPb = { value: new TH.Vector4() }; u.uFb.value = -1; u.uFh.value = -1; u.uRev.value = 1; u.uAmp.value = 1; return u; }
function sfxSetU(u, D, t, q, amp, rev) { const A = D.a, B = D.b; u.uT.value = t; u.uAmp.value = amp; u.uLvl.value = Math.max(D.ma, D.mb) / 5; u.uRev.value = rev == null ? 1 : rev; u.uFa.value = A.fid; u.uTier.value = sfxTier(D);
  u.uQ.value = (q >= 3 ? 4 : 3) + (D.ma >= 3 && q >= 3 ? 1 : 0); u.uA1.value.fromArray(A.v1); u.uA2.value.fromArray(A.v2); u.uA3.value.fromArray(A.v3); u.uPa.value.fromArray(A.P);
  if (B) { u.uFb.value = B.fid; u.uFh.value = D.hy; u.uB1.value.fromArray(B.v1); u.uB2.value.fromArray(B.v2); u.uB3.value.fromArray(B.v3); u.uPb.value.fromArray(B.P); } else { u.uFb.value = -1; u.uFh.value = -1; } }

/* ---------- 2D: the hull's features, read once per ship picture: R the hull, G its seams (edges in the paint), B a wide halo round it ---------- */
const SFX_PX = 1.4, SFX_PY = .9; /* the effect's box, in half-lengths of the hull (the picture is 2 x 1) */
function sfxFeat(art, q, full) { const ak = art.src || art; let F = full ? null : STFX.feat.get(ak); if (F && F.q === q) return F; if (STFX.feat.size > 8) { for (const v of STFX.feat.values()) try { v.tex.dispose(); } catch (e) {} STFX.feat.clear(); F = null; } const W = q >= 3 ? 336 : 224, Hh = full ? Math.round(W * art.height / art.width) : Math.round(W * SFX_PY / SFX_PX), c = full && full.c && full.c.width === W && full.c.height === Hh ? full.c : document.createElement("canvas"); c.width = W; c.height = Hh;
  const x = c.getContext("2d", { willReadFrequently: true }), aw = W / SFX_PX, ah = Hh / SFX_PY / 2; if (full) x.drawImage(art, 0, 0, W, Hh); else x.drawImage(art, (W - aw) / 2, (Hh - ah) / 2, aw, ah); const src = x.getImageData(0, 0, W, Hh).data, N = W * Hh, A = new Float32Array(N), Lm = new Float32Array(N);
  for (let i = 0; i < N; i++) { A[i] = src[i * 4 + 3] / 255; Lm[i] = (src[i * 4] * .3 + src[i * 4 + 1] * .59 + src[i * 4 + 2] * .11) / 255 * A[i]; }
  const blur = (a, r, it) => { let s = a, d = new Float32Array(N); for (let k = 0; k < it; k++) { for (let y = 0; y < Hh; y++) { let acc = 0; for (let xx = -r; xx <= r; xx++) acc += s[y * W + Math.min(W - 1, Math.max(0, xx))]; for (let xx = 0; xx < W; xx++) { d[y * W + xx] = acc / (2 * r + 1); acc += s[y * W + Math.min(W - 1, xx + r + 1)] - s[y * W + Math.max(0, xx - r)]; } }
      const e = new Float32Array(N); for (let xx = 0; xx < W; xx++) { let acc = 0; for (let y = -r; y <= r; y++) acc += d[Math.min(Hh - 1, Math.max(0, y)) * W + xx]; for (let y = 0; y < Hh; y++) { e[y * W + xx] = acc / (2 * r + 1); acc += d[Math.min(Hh - 1, y + r + 1) * W + xx] - d[Math.max(0, y - r) * W + xx]; } } s = e; } return s; };
  const halo = blur(A, Math.round(W / 20), 3), out = x.createImageData(W, Hh), o = out.data, up = new Float32Array(N), cap = Hh * .4;
  for (let xx = 0; xx < W; xx++) { let last = -1; for (let y = Hh - 1; y >= 0; y--) { const i = y * W + xx; if (A[i] > .5) last = y; up[i] = last < 0 ? 0 : Math.max(0, 1 - (last - y) / cap); } }
  const upb = blur(up, Math.max(2, Math.round(W / 34)), 2);
  for (let y = 0; y < Hh; y++) for (let xx = 0; xx < W; xx++) { const i = y * W + xx, l = (dx, dy) => Lm[Math.min(Hh - 1, Math.max(0, y + dy)) * W + Math.min(W - 1, Math.max(0, xx + dx))];
    const gx = l(1, -1) + 2 * l(1, 0) + l(1, 1) - l(-1, -1) - 2 * l(-1, 0) - l(-1, 1), gy = l(-1, 1) + 2 * l(0, 1) + l(1, 1) - l(-1, -1) - 2 * l(0, -1) - l(1, -1), sm = Math.min(1, Math.hypot(gx, gy) * 1.8) * (A[i] > .9 ? 1 : 0);
    o[i * 4] = A[i] * 255; o[i * 4 + 1] = (A[i] > .5 ? sm * .5 : .5 + .5 * Math.max(upb[i] * (1 - A[i] * 2), 0)) * 255; o[i * 4 + 2] = Math.min(1, halo[i] * 2.2) * 255; o[i * 4 + 3] = 255; }
  x.putImageData(out, 0, 0); let box = [SFX_PX, SFX_PY], bx0 = W, bx1 = 0, by0 = Hh, by1 = 0;
  if (full) { for (let y = 0; y < Hh; y++) for (let xx = 0; xx < W; xx++) if (A[y * W + xx] > .5) { if (xx < bx0) bx0 = xx; if (xx > bx1) bx1 = xx; if (y < by0) by0 = y; if (y > by1) by1 = y; } const lp = Math.max(8, (bx1 - bx0) / 2); box = [W / 2 / lp, Hh / 2 / lp];
    if (full.tex) { full.tex.needsUpdate = true; Object.assign(full, { q, W, H: Hh, box, lp, cx: (bx0 + bx1) / 2 / W, cy: (by0 + by1) / 2 / Hh }); return full; } }
  if (F && F.tex) F.tex.dispose(); const tex = new TH.CanvasTexture(c); tex.minFilter = TH.LinearFilter; tex.generateMipmaps = false;
  F = { c, tex, q, W, H: Hh, box, lp: (bx1 - bx0) / 2, cx: (bx0 + bx1) / 2 / W, cy: (by0 + by1) / 2 / Hh }; if (!full) STFX.feat.set(ak, F); return F; }
function sfxMat2() { if (STFX.mat2) return STFX.mat2; const u = sfxUni(); u.uF = { value: null }; u.uTx = { value: new TH.Vector2() };
  STFX.mat2 = new TH.ShaderMaterial({ uniforms: u, vertexShader: SFX_VS2, fragmentShader: SFX_FS2, transparent: true, depthTest: false, depthWrite: false, blending: TH.NoBlending });
  STFX.quad = new TH.Mesh(new TH.PlaneGeometry(2, 2), STFX.mat2); STFX.quad.frustumCulled = false; STFX.sc2 = new TH.Scene(); STFX.sc2.add(STFX.quad); STFX.cam2 = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1); return STFX.mat2; }
/* render one ship's element with the studio renderer (every battle already has it for ship art); o.src is the rectangle to draw from,
   straight away (a GPU copy into the battle canvas, no read-back) */
function sfxRender2(o, D, art, w, h, t, q, amp, rev, F) { const St = studio(); if (!St || !St.renderer) return false; const R = St.renderer, t0 = performance.now();
  if (!F) try { F = sfxFeat(art, q); } catch (e) { return false; } const m = sfxMat2(), u = m.uniforms; sfxSetU(u, D, t, q, amp, rev); u.uF.value = F.tex; u.uTx.value.set(1.5 / F.W, 1.5 / F.H); u.uBox.value.fromArray(F.box);
  const cv = R.domElement; if (cv.width < w || cv.height < h) R.setSize(Math.max(cv.width, w), Math.max(cv.height, h), false); const ch = cv.height;
  const ac = R.autoClear; R.autoClear = false; R.setRenderTarget(null); R.setViewport(0, 0, w, h); R.setScissor(0, 0, w, h); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(true, false, false);
  try { R.render(STFX.sc2, STFX.cam2); } catch (e) {} R.setScissorTest(false); R.autoClear = ac; R.setViewport(0, 0, cv.width, cv.height);
  o.src = [cv, 0, ch - h, w, h]; const S0 = STFX.stat; S0.ms = S0.ms * .9 + (performance.now() - t0) * .1; S0.n++; try { S0.prog = R.info.programs.length; } catch (e) {} return true; }
/* the hull tinted in the set's colour, etched with noise, made once per picture and colour */
function sfxTint(art, col) { const ak = art.src || art; let M = STFX.tint.get(ak); if (!M) { if (STFX.tint.size > 8) STFX.tint.clear(); STFX.tint.set(ak, M = new Map()); } let c = M.get(col); if (c) return c; const aw = art.naturalWidth || art.width, ah = art.naturalHeight || art.height; c = document.createElement("canvas"); c.width = Math.min(512, aw); c.height = Math.round(c.width * ah / aw);
  const x = c.getContext("2d"); x.drawImage(art, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-in"; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(64, true), 0, 0, c.width, c.height);
  M.set(col, c); return c; }
/* slow motes in the set's colours round the hull: [x, y, z, size, alpha] in hull half-lengths; z < 0 behind */
function sfxMotes(D, s, n, out) { out.length = 0; const A = D.a; for (let i = 0; i < n; i++) { const S2 = i % 3 === 2 && D.b ? D.b : A, hh = ascR(i, 31, A.h), sp = .05 + .04 * ascR(i, 32, A.h), an = hh * 6.283 + s * sp * (i % 2 ? 1 : -1),
    rx = 1.05 + .25 * ascR(i, 33, A.h), ry = .32 + .18 * ascR(i, 34, A.h), y0 = Math.sin(s * .21 + i) * .06; out.push([Math.cos(an) * rx, Math.sin(an) * ry * .45 + y0, Math.sin(an), .1 + .06 * ascR(i, 35, A.h), (.45 + .35 * Math.sin(s * .4 + i * 1.7)), S2]); } return out; }
function sfxDrawMotes(ctx, D, s, cx, cy, L, face, fade, pass, n, buf) { sfxMotes(D, s, n, buf); ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (const m of buf) { if (pass !== 2 && (m[2] > 0) !== (pass === 1)) continue; const z = Math.max(2, m[3] * L * (1 + m[2] * .15)), X = cx + face * m[0] * L, Y = cy - m[1] * L + m[2] * L * .12; ctx.globalAlpha = Math.min(1, m[4] * fade * (.8 + .2 * m[2]));
    ctx.drawImage(ascSpr(m[5].spr, m[5].col), X - z / 2, Y - z / 2, z, z); } ctx.restore(); }
/* the whole look on a 2D canvas: pass 0 behind the hull (motes behind), 1 over it (tint, element, motes in front), 2 everything over a picture */
function sfxDraw2(ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { if (!D || !art || fade <= 0) return; const q = sfxQ(); if (!q) return; const s = ascNow(), tier = sfxTier(D), lo = opt && opt.lo; o.sfxB = o.sfxB || [];
  const nM = lo ? 5 : q >= 3 ? 16 : 10; if (pass === 0) { sfxDrawMotes(ctx, D, s, cx, cy, L, face, fade, 0, nM, o.sfxB); return; }
  ctx.save(); ctx.translate(cx, cy); ctx.scale(face, 1); ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = (.2 + .05 * Math.sin(s * .5)) * fade * (tier >= 4 ? .6 : 1); ctx.drawImage(sfxTint(art, D.a.col), -L, -L / 2, L * 2, L);
  if (D.b) { ctx.globalAlpha = .1 * fade; ctx.drawImage(sfxTint(art, D.b.col), -L, -L / 2, L * 2, L); }
  if (tier >= 4 && q >= 2 && !lo) { const W = Math.round(Math.min(q >= 3 ? 560 : 320, Math.max(96, L * 2 * SFX_PX * (q >= 3 ? 1 : .6)))), Hh = Math.round(W * SFX_PY / SFX_PX);
    const rev = opt && opt.rev != null ? opt.rev : 1;
    if (sfxRender2(o, D, art, W, Hh, s, q, (opt && opt.amp) || 1, rev)) { const r = o.src; ctx.globalAlpha = Math.min(1, fade); ctx.drawImage(r[0], r[1], r[2], r[3], r[4], -L * SFX_PX, -L * SFX_PY, L * 2 * SFX_PX, L * 2 * SFX_PY); } }
  ctx.restore(); sfxDrawMotes(ctx, D, s, cx, cy, L, face, fade, pass === 2 ? 2 : 1, nM, o.sfxB); }

/* ---------- battle: the flagship, its entrance, its shots and hits ---------- */
{ const b0 = ascBat; ascBat = function (ctx, e, x, y, L0, d, fade, face, pass, lo) { try { sfxBat(ctx, e, x, y, L0, d, fade, face, pass, lo); } catch (er) { if (!STFX.err) { STFX.err = 1; console.warn("sfx bat", er); } } return b0.apply(this, arguments); }; }
function sfxBat(ctx, e, x, y, L0, d, fade, face, pass, lo) { if (pass === 0) { e.sfx = e.look || e.u === G.me ? sfxOfU(e.u, e.look) : null; } const D = e.sfx; if (!D) return; const art = shipArtSoon("flagship", e.acc, "side"); if (!art) return;
  const now = performance.now(); if (e.sfxT0 == null) e.sfxT0 = now; const tier = sfxTier(D); let rev = 1;
  if (tier >= 8) { const k = (now - e.sfxT0) / 3200; rev = k >= 1 ? 1 : Math.max(0, k); if (pass === 1 && !e.sfxSnd && e.u === G.me && k < .5) { e.sfxSnd = 1; try { sfxSound(D.a, "enter"); } catch (er) {} }
    if (pass === 1 && k < 1.15) sfxEntrance(ctx, D, x, y, L0, face, fade, k); }
  sfxDraw2(ctx, e, D, art, x, y - L0 * 0, L0, face, fade, pass, { lo, rev }); }
/* the full set's entrance: the element gathers from a wide ring onto the hull while it sweeps across it */
function sfxEntrance(ctx, D, x, y, L, face, fade, k) { const n = 22, A = D.a; ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) { const S2 = i % 2 && D.b ? D.b : A, an = i / n * 6.283 + ascR(i, 41, A.h) * .5, u = ascSS(0, 1, Math.min(1, k * (1 + ascR(i, 42, A.h) * .3))), r = (1 - u) * 2.2 + .5, al = Math.sin(Math.PI * Math.min(1, k * 1.1)) * .8 * fade;
    const X = x + Math.cos(an) * r * L * face, Y = y + Math.sin(an) * r * L * .45, z = L * (.16 + .06 * ascR(i, 43, A.h)); ctx.globalAlpha = Math.max(0, al); ctx.drawImage(ascSpr(S2.spr, i % 3 ? S2.col : S2.c3), X - z / 2, Y - z / 2, z, z); }
  ctx.restore(); }
/* 6 pieces: each tracer leaves the element behind its head, and hits bloom into it (slowly, never white) */
{ const f0 = drawFlagShots; drawFlagShots = function (ctx, b, scr, t, d, lo) { const r = f0.apply(this, arguments); try { if (!lo) sfxShots(ctx, b, scr, t, d); } catch (er) {} return r; }; }
function sfxShots(ctx, b, scr, t, d) { if (!b.flags || !b.fgS || sfxQ() < 1) return; const now = performance.now();
  for (const sd of ["a", "d"]) for (const e of b.flags[sd]) { const D = e.sfx; if (!D || sfxTier(D) < 6 || e.dead != null || e.x == null) continue; const L = e.iaL || 60, A = D.a, hits = e.sfxH || (e.sfxH = []); ctx.save(); ctx.globalCompositeOperation = "lighter"; let n = 0;
    for (const o of b.fgS) { if (Math.abs(o.x - e.x) > L * 1.3 || Math.abs(o.y - e.y) > L * .8) continue; const s = scr[o.i]; if (!s || t < o.t) continue; const k = (t - o.t) / o.life; if (k > 1) continue;
      const tx = s.x + o.ox, ty = s.y + o.oy, hx = o.x + (tx - o.x) * k, hy = o.y + (ty - o.y) * k, S2 = D.b && (o.t | 0) % 2 ? D.b : A;
      if (n++ < 30) for (let j = 0; j < 3; j++) { const u = Math.max(0, k - j * .05), px = o.x + (tx - o.x) * u, py = o.y + (ty - o.y) * u, z = (7 - j * 1.5) * d; ctx.globalAlpha = .55 - j * .15; ctx.drawImage(ascSpr(S2.spr, j ? S2.col : S2.c3), px - z / 2, py - z / 2, z, z); }
      if (k > .86 && !o.sfxH) { o.sfxH = 1; hits.push({ x: tx, y: ty, t0: now, S: S2, r: Math.random() * 6.283 }); if (hits.length > 24) hits.shift(); } }
    for (let i = hits.length - 1; i >= 0; i--) { const h = hits[i], u = (now - h.t0) / 900; if (u >= 1) { hits.splice(i, 1); continue; } const al = (1 - u) * .7;
      for (let j = 0; j < 5; j++) { const an = h.r + j * 1.2566, rr = (4 + u * 14) * d, z = (8 - u * 3) * d; ctx.globalAlpha = al; ctx.drawImage(ascSpr(h.S.spr, j % 2 ? h.S.col : h.S.c3), h.x + Math.cos(an) * rr - z / 2, h.y + Math.sin(an) * rr * .7 - z / 2 - u * 6 * d, z, z); } }
    ctx.restore(); } }

/* ---------- the hero on the Flagship tab and the Set Book preview: the picture under the canvas is the mask ---------- */
{ const f0 = fsFxFrame; fsFxFrame = function (cv, t) { const r = f0.apply(this, arguments); try { sfxHero(cv); } catch (e) { if (!STFX.errH) { STFX.errH = 1; console.warn("sfx hero", e); } } return r; }; }
function sfxHero(cv) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H || !cv.width) return; const code = cv.dataset.lk || "", L = lookFromCode(code); if (!L) return;
  let mine = null; try { mine = fsBuilt() ? fsLookCode(fsLookOf(fsOf())) : ""; } catch (e) {} const D = code === mine || (cv.dataset.sfx === "me") ? sfxMine() : sfxOfLook(L); if (!D) return;
  const im = cv.parentElement && cv.parentElement.querySelector("img"); if (!im || !im.complete || !im.naturalWidth) return; const cr = cv.getBoundingClientRect(), ir = im.getBoundingClientRect(); if (!ir.width || !cr.width) return;
  const iw = im.naturalWidth, ih = im.naturalHeight, fit = getComputedStyle(im).objectFit, k = fit === "contain" || fit === "scale-down" ? Math.min(ir.width / iw, ir.height / ih) : fit === "cover" ? Math.max(ir.width / iw, ir.height / ih) : 0;
  const dw = k ? iw * k : ir.width, dh = k ? ih * k : ir.height, cx = ir.left - cr.left + ir.width / 2, cy = ir.top - cr.top + ir.height / 2, Lh = Math.min(dw / 2, dh);
  const dpr = cv.width / W, x = cv.getContext("2d"); x.save(); x.setTransform(dpr, 0, 0, dpr, 0, 0); const ov = cv.__sfx || (cv.__sfx = {}); if (ov.k !== D.key) { ov.k = D.key; ov.t0 = performance.now(); }
  const rev = cv.dataset.sfxrev ? Math.min(1, (performance.now() - (+cv.dataset.sfxrev)) / 4200) : 1;
  sfxDraw2(x, ov, D, im, cx, cy, Lh, 1, 1, 2, { rev, amp: .8 }); x.restore(); }

/* ---------- 3D: the element as a shell over the model's own surfaces (the Locker's turning flagship and the galaxy map) ---------- */
function sfxMat3(D, span, push, q) { const m = new TH.ShaderMaterial({ uniforms: Object.assign(sfxUni(), { uPush: { value: push }, uSpan: { value: span } }), vertexShader: SFX_VS3, fragmentShader: SFX_FS3,
  transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false }); m.userData.sfxD = D; m.userData.q = q; sfxSetU(m.uniforms, D, ascNow(), q, 1, 1); return m; }
/* the Locker: the model is rendered by the studio, so its own frame is the mask. The hull's features are read again a few times a second
   (it turns once in 90 s), the element is drawn over the frame each frame, the motes round it */
{ const d0 = lkfsDraw; lkfsDraw = function (cv, t) { const r = d0.apply(this, arguments); try { if (r) sfxLocker(cv); } catch (e) { if (!STFX.errL) { STFX.errL = 1; console.warn("sfx locker", e); } } return r; }; }
function sfxLocker(cv) { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(); if (!L || !St || !cv.width) return; const q = sfxQ(), D = q ? sfxMine() : null; if (!D) return; const now = performance.now(), Wc = cv.width, Hc = cv.height, x = cv.getContext("2d");
  if (q >= 2 && sfxTier(D) >= 4) { if (!L.sfxF || now - (L.sfxFt || 0) > 420 || L.sfxFk !== Wc + "x" + Hc) { L.sfxFt = now; L.sfxFk = Wc + "x" + Hc; L.sfxF = sfxFeat(St.cv, q, L.sfxF || {}); }
    const F = L.sfxF, w = Math.min(q >= 3 ? 640 : 360, Wc), h = Math.round(w * Hc / Wc), o = L.sfxO || (L.sfxO = {});
    if (F && F.tex && sfxRender2(o, D, null, w, h, ascNow(), q, .95, 1, F)) { const rr = o.src; x.save(); x.globalCompositeOperation = "lighter"; x.drawImage(rr[0], rr[1], rr[2], rr[3], rr[4], 0, 0, Wc, Hc); x.restore(); } }
  const F = L.sfxF; if (F && F.lp > 4) { const k = Wc / F.W; x.save(); sfxDrawMotes(x, D, ascNow(), F.cx * Wc, F.cy * Hc, F.lp * k, 1, 1, 2, q >= 3 ? 16 : 10, L.sfxB || (L.sfxB = [])); x.restore(); }
  else if (!F) L.sfxF = sfxFeat(St.cv, Math.max(2, q), {}); }
{ const f0 = lkfsFree; lkfsFree = function () { try { const L = LKFS.m; if (L && L.sfxF && L.sfxF.tex) { L.sfxF.tex.dispose(); L.sfxF = null; } } catch (e) {} return f0.apply(this, arguments); }; }
/* the galaxy map: the flagship's instanced parts drawn again with the element, the motes and, at 8 pieces, a trail of it */
function sfxMapAdd(grp, eng, slots, G1, look, flag) { const s0 = slots.find(q => q.k === "flagship"); if (!s0 || !eng) return; const lite = !!look.lite, q = sfxQ(); if (!q) return;
  const u = look.__u, D = u === G.me ? sfxMine() : u ? sfxOfU(u, look) : sfxOfLook(look); if (!D) return; const tier = sfxTier(D), parts = new Set(Object.values(G1.parts || {})), shells = [];
  let mat = null; if (tier >= 4 && q >= 2) { mat = sfxMat3(D, (G1.len || 1) * .5, (G1.len || 1) * .006, q); for (const c of grp.children.slice()) { if (!c.isInstancedMesh || !parts.has(c.geometry)) continue; const im = new TH.InstancedMesh(c.geometry, mat, c.count); im.instanceMatrix = c.instanceMatrix;
      im.frustumCulled = false; im.matrixAutoUpdate = false; im.renderOrder = 12; Object.defineProperty(im, "visible", { get: () => c.visible, set: () => {} }); im.onBeforeRender = () => { if (im === shells[0]) sfxSetU(mat.uniforms, D, ascNow(), q, lite ? .7 : 1, 1); }; grp.add(im); shells.push(im); } }
  const cap = lite ? 40 : 90, g = new TH.BufferGeometry(), At = (n, k) => new TH.BufferAttribute(new Float32Array(n * k), k).setUsage(TH.DynamicDrawUsage);
  g.setAttribute("position", At(cap, 3)); g.setAttribute("aCol", At(cap, 4)); g.setAttribute("aSize", At(cap, 1)); g.setAttribute("aTi", At(cap, 1));
  const pm = new TH.ShaderMaterial({ uniforms: { map: { value: ascAtlas() }, uScale: { value: 500 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending,
    vertexShader: "attribute vec4 aCol; attribute float aSize; attribute float aTi; uniform float uScale; varying vec4 vC; varying float vT; void main(){ vC = aCol; vT = aTi; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(aSize * uScale / -mv.z, 0.0, 96.0); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform sampler2D map; varying vec4 vC; varying float vT; void main(){ vec2 cell = vec2(mod(vT, 4.0), floor(vT / 4.0)); vec2 uv = vec2((cell.x + gl_PointCoord.x) / 4.0, 1.0 - (cell.y + gl_PointCoord.y) / 4.0); vec4 t = texture2D(map, uv); float a = vC.a * t.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb * t.rgb, a); }" });
  const P = new TH.Points(g, pm); P.frustumCulled = false; P.renderOrder = 13; eng.add(P); const buf = [], Lm = (G1.len || 1) * .5; let last = -1;
  P.onBeforeRender = () => { const s = ascNow(); if (s - last < .016) return; last = s; pm.uniforms.uScale.value = eng.material.uniforms.uScale.value; const fk = (grp.userData.fz || 1) * FLAG_K, c = Math.cos(s0.ry || 0), sn = Math.sin(s0.ry || 0), k = Lm * fk, pa = g.attributes; let n = 0;
    const put = (x, y, z, sz, a, ti, col) => { if (n >= cap) return; const X = z * k, Z = x * k; pa.position.setXYZ(n, (s0.px || 0) + X * c + Z * sn, (s0.py || 0) + y * k, (s0.pz || 0) - X * sn + Z * c); const C = ascC3(col); pa.aCol.setXYZW(n, C.r, C.g, C.b, s0.dead ? 0 : Math.min(1, a)); pa.aSize.setX(n, sz * k * 2.2); pa.aTi.setX(n, ti); n++; };
    sfxMotes(D, s, lite ? 6 : q >= 3 ? 14 : 9, buf); for (const m of buf) put(m[0], m[1] * .6, m[2] * .45, m[3], m[4] * .8, m[5].spr, m[5].col);
    if (tier >= 8) for (let i = 0, nt = lite ? 14 : q >= 3 ? 40 : 24; i < nt; i++) { const ph = (s * .35 + i / nt) % 1, A2 = i % 3 === 2 && D.b ? D.b : D.a, j = ascR(i, 51, D.a.h) - .5; put(-1 - ph * 3.2, j * .16 + Math.sin(s * .6 + i) * .04 * ph, j * .3 * (1 + ph), .14 + .1 * ph, (1 - ph) * .75, A2.spr, i % 2 ? A2.col : A2.c3); }
    g.setDrawRange(0, n); pa.position.needsUpdate = pa.aCol.needsUpdate = pa.aSize.needsUpdate = pa.aTi.needsUpdate = true; };
  grp.userData.sfx = { P, shells, mat }; }
function sfxMapFree(grp) { const o = grp && grp.userData.sfx; if (!o) return; try { o.P.geometry.dispose(); o.P.material.dispose(); if (o.mat) o.mat.dispose(); for (const s of o.shells) { if (s.parent) s.parent.remove(s); s.dispose && s.dispose(); } } catch (e) {} grp.userData.sfx = null; }
{ const d0 = disposeFleet; disposeFleet = function (grp) { try { sfxMapFree(grp); } catch (e) {} return d0.apply(this, arguments); }; }
/* whose flagship a map fleet is: fleet3D is handed the look; uidLook tags it */
{ const u0 = uidLook; uidLook = function (u) { const L = u0.apply(this, arguments); if (L && typeof L === "object") L.__u = u; return L; }; }

/* ---------- sound: each family its own voice, each set its own pitch and colour (slow, quiet) ---------- */
function sfxSound(A, kind) { if (!A || typeof SFX === "undefined") return; try { if (!WSFX.ok()) return; } catch (e) { return; } const c = AU.ctx, t = c.currentTime + .02, r = A.snd, big = kind === "complete" ? 1.6 : 1, f0 = 110 * Math.pow(2, Math.round(r[0] * 12) / 12);
  const nz = (type, f, Q, a, d, t1, f2) => { const n = noiseSrc(), fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t1); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t1 + d); fl.Q.value = Q; n.connect(fl); SFX_ENV(fl, t1, a, d); n.start(t1); n.stop(t1 + d + .1); };
  const os = (type, f, a, d, t1, f2) => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t1); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t1 + d); SFX_ENV(o, t1, a, d); o.start(t1); o.stop(t1 + d + .1); };
  const fam = A.fam, d = 1.6 * big;
  if (fam === "flame") { nz("lowpass", 700 + r[1] * 500, .7, .16, d, t, 1800); os("sine", f0 * .5, .12, d, t); }
  else if (fam === "frost") { for (let i = 0; i < 5; i++) os("sine", f0 * 8 * Math.pow(2, [0, 4, 7, 11, 14][i] / 12) * (1 + r[1] * .05), .05, .9, t + i * .18); nz("highpass", 5000, .5, .03, d, t); }
  else if (fam === "magma") { os("triangle", f0 * .4, .2, d * 1.2, t, f0 * .3); nz("lowpass", 260, 1, .18, d, t); for (let i = 0; i < 6; i++) nz("bandpass", 1600 + r[2] * 900, 6, .08, .05, t + .2 + i * .21); }
  else if (fam === "sand") { nz("bandpass", 900 + r[1] * 600, 1.2, .14, d, t, 3200); nz("bandpass", 3000, 2, .05, d * .8, t + .3, 900); }
  else if (fam === "holo") { for (let i = 0; i < 7; i++) os("square", f0 * 4 * Math.pow(2, Math.floor(ascR(i, 61, A.h) * 8) / 8), .03, .08, t + i * .11); os("sine", f0 * 2, .06, d, t); }
  else if (fam === "arc") { for (let i = 0; i < 9; i++) nz("bandpass", 2500 + ascR(i, 62, A.h) * 2500, 3, .09, .04, t + i * .13 + ascR(i, 63, A.h) * .06); os("sawtooth", f0, .03, d * .7, t); }
  else if (fam === "smoke") { nz("lowpass", 400, .8, .12, d, t, 160); os("sine", f0 * .5, .1, d, t, f0 * .45); }
  else if (fam === "spore") { for (let i = 0; i < 5; i++) os("sine", f0 * 3 * (1 + ascR(i, 64, A.h) * .5), .05, .3, t + i * .2, f0 * 3.5); }
  else if (fam === "tide") { nz("lowpass", 500, .7, .16, d * 1.2, t, 1400); nz("lowpass", 1400, .7, .06, d, t + .6, 400); }
  else if (fam === "shard") { for (let i = 0; i < 4; i++) os("sine", f0 * 6 * Math.pow(2, [0, 5, 9, 12][i] / 12), .06, .7, t + i * .14); }
  else if (fam === "lattice") { for (const m of [1, 1.26, 1.5, 2]) os("triangle", f0 * 2 * m, .04, d, t); }
  else if (fam === "lens") { os("sine", f0 * .5, .16, d * 1.2, t, f0 * .25); nz("lowpass", 300, 1, .06, d, t); }
  else { for (let i = 0; i < 6; i++) os("sine", f0 * 6 * (1 + ascR(i, 65, A.h)), .035, .6, t + i * .16); } }
function SFX_ENV(node, t, a, d) { try { SFX.env ? SFX.env(node, t, a, d) : null; } catch (e) {} }
