/* v1289 ASCENSION AND MIX-AND-MATCH LOOKS (owner: "when wearing a full set each should give some kind of ultra unique animation ... i want
   them to be highly desirable using all the glows effects, elemental sparks and unique glows and glyphs etc", "build it all", and "allow
   players to mix auras and glows from different sets").
   A full 8-piece set ASCENDS the flagship, in battle, on the galaxy map and on the hero / Set Book preview, in four layers:
   - Element: one of ten code-built particle families chosen by the set's monster (ASC_FAM), textured sprites drifting slowly.
   - Glyph ring: a sigil drawn from the set key (rune strokes from the Elder runes of WHL_RUNES, ticks, a star polygon), etched and turning slowly.
   - Signature moment: about every 20 s something of the set's own, slow, no flash (hand-made for the 11 world-boss sets, 12 Titans,
     12 Great Stars and 6 invasion sets in ASC_MOM; the rest get their element's motif with their own parameters).
   - Rarity: all 8 worn Legendary+ adds a spark trail, Mythic+ a second glyph ring, all Celestial a constellation halo in the set's colours.
   Everything is drawn from one pooled particle buffer per ship (no allocation per frame), budgeted by ASC.q (weak devices, low effects,
   other commanders' ships lighter, and a governor that steps down when a frame's ascension cost climbs).
   Mix and match: the Flagship tab's "Flagship look" card lets the commander take the glow, aura, motes, element and glyph ring each from
   any set unlocked (ever held 2 / 4 / 6 / 8 different pieces of it; S.fsUl remembers), saved in S.fsMix and published with the look
   (tech.fsx) so other commanders see the same mix. Auto keeps the old behaviour (the set worn most, or the Prism's pick). */
const ASC_FAMN = { ember: "Embers", frost: "Frost crystals", arc: "Lightning arcs", smoke: "Void tendrils", spore: "Bio-spores", tide: "Tidal ripples", shard: "Crystal shards", lattice: "Gold lattice", lens: "Gravity lens", dust: "Star-dust glyphs" };
/* every set in BSET -> its element family, from the monster it comes from */
const ASC_FAM = {
  bovl: "lattice", bdev: "lens", bwar: "smoke", bbrd: "spore", btyr: "ember", bwym: "lens", bcol: "shard", blev: "ember", bkrk: "smoke", bpen: "dust", bomg: "lattice",
  hshark: "tide", hlevi: "tide", hsquid: "smoke", hmanta: "tide", hwasp: "spore", htort: "shard", hspider: "lens", hmoth: "ember", hram: "frost", hkegg: "spore", hghost: "dust", hrock: "shard", hserp: "dust", hsent: "shard",
  tsol: "ember", tves: "dust", tnex: "spore", txer: "arc", taur: "arc", tshv: "frost", tqtz: "arc", ttha: "tide", tifx: "ember", tniv: "frost", tvor: "shard", tcq: "lattice", tesc: "dust",
  mhive: "spore", malpha: "spore", mnexus: "arc", momega: "spore",
  cmarsh: "tide", cmatron: "tide", ctyrant: "shard", coracle: "smoke", ckorvax: "tide", cbehem: "tide", ckbreak: "smoke", cpale: "frost", ccrown: "tide", ctide: "tide",
  nark: "lattice", ncmd: "arc", neterm: "lattice", nprime: "lattice", ncont: "lattice",
  qcantor: "dust", qeater: "lens", qark: "smoke", qfirst: "dust", qgate: "lens", qsov: "dust", qchoir: "dust",
  aanima: "dust", awyrm: "lens", aexec: "arc", acond: "smoke",
  ecolos: "ember", etyrant: "ember", eintel: "arc", epred: "ember", eswarm: "spore", eaeth: "arc",
  xpirate: "ember", xcube: "lattice",
  gsaur: "dust", gskesh: "ember", gsoru: "lens", gscald: "ember", gsveil: "smoke", gshalc: "dust", gswarden: "frost", gsnadir: "lens", gsshroud: "smoke", gsloom: "lattice", gsouro: "dust", gscrown: "ember",
  mproto: "spore", apunish: "dust" };
/* hand-made signature moments: [motif, options, what it is]. World bosses, Titans, Great Stars, invasions. */
const ASC_MOM = {
  bovl: ["lattice", { shape: "pyr", beams: 1 }, "a conduit pyramid rises round the hull, its four conduits lit, then breaks into motes"],
  bdev: ["vortex", { n: 34 }, "a maw opens ahead and slowly draws the stars in"],
  bwar: ["cage", { n: 8 }, "bars of void rise round the ship and dissolve as smoke"],
  bbrd: ["swarm", { n: 34, sp: 4 }, "the brood circles, gathers ahead into one knot and scatters"],
  btyr: ["swarm", { n: 28, sp: 0, ret: 1 }, "plundered sparks scatter and are hauled back into the hold"],
  bwym: ["serpent", { lens: 1, sp: 10 }, "a glass wyrm with a lensing eye coils once round the ship"],
  bcol: ["bloom", { n: 16, sp: 6 }, "crystal shards grow out of the plating and fall away"],
  blev: ["loops", { spine: 1, n: 5 }, "black-scale fire arcs along the spine"],
  bkrk: ["arms", { n: 8, curl: 2.6 }, "shadow arms curl up from under the hull and sink back"],
  bpen: ["seals", {}, "the five seals light in turn round the ship, one per Elemental"],
  bomg: ["lattice", { shape: "cube", assim: 1 }, "an assimilation grid closes round the hull, tendrils reaching in"],
  tsol: ["loops", { n: 3 }, "plasma prominences loop off the engines"],
  tves: ["wings", { f: 6 }, "violet dusk wings open over the hull and fold away"],
  tnex: ["arms", { n: 6, up: 1, sp: 4, sz: .13, curl: 2.2 }, "living vines climb from the plating and wither back"],
  txer: ["coil", { web: 1 }, "a web of violet arcs strings between points round the ship"],
  taur: ["curtain", { n: 9 }, "an aurora curtain hangs above the ship and drifts"],
  tshv: ["halo", { n: 6 }, "a frost hexagram forms behind the hull and sheds its crystals"],
  tqtz: ["serpent", { arc: 1, sp: 2, laps: 1.3 }, "a feathered lightning serpent circles the ship"],
  ttha: ["wave", { n: 3, big: 1 }, "a tide crest rolls under the hull, throwing spray"],
  tifx: ["loops", { erupt: 1, n: 4 }, "fire columns erupt from the hull and fall back"],
  tniv: ["bloom", { n: 14, sp: 1, stalk: 1 }, "ice spikes grow from the hull and snap away"],
  tvor: ["bloom", { n: 14, sp: 6, orbit: 1 }, "a ring of rock shards gathers in orbit and settles"],
  tcq: ["lattice", { shape: "cube", gold: 1 }, "a gold lattice assembles round the ship and comes apart into motes"],
  gsaur: ["corona", { n: 12 }, "a golden corona turns behind the hull"],
  gskesh: ["loops", { n: 4, high: 1 }, "ember prominences arch high over the ship"],
  gsoru: ["binary", {}, "two small suns circle the ship, each the other's twin"],
  gscald: ["loops", { erupt: 1, n: 5 }, "a caldera's fire fountains up from the hull"],
  gsveil: ["curtain", { n: 8, veil: 1 }, "rose veils hang round the ship and part"],
  gshalc: ["wings", { f: 7, gold: 1 }, "calm gold wings open wide and fold"],
  gswarden: ["halo", { n: 12, ring: 1 }, "a warden's circle of frost crystals stands behind the ship"],
  gsnadir: ["eclipse", {}, "the eye passes behind the ship, bending the light round it"],
  gsshroud: ["arms", { n: 6, drape: 1, curl: 1.6, sz: .26 }, "a shroud of smoke drapes over the hull and lifts"],
  gsloom: ["lattice", { threads: 1 }, "threads weave across the ship and unravel"],
  gsouro: ["serpent", { ouro: 1, sp: 0 }, "a serpent of glyphs circles and swallows its own tail"],
  gscrown: ["bloom", { n: 9, sp: 6, crown: 1 }, "a crown of ash-crystal rises above the ship, ash falling from it"],
  ctide: ["arms", { n: 2, claw: 1, curl: 2.0, len: 1.4, sp: 5 }, "two great claws rise from the deep, close, and sink"],
  ncont: ["lattice", { shape: "hex", echo: 1 }, "a hex frame turns with its own time-echoes behind it"],
  qchoir: ["curtain", { n: 10, strings: 1 }, "singing strings stand round the ship, vibrating"],
  eaeth: ["lattice", { cells: 1 }, "Aetherion shield cells light one by one over the hull"],
  mproto: ["swarm", { n: 36, sp: 4, mimic: 1 }, "spores gather above into a copy of the ship, then let go"],
  apunish: ["chains", { n: 3, reform: 1 }, "chains close round the hull, break, and close again"] };
/* the rest: their element's motif with their own parameters */
const ASC_DEFMOM = { ember: ["loops", { n: 3 }], frost: ["halo", { n: 6 }], arc: ["coil", {}], smoke: ["arms", { n: 5, curl: 2.2 }], spore: ["swarm", { n: 26, sp: 4 }], tide: ["wave", { n: 2 }],
  shard: ["bloom", { n: 12, sp: 6 }], lattice: ["lattice", { shape: "octa" }], lens: ["eclipse", {}], dust: ["sigil", {}] };
/* sprites: 0 ember, 1 frost, 2 spark, 3 smoke, 4 spore, 5 drop, 6 shard, 7 mote, 8 rune, 9 link, 10 dust, 11 link edge-on */
const ASC_FSP = { ember: 0, frost: 1, arc: 2, smoke: 3, spore: 4, tide: 5, shard: 6, lattice: 7, lens: 10, dust: 8 };
/* the Elder runes behind WHL_RUNES as strokes in a 6 x 10 box (x1, y1, x2, y2, ...) */
const ASC_RUNES = [[0,0,0,10, 0,7,5,10, 0,4,5,7], [0,0,0,10, 0,10,5,7, 5,7,5,0], [0,0,0,10, 0,7,4,5, 4,5,0,3], [0,0,0,10, 0,10,5,7, 0,7,5,4], [0,0,0,10, 0,10,4,8, 4,8,0,6, 0,6,4,0], [5,10,0,5, 0,5,5,0],
  [0,0,6,10, 0,10,6,0], [0,0,0,10, 0,10,4,8, 4,8,0,6], [0,0,0,10, 6,0,6,10, 0,7,6,3], [3,0,3,10, 0,7,6,3], [3,0,3,10], [3,10,0,7, 0,7,3,4, 3,6,6,3, 6,3,3,0], [3,0,3,10, 3,10,6,8, 3,0,0,2],
  [0,0,0,10, 0,10,5,7, 0,0,5,3], [3,0,3,10, 3,6,0,10, 3,6,6,10], [5,10,0,7, 0,7,5,3, 5,3,0,0], [3,0,3,10, 3,10,0,7, 3,10,6,7], [0,0,0,10, 0,10,5,7.5, 5,7.5,0,5, 0,5,5,2.5, 5,2.5,0,0],
  [0,0,0,10, 6,0,6,10, 0,10,3,7, 3,7,6,10], [0,0,0,10, 6,0,6,10, 0,10,6,6, 6,10,0,6], [0,0,0,10, 0,10,5,7], [3,0,0,5, 0,5,3,10, 3,10,6,5, 6,5,3,0], [0,0,0,10, 6,0,6,10, 0,0,6,10, 0,10,6,0], [0,0,6,6, 6,0,0,6, 0,6,3,10, 3,10,6,6]];
