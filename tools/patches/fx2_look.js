/* ---------- v1319 FACTION SETS: THE LOCK, THE LOOKS, THE FINDS; SHARED SETS TAKE THE WEARER'S FACTION (needs fx1_sets.js, st1_setfx.js,
   sg1_sig.js, ib2_look.js, rt2_tier.js).
   (1) Faction-locked sets: only the faction a set belongs to counts it. Your flagship leaves another faction's pieces out of its stats, set
       counts, look and effects (fsTotals / fsSetCounts), the Locker refuses to equip them, the Set Book shows other factions' sets
       locked ("Solar Dominion only") under the "Faction" tab, the Exchange tags them. The server binds them to the faction (fx_v1.sql).
       Each has a hull element of its own (12 sets, 12 different families) and a signature motif drawn from its faction: the Ironborn
       armour plates with white and blue stripes (bulwark), the golden sun (sun), knife-flat blades and the listening eye (veil), living
       vines, jade crystal and bone (grove), three steps each, with their own slow sounds.
   (2) Shared sets adapt to the wearer's faction: any set that is not a faction set tints its hull effect, motes and trims toward the
       wearer's faction accent (a blend of about a quarter; the set's colours stay dominant): your flagship by your faction, other
       commanders' by the faction they publish (sfxMine / sfxOfU feed battle, the Locker and the map).
   (3) Creed resonance: a shared set whose element matches your faction's creed (Void smoke, holo glyphs and gravity lens: the Veil of
       the Nyx; flames, magma, gold lattice and star-dust: the Ascendant Dominion; sparks, frost and the navy's tide: the Ironborn Union;
       bio-light, crystal and sand: the Keepers of the Verdant) adds "+Creed resonance: +2% <stat>" to its full set: Terran hull, Solar
       research time, Nyx attack, Verdant gathering. Shown on the full-set box (Set Book, flagship set panel, inspect, hunt board). ---------- */
const FX = { src: {}, tint: new Map(), d: new Map() };
const fxFacOf = k => (BSET[k] && BSET[k].fx) || null;
const fxFacN = f => (FACTIONS[f] || {}).n || f;
const fxOk = k => { const f = fxFacOf(k); if (!f) return true; try { return f === facOf(); } catch (e) { return true; } };
const fxSetFor = (fac, step) => (FX_SETS[fac] || FX_SETS.terran)[step - 1];
/* ---------- the lock ---------- */
{ const c0 = fsSetCounts; fsSetCounts = function (items) { const c = c0.apply(this, arguments); try { if (rtMine(items)) for (const k in c) if (!fxOk(k)) delete c[k]; } catch (e) {} return c; }; }
{ const t0 = fsTotals; fsTotals = function (f, eq) { let me = null; try { me = S ? fsOf() : null; } catch (e) {} if (!me || (f && f !== me)) return t0.apply(this, arguments);
    let use = eq; try { const all = eq || fsEquipped(me), ok = all.filter(it => !it || !it.set || fxOk(it.set)); if (ok.length !== all.length) use = ok; } catch (e) {}
    return fxRes(t0.call(this, f, use)); }; }
/* ---------- creed resonance ---------- */
const FX_CREED = { smoke: "nyx", holo: "nyx", lens: "nyx", flame: "solar", magma: "solar", lattice: "solar", dust: "solar", arc: "terran", frost: "terran", tide: "terran", spore: "verdant", shard: "verdant", sand: "verdant" };
const FX_RES = { terran: ["hul", "Ironborn"], solar: ["rsch", "Ascendant"], nyx: ["atk", "Veil"], verdant: ["gath", "Keepers'"] };
const fxCreed = k => { if (!BSET[k] || BSET[k].fx) return null; try { return FX_CREED[sfxFamOf(k)] || null; } catch (e) { return null; } };
const fxResOn = k => { try { return fxCreed(k) === facOf(); } catch (e) { return false; } };
function fxRes(r) { try { if (!r || !r.sets || r.__fx) return r; r.__fx = 1; let ch = 0;
    for (const k in r.sets) if (r.sets[k] >= 8 && fxResOn(k)) { const a = FX_RES[facOf()][0]; r.raw[a] = (r.raw[a] || 0) + 2; ch = 1; }
    if (ch) for (const k in FS_CAP) r.cap[k] = Math.min(FS_CAP[k], +(r.raw[k] || 0).toFixed(2)); } catch (e) {} return r; }
