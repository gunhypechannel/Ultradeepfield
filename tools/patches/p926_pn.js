/* ---------- v926 the Titans remastered in battle ----------
   Owner: "New titan bosses look way to small in battle simulation and we need to create unique attacks for all of them that work well
   with their models limited mobility, make use it to our advantage for slower heavier movement". Like Anima's Manifestations, a Titan
   now IS the field: its painting fills the screen behind the fight (the face or core held high, the body falling away into space where
   the fleet is, every ship drawn small before it), breathing very slowly. It barely moves; it attacks through the space around it.
   Four attacks each, taken from its own abilities: every one is telegraphed (its banner, a glow gathering at the source, the Titan
   leaning in over two seconds) and then lands heavily (a slow sweep, a shockwave, falling strikes, an advancing wall, a gravity well,
   lightning, a fracture in space), with a shake and a moment of slow motion. A component that breaks flares and the Titan recoils; a
   second form opens with its own reveal. */
const PN_FX = {
  /* key: [painting, [focal x, y] in the painting, colour, attacks [[name, effect]] x4, second form] */
  pn_sol: ["sol", [.45, .45], "255,176,74", [["Solar Flare Barrage", "rain"], ["Coronal Mass Ejection", "wall"], ["Magnetic Storm", "arcs"], ["Stellar Heart Exposure", "nova"]]],
  pn_ves: ["ves", [.8, .33], "184,140,255", [["Dimensional Wing Sweep", "sweep"], ["Reality Fracture", "crack"], ["Veil Shift", "nova"], ["Gravitational Heart Exposure", "pull"]]],
  pn_nex: ["nex", [.5, .26], "106,255,138", [["Root Expansion", "roots"], ["Bioelectric Storm", "arcs"], ["Planetary Assimilation", "pull"], ["Neural Heart Exposure", "nova"]]],
  pn_xer: ["xer", [.5, .3], "213,140,255", [["Reality Bloom", "rain"], ["Dimensional Fracture", "crack"], ["Crystal Resonance", "wave"], ["Singular Heart Exposure", "pull"]]],
  pn_aur: ["aur", [.5, .13], "159,212,255", [["Fortress Artillery", "rain"], ["Defensive Spire Activation", "sweep"], ["Celestial Shield Matrix", "wave"], ["Eternal Core Exposure", "nova"]]],
  pn_aurs: ["aur_s", [.5, .16], "190,220,255", [["Sanctuary Breach", "wall"], ["Bastion's Wrath", "sweep"], ["Fortress Artillery", "rain"], ["Eternal Core Exposure", "nova"]], 1],
  pn_shv: ["shv_r", [.45, .13], "207,230,255", [["Celestial Judgment", "rain"], ["Guardian's Decree", "sweep"], ["Radiant Nova", "nova"], ["Celestial Balance", "wave"]]],
  pn_shvf: ["shv_f", [.42, .21], "190,120,255", [["Eclipse Judgment", "rain"], ["Gravitational Collapse", "pull"], ["Dark Celestial Nova", "nova"], ["Reality Suppression", "crack"]], 1],
  pn_qtz: ["qtz_r", [.74, .13], "106,232,255", [["Celestial Lightning", "arcs"], ["Tempest Wings", "wall"], ["Thunder Crown", "rain"], ["Radiant Skyfire", "sweep"]]],
  pn_qtzf: ["qtz_f", [.8, .14], "255,90,140", [["Abyssal Lightning", "arcs"], ["Crimson Tempest", "wall"], ["Void Cyclone", "pull"], ["Dimensional Thunder", "rain"]], 1],
  pn_tha: ["tha", [.5, .18], "122,216,255", [["Tidal Displacement", "wall"], ["Oceanic Storm", "arcs"], ["Worldforming Pulse", "wave"], ["Planetary Energy Harvest", "pull"]]],
  pn_ifx: ["ifx_r", [.5, .3], "255,190,90", [["Solar Judgment", "sweep"], ["Purifying Firestorm", "rain"], ["Celestial Inferno", "wall"], ["Radiant Flame Nova", "nova"]]],
  pn_ifxf: ["ifx_f", [.47, .22], "255,80,40", [["Molten Meteor Storm", "rain"], ["Hellfire Eruption", "roots"], ["Volcanic Rupture", "crack"], ["Infernal Cataclysm", "nova"]], 1],
  /* Anima's objective and hunt fights: his sealed body fills the field behind them (the objectives stay as targets you can see) */
  ancrwn: ["anima_sealed_upper", [.5, .18], "255,212,122", [["Crown of Judgment", "rain"], ["Halo Lance", "sweep"], ["Glyph Prison", "wave"], ["Radiant Decree", "nova"]], 0, "an"],
  anarm: ["anima_sealed_upper", [.5, .3], "255,212,122", [["Divine Bulwark", "wave"], ["Gauntlet Strike", "sweep"], ["Judgment Rain", "rain"], ["Armour Nova", "nova"]], 0, "an"],
  ancdest: ["anima_sealed_lower", [.42, .3], "255,140,70", [["Chain Lash", "sweep"], ["Binding Links", "pull"], ["Infernal Roar", "wave"], ["Molten Spit", "rain"]], 0, "an"],
  andcor: ["anima_sealed_lower", [.42, .3], "200,150,255", [["Core Pulse", "wave"], ["Dimensional Rift", "crack"], ["Gravity Sink", "pull"], ["Core Flare", "nova"]], 0, "an"],
  anctd: ["anima_sealed_lower", [.42, .3], "150,220,255", [["Temporal Surge", "sweep"], ["Time Fracture", "crack"], ["Echo Pulse", "wave"], ["Chrono Storm", "arcs"]], 0, "an"],
  angrv: ["anima_sealed_lower", [.42, .3], "140,150,255", [["Gravity Anchor", "pull"], ["Mass Collapse", "wave"], ["Bent Space", "crack"], ["Falling Debris", "rain"]], 0, "an"],
  anexec: ["anima_sealed", [.5, .2], "255,212,122", [["Executioner's Blade", "sweep"], ["Judgment Rain", "rain"], ["Soul Chain", "pull"], ["Final Sentence", "nova"]], 0, "an", 1],
  anwyrm: ["anima_awakened", [.5, .22], "190,150,255", [["Eternity Coil", "pull"], ["Breath of Ages", "sweep"], ["Scale Storm", "rain"], ["Endless Roar", "wave"]], 0, "an", 1],
  anfrac: ["anima_sealed_lower", [.42, .3], "180,140,255", [["Fractured Howl", "wave"], ["Shard Rain", "rain"], ["Splintered Space", "crack"], ["Gravity Maw", "pull"]], 0, "an"]
};
const PN_BIMG = {};
/* the painting, with its edges and its lower part fading into space so the fleet sits in open sky */
function pnImg(art, wide, dir) { const f = art + (wide ? "_w" : ""), o = PN_BIMG[f]; if (o) return o.c || null; const O = PN_BIMG[f] = { c: null }, im = new Image();
  im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "destination-in";
    const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(.1, "#000"); g.addColorStop(.58, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    const h = x.createLinearGradient(0, 0, c.width, 0); h.addColorStop(0, "rgba(0,0,0,0)"); h.addColorStop(.12, "#000"); h.addColorStop(.88, "#000"); h.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = h; x.fillRect(0, 0, c.width, c.height); O.c = c; } catch (e) {} };
  im.src = `art/${dir || "pn"}/${f}.webp`; return null; }