const ASC = { q: 1, gov: 1, ema: 0, stat: { spr: 0, ln: 0, ms: 0, n: 0 }, tOff: 0, fixP: null, off: false, spr: new Map(), ring: new Map(), tex: new Map(), A: new Map(), lc: new Map() };
const ascHash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const ascR = (i, k, h) => { const v = Math.sin(i * 12.9898 + k * 78.233 + (h % 1000) * .731) * 43758.5453; return v - Math.floor(v); };
const ascSS = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const ascEnv = p => ascSS(0, .16, p) * (1 - ascSS(.8, 1, p));
const ascRGB = hex => { const h = parseInt(String(hex).slice(1), 16); return [h >> 16 & 255, h >> 8 & 255, h & 255]; };
const ascMix = (a, b, k) => "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join("");
const ascNow = () => performance.now() / 1000 + ASC.tOff;
/* the base quality for this device: weak devices and low effects draw fewer sprites */
function ascBaseQ() { let q = 1; try { if (typeof WEAK !== "undefined" && WEAK) q = .45; else if (MOBILE) q = .75; if (evxLow()) q = Math.min(q, .5); } catch (e) {} return q * ASC.gov; }
/* one set's colours and motif */
function ascSet(k) { if (!k || !BSET[k]) return null; let o = ASC.A.get(k); if (o) return o; const B = BSET[k], c = ascRGB(B.col), c2 = B.col2 ? ascRGB(B.col2) : null, fam = ASC_FAM[k] || "dust";
  const lt = ascMix(c, [255, 255, 255], .4), m = ASC_MOM[k] || [ASC_DEFMOM[fam][0], Object.assign({ v: ascR(1, 9, ascHash(k)) }, ASC_DEFMOM[fam][1])];
  o = { k, n: B.n, fam, col: B.col, col2: c2 ? B.col2 : ascMix(c, [255, 255, 255], .35), lt, h: ascHash(k), mom: m, hand: !!ASC_MOM[k], sp: ASC_FSP[fam] }; ASC.A.set(k, o); return o; }
/* an ascension: element set, ring set, rarity 0-3 */
function ascMake(e, r, rr) { const key = (e || "-") + "." + (r || "-") + "." + rr; let A = ASC.A.get(key); if (A) return A; A = { e: ascSet(e), r: ascSet(r), rr: rr | 0, key }; if (!A.e && !A.r) A = null; ASC.A.set(key, A); return A; }

/* ---------- textures: a speckled alpha noise every sprite and ring is etched with ---------- */
function ascNoise(Z, coarse) { const k = "n" + Z + (coarse ? "c" : ""); if (ASC.spr.has(k)) return ASC.spr.get(k); const c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d"), d = x.createImageData(Z, Z);
  let s = 1234567; const rn = () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 3266489917 >>> 0, (s >>> 8) / 16777216);
  for (let i = 0; i < Z * Z; i++) { d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = 255; d.data[i * 4 + 3] = (coarse ? .25 + .75 * rn() : .5 + .5 * rn()) * 255; } x.putImageData(d, 0, 0);
  if (coarse) { const c2 = document.createElement("canvas"); c2.width = c2.height = 64; const x2 = c2.getContext("2d"); x2.imageSmoothingEnabled = true; x2.drawImage(c, 0, 0, 64, 64); ASC.spr.set(k, c2); return c2; } ASC.spr.set(k, c); return c; }
function ascRune(x, ri, cx, cy, h, ang) { const R = ASC_RUNES[((ri | 0) % 24 + 24) % 24], k = h / 10; x.save(); x.translate(cx, cy); x.rotate(ang); x.beginPath(); for (let i = 0; i < R.length; i += 4) { x.moveTo((R[i] - 3) * k, (5 - R[i + 1]) * k); x.lineTo((R[i + 2] - 3) * k, (5 - R[i + 3]) * k); } x.restore(); }
/* a sprite of one kind in one colour (white for the map's atlas, tinted there) */
function ascSpr(t, hex) { const key = t + hex; let c = ASC.spr.get(key); if (c) return c; const Z = 64, m = 32; c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d"), C = ascRGB(hex), L = ascMix(C, [255, 255, 255], .6), Lc = `rgb(${ascRGB(L)})`, col = `rgb(${C})`;
  const h = ascHash(key); const r = i => ascR(i, t, h), rg = (cx, cy, rad, stops) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); for (const [o, v] of stops) g.addColorStop(o, v); return g; };
  const a = (cc, al) => `rgba(${cc.join(",")},${al})`; x.lineCap = "round"; x.lineJoin = "round";
  if (t === 0) { /* ember: a flame tongue of three offset cores with sparks in it */
    for (let k = 0; k < 3; k++) { x.fillStyle = rg(m + (k - 1) * 4, m + 8 - k * 7, m * (.62 - k * .14), [[0, a(ascRGB(L), .95)], [.35, a(C, .8)], [1, a(C, 0)]]); x.beginPath(); x.ellipse(m + (k - 1) * 4, m + 8 - k * 7, m * (.5 - k * .1), m * (.7 - k * .12), 0, 0, 7); x.fill(); }
    for (let i = 0; i < 16; i++) { x.fillStyle = a(ascRGB(L), .5 + r(i) * .5); x.fillRect(m - 14 + r(i + 30) * 28, m - 18 + r(i + 60) * 34, 1.6, 1.6); } }
  else if (t === 1) { /* frost: six arms with side branches */
    for (const [w, s] of [[3.2, a(C, .55)], [1.3, Lc]]) { x.strokeStyle = s; x.lineWidth = w; x.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2, ca = Math.cos(an), sa = Math.sin(an), R = m * .86; x.moveTo(m, m); x.lineTo(m + ca * R, m + sa * R);
      for (const f of [.42, .66]) { const bx = m + ca * R * f, by = m + sa * R * f, bl = R * (.3 - f * .18); for (const sg of [-1, 1]) { const b2 = an + sg * .75; x.moveTo(bx, by); x.lineTo(bx + Math.cos(b2) * bl, by + Math.sin(b2) * bl); } } } x.stroke(); }
    x.fillStyle = rg(m, m, 7, [[0, Lc], [1, a(C, 0)]]); x.fillRect(m - 7, m - 7, 14, 14); }
  else if (t === 2) { /* spark: a four-point star */
    for (const [ln, w, al] of [[m * .95, 2.6, .9], [m * .5, 1.6, .45]]) for (const rot of al > .5 ? [0, Math.PI / 2] : [Math.PI / 4, -Math.PI / 4]) { x.save(); x.translate(m, m); x.rotate(rot); const g = x.createLinearGradient(-ln, 0, ln, 0); g.addColorStop(0, a(C, 0)); g.addColorStop(.5, a(ascRGB(L), al)); g.addColorStop(1, a(C, 0)); x.fillStyle = g; x.beginPath(); x.moveTo(-ln, 0); x.lineTo(0, -w); x.lineTo(ln, 0); x.lineTo(0, w); x.fill(); x.restore(); }
    x.fillStyle = rg(m, m, 6, [[0, Lc], [1, a(C, 0)]]); x.fillRect(m - 6, m - 6, 12, 12); }
  else if (t === 3) { /* smoke: a turbulent wisp of many faint puffs */
    const D = C; for (let i = 0; i < 22; i++) { const px = m + (r(i) - .5) * 34 + Math.sin(i) * 6, py = m + (r(i + 40) - .5) * 30, rad = 6 + r(i + 80) * 12; x.fillStyle = rg(px, py, rad, [[0, a(i % 4 ? D : ascRGB(L), .3 + r(i + 9) * .2)], [1, a(D, 0)]]); x.fillRect(px - rad, py - rad, rad * 2, rad * 2); } }
  else if (t === 4) { /* spore: a membrane with a speckled nucleus and cilia */
    x.fillStyle = rg(m, m, m * .55, [[0, a(C, .22)], [.8, a(C, .4)], [1, a(C, 0)]]); x.beginPath(); x.arc(m, m, m * .55, 0, 7); x.fill(); x.strokeStyle = a(ascRGB(L), .8); x.lineWidth = 1.8; x.beginPath(); x.arc(m, m, m * .46, 0, 7); x.stroke();
    x.strokeStyle = a(C, .6); x.lineWidth = 1; x.beginPath(); for (let k = 0; k < 14; k++) { const an = k / 14 * 7 + r(k) * .3; x.moveTo(m + Math.cos(an) * m * .5, m + Math.sin(an) * m * .5); x.lineTo(m + Math.cos(an + .2) * m * .72, m + Math.sin(an + .2) * m * .72); } x.stroke();
    for (let k = 0; k < 6; k++) { x.fillStyle = a(ascRGB(L), .9); x.beginPath(); x.arc(m + (r(k + 20) - .5) * 12, m + (r(k + 50) - .5) * 12, 1.4 + r(k) * 1.6, 0, 7); x.fill(); } }
  else if (t === 5) { /* drop: a spray droplet with a highlight */
    x.strokeStyle = a(C, .8); x.lineWidth = 2.2; x.beginPath(); x.arc(m, m, m * .3, 0, 7); x.stroke(); x.strokeStyle = Lc; x.lineWidth = 1.5; x.beginPath(); x.arc(m, m, m * .3, -2.4, -1.2); x.stroke();
    x.fillStyle = rg(m, m, m * .3, [[0, a(C, .35)], [1, a(C, 0)]]); x.fillRect(0, 0, Z, Z); for (let k = 0; k < 8; k++) { x.fillStyle = a(ascRGB(L), .8); const an = r(k) * 7, d = m * (.45 + r(k + 9) * .35); x.fillRect(m + Math.cos(an) * d, m + Math.sin(an) * d, 1.8, 1.8); } }
  else if (t === 6) { /* shard: a faceted crystal */
    const P = []; for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2 + r(k) * .4, rad = (k === 0 || k === 3 ? m * .9 : m * .38) * (.8 + r(k + 7) * .3); P.push([m + Math.cos(an) * rad * .55, m + Math.sin(an) * rad]); }
    for (let k = 0; k < 6; k++) { const p1 = P[k], p2 = P[(k + 1) % 6]; x.fillStyle = a(k % 2 ? C : ascRGB(L), k % 2 ? .45 : .7); x.beginPath(); x.moveTo(m, m); x.lineTo(p1[0], p1[1]); x.lineTo(p2[0], p2[1]); x.fill(); }
    x.strokeStyle = Lc; x.lineWidth = 1.3; x.beginPath(); P.forEach((p, k) => k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.stroke(); }
  else if (t === 7) { /* mote: a lattice node */
    x.strokeStyle = a(C, .9); x.lineWidth = 2; x.beginPath(); x.moveTo(m, m - 14); x.lineTo(m + 14, m); x.lineTo(m, m + 14); x.lineTo(m - 14, m); x.closePath(); x.stroke();
    x.strokeStyle = a(ascRGB(L), .7); x.lineWidth = 1; x.beginPath(); x.moveTo(m - 24, m); x.lineTo(m + 24, m); x.moveTo(m, m - 24); x.lineTo(m, m + 24); x.stroke(); x.fillStyle = rg(m, m, 7, [[0, Lc], [1, a(C, 0)]]); x.fillRect(m - 7, m - 7, 14, 14); }
  else if (t === 8) { /* rune: a glyph mote */
    for (const [w, s] of [[5, a(C, .45)], [2, Lc]]) { x.strokeStyle = s; x.lineWidth = w; ascRune(x, h % 24, m, m, 34, 0); x.stroke(); } }
  else if (t === 11) { /* link seen edge-on */
    for (const [w, s2] of [[6, a(C, .55)], [2.2, Lc]]) { x.strokeStyle = s2; x.lineWidth = w; x.beginPath(); x.ellipse(m, m, m * .2, m * .6, 0, 0, 7); x.stroke(); } }
  else if (t === 9) { /* link: a chain link */
    for (const [w, s] of [[6, a(C, .55)], [2.2, Lc]]) { x.strokeStyle = s; x.lineWidth = w; x.beginPath(); x.ellipse(m, m, m * .62, m * .32, 0, 0, 7); x.stroke(); } }
  else { /* dust: a few glints */
    for (let k = 0; k < 7; k++) { const px = m + (r(k) - .5) * 40, py = m + (r(k + 20) - .5) * 40, z = k ? 3 + r(k + 40) * 3 : 9; x.fillStyle = rg(px, py, z, [[0, Lc], [.4, a(C, .7)], [1, a(C, 0)]]); x.fillRect(px - z, py - z, z * 2, z * 2); } }
  x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(64, t === 3), 0, 0, Z, Z); ASC.spr.set(key, c); return c; }
