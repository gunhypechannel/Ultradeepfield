/* ---------- v1320 CLEAN SET EFFECTS (owner, looking at the First Silence set on three factions in the Locker: "Cant we clean these up?
   I cant even tell whats going on with them they dont look right though. How can we remaster to be clean sharp masterfully clean special
   EFFECTS"). A remaster of how every set effect is drawn; which set gets which element, signature, blend, tier, mastery, Depth-forged
   gold, battle reaction, Titan move, map budget and weak-device fallback is unchanged.
   - One clean pass replaces v1307's element shader and v1309's hull-layer shader: it reads the hull picture itself at full resolution
     (in the Locker the studio's own 3D frame, copied on the GPU; in battle and the previews the ship picture) and draws, in the set's
     colours, a thin rim light along the silhouette, a short soft glow just outside it, the hull's own panel lines lit as seams and the
     element as fine anti-aliased detail (flame tongues off the top edge, frost cracks, magma veins, sand streaks, holo glyphs under a
     scan bar, crawling arcs, smoke wisps, bio-light pods, caustics, facets, lattice, a lens ring, star-dust; the blends as before), plus
     the signature's hull layer (cracks, plates, scorch, scales, circuitry, veins), Depth-forged gold and mastery on the seams.
     Nothing is rendered small and stretched, no hull features are read back to the CPU, no blurred copy of the hull, no halo cloud.
   - The hull keeps its own paint and light: the set colour is a capped hue shift (canvas "color" blend), never an additive wash to white.
   - Signatures keep one motif (the worn set's; a blend's second set shows in the element), drawn with thin lines in device pixels, small
     cores instead of wide glows, small particles; the Hollow Choir's rings are two thin rings on the ship's plane with a travelling
     note of light (no swelling); the Mimics' copy is a thin offset outline in the clean pass, not a ghost picture.
   - In the Locker the motifs and motes follow the turning model: centred on its centre and laid along its long axis.
   - The faction tint on shared sets is a light accent on the rim and seams only. The Ascension's glyph rings are drawn sharp (larger,
     no noise etching) and its particles smaller; the fleet's set sprites keep a thin edge instead of a blurred aura.
   - On the galaxy map the noise shell becomes a thin rim skin hugging the parts and the aura sphere is gone.
   Cost: one small shader program in the studio renderer instead of two, one texture per ship picture (no per-frame CPU work), and in
   the Locker one GPU copy of the frame (the old path read the whole frame back to the CPU and blurred it three times a second). Pixels
   away from the hull leave the shader early. ---------- */
const CFX = { mat: null, sc: null, cam: null, quad: null, tex: new Map(), fb: null, fbW: 0, fbH: 0, cur: null, huPx: 100, dp: Math.min(2, window.devicePixelRatio || 1), off: false,
  stat: { ms: 0, n: 0, lk: 0 }, tintC: new Map(), skin: new Map(), v2: null, v2b: null, lk: null };
