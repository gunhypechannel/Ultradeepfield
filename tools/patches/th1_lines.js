/* v1303 THEME LINES (owner: "Build it all", the approved plan's "New looks for Omens, seasons and themes", names and descriptions as the
   plan has them). Each line is a full look: thruster, weapon colour, firing effect, arrival (Armory pieces, ts_<line>_*) and warp trail,
   banner, frame (Locker pieces lk:<kind>T<n>). All drawn in code from art already in the game: the omens' own signs (omGlyph) and
   paintings (their Archive records), the Great Stars' colours (GS_DEF), the monsters' own Bestiary paintings for the echoes.
   Omen Sigils: twelve sigil thrusters, one per omen, each burning its omen's sign in the flame; the arrival opens on the omen's painting;
   all twelve light a sixty-mark ring round the flagship. Sealbreaker: gold light through the hull seams, the cracks spreading with every
   piece of the set you own. Eclipse: a black sun behind the ship, a corona thruster, shots that bend light. Lattice (Cube Queen): stone
   cubes orbit the ship and fire alongside it; the arrival is a spiral stair of cubes. Great Star Crowns: a crown aura per star in its
   colours over the homeworld. Holiday lines: Lunar Lanterns, Spring Bloom, Hollow Night, Launch Anniversary (Frostfall already exists),
   each find stamped with its year. Bestiary echoes: a monster's silhouette as a faint ghost escort, 1 in 500 kills of that monster.
   Finds are rolled on the server (th_roll in tools/sql/th_v1.sql) after the fights the plan names; nothing here grants a piece. */
const TL_HEX = s => "#" + String(s).split(",").map(v => Math.max(0, Math.min(255, +v | 0)).toString(16).padStart(2, "0")).join("");
const TL_INT = s => parseInt(TL_HEX(s).slice(1), 16);
const TL_OM_C = ["255,138,74", "168,255,58", "196,106,255", "93,255,106", "63,232,240", "226,212,255", "95,232,208", "184,216,255", "122,200,255", "200,144,255", "255,176,74", "125,255,176"];
/* [key, name, Locker index, Armory rarity, Locker rarity, colour, second colour, thruster fx, firing fx, arrival fx, trail, banner, frame, where it drops, the plan's words] */
const TL_DEF = [
  ["om", "Omen Sigil", 0, 5, 5, "143,176,224", "255,214,140", null, "tlglyph", "tlomart", "glyph", "rings", "halo", "The week's omen fights during the Season of Omens", "Twelve pieces, one per omen. Each burns that omen's sign into the thruster flame, and the arrival opens on the omen's painting. Owning all twelve lights a sixty-mark ring around your flagship, echoing the Cube's count."],
  ["sb", "Sealbreaker", 1, 6, 6, "255,196,90", "255,244,214", "tlseal", "tlsealw", "tlsealA", "shard", "rays", "crystal", "Seal chapter finales", "Cracked gold light that leaks through the hull seams. The cracks spread as you collect more of the set, mirroring the Ten Seals."],
  ["ecl", "Eclipse", 2, 7, 6, "255,150,50", "255,236,200", "tlcorona", "tlbend", "tleclA", "void", "nebula", "double", "Eclipse events only", "A black sun behind the ship, a corona thruster and lasers that bend light around them."],
  ["lat", "Lattice", 3, 6, 6, "255,200,100", "214,204,184", "tlcube", "tlcubes", "tlstair", "block", "grid", "circuit", "The Cube Queen and her Lattice Anchors", "Turning stone cubes orbit the ship and fire alongside it. The arrival is a spiral stair of cubes."],
  ["gsc", "Great Star Crown", 4, 5, 5, "255,214,120", "255,246,220", "tlcrown", "tlcrownw", "tlcrownA", "star", "beams", "halo", "That star's guardians", "One crown-shaped aura per star, in that star's colours, worn over the homeworld."],
  ["lun", "Lunar Lanterns", 5, 5, 5, "255,60,40", "255,196,64", "tllantern", "tlshapew", "tlshapeA", "ring", "check", "flame", "Lunar New Year events", "A holiday line. Each one comes back yearly with a dated serial."],
  ["spr", "Spring Bloom", 6, 5, 5, "255,154,208", "154,255,200", "tlshape", "tlshapew", "tlshapeA", "petal", "waves", "double", "Spring events", "A holiday line. Each one comes back yearly with a dated serial."],
  ["hol", "Hollow Night", 7, 5, 5, "255,138,26", "160,75,255", "tlshape", "tlshapew", "tlshapeA", "ember", "split", "thorn", "Hollow Night events", "A holiday line. Each one comes back yearly with a dated serial."],
  ["ann", "Launch Anniversary", 8, 5, 5, "255,211,106", "95,232,255", "tlshape", "tlshapew", "tlshapeA", "star", "beams", "crystal", "Launch-anniversary events", "A holiday line. Each one comes back yearly with a dated serial."]];
const TL_SH = { lun: "orb", spr: "petal", hol: "ember", ann: "star" };
const TL = {}, TL_BY_TI = {}; for (const r of TL_DEF) { const [key, n, ti, ri, rl, o, o2, thx, wfx, wax, tr, bp, fr, src, d] = r; TL[key] = TL_BY_TI[ti] = { key, n, ti, ri, rl, o, o2, thx, wfx, wax, tr, bp, fr, src, d }; }
const TL_ECH = { swhale: 1, slevi: 1, ssquid: 1, vmanta: 1, swasp: 1, ctort: 1, gspider: 1, smoth: 1, cram: 1, kegg: 1, gwhale: 1, reat: 1, cserp: 1, sent: 1 };
const TL_HK = { lunar: "lun", spring: "spr", hollow: "hol", anniv: "ann" };
const tlOmTitle = j => { try { return omTitle(j); } catch (e) { return "Omen " + (j + 1); } };
/* ---------- the Armory pieces ---------- */
function tlIaDefs() { const out = {};
  for (const L of TL_DEF.map(r => TL[r[0]])) { const base = { rar: L.ri, src: L.src, d: L.d, tl: L.key };
    if (L.thx) out[`ts_${L.key}_th`] = Object.assign({}, base, { n: `${L.n} Thruster`, o: L.o, c: "rgba(255,250,240,1)", mc: TL_INT(L.o), mc2: TL_INT(L.o2), fx: L.thx, len: 1.25, sh: TL_SH[L.key] || null });
    out[`ts_${L.key}_wc`] = Object.assign({}, base, { fam: "wcol", n: `${L.n} Weapon Colour`, o: L.o, o2: L.o2, c: "rgba(255,255,255,1)", fx: "dual" });
    out[`ts_${L.key}_wf`] = Object.assign({}, base, { fam: "wpn", n: `${L.n} Firing Effect`, o: L.o, o2: L.o2, c: "rgba(255,255,255,1)", fx: L.wfx, sh: TL_SH[L.key] || null });
    out[`ts_${L.key}_wa`] = Object.assign({}, base, { fam: "warp", n: `${L.n} Arrival`, o: L.o, o2: L.o2, c: "rgba(255,255,255,1)", fx: L.wax, sh: TL_SH[L.key] || null }); }
  OMEN_K.forEach((k, j) => { out[`ts_om${j}_th`] = { n: `Omen Sigil · ${tlOmTitle(j)}`, rar: 6, o: TL_OM_C[j], c: "rgba(255,248,226,1)", mc: TL_INT(TL_OM_C[j]), mc2: 0xffe6b0, fx: "tlsigil", len: 1.25, j, src: TL.om.src, d: TL.om.d, tl: "om" }; });
  for (const m in TL_ECH) { const M = MON[m]; out["ts_ech_" + m] = { fam: "escort", n: `Bestiary Echo · ${M ? M.n : m}`, rar: 7, o: (M && M.rgb) || "200,230,255", c: "rgba(255,255,255,1)", fx: "tlecho", mon: m, src: `1 in 500 kills of the ${M ? M.n : m}`, d: "A monster's silhouette as a faint ghost escort behind your flagship.", tl: "ech" }; }
  return out; }