/* the glyph ring of a set (variant 2 is the Mythic second ring): runes, ticks, a star polygon, etched */
function ascRing(k, v) { const key = k + ":" + v; let c = ASC.ring.get(key); if (c) return c; const E = ascSet(k), Z = (typeof WEAK !== "undefined" && WEAK) ? 256 : 384, m = Z / 2, h = ascHash(k + (v === 2 ? "#2" : "")), r = i => ascR(i, 3 + v, h);
  c = document.createElement("canvas"); c.width = c.height = Z; const x = c.getContext("2d"), C = ascRGB(v === 2 ? E.col2 : E.col), L = ascMix(C, [255, 255, 255], .55), kk = Z / 256; x.lineCap = "round"; x.lineJoin = "round";
  const R1 = m * .95, R2 = m * (v === 2 ? .86 : .78), Rm = (R1 + R2) / 2, nR = v === 2 ? 6 + (h % 5) : 9 + (h % 7), nT = [24, 36, 48][h % 3], np = 5 + (h >>> 3) % 5, st = np >= 7 ? 3 : 2, off = r(1) * 7;
  const paths = [() => { x.moveTo(m + R1, m); x.arc(m, m, R1, 0, Math.PI * 2); if (v !== 2) { x.moveTo(m + R2, m); x.arc(m, m, R2, 0, Math.PI * 2); } },
    () => { for (let i = 0; i < nT; i++) { const an = i / nT * Math.PI * 2 + off, l = i % 3 ? 5 * kk : 10 * kk; x.moveTo(m + Math.cos(an) * (R2 - 2 * kk), m + Math.sin(an) * (R2 - 2 * kk)); x.lineTo(m + Math.cos(an) * (R2 - 2 * kk - l), m + Math.sin(an) * (R2 - 2 * kk - l)); } },
    () => { for (let i = 0; i < nR; i++) { const an = i / nR * Math.PI * 2 + off; ascRune(x, (h >>> (i % 20)) + i * 7, m + Math.cos(an) * Rm, m + Math.sin(an) * Rm, (R1 - R2) * .7, an + Math.PI / 2); x.moveTo(m, m); } },
    () => { const Rp = R2 * (v === 2 ? .7 : .62); if (v === 2) { for (let i = 0; i < 3; i++) { const a0 = off + i * 2.09; x.moveTo(m + Math.cos(a0) * Rp, m + Math.sin(a0) * Rp); x.arc(m, m, Rp, a0, a0 + 1.5); } return; }
      for (let i = 0; i <= np; i++) { const an = (i * st) / np * Math.PI * 2 + off, px = m + Math.cos(an) * Rp, py = m + Math.sin(an) * Rp; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      for (let i = 0; i < np; i++) { const an = i / np * Math.PI * 2 + off, px = m + Math.cos(an) * Rp, py = m + Math.sin(an) * Rp; x.moveTo(px + 4 * kk, py); x.arc(px, py, 4 * kk, 0, Math.PI * 2); } }];
  for (const [w, s, bl] of [[4.4, `rgba(${C},.42)`, 8], [1.5, `rgb(${ascRGB(L)})`, 0]]) { x.save(); x.strokeStyle = s; x.lineWidth = w * kk; if (bl) { x.shadowColor = `rgb(${C})`; x.shadowBlur = bl * kk; } for (const P of paths) { x.beginPath(); P(); x.stroke(); } x.restore(); }
  x.globalCompositeOperation = "destination-in"; x.drawImage(ascNoise(128), 0, 0, Z, Z); ASC.ring.set(key, c); return c; }

/* ---------- the particle buffer: sprites [x, y, z, size, alpha, sprite, colour] and polylines, in hull units (x forward, y up, z toward the viewer) ---------- */
const ascBuf = () => ({ n: 0, p: [], ln: 0, l: [] });
function ascPt(B, x, y, z, s, a, t, c) { if (a <= .01 || B.n >= 260) return; let o = B.p[B.n]; if (!o) o = B.p[B.n] = [0, 0, 0, 0, 0, 0, ""]; o[0] = x; o[1] = y; o[2] = z; o[3] = s; o[4] = a; o[5] = t; o[6] = c; B.n++; }
function ascLine(B, w, a, c) { if (B.ln >= 48) return null; let o = B.l[B.ln]; if (!o) o = B.l[B.ln] = { k: 0, p: new Float32Array(66 * 3), w: 0, a: 0, c: "", z: 0 }; o.k = 0; o.w = w; o.a = a; o.c = c; o.z = 0; B.ln++; return a > .01 ? o : (B.ln--, null); }
function ascLp(o, x, y, z) { if (!o || o.k >= 66) return; const i = o.k * 3; o.p[i] = x; o.p[i + 1] = y; o.p[i + 2] = z; o.k++; o.z += z; }
const ascN = (n, q) => Math.max(1, Math.round(n * q));
/* ---------- the ten elements, ambient and slow ---------- */
const ASC_EL = {
  ember(B, E, s, q) { const n = ascN(30, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), h3 = ascR(i, 3, E.h), T = 3.8 + h2 * 2.4, ph = (s / T + h1) % 1;
    ascPt(B, -1 + h3 * 1.7 - ph * .55, (h2 - .5) * .3 + ph * (.5 + h3 * .4) + .05 * Math.sin(s * .8 + i), (h1 - .5) * .8 + .1 * Math.sin(s * .5 + i * 1.7), .15 + h2 * .1, Math.sin(Math.PI * ph) * .75, i % 4 ? 0 : 2, i % 3 ? E.col : E.lt); } },
  frost(B, E, s, q) { const n = ascN(24, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), h3 = ascR(i, 3, E.h), an = s * (.05 + h1 * .04) * (i % 2 ? 1 : -1) + h1 * 6.283, rad = 1.12 + h2 * .45;
    ascPt(B, Math.cos(an) * rad, (h3 - .5) * .9 + .05 * Math.sin(s * .3 + i), Math.sin(an) * rad * .8, i % 3 ? .16 + h2 * .08 : .1, .5 + .2 * Math.sin(s * .4 + i * 2.1), i % 3 ? 1 : 10, i % 2 ? E.col : E.lt); } },
  arc(B, E, s, q) { const na = q > .8 ? 3 : q > .45 ? 2 : 1; for (let j = 0; j < na; j++) { const T = 2.6, u = (s + j * .87) / T, cy = Math.floor(u), ph = u - cy; if (ph > .5) continue; const ev = Math.sin(Math.PI * ph / .5) * .55, h = cy * 7 + j * 131;
      const a1 = ascR(h, 1, E.h) * 6.283, a2 = a1 + .9 + ascR(h, 2, E.h) * 1.2, z1 = (ascR(h, 3, E.h) - .5) * .8, z2 = (ascR(h, 4, E.h) - .5) * .8, P1 = [Math.cos(a1) * 1.1, Math.sin(a1) * .48, z1], P2 = [Math.cos(a2) * 1.1, Math.sin(a2) * .48, z2];
      for (const [w, c, al] of [[.03, E.col, ev * .5], [.01, E.lt, ev]]) { const o = ascLine(B, w, al, c); for (let k = 0; k <= 7; k++) { const f = k / 7, jg = k && k < 7 ? (ascR(h + k, 5, E.h) - .5) * .22 : 0; ascLp(o, P1[0] + (P2[0] - P1[0]) * f + jg * .4, P1[1] + (P2[1] - P1[1]) * f + jg, P1[2] + (P2[2] - P1[2]) * f); } }
      ascPt(B, P1[0], P1[1], P1[2], .14, ev, 2, E.lt); ascPt(B, P2[0], P2[1], P2[2], .14, ev, 2, E.lt); }
    const n = ascN(10, q); for (let i = 0; i < n; i++) { const an = s * .12 * (i % 2 ? 1 : -1) + i / n * 6.283; ascPt(B, Math.cos(an) * 1.15, Math.sin(an) * .5, Math.sin(an * 2 + i) * .3, .09, .35 + .2 * Math.sin(s * .5 + i), 2, E.col); } },
  smoke(B, E, s, q) { const nt = q > .6 ? 4 : 2; for (let j = 0; j < nt; j++) { const xb = -.75 + j * (1.5 / Math.max(1, nt - 1)), sd = j % 2 ? 1 : -1; for (let k = 0; k < 7; k++) { const u = k / 6;
      ascPt(B, xb - u * .6 + .18 * Math.sin(s * .4 + u * 2.5 + j), -.22 - u * .45 + .06 * Math.sin(s * .3 + j), sd * (.25 + .2 * Math.sin(s * .3 + u * 3 + j)), .2 + u * .12, .5 * (1 - u * .55) * (.8 + .2 * Math.sin(s * .3 + j)), 3, k % 2 ? E.col : E.lt); } }
    const n = ascN(8, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), T = 6 + h1 * 3, ph = (s / T + h1) % 1; ascPt(B, -1.1 + ascR(i, 2, E.h) * 2.2, -.3 - ph * .5, (ascR(i, 3, E.h) - .5) * .9, .07, Math.sin(Math.PI * ph) * .45, 2, E.lt); } },
  spore(B, E, s, q) { const n = ascN(28, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), h3 = ascR(i, 3, E.h), th = s * (.06 + h1 * .05) + h1 * 6.283, ph = Math.acos(2 * h2 - 1), rad = 1.2 + h3 * .35 + .05 * Math.sin(s * .5 + i);
    ascPt(B, rad * Math.sin(ph) * Math.cos(th), rad * Math.cos(ph) * .55, rad * Math.sin(ph) * Math.sin(th) * .8, i % 4 ? .14 + h3 * .07 : .1, i % 4 ? .6 : .5, i % 4 ? 4 : 10, i % 3 ? E.col : E.lt); } },
  tide(B, E, s, q) { for (let j = 0; j < 2; j++) { const o = ascLine(B, j ? .012 : .018, j ? .28 : .45, j ? E.lt : E.col); for (let k = 0; k <= 18; k++) { const xx = -1.7 + k / 18 * 3.4; ascLp(o, xx, -.42 - j * .12 + .07 * Math.sin(xx * 3.2 + s * .9 + j * 1.3), .15 - j * .45); } }
    const n = ascN(18, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), T = 2.8 + h1 * 1.4, ph = (s / T + h1) % 1; ascPt(B, -1.2 + ascR(i, 2, E.h) * 2.4 - ph * .3, -.46 + Math.sin(Math.PI * ph) * .38, (ascR(i, 3, E.h) - .5) * .7, .13, Math.sin(Math.PI * ph) * .65, i % 3 ? 5 : 2, i % 2 ? E.col : E.lt); } },
  shard(B, E, s, q) { const n = ascN(22, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), an = s * .11 + i / n * 6.283, rad = 1.28 + h1 * .16;
    ascPt(B, Math.cos(an) * rad, Math.sin(an) * .16 + (h2 - .5) * .16, Math.sin(an) * rad * .72, i % 3 ? .18 + h2 * .08 : .1, i % 3 ? .66 : .55, i % 3 ? 6 : 10, i % 2 ? E.col : E.lt); } },
  lattice(B, E, s, q) { const ry = s * .1, cr = Math.cos(ry), sr = Math.sin(ry), V = []; for (let i = 0; i < 8; i++) { const a = (i & 1 ? 1 : -1) * 1.05, b = (i & 2 ? 1 : -1) * .55, c = (i & 4 ? 1 : -1) * .7; V.push([a * cr - c * sr, b + .05 * Math.sin(s * .3), a * sr + c * cr]); }
    for (const v of V) ascPt(B, v[0], v[1], v[2], .16, .65, 7, E.col);
    if (q > .45) for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) { const j = i | b; if (j === i) continue; const o = ascLine(B, .008, .2, E.lt); ascLp(o, V[i][0], V[i][1], V[i][2]); ascLp(o, V[j][0], V[j][1], V[j][2]); }
    const n = ascN(14, q); for (let i = 0; i < n; i++) { const e = (i * 5) % 8, b = [1, 2, 4][i % 3], j = e ^ b, u = (s * .13 + i * .37) % 1; ascPt(B, V[e][0] + (V[j][0] - V[e][0]) * u, V[e][1] + (V[j][1] - V[e][1]) * u, V[e][2] + (V[j][2] - V[e][2]) * u, .1, .55 * Math.sin(Math.PI * u), 2, E.lt); } },
  lens(B, E, s, q) { const R = 1.35; for (const [w, c, al] of [[.02, E.col, .32], [.006, E.lt, .55]]) { const o = ascLine(B, w, al, c); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283; ascLp(o, Math.cos(a) * R, Math.sin(a) * R * .42, Math.sin(a) * R * .8); } }
    for (let j = 0; j < (q > .6 ? 5 : 3); j++) { const a0 = s * .16 + j * 1.26, o = ascLine(B, .012, .45, E.lt); for (let k = 0; k <= 6; k++) { const a = a0 + k * .07; ascLp(o, Math.cos(a) * R * 1.07, Math.sin(a) * R * 1.07 * .42, Math.sin(a) * R * 1.07 * .8); } }
    const n = ascN(18, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), u = (s * .06 + h1) % 1, rad = 2 - u * .62, a = h1 * 6.283 + u * 2.4; ascPt(B, Math.cos(a) * rad, Math.sin(a) * rad * .42, Math.sin(a) * rad * .8, .12, Math.sin(Math.PI * u) * .6, 10, i % 2 ? E.col : E.lt); } },
  dust(B, E, s, q) { const n = ascN(26, q); for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), h3 = ascR(i, 3, E.h), th = s * (.04 + h1 * .04) * (i % 2 ? 1 : -1) + h1 * 6.283, rad = 1.15 + h2 * .5;
    ascPt(B, Math.cos(th) * rad, (h3 - .5) * .85 + .06 * Math.sin(s * .35 + i), Math.sin(th) * rad * .8, i % 2 ? .12 : .11, (i % 2 ? .38 : .52) + .15 * Math.sin(s * .3 + i * 1.9), i % 2 ? 8 : i % 3 ? 10 : 2, i % 3 ? E.col : E.lt); } } };