/* ---------- the faction tint on shared sets ---------- */
function fxTintA(A, fac) { if (!A || !FACTIONS[fac] || !BSET[A.k] || BSET[A.k].fx) return A; const key = A.k + "|" + fac; let o = FX.tint.get(key); if (o) return o;
  const acc = ascRGB(FACTIONS[fac].acc), m = (h, k) => ascMix(ascRGB(h), acc, k), col = m(A.col, .26), c1 = m(A.c1, .2), c2 = m(A.c2, .3), c3 = m(A.c3, .18);
  o = Object.assign({}, A, { col, c1, c2, c3, v1: sfxV3(c1), v2: sfxV3(c2), v3: sfxV3(c3), fxf: fac }); FX.tint.set(key, o); return o; }
function fxTintD(D, fac, dl) { if (!D || D.fxf || !D.a || !FACTIONS[fac]) return D; const a = fxTintA(D.a, fac), b = D.b ? fxTintA(D.b, fac) : null; if (a === D.a && b === D.b) return D;
  const key = D.key + "|" + fac + "|" + (dl | 0); let o = FX.d.get(key); if (o && o.__src === D) return o; if (FX.d.size > 40) FX.d.clear();
  o = Object.assign({}, D, { a, b, key: D.key + "f" + fac, fxf: fac, sgDl: dl | 0, __src: D }); FX.d.set(key, o); return o; }
{ const m0 = sfxMine; sfxMine = function () { const D = m0.apply(this, arguments); try { if (!D || D === STFX.force) return D; let dl = 0; try { dl = sgDepthMine(); } catch (e) {} return fxTintD(D, facOf(), dl); } catch (e) { return D; } }; }
{ const u0 = sfxOfU; sfxOfU = function (u, L) { const D = u0.apply(this, arguments); try { if (!D || D.fxf || !u || u === G.me || D === STFX.force) return D; const p = G.players && G.players[u]; return p && FACTIONS[p.fac] ? fxTintD(D, p.fac, D.sgDl) : D; } catch (e) { return D; } }; }
/* sgInfo reads Depth-forged from D.sgDl for any look that is not STFX.mine: a tinted copy of mine carries it */

/* ---------- the faction sets' looks ---------- */
Object.assign(SFX_FAMK, { fxtera: "arc", fxterb: "frost", fxterc: "tide", fxsola: "dust", fxsolb: "flame", fxsolc: "lattice", fxnyxa: "smoke", fxnyxb: "holo", fxnyxc: "lens", fxvera: "sand", fxverb: "shard", fxverc: "spore" });
if (typeof ASC_FAM !== "undefined") Object.assign(ASC_FAM, { fxtera: "arc", fxterb: "frost", fxterc: "tide", fxsola: "dust", fxsolb: "ember", fxsolc: "lattice", fxnyxa: "smoke", fxnyxb: "arc", fxnyxc: "lens", fxvera: "spore", fxverb: "shard", fxverc: "spore" });
Object.assign(SG_NAME, { bulwark: "Ironborn plating", sun: "The golden sun", veil: "The Veil", grove: "The living grove" });
Object.assign(SG_DEF, { fxtera: ["bulwark", "plates", 0], fxterb: ["bulwark", "circuit", 1], fxterc: ["bulwark", "plates", 2],
  fxsola: ["sun", "", 0], fxsolb: ["sun", "scorch", 1], fxsolc: ["sun", "circuit", 2],
  fxnyxa: ["veil", "", 0], fxnyxb: ["veil", "circuit", 1], fxnyxc: ["veil", "veins", 2],
  fxvera: ["grove", "veins", 0], fxverb: ["grove", "plates", 1], fxverc: ["grove", "veins", 2] });
SG.sig.clear(); STFX.set.clear();
const fxPat = (g, hex) => sgPat(hex, g);
function fxFill(g, hex, edge, al, path, ew) { const c = g.c; c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, al * g.k); c.fillStyle = fxPat(g, hex); c.beginPath(); path(c); c.fill();
  c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(edge); c.lineWidth = g.lw(ew || 1); c.globalAlpha = Math.min(1, al * .8 * g.k); c.beginPath(); path(c); c.stroke(); }
function fxStroke(g, col, w, al, pts) { const c = g.c; c.strokeStyle = sgRgba(col); c.lineWidth = g.lw(w); c.globalAlpha = Math.min(1, al * g.k); c.beginPath(); pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }

/* ---------- bulwark: the Ironborn's armour plates, gunmetal striped white and blue (0 plates riding the flanks, 1 a vanguard chevron
   ahead of the bow and the blue drive wake, 2 a wall of hexagonal plates round the ship, the wake and the Union's stripes) ---------- */