const CFX_GLSL = `
uniform float uT, uAmp, uLvl, uRev, uFa, uFb, uFh, uQ, uTier; uniform vec2 uBox;
uniform vec3 uA1, uA2, uA3, uB1, uB2, uB3; uniform vec4 uPa, uPb;
uniform sampler2D uArt; uniform vec4 uAM; uniform vec2 uDU, uP0, uPX, uPY; uniform float uPxP, uRimPx, uReach, uSh, uSigN, uDf, uMs, uHit, uAtk, uRimOnly;
uniform vec3 uS1, uS2, uS3, uEcho; uniform vec4 uFac;
varying vec2 vUv;
vec2 vA, gP; float gH, gRim, gOut, gSeam, gHot, gUp, gW;
float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fb3(vec2 p) { return vn(p) * .57 + vn(p * 2.03 + 3.1) * .29 + vn(p * 4.01 + 7.7) * .14; }
vec3 vor(vec2 p) { vec2 i = floor(p), f = fract(p); float d1 = 8., d2 = 8.; vec2 id = vec2(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)); vec2 r = g + h22(i + g) - f; float d = dot(r, r); if (d < d1) { d2 = d1; d1 = d; id = i + g; } else if (d < d2) d2 = d; } return vec3(sqrt(d1), sqrt(d2), h21(id)); }
/* a crisp line: d is the distance in the same units as w (w = one output pixel in those units) */
float ln(float d, float w) { return 1. - smoothstep(w * .6, w * 1.6, d); }
float seg(vec2 c, vec2 a, vec2 b, float w) { vec2 pa = c - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return ln(length(pa - ba * h), w); }
float bit(float v, float k) { return mod(floor(v / pow(2., k)), 2.); }
float inb(vec2 u) { return step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.); }
float A(vec2 o) { vec2 u = vA + o * uDU; return texture2D(uArt, u).a * inb(u); }
float Lm(vec2 o) { vec2 u = vA + o * uDU; vec4 c = texture2D(uArt, u); return dot(c.rgb, vec3(.3, .59, .11)); }
/* dots on a jittered grid, each one output pixel or two across: sc cells per hull unit */
float dots(vec2 p, float sc, float th, float rad) { vec2 g = p * sc, i = floor(g), f = fract(g) - .5 + (h22(i) - .5) * .5; return step(th, h21(i)) * ln(max(0., length(f) - rad), gW * sc); }
vec3 FX(float id, vec3 c1, vec3 c2, vec3 c3, vec4 P) {
  float t = uT * P.y, v = P.w, H = gH; vec2 p = gP, q = p * P.x + v * 7.; vec3 col = vec3(0.); float det = .7 + .3 * uLvl, ins = H * smoothstep(.55, 1., 1. - gRim);
  if (id < .5) { /* flames: tongues off the top edge, each its own reach; the seams smoulder; a few embers rise */
    float n = vn(vec2(q.x * 6. + p.y * P.z * 2., t * .5 + v * 5.)), reach = .3 + .7 * n * n, n2 = vn(vec2(q.x * 15., p.y * 7. - t * 1.5));
    float k = gUp - (1. - reach), tg = smoothstep(0., .08, k) * smoothstep(.15, .5, n2 + gUp * .45);
    col = mix(c1, mix(c2, c3, .5), smoothstep(.3, .95, gUp)) * tg * (.35 + .65 * gUp) * 1.15;
    col += c1 * gSeam * smoothstep(.45, .8, vn(q * 5. + vec2(t * .25, 0.))) * .55 + c3 * dots(p + vec2(0., -t * .12), 22., .93, .05) * step(.04, gUp) * det * .9;
  } else if (id < 1.5) { /* frost: fine crystal cracks over the plates, glints at the joints */
    vec3 vr = vor(q * (4.5 + v * 2.)); float sc = 4.5 + v * 2., grow = smoothstep(.35, .6, fb3(q * 1.1 + vec2(0., t * .02)));
    col = c3 * ln(vr.y - vr.x, gW * sc * 1.3) * ins * grow * .6 + c3 * ln(max(0., vr.x - .03), gW * sc) * step(.82, vr.z) * ins * (.5 + .5 * sin(t * 1.1 + vr.z * 40.)) * det;
  } else if (id < 2.5) { /* magma: thin molten veins under the plates, pulsing slowly */
    vec2 w = q * 2. + vec2(vn(q * 1.2 + t * .05), vn(q * 1.2 - t * .04)) * 1.2; float r = 1. - abs(fb3(w) * 2. - 1.), pls = .7 + .3 * sin(t * .5 + vn(q * .7) * 6.283);
    col = mix(c1, c3, smoothstep(.97, .995, r)) * smoothstep(.93, .985, r) * ins * pls * 1.4 + c1 * gSeam * .3;
  } else if (id < 3.5) { /* sandstorm: fine streaks along the hull's flanks, grains running aft */
    float band = gOut + gRim * .6, st = smoothstep(.62, .82, vn(vec2(p.x * 1.6 - t * .9, p.y * 46.))), gr = dots(p + vec2(t * .5, 0.), 30., .86, .04);
    col = mix(c2, c3, st) * st * band * .9 + c3 * gr * (band + ins * .15) * det + c2 * gSeam * .25;
  } else if (id < 4.5) { /* holo glyphs: crisp glyph cells lit by a slow scanning bar, the seams light as it passes */
    float sc = 8. + v * 4.; vec2 g = q * sc; vec2 gi = floor(g), c = fract(g) - .5; float hb = floor(h21(gi + floor(t * .15 + h21(gi) * 3.)) * 64.), w = gW * sc * 1.1, gy = 0.;
    gy += bit(hb, 0.) * seg(c, vec2(-.26, .3), vec2(.26, .3), w); gy += bit(hb, 1.) * seg(c, vec2(-.26, 0.), vec2(.26, 0.), w); gy += bit(hb, 2.) * seg(c, vec2(-.26, -.3), vec2(.26, -.3), w);
    gy += bit(hb, 3.) * seg(c, vec2(-.26, -.3), vec2(-.26, .3), w); gy += bit(hb, 4.) * seg(c, vec2(.26, -.3), vec2(.26, .3), w); gy += bit(hb, 5.) * seg(c, vec2(-.26, .3), vec2(.26, -.3), w);
    float sx = fract(t * .07) * 3. - 1.5, bar = exp(-pow((p.x - sx) * 4.5, 2.));
    col = c2 * min(gy, 1.) * ins * step(.35, h21(gi * 1.3)) * (.22 + .9 * bar) + c3 * gSeam * bar * .8 + c3 * gRim * bar * .5;
  } else if (id < 5.5) { /* sparks: thin arcs crawling the rim and seams, a spark jumping now and then */
    float f1 = fb3(q * 2.6 + vec2(t * .8, -t * .5)), f2 = fb3(q * 3.9 - vec2(t * .6, t * .45)), fl = .6 + .4 * vn(vec2(t * 3., v * 9.));
    float a1 = ln(abs(f1 - .5), .012), a2 = ln(abs(f2 - .5), .01) * det, m = gRim * 3. + gSeam * 1.2 + gOut * .9;
    col = mix(c2, c3, a1) * (a1 + a2 * .7) * min(m, 1.) * fl * 1.3 + c3 * dots(p, 18., .9 + .06 * step(.5, fract(t * .7)), .04) * (gOut + gRim) * det;
  } else if (id < 6.5) { /* void smoke: a few dark wisps curling off the top edge */
    float s = fb3(q * 2. + vec2(vn(q * 2. + t * .08), 0.) * 1.4 - vec2(0., t * .18)), reach = .35 + .5 * vn(vec2(q.x * 2.4, t * .1)), k = gUp - (1. - reach);
    col = mix(c1, c2, s) * smoothstep(0., .1, k) * smoothstep(.5, .7, s) * (.3 + .7 * gUp) * .9 + c2 * gSeam * .3;
  } else if (id < 7.5) { /* bio-light: small pods breathing on the plates, spores drifting */
    float sc = 6. + v * 3.; vec3 vr = vor(q * sc); float br = .5 + .5 * sin(t * .7 + vr.z * 30.), pod = ln(max(0., vr.x - .1), gW * sc) * step(.5, vr.z);
    col = mix(c1, c3, br) * pod * ins * (.35 + .65 * br) * 1.1 + c2 * dots(p + vec2(t * .05, t * .08), 16., .9, .05) * (gOut * 1.5 + ins * .2) * det + c1 * gSeam * .3;
  } else if (id < 8.5) { /* caustic tide: thin rippling light over the plates */
    vec3 vr = vor(q * 2.8 + vec2(t * .14, t * .09)), vr2 = vor(q * 3.9 - vec2(t * .11, -t * .07)); float cs = ln(vr.y - vr.x, gW * 3.6) * .7 + ln(vr2.y - vr2.x, gW * 5.) * .45;
    col = mix(c1, c2, cs) * cs * ins * .9 + c2 * gSeam * .25;
  } else if (id < 9.5) { /* crystal facets: light turning across faceted plates */
    float sc = 3. + v * 2.; vec3 vr = vor(q * sc); float lt = .5 + .5 * sin(t * .28 + vr.z * 6.283 + p.x * 1.4);
    col = (c2 * ln(vr.y - vr.x, gW * sc * 1.2) * .7 + c3 * pow(lt, 6.) * .22) * ins + c3 * gRim * pow(lt, 3.) * .4;
  } else if (id < 10.5) { /* gold lattice: a fine hex frame with light running along it */
    vec2 qq = q * (4. + v * 2.), r = vec2(1., 1.732), hh = r * .5, a = mod(qq, r) - hh, b = mod(qq - hh, r) - hh, gv = dot(a, a) < dot(b, b) ? a : b; vec2 gid = qq - gv;
    vec2 av = abs(gv); float hd = max(dot(av, vec2(.5, .866)), av.x), ed = ln(abs(.5 - hd), gW * (4. + v * 2.) * 1.2), pl = pow(.5 + .5 * sin(p.x * 3.5 - t * 1.4 + h21(floor(gid)) * 6.283), 4.);
    col = ed * ins * (c2 * .45 + c3 * pl * 1.1);
  } else if (id < 11.5) { /* gravity lens: a thin Einstein ring round the ship, light sliding along it */
    float rr = length(p * vec2(.8, 1.55)), an = atan(p.y * 1.55, p.x * .8), ring = ln(abs(rr - .98), gW * 1.4) * (1. - H), sw = .5 + .5 * sin(an * 3. - t * .5);
    col = mix(c1, c2, sw) * ring * (.35 + .65 * sw) + c3 * ln(abs(rr - 1.06), gW) * (1. - H) * .3 * sw + c2 * gSeam * .25;
  } else if (id < 12.5) { /* star-dust: small stars twinkling over the hull and just round it */
    float hs = h21(floor(p * 20.)), tw = .4 + .6 * sin(t * 1.1 + hs * 50.);
    col = c3 * dots(p, 20., .85, .04) * tw * (ins * .8 + gOut * 1.5) * 1.3 + c2 * gSeam * .25;
  } else if (id < 13.5) { /* steam: pale vapour wisps off the top edge, warm at the base */
    float s = fb3(q * 1.7 - vec2(p.y * .3, t * .26)), reach = .3 + .45 * vn(vec2(q.x * 1.8, t * .12)), k = gUp - (1. - reach);
    col = mix(uB1, uA2, gUp) * smoothstep(0., .1, k) * smoothstep(.48, .68, s) * (.3 + .7 * gUp) * .8 + uA2 * gSeam * .3;
  } else if (id < 14.5) { /* obsidian glass: a slow glass sheen over the hull, molten cracks between the panes */
    float band = pow(.5 + .5 * sin(p.x * 2.4 - p.y * 4. + t * .3), 10.); vec3 vr = vor(q * 3.);
    col = ins * (band * mix(uB2, vec3(.8), .3) * .35 + uA3 * ln(vr.y - vr.x, gW * 3.6) * (.6 + .4 * sin(t * .45 + vr.z * 9.)) * .9);
  } else if (id < 15.5) { /* thunderstorm: lightning forking just over the hull now and then */
    float k = floor(uT * .45), env = smoothstep(.0, .05, fract(uT * .45)) * (1. - smoothstep(.12, .3, fract(uT * .45))) * step(.35, h21(vec2(k, 2.)));
    float yl = .1 + .5 * vn(vec2(p.x * 2.2 + k * 7., k)) + (vn(vec2(p.x * 11., k * 3.)) - .5) * .12, bl = ln(abs(gUp - (1. - yl * .8)), .02) * step(.02, gUp) * env;
    col = mix(uA2, uA3, .6) * bl * 1.4 + uA2 * gSeam * (.25 + .5 * env) + uB2 * gRim * .3;
  } else { /* aurora: fine rayed curtains hanging just over the hull, folding slowly */
    float x = p.x * 1.6 + vn(vec2(p.x * 1.2, t * .07)) * 1.6, fold = .5 + .5 * sin(x * 3. + t * .22), ray = smoothstep(.55, 1., sin(x * 38.) * .5 + .5);
    col = mix(mix(uA1, uB1, .5 + .5 * sin(x * .7 + t * .15)), mix(uA2, uB2, fold), gUp) * fold * (.25 + .75 * ray) * smoothstep(.0, .3, gUp) * gUp * .9 + uA3 * gSeam * .25;
  }
  return col;
}
/* the signature's hull layer, Depth-forged gold and mastery, as fine lines */
vec3 SH(vec2 p) { vec3 col = vec3(0.); float ins = gH * smoothstep(.55, 1., 1. - gRim), t = uT;
  if (uSh > .5 && uSh < 1.5) { vec3 v = vor(p * vec2(1., 1.4) * 5.2 + 3.); float e = ln(v.y - v.x, gW * 5.2 * 1.2) * step(v.z, uSigN), run = .55 + .45 * sin(t * 1.1 - p.x * 4. - v.z * 30.); col += (uS1 * .5 + uS2 * run * .9) * e * ins + uS2 * uAtk * ins * .06; }
  else if (uSh < 2.5 && uSh > .5) { vec3 v = vor(p * vec2(1., 1.4) * 5.6 + 5.); float cyc = fract(t / 30.), ord = v.z * .45 + clamp(abs(p.x) / 1.3, 0., 1.) * .55, on = step(ord, smoothstep(0., .4, cyc) * (1. - smoothstep(.9, 1., cyc)) * 1.08); col += uS2 * ln(v.y - v.x, gW * 5.6 * 1.3) * on * ins * .55 + uS3 * ln(max(0., v.x - .04), gW * 5.6) * on * ins * .25; }
  else if (uSh < 3.5 && uSh > .5) { float sc = fb3(p * vec2(3., 4.) + 4.), fl = .45 + .55 * vn(vec2(p.x * 5., t * 1.4)); col += mix(uS1, uS3, fl) * ln(abs(sc - .56), .012) * fl * ins * 1.1; }
  else if (uSh < 4.5 && uSh > .5) { vec2 q = p * vec2(8., 12.); float row = floor(q.y); vec2 c = fract(q + vec2(mod(row, 2.) * .5, 0.)) - .5; float d = length(c * vec2(1., 1.25) - vec2(0., -.45)), gl = exp(-pow((p.x - (mod(t * .3, 4.) - 2.)) * 2.6, 2.)); col += ln(abs(d - .55), gW * 12.) * ins * (uS1 * .2 + uS3 * gl * .8); }
  else if (uSh < 5.5 && uSh > .5) { vec2 q = p * vec2(9., 13.); vec2 ci = floor(q), cf = fract(q); float tr = step(.4, h21(ci)) * ln(abs(cf.y - .5), gW * 13.) + step(.5, h21(ci + 7.3)) * ln(abs(cf.x - .5), gW * 9.), nd = step(.82, h21(ci + 3.1)) * ln(max(0., length(cf - .5) - .08), gW * 9.);
    float pl = pow(.5 + .5 * sin((ci.x + ci.y) * .9 - t * 2.2), 6.); col += ins * (tr * (uS1 * .22 + uS3 * pl * .8 + uS3 * uHit * .6) + nd * uS2 * (.5 + .5 * pl)); }
  else if (uSh < 6.5 && uSh > .5) { float r = 1. - abs(fb3(p * 2.4 + vec2(t * .03, 0.)) * 2. - 1.), pl = .6 + .4 * sin(t * 1.2 - p.x * 3.5); col += mix(uS1, uS3, .5) * smoothstep(.95, .99, r) * pl * ins; }
  if (uDf > 0.) { vec3 v = vor(p * vec2(1.1, 1.5) * 6.5 + 4.2); col += vec3(1., .74, .3) * ln(v.y - v.x, gW * 6.5 * 1.2) * step(v.z, uDf) * ins * (.55 + .45 * sin(t * .9 - v.z * 20.)) * .8 + vec3(1., .55, .2) * gSeam * uDf * .25; }
  if (uMs > 0.) col += uS3 * gSeam * .5 * (.75 + .25 * sin(t * .8 + p.x * 2.));
  return col; }
void clMain() {
  vA = vUv * uAM.xy + uAM.zw; gP = uP0 + vUv.x * uPX + vUv.y * uPY; gW = uPxP;
  vec4 c0 = texture2D(uArt, vA); float a0 = c0.a * inb(vA), r = uRimPx, rc = r * 5.5;
  float far = max(max(A(vec2(rc, 0.)), A(vec2(-rc, 0.))), max(A(vec2(0., rc)), A(vec2(0., -rc)))); far = max(far, max(A(vec2(0., -uReach * .5)), A(vec2(0., -uReach))));
  if (a0 < .004 && far < .004 && uFa != 11. && uFh != 11. && uFb != 11. && uEcho.z <= 0.) { gl_FragColor = vec4(0.); return; }
  float mn = 1., m1 = 0., m2 = 0.;
  for (int i = 0; i < 8; i++) { float an = float(i) * .7854; vec2 d = vec2(cos(an), sin(an)); mn = min(mn, A(d * r)); m1 = max(m1, A(d * r * 2.4)); m2 = max(m2, A(d * r * 5.)); }
  gH = a0; gRim = a0 * (1. - mn); gOut = (1. - a0) * (m1 * .6 + m2 * .4) * (1. - a0);
  float l0 = dot(c0.rgb, vec3(.3, .59, .11)), gx = Lm(vec2(1., 0.)) - Lm(vec2(-1., 0.)), gy = Lm(vec2(0., 1.)) - Lm(vec2(0., -1.));
  gSeam = smoothstep(.05, .2, length(vec2(gx, gy))) * a0 * smoothstep(.6, 1., mn); gHot = smoothstep(.72, .96, l0 / max(a0, .01)) * a0;
  float up = 0.; for (int k = 1; k <= 5; k++) { float fk = float(k); up = max(up, A(vec2(0., -uReach * fk / 5.)) * (1. - (fk - 1.) / 5.)); } gUp = up * (1. - a0);
  vec3 rimC = mix(uA2, uA3, .45), col = rimC * gRim * 1.05 + uA1 * gOut * .5 + uA3 * gHot * .22;
  if (uRimOnly < .5) {
    vec3 a = FX(uFa, uA1, uA2, uA3, uPa), e = a;
    if (uFb > -.5) { if (uFh > -.5) e = FX(uFh, uA1, uA2, uA3, mix(uPa, uPb, .5)) * .85 + (a + FX(uFb, uB1, uB2, uB3, uPb)) * .1;
      else { float m = smoothstep(.4, .6, vn(gP * 1.1 + vec2(uT * .02, -uT * .015))); e = mix(a, FX(uFb, uB1, uB2, uB3, uPb), m); } }
    col += e + SH(gP);
  } else col *= .55;
  if (uEcho.z > 0.) { float ph = fract(uT / 3.4), sl = floor(vUv.y * 6.), jit = (h21(vec2(sl, floor(uT / 3.4))) - .5) * .06 * step(ph, .14);
    vec2 eo = vec2(uEcho.x + jit, uEcho.y) / uPxP; float ea = A(eo), en = min(min(A(eo + vec2(r, 0.)), A(eo - vec2(r, 0.))), min(A(eo + vec2(0., r)), A(eo - vec2(0., r))));
    col += uA2 * ea * (1. - en) * (1. - a0) * uEcho.z + uA1 * ea * (1. - a0) * .05 * uEcho.z; }
  col += uFac.rgb * (gRim * .45 + gSeam * .2) * uFac.a;
  float rv = uRev >= 1. ? 1. : smoothstep(uRev * 3.4 - 1.9, uRev * 3.4 - 1.6, gP.x + .2 * vn(gP * 3.)), fr = uRev >= 1. ? 0. : ln(abs(gP.x - (uRev * 3.4 - 1.75)), .03) * (gH + gOut) * .4;
  col = col * uAmp * (.82 + .3 * uLvl) * (uTier >= 8. ? 1.1 : uTier >= 6. ? 1. : .88) * rv + uA3 * fr * uAmp;
  float mx = max(col.r, max(col.g, col.b)); col *= min(1., .82 / max(mx, 1e-4));
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b))); }`;
const CFX_VS = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const CFX_FS = CFX_GLSL + "\nvoid main() { clMain(); }";
function clMat() { if (CFX.mat) return CFX.mat; const u = sfxUni(); u.uArt = { value: null };
  for (const k of ["uPxP", "uRimPx", "uReach", "uSh", "uSigN", "uDf", "uMs", "uHit", "uAtk", "uRimOnly"]) u[k] = { value: 0 };
  for (const k of ["uDU", "uP0", "uPX", "uPY"]) u[k] = { value: new TH.Vector2() }; u.uAM = { value: new TH.Vector4() }; u.uFac = { value: new TH.Vector4() };
  for (const k of ["uS1", "uS2", "uS3", "uEcho"]) u[k] = { value: new TH.Vector3() };
  CFX.mat = new TH.ShaderMaterial({ uniforms: u, vertexShader: CFX_VS, fragmentShader: CFX_FS, transparent: true, depthTest: false, depthWrite: false, blending: TH.NoBlending });
  CFX.quad = new TH.Mesh(new TH.PlaneGeometry(2, 2), CFX.mat); CFX.quad.frustumCulled = false; CFX.sc = new TH.Scene(); CFX.sc.add(CFX.quad); CFX.cam = new TH.OrthographicCamera(-1, 1, 1, -1, 0, 1); return CFX.mat; }