/* ---------- signature moments: p runs 0..1 over the moment, every motif fades in and out, nothing grows or flashes ---------- */
const ASC_MOT = {
  arms(B, E, o, p, s, q) { const n = Math.max(2, Math.round((o.n || 6) * (q < .6 ? .6 : 1))), K = 14, grow = ascSS(0, .4, p) * (1 - ascSS(.6, 1, p)), ev = ascEnv(p), seg = Math.round(K * grow); if (seg < 1) return;
    for (let i = 0; i < n; i++) { const sx = o.claw ? (i ? 1 : -1) : i % 2 ? 1 : -1, xb = o.claw ? (i ? .3 : -.3) : n === 1 ? 0 : -.8 + 1.6 * i / (n - 1), ln = (o.len || 1.7) * (.85 + .3 * ascR(i, 7, E.h)), zz = (i % 3 - 1) * .3 + (o.claw ? .25 : 0), st = ln / K;
      let x = xb, y = o.up ? .18 : o.drape ? 1.0 : -.22, a = o.up ? Math.PI / 2 : -Math.PI / 2; const sgn = o.up || o.drape ? -1 : 1, bend = (o.curl || 3.0) * sgn, tip = 1.3 * sgn;
      const Ls = [ascLine(B, .09, .18 * ev, E.col), ascLine(B, .04, .4 * ev, E.col), ascLine(B, .012, .5 * ev, E.lt)];
      for (let k = 0; k <= seg; k++) { const u = k / K; for (const L of Ls) ascLp(L, x, y, zz); if (k % (q < .6 ? 3 : 2) === 0) ascPt(B, x, y, zz, (o.sz || .26) * (1 - u * .6) * (o.claw ? 1.4 : 1), .55 * ev * (1 - u * .3), o.sp != null ? o.sp : 3, k % 3 ? E.col : E.lt);
        if (k % 3 === 1 && !o.up && !o.drape) ascPt(B, x - Math.sin(a) * .05 * sx, y + Math.cos(a) * .05, zz + .01, .07, .55 * ev, 2, E.lt);
        const da = u < .5 ? bend / (K * .5) : u > .82 ? tip / (K * .18) : 0; a += da + .04 * Math.sin(s * .5 + i + u * 3); x += Math.cos(a) * st * sx; y += Math.sin(a) * st; }
      if (o.claw && seg === K) { const cl = ascSS(.4, .5, p) * (1 - ascSS(.56, .66, p)); for (const sg of [-1, 1]) { const o2 = ascLine(B, .05, .6 * ev, E.lt); ascLp(o2, x, y, zz); let b = a + sg * (.75 - .55 * cl), px = x, py = y; for (let k = 1; k <= 6; k++) { b -= sg * .2; px += Math.cos(b) * .07 * sx; py += Math.sin(b) * .07; ascLp(o2, px, py, zz); } } } } },
  loops(B, E, o, p, s, q) { const n = Math.max(1, Math.round((o.n || 3) * (q < .6 ? .6 : 1))), ev = ascEnv(p), g = ascSS(0, .4, p), K = 16;
    for (let i = 0; i < n; i++) { let x1, x2, y0, h, zz = (ascR(i, 4, E.h) - .5) * .6; if (o.erupt) { x1 = -.7 + 1.4 * i / Math.max(1, n - 1) - .08; x2 = x1 + .22; y0 = .15; h = 1.1 + ascR(i, 5, E.h) * .5; } else if (o.spine) { x1 = -.9 + 1.6 * i / Math.max(1, n - 1); x2 = x1 + .32; y0 = .18; h = .35; } else { x1 = -.92; x2 = -1.35 - i * .25 - (o.high ? -.6 : 0); y0 = (i - (n - 1) / 2) * .12; h = (o.high ? 1.1 : .55) + i * .15; }
      const vis = Math.round(K * g), L1 = ascLine(B, .05, .3 * ev, E.col), L2 = ascLine(B, .014, .6 * ev, E.lt);
      const P = k => { const f = k / K, an = Math.PI * f; return [x1 + (x2 - x1) * (1 - Math.cos(an)) / 2 + (o.erupt ? Math.sin(an) * .2 : 0), y0 + Math.sin(an) * h, zz]; };
      for (let k = 0; k <= vis; k++) { const P0 = P(k); ascLp(L1, P0[0], P0[1], P0[2]); ascLp(L2, P0[0], P0[1], P0[2]); }
      const ne = q < .6 ? 6 : 11; for (let j = 0; j < ne; j++) { const f = (s * .22 + j / ne + i * .3) % 1; if (f * K > vis) continue; const P0 = P(f * K); ascPt(B, P0[0], P0[1], P0[2], .15, .62 * ev, j % 3 ? 0 : 2, j % 2 ? E.col : E.lt); } } },
  lattice(B, E, o, p, s, q) { const ev = ascEnv(p), ry = s * .14 + E.h % 7, cr = Math.cos(ry), sr = Math.sin(ry);
    if (o.threads) { const nt = q < .6 ? 4 : 7, g = ascSS(0, .45, p), un = ascSS(.6, 1, p); for (let i = 0; i < nt; i++) { const yy = -.55 + 1.1 * i / (nt - 1), zz = (i % 2 ? .35 : -.35), o1 = ascLine(B, .012, .5 * ev, i % 2 ? E.col : E.col2), K = 24, vis = Math.round(K * g);
        for (let k = 0; k <= vis; k++) { const f = k / K, xx = (i % 2 ? 1 : -1) * (-1.7 + f * 3.4); if (f < un) continue; ascLp(o1, xx, yy + .05 * Math.sin(f * 14 + s * .6), zz + .3 * Math.sin(f * 9 + i)); }
        if (un > 0) for (let k = 0; k < 5; k++) { const f = un * ascR(k, i, E.h), xx = (i % 2 ? 1 : -1) * (-1.7 + f * 3.4); ascPt(B, xx, yy + un * .4 * ascR(k, 8, E.h), zz, .07, .5 * ev, 7, E.lt); } } return; }
    if (o.cells) { const nc = q < .6 ? 8 : 14; for (let i = 0; i < nc; i++) { const a = i / nc * 6.283, el = .35 + .3 * Math.sin(i * 2.3), cx = Math.cos(a) * 1.25 * Math.cos(el), cy = Math.sin(el) * .8, cz = Math.sin(a) * 1.25 * Math.cos(el) * .8, on = ascSS(i / nc * .45, i / nc * .45 + .12, p) * (1 - ascSS(.75 + i / nc * .15, .85 + i / nc * .15, p));
        if (on < .02) continue; const o1 = ascLine(B, .012, .55 * on, i % 2 ? E.col : E.lt); for (let k = 0; k <= 6; k++) { const b = k / 6 * 6.283; ascLp(o1, cx + Math.cos(b) * .16, cy + Math.sin(b) * .16, cz); } ascPt(B, cx, cy, cz, .1, .4 * on, 7, E.col); } return; }
    const SH = { cube: [[[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]],
      pyr: [[[-1, -.8, -1], [1, -.8, -1], [1, -.8, 1], [-1, -.8, 1], [0, 1.3, 0]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]]],
      octa: [[[1.3, 0, 0], [-1.3, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1.1], [0, 0, -1.1]], [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2]]],
      hex: [[...[0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * 1.047) * 1.2, -.6, Math.sin(i * 1.047) * 1.2]), ...[0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * 1.047) * 1.2, .6, Math.sin(i * 1.047) * 1.2])], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 6], [0, 6], [2, 8], [4, 10]]] };
    const [V0, Ed] = SH[o.shape || "cube"], sc = [1.2, .62, .9], V = V0.map(v => { const a = v[0] * sc[0], c = v[2] * sc[2]; return [a * cr - c * sr, v[1] * sc[1], a * sr + c * cr]; }), br = ascSS(.6, .95, p);
    for (let echo = o.echo ? 2 : 0; echo >= 0; echo--) { const al = (echo ? .22 / echo : 1) * ev, ro = echo * .35;
      Ed.forEach(([i, j], e) => { const d = e / Ed.length * .28, g = ascSS(.04 + d, .3 + d, p); if (g <= 0) return; let A = V[i], C = V[j]; if (echo) { const c2 = Math.cos(-ro), s2 = Math.sin(-ro); A = [A[0] * c2 - A[2] * s2, A[1], A[0] * s2 + A[2] * c2]; C = [C[0] * c2 - C[2] * s2, C[1], C[0] * s2 + C[2] * c2]; }
        if (br < .02 || echo) { for (const [w, c, a2] of [[.03, E.col, .3], [.008, o.gold ? "#fff2c8" : E.lt, .7]]) { const L = ascLine(B, w, a2 * al, c); ascLp(L, A[0], A[1], A[2]); ascLp(L, A[0] + (C[0] - A[0]) * g, A[1] + (C[1] - A[1]) * g, A[2] + (C[2] - A[2]) * g); } }
        else { const nm = q < .6 ? 3 : 5; for (let k = 0; k < nm; k++) { const f = (k + .5) / nm, dx = ascR(e * 7 + k, 1, E.h) - .5, dy = ascR(e * 7 + k, 2, E.h) - .2; ascPt(B, A[0] + (C[0] - A[0]) * f + dx * br * .8, A[1] + (C[1] - A[1]) * f + dy * br * .9, A[2] + (C[2] - A[2]) * f, .08, (1 - br) * .75 * ev + .05, 7, k % 2 ? E.col : E.lt); } } });
      if (!echo) V.forEach((v, i) => ascPt(B, v[0], v[1], v[2], .12, .6 * ev * ascSS(.1, .3, p) * (1 - br * .7), 7, E.lt)); }
    if (o.beams && br < .5) for (let i = 0; i < 4; i++) { const L = ascLine(B, .02, .4 * ev * (1 - br * 2), E.lt); ascLp(L, V[4][0], V[4][1], V[4][2]); ascLp(L, V[i][0] * .2, V[i][1] * .2 + .1, V[i][2] * .2); }
    if (o.assim) for (let i = 0; i < 8; i++) { const L = ascLine(B, .012, .45 * ev, E.lt), v = V[i], g = ascSS(.2, .5, p) * (1 - br); for (let k = 0; k <= 6; k++) { const f = k / 6 * g; ascLp(L, v[0] * (1 - f * .7) + .05 * Math.sin(s + k + i), v[1] * (1 - f * .7), v[2] * (1 - f * .7)); } } },
  bloom(B, E, o, p, s, q) { const n = Math.max(4, Math.round((o.n || 12) * (q < .6 ? .6 : 1))), ev = ascEnv(p), out = ascSS(.05, .4, p), go = ascSS(.62, 1, p), rot = s * .08;
    for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h); let x, y, z;
      if (o.crown) { const a = i / n * 6.283 + rot; x = Math.cos(a) * .5; z = Math.sin(a) * .4; y = .5 + out * (.3 + (i % 2) * .14) + go * .2; if (!i) { const L = ascLine(B, .014, .5 * ev * out, E.lt); for (let k = 0; k <= 20; k++) { const b2 = k / 20 * 6.283 + rot; ascLp(L, Math.cos(b2) * .5, .48 + out * .25, Math.sin(b2) * .4); } } ascPt(B, x, y, z, .17, .7 * ev, o.sp != null ? o.sp : 6, i % 2 ? E.col : E.lt); for (let k = 0; k < 2; k++) { const f = (s * .15 + k * .5 + h1) % 1; ascPt(B, x, y - f * 1.2, z, .07, Math.sin(Math.PI * f) * .5 * ev, 10, E.lt); } continue; }
      if (o.orbit) { const a = i / n * 6.283 + rot * 2 + (1 - out) * 2, rad = 1.7 - out * .35; x = Math.cos(a) * rad; y = Math.sin(a) * .18 - go * .3; z = Math.sin(a) * rad * .7; }
      else { const a = h1 * 6.283, rad = .3 + out * (.55 + ascR(i, 2, E.h) * .35) + go * .5, ax = -.8 + 1.6 * ascR(i, 3, E.h); x = ax + go * .2; y = Math.sin(a + rot) * rad * .8; z = Math.cos(a + rot) * rad; if (o.stalk) { const L = ascLine(B, .012, .35 * ev * (1 - go), E.lt); ascLp(L, ax, Math.sin(a + rot) * .22, Math.cos(a + rot) * .3); ascLp(L, x, y, z); } }
      ascPt(B, x, y, z, .16 + h1 * .06, .7 * ev, o.sp != null ? o.sp : 6, i % 2 ? E.col : E.lt); if (i % 3 === 0) ascPt(B, x, y, z, .1, .5 * ev, 10, E.lt); } },
  halo(B, E, o, p, s, q) { const ev = ascEnv(p), g = ascSS(0, .4, p), shed = ascSS(.6, 1, p), rot = s * .05, cz = -.25, cy = .1;
    if (o.ring) { const n = ascN(12, q); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rot, on = ascSS(i / n * .35, i / n * .35 + .1, p); ascPt(B, Math.cos(a) * 1.25, cy + Math.sin(a) * 1.0 - shed * .4 * ascR(i, 1, E.h), cz, .2, .7 * ev * on, 1, i % 2 ? E.col : E.lt); }
      const L = ascLine(B, .01, .4 * ev * g, E.lt); for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283 + rot; ascLp(L, Math.cos(a) * .9, cy + Math.sin(a) * .72, cz); } return; }
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + rot, ca = Math.cos(a), sa = Math.sin(a), R = 1.25 * g, L = ascLine(B, .014, .5 * ev * (1 - shed), E.lt); ascLp(L, 0, cy, cz); ascLp(L, ca * R, cy + sa * R * .85, cz);
      for (const f of [.45, .72]) { for (const sg of [-1, 1]) { const b = a + sg * .7, L2 = ascLine(B, .01, .4 * ev * (1 - shed), E.col), bx = ca * R * f, by = cy + sa * R * f * .85; ascLp(L2, bx, by, cz); ascLp(L2, bx + Math.cos(b) * .25 * g, by + Math.sin(b) * .25 * g * .85, cz); } }
      for (let k = 0; k < (q < .6 ? 2 : 4); k++) { const f = (k + 1) / 5, d = shed * (.3 + ascR(i * 5 + k, 2, E.h) * .6); ascPt(B, ca * R * f + d * ca, cy + sa * R * f * .85 + d * sa - shed * .3, cz, .13, .65 * ev, 1, k % 2 ? E.col : E.lt); } } },
  coil(B, E, o, p, s, q) { const ev = ascEnv(p), jt = Math.floor(s * 2.2);
    if (o.web) { const N = 7, P = []; for (let i = 0; i < N; i++) { const a = i / N * 6.283 + s * .05; P.push([Math.cos(a) * 1.3, Math.sin(a * 2 + 1) * .55, Math.sin(a) * .8]); }
      for (let i = 0; i < N; i++) { const j = (i + 2) % N, on = ascSS(i / N * .3, i / N * .3 + .15, p); if (on < .02) continue; for (const [w, c, al] of [[.025, E.col, .4], [.008, E.lt, .75]]) { const L = ascLine(B, w, al * ev * on, c); for (let k = 0; k <= 6; k++) { const f = k / 6, jg = k && k < 6 ? (ascR(jt * 13 + i * 7 + k, 1, E.h) - .5) * .18 : 0; ascLp(L, P[i][0] + (P[j][0] - P[i][0]) * f, P[i][1] + (P[j][1] - P[i][1]) * f + jg, P[i][2] + (P[j][2] - P[i][2]) * f + jg * .5); } } ascPt(B, P[i][0], P[i][1], P[i][2], .16, .7 * ev * on, 2, E.lt); } return; }
    const head = -1.3 + p * 3.2, len = 1.1; for (const [w, c, al] of [[.03, E.col, .38], [.01, E.lt, .8]]) { const L = ascLine(B, w, al * ev, c); for (let k = 0; k <= 30; k++) { const xx = head - len + k / 30 * len; if (xx < -1.3 || xx > 1.5) continue; const an = xx * 7.5 + s * .4, jg = (ascR(jt * 31 + k, 2, E.h) - .5) * .09; ascLp(L, xx, Math.cos(an) * .42 + jg, Math.sin(an) * .55 + jg); } }
    if (head < 1.5) { const an = head * 7.5 + s * .4; ascPt(B, head, Math.cos(an) * .42, Math.sin(an) * .55, .2, .8 * ev, 2, E.lt); } },
  wave(B, E, o, p, s, q) { const ev = ascEnv(p), crest = 1.8 - p * 3.6, nl = Math.min(o.n || 2, q < .6 ? 2 : 3);
    for (let j = 0; j < nl; j++) { const L = ascLine(B, .02 - j * .004, (.55 - j * .12) * ev, j ? E.lt : E.col); for (let k = 0; k <= 26; k++) { const xx = -1.9 + k / 26 * 3.8, w = Math.exp(-((xx - crest) ** 2) * 2.5); ascLp(L, xx, -.48 - j * .1 + w * (o.big ? .5 : .32) + .04 * Math.sin(xx * 5 + s), .3 - j * .35); } }
    const n = q < .6 ? 8 : 16; for (let i = 0; i < n; i++) { const f = ascR(i, 1, E.h), ph = (p * 3 + f) % 1, x0 = crest + (f - .5) * .5; ascPt(B, x0 - ph * .3, -.3 + Math.sin(Math.PI * ph) * (o.big ? .6 : .4), (ascR(i, 2, E.h) - .5) * .7, .1, Math.sin(Math.PI * ph) * .65 * ev, i % 3 ? 5 : 2, i % 2 ? E.col : E.lt); } },
  wings(B, E, o, p, s, q) { const ev = ascEnv(p), op = ascSS(.02, .42, p) * (1 - ascSS(.64, 1, p)), nf = Math.max(4, Math.round((o.f || 8) * (q < .6 ? .6 : 1)));
    for (const [mx0, zz, al] of [[-1, .3, 1], [1, -.3, .7]]) for (let i = 0; i < nf; i++) { const f = i / (nf - 1), a0 = o.down ? -.9 + f * 1.25 : .2 + f * 1.15, a = .02 + (a0 - .02) * op, len = (o.down ? .95 : 1.1) * (.7 + .4 * Math.sin(Math.PI * (.15 + f * .75)));
      const rx = .05, ry = .17, ca = Math.cos(a), sa = Math.sin(a), tx = rx + mx0 * ca * len, ty = ry + sa * len, bw = .16 * len, cx = rx + mx0 * ca * len * .5 - mx0 * sa * bw * (o.down ? -1 : 1), cy = ry + sa * len * .5 + ca * bw;
      for (const [w, c, al2] of [[.05, f > .5 ? E.col2 : E.col, .18], [.012, E.lt, .5]]) { const L = ascLine(B, w, al2 * ev * al, c); for (let k = 0; k <= 6; k++) { const u = k / 6, v = 1 - u; ascLp(L, v * v * rx + 2 * v * u * cx + u * u * tx, v * v * ry + 2 * v * u * cy + u * u * ty, zz); } }
      ascPt(B, tx, ty, zz, .14, .7 * ev * al, o.gold ? 2 : 10, f > .5 ? E.col2 : E.lt); if (q > .6) for (const u of [.45, .75]) { const v = 1 - u; ascPt(B, v * v * rx + 2 * v * u * cx + u * u * tx, v * v * ry + 2 * v * u * cy + u * u * ty, zz, .09, .45 * ev * al, u < .6 ? 8 : 10, E.col); } } },
  serpent(B, E, o, p, s, q) { const ev = ascEnv(p), nb = q < .6 ? 14 : 26, laps = o.laps || 1.4, head = p * laps * 6.283 + E.h % 5, rx = 1.5, rz = .8, tl = .62;
    const pos = a => [Math.cos(a) * rx, Math.sin(a) * tl + .08 * Math.sin(a * 3 + s * .6), Math.sin(a) * rz], bl = o.ouro ? Math.min(6.15, 1.2 + p * 6) : 2.3, Ls = [ascLine(B, .07, .2 * ev, E.col), ascLine(B, .016, .55 * ev, E.lt)];
    for (let j = 0; j <= nb; j++) { const a = head - j / nb * bl, P = pos(a), u = j / nb, wob = o.arc ? (ascR(Math.floor(s * 2) + j, 1, E.h) - .5) * .12 : 0; for (const L of Ls) ascLp(L, P[0], P[1] + wob, P[2]);
      ascPt(B, P[0], P[1], P[2], j ? .2 - u * .1 : .3, (j ? .6 * (1 - u * .35) : .85) * ev, j ? (o.sp != null ? o.sp : 0) : 2, j % 2 ? E.col : E.lt); if (o.arc && j % 3 === 0) ascPt(B, P[0], P[1] + .1, P[2], .1, .5 * ev, 2, E.lt); }
    if (o.lens) { const P = pos(head); for (const [rr, al] of [[.2, .75], [.3, .35]]) { const L2 = ascLine(B, .012, al * ev, E.lt); for (let k = 0; k <= 16; k++) { const b = k / 16 * 6.283; ascLp(L2, P[0] + Math.cos(b) * rr * .8, P[1] + Math.sin(b) * rr, P[2]); } } } },
  swarm(B, E, o, p, s, q) { const n = Math.max(8, Math.round((o.n || 28) * (q < .6 ? .55 : 1))), ev = ascEnv(p), g = ascSS(.22, .48, p) * (1 - ascSS(.6, .86, p));
    for (let i = 0; i < n; i++) { const h1 = ascR(i, 1, E.h), h2 = ascR(i, 2, E.h), th = s * (.3 + h1 * .2) + h1 * 6.283, ph = Math.acos(2 * h2 - 1), r0 = 1.35 + h1 * .3, P0 = [r0 * Math.sin(ph) * Math.cos(th), r0 * Math.cos(ph) * .6, r0 * Math.sin(ph) * Math.sin(th) * .8];
      let T; if (o.mimic) { const f = i / n, side = i % 2 ? 1 : -1; T = [-1 + f * 2, 1.05 + side * .14 * Math.sin(Math.PI * f) * (1 - f * .4), (ascR(i, 3, E.h) - .5) * .2]; } else if (o.ret) T = [(h1 - .5) * .4, (h2 - .5) * .15, 0]; else T = [1.7 + (h1 - .5) * .3, .15 + (h2 - .5) * .3, (ascR(i, 3, E.h) - .5) * .3];
      ascPt(B, P0[0] + (T[0] - P0[0]) * g, P0[1] + (T[1] - P0[1]) * g, P0[2] + (T[2] - P0[2]) * g, .11, .65 * ev * (o.ret ? 1 - g * .6 : 1), o.sp != null ? o.sp : 4, i % 3 ? E.col : E.lt); } },
  vortex(B, E, o, p, s, q) { const ev = ascEnv(p), n = Math.max(12, Math.round((o.n || 34) * (q < .6 ? .55 : 1))), C = [1.75, .12, .2], rx = .55, ry = .85;
    for (let i = 0; i < n; i++) { const u = (s * .2 + i / n) % 1, a = u * 9.5 + i * 2.4, r = 1 - u; ascPt(B, C[0] + Math.cos(a) * r * rx, C[1] + Math.sin(a) * r * ry, C[2], .16 - u * .06, Math.sin(Math.PI * Math.min(1, u * 1.3)) * .7 * ev, i % 3 ? 10 : 2, i % 2 ? E.col : E.lt); }
    for (const [rr, w, al] of [[.42, .05, .2], [.42, .012, .6], [.22, .01, .4]]) { const L = ascLine(B, w, al * ev, rr > .3 && w > .02 ? E.col : E.lt); for (let k = 0; k <= 24; k++) { const b = k / 24 * 6.283 + s * .25; ascLp(L, C[0] + Math.cos(b) * rr * rx * 1.6, C[1] + Math.sin(b) * rr * ry * 1.6, C[2]); } } },
  cage(B, E, o, p, s, q) { const ev = ascEnv(p), n = o.n || 8, rise = ascSS(0, .4, p), go = ascSS(.62, 1, p);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + s * .06, bx = Math.cos(a) * 1.3, bz = Math.sin(a) * .85, top = -.85 + 1.7 * rise, L = ascLine(B, .02, .5 * ev * (1 - go), E.col), L2 = ascLine(B, .007, .7 * ev * (1 - go), E.lt); ascLp(L, bx, -.85, bz); ascLp(L, bx, top, bz); ascLp(L2, bx, -.85, bz); ascLp(L2, bx, top, bz);
      for (let k = 0; k < (q < .6 ? 2 : 4); k++) { const f = (k + .5) / 4; ascPt(B, bx, -.85 + 1.7 * f * rise + go * .5 * ascR(i * 4 + k, 1, E.h), bz, .22, .4 * ev * (k / 4 < rise ? 1 : 0), 3, k % 2 ? E.col : E.lt); } }
    if (rise > .98) for (const yy of [-.85, .85]) { const L = ascLine(B, .012, .4 * ev * (1 - go), E.lt); for (let k = 0; k <= 24; k++) { const b = k / 24 * 6.283 + s * .06; ascLp(L, Math.cos(b) * 1.3, yy, Math.sin(b) * .85); } } },
  curtain(B, E, o, p, s, q) { const ev = ascEnv(p), n = Math.max(4, Math.round((o.n || 9) * (q < .6 ? .6 : 1)));
    for (let i = 0; i < n; i++) { const f = n === 1 ? .5 : i / (n - 1), on = ascSS(f * .3, f * .3 + .2, p), a = f * 6.283;
      const bx = o.strings ? Math.cos(a) * 1.35 : -1.4 + f * 2.8, bz = o.strings ? Math.sin(a) * .85 : -.3 + .15 * Math.sin(i * 1.7), y0 = o.strings ? -.8 : o.veil ? -.3 : .35, y1 = o.strings ? .8 : o.veil ? 1.1 : 1.35;
      for (const [w, c, al] of [[.05, i % 2 ? E.col : E.col2, .18], [.012, E.lt, .5]]) { const L = ascLine(B, w, al * ev * on, c); for (let k = 0; k <= 10; k++) { const v = k / 10, sw = o.strings ? Math.sin(Math.PI * v) * .06 * Math.sin(s * 2.2 + i) : .12 * Math.sin(v * 3 + s * .45 + i * .8); ascLp(L, bx + sw, y0 + (y1 - y0) * v, bz + (o.strings ? 0 : sw * .5)); } }
      if (q > .5) ascPt(B, bx, y1 + (o.strings ? .05 : 0), bz, .1, .55 * ev * on, o.strings ? 8 : 10, E.lt); } },
  binary(B, E, o, p, s, q) { const ev = ascEnv(p), a0 = s * .45 + E.h % 6;
    for (let k = 0; k < 2; k++) { const nt = q < .6 ? 6 : 11; for (let j = nt; j >= 0; j--) { const a = a0 + k * Math.PI - j * .085, P = [Math.cos(a) * 1.55, Math.sin(a) * .6 + .15, Math.sin(a) * .8]; ascPt(B, P[0], P[1], P[2], j ? .19 - j * .009 : .36, (j ? .55 * (1 - j / (nt + 1)) : .8) * ev, 0, j ? (k ? E.col2 : E.col) : E.lt); if (!j) ascPt(B, P[0], P[1], P[2], .3, .7 * ev, 2, k ? E.col2 : E.col);
      if (!j) for (let m = 0; m < 6; m++) { const b = m * 1.047 + s * .3 * (k ? -1 : 1); ascPt(B, P[0] + Math.cos(b) * .13, P[1] + Math.sin(b) * .13, P[2], .14, .45 * ev, 0, k ? E.col2 : E.lt); } } }
    const L = ascLine(B, .008, .3 * ev, E.lt); for (let k = 0; k <= 32; k++) { const a = k / 32 * 6.283; ascLp(L, Math.cos(a) * 1.55, Math.sin(a) * .6 + .15, Math.sin(a) * .8); } },
  eclipse(B, E, o, p, s, q) { const ev = ascEnv(p), cx = 1.9 - p * 3.8, R = .55, cz = -.4;
    for (const [rr, w, c, al] of [[R, .03, E.col, .4], [R * 1.02, .008, E.lt, .8], [R * 1.35, .01, E.col2, .3]]) { const L = ascLine(B, w, al * ev, c); for (let k = 0; k <= 28; k++) { const b = k / 28 * 6.283; ascLp(L, cx + Math.cos(b) * rr * .7, .2 + Math.sin(b) * rr, cz); } }
    for (let j = 0; j < 4; j++) { const b0 = j * 1.57 + s * .2, L = ascLine(B, .014, .55 * ev, E.lt); for (let k = 0; k <= 6; k++) { const b = b0 + k * .09; ascLp(L, cx + Math.cos(b) * R * 1.6 * .7, .2 + Math.sin(b) * R * 1.6, cz); } }
    const n = q < .6 ? 8 : 14; for (let i = 0; i < n; i++) { const b = ascR(i, 1, E.h) * 6.283 + s * .1, d = R * (1.2 + ascR(i, 2, E.h) * .8); ascPt(B, cx + Math.cos(b) * d * .7, .2 + Math.sin(b) * d, cz, .08, .5 * ev, 10, E.lt); } },
  corona(B, E, o, p, s, q) { const ev = ascEnv(p), n = Math.max(6, Math.round((o.n || 12) * (q < .6 ? .6 : 1))), rot = s * .04, cz = -.35;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rot, r0 = .55, r1 = 1.45 + ascR(i, 1, E.h) * .5, ca = Math.cos(a), sa = Math.sin(a);
      for (const [w, c, al] of [[.06, i % 2 ? E.col : E.col2, .16], [.012, E.lt, .45]]) { const L = ascLine(B, w, al * ev, c); ascLp(L, ca * r0 * 1.3, .1 + sa * r0, cz); ascLp(L, ca * r1 * 1.3, .1 + sa * r1, cz); }
      const f = (s * .1 + ascR(i, 2, E.h)) % 1, rr = r0 + (r1 - r0) * f; ascPt(B, ca * rr * 1.3, .1 + sa * rr, cz, .1, Math.sin(Math.PI * f) * .6 * ev, i % 2 ? 0 : 10, E.lt); } },
  sigil(B, E, o, p, s, q) { const ev = ascEnv(p), cy = 1.0, cz = .1, R = .5, Rn = ASC_RUNES[E.h % 24].concat(ASC_RUNES[(E.h >>> 5) % 24].map((v, i) => i % 2 ? v : 6 - v)), /* a bind-rune: two runes on one stave */ g = ascSS(.05, .45, p), dis = ascSS(.65, 1, p);
    const L = ascLine(B, .012, .5 * ev * (1 - dis), E.lt); for (let k = 0; k <= Math.round(32 * g); k++) { const b = k / 32 * 6.283 - 1.57; ascLp(L, Math.cos(b) * R, cy + Math.sin(b) * R, cz); }
    const ns = Rn.length / 4; for (let i = 0; i < ns; i++) { const gi = ascSS(.1 + i / ns * .3, .25 + i / ns * .3, p); if (gi <= 0) continue; const x1 = (Rn[i * 4] - 3) * .07, y1 = (Rn[i * 4 + 1] - 5) * .07, x2 = (Rn[i * 4 + 2] - 3) * .07, y2 = (Rn[i * 4 + 3] - 5) * .07;
      for (const [w, c, al] of [[.04, E.col, .35], [.012, E.lt, .8]]) { const L2 = ascLine(B, w, al * ev * (1 - dis), c); ascLp(L2, x1, cy + y1, cz); ascLp(L2, x1 + (x2 - x1) * gi, cy + y1 + (y2 - y1) * gi, cz); }
      if (dis > 0) for (let k = 0; k < 4; k++) { const f = (k + .5) / 4; ascPt(B, x1 + (x2 - x1) * f + (ascR(i * 4 + k, 1, E.h) - .5) * dis, cy + y1 + (y2 - y1) * f + dis * .5 * ascR(i * 4 + k, 2, E.h), cz, .08, (1 - dis) * .7 * ev + .05, 8, E.col); } } },
  seals(B, E, o, p, s, q) { const ev = ascEnv(p), C = ["#ff8a4a", "#9fe6ff", "#ffe36a", "#c9a46a", "#7aff9a"], rot = s * .05;
    for (let i = 0; i < 5; i++) { const on = ascSS(i * .1, i * .1 + .14, p) * (1 - ascSS(.8, .95, p)), a = i / 5 * 6.283 - 1.57 + rot, cx = Math.cos(a) * 1.25, cy = .1 + Math.sin(a) * .85, cz = -.2; if (on < .02) continue;
      const L = ascLine(B, .014, .6 * on * ev, C[i]); for (let k = 0; k <= 16; k++) { const b = k / 16 * 6.283; ascLp(L, cx + Math.cos(b) * .2, cy + Math.sin(b) * .2, cz); }
      const Rn = ASC_RUNES[(E.h + i * 5) % 24]; for (let j = 0; j < Rn.length; j += 4) { const L2 = ascLine(B, .01, .75 * on * ev, C[i]); ascLp(L2, cx + (Rn[j] - 3) * .022, cy + (Rn[j + 1] - 5) * .022, cz); ascLp(L2, cx + (Rn[j + 2] - 3) * .022, cy + (Rn[j + 3] - 5) * .022, cz); }
      ascPt(B, cx, cy, cz, .14, .4 * on * ev, 10, C[i]); const L3 = ascLine(B, .008, .3 * on * ev, E.lt), a2 = (i + 2) / 5 * 6.283 - 1.57 + rot; ascLp(L3, cx, cy, cz); ascLp(L3, Math.cos(a2) * 1.25, .1 + Math.sin(a2) * .85, cz); } },
  chains(B, E, o, p, s, q) { const ev = ascEnv(p), n = o.n || 3, cl = ascSS(0, .35, p), br = ascSS(.45, .7, p) * (o.reform ? 1 - ascSS(.75, .95, p) : 1);
    for (let j = 0; j < n; j++) { const xx = -.6 + j * .6, nl = q < .6 ? 10 : 16; for (let i = 0; i < nl; i++) { const f = i / nl; if (f > cl) continue; const a = f * 6.283 + s * .1 + j, d = br * (.4 + ascR(i + j * 20, 1, E.h) * .6);
        ascPt(B, xx + Math.cos(a) * .22 + d * (ascR(i, 3, E.h) - .5), Math.sin(a) * (.46 + d), Math.cos(a) * (.55 + d), .13, .75 * ev, i % 2 ? 11 : 9, i % 2 ? E.col : E.lt); } } } };