SG.K.bulwark = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v, steel = ascMix(ascRGB("#6c7680"), ascRGB(G2.col), .25), blue = "#3f7cff", white = "#e8f2ff";
  const plate = (x, y, w, h, rot, al, hexp) => { c.save(); c.translate(x, y); c.rotate(rot);
    const path = hexp ? q => { for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283 + .52; k ? q.lineTo(Math.cos(a) * w, Math.sin(a) * h) : q.moveTo(Math.cos(a) * w, Math.sin(a) * h); } q.closePath(); }
      : q => { q.moveTo(-w, -h); q.lineTo(w * .8, -h); q.lineTo(w, 0); q.lineTo(w * .8, h); q.lineTo(-w, h); q.lineTo(-w * .8, 0); q.closePath(); };
    fxFill(g, steel, G2.c3, al, path, 1); fxStroke(g, white, 1.6, al * .85, [[-w * .62, -h * .42], [w * .62, -h * .42]]); fxStroke(g, blue, 2.2, al * .9, [[-w * .62, h * .05], [w * .62, h * .05]]);
    c.restore(); };
  const wake = () => { const n = g.N(10); for (const y0 of v === 2 ? [-.14, 0, .14] : [-.09, .09]) for (let i = 0; i < n; i++) { const ph = (s * .22 + i / n + y0 * 3) % 1, x = -.86 - ph * (v === 2 ? 1.1 : .85);
      g.spr(i % 3 ? 5 : 1, i % 2 ? G2.c2 : "#55d6e8", x, y0 + Math.sin(s * .7 + i) * .012 * ph, .085 * (1 - ph * .55), (1 - ph) * .75); } g.glow("#3f7cff", -.86, 0, .32, .26, .4); };
  if (v === 0) { const n = 6; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .06, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.12, y = z * .34 - .03, k = .78 + .22 * Math.abs(z);
      plate(x, y, .13 * k, .055 * k, Math.cos(an) * .25, z > 0 ? .88 : .5, false); const sp = .5 + .5 * Math.sin(s * 1.1 + i * 2.1); if (sp > .8) g.spr(2, "#bfe6ff", x + .1 * k, y, .05, (sp - .8) * 3); } return; }
  if (lay === 0) wake();
  if (v === 1) { if (lay !== 1) return; const P = [[1.18, 0], [1.02, -.17], [1.02, .17], [.86, -.33], [.86, .33]];
    P.forEach(([x, y], i) => { const b = Math.sin(s * .35 + i) * .012, al = .82 + .18 * g.st.atk; plate(x, y + b, .085, .045, y * -1.2, al, false); });
    g.glow("#55d6e8", 1.05, 0, .5, .4, .18 + .25 * g.st.atk); return; }
  const n = 10; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .04, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.24, y = z * .44 - .04, fr = Math.max(0, Math.cos(an));
    plate(x, y, .095, .07, an * .1, (z > 0 ? .85 : .48) * (1 + .2 * g.st.atk * fr), true); if (g.st.atk > .1 && fr > .6) g.glow(G2.c2, x, y, .2, .18, .35 * g.st.atk); }
  if (lay === 1) { const y = -.5, al = .7; fxStroke(g, white, 1.8, al, [[-.5, y], [.5, y]]); fxStroke(g, blue, 2.6, al, [[-.44, y + .035], [.44, y + .035]]); for (const x of [-.5, .5]) g.spr(2, "#bfe6ff", x, y + .015, .05, .6 + .3 * Math.sin(s + x)); } };

/* ---------- sun: the Dominion's golden sun behind the ship (0 a ring and its rays, 1 amber reactors circling the hull, 2 the full corona
   with a crown of gold spires) ---------- */