/* the ship picture as a texture, once per picture (kept for the 12 most recent) */
function clArtTex(art) { const w = art.naturalWidth || art.width, h = art.naturalHeight || art.height; if (!w || !h) return null; const key = art, vk = w + "x" + h + (art.sgStamp || ""); let o = CFX.tex.get(key);
  if (o && o.vk === vk) { CFX.tex.delete(key); CFX.tex.set(key, o); return o.t; } if (o) try { o.t.dispose(); } catch (e) {} const t = art.getContext ? new TH.CanvasTexture(art) : new TH.Texture(art); t.minFilter = TH.LinearFilter; t.magFilter = TH.LinearFilter; t.generateMipmaps = false; t.premultiplyAlpha = true; t.needsUpdate = true;
  CFX.tex.delete(key); CFX.tex.set(key, { t, vk }); while (CFX.tex.size > 12) { const k0 = CFX.tex.keys().next().value; try { CFX.tex.get(k0).t.dispose(); } catch (e) {} CFX.tex.delete(k0); } return t; }
const clHex3 = hex => { const c = ascRGB(hex); return [c[0] / 255, c[1] / 255, c[2] / 255]; };
/* everything the pass needs from the look: the signature's layer and colours, Depth-forged, mastery, the Mimic echo, the faction accent */
function clLookU(u, D, st) { const I = (() => { try { return sgInfo(D); } catch (e) { return null; } })(), g = I && I.g;
  u.uSh.value = g ? g.shid : 0; u.uSigN.value = g && g.kind === "pyramid" ? Math.min(1, .3 + .1 * Math.min(8, I.n) / 2 + .09 * I.ma + (g.v ? .05 * I.dl : 0)) : g && g.shid === 1 ? .45 : 0;
  u.uDf.value = I && I.dl ? .18 + I.dl * .16 : 0; u.uMs.value = I && I.ma >= 4 ? 1 : 0; u.uHit.value = st && st.hit >= 0 && st.hit < 2.4 ? 1 - st.hit / 2.4 : 0; u.uAtk.value = st ? st.atk : 0;
  if (g) { u.uS1.value.fromArray(g.v1); u.uS2.value.fromArray(g.v2); u.uS3.value.fromArray(g.v3); }
  const mim = g && g.kind === "mimic" && I.n >= 4, s = ascNow(); u.uEcho.value.set(mim ? -.16 - .02 * Math.sin(s * .5) : 0, mim ? .085 + .01 * Math.sin(s * .7) : 0, mim ? (g.v === 2 ? .9 : .7) : 0);
  const f = D.fxf && typeof FACTIONS !== "undefined" && FACTIONS[D.fxf]; if (f) { const c = clHex3(f.acc); u.uFac.value.set(c[0], c[1], c[2], .55); } else u.uFac.value.set(0, 0, 0, 0); }