/* ---------- one ship's frame: element, moment, rarity ---------- */
function ascGen(A, s, B, q, mp) { B.n = 0; B.ln = 0; const E = A.e, R = A.r || A.e;
  if (E) { (ASC_EL[E.fam] || ASC_EL.dust)(B, E, s, q); if (mp >= 0) { const M = ASC_MOT[E.mom[0]]; if (M) M(B, E, E.mom[1], mp, s, q); } }
  if (A.rr >= 1 && R) { const C = E || R, n = ascN(20, q); for (let i = 0; i < n; i++) { const ph = (s / 1.9 + i / n) % 1, hh = ascR(i, 5, C.h); ascPt(B, -1.02 - ph * 1.15, (hh - .5) * .16 + Math.sin(s * 1.1 + i) * .035, (ascR(i, 6, C.h) - .5) * .3, i % 2 ? .14 : .11, (1 - ph) * .7, i % 2 ? (C.sp === 8 ? 10 : C.sp) : 2, i % 3 ? C.col : C.lt); } }
  if (A.rr >= 3 && R) { const n = 11, t1 = (s % 18) / 18, dr = ascSS(0, .5, t1) * (n - 1), fo = 1 - ascSS(.88, 1, t1), P = [], sw = Math.sin(s * .05) * .06; /* an arch of stars over the hull, traced star to star */
    for (let i = 0; i < n; i++) { const a = Math.PI * (.08 + .84 * i / (n - 1)) + sw, rr = 1.05 + (ascR(i, 7, R.h) - .5) * .28; P.push([-Math.cos(a) * rr * 1.25, .25 + Math.sin(a) * rr * .8, -.25 + (ascR(i, 8, R.h) - .5) * .2]); ascPt(B, P[i][0], P[i][1], P[i][2], i % 3 ? .1 : .16, .62 + .12 * Math.sin(s * .35 + i * 1.3), 2, i % 2 ? R.col2 : R.col); }
    for (let i = 0; i < n - 1 && i < dr; i++) { const j = i + 1, f = Math.min(1, dr - i), L = ascLine(B, .008, .45 * fo, i % 2 ? R.col2 : R.col); ascLp(L, P[i][0], P[i][1], P[i][2]); ascLp(L, P[i][0] + (P[j][0] - P[i][0]) * f, P[i][1] + (P[j][1] - P[i][1]) * f, P[i][2] + (P[j][2] - P[i][2]) * f); } } }