SG.K.sun = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v, cx = -.12, cy = -.06, R = .6 + v * .09, gold = "#ffc94a", deep = ascMix(ascRGB("#a8681a"), ascRGB(G2.col), .3);
  if (lay === 0) { g.glow(G2.col, cx, cy, R * 2.3, R * 2.3, .16 + .06 * v);
    const n = 12 + v * 6; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + s * .025, L = R * (i % 2 ? 1.22 : 1.36 + .06 * v) * (1 + .03 * Math.sin(s * .5 + i)), w = .045 - .008 * (i % 2);
      fxFill(g, deep, G2.c3, .7 + .2 * g.st.atk, q => { q.moveTo(cx + Math.cos(a - w) * R * 1.03, cy + Math.sin(a - w) * R * 1.03); q.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); q.lineTo(cx + Math.cos(a + w) * R * 1.03, cy + Math.sin(a + w) * R * 1.03); q.closePath(); }, .8); }
    c.globalCompositeOperation = "lighter"; for (const [rr, w, al] of v === 2 ? [[R, 2.4, .75], [R * .9, 1.2, .45]] : [[R, 2, .65]]) { c.strokeStyle = sgRgba(gold); c.lineWidth = g.lw(w); c.globalAlpha = Math.min(1, al * g.k); c.beginPath(); c.arc(cx, cy, rr, 0, 6.283); c.stroke(); }
    if (v === 2) { c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1); for (let i = 0; i < 12; i++) { c.globalAlpha = Math.min(1, .5 * g.k); ascRune(c, (G2.h + i * 5) % 24, cx + Math.cos(i / 12 * 6.283 - s * .04) * R * .8, cy + Math.sin(i / 12 * 6.283 - s * .04) * R * .8, .06, -s * .04 + i); c.stroke(); } }
    const nd = g.N(8 + v * 4); for (let i = 0; i < nd; i++) { const ph = (s * .06 + sgR(i, 91, G2.h)) % 1, a = sgR(i, 92, G2.h) * 6.283; g.spr(8, i % 2 ? gold : G2.c3, cx + Math.cos(a) * R * (.4 + ph * .9), cy + Math.sin(a) * R * (.4 + ph * .9), .045, (1 - ph) * .6); } }
  if (v >= 1) { const n = 3; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .11, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.05, y = z * .3, k = .8 + .2 * z;
      g.glow("#ffb347", x, y, .3 * k, .3 * k, .45); g.spr(0, "#ffa43a", x, y, .12 * k, .9); c.strokeStyle = sgRgba(gold); c.lineWidth = g.lw(1.2); c.globalAlpha = Math.min(1, .7 * g.k); c.beginPath(); c.ellipse(x, y, .07 * k, .03 * k, s * .3 + i, 0, 6.283); c.stroke(); } }
  if (v === 2 && lay === 1) { const n = 5; for (let i = 0; i < n; i++) { const x = (i - 2) * .14, hh = i === 2 ? .2 : i % 2 ? .13 : .16, y = -.5;
      fxFill(g, deep, G2.c3, .9, q => { q.moveTo(x - .035, y); q.lineTo(x, y - hh); q.lineTo(x + .035, y); q.closePath(); }, 1); g.spr(2, G2.c3, x, y - hh, .05, .5 + .35 * Math.sin(s * .8 + i)); }
    fxStroke(g, gold, 1.6, .7, [[-.33, -.5], [.33, -.5]]); } };

/* ---------- veil: the Nyx's knife-flat blades and the Void they listen to (0 blades and red slits along the hull, 1 blood-red veils
   streaming behind, 2 the listening eye above the ship with its slow rings) ---------- */
SG.K.veil = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v, red = G2.col, black = ascMix(ascRGB("#16181e"), ascRGB(red), .12);
  const blade = (x, y, L, rot, al) => { c.save(); c.translate(x, y); c.rotate(rot); fxFill(g, black, red, al, q => { q.moveTo(L, 0); q.lineTo(-L * .55, -L * .14); q.lineTo(-L, 0); q.lineTo(-L * .55, L * .1); q.closePath(); }, 1.8); fxStroke(g, G2.c2, 1, al * .6, [[-L * .8, 0], [L * .85, 0]]); c.restore(); };
  const n = 5 + v * 2; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .05 * (i % 2 ? 1 : -1), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * (1.15 + .08 * (i % 3)), y = z * .36 - .02;
    blade(x, y, .19 * (.8 + .2 * Math.abs(z)), (i % 2 ? .16 : -.16) + Math.cos(an) * .18, z > 0 ? .9 : .5); }
  if (v === 0 && lay === 1) { for (let i = 0; i < 3; i++) { const x = -.35 + i * .3, al = .4 + .4 * Math.max(0, Math.sin(s * .45 + i * 1.7)); fxStroke(g, red, 1.6, al, [[x - .07, -.04], [x + .07, -.04]]); g.glow(red, x, -.04, .18, .08, al * .4); } }
  if (v >= 1 && lay === 0) { for (let r = 0; r < 3; r++) { const pts = []; for (let j = 0; j <= 18; j++) { const u = j / 18, x = -.55 - u * 1.35; pts.push([x, (r - 1) * .12 + Math.sin(s * .5 + u * 5 + r * 2) * .06 * u]); }
      fxStroke(g, ascMix(ascRGB(red), [20, 0, 6], .45), 4.5, .3, pts); fxStroke(g, red, 1.2, .55, pts); } }
  if (v === 2 && lay === 0) { const ex = 0, ey = -.68, w = .32, op = .3 + .7 * ascSS(-.6, .9, Math.sin(s * .22)), h = .1 * op;
    for (let i = 0; i < 3; i++) { const ph = (s * .12 + i / 3) % 1, rr = w * (1.1 + ph * 1.6); c.strokeStyle = sgRgba(red); c.lineWidth = g.lw(1.2); c.globalAlpha = Math.min(1, (1 - ph) * .5 * g.k); c.beginPath(); c.ellipse(ex, ey, rr, rr * .42, 0, 3.6, 5.82); c.stroke(); c.beginPath(); c.ellipse(ex, ey, rr, rr * .42, 0, .46, 2.68); c.stroke(); }
    fxFill(g, black, red, .95, q => { q.moveTo(ex - w, ey); q.quadraticCurveTo(ex, ey - h * 2, ex + w, ey); q.quadraticCurveTo(ex, ey + h * 2, ex - w, ey); q.closePath(); }, 1.6);
    if (op > .25) { g.glow(red, ex, ey, .2 * op, .14 * op, .55); g.spr(3, red, ex, ey, .09 * op, .85); fxStroke(g, "#16181e", 2.4, .9, [[ex, ey - h * .8], [ex, ey + h * .8]]); } } };