const IA_EORDER = [];
setTimeout(() => { try { const D = tlIaDefs(); Object.assign(IA_TH, D);
    for (const k in D) { const f = D[k].fam || "thruster"; (f === "thruster" ? IA_ORDER : f === "wpn" ? IA_WORDER : f === "wcol" ? IA_CORDER : f === "warp" ? IA_AORDER : IA_EORDER).push(k); }
    IA_FAMS.push(["escort", "Echoes", () => IA_EORDER, "Bestiary echoes"]);
    Object.assign(IA_SRC, { "th:om": "an omen fight", "th:sb": "a seal chapter finale", "th:ecl": "the Eclipse", "th:lat": "the Cube Queen's Lattice", "th:gsc": "a Great Star's guardians", "th:hday": "a holiday event", "th:ech": "a monster hunt", chest: "the homeworld chest" });
    const bf = LK2_SL.ship.find(s => s[0] === "bfx"); if (bf && !bf[2].some(p => p.k === "escort")) bf[2].push(lk2P("ia", "escort", "Echo")); } catch (e) { console.warn("tl defs", e); } }, 0);
/* ---------- the Locker pieces: warp trail, banner, frame (and the twelve crowns) ---------- */
function tlCosDef(id) { const m = /^([a-z]+)T(\d{1,2})$/.exec(id || ""); if (!m) return null; const k = m[1], i = +m[2];
  if (k === "aura" && i >= 10 && i < 22) { const G0 = GS_DEF[i - 10], nm = (typeof SS_GS !== "undefined" && SS_GS[i - 10]) ? SS_GS[i - 10][1] : G0.n.replace(/^The /, "");
    return { id, k, si: 0, x: 1, xr: "mythic", tl: "gsc", gs: i - 10, n: `Great Star Crown · ${nm}`, col: G0.c[1], col2: G0.c[2], au: "crown", free: false, set: false, tier: null, art: null, st: "tl", need: 0 }; }
  const L = TL_BY_TI[i]; if (!L || !/^(trail|banner|frame)$/.test(k)) return null;
  const d = { id, k, si: 0, x: 1, xr: L.rl >= 6 ? "mythic" : "legendary", tl: L.key, n: `${L.n} ${({ trail: "Warp Trail", banner: "Banner", frame: "Frame" })[k]}`, col: TL_HEX(L.o), col2: TL_HEX(L.o2), free: false, set: false, tier: null, art: null, st: "tl", need: 0 };
  if (k === "banner") d.bp = L.bp; else if (k === "frame") d.fr = L.fr; else d.tr = L.tr; return d; }
{ const cd0 = cosDef; cosDef = function (id) { if (typeof id === "string" && /^[a-z]+T\d{1,2}$/.test(id)) { const C = cosDef.tlc || (cosDef.tlc = {}); return id in C ? C[id] : (C[id] = tlCosDef(id)); } return cd0.apply(this, arguments); }; }
const tlCosIds = k => k === "aura" ? Array.from({ length: 12 }, (_, i) => "auraT" + (10 + i)) : /^(trail|banner|frame)$/.test(k) ? TL_DEF.map(r => k + "T" + r[2]) : [];
setTimeout(() => { try { const i0 = lk2CosIds; lk2CosIds = function (k) { const a = i0.apply(this, arguments); try { return a.concat(tlCosIds(k)); } catch (e) { return a; } };
    const h0 = lk2CosHow; lk2CosHow = function (d) { if (d && d.tl) { if (d.gs != null && GS_DEF[d.gs]) return `Found in: ${GS_DEF[d.gs].gn} at ${GS_DEF[d.gs].n}`; return `Found in: ${TL[d.tl] ? TL[d.tl].src : "theme events"}`; } return h0.apply(this, arguments); }; } catch (e) { console.warn("tl lk", e); } }, 0);
/* ---------- drawing helpers ---------- */
function tlGlyphSegs(j) { const C = tlGlyphSegs.c || (tlGlyphSegs.c = {}); if (C[j]) return C[j]; const P = [[22, 20], [50, 12], [78, 20], [14, 50], [50, 50], [86, 50], [22, 80], [50, 88], [78, 80]]; let h = hash("omglyph" + j) >>> 0, p = h % 9; const out = [];
  for (let n = 0; n < 4; n++) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; let q = (h >>> 9) % 9; if (q === p) q = (q + 4) % 9; out.push([(P[p][0] - 50) / 100, (P[p][1] - 50) / 100, (P[q][0] - 50) / 100, (P[q][1] - 50) / 100]); p = q; }
  return (C[j] = out); }
function tlGlyph(ctx, j, x, y, r, a, col, lw) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); for (const [x0, y0, x1, y1] of tlGlyphSegs(j)) { ctx.moveTo(x0 * r * 2, y0 * r * 2); ctx.lineTo(x1 * r * 2, y1 * r * 2); } ctx.stroke(); ctx.restore(); }
/* a stone cube: textured faces (grain lines), gold edges; drawn source-over so it reads as stone, not light */
function tlCube(ctx, x, y, z, a, al, edge) { const pr = ctx.globalCompositeOperation, ga = ctx.globalAlpha; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * al; ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.fillStyle = "rgba(112,102,88,1)"; ctx.fillRect(-z, -z, z * 2, z * 2); ctx.fillStyle = "rgba(150,138,118,1)"; ctx.fillRect(-z, -z, z * 2, z * .7); ctx.fillStyle = "rgba(70,62,54,1)"; ctx.fillRect(-z, z * .55, z * 2, z * .45);
  ctx.strokeStyle = "rgba(60,52,44,.8)"; ctx.lineWidth = Math.max(.5, z * .1); ctx.beginPath(); ctx.moveTo(-z * .7, -z * .2); ctx.lineTo(z * .4, -z * .35); ctx.moveTo(-z * .3, z * .25); ctx.lineTo(z * .7, z * .1); ctx.stroke();
  ctx.strokeStyle = edge || "rgba(255,210,120,.9)"; ctx.lineWidth = Math.max(.6, z * .14); ctx.strokeRect(-z, -z, z * 2, z * 2); ctx.restore(); ctx.globalCompositeOperation = pr; ctx.globalAlpha = ga; }