/* the signature moment's phase: about every 20 s, from t0 (first moment 2.5 s after the ship is first drawn) */
function ascMp(A, s, t0) { if (!A.e) return -1; if (ASC.fixP != null) return ASC.fixP; const D = A.e.mom[1].d || 7.5, m = ((s - t0 + 17.5) % 20 + 20) % 20; return m < D ? m / D : -1; }

/* ---------- 2D: battle and the hero ---------- */
function ascRing2(ctx, cv, cx, cy, Rr, flat, ang, tilt, al, pass) { ctx.save(); if (pass !== 2) { ctx.beginPath(); if (pass === 0) ctx.rect(cx - Rr * 1.3, cy - Rr * 1.3, Rr * 2.6, Rr * 1.3); else ctx.rect(cx - Rr * 1.3, cy, Rr * 2.6, Rr * 1.3); ctx.clip(); }
  ctx.translate(cx, cy); if (tilt) ctx.rotate(tilt); ctx.scale(1, flat); ctx.rotate(ang); ctx.globalAlpha = al; ctx.drawImage(cv, -Rr, -Rr, Rr * 2, Rr * 2); ctx.restore(); }
/* pass 0 behind the hull (z <= 0 and the far half of the rings), 1 in front, 2 everything (the hero's canvas lies over the art) */
function ascDraw2(ctx, A, B, cx, cy, L, face, K, pass, fade, s, d, zk) { zk = zk || 1; let ns = 0, nl = 0; ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (A.r) { ascRing2(ctx, ascRing(A.r.k, 1), cx, cy, L * 1.32, .3, s * .1 * face, 0, .78 * fade, pass); ns++; if (A.rr >= 2) { ascRing2(ctx, ascRing(A.r.k, 2), cx, cy - L * .04, L * 1.06, .46, -s * .14 * face, -.12 * face, .6 * fade, pass); ns++; } }
  for (let i = 0; i < B.n; i++) { const o = B.p[i]; if (pass !== 2 && (o[2] > 0) !== (pass === 1)) continue; const z = Math.max(2, o[3] * L * zk), X = cx + face * o[0] * L, Y = cy - o[1] * L + o[2] * L * K; ctx.globalAlpha = Math.min(1, o[4] * fade); ctx.drawImage(ascSpr(o[5], o[6]), X - z / 2, Y - z / 2, z, z); ns++; }
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (let i = 0; i < B.ln; i++) { const o = B.l[i]; if (o.k < 2) continue; if (pass !== 2 && (o.z > 0) !== (pass === 1)) continue; ctx.globalAlpha = Math.min(1, o.a * fade); ctx.strokeStyle = o.c; ctx.lineWidth = Math.max(d, o.w * L * (zk > 1 ? 1.25 : 1)); ctx.beginPath();
    for (let k = 0; k < o.k; k++) { const X = cx + face * o.p[k * 3] * L, Y = cy - o.p[k * 3 + 1] * L + o.p[k * 3 + 2] * L * K; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); nl++; }
  ctx.restore(); return ns + nl; }