/* ---------- grove: the Verdant's living hull (0 vines with leaves and jade buds, 1 jade crystal clusters growing on it, 2 bone ribs
   arching over the ship, wound with vines, and a ring of seal glyphs) ---------- */
SG.K.grove = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v, jade = G2.col, vine = ascMix(ascRGB("#1f5a30"), ascRGB(jade), .25), bone = "#e8e0c8";
  const leaf = (x, y, a, z) => { c.save(); c.translate(x, y); c.rotate(a); fxFill(g, ascMix(ascRGB(jade), [20, 60, 30], .35), G2.c3, .85, q => { q.moveTo(0, 0); q.quadraticCurveTo(z * .5, -z * .45, z, 0); q.quadraticCurveTo(z * .5, z * .45, 0, 0); q.closePath(); }, .8); c.restore(); };
  const vines = v === 2 ? 4 : 3; for (let r = 0; r < vines; r++) { const front = r % 2 === 1; if (front !== (lay === 1)) continue; const pts = [], y0 = (r - (vines - 1) / 2) * .14, ph = r * 1.9;
    for (let j = 0; j <= 22; j++) { const u = j / 22, x = -.95 + u * 1.85; pts.push([x, y0 + Math.sin(u * 9 + ph + s * .18) * .055]); }
    fxStroke(g, vine, 3.2, .85, pts); fxStroke(g, G2.c2, 1, .4, pts); for (let j = 2; j < 22; j += 4) { const p = pts[j]; leaf(p[0], p[1], Math.sin(j + ph + s * .3) * .9 + (j % 8 ? -.6 : 2.4), .07 + .015 * Math.sin(s * .4 + j)); if (j % 8 === 6) g.spr(4, G2.c3, p[0], p[1], .045, .55 + .3 * Math.sin(s * .7 + j)); } }
  if (v >= 1) { const P = [[-.55, -.2], [.1, -.24], [.55, -.14], [-.2, .18]]; P.forEach(([x, y], i) => { const front = i % 2 === 0; if (front !== (lay === 1)) return;
      for (let k = 0; k < 3; k++) { const a = -1.57 + (k - 1) * .5 + (y > 0 ? 3.14 : 0), L = .12 + .04 * k, ww = .028; c.save(); c.translate(x + (k - 1) * .03, y); c.rotate(a + 1.57);
        fxFill(g, ascMix(ascRGB(jade), [10, 40, 30], .3), G2.c3, .9, q => { q.moveTo(-ww, 0); q.lineTo(-ww, -L * .8); q.lineTo(0, -L); q.lineTo(ww, -L * .8); q.lineTo(ww, 0); q.closePath(); }, 1); c.restore(); }
      const gl = .5 + .5 * Math.sin(s * .5 + i * 1.3); g.spr(6, G2.c3, x, y + (y > 0 ? .1 : -.1), .06, gl * .8); });
    if (lay === 1) { const n = g.N(8); for (let i = 0; i < n; i++) { const ph = (s * .08 + sgR(i, 95, G2.h)) % 1; g.spr(4, i % 2 ? jade : G2.c3, -.8 + sgR(i, 96, G2.h) * 1.6, .1 - ph * .6, .04, (1 - ph) * Math.min(1, ph * 4) * .6); } } }
  if (v === 2) { for (let i = 0; i < 5; i++) { const x = -.6 + i * .3, front = i % 2 === 0; const h = .5 + .05 * (i % 2);
      if (front === (lay === 1)) fxFill(g, bone, G2.c3, .85, q => { q.moveTo(x - .03, .16); q.quadraticCurveTo(x - .12, -h * .7, x + .02, -h); q.quadraticCurveTo(x - .06, -h * .7, x + .03, .16); q.closePath(); }, 1);
      if (front === (lay === 1)) { const pts = []; for (let j = 0; j <= 10; j++) { const u = j / 10; pts.push([x - .05 * Math.sin(u * 3) + Math.sin(u * 12 + s * .3 + i) * .02, .14 - u * (h + .12) * .9]); } fxStroke(g, vine, 2, .8, pts); } }
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.2); const n = 14; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .035, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue;
      c.globalAlpha = Math.min(1, (.45 + .35 * Math.abs(z)) * g.k); ascRune(c, (G2.h + i * 7) % 24, Math.cos(an) * 1.22, z * .42 - .04, .065, Math.sin(s * .2 + i) * .3); c.stroke(); } } };