/* render into the studio canvas' corner: (w, h) output pixels, box = the output's half size in hull units, art mapping am, hull centre */
function clRun(R, w, h, x0) { const cv = R.domElement; if (cv.width < x0 + w || cv.height < h) R.setSize(Math.max(cv.width, x0 + w), Math.max(cv.height, h), false); const ch = cv.height, ac = R.autoClear; R.autoClear = false; R.setRenderTarget(null);
  R.setViewport(x0, 0, w, h); R.setScissor(x0, 0, w, h); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(true, false, false); try { R.render(CFX.sc, CFX.cam); } catch (e) {} R.setScissorTest(false); R.autoClear = ac; R.setViewport(0, 0, cv.width, cv.height); return [cv, x0, ch - h, w, h]; }
/* the replacement for v1307's sfxRender2: the same box (SFX_PX x SFX_PY hull half-lengths round the picture), at the size it is shown */
function clRender2(o, D, art, w0, h0, t, q, amp, rev) { const St = studio(); if (!St || !St.renderer || !art) return false; const R = St.renderer, t0 = performance.now(), tex = clArtTex(art); if (!tex) return false;
  const C = CFX.cur, Lpx = C ? C.L * C.ds : w0 / (2 * SFX_PX), cap = q >= 3 ? 1100 : 760, k = Math.min(1, cap / (Lpx * 2 * SFX_PX)), w = Math.max(64, Math.round(Lpx * 2 * SFX_PX * k)), h = Math.max(32, Math.round(w * SFX_PY / SFX_PX));
  const m = clMat(), u = m.uniforms; sfxSetU(u, D, t, q, amp, rev); u.uArt.value = tex; u.uAM.value.set(SFX_PX, 2 * SFX_PY, (1 - SFX_PX) / 2, .5 - SFX_PY); u.uDU.value.set(SFX_PX / w, 2 * SFX_PY / h);
  u.uP0.value.set(-SFX_PX, -SFX_PY); u.uPX.value.set(2 * SFX_PX, 0); u.uPY.value.set(0, 2 * SFX_PY); const ppx = w / (2 * SFX_PX); u.uPxP.value = 1 / ppx; u.uRimPx.value = Math.max(1.1, Math.min(2.2, ppx * .011)); u.uReach.value = ppx * .13;
  u.uRimOnly.value = sfxTier(D) >= 4 ? 0 : 1; clLookU(u, D, o.sgSt || null);
  o.src = clRun(R, w, h, 0); const S0 = CFX.stat; S0.ms = S0.ms * .9 + (performance.now() - t0) * .1; S0.n++; STFX.stat.ms = S0.ms; try { STFX.stat.prog = R.info.programs.length; } catch (e) {} return true; }