/* battle: called twice per flagship, behind the hull and in front of it; the frame's particles are made once */
function ascBat(ctx, e, x, y, L0, d, fade, face, pass, lo) { if (ASC.off || !e.look || !e.look.A) return; const A = e.look.A, t0 = performance.now(), s = ascNow();
  if (pass === 0) { if (e.ascT0 == null) e.ascT0 = s; const q = ascBaseQ() * (e.look.lite ? .5 : 1) * (lo ? .45 : 1); e.ascB = e.ascB || ascBuf(); ascGen(A, s, e.ascB, q, ascMp(A, s, e.ascT0)); }
  if (!e.ascB) return; const n = ascDraw2(ctx, A, e.ascB, x, y, L0, face, .34, pass, fade, s, d, 1.7), ms = performance.now() - t0;
  const S0 = ASC.stat; if (pass === 0) { S0.spr = 0; S0.ln = 0; } S0.spr += n; S0.ln = e.ascB.ln; S0.ms = pass === 0 ? ms : S0.ms + ms; S0.n++;
  if (pass === 1) { ASC.ema = ASC.ema * .95 + S0.ms * .05; if (ASC.ema > 2.2 && ASC.gov > .35) { ASC.gov = Math.max(.35, ASC.gov * .85); ASC.ema = 1.4; } else if (ASC.ema < .5 && ASC.gov < 1) ASC.gov = Math.min(1, ASC.gov * 1.02); } }
/* the hero on the Flagship tab and the Set Book previews */
function ascHero(x, L, cx, cy, R, cv) { if (ASC.off || !L || !L.A) return; const s = ascNow(); if (cv.ascT0 == null || cv.ascK !== L.A.key) { cv.ascT0 = s; cv.ascK = L.A.key; } cv.ascB = cv.ascB || ascBuf();
  ascGen(L.A, s, cv.ascB, Math.max(.6, ascBaseQ()), ascMp(L.A, s, cv.ascT0)); ascDraw2(x, L.A, cv.ascB, cx, cy, R * .78, 1, .3, 2, 1, s, 1, 1.35); }

/* ---------- the galaxy map: one point cloud (a white sprite atlas tinted per point) and the rings as flat textured discs ---------- */
let ASC_ATLAS = null, ASC_RGEO = null;
function ascAtlas() { if (ASC_ATLAS) return ASC_ATLAS; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); for (let t = 0; t < 12; t++) x.drawImage(ascSpr(t, "#ffffff"), (t % 4) * 64, (t >> 2) * 64);
  ASC_ATLAS = new TH.CanvasTexture(c); return ASC_ATLAS; }
function ascRingTex(k, v) { const key = k + ":" + v; let t = ASC.tex.get(key); if (!t) { t = new TH.CanvasTexture(ascRing(k, v)); ASC.tex.set(key, t); } return t; }
const ASC_COL3 = new Map(); const ascC3 = hex => { let c = ASC_COL3.get(hex); if (!c) { c = new TH.Color(hex); ASC_COL3.set(hex, c); } return c; };
function ascMapAdd(grp, eng, slots, G1, look) { const A = look.A, s0 = slots.find(q => q.k === "flagship"); if (!A || !s0 || !eng) return; const lite = !!look.lite, cap = lite ? 110 : 240, g = new TH.BufferGeometry(), At = (n, k) => new TH.BufferAttribute(new Float32Array(n * k), k).setUsage(TH.DynamicDrawUsage);
  g.setAttribute("position", At(cap, 3)); g.setAttribute("aCol", At(cap, 4)); g.setAttribute("aSize", At(cap, 1)); g.setAttribute("aTi", At(cap, 1));
  const mat = new TH.ShaderMaterial({ uniforms: { map: { value: ascAtlas() }, uScale: { value: 500 } }, transparent: true, depthWrite: false, blending: TH.AdditiveBlending,
    vertexShader: "attribute vec4 aCol; attribute float aSize; attribute float aTi; uniform float uScale; varying vec4 vC; varying float vT; void main(){ vC = aCol; vT = aTi; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(aSize * uScale / -mv.z, 0.0, 128.0); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform sampler2D map; varying vec4 vC; varying float vT; void main(){ vec2 cell = vec2(mod(vT, 4.0), floor(vT / 4.0)); vec2 uv = vec2((cell.x + gl_PointCoord.x) / 4.0, 1.0 - (cell.y + gl_PointCoord.y) / 4.0); vec4 t = texture2D(map, uv); float a = vC.a * t.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb * t.rgb, a); }" });
  const P = new TH.Points(g, mat); P.frustumCulled = false; P.renderOrder = 13; const rings = [];
  if (A.r) for (const v of A.rr >= 2 ? [1, 2] : [1]) { if (!ASC_RGEO) { ASC_RGEO = new TH.PlaneGeometry(2, 2); ASC_RGEO.rotateX(-Math.PI / 2); } const m = new TH.Mesh(ASC_RGEO, new TH.MeshBasicMaterial({ map: ascRingTex(A.r.k, v), transparent: true, opacity: v === 2 ? .6 : .8, blending: TH.AdditiveBlending, depthWrite: false, side: TH.DoubleSide, toneMapped: false }));
    m.frustumCulled = false; m.renderOrder = 13; m.matrixAutoUpdate = false; m.rotation.order = "YXZ"; rings.push([m, v]); eng.add(m); }
  eng.add(P); const B = ascBuf(), Lm = (G1.len || 1) * .5, t0 = ascNow() - (s0.i || 0) * 3.7; let last = -1;
  const upd = () => { const s = ascNow(); if (s - last < .012) return; last = s; const fk = (grp.userData.fz || 1) * FLAG_K, c = Math.cos(s0.ry || 0), sn = Math.sin(s0.ry || 0), q = Math.max(.3, ascBaseQ()) * (lite ? .45 : .8);
    P.material.uniforms.uScale.value = eng.material.uniforms.uScale.value; ascGen(A, s, B, q, ascMp(A, s, t0)); const pa = g.attributes; let n = 0; const k = Lm * fk;
    const put = (x, y, z, sz, a, ti, col) => { if (n >= cap) return; const X = z * k, Z = x * k; pa.position.setXYZ(n, (s0.px || 0) + X * c + Z * sn, (s0.py || 0) + y * k, (s0.pz || 0) - X * sn + Z * c); const C = ascC3(col); pa.aCol.setXYZW(n, C.r, C.g, C.b, s0.dead ? 0 : Math.min(1, a)); pa.aSize.setX(n, sz * k * 2.2); pa.aTi.setX(n, ti); n++; };
    for (let i = 0; i < B.n; i++) { const o = B.p[i]; put(o[0], o[1], o[2], o[3], o[4], o[5], o[6]); }
    for (let i = 0; i < B.ln; i++) { const o = B.l[i], pv = i ? B.l[i - 1] : null; if (pv && pv.k === o.k && pv.p[0] === o.p[0] && pv.p[1] === o.p[1] && pv.p[2] === o.p[2]) continue; /* the same path drawn wide and fine: once on the map */ for (let j = 1; j < o.k && n < cap; j++) { const a = o.p, i0 = (j - 1) * 3, i1 = j * 3, dl = Math.hypot(a[i1] - a[i0], a[i1 + 1] - a[i0 + 1], a[i1 + 2] - a[i0 + 2]), m = Math.min(5, Math.max(1, Math.round(dl / .13)));
      for (let u = 0; u < m; u++) { const f = u / m; put(a[i0] + (a[i1] - a[i0]) * f, a[i0 + 1] + (a[i1 + 1] - a[i0 + 1]) * f, a[i0 + 2] + (a[i1 + 2] - a[i0 + 2]) * f, Math.max(.05, o.w * 2.4), o.a * .8, 2, o.c); } } }
    g.setDrawRange(0, n); pa.position.needsUpdate = pa.aCol.needsUpdate = pa.aSize.needsUpdate = pa.aTi.needsUpdate = true; ASC.mapN = n;
    for (const [m, v] of rings) { m.position.set(s0.px || 0, (s0.py || 0) + (v === 2 ? .04 : 0) * k, s0.pz || 0); m.rotation.set(v === 2 ? .22 : 0, (s0.ry || 0) + s * (v === 2 ? -.14 : .1), 0); m.scale.setScalar(k * (v === 2 ? 1.06 : 1.32)); m.updateMatrix(); m.matrixWorld.multiplyMatrices(eng.matrixWorld, m.matrix); } };
  P.onBeforeRender = upd; P.userData.ascRings = rings; grp.userData.asc = P; }