Object.assign(SG.V, {
  bulwark: ({ t, f0, os, nz }) => { os("triangle", f0 * 2, .05, 2.2, t, null, .02); os("sine", f0 * 3.01, .03, 1.8, t + .05, null, .02); nz("bandpass", 3200, 6, .025, .45, t, null, .01); os("sine", f0 * .5, .05, 2.6, t + .2, null, .8); },
  sun: ({ t, f0, os }) => { os("sine", f0, .06, 3.6, t, null, 1.2); os("sine", f0 * 1.5, .04, 3.4, t + .3, null, 1.2); os("sine", f0 * 2, .03, 3, t + .6, null, 1.2); },
  veil: ({ t, f0, os, nz }) => { nz("highpass", 4200, .7, .03, 2.6, t, 6000, 1); os("sine", f0 * .5, .05, 3.2, t, f0 * .45, 1); },
  grove: ({ t, f0, os, nz }) => { [0, 5, 7, 12].forEach((m, i) => os("sine", f0 * 4 * Math.pow(2, m / 12), .03, 1.6, t + i * .45, null, .04)); nz("lowpass", 600, 1, .03, 2.4, t, 300, 1); } });

/* ---------- the finds: the finder's faction set, on top of the fight's own find ---------- */
const FX_SRCN = ["", "pirates and hunt creatures", "season, invasion and Great Star bosses", "world bosses, super bosses and Titans"];
const FX_CH = [0, [.04, .01], [.06, .015], [.08, .02]];
/* with the server's inventory, only once the server knows the faction sets (fx_v1.sql: ec_rules 'fx'); offline play rolls them here */
const fxLive = () => { try { if (typeof invOn === "function" && invOn()) return !!(EC.r && EC.r.fx); } catch (e) {} return true; };
function fxKeyOf(rep) { if (!rep || rep.__ss || rep.test || !fxLive()) return null; let step = 0, seg = 0, kill = false, src = "";
  if (rep.sbk && typeof SBW !== "undefined" && SBW[rep.sbk] && Array.isArray(rep.sbSeg)) { step = 3; seg = Math.max(0, (rep.sbSeg[0] | 0) - (rep.sbSeg[1] | 0)); kill = seg > 0 && (rep.sbSeg[1] | 0) === 0; src = SBW[rep.sbk].n || "a super boss"; }
  else if (rep.wb && Array.isArray(rep.wbSeg)) { step = 3; seg = Math.max(0, (rep.wbSeg[0] | 0) - (rep.wbSeg[1] | 0)); kill = seg > 0 && (rep.wbSeg[1] | 0) === 0; src = bsSrcName(rep.wb); }
  else { const m = msKeyOf(rep); if (!m || !m.set) return null; const kd = MS_KIND[m.set] || (/^b/.test(m.set) ? "b" : ""); step = kd === "t" || kd === "b" ? 3 : /^[sig]$/.test(kd) ? 2 : /^[hf]$/.test(kd) ? 1 : 0; seg = m.seg; kill = m.kill; src = msSrcName(m.key); }
  if (!step || !(seg > 0)) return null; let fac = "terran"; try { fac = facOf(); } catch (e) {}
  return { key: "m:fx" + step, set: fxSetFor(fac, step), seg, kill, el: false, pt: false, fxSrc: src }; }