sfxRender2 = clRender2;
/* v1309's hull-layer shader is folded into the clean pass */
sgRender2 = function () { return false; }; sfxFeat = function () { return null; };
/* no additive wash: the hull keeps its light; the set's colour is a capped hue shift drawn by the wrapper below */
{ const blank = document.createElement("canvas"); blank.width = blank.height = 1; sfxTint = function () { return blank; }; }
function clTintC(art, col) { const key = art, vk = (art.naturalWidth || art.width) + "x" + (art.naturalHeight || art.height); let M = CFX.tintC.get(key); if (!M || M.vk !== vk) { if (CFX.tintC.size > 10) CFX.tintC.clear(); CFX.tintC.set(key, M = { vk, m: new Map() }); }
  let c = M.m.get(col); if (c) return c; const aw = art.naturalWidth || art.width, ah = art.naturalHeight || art.height; if (!aw || !ah) return null; c = document.createElement("canvas"); c.width = Math.min(1024, aw); c.height = Math.round(c.width * ah / aw);
  const x = c.getContext("2d"); x.drawImage(art, 0, 0, c.width, c.height); x.globalCompositeOperation = "source-in"; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); M.m.set(col, c); return c; }
function clTint(ctx, D, art, cx, cy, L, face, fade) { const c = clTintC(art, D.a.col); if (!c) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(face, 1); ctx.globalCompositeOperation = "color"; ctx.globalAlpha = Math.min(.2, (sfxTier(D) >= 4 ? .12 : .17) * fade);
  ctx.drawImage(c, -L, -L / 2, L * 2, L); ctx.restore(); }
/* small motes: about half the count, a third of the size */
{ const m0 = sfxMotes; sfxMotes = function (D, s, n, out) { const r = m0.apply(this, arguments); for (const m of r) { m[3] *= .38; m[4] *= .85; } return r; }; }
{ const d0 = sfxDrawMotes; sfxDrawMotes = function (ctx, D, s, cx, cy, L, face, fade, pass, n, buf) { return d0.call(this, ctx, D, s, cx, cy, L, face, fade, pass, Math.max(3, Math.round(n * .55)), buf); }; }
/* the full set's entrance: small sprites gathering onto the hull (was a ring of large ones) */
sfxEntrance = function (ctx, D, x, y, L, face, fade, k) { const n = 16, A = D.a; ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) { const S2 = i % 2 && D.b ? D.b : A, an = i / n * 6.283 + ascR(i, 41, A.h) * .5, u = ascSS(0, 1, Math.min(1, k * (1 + ascR(i, 42, A.h) * .3))), r = (1 - u) * 1.6 + .55, al = Math.sin(Math.PI * Math.min(1, k * 1.1)) * .75 * fade;
    const X = x + Math.cos(an) * r * L * face, Y = y + Math.sin(an) * r * L * .4, z = Math.max(3, L * (.05 + .02 * ascR(i, 43, A.h))); ctx.globalAlpha = Math.max(0, al); ctx.drawImage(ascSpr(S2.spr, i % 3 ? S2.col : S2.c3), X - z / 2, Y - z / 2, z, z); }
  ctx.restore(); };