function tlLantern(ctx, x, y, r, al) { const pr = ctx.globalCompositeOperation, ga = ctx.globalAlpha; ctx.globalAlpha = ga * al * .7; ctx.drawImage(glowSprite("rgba(255,90,40,1)"), x - r * 2.4, y - r * 2.4, r * 4.8, r * 4.8); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * al;
  const g = ctx.createRadialGradient(x - r * .3, y - r * .3, 0, x, y, r * 1.2); g.addColorStop(0, "rgba(255,200,120,1)"); g.addColorStop(.5, "rgba(220,40,30,1)"); g.addColorStop(1, "rgba(120,10,12,1)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * .9, r * 1.1, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = "rgba(120,20,16,.8)"; ctx.lineWidth = Math.max(.5, r * .1); ctx.beginPath(); ctx.ellipse(x, y, r * .45, r * 1.08, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = "rgba(216,166,64,1)"; ctx.fillRect(x - r * .5, y - r * 1.25, r, r * .25); ctx.fillRect(x - r * .5, y + r * 1.0, r, r * .25); ctx.globalCompositeOperation = pr; ctx.globalAlpha = ga; }
function tlCrownPath(ctx, x, y, w, h) { ctx.beginPath(); ctx.moveTo(x - w, y + h * .5); ctx.lineTo(x - w, y - h * .2); ctx.lineTo(x - w * .5, y + h * .1); ctx.lineTo(x, y - h * .5); ctx.lineTo(x + w * .5, y + h * .1); ctx.lineTo(x + w, y - h * .2); ctx.lineTo(x + w, y + h * .5); ctx.closePath(); }
const tlShape = (D, alt) => cosvShape(D.sh || "star", TL_HEX(alt ? D.o2 || D.o : D.o), TL_HEX(alt ? D.o : D.o2 || D.o));
/* the omens' paintings, loaded once */
function tlPaint(j) { const C = tlPaint.c || (tlPaint.c = {}); if (C[j]) return C[j]; const E = ARCH[omArc(OMEN_K[j])], im = new Image(); if (E && E.img) im.src = E.img; return (C[j] = im); }
/* a Bestiary painting turned into a pale silhouette: the monster's shape lifted off its dark ground, tinted, softly blurred */
function tlSil(mon) { const C = tlSil.c || (tlSil.c = {}); if (C[mon]) return C[mon].ok ? C[mon].cv : null; const o = C[mon] = { ok: 0, cv: null }; const im = new Image();
  im.onload = () => { try { const W = 220, H = Math.round(W * im.naturalHeight / im.naturalWidth), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"); x.drawImage(im, 0, 0, W, H); const d = x.getImageData(0, 0, W, H), P = d.data;
      const N = W * H, lum = new Float32Array(N); for (let i = 0; i < N; i++) lum[i] = P[i * 4] * .3 + P[i * 4 + 1] * .55 + P[i * 4 + 2] * .15;
      const smp = []; for (let i = 0; i < N; i += 37) smp.push(lum[i]); smp.sort((p, q) => p - q); const lo = smp[Math.floor(smp.length * .62)], hi = Math.max(lo + 20, smp[Math.floor(smp.length * .985)]);
      for (let i = 0; i < N; i++) { const u = (i % W) / W - .5, v = Math.floor(i / W) / H - .5, r = Math.sqrt(u * u * 4 + v * v * 4), f = Math.max(0, Math.min(1, (1 - r) / .4)), a = Math.max(0, Math.min(1, (lum[i] - lo) / (hi - lo))) * f;
        P[i * 4] = 214; P[i * 4 + 1] = 236; P[i * 4 + 2] = 255; P[i * 4 + 3] = Math.round(255 * Math.pow(a, .8)); } x.putImageData(d, 0, 0);
      const c2 = document.createElement("canvas"); c2.width = W; c2.height = H; const y = c2.getContext("2d"); try { y.filter = "blur(2px)"; } catch (e) {} y.drawImage(c, 0, 0); try { y.filter = "none"; } catch (e) {} y.globalAlpha = .55; y.drawImage(c, 0, 0); o.cv = c2; o.ok = 1; } catch (e) { o.ok = 0; } };
  im.src = `art/mon/${typeof monImg === "function" ? monImg(mon) : mon}.webp?v=1`; return null; }
/* ---------- thrusters ---------- */
{ const f0 = iaFx; iaFx = function (ctx, D, pL, L0, t, d, ni, foe) { if (!D || !/^tl/.test(D.fx || "")) return f0.apply(this, arguments); const ga = ctx.globalAlpha, lw = Math.max(.7, L0 * .006), o = `rgba(${D.o},1)`;
    try { if (D.fx === "tlsigil") { const j = D.j | 0, a = t * .00018 + ni; ctx.globalAlpha = ga * .5; ctx.drawImage(glowSprite("rgba(255,214,140,1)"), pL * .3, -L0 * .045, L0 * .1, L0 * .09);
        ctx.globalAlpha = ga * .95; tlGlyph(ctx, j, pL * .36, 0, L0 * .028, a, "rgba(255,226,160,1)", Math.max(.8, L0 * .007)); ctx.globalAlpha = ga * .35; tlGlyph(ctx, j, pL * .72, 0, L0 * .02, a * .7, o, lw);
        for (let k = 0; k < 5; k++) { const ph = (t * .00016 + k / 5 + ni * .2) % 1; ctx.globalAlpha = ga * .7 * (1 - ph); ctx.drawImage(glowSprite("rgba(255,214,140,1)"), pL * (.2 + ph * .8) - L0 * .008, Math.sin(ph * 6 + k) * L0 * .02 - L0 * .008, L0 * .016, L0 * .016); } }
      else if (D.fx === "tlseal") { ctx.lineCap = "round"; for (let k = 0; k < 3; k++) { const fl = .55 + .45 * Math.sin(t * .0013 + k * 2.1); let x = L0 * .02, y = 0; ctx.beginPath(); ctx.moveTo(x, y); for (let i = 1; i <= 6; i++) { x = pL * .9 * i / 6; y = (iaRnd(k * 17 + i + ni * 5) - .5) * L0 * .05 * (i / 6); ctx.lineTo(x, y); }
          ctx.globalAlpha = ga * .35 * fl; ctx.strokeStyle = "rgba(255,190,80,1)"; ctx.lineWidth = lw * 3; ctx.stroke(); ctx.globalAlpha = ga * .9 * fl; ctx.strokeStyle = "rgba(255,246,214,1)"; ctx.lineWidth = lw; ctx.stroke(); } }
      else if (D.fx === "tlcorona") { const pr = ctx.globalCompositeOperation, rr = L0 * .03, rot = t * .00012; ctx.lineCap = "round";
        for (let k = 0; k < 14; k++) { const a = rot + k / 14 * TAU, l = rr * (1.5 + .6 * Math.sin(t * .0009 + k * 1.7)); ctx.globalAlpha = ga * .7; ctx.strokeStyle = k % 2 ? "rgba(255,200,110,1)" : "rgba(255,130,40,1)"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(L0 * .02 + Math.cos(a) * rr, Math.sin(a) * rr); ctx.lineTo(L0 * .02 + Math.cos(a) * l, Math.sin(a) * l); ctx.stroke(); }
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * .5; ctx.fillStyle = "rgba(20,8,12,1)"; ctx.beginPath(); ctx.arc(L0 * .02, 0, rr * .6, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = pr;
        ctx.globalAlpha = ga * .9; ctx.strokeStyle = "rgba(255,226,170,1)"; ctx.lineWidth = lw * .8; ctx.beginPath(); ctx.arc(L0 * .02, 0, rr, 0, TAU); ctx.stroke(); }
      else if (D.fx === "tlcube") { for (let k = 0; k < 5; k++) { const ph = (t * .00012 + k / 5 + ni * .23) % 1, x = pL * (.15 + ph * .85), y = Math.sin(ph * 5 + k) * L0 * .03; tlCube(ctx, x, y, L0 * (.011 - ph * .004), ph * 3 + k, .9 * (1 - ph * .8)); } }
      else if (D.fx === "tlcrown") { ctx.globalAlpha = ga * .9; ctx.strokeStyle = "rgba(255,226,150,1)"; ctx.lineWidth = lw; ctx.lineJoin = "round"; tlCrownPath(ctx, pL * .3, 0, L0 * .03, L0 * .045); ctx.stroke();
        for (let k = 0; k < 7; k++) { const ph = (t * .00015 + iaRnd(k + ni * 3)) % 1; ctx.globalAlpha = ga * .8 * Math.sin(ph * Math.PI); ctx.drawImage(starSprite("rgba(255,226,150,1)"), pL * ph - L0 * .012, (iaRnd(k * 7 + ni) - .5) * L0 * .06 - L0 * .012, L0 * .024, L0 * .024); } }
      else if (D.fx === "tllantern") { for (let k = 0; k < 4; k++) { const ph = (t * .0001 + k / 4 + ni * .17) % 1; ctx.globalAlpha = ga; tlLantern(ctx, pL * (.25 + ph * .8), Math.sin(ph * 4 + k) * L0 * .02 - ph * L0 * .02, L0 * (.014 - ph * .005), (1 - ph) * .95); } }
      else if (D.fx === "tlshape") { for (let k = 0; k < 7; k++) { const ph = (t * .00013 + k / 7 + ni * .19) % 1, x = pL * (.15 + ph * .9), y = Math.sin(ph * 5 + k * 2) * L0 * .03, z = L0 * .03 * (1 - ph * .4); ctx.globalAlpha = ga * .85 * (1 - ph); ctx.save(); ctx.translate(x, y); ctx.rotate(t * .0004 + k); ctx.drawImage(tlShape(D, k % 2), -z / 2, -z / 2, z, z); ctx.restore(); } }
    } catch (e) {} ctx.globalAlpha = ga; }; }
/* ---------- firing effects ---------- */
{ const s0 = iaShotOne; iaShotOne = function (ctx, D, hx, hy, ux, uy, d, seed, col, k, ox, oy, tx, ty) { if (!D || !/^tl/.test(D.fx || "")) return s0.apply(this, arguments); const r = 5 * d, c = col || `rgba(${D.o},1)`, px = -uy, py = ux, imp = k > .84 ? (k - .84) / .16 : -1, lw = Math.max(.8, 1.2 * d);
    ctx.globalAlpha = .85; ctx.drawImage(glowSprite(c), hx - r * 1.6, hy - r * 1.6, r * 3.2, r * 3.2); ctx.lineWidth = lw;
    try { if (D.fx === "tlglyph") { ctx.globalAlpha = .9; tlGlyph(ctx, (seed | 0) % 12, hx, hy, 4.5 * d, seed * .001 + k * 1.5, "rgba(255,226,160,1)", lw); }
      else if (D.fx === "tlsealw") { ctx.strokeStyle = "rgba(255,226,150,1)"; ctx.globalAlpha = .8; ctx.beginPath(); let x = hx, y = hy; ctx.moveTo(x, y); for (let j = 1; j <= 4; j++) { x = hx - ux * j * 6 * d + px * (iaRnd(seed + j) - .5) * 7 * d; y = hy - uy * j * 6 * d + py * (iaRnd(seed + j) - .5) * 7 * d; ctx.lineTo(x, y); } ctx.stroke();
        if (imp >= 0 && tx != null) for (let j = 0; j < 5; j++) { const a = j / 5 * TAU + seed, L = (4 + imp * 10) * d; ctx.globalAlpha = .7 * (1 - imp); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(a) * L * .5 + (iaRnd(seed + j * 3) - .5) * 3 * d, ty + Math.sin(a) * L * .5); ctx.lineTo(tx + Math.cos(a) * L, ty + Math.sin(a) * L); ctx.stroke(); } }
      else if (D.fx === "tlbend") { const pr = ctx.globalCompositeOperation; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .75; ctx.fillStyle = "rgba(6,3,8,1)"; ctx.beginPath(); ctx.arc(hx, hy, 2 * d, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = pr;
        const an = Math.atan2(uy, ux); ctx.strokeStyle = "rgba(255,210,140,1)"; for (const sg of [-1, 1]) { ctx.globalAlpha = .8; ctx.beginPath(); ctx.ellipse(hx - ux * 3 * d, hy - uy * 3 * d, 7 * d, 3.2 * d, an, sg > 0 ? -.2 : Math.PI - .2, sg > 0 ? Math.PI * .55 : Math.PI * 1.55); ctx.stroke(); }
        for (let j = 1; j <= 3; j++) { ctx.globalAlpha = .28 - j * .07; ctx.beginPath(); ctx.arc(hx - ux * j * 8 * d, hy - uy * j * 8 * d, (3 + j * 1.5) * d, an + Math.PI * .6, an + Math.PI * 1.4); ctx.stroke(); } }
      else if (D.fx === "tlcubes") { for (const sg of [-1, 1]) { const a = seed * .001 + k * 3; tlCube(ctx, hx - ux * 4 * d + px * sg * 6 * d, hy - uy * 4 * d + py * sg * 6 * d, 1.8 * d, a * sg, .95); } }
      else if (D.fx === "tlcrownw") { ctx.strokeStyle = "rgba(255,226,150,1)"; ctx.globalAlpha = .85; ctx.save(); ctx.translate(hx - ux * 6 * d, hy - uy * 6 * d); ctx.rotate(Math.atan2(uy, ux) + Math.PI / 2); tlCrownPath(ctx, 0, 0, 4 * d, 5 * d); ctx.stroke(); ctx.restore(); }
      else if (D.fx === "tlshapew") { for (let j = 0; j < 3; j++) { const x = hx - ux * j * 7 * d, y = hy - uy * j * 7 * d, z = (7 - j * 1.6) * d; ctx.globalAlpha = .9 - j * .25; if (D.sh === "orb") tlLantern(ctx, x, y, z * .4, 1); else { ctx.save(); ctx.translate(x, y); ctx.rotate(seed * .001 + k * 3 + j); ctx.drawImage(tlShape(D, j % 2), -z / 2, -z / 2, z, z); ctx.restore(); } } }
    } catch (e) {} ctx.globalAlpha = 1; }; }
/* ---------- arrivals ---------- */
const tlOmOf = D => { if (D && D.j != null) return D.j; try { const th = iaMySlot("thruster"); if (th && IA_TH[th] && IA_TH[th].j != null) return IA_TH[th].j; } catch (e) {} try { const k = omenKey(now()); if (k) return OMEN_K.indexOf(k); } catch (e) {} return 0; };
function tlOmArt(ctx, D, x, y, L, q, d) { const j = tlOmOf(D), im = tlPaint(j), a = q < .2 ? q / .2 : q > .7 ? (1 - q) / .3 : 1, R = L * (.4 + Math.min(1, q / .45) * .9);
  if (im.complete && im.naturalWidth) { const ga = ctx.globalAlpha, pr = ctx.globalCompositeOperation; ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * .62 * a; ctx.beginPath(); ctx.ellipse(x, y, R * 1.25, R * .72, 0, 0, TAU); ctx.clip();
    const s = Math.max(R * 2.5 / im.naturalWidth, R * 1.44 / im.naturalHeight); ctx.drawImage(im, x - im.naturalWidth * s / 2, y - im.naturalHeight * s / 2, im.naturalWidth * s, im.naturalHeight * s); ctx.restore(); ctx.globalCompositeOperation = pr; ctx.globalAlpha = ga; }
  return { j, a, R }; }
/* the Eclipse arrival: a black sun slides over its own corona, up behind the stern */
function tlEclBack(ctx, x, y, L, q, al, t) { const bx = x - L * .5, by = y - L * .3, R = L * .48, lw = Math.max(1, L * .012), pr = ctx.globalCompositeOperation; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = al * .55; ctx.drawImage(glowSprite("rgba(255,140,50,1)"), bx - R * 1.8, by - R * 1.8, R * 3.6, R * 3.6);
  for (let k = 0; k < 24; k++) { const an = k / 24 * TAU + t * .00006, l = R * (1.12 + .2 * Math.sin(k * 2.3 + t * .0007)); ctx.globalAlpha = al * .6; ctx.strokeStyle = k % 2 ? "rgba(255,214,150,1)" : "rgba(255,140,60,1)"; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(bx + Math.cos(an) * R, by + Math.sin(an) * R); ctx.lineTo(bx + Math.cos(an) * l, by + Math.sin(an) * l); ctx.stroke(); }
  ctx.globalCompositeOperation = "source-over"; const sl = Math.min(1, q / .55); ctx.globalAlpha = al * .92; ctx.fillStyle = "rgba(6,3,8,1)"; ctx.beginPath(); ctx.arc(bx - R * 1.4 * (1 - sl), by, R, 0, TAU); ctx.fill(); ctx.restore(); ctx.globalCompositeOperation = pr; }
{ const a0 = iaArrOne; iaArrOne = function (ctx, D, x, y, L, q, d, t) { if (!D || !/^tl/.test(D.fx || "")) return a0.apply(this, arguments); const ga = ctx.globalAlpha, a = q < .15 ? q / .15 : q > .7 ? (1 - q) / .3 : 1, lw = Math.max(1, L * .012), c = `rgba(${D.o},1)`;
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    try { if (D.fx === "tlomart") { const P = ctx._tlBack ? { j: tlOmOf(D), a, R: L * (.4 + Math.min(1, q / .45) * .9) } : tlOmArt(ctx, D, x, y, L, q, d); ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 60; i++) { const an = i / 60 * TAU - Math.PI / 2 + t * .00005, big = i % 5 === 0, r0 = P.R * (big ? 1.08 : 1.13), r1 = P.R * 1.2; ctx.globalAlpha = ga * a * (i / 60 < q * 1.6 ? .85 : .2); ctx.strokeStyle = big ? "rgba(255,214,140,1)" : "rgba(143,176,224,1)"; ctx.lineWidth = lw * (big ? 1.4 : .9);
          ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0 * 1.25, y + Math.sin(an) * r0 * .72); ctx.lineTo(x + Math.cos(an) * r1 * 1.25, y + Math.sin(an) * r1 * .72); ctx.stroke(); }
        ctx.globalAlpha = ga * a * .9; tlGlyph(ctx, P.j, x, y - P.R * .9, L * .08, 0, "rgba(255,226,160,1)", lw * 1.3); }
      else if (D.fx === "tlsealA") { ctx.globalCompositeOperation = "lighter"; const grow = Math.min(1, q / .5), cx = x - L * .95;
        for (let k = 0; k < 9; k++) { const an = k / 9 * TAU + .3, len = L * (.5 + iaRnd(k) * .6) * grow; let px = cx, py = y; ctx.beginPath(); ctx.moveTo(px, py); for (let s = 1; s <= 5; s++) { px = cx + Math.cos(an) * len * s / 5 + (iaRnd(k * 7 + s) - .5) * L * .08; py = y + Math.sin(an) * len * s / 5 * .7 + (iaRnd(k * 5 + s) - .5) * L * .08; ctx.lineTo(px, py); }
          ctx.globalAlpha = ga * a * .35; ctx.strokeStyle = "rgba(255,180,70,1)"; ctx.lineWidth = lw * 3; ctx.stroke(); ctx.globalAlpha = ga * a * .9; ctx.strokeStyle = "rgba(255,246,214,1)"; ctx.lineWidth = lw; ctx.stroke(); }
        ctx.globalAlpha = ga * a * .6; ctx.drawImage(glowSprite("rgba(255,200,100,1)"), cx - L * .4, y - L * .4, L * .8, L * .8); }
      else if (D.fx === "tleclA") { if (!ctx._tlBack) tlEclBack(ctx, x, y, L, q, a * ga, t); }
      else if (D.fx === "tlstair") { const N = 16, shown = Math.min(N, Math.floor(q * N * 1.6)); for (let i = 0; i < shown; i++) { const an = i * .62 - Math.PI / 2 + t * .00008, R = L * (1.15 - i * .025), cx = x + Math.cos(an) * R, cy = y + L * .75 - i / N * L * 1.5 + Math.sin(an) * R * .16, z = L * (.045 + (Math.sin(an) > 0 ? .012 : 0));
          ctx.globalAlpha = ga * a; tlCube(ctx, cx, cy, z, an, Math.min(1, (q * N * 1.6 - i) / 2)); } }
      else if (D.fx === "tlcrownA") { ctx.globalCompositeOperation = "lighter"; const yy = y - L * (1.2 - Math.min(1, q / .6) * .78); ctx.globalAlpha = ga * a * .9; ctx.strokeStyle = "rgba(255,226,150,1)"; ctx.lineWidth = lw * 1.4; tlCrownPath(ctx, x, yy, L * .32, L * .3); ctx.stroke();
        ctx.globalAlpha = ga * a * .4; ctx.drawImage(glowSprite("rgba(255,214,120,1)"), x - L * .5, yy - L * .4, L, L * .8); for (let k = 0; k < 5; k++) { ctx.globalAlpha = ga * a * .8; ctx.drawImage(starSprite("rgba(255,236,190,1)"), x + (k - 2) * L * .16 - L * .03, yy - L * (k % 2 ? .02 : .17) - L * .03, L * .06, L * .06); } }
      else if (D.fx === "tlshapeA") { ctx.globalCompositeOperation = "lighter"; for (let k = 0; k < 14; k++) { const an = k / 14 * TAU + q * 2.2, R = L * (1.6 - q * .9), px = x + Math.cos(an) * R, py = y + Math.sin(an) * R * .55, z = L * .12;
          ctx.globalAlpha = ga * a * .85; if (D.sh === "orb") tlLantern(ctx, px, py - q * L * .3, z * .3, a); else { ctx.save(); ctx.translate(px, py); ctx.rotate(an + t * .0003); ctx.drawImage(tlShape(D, k % 2), -z / 2, -z / 2, z, z); ctx.restore(); } } }
    } catch (e) {} ctx.restore(); ctx.globalAlpha = ga; }; }
/* ---------- around the flagship: the black sun, the cracks, the cubes, the ring, the echo ---------- */
const TLX = { look: {}, crack: {} };
function tlOwnedN(pre) { try { let n = 0; const own = iaOwnedSet(); for (const k of own) if (k.startsWith(pre)) n++; return n; } catch (e) { return 0; } }
function tlSbK(u) { if (u !== G.me) return .5; let n = tlOwnedN("ts_sb_"); try { const C = cosOf(); for (const k of ["trailT1", "bannerT1", "frameT1"]) if (C.own[k]) n++; } catch (e) {} return Math.max(.15, Math.min(1, n / 7)); }
function tlRingN(u) { if (u !== G.me) return 0; try { const own = iaOwnedSet(); let n = 0; for (let j = 0; j < 12; j++) if (own.has(`ts_om${j}_th`)) n++; return n; } catch (e) { return 0; } }
function tlEscOf(u) { if (!u) return null; if (u === G.me) { try { return iaMySlot("escort"); } catch (e) { return null; } } const r = TLX.look[u]; return r && r.escort && IA_TH[r.escort.def] ? r.escort.def : null; }
setTimeout(() => { try { const X = window.udfXc; if (X && X.cosLook && !X.cosLook._tl) { const c0 = X.cosLook; X.cosLook = function (u) { return c0.apply(this, arguments).then(r => { try { TLX.look[u] = r; } catch (e) {} return r; }); }; X.cosLook._tl = 1; } } catch (e) {} }, 400);
/* gold light along the seams: cracks drawn once per hull and spread, kept only where the hull is */
function tlCrackCv(art, k) { const key = (art._tlk || (art._tlk = Math.random().toString(36).slice(2))) + Math.round(k * 7), C = TLX.crack; if (C[key]) return C[key]; const W = 256, H = 128, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  const n = 3 + Math.round(k * 9); x.lineCap = "round"; x.lineJoin = "round";
  for (let i = 0; i < n; i++) { let px = W * (.15 + iaRnd(i * 3.1) * .7), py = H * (.3 + iaRnd(i * 5.7) * .4); const an = iaRnd(i * 9.3) * TAU, steps = 4 + Math.round(k * 5); x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < steps; s++) { px += Math.cos(an + (iaRnd(i * 13 + s) - .5) * 1.6) * W * .05; py += Math.sin(an + (iaRnd(i * 7 + s) - .5) * 1.6) * H * .06; x.lineTo(px, py); }
    x.strokeStyle = "rgba(255,170,60,.55)"; x.lineWidth = 5; x.stroke(); x.strokeStyle = "rgba(255,236,180,1)"; x.lineWidth = 1.6; x.stroke(); }
  x.globalCompositeOperation = "destination-in"; x.drawImage(art, 0, 0, W, H); if (Object.keys(C).length > 24) TLX.crack = {}; return (TLX.crack[key] = c); }