setTimeout(() => {
  const s0 = msSrcName; msSrcName = function (k) { const m = /^m:fx([123])$/.exec(String(k)); if (m) return FX.src[k] || FX_SRCN[+m[1]]; return s0.apply(this, arguments); };
  const c0 = msChance; msChance = function (set, kill, el, pt, key) { const m = /^m:fx([123])$/.exec(String(key || "")); if (m) return FX_CH[+m[1]][kill ? 0 : 1]; if (MS_KIND[set] === "x") return FX_CH[BSET[set].fxs][kill ? 0 : 1]; return c0.apply(this, arguments); };
  const f0 = msFind; msFind = function (rep) { f0.apply(this, arguments); try { if (rep && !rep.__ss && !(typeof invOn === "function" && invOn() && !INV.ready)) { const m = fxKeyOf(rep); if (m && m.set) { BSRC[m.key] = m.set; FX.src[m.key] = m.fxSrc; f0({ __ss: m }); } } } catch (e) { console.warn("fx", e); } };
  const g0 = csSigRoll; if (typeof g0 === "function") csSigRoll = async function (rep) { await g0.apply(this, arguments); try { const m = fxKeyOf(rep); if (m && m.set) { BSRC[m.key] = m.set; FX.src[m.key] = m.fxSrc; await g0({ __ss: m, id: "x" + (rep.id || rep.at || now()) }); } } catch (e) {} };
  /* the hunt board and the Set Book card: the faction set's chance and sources */
  const o0 = ltOdds; ltOdds = function (k, key) { const o = o0.apply(this, arguments); try { const B = BSET[k]; if (B && B.fx) { const st = B.fxs, ch = FX_CH[st]; o.p = Math.min(.95, ch[0] + ltResP(k, ltResN(k)) / 100);
      o.txt = `${Math.round(ch[0] * 100)}% a ${st === 1 ? "win" : "kill"}, ${(ch[1] * 100).toFixed(1).replace(/\.0$/, "")}% for ${st === 1 ? "a loss with damage" : "damage"}, for ${fxFacN(B.fx)} commanders only`; } } catch (e) {} return o; };
  const l0 = ltSrcList; ltSrcList = function (k) { const B = BSET[k]; if (B && B.fx) return [FX_SRCN[B.fxs]]; return l0.apply(this, arguments); };
  /* the signature colours: who finds them */
  try { for (const [k, fac, step] of FX_DEF) { const d = IA_TH["wc_" + k]; if (d) Object.assign(d, { rar: 5, src: `${fxFacN(fac)} commanders, from ${FX_SRCN[step]}`, d: `The ${BSET[k].n} set's signature colours, found by ${fxFacN(fac)} commanders in fights with ${FX_SRCN[step]}.` }); } } catch (e) {}
  /* the Locker refuses another faction's piece */
  const e0 = ACT.fsEquip; if (e0) ACT.fsEquip = function (d) { try { const it = fsOf().inv.find(x => x.id === d.id); if (it && it.set && !fxOk(it.set)) { toast(`${BSET[it.set].n} is ${fxFacN(fxFacOf(it.set))} only: its pieces work only for that faction.`, "loss"); return; } } catch (e) {} return e0.apply(this, arguments); };
  if (typeof XC_ERR !== "undefined") XC_ERR.faction = "faction pieces go only to commanders of their own faction";
}, 95);