function ascMapFree(grp) { const P = grp && grp.userData.asc; if (!P) return; try { P.geometry.dispose(); P.material.dispose(); for (const [m] of P.userData.ascRings || []) m.material.dispose(); } catch (e) {} grp.userData.asc = null; }
{ const d0 = disposeFleet; disposeFleet = function (grp) { try { ascMapFree(grp); } catch (e) {} return d0.apply(this, arguments); }; }

/* ---------- looks: codes carry the mix, "<set><tier><flags>~<aura>.<motes>.<element>.<ring>.<rarity>" ---------- */
{ const lf0 = lookFromCode; lookFromCode = function (c) { c = String(c || ""); let o = ASC.lc.get(c); if (o === undefined) { const i = c.indexOf("~"), base = i < 0 ? c : c.slice(0, i); o = lf0(base); if (o) try { ascAttach(o, i < 0 ? null : c.slice(i + 1)); } catch (e) {} if (ASC.lc.size > 300) ASC.lc.clear(); ASC.lc.set(c, o); }
  return o ? Object.assign({}, o) : o; }; }
function ascAttach(o, x) { if (x == null) { if (o.t >= 3 && BSET[o.s] && fsSetMax(o.s) >= 8) o.A = ascMake(o.s, o.s, o.c ? 3 : o.x ? 2 : 0); return; }
  const [a, m, e, r, rr] = x.split("."); if (a === "-") o.noA = 1; else if (a && FS_LOOK[a]) { const h = parseInt(FS_LOOK[a][0].slice(1), 16); o.ac = h; o.ar = `rgba(${h >> 16},${h >> 8 & 255},${h & 255},1)`; }
  if (m && FS_LOOK[m]) { const h = parseInt(FS_LOOK[m][0].slice(1), 16); o.mc = h; o.mr = `rgba(${h >> 16},${h >> 8 & 255},${h & 255},1)`; }
  const A = ascMake(BSET[e] ? e : null, BSET[r] ? r : null, Math.max(0, Math.min(3, +rr || 0))); if (A) o.A = A; }
/* other commanders: their published mix (tech.fsx) with the look, drawn lighter */
{ const u0 = uidLook; uidLook = function (u) { try { if (u && u !== G.me) { const p = G.players[u]; if (p && p.tech && p.tech.fsl && p.tech.fsx) { const L = lookFromCode(p.tech.fsl + "~" + p.tech.fsx); if (L) { L.lite = 1; return L; } } } } catch (e) {} const L = u0.apply(this, arguments); if (L && u && u !== G.me) L.lite = 1; return L; }; }
/* the motes and the aura in their own colours */
{ const b0 = bsLookBat; bsLookBat = function (ctx, lk) { if (lk && lk.mr) arguments[1] = lk.__m || (lk.__m = Object.assign({}, lk, { rgba: lk.mr })); return b0.apply(this, arguments); }; }
{ const h0 = bsLookHero; bsLookHero = function (x, L) { if (L && L.mr) arguments[1] = Object.assign({}, L, { rgba: L.mr }); return h0.apply(this, arguments); }; }
{ const m0 = bsLookMap; bsLookMap = function (pts, s, G1, look) { if (look && look.mc != null) arguments[3] = Object.assign({}, look, { col: look.mc }); return m0.apply(this, arguments); }; }

/* ---------- unlocks: the most different pieces of a set ever held, and the best full set's rarity ---------- */
let ASC_UL_T = 0;
function ascUnl(force) { if (!S) return {}; const ul = S.fsUl && typeof S.fsUl === "object" ? S.fsUl : (S.fsUl = {}); if (!force && performance.now() - ASC_UL_T < 4000) return ul; ASC_UL_T = performance.now();
  try { const f = fsOf(), by = {}; for (const it of f.inv.concat((() => { try { return xcVault().items || []; } catch (e) { return []; } })())) { if (!it || !it.set || !FS_SETS[it.set] || !it.s) continue; const b = by[it.set] || (by[it.set] = {}); b[it.s] = Math.max(b[it.s] || 0, it.t | 0); }
    let ch = 0; for (const k in by) { const sl = Object.values(by[k]), n = sl.length, mn = n >= 8 ? Math.min(...sl) : 0, r = mn >= 8 ? 3 : mn >= 6 ? 2 : mn >= 5 ? 1 : 0, o = ul[k] || [0, 0];
      if (n > o[0] || r > o[1]) { ul[k] = [Math.max(n, o[0]), Math.max(r, o[1])]; ch = 1; } } if (ch) dirty(); } catch (e) {} return ul; }
const ASC_SLOTS = [["g", "Glow", 2], ["a", "Aura", 4], ["m", "Motes", 6], ["e", "Element", 8], ["r", "Glyph ring", 8]];
function ascCan(slot, k, ul, worn) { const need = ASC_SLOTS.find(x => x[0] === slot)[2]; if (!FS_LOOK[k] || !FS_SETS[k]) return false; if ("mer".includes(slot) && !BSET[k]) return false; const mx = fsSetMax(k);
  if (slot === "a" && mx <= 4) return false; if ("er".includes(slot) && mx < 8) return false; return Math.max((ul[k] || [0])[0], worn[k] || 0) >= Math.min(need, mx); }
/* the worn rarity of a full set: 3 all Celestial, 2 all Mythic+, 1 all Legendary+ */
function ascWornR(f, k) { const T = fsEquipped(f).filter(x => x.set === k || x.pr).map(x => x.t | 0); if (T.length < 8) return 0; const mn = Math.min(...T); return mn >= 8 ? 3 : mn >= 6 ? 2 : mn >= 5 ? 1 : 0; }
/* my look with the mix applied (the Prism and Auto give the base) */
function ascMixLook(f, r) { if (!f || !f.inv || !S) return r; const M = S.fsMix && typeof S.fsMix === "object" ? S.fsMix : {}, c = fsSetCounts(fsEquipped(f)), ul = ascUnl(), pick = sl => { const v = M[sl]; if (v === "-") return "-"; return v && ascCan(sl, v, ul, c) ? v : null; };
  let full = null; if (r && BSET[r.s] && (c[r.s] || 0) >= 8) full = r.s; else for (const k in c) if (BSET[k] && c[k] >= 8 && fsSetMax(k) >= 8) { full = k; break; }
  const g = pick("g"), a = pick("a"), m = pick("m"), e = pick("e"), rg = pick("r");
  const aS = a === "-" ? "-" : a || (r && r.t >= 2 ? r.s : ""), mS = m === "-" ? "" : m || (r && r.fl && r.fl.includes("m") ? r.s : ""), eS = e === "-" ? "" : e || full || "", rS = rg === "-" ? "" : rg || full || "";
  const rr = !rS ? 0 : rS === full ? Math.max(ascWornR(f, full), rg ? (ul[rS] || [0, 0])[1] : 0) : (ul[rS] || [0, 0])[1];
  if (!r && !g && !(a && a !== "-") && !mS && !eS && !rS) return r; const o = r ? Object.assign({}, r) : { s: g || (a && a !== "-" ? a : "") || mS || eS || rS, n: 0, t: 1 }; if (!FS_LOOK[o.s]) return r;
  if (g) o.s = g; if (a && a !== "-" && o.t < 2) o.t = 2; const xc = (r && r.fl ? r.fl.replace(/[^xc]/g, "") : "");
  o.fl = (mS ? "m" : "") + xc + "~" + [aS === "-" ? "-" : aS === o.s ? "" : aS, mS, eS, rS, rr].join("."); return o; }
{ const l0 = fsLookOf; fsLookOf = function (f) { const r = l0.apply(this, arguments); try { return f && f.inv ? ascMixLook(f, r) : r; } catch (e) { return r; } }; }
const ascPub = i => { const c = fsLookCode(fsLookOf(fsOf())) || "", j = c.indexOf("~"); return i ? (j < 0 ? "" : c.slice(j + 1)) : (j < 0 ? c : c.slice(0, j)); };

/* ---------- the Flagship tab's look card: mix and match ---------- */
function ascMixHTML(f) { if (!S || !fsBuilt()) return ""; const ul = ascUnl(true), c = fsSetCounts(fsEquipped(f)), M = S.fsMix || {}, all = Object.keys(FS_LOOK).filter(k => FS_SETS[k]);
  const rows = ASC_SLOTS.map(([sl, nm, need]) => { const ks = all.filter(k => ascCan(sl, k, ul, c)).sort((a, b) => FS_SETS[a][0].localeCompare(FS_SETS[b][0])), cur = M[sl] && (M[sl] === "-" || ks.includes(M[sl])) ? M[sl] : "";
    const chip = (k, lab, sub, col) => `<button class="${cur === k ? "on" : ""}" data-act="ascMix" data-s="${sl}" data-k="${k}"${col ? ` style="--c:${col}"` : ""}>${col ? "<i></i>" : ""}${esc(lab)}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
    return `<div class="ascrow"><b>${nm}<small>${need === 8 ? "full set" : need + " pieces"}</small></b><div>${chip("", "Auto")}${sl !== "g" ? chip("-", "Off") : ""}${ks.map(k => chip(k, FS_SETS[k][0], sl === "e" ? ASC_FAMN[ASC_FAM[k] || "dust"] : "", FS_LOOK[k][0])).join("")}${ks.length ? "" : `<em>Hold ${need} different pieces of a set to unlock it here</em>`}</div></div>`; }).join("");
  const L = lookFromCode(fsLookCode(fsLookOf(f))), A = L && L.A, rn = ["", "spark trail", "spark trail and a second glyph ring", "spark trail, second ring and a constellation halo"];
  const st = A ? `<p class="ascst"><b>Ascended</b> ${A.e ? `${esc(ASC_FAMN[A.e.fam])} of ${esc(A.e.n)}${A.e.hand ? ` · <em>${esc(A.e.mom[2])}</em>` : ""}` : ""}${A.r ? ` · ${esc(A.r.n)} glyph ring` : ""}${A.rr ? ` · ${rn[A.rr]}` : ""}</p>` : `<p class="ascst">Wear a full 8-piece set to <b>Ascend</b>: an element, a glyph ring and a signature moment of its own; all Legendary+ adds a spark trail, Mythic+ a second ring, all Celestial a constellation halo.</p>`;
  return `<div class="ascmx"><div class="bshdr"><h2 class="sec">Flagship look</h2><button class="btn ghost sm" data-act="bsBook">Open the Set Book</button></div>${st}<p class="note">Mix and match: take each layer from any set you have unlocked (pieces ever held). Auto follows the set you wear. Other commanders see your mix.</p>${rows}${Object.keys(M).length ? `<button class="btn ghost sm" data-act="ascMix" data-s="*" data-k="">All back to Auto</button>` : ""}</div>`; }
setTimeout(() => Object.assign(ACT, { ascMix: d => { if (!S) return; const M = S.fsMix = S.fsMix && typeof S.fsMix === "object" ? S.fsMix : {}; if (d.s === "*") S.fsMix = {}; else if (!d.k) delete M[d.s]; else M[d.s] = d.k;
  if (sheet) sheet.lkPrev = null; ASC.lc.clear(); dirty(); try { fsBump(); } catch (e) {} try { syncPlayer(); } catch (e) {} renderSheet(); } }), 0);
(() => { const st = document.createElement("style"); st.textContent = `.ascmx{margin:14px 0 6px}.ascmx .ascst{margin:4px 0 6px;font-size:12.5px;color:#cfe2f0}.ascmx .ascst b{color:#ffe9a8;letter-spacing:.04em}.ascmx .ascst em{color:#9fd4ff;font-style:normal}
.ascrow{display:flex;gap:8px;align-items:flex-start;margin:6px 0}.ascrow>b{flex:none;width:74px;font:600 12.5px Oxanium,sans-serif;color:#e8f4ff;padding-top:6px}.ascrow>b small{display:block;font:500 10.5px system-ui,sans-serif;color:#8fa6b8}
.ascrow>div{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.ascrow>div::-webkit-scrollbar{display:none}.ascrow em{font-size:11.5px;color:#8fa6b8;padding-top:6px;white-space:nowrap}
.ascrow button{flex:none;display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;border:1px solid rgba(159,212,255,.25);background:rgba(159,212,255,.06);color:#dbe9f5;font:600 12px Oxanium,sans-serif;cursor:pointer;white-space:nowrap}
.ascrow button small{font:500 10px system-ui,sans-serif;color:#9fb4c4;margin-left:2px}.ascrow button i{width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 6px var(--c)}
.ascrow button.on{background:rgba(255,233,168,.16);border-color:#ffe9a8;color:#fff}`; document.head.appendChild(st); })();