/* pass 0 is behind the hull, pass 1 in front; (x, y) the hull's centre, L0 its half-length, face 1 or -1 (the stern is at -face) */
function tlAround(ctx, o) { const { x, y, L0, t, face, pass, th, esc, ringN, sbK, art, fade } = o, ga = ctx.globalAlpha, D = th && IA_TH[th];
  ctx.save(); ctx.globalAlpha = ga * (fade == null ? 1 : fade);
  try { const a0 = ctx.globalAlpha;
    if (pass === 0 && esc && IA_TH[esc]) { const sil = tlSil(IA_TH[esc].mon); if (sil) { const w = L0 * 1.3, h = w * sil.height / sil.width, ex = x - face * L0 * 1.2, ey = y - L0 * .28 + Math.sin(t * .0005) * L0 * .05; ctx.save(); ctx.translate(ex, ey); ctx.scale(face, 1); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a0 * (.22 + .06 * Math.sin(t * .0007)); ctx.drawImage(sil, -w / 2, -h / 2, w, h); ctx.restore(); } }
    if (pass === 0 && D && D.fx === "tlcorona") { const bx = x - face * L0 * .62, by = y - L0 * .42, R = L0 * .36; ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a0 * .45; ctx.drawImage(glowSprite("rgba(255,140,50,1)"), bx - R * 1.9, by - R * 1.9, R * 3.8, R * 3.8);
      ctx.lineWidth = Math.max(.8, L0 * .006); for (let k = 0; k < 20; k++) { const an = k / 20 * TAU + t * .00005, l = R * (1.12 + .16 * Math.sin(k * 2.7 + t * .0006)); ctx.globalAlpha = a0 * .5; ctx.strokeStyle = k % 2 ? "rgba(255,214,150,1)" : "rgba(255,130,50,1)"; ctx.beginPath(); ctx.moveTo(bx + Math.cos(an) * R, by + Math.sin(an) * R); ctx.lineTo(bx + Math.cos(an) * l, by + Math.sin(an) * l); ctx.stroke(); }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = a0 * .96; const g = ctx.createRadialGradient(bx - R * .3, by - R * .3, 0, bx, by, R); g.addColorStop(0, "rgba(22,12,20,1)"); g.addColorStop(1, "rgba(3,2,4,1)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, R, 0, TAU); ctx.fill(); }
    if (D && D.fx === "tlcube") { const n = 4; for (let k = 0; k < n; k++) { const an = t * .00025 + k / n * TAU, s = Math.sin(an); if ((pass === 0) !== (s < 0)) continue; const cx = x + Math.cos(an) * L0 * 1.05, cy = y + s * L0 * .3 - L0 * .05, z = L0 * (.05 + (s > 0 ? .01 : 0));
        ctx.globalAlpha = a0 * (s > 0 ? 1 : .8); tlCube(ctx, cx, cy, z, an * 1.3 + k, 1); const ph = ((t + k * 400) % 1600) / 1600; if (pass === 1 && ph < .35) { const q = ph / .35, sx = cx + face * z, ex = sx + face * L0 * 1.6 * q; ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a0 * .7 * (1 - q); ctx.strokeStyle = "rgba(255,214,130,1)"; ctx.lineWidth = Math.max(1, L0 * .012); const st = face > 0 ? Math.max(sx, ex - L0 * .25) : Math.min(sx, ex + L0 * .25); ctx.beginPath(); ctx.moveTo(st, cy); ctx.lineTo(ex, cy); ctx.stroke(); ctx.globalCompositeOperation = "source-over"; } } }
    if (ringN >= 12) { ctx.globalCompositeOperation = "lighter"; for (let i = 0; i < 60; i++) { const an = i / 60 * TAU + t * .00003, s = Math.sin(an); if ((pass === 0) !== (s < 0)) continue; const big = i % 5 === 0, r0 = big ? 1.24 : 1.28, r1 = 1.34;
        ctx.globalAlpha = a0 * (big ? .75 : .5); ctx.strokeStyle = big ? "rgba(255,214,140,1)" : "rgba(143,176,224,1)"; ctx.lineWidth = Math.max(.8, L0 * (big ? .012 : .007)); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * L0 * r0, y + s * L0 * r0 * .42); ctx.lineTo(x + Math.cos(an) * L0 * r1, y + s * L0 * r1 * .42); ctx.stroke(); } }
    if (pass === 1 && D && D.fx === "tlseal" && art) { const cv = tlCrackCv(art, sbK || .5); ctx.save(); ctx.translate(x, y); ctx.scale(face, 1); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a0 * (.62 + .26 * Math.sin(t * .0011)); ctx.drawImage(cv, -L0, -L0 / 2, L0 * 2, L0); ctx.restore(); }
  } catch (e) {} ctx.restore(); }
/* in battle, round every flagship */
{ const b0 = ascBat; ascBat = function (ctx, e, x, y, L0, d, fade, face, pass, lo) { const r = b0.apply(this, arguments); try { if (!lo && e && e.dead == null) { const th = iaThOf(e.u), esc = tlEscOf(e.u), ringN = tlRingN(e.u);
      if ((th && /^ts_/.test(th)) || esc || ringN >= 12) tlAround(ctx, { x, y, L0, t: performance.now(), face, pass, th, esc, ringN, sbK: tlSbK(e.u), art: th === "ts_sb_th" ? shipArtSoon("flagship", e.acc, "side") : null, fade }); } } catch (er) {} return r; }; }
/* ---------- the Armory / Locker / reveal stage for theme thrusters, arrivals and echoes ---------- */
const tlOwn = th => !!th && /^ts_/.test(th) && IA_TH[th] && /^(thruster|warp|escort)$/.test(iaFamOf(th));
function tlStage(cv, th) { if (!cv) return; if (cv._raf && !cv._tl) { cancelAnimationFrame(cv._raf); cv._raf = 0; } cv._ia = th; if (cv._raf) return; cv._tl = 1; const acc = iaAcc(), stars = []; for (let i = 0; i < 70; i++) stars.push([iaRnd(i * 3.1), iaRnd(i * 7.7), .3 + iaRnd(i * 1.3) * .7]);
  const loop = () => { if (!cv.isConnected) { cv._raf = 0; cv._tl = 0; return; } const cur = cv._ia; if (!tlOwn(cur)) { cv._raf = 0; cv._tl = 0; cv._ia = null; iaStage(cv, cur); return; } cv._raf = requestAnimationFrame(loop);
    const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext("2d"), t = performance.now(), D = IA_TH[cur], fam = iaFamOf(cur); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#03060e"; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * .5, H * .55, 0, W * .5, H * .55, Math.max(W, H) * .7); g.addColorStop(0, `rgba(${D.o},.16)`); g.addColorStop(1, "rgba(3,6,14,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const [x, y, a] of stars) { ctx.globalAlpha = a * .6; ctx.fillStyle = "#cfe0ff"; ctx.fillRect(fam === "warp" ? x * W : ((x * W - t * .006 * a * dp) % W + W) % W, y * H, dp, dp); } ctx.globalAlpha = 1;
    const art = shipArtSoon("flagship", acc, "side"); if (!art) return;
    if (fam === "warp") { const per = 3600, q = (t % per) / per, L0 = Math.min(W * .26, H * .55), x = W * .55, y = H * .52;
      if (D.fx === "tlomart" && q < .7) tlOmArt(ctx, D, x, y, L0, q / .7, dp); if (D.fx === "tleclA" && q < .7) { const qq = q / .7; tlEclBack(ctx, x, y, L0, qq, qq < .15 ? qq / .15 : qq > .7 ? (1 - qq) / .3 : 1, t); }
      ctx.globalAlpha = Math.min(1, q / .25); ctx.drawImage(art, x - L0, y - L0 / 2, L0 * 2, L0); ctx.globalAlpha = 1; if (q < .7) { ctx._tlBack = 1; try { iaArrOne(ctx, D, x, y, L0, q / .7, dp, t); } finally { ctx._tlBack = 0; } } return; }
    const L0 = Math.min(W * .3, H * .44), x = W * (fam === "escort" ? .64 : .6), y = H * .5 + Math.sin(t * .0007) * H * .012, own = fam === "thruster" ? cur : null, esc = fam === "escort" ? cur : null;
    const ringN = D.fx === "tlsigil" ? tlRingN(G.me) : 0, o = { x, y, L0, t, face: 1, th: own, esc, ringN: ringN >= 12 ? 12 : 0, sbK: tlSbK(G.me), art, fade: 1 };
    tlAround(ctx, Object.assign(o, { pass: 0 }));
    if (D.fx === "tlsigil" && ringN < 12) { ctx.save(); ctx.globalCompositeOperation = "lighter"; for (let i = 0; i < 60; i++) { const an = i / 60 * TAU - Math.PI / 2, lit = i < ringN * 5; ctx.globalAlpha = lit ? .75 : .14; ctx.strokeStyle = i % 5 === 0 ? "rgba(255,214,140,1)" : "rgba(143,176,224,1)"; ctx.lineWidth = Math.max(1, L0 * .008);
        ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * L0 * 1.24, y + Math.sin(an) * L0 * .52); ctx.lineTo(x + Math.cos(an) * L0 * 1.32, y + Math.sin(an) * L0 * .56); ctx.stroke(); } ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * .0005) * .01); ctx.drawImage(art, -L0, -L0 / 2, L0 * 2, L0); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .82 + .18 * Math.sin(t * .03);
    const thr = art.thr || [[-.92, -.045], [-.92, .03], [-.92, .075]], axA = art.ang != null ? art.ang : Math.PI, fli = .94 + .06 * Math.sin(t * .04), fc = FLAG_GLOW[playerFac(G.me)] || 0x2aa6ff;
    iaFlagPlume(ctx, thr, axA, L0, 1, fli, t, dp, false, own || iaMySlot("thruster"), `rgba(${fc >> 16},${fc >> 8 & 255},${fc & 255},1)`, "255,120,90", 1.7); ctx.restore();
    tlAround(ctx, Object.assign(o, { pass: 1 }));
    if (D.fx === "tlsigil") { ctx.save(); ctx.font = `600 ${Math.round(11 * dp)}px ${typeof cssFont === "function" ? cssFont() : "system-ui"}`; ctx.fillStyle = "rgba(220,230,255,.75)"; ctx.textAlign = "center"; ctx.fillText(`${ringN} of 12 sigils · ${ringN * 5} of 60 marks lit`, W / 2, 18 * dp); ctx.restore(); } };
  cv._raf = requestAnimationFrame(loop); }
{ const st0 = iaStage; iaStage = function (cv, th, opt) { if (tlOwn(th)) return tlStage(cv, th); if (cv && cv._tl) { if (cv._raf) cancelAnimationFrame(cv._raf); cv._raf = 0; cv._tl = 0; cv._ia = null; } return st0.apply(this, arguments); }; }
/* the Locker's tiles for echoes */
setTimeout(() => { try { const p0 = lk2IaPaint; lk2IaPaint = function (x, W, H, def, dp) { const D = IA_TH[def]; if (!D || iaFamOf(def) !== "escort") return p0.apply(this, arguments);
    x.fillStyle = "#04060e"; x.fillRect(0, 0, W, H); const sil = tlSil(D.mon); if (sil) { const w = W * .86, h = Math.min(H * .9, w * sil.height / sil.width), ww = h * sil.width / sil.height; x.globalCompositeOperation = "lighter"; x.globalAlpha = .55; x.drawImage(sil, (W - ww) / 2, (H - h) / 2, ww, h); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; }
    else setTimeout(() => { document.querySelectorAll(`canvas.lk2iat[data-d="${def}"]`).forEach(c => { c._d = null; }); try { lk2Thumbs(document); } catch (e) {} }, 900); }; } catch (e) {} }, 0);