/* ---------- on screen: the faction box, the lock, the resonance line ---------- */
function fxBox(k) { const B = BSET[k]; if (!B || !B.fx) return ""; const F = FACTIONS[B.fx], mine = fxOk(k);
  return `<div class="fxbox${mine ? "" : " lk"}" style="--fxa:${F.acc}"><span class="fxcr" aria-hidden="true"></span><div><b>${esc(F.n)} only</b><small>${mine ? esc(F.creed.split(":")[0]) + " · bound to your faction: it trades only between " + esc(F.n) + " commanders" : `You lead the ${esc(fxFacN(facOf()))}: these pieces do nothing for your fleet and can't be equipped`}</small></div></div>`; }
function fxResLine(k, w) { const cr = fxCreed(k); if (!cr) return ""; const R = FX_RES[cr], on = cr === facOf(), lit = on && w >= 8 && !rtLocked(k);
  return `<p class="fxres${on ? "" : " off"}${lit ? " lit" : ""}" style="--fxa:${FACTIONS[cr].acc}"><em>${on ? "+" : ""}Creed resonance</em>${on ? `+2% ${esc(FS_STAT[R[0]] || R[0])} · your ${esc(R[1])} creed answers its ${esc(SFX_FAMN[sfxFamOf(k)] || "element")}` : `${esc(fxFacN(cr))} commanders gain +2% ${esc(FS_STAT[R[0]] || R[0])} from this set`}</p>`; }
setTimeout(() => {
  { const r0 = rtFull; rtFull = function (k, w) { let h = r0.apply(this, arguments); try { if (!h || !BSET[k]) return h; const ww = Math.min(8, w == null ? rtWornRaw(k) : w);
      if (BSET[k].fx) h = h.replace(" · Nemesis +10%", ""); const add = BSET[k].fx ? fxBox(k) : fxResLine(k, ww); if (add) h = h.replace(/<\/div>\s*$/, add + "</div>"); } catch (e) {} return h; }; }
  { const s0 = shSets; shSets = function () { let h = s0.apply(this, arguments); try { if (typeof h !== "string" || sheet.tab === "ws" || sheet.tab === "hall") return h;
      h = h.replace(/<div class="bscard([^"]*)"([^>]*)id="bs-(fx(?:ter|sol|nyx|ver)[abc])"/g, (m, cl, mid, k) => `<div class="bscard${cl} fxcard${fxOk(k) ? "" : " fxlocked"}"${mid}id="bs-${k}" data-fx="${BSET[k].fx}"`);
      h = h.replace(/(<div class="bscard[^"]*"[^>]*id="bs-(fx(?:ter|sol|nyx|ver)[abc])"[^>]*>[\s\S]*?)<p class="bssrc">Found in fights with [^<]*<\/p>/g, (m, a, k) => { const B = BSET[k];
        return `${a}<p class="bssrc">${esc(fxFacN(B.fx))} commanders find it in fights with ${esc(FX_SRCN[B.fxs])} (${Math.round(FX_CH[B.fxs][0] * 100)}% a ${B.fxs === 1 ? "win" : "kill"}). Commander Lv ${RT_LV[k]} set.</p>`; });
      h = h.replace(/(<div class="bscard[^"]*"[^>]*id="bs-fx(?:ter|sol|nyx|ver)[abc]"[\s\S]*?<div class="bsbon">[\s\S]*?<\/div>)/g, m => m.replace(/ · Nemesis \+\d+%/g, ""));
      if (sheet.bsg === "x") h = h.replace('<div class="msgrp">', `<p class="note fxnote">Each faction has three signature sets of its own, early, mid and late. Only that faction can wear them, and they trade only between its commanders. Any other set can be worn by everyone and takes on your faction's colour.</p><div class="msgrp">`);
    } catch (e) {} return h; }; }
  /* the Set Book's Faction tab shows your faction's sets first */
  { const k0 = msBookKeys; msBookKeys = function (foc, worn) { const L = k0.apply(this, arguments); try { if (sheet.bsg === "x") { const f = facOf(); return L.slice().sort((a, b) => ((BSET[b].fx === f) - (BSET[a].fx === f)) || (a < b ? -1 : 1)); } } catch (e) {} return L; }; }
  /* the Exchange: a faction piece says whose it is */
  { const c0 = xcCard; xcCard = function (item, extra, rar) { let h = c0.apply(this, arguments); try { const st = item && (item.kind === "gear" || item.kind === "bundle") ? item.set : null; if (st && BSET[st] && BSET[st].fx) { const f = BSET[st].fx, ok = fxOk(st);
      h = h.replace(/<\/small>/, `</small><span class="fxtag${ok ? "" : " lk"}" style="--fxa:${FACTIONS[f].acc}">${esc(fxFacN(f))} only</span>`); } } catch (e) {} return h; }; }
}, 120);
(() => { const st = document.createElement("style"); st.textContent = `.fxbox{display:flex;gap:9px;align-items:flex-start;margin:8px 0 0;padding:7px 9px;border-radius:8px;border:1px solid color-mix(in srgb,var(--fxa) 55%,transparent);background:linear-gradient(120deg,color-mix(in srgb,var(--fxa) 16%,#0b1220),#0b1220 75%)}
.fxbox b{display:block;font:700 12.5px Oxanium,sans-serif;letter-spacing:.06em;color:var(--fxa)}.fxbox small{display:block;color:#b8c4cc;font-size:12px;line-height:1.35}
.fxcr{flex:none;width:16px;height:16px;margin-top:2px;border-radius:50%;border:2px solid var(--fxa);box-shadow:inset 0 0 0 3px #0b1220,inset 0 0 0 8px color-mix(in srgb,var(--fxa) 60%,#0b1220)}
.fxbox.lk{border-color:rgba(160,170,180,.35);background:#121821}.fxbox.lk b{color:#ffd27a}.fxbox.lk .fxcr{border-color:#7a8590;box-shadow:inset 0 0 0 3px #121821,inset 0 0 0 8px #3a4450}
.fxres{margin:6px 0 0!important;font-size:12.5px;color:#cfe0e8}.rtfs .fxres em,.fxres em{font:700 11.5px Oxanium,sans-serif;font-style:normal;color:#0b1220;background:var(--fxa);border-radius:4px;padding:1px 6px;margin-right:6px}
.fxres.off{color:#8d9aa4}.rtfs .fxres.off em,.fxres.off em{background:#4a5560;color:#dde4ea}.fxres.lit{color:#fff}.fxres.lit em{box-shadow:0 0 0 1px #fff3}
.bscard.fxlocked .bsbon i,.bscard.fxlocked .bsslots{opacity:.42;filter:grayscale(.85)}.bscard.fxlocked .bsch b{color:#c8d0d6}
.fxtag{display:inline-block;margin:3px 0 0;padding:1px 7px;border-radius:999px;font:700 10.5px Oxanium,sans-serif;letter-spacing:.05em;color:var(--fxa);border:1px solid color-mix(in srgb,var(--fxa) 60%,transparent)}.fxtag.lk{color:#ffd27a;border-color:#ffd27a80}
.fxnote{margin:6px 0 2px}.bscard.fxlocked [data-act=bsOrder],.bscard.fxlocked [data-act=bsFind]{display:none}`; document.head.appendChild(st); })();