function pnbInit(b) { if (b.pnb !== undefined) return b.pnb; if (typeof anbInit === "function" && anbInit(b)) return b.pnb = null; /* Anima's own presentation first */ const i = (b.Q || []).findIndex(q => q && PN_FX[q.k]); if (i < 0) return b.pnb = null; const F = PN_FX[b.Q[i].k], end = b.end || 20;
  /* four heavy attacks spread through the fight; each one gathers for 2.2 s, then lands for 2.6 s */
  const ev = F[3].map(([n, fx], j) => ({ n, fx, t0: Math.max(1.2, end * [.1, .32, .54, .76][j]), seed: j * 7 + 3 }));
  return b.pnb = { i, F, ev, broke: {}, flare: [], ban: null, lean: 0, rec: 0, rev: F[4] ? 1 : 0 }; }
const PN_TEL = 2.2, PN_HIT = 2.6;
/* the Titan fills the field */
function pnBack(ctx, b, W, H, t, T, d, lo) { const A = pnbInit(b); if (!A) return; const i = A.i, F = A.F;
  const fade = b.n[i] > 0 ? 1 : b.deadAt[i] != null ? clamp(1 - (T - b.deadAt[i]) / 2.2, 0, 1) : 1; if (fade <= 0) { A.box = null; return; }
  const port = H > W * 1.05, img = pnImg(F[0], !port && (!F[5] || F[6]), F[5]), m0 = Math.min(W, H);
  /* slow and heavy: a long breath, a lean toward the fleet while an attack gathers, a slow recoil when it lands or a part breaks */
  let lean = 0; for (const m of A.ev) { const u = (T - m.t0) / PN_TEL; if (u > 0 && u < 1) lean = Math.max(lean, Math.sin(u * Math.PI / 2)); else if (u >= 1 && u < 1 + PN_HIT / PN_TEL) lean = Math.max(lean, 1 - (u - 1) / (PN_HIT / PN_TEL)); }
  A.lean += (lean - A.lean) * .04; A.rec *= .96; const br = 1 + .012 * Math.sin(t * .00022) + .035 * A.lean - .02 * A.rec;
  const ar = img ? img.width / img.height : (port ? .7 : 2), fp = port ? F[1] : [F[1][0], Math.min(.6, F[1][1] * .9 + .05)];
  const h = Math.max(port ? H * .9 : H * 1.02, W * 1.02 / ar) * br, w = h * ar, fy = H * (port ? .27 : .3);
  const cx = clamp(W / 2 + (.5 - fp[0]) * w, W - w / 2, w / 2), cy = fy + (.5 - fp[1]) * h + Math.sin(t * .00017) * m0 * .006 + A.lean * m0 * .015;
  ctx.save(); ctx.globalAlpha = fade * (A.rev ? clamp((T - .2) / 2.4, 0, 1) : 1);
  if (img) ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h); else { ctx.globalCompositeOperation = "lighter"; ctx.drawImage(glowSprite(`rgba(${F[2]},1)`), W * .1, H * .02, W * .8, H * .6); ctx.globalCompositeOperation = "source-over"; }
  const ex = cx + (fp[0] - .5) * w, ey = cy + (fp[1] - .5) * h;
  if (!lo) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fade * (.1 + .05 * Math.sin(t * .0009) + .25 * A.lean); ctx.drawImage(glowSprite(`rgba(${F[2]},1)`), ex - m0 * .45, ey - m0 * .35, m0 * .9, m0 * .7); }
  /* a second form's reveal: a slow white flash out of which the new body rises */
  if (A.rev && T < 3) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = clamp(1 - T / 3, 0, 1) * .7; ctx.fillStyle = `rgba(${F[2]},1)`; ctx.fillRect(0, 0, W, H); if (!A.revB) { A.revB = 1; A.ban = { txt: "Second form", sub: b.Q[i].n || "", t, big: true }; } }
  ctx.restore(); A.box = { cx, cy, w: w * .5, h: h * .8 }; A.src = { x: ex, y: ey }; }