/* the outermost wrapper: how big the ship is in device pixels (for the pass' resolution and the motifs' line widths) and the hue shift */
{ const d0 = sfxDraw2; sfxDraw2 = function (ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { if (CFX.off) return d0.apply(this, arguments); let ds = 1; try { const m = ctx.getTransform(); ds = Math.hypot(m.a, m.b) || 1; } catch (e) {}
    const prev = CFX.cur; CFX.cur = { ds, L }; CFX.huPx = L * ds; try { if (pass === 1 && D && art && fade > 0 && sfxQ()) clTint(ctx, D, art, cx, cy, L, face, fade); } catch (e) {}
    try { return d0.apply(this, arguments); } finally { CFX.cur = prev; } }; }

/* ---------- the signature motifs: thin lines in device pixels, small cores, small sprites, one motif ---------- */
SG.g.lw = function (px) { return Math.max(.8, px * CFX.dp) / Math.max(1, CFX.huPx); };
{ const g0 = SG.g.glow; SG.g.glow = function (col, x, y, w, h, a) { if (Math.max(w, h) > 1) return; return g0.call(this, col, x, y, Math.min(w, .45) * .7, Math.min(h, .45) * .7, a * .75); }; }
{ const s0 = SG.g.spr; SG.g.spr = function (t, col, x, y, z, a) { if (z > .12) { a *= .6 + .4 * .12 / z; z = .12 + (z - .12) * .25; } return s0.call(this, t, col, x, y, z, a); }; }
{ const i0 = sgInfo; sgInfo = function (D) { const I = i0.apply(this, arguments); if (I && I.g2) I.g2 = null; return I; }; }
/* the Hollow Choir and the other resonance sets: two thin rings on the ship's plane, a note of light travelling round them, a few notes rising */
SG.K.rings = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v; c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.1);
  const R = [[1.16, .36, .5], [1.3, .41, .3]], a0 = lay === 0 ? Math.PI : 0, a1 = lay === 0 ? 6.283 : Math.PI;
  for (const [rx, ry, al] of R) { c.globalAlpha = Math.min(1, al * g.k); c.beginPath(); c.ellipse(0, -.03, rx, ry, 0, a0, a1); c.stroke(); }
  for (let k = 0; k < 2; k++) { const an = (s * (.16 + .05 * v) * (k ? -1 : 1) + k * 3.1) % 6.283, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const [rx, ry] = R[k];
    c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(2); c.globalAlpha = Math.min(1, .85 * g.k); c.beginPath(); c.ellipse(0, -.03, rx, ry, 0, an - .22, an + .22); c.stroke(); g.spr(2, G2.c3, Math.cos(an) * rx, -.03 + z * ry, .045, .9); c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.1); }
  if (lay === 1) { const n = g.N(5); for (let i = 0; i < n; i++) { const ph = (s * .1 + i / n) % 1; g.spr(8, i % 2 ? G2.c2 : G2.c3, -.7 + sgR(i, 91, G2.h) * 1.4, -.22 - ph * .4, .035, Math.sin(ph * 3.14) * .7); } } };
/* the Mimics: the copy is the clean pass' offset outline; motes only here */
SG.K.mimic = function (g, G2, lay) { if (lay !== 1) return; for (let i = 0; i < g.N(6); i++) { const an = sgR(i, 61, G2.h) * 6.283 + g.s * .15; g.spr(4, G2.c3, Math.cos(an) * 1.1, Math.sin(an) * .34, .04, .55); } };
/* pirates: a few distinct smoke wisps behind the engines (was a cloud) */
{ const p0 = SG.K.pirate; SG.K.pirate = function (g, G2, lay) { if (lay !== 0) return p0.apply(this, arguments); const c = g.c, s = g.s, thr = (g.art && g.art.thr) || [[-.9, -.04], [-.9, .04]], n = g.N(6); c.globalCompositeOperation = "source-over";
    for (let i = 0; i < n; i++) { const e = thr[i % thr.length], ph = (s * .22 + i / n) % 1, x = e[0] - ph * .9, y = e[1] - ph * ph * .2 + Math.sin(s * .6 + i) * .025 * ph, z = .07 + ph * .1; g.spr(3, i % 2 ? "#5a4c44" : "#6e5e54", x, y, z, (1 - ph) * .55); }
    c.globalCompositeOperation = "lighter"; }; }
/* Depth-forged flecks: fewer and finer */
{ const d0 = sgDepth2D; sgDepth2D = function (g, dl, lay) { return d0.call(this, g, Math.max(1, Math.round(dl * .6)), lay); }; }