/* ---------- finds: after the fights the plan names, the server rolls ---------- */
const TLR = { off: 0 };
const tlOn = () => G.mode === "online" && !!(window.udfBk && window.udfBk.thRoll) && !TLR.off && typeof iaOnline === "function" && iaOnline();
function tlLinesOf(rep) { const out = []; if (!rep || rep.test || !S) return out; const T = now(); let m = null; try { m = msKeyOf(rep); } catch (e) {}
  const seg = (a) => Array.isArray(a) ? (a[0] | 0) - (a[1] | 0) : 0;
  const boss = rep.wb && rep.wbSeg ? (seg(rep.wbSeg) > 0 ? { kill: rep.wbSeg[1] === 0 } : null) : rep.omega && rep.omSeg ? (seg(rep.omSeg) > 0 ? { kill: rep.omSeg[1] === 0 } : null) : rep.sbk && rep.sbSeg ? (seg(rep.sbSeg) > 0 ? { kill: rep.sbSeg[1] === 0 } : null) : null;
  const fight = m ? { kill: !!m.kill } : boss; if (!fight) return out;
  const big = !!boss || (m && /^[st]$/.test((typeof bkKind === "function" && bkKind(m.set)) || MS_KIND[m.set] || ""));
  const raid = m && (typeof bkKind === "function" ? bkKind(m.set) : "") === "f";
  try { const k = omenKey(T); if (k && !raid) out.push(["om", String(OMEN_K.indexOf(k)), fight.kill]); } catch (e) {}
  try { const F = finNow(T), D = F && FIN_EV[F.k]; if (D) { if (D.typ === "eclipse") out.push(["ecl", null, fight.kill]); else if (D.typ !== "omen" && D.ch >= 1 && D.ch <= 10 && big) out.push(["sb", null, fight.kill]); } } catch (e) {}
  if (m && /^m:(pn_cq|pnc_cq|pn_cqf)$/.test(m.key)) out.push(["lat", null, !!m.kill]);
  if (m) { const g = /^m:#gs(\d+)$/.exec(m.key); if (g) out.push(["gsc", g[1], !!m.kill]); }
  try { const h = TL_HK[holBase()]; if (h) out.push(["hday", h, fight.kill]); } catch (e) {}
  if (m && m.kill && /^m:[a-z]+$/.test(m.key) && TL_ECH[m.key.slice(2)]) out.push(["ech", m.key.slice(2), true]);
  return out; }
function tlReveal(g) { try { if (IA_TH[g.def]) { iaReveal(g); const yr = g.pv && g.pv[0] && g.pv[0].yr, ech = iaFamOf(g.def) === "escort"; if (yr || ech) setTimeout(() => { const em = document.querySelector(".iarev .iarevin em"), sm = document.querySelector(".iarev .iarevin small"); if (yr && em && !/·/.test(em.textContent)) em.textContent += ` · ${yr}`; if (ech && sm) sm.textContent = sm.textContent.replace(" cosmetic ", " echo escort "); }, 60); return; }
    const x = { k: "c" + g.id, id: g.id, def: g.def, name: `${g.name} #${g.serial}`, rar: g.rar, serial: g.serial, minted: g.minted, src: "lk" }; VS.list = [x]; vsOpen(x.k); try { SFX.fanfare(g.rar >= 6); } catch (e) {} } catch (e) {} }
async function tlRoll(rep) { if (!tlOn()) return; const L = tlLinesOf(rep); if (!L.length) return; const id = String(rep.id || rep.at || now()).replace(/[^\w-]/g, "").slice(0, 40);
  for (const [line, arg, kill] of L) { try { const r = await window.udfBk.thRoll(line, arg, kill, ("t" + line + id).slice(0, 70)); if (!r) continue; if (r.v) iaSet(r.v);
      if (r.ok && r.got) { IA.justGot = r.got.id; setTimeout(() => tlReveal(r.got), 3200); S.log && S.log.unshift({ t: S.t, msg: `${r.got.name} #${r.got.serial} found: ${IA_SRC["th:" + line] || "a theme line"}.`, kind: "win" }); changed = true; dirty(); } }
    catch (e) { if (typeof bkMiss === "function" && bkMiss(e)) { TLR.off = 1; return; } } } }
{ const a0 = addReport; addReport = function (rep) { const r = a0.apply(this, arguments); try { if (rep && !rep.test) setTimeout(() => tlRoll(rep), 1300); } catch (e) {} return r; }; }
/* the Exchange: a holiday piece's year beside its number */
setTimeout(() => { try { const c0 = xcCard; xcCard = function (item, extra, rar) { try { const yr = item && /^ts_/.test(item.def || "") && Array.isArray(item.pv) && item.pv[0] && item.pv[0].yr; if (yr && !String(item.name || "").includes(" · " + yr)) item = Object.assign({}, item, { name: `${item.name} · ${yr}` }); } catch (e) {} const h = c0.call(this, item, extra, rar); try { if (item && /^ts_ech_/.test(item.def || "")) return h.replace(/ cosmetic(?=[ <·])/, " echo escort"); } catch (e) {} return h; }; } catch (e) {} }, 50);
/* theme pieces are found, never crafted: the Workshop keeps only salvage for them */
setTimeout(() => { try { const w0 = iaWorkHTML; iaWorkHTML = function (def) { const h = w0.apply(this, arguments); if (!/^ts_/.test(def || "")) return h; return h.replace(/<button class="btn ghost sm" data-act="iaCraft"[^>]*>[^<]*<\/button>/, `<small class="note">Found only in play: ${esc((IA_TH[def] && IA_TH[def].src) || "theme events")}</small>`); }; } catch (e) {} }, 60);