/* its squad is the painting: nothing to draw; hits land across its body */
function pnbSq(b, q, i, W) { (b.geo || (b.geo = []))[i] = Object.assign((b.geo || [])[i] || {}, { L: W * .32 }); return true; }
/* the attacks */
function pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H) { const A = pnbInit(b); if (!A || !A.src) return; const F = A.F, C = F[2], S0 = A.src, foes = [];
  (b.Q || []).forEach((q, j) => { if (q && q.side !== b.Q[A.i].side && b.n[j] > 0 && scr[j]) foes.push(scr[j]); });
  const fc = foes.length ? { x: foes.reduce((s, p) => s + p.x, 0) / foes.length, y: foes.reduce((s, p) => s + p.y, 0) / foes.length } : { x: W / 2, y: H * .8 }, m0 = Math.min(W, H);
  const gl = (c, x, y, r, a) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); }, col = a => `rgba(${C},${a})`, rnd = k => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  /* a part breaking: the component's flare */
  (b.Q || []).forEach((q, j) => { if (!q || !/^pnc_/.test(q.k) || q.side === "a" || A.broke[j] || !(b.n[j] <= 0) || b.deadAt[j] == null || !scr[j]) return; A.broke[j] = 1; A.flare.push({ x: scr[j].x, y: scr[j].y, t0: T }); A.rec = 1; b.shake = Math.max(b.shake || 0, 10 * d); A.ban = { txt: `${(AL[q.k] || {}).n || "A component"} breaks`, sub: "The Titan reels", t }; try { SFX.blast && SFX.blast(1.6, 0); } catch (e) {} });
  for (const f of A.flare) { const u = (T - f.t0) / 1.8; if (u < 0 || u > 1) continue; gl("rgba(255,255,255,1)", f.x, f.y, m0 * (.05 + .25 * u), (1 - u) * .9); gl(col(1), f.x, f.y, m0 * (.1 + .4 * u), (1 - u) * .6); }
  for (const m of A.ev) { const e = T - m.t0; if (e < 0 || e > PN_TEL + PN_HIT) continue; const tel = e < PN_TEL, u = tel ? e / PN_TEL : (e - PN_TEL) / PN_HIT, fade = tel ? 1 : Math.min(1, (1 - u) / .25);
    if (!m.s) { m.s = 1; A.ban = { txt: `⚠ ${m.n}`, sub: "", t }; try { hcSfx(m.fx === "pull" ? "pull" : m.fx === "nova" || m.fx === "rain" ? "hymn" : "silence", 0); } catch (x) {} }
    if (!tel && !m.h) { m.h = 1; b.shake = Math.max(b.shake || 0, (m.fx === "nova" || m.fx === "wall" ? 20 : 13) * d); b.slowUntil = Math.max(b.slowUntil || 0, t + 1100); if (m.fx === "nova") b.flash = Math.max(b.flash || 0, .4); try { SFX.blast && SFX.blast(m.fx === "nova" ? 2.2 : 1.7, 0); } catch (x) {} }
    /* the gathering: light drawn in toward the source, the source swelling */
    if (tel) { const n = lo ? 10 : 26; for (let j = 0; j < n; j++) { const k = (u * 1.4 + j / n) % 1, a = j * 2.39 + u * 3, r = m0 * .55 * (1 - k); gl(j % 3 ? col(1) : "rgba(255,255,255,1)", S0.x + Math.cos(a) * r, S0.y + Math.sin(a) * r * .6, (2 + 3 * k) * d, .8 * k); }
      gl(col(1), S0.x, S0.y, m0 * (.05 + .14 * u), .45 + .4 * u); gl("rgba(255,255,255,1)", S0.x, S0.y, m0 * .03 * (1 + 2 * u), .6 * u);
      if (m.fx === "rain" || m.fx === "roots") for (const p of foes.slice(0, 6)) { ctx.globalAlpha = .5 * u; ctx.strokeStyle = col(1); ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.ellipse(p.x, p.y, 30 * d * (1.6 - u * .6), 14 * d * (1.6 - u * .6), 0, 0, TAU); ctx.stroke(); }
      if (m.fx === "wall") { ctx.globalAlpha = .25 * u; ctx.fillStyle = col(1); ctx.fillRect(0, S0.y - 2 * d, W, 4 * d); }
      continue; }
    /* the strike */
    if (m.fx === "sweep") { const a0 = Math.atan2(fc.y - S0.y, fc.x - S0.x), sw = (u - .5) * 1.1, L = Math.max(W, H) * 1.5, ex = S0.x + Math.cos(a0 + sw) * L, ey = S0.y + Math.sin(a0 + sw) * L, wd = m0 * .07 * fade;
      ctx.globalAlpha = .8 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = wd; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(S0.x, S0.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = wd * .3; ctx.stroke(); gl(col(1), S0.x, S0.y, m0 * .12, .8 * fade); }
    else if (m.fx === "wave") { for (let j = 0; j < 4; j++) { const k = clamp(u * 1.3 - j * .12, 0, 1), r = m0 * 1.3 * k; ctx.globalAlpha = (1 - k) * .75 * fade; ctx.strokeStyle = j % 2 ? "rgba(255,255,255,1)" : col(1); ctx.lineWidth = (9 - j * 2) * d; ctx.beginPath(); ctx.ellipse(S0.x, S0.y, r, r * .62, 0, 0, TAU); ctx.stroke(); } }
    else if (m.fx === "rain") { for (const [n, p] of foes.slice(0, 7).entries()) { const k = clamp((u - n * .06) / .35, 0, 1), y0 = -40 * d, y = y0 + (p.y - y0) * k * k, x = p.x + (1 - k) * (rnd(m.seed + n) - .5) * W * .2;
        if (k < 1) { ctx.globalAlpha = .9; ctx.strokeStyle = col(1); ctx.lineWidth = 6 * d; ctx.beginPath(); ctx.moveTo(x, y - 60 * d); ctx.lineTo(x, y); ctx.stroke(); gl("rgba(255,255,255,1)", x, y, 14 * d, .9); }
        else { const z = clamp((u - n * .06 - .35) / .4, 0, 1); gl(col(1), p.x, p.y, (30 + 60 * z) * d, (1 - z) * .9); gl("rgba(255,255,255,1)", p.x, p.y, (12 + 20 * z) * d, (1 - z)); } } }
    else if (m.fx === "wall") { const y = S0.y + (H * 1.05 - S0.y) * u, g = ctx.createLinearGradient(0, y - m0 * .16, 0, y + m0 * .03); g.addColorStop(0, col(0)); g.addColorStop(.75, col(.75 * fade)); g.addColorStop(1, `rgba(255,255,255,${.9 * fade})`); ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, y - m0 * .16, W, m0 * .19);
      for (let j = 0; j < (lo ? 6 : 14); j++) gl(col(1), (j + .5) / (lo ? 6 : 14) * W, y + Math.sin(T * 3 + j) * 6 * d, 18 * d, .6 * fade); }
    else if (m.fx === "pull") { for (let j = 0; j < 5; j++) { const k = (u * 1.6 + j * .2) % 1, r = m0 * .5 * (1 - k); ctx.globalAlpha = k * .55 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = 2.5 * d; ctx.beginPath(); ctx.ellipse(fc.x, fc.y, r, r * .5, T * .3, 0, TAU); ctx.stroke(); }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .55 * fade; ctx.fillStyle = "#05010c"; ctx.beginPath(); ctx.arc(fc.x, fc.y, m0 * .045 * (1 + u), 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter"; gl(col(1), fc.x, fc.y, m0 * .09, .5 * fade); }
    else if (m.fx === "arcs") { ctx.globalAlpha = .9 * fade; ctx.strokeStyle = (T * 12 | 0) % 2 ? "rgba(255,255,255,1)" : col(1); ctx.lineWidth = 2.5 * d; const pts = [S0].concat(foes.slice(0, 5));
      for (let j = 0; j + 1 < pts.length; j++) { const a = pts[j], c = pts[j + 1]; ctx.beginPath(); ctx.moveTo(a.x, a.y); for (let s = 1; s <= 7; s++) { const k = s / 7, jx = (rnd(m.seed + j * 9 + s + (T * 9 | 0)) - .5) * 40 * d * (s < 7 ? 1 : 0); ctx.lineTo(a.x + (c.x - a.x) * k + jx, a.y + (c.y - a.y) * k + jx * .6); } ctx.stroke(); gl(col(1), c.x, c.y, 26 * d, .7 * fade); } }
    else if (m.fx === "crack") { ctx.globalAlpha = .9 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = 3 * d; const k = Math.min(1, u * 2.2);
      for (let j = 0; j < 5; j++) { let x = fc.x, y = fc.y, a = j / 5 * TAU + rnd(m.seed + j) * .6; ctx.beginPath(); ctx.moveTo(x, y); for (let s = 0; s < 8 * k; s++) { a += (rnd(m.seed + j * 13 + s) - .5) * .9; x += Math.cos(a) * m0 * .05; y += Math.sin(a) * m0 * .035; ctx.lineTo(x, y); } ctx.stroke(); }
      gl("rgba(255,255,255,1)", fc.x, fc.y, m0 * .06 * (1 + u), .8 * fade); }
    else if (m.fx === "roots") { for (const [n, p] of foes.slice(0, 6).entries()) { const k = clamp((u - n * .05) / .3, 0, 1), top = H + 20 * d - (H + 20 * d - p.y + 30 * d) * Math.sin(k * Math.PI / 2);
        ctx.globalAlpha = .9 * fade; ctx.strokeStyle = col(1); ctx.lineWidth = 7 * d * (1 - k * .4); ctx.beginPath(); ctx.moveTo(p.x - 18 * d, H + 20 * d); ctx.quadraticCurveTo(p.x + 26 * d * Math.sin(n), (H + top) / 2, p.x, top); ctx.stroke(); gl(col(1), p.x, top, 22 * d, .8 * k * fade); } }
    else if (m.fx === "nova") { const k = Math.min(1, u * 1.6); gl("rgba(255,255,255,1)", S0.x, S0.y, m0 * (.1 + .9 * k), (1 - k) * .9); gl(col(1), S0.x, S0.y, m0 * (.2 + 1.2 * k), (1 - k) * .7);
      ctx.globalAlpha = (1 - k) * .6; ctx.strokeStyle = col(1); ctx.lineWidth = 3 * d; for (let j = 0; j < 16; j++) { const a = j / 16 * TAU + m.seed; ctx.beginPath(); ctx.moveTo(S0.x + Math.cos(a) * m0 * .1 * k, S0.y + Math.sin(a) * m0 * .1 * k); ctx.lineTo(S0.x + Math.cos(a) * m0 * 1.2 * k, S0.y + Math.sin(a) * m0 * 1.2 * k); ctx.stroke(); } } }
  ctx.restore();
  /* the banner: the attack's name while it gathers */
  const B = A.ban; if (B && t - B.t < 2600) { const a = Math.min(1, (t - B.t) / 300, (2600 - (t - B.t)) / 500); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = "center"; ctx.font = `700 ${Math.round((B.big ? 22 : 17) * d)}px system-ui,sans-serif`; ctx.shadowColor = `rgba(${C},1)`; ctx.shadowBlur = 14 * d; ctx.fillStyle = "#fff";
    ctx.fillText(B.txt.toUpperCase(), W / 2, H * .22); if (B.sub) { ctx.font = `500 ${Math.round(12 * d)}px system-ui,sans-serif`; ctx.fillStyle = `rgba(${C},1)`; ctx.fillText(B.sub, W / 2, H * .22 + 20 * d); } ctx.restore(); } }