/* ---------- the Locker: the clean pass over the turning model's own frame, the motifs laid along it ---------- */
function clLkGeo(L, St, W, H) { const cam = St.camera, th = L.grp.rotation.y, half = (L.span0 || L.span) * .5, Y = new TH.Vector3(0, 1, 0), P = v => { const q = v.clone().applyAxisAngle(Y, th).project(cam); return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
  const c = P(new TH.Vector3(0, 0, 0)), b = P(new TH.Vector3(half, 0, 0)), rt = new TH.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(half), ra = rt.clone().project(cam), rb = rt.clone().negate().project(cam);
  const Lt = Math.max(8, Math.hypot((ra.x - rb.x) * W / 4, (ra.y - rb.y) * H / 4)); let ax = b[0] - c[0], ay = b[1] - c[1]; const Lx = Math.hypot(ax, ay) || 1; ax /= Lx; ay /= Lx;
  /* the motifs' y: straight down the screen while the ship lies across it, turning onto the ship's own beam as it points at the viewer,
     so rings stay on the ship's plane instead of standing up */
  const z = P(new TH.Vector3(0, 0, half)); let bx = z[0] - c[0], by = z[1] - c[1]; if (by < 0) { bx = -bx; by = -by; } const Lb = Math.hypot(bx, by) || 1, w = ascSS(.25, .85, 1 - Math.abs(ax));
  let yx = bx / Lb * w, yy = (1 - w) + by / Lb * w; const yl = Math.hypot(yx, yy) || 1; yx /= yl; yy /= yl; const ky = Lt * (1 - w + w * Math.max(.5, Math.min(1, Lb / Lt * 1.6)));
  return { cx: c[0], cy: c[1], Lt, Lx: Math.max(Lt * .42, Lx), ax, ay, yx: yx * ky, yy: yy * ky, ky }; }
function clFbTex(R, W, H) { if (CFX.fb && CFX.fbW === W && CFX.fbH === H) return CFX.fb; if (CFX.fb) try { CFX.fb.dispose(); } catch (e) {} const t = new TH.DataTexture(new Uint8Array(W * H * 4), W, H, TH.RGBAFormat);
  t.minFilter = TH.LinearFilter; t.magFilter = TH.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; CFX.fb = t; CFX.fbW = W; CFX.fbH = H; return t; }
function clLocker(cv) { const L = typeof LKFS !== "undefined" && LKFS.m, St = studio(); if (!L || !St || !cv.width) return; const q = sfxQ(), D = q ? sfxMine() : null; if (!D) return;
  const t0 = performance.now(), R = St.renderer, W = cv.width, H = cv.height, x = cv.getContext("2d"), s = ascNow(), tier = sfxTier(D), Gm = clLkGeo(L, St, W, H), o = L.clO || (L.clO = {}), st = sgState(o, t0);
  if (q >= 2 && R.domElement.width === W && R.domElement.height === H) { const tex = clFbTex(R, W, H); try { R.copyFramebufferToTexture(CFX.v2 || (CFX.v2 = new TH.Vector2(0, 0)), tex); } catch (e) { return; }
    const m = clMat(), u = m.uniforms; sfxSetU(u, D, s, q, .95, 1); u.uArt.value = tex; u.uAM.value.set(1, 1, 0, 0); u.uDU.value.set(1 / W, 1 / H);
    /* hull units: x along the ship's long axis as it lies on screen, y up; 1 = the hull's half length */
    const Lp = Gm.Lt, c = Math.cos(Math.atan2(-Gm.ay, Gm.ax)), sn = Math.sin(Math.atan2(-Gm.ay, Gm.ax)), X0 = -Gm.cx, Y0 = Gm.cy - H, rot = (dx, dy) => [(dx * c + dy * sn) / Lp, (-dx * sn + dy * c) / Lp];
    const p0 = rot(X0, Y0), pX = rot(W, 0), pY = rot(0, H); u.uP0.value.set(p0[0], p0[1]); u.uPX.value.set(pX[0], pX[1]); u.uPY.value.set(pY[0], pY[1]); u.uPxP.value = 1 / Lp;
    u.uRimPx.value = Math.max(1.3, Math.min(2.6, Lp * .007)); u.uReach.value = Lp * .12; u.uRimOnly.value = tier >= 4 ? 0 : 1; clLookU(u, D, st); u.uAmp.value *= tier >= 4 ? 1 : .8;
    /* only the box round the hull is shaded (the rest of the frame is empty space) */
    const bx0 = Math.max(0, Math.floor(Gm.cx - Lp * 1.7)), bx1 = Math.min(W, Math.ceil(Gm.cx + Lp * 1.7)), by0 = Math.max(0, Math.floor(Gm.cy - Lp * 1.35)), by1 = Math.min(H, Math.ceil(Gm.cy + Lp * 1.35)), bw = bx1 - bx0, bh = by1 - by0;
    if (bw > 4 && bh > 4) { const ac = R.autoClear; R.autoClear = false; R.setRenderTarget(null); R.setViewport(0, 0, W, H); R.setScissor(bx0, H - by1, bw, bh); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(true, false, false);
      try { R.render(CFX.sc, CFX.cam); } catch (e) {} R.setScissorTest(false); R.autoClear = ac;
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "lighter"; x.drawImage(R.domElement, bx0, by0, bw, bh, bx0, by0, bw, bh); x.restore(); } }
  /* the motifs and motes: hull x along the long axis, y down the screen, centred on the hull's centre */
  const kx = Gm.Lx; x.save(); x.setTransform(Gm.ax * kx, Gm.ay * kx, Gm.yx, Gm.yy, Gm.cx, Gm.cy); CFX.huPx = Gm.ky;
  try { clMotes(x, D, s, tier); } catch (e) {} try { sgDraw(x, o, D, null, 0, 0, 1, 1, 1, 2, { fx: 1 }); } catch (e) { if (!CFX.errL) { CFX.errL = 1; console.warn("cl locker", e); } } x.restore();
  if (L.sgSndK !== D.key) { L.sgSndK = D.key; try { const I = sgInfo(D); if (I && I.n >= 4) setTimeout(() => { try { if (LKFS.m === L) sgSound(I.g, "enter"); } catch (e) {} }, 600); } catch (e) {} }
  CFX.stat.lk = CFX.stat.lk * .9 + (performance.now() - t0) * .1; }
/* motes in hull units under the current transform */
function clMotes(x, D, s, tier) { const buf = CFX.mb || (CFX.mb = []); sfxMotes(D, s, tier >= 4 ? 9 : 7, buf); x.globalCompositeOperation = "lighter";
  for (const m of buf) { const z = m[3] * .9, X = m[0], Y = -m[1] + m[2] * .12; x.globalAlpha = Math.min(1, m[4] * (.75 + .25 * m[2])); x.drawImage(ascSpr(m[5].spr, m[5].col), X - z / 2, Y - z / 2, z, z); } x.globalAlpha = 1; }
sfxLocker = clLocker;
{ const f0 = lkfsFree; lkfsFree = function () { try { if (CFX.fb) { CFX.fb.dispose(); CFX.fb = null; CFX.fbW = CFX.fbH = 0; } } catch (e) {} return f0.apply(this, arguments); }; }

/* ---------- the faction tint: a light accent (the rim and seams carry the faction's colour in the pass) ---------- */
fxTintA = function (A, fac) { if (!A || !FACTIONS[fac] || !BSET[A.k] || BSET[A.k].fx) return A; const key = A.k + "|" + fac; let o = FX.tint.get(key); if (o) return o;
  const acc = ascRGB(FACTIONS[fac].acc), m = (h, k) => ascMix(ascRGB(h), acc, k), col = m(A.col, .08), c1 = m(A.c1, .06), c2 = m(A.c2, .1), c3 = m(A.c3, .05);
  o = Object.assign({}, A, { col, c1, c2, c3, v1: sfxV3(c1), v2: sfxV3(c2), v3: sfxV3(c3), fxf: fac }); FX.tint.set(key, o); return o; };
FX.tint.clear(); FX.d.clear(); STFX.mineK = "";

/* ---------- the Ascension: sharp glyph rings (larger, no noise etching), smaller particles ---------- */
ascRing = function (k, v) { const key = k + ":" + v; let c = ASC.ring.get(key); if (c) return c; const E = ascSet(k), Z = (typeof WEAK !== "undefined" && WEAK) ? 384 : MOBILE ? 640 : 896, m = Z / 2, h = ascHash(k + (v === 2 ? "#2" : "")), r = i => ascR(i, 3 + v, h);
  c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d"), C = ascRGB(v === 2 ? E.col2 : E.col), Lc = ascMix(C, [255, 255, 255], .45), kk = Z / 256; x.lineCap = "round"; x.lineJoin = "round";
  const R1 = m * .95, R2 = m * (v === 2 ? .86 : .78), Rm = (R1 + R2) / 2, nR = v === 2 ? 6 + (h % 5) : 9 + (h % 7), nT = [24, 36, 48][h % 3], np = 5 + (h >>> 3) % 5, st = np >= 7 ? 3 : 2, off = r(1) * 7;
  const paths = [() => { x.moveTo(m + R1, m); x.arc(m, m, R1, 0, Math.PI * 2); if (v !== 2) { x.moveTo(m + R2, m); x.arc(m, m, R2, 0, Math.PI * 2); } },
    () => { for (let i = 0; i < nT; i++) { const an = i / nT * Math.PI * 2 + off, l = i % 3 ? 4 * kk : 8 * kk; x.moveTo(m + Math.cos(an) * (R2 - 2 * kk), m + Math.sin(an) * (R2 - 2 * kk)); x.lineTo(m + Math.cos(an) * (R2 - 2 * kk - l), m + Math.sin(an) * (R2 - 2 * kk - l)); } },
    () => { for (let i = 0; i < nR; i++) { const an = i / nR * Math.PI * 2 + off; ascRune(x, (h >>> (i % 20)) + i * 7, m + Math.cos(an) * Rm, m + Math.sin(an) * Rm, (R1 - R2) * .7, an + Math.PI / 2); x.moveTo(m, m); } },
    () => { const Rp = R2 * (v === 2 ? .7 : .62); if (v === 2) { for (let i = 0; i < 3; i++) { const a0 = off + i * 2.09; x.moveTo(m + Math.cos(a0) * Rp, m + Math.sin(a0) * Rp); x.arc(m, m, Rp, a0, a0 + 1.5); } return; }
      for (let i = 0; i <= np; i++) { const an = (i * st) / np * Math.PI * 2 + off, px = m + Math.cos(an) * Rp, py = m + Math.sin(an) * Rp; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      for (let i = 0; i < np; i++) { const an = i / np * Math.PI * 2 + off, px = m + Math.cos(an) * Rp, py = m + Math.sin(an) * Rp; x.moveTo(px + 3 * kk, py); x.arc(px, py, 3 * kk, 0, Math.PI * 2); } }];
  for (const [w, s, bl] of [[2.6, `rgba(${C},.35)`, 3], [.9, `rgb(${ascRGB(Lc)})`, 0]]) { x.save(); x.strokeStyle = s; x.lineWidth = w * kk; if (bl) { x.shadowColor = `rgb(${C})`; x.shadowBlur = bl * kk; } for (const P of paths) { x.beginPath(); P(); x.stroke(); } x.restore(); }
  ASC.ring.set(key, c); return c; };
ASC.ring.clear(); try { for (const t of ASC.tex.values()) t.dispose(); ASC.tex.clear(); } catch (e) {}
ascDraw2 = function (ctx, A, B, cx, cy, L, face, K, pass, fade, s, d, zk) { zk = zk || 1; let ns = 0, nl = 0; ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (A.r) { ascRing2(ctx, ascRing(A.r.k, 1), cx, cy, L * 1.32, .3, s * .1 * face, 0, .5 * fade, pass); ns++; if (A.rr >= 2) { ascRing2(ctx, ascRing(A.r.k, 2), cx, cy - L * .04, L * 1.06, .46, -s * .14 * face, -.12 * face, .36 * fade, pass); ns++; } }
  for (let i = 0; i < B.n; i++) { const o = B.p[i]; if (pass !== 2 && (o[2] > 0) !== (pass === 1)) continue; const z = Math.max(1.5, o[3] * L * zk * .5), X = cx + face * o[0] * L, Y = cy - o[1] * L + o[2] * L * K; ctx.globalAlpha = Math.min(1, o[4] * fade * .85); ctx.drawImage(ascSpr(o[5], o[6]), X - z / 2, Y - z / 2, z, z); ns++; }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (let i = 0; i < B.ln; i++) { const o = B.l[i]; if (o.k < 2) continue; if (pass !== 2 && (o.z > 0) !== (pass === 1)) continue; ctx.globalAlpha = Math.min(1, o.a * fade * .85); ctx.strokeStyle = o.c; ctx.lineWidth = Math.max(d * .8, o.w * L * .6); ctx.beginPath();
    for (let k = 0; k < o.k; k++) { const X = cx + face * o.p[k * 3] * L, Y = cy - o.p[k * 3 + 1] * L + o.p[k * 3 + 2] * L * K; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); nl++; }
  ctx.restore(); return ns + nl; };
/* mastery's glyph ring: finer and quieter */
{ const r0 = sgRing; sgRing = function (g, G2, rx, ry, n, sp, h, lay, al) { return r0.call(this, g, G2, rx * 1.06, ry * 1.06, Math.round(n * .75), sp, h * .72, lay, al * .55); }; }

/* ---------- the fleet in the set's look: a thin edge instead of a blurred aura, sharper pictures, smaller motes ---------- */
s3Spr = function (art, D) { const key = (art.src || "") + (art.__s3id || (art.__s3id = "a" + (++S3.id))) + D.a.k + (D.hy >= 0 ? D.hy : D.b ? D.b.k : "") + "c"; let o = S3.spr.get(key); if (o) return o; if (S3.bud <= 0) return null; S3.bud--;
  if (S3.spr.size > 48) S3.spr.delete(S3.spr.keys().next().value); const A = D.a, fam = s3Fam(D), W = 256, H = 128, mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const tn = mk(), tx = tn.getContext("2d"); tx.drawImage(art, 0, 0, W, H); tx.globalCompositeOperation = "source-in"; tx.fillStyle = A.col; tx.fillRect(0, 0, W, H);
  const sil = mk(), sx = sil.getContext("2d"); sx.drawImage(art, 0, 0, W, H); sx.globalCompositeOperation = "source-in"; sx.fillStyle = "#fff"; sx.fillRect(0, 0, W, H);
  const ed = mk(), ex = ed.getContext("2d"); for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283; ex.drawImage(sil, Math.cos(an) * 1.6, Math.sin(an) * 1.6, W, H); } ex.globalAlpha = .35; for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283 + .4; ex.drawImage(sil, Math.cos(an) * 3.2, Math.sin(an) * 3.2, W, H); }
  ex.globalAlpha = 1; ex.globalCompositeOperation = "destination-out"; ex.drawImage(sil, 0, 0, W, H); ex.globalCompositeOperation = "source-in"; const g2 = ex.createLinearGradient(0, 0, W, 0); g2.addColorStop(0, A.c2); g2.addColorStop(.6, A.c3); g2.addColorStop(1, D.b ? D.b.c2 : A.c2); ex.fillStyle = g2; ex.fillRect(0, 0, W, H);
  const up = /^(flame|magma|smoke|steam|storm|aurora|spore|obsidian)$/.test(fam), aft = fam === "sand" || fam === "tide"; if (up || aft) { ex.globalCompositeOperation = "destination-in"; const g3 = up ? ex.createLinearGradient(0, 0, 0, H) : ex.createLinearGradient(0, 0, W, 0); g3.addColorStop(0, "rgba(0,0,0,1)"); g3.addColorStop(.62, "rgba(0,0,0,.6)"); g3.addColorStop(1, "rgba(0,0,0,.3)"); ex.fillStyle = g3; ex.fillRect(0, 0, W, H); }
  o = { tn, ed }; S3.spr.set(key, o); return o; };
S3.spr.clear();

/* ---------- the galaxy map: a thin rim skin on the flagship's parts (no noise shell, no aura sphere) ---------- */
const CFX_FS3 = `uniform float uT, uAmp, uLvl, uTier; uniform vec3 uA1, uA2, uA3, uB2; uniform float uFb; varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main() { float nv = abs(dot(normalize(vN), normalize(vV))), fr = 1. - nv, rim = smoothstep(.62, .97, fr); vec3 pl = abs(fract(vP * 9.) - .5); float sm = smoothstep(.465, .49, max(pl.x, max(pl.y, pl.z)));
  float run = .6 + .4 * sin(uT * .9 - vP.x * 7.); vec3 c2 = uFb > -.5 ? mix(uA2, uB2, .4) : uA2;
  vec3 col = (mix(c2, uA3, .4) * rim * .75 + uA3 * sm * .18 * run) * uAmp * (.8 + .3 * uLvl) * (uTier >= 8. ? 1.1 : 1.); float mx = max(col.r, max(col.g, col.b)); col *= min(1., .8 / max(mx, 1e-4));
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b))); }`;
sfxMat3 = function (D, span, push, q) { const m = new TH.ShaderMaterial({ uniforms: Object.assign(sfxUni(), { uPush: { value: push * .25 }, uSpan: { value: span } }), vertexShader: SFX_VS3, fragmentShader: CFX_FS3,
  transparent: true, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); m.userData.sfxD = D; m.userData.q = q; sfxSetU(m.uniforms, D, ascNow(), q, 1, 1); return m; };
if (typeof mfxMapAdd === "function") { const a0 = mfxMapAdd; mfxMapAdd = function (grp) { const r = a0.apply(this, arguments); try { const o = grp.userData.mfx; if (o && o.aura) { if (o.aura.parent) o.aura.parent.remove(o.aura); o.aura = null; } } catch (e) {} return r; }; }

window.CFX = CFX;
