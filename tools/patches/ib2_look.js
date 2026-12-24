/* ---------- v1315 THE INVASION BOSS SETS ON THE HULL (needs ib1_sets.js, st1_setfx.js, sg1_sig.js, sg2_bestiary.js).
   Each new boss set gets a hull element of its own (SFX_FAMK) and a signature motif drawn from the boss (SG_DEF), so no two look alike:
   - crown: the Alpha Sovereigns' crown of blades over the hull (I straight, II curved, III crystal, IV leaf blades), the swarm below it;
   - rebuild: the Continuum's resurrection: hull fragments drifting apart and locking back into place under a red scan; the Arks with a
     ring of resurrection chambers, the commanders with a command frame and their own glyph;
   - manif: Anima's Manifestations: light falling from above (the Upper), fire fissures below (the Infernal), a region's energy
     streaming in (the Conduit of Punishment);
   - wheel: Vaelthar's gold wheel behind the ship, its rune rings turning against each other, the six stabilizer nodes;
   - aegis: Aexion's holographic hexagonal shield at the bow and its energy blade sweeping on the attack;
   - sphinx: Khezaroth's singularity ahead of the bow, the three rune anchors round the hull, floating pyramids;
   - gaze: Medusara's twin red beams sweeping slowly from the bow, gold serpent heads swaying, a violet storm below;
   - elem: each Elemental's own shape: Gravemorn's two great crescents, Ignaroth's horned crown and lava, Auricor's golden compass and
     pillar of light, Voltaris' stacked crescents round a vortex, Viridrax's star of thorn blades round a green eye.
   The rest take an existing motif in a variant and element of their own (the Central Neural Nexus' eyes, the Fractured Beast's
   lightning, the Celestial Sentinel's halo, the Condemned Dreadnought's chains, the Central Nexus' targeting rings).
   Also: the finds (on top of the shared set's), the signature colour roll, Nemesis against the boss, and the source names. ---------- */
Object.assign(SFX_FAMK, { mal1: "frost", mal2: "smoke", mal3: "shard", mal4: "spore", mcnx: "lens",
  nkmer: "magma", nksol: "lattice", nkreq: "smoke", nkthr: "lens", nsarn: "flame", nkade: "arc", nmirex: "holo", ncalyx: "shard", nhollow: "dust", nnull: "smoke", nvire: "frost", nixion: "magma",
  aupx: "lattice", ainfx: "flame", aultc: "magma", afrac: "arc", asent: "dust", andrea: "smoke", ecnex: "tide",
  uvae: "lattice", uaex: "holo", ukhz: "lens", umed: "sand", wgrav: "smoke", wign: "flame", wauri: "lattice", wvolt: "arc", wvir: "spore" });
/* the Ascension (8 worn) in the nearest of its families */
{ const A = { flame: "ember", magma: "ember", sand: "dust", holo: "lattice" }; for (const [k] of IB_DEF) if (typeof ASC_FAM !== "undefined" && !ASC_FAM[k]) ASC_FAM[k] = A[SFX_FAMK[k]] || SFX_FAMK[k]; }
Object.assign(SG_NAME, { crown: "Sovereign's crown", rebuild: "Resurrection", manif: "Manifestation", wheel: "The gold wheel", aegis: "Holographic aegis", sphinx: "Singularity and seals",
  gaze: "Gorgon's gaze", elem: "Elemental form" });
Object.assign(SG_DEF, { mal1: ["crown", "", 0], mal2: ["crown", "veins", 1], mal3: ["crown", "plates", 2], mal4: ["crown", "", 3], mcnx: ["eyes", "circuit", 3],
  nkmer: ["rebuild", "circuit", 0], nksol: ["rebuild", "plates", 1], nkreq: ["rebuild", "circuit", 2], nkthr: ["rebuild", "", 3],
  nsarn: ["rebuild", "scorch", 4], nkade: ["rebuild", "circuit", 5], nmirex: ["rebuild", "", 6], ncalyx: ["rebuild", "plates", 7], nhollow: ["rebuild", "", 8], nnull: ["rebuild", "veins", 9], nvire: ["rebuild", "plates", 10], nixion: ["rebuild", "scorch", 11],
  aupx: ["manif", "", 0], ainfx: ["manif", "veins", 1], aultc: ["manif", "cracks", 2], afrac: ["storm", "veins", 1], asent: ["halo", "plates", 1], andrea: ["chains", "plates", 4], ecnex: ["reticle", "circuit", 6],
  uvae: ["wheel", "", 0], uaex: ["aegis", "circuit", 0], ukhz: ["sphinx", "cracks", 0], umed: ["gaze", "scales", 0],
  wgrav: ["elem", "", 0], wign: ["elem", "veins", 1], wauri: ["elem", "", 2], wvolt: ["elem", "", 3], wvir: ["elem", "veins", 4] });
SG.sig.clear();
/* a stroked, textured shape: fill with the set's noise texture, then a light edge */
function ibShape(g, G2, path, edge, al) { const c = g.c; c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, (al || .85) * g.k); c.fillStyle = sgPat(G2.sk || (G2.sk = ascMix(ascRGB(G2.col), [12, 8, 20], .5)), g);
  c.beginPath(); path(c); c.fill(); c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(edge || G2.c3); c.lineWidth = g.lw(1); c.globalAlpha = Math.min(1, .7 * g.k); c.beginPath(); path(c); c.stroke(); }
const ibLine = (g, col, w, al, pts) => { const c = g.c; c.strokeStyle = sgRgba(col); c.lineWidth = g.lw(w); c.globalAlpha = Math.min(1, al * g.k); c.beginPath(); pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };

/* ---------- crown: a crown of blades over the hull, threads of command down to the swarm (Alpha Sovereigns I to IV) ---------- */
SG.K.crown = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v, n = 5 + v, y0 = -.6, rx = .4, ry = .09, sp = (v % 2 ? -1 : 1) * .12;
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * sp, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * rx, y = y0 + z * ry, hh = .17 + .04 * (i % 2), w = .05 * (.75 + .25 * Math.abs(z));
    const path = v === 1 ? q => { q.moveTo(x - w, y); q.quadraticCurveTo(x - w * .4, y - hh * .6, x + w * 1.4, y - hh); q.quadraticCurveTo(x + w * .2, y - hh * .4, x + w, y); q.closePath(); }
      : v === 2 ? q => { q.moveTo(x - w, y); q.lineTo(x - w * .5, y - hh * .7); q.lineTo(x, y - hh); q.lineTo(x + w * .5, y - hh * .7); q.lineTo(x + w, y); q.closePath(); q.moveTo(x + w * 1.3, y); q.lineTo(x + w * 1.7, y - hh * .5); q.lineTo(x + w * 2.1, y); q.closePath(); }
      : v === 3 ? q => { q.moveTo(x, y); q.bezierCurveTo(x - w * 1.6, y - hh * .4, x - w * .6, y - hh * .9, x, y - hh); q.bezierCurveTo(x + w * .6, y - hh * .9, x + w * 1.6, y - hh * .4, x, y); q.closePath(); }
      : q => { q.moveTo(x - w, y); q.lineTo(x, y - hh); q.lineTo(x + w, y); q.closePath(); };
    ibShape(g, G2, path, z > 0 ? G2.c3 : G2.c2, z > 0 ? .9 : .55); g.spr(v === 3 ? 4 : v === 2 ? 6 : 2, G2.c3, x + (v === 1 ? w * 1.4 : 0), y - hh, .06, .55 + .35 * Math.sin(s * .8 + i)); }
  if (lay === 0) { ibLine(g, G2.c2, 2.2, .5, Array.from({ length: 25 }, (_, j) => [Math.cos(j / 24 * 6.283) * rx, y0 + Math.sin(j / 24 * 6.283) * ry])); g.glow(G2.c2, 0, y0 - .05, 1.1, .4, .3); return; }
  const m = g.N(10); for (let i = 0; i < m; i++) { const an = sgR(i, 11, h) * 6.283 + s * (.2 + .1 * sgR(i, 12, h)), x = Math.cos(an) * (.7 + .4 * sgR(i, 13, h)), y = .32 + Math.sin(an) * .1;
    if (i < 4) { c.strokeStyle = sgRgba(G2.c1); c.lineWidth = g.lw(.7); c.globalAlpha = Math.min(1, .22 * g.k); c.beginPath(); c.moveTo(Math.cos(i * 1.6 + s * sp) * rx, y0); c.quadraticCurveTo(x * .5, -.1, x, y); c.stroke(); }
    g.spr(4, i % 2 ? G2.c2 : G2.c3, x, y, .05, .7); } };

/* ---------- rebuild: the hull's fragments drift apart and lock back into place under a red scan (the Continuum) ---------- */
SG.K.rebuild = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v, ark = v < 4, per = 7 + (v % 3), u = (s % per) / per, cyc = Math.floor(s / per);
  const open = u < .35 ? ascSS(0, .35, u) : u < .55 ? 1 : 1 - ascSS(.55, .9, u);
  if (ark) { const n = 10 + v * 2; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .05 * (v % 2 ? 1 : -1), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.2, y = z * .38 - .04, w = .07 + .02 * (v === 0), hh = .045;
      ibShape(g, G2, q => q.rect(x - w / 2, y - hh / 2, w, hh), G2.c2, z > 0 ? .8 : .45); const lit = (Math.floor(s * .7) + i) % n === 0 || (Math.floor(s * .7) + i * 3) % n === 1; if (lit) g.glow(G2.c2, x, y, .22, .16, .6); g.spr(2, G2.c2, x, y, .04, lit ? .9 : .3); } }
  else if (lay === 1) { const b = .14, al = .45 + .4 * g.st.atk; for (const [x, y, dx, dy] of [[-1.05, -.42, 1, 1], [1.1, -.42, -1, 1], [1.1, .34, -1, -1], [-1.05, .34, 1, -1]]) ibLine(g, G2.c2, 1.8, al, [[x, y + dy * b], [x, y], [x + dx * b, y]]);
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.4); c.globalAlpha = Math.min(1, .75 * g.k); ascRune(c, (v * 5 + 3) % 24, 0, -.56, .13, Math.sin(s * .25) * .15); c.stroke(); g.glow(G2.c2, 0, -.56, .4, .3, .35);
    if (v % 2) { c.globalAlpha = Math.min(1, .5 * g.k); ascRune(c, (v * 7 + 11) % 24, 0, -.56, .2, -s * .1); c.stroke(); } }
  if (lay !== 1) return; const nf = g.N(ark ? 12 : 8);
  for (let i = 0; i < nf; i++) { const hx = -.8 + sgR(i + cyc * 13, 21, h) * 1.6, hy = -.25 + sgR(i + cyc * 13, 22, h) * .45, an = sgR(i + cyc * 7, 23, h) * 6.283, d = .35 + .3 * sgR(i, 24, h), x = hx + Math.cos(an) * d * open, y = hy + Math.sin(an) * d * .5 * open, w = .05 + .04 * sgR(i, 25, h), rot = open * (sgR(i, 26, h) - .5) * 2;
    c.save(); c.translate(x, y); c.rotate(rot); ibShape(g, G2, q => { q.moveTo(-w, -w * .5); q.lineTo(w, -w * .7); q.lineTo(w * .8, w * .6); q.lineTo(-w * .7, w * .5); q.closePath(); }, G2.c2, .35 + .45 * open); c.restore(); }
  const sx = -1.1 + ascSS(.55, .9, u) * 2.3; if (u > .55 && u < .9) { g.glow(G2.c2, sx, -.04, .14, .8, .5); ibLine(g, G2.c2, 1.2, .6, [[sx, -.4], [sx, .32]]); } };

/* ---------- manif: Anima's Manifestations (0 the Upper: light from above; 1 the Infernal: fire fissures below; 2 the Conduit: energy drawn in) ---------- */
SG.K.manif = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v;
  if (v === 0) { if (lay === 0) { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .17 + Math.sin(s * .2) * .03, l = 1.1, x0 = 0, y0 = -1.15, gr = c.createLinearGradient(x0, y0, x0 - Math.cos(a) * l, y0 - Math.sin(a) * l), q = sgRgba(G2.c3);
        gr.addColorStop(0, q.replace(",1)", ",.5)")); gr.addColorStop(1, q.replace(",1)", ",0)")); c.strokeStyle = gr; c.lineWidth = g.lw(5); c.globalAlpha = Math.min(1, (.45 + .25 * Math.sin(s * .5 + i)) * g.k); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 - Math.cos(a) * l, y0 - Math.sin(a) * l); c.stroke(); }
      g.glow(G2.c2, 0, -.75, 1.4, .5, .3); return; }
    ibLine(g, G2.c3, 2.2, .7, Array.from({ length: 17 }, (_, j) => { const a = Math.PI + j / 16 * Math.PI; return [Math.cos(a) * .55, -.62 + Math.sin(a) * .16]; }));
    for (let i = 0; i < 3; i++) { const x = (i - 1) * .32; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1.2); c.globalAlpha = Math.min(1, .7 * g.k); ascRune(c, 4 + i * 6, x, -.72, .09, 0); c.stroke(); }
    const n = g.N(12); for (let i = 0; i < n; i++) { const ph = (s * .09 + i / n) % 1; g.spr(8, i % 2 ? G2.c2 : G2.c3, -.7 + sgR(i, 31, h) * 1.4, -.7 + ph * 1.1, .05, Math.sin(ph * 3.14) * .75); } return; }
  if (v === 1) { if (lay === 0) { for (let f = 0; f < 4; f++) { const pts = [], x0 = -.9 + f * .55 + sgR(f, 32, h) * .2; for (let j = 0; j <= 7; j++) pts.push([x0 + (sgR(f * 9 + j, 33, h) - .5) * .12 + j * .04, .42 + j * .07]);
        const al = .5 + .3 * Math.sin(s * .7 + f * 1.9); ibLine(g, G2.c1, 4, al * .5, pts); ibLine(g, G2.c3, 1.3, al, pts); g.glow(G2.c2, x0 + .14, .6, .4, .3, al * .5); } return; }
    const n = g.N(16); for (let i = 0; i < n; i++) { const ph = (s * (.14 + .05 * sgR(i, 34, h)) + sgR(i, 35, h)) % 1; g.spr(0, i % 3 ? G2.c2 : G2.c3, -.9 + sgR(i, 36, h) * 1.8 + Math.sin(s + i) * .03, .75 - ph * .8, .07, Math.sin(ph * 3.14) * .8); } return; }
  if (lay === 0) { c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1.6); for (let k = 0; k < 3; k++) { c.globalAlpha = Math.min(1, (.25 + .2 * k + .3 * g.st.atk) * g.k); c.beginPath(); c.ellipse(-.05, -.04, .5 + k * .18, .2 + k * .07, 0, s * (.2 + k * .1), s * (.2 + k * .1) + 4.4); c.stroke(); } g.glow(G2.c3, -.05, -.04, .9, .5, .35 + .3 * g.st.atk); return; }
  const n = g.N(5); for (let k = 0; k < n; k++) { const a0 = k / n * 6.283 + .4, X = Math.cos(a0) * 1.9, Y = Math.sin(a0) * .7; for (let j = 0; j < 6; j++) { const ph = (s * .35 + j / 6 + k * .13) % 1, x = X * (1 - ph) - .05 * ph, y = Y * (1 - ph) - .04 * ph + Math.sin(ph * 6 + k) * .04 * (1 - ph);
      g.spr(j % 2 ? 2 : 0, j % 2 ? G2.c3 : G2.c2, x, y, .06, Math.min(1, ph * 3) * (1 - ph * .3) * .85); } } };

/* ---------- wheel: Vaelthar's gold wheel behind the ship, rune rings turning against each other, six stabilizer nodes ---------- */
SG.K.wheel = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, al = g.st.atk;
  if (lay === 0) { const R = 1.3, ry = .6; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(3.2); c.globalAlpha = Math.min(1, .55 * g.k); c.beginPath(); c.ellipse(-.05, -.04, R, ry, 0, 0, 6.283); c.stroke();
    c.lineWidth = g.lw(1.4); c.globalAlpha = Math.min(1, .7 * g.k); c.beginPath(); for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283 + s * .06; c.moveTo(-.05 + Math.cos(a) * R, -.04 + Math.sin(a) * ry); c.lineTo(-.05 + Math.cos(a + .05) * (R + .07), -.04 + Math.sin(a + .05) * (ry + .035)); } c.stroke();
    for (const [rr, sp, nn] of [[.95, -.09 * (1 - al * .8), 12], [.68, .13 * (1 - al * .8), 9]]) { c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1); c.globalAlpha = Math.min(1, (.35 + .4 * al) * g.k); c.beginPath(); c.ellipse(-.05, -.04, rr, rr * .46, 0, 0, 6.283); c.stroke();
      for (let i = 0; i < nn; i++) { const a = i / nn * 6.283 + s * sp; c.globalAlpha = Math.min(1, (.45 + .45 * al) * g.k); ascRune(c, (h + i * 5) % 24, -.05 + Math.cos(a) * rr, -.04 + Math.sin(a) * rr * .46, .07, a * .2); c.stroke(); } }
    g.glow(G2.c1, -.05, -.04, 1.6, .9, .25 + .2 * al); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + s * .04, z = Math.sin(a); if ((z < 0) !== (lay === 0)) continue; const x = -.05 + Math.cos(a) * 1.45, y = -.04 + z * .66; g.glow(G2.c2, x, y, .22, .22, .5); g.spr(6, G2.c3, x, y, .09, .9); g.spr(2, G2.c2, x, y, .07, .5 + .4 * al); } };

/* ---------- aegis: Aexion's hexagonal shield at the bow, an energy blade sweeping on the attack ---------- */
SG.K.aegis = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, hx = (x, y, r) => { c.beginPath(); for (let k = 0; k <= 6; k++) { const a = k / 6 * 6.283; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * .9); } };
  if (lay === 0) { const n = g.N(12); for (let i = 0; i < n; i++) { const x = -.9 + sgR(i, 51, h) * 1.8, y = -.4 + sgR(i, 52, h) * .7, f = .5 + .5 * Math.sin(s * (.6 + sgR(i, 53, h)) + i); c.strokeStyle = sgRgba(G2.c1); c.lineWidth = g.lw(.8); c.globalAlpha = Math.min(1, .25 * f * g.k); hx(x, y, .06); c.stroke(); } return; }
  const r = .07, P = [[0, 0], [1, 0], [-1, 0], [.5, .87], [-.5, .87], [.5, -.87], [-.5, -.87], [0, 1.73], [0, -1.73]];
  P.forEach(([a, b], i) => { const x = 1.12 + a * r * 1.5 * .45, y = -.04 + b * r * 1.05, fl = sgR(Math.floor(s * 2) + i, 54, h) > .88 ? .35 : 1; c.strokeStyle = sgRgba(i % 3 ? G2.c2 : G2.c3); c.lineWidth = g.lw(1.3); c.globalAlpha = Math.min(1, (.45 + .35 * g.st.atk) * fl * g.k); hx(x, y, r * .5); c.stroke(); });
  g.glow(G2.c2, 1.12, -.04, .45, .65, .35);
  const u = g.st.atk; if (u > .05) { const a0 = -1.2 + (1 - u) * 2.2, pts = Array.from({ length: 12 }, (_, j) => { const a = a0 + j * .07; return [.2 + Math.cos(a) * 1.15, -.04 + Math.sin(a) * .62]; }); ibLine(g, G2.c2, 5, .35 * u, pts); ibLine(g, G2.c3, 1.6, .9 * u, pts); } };

/* ---------- sphinx: Khezaroth's singularity ahead of the bow, three rune anchors round the hull, floating pyramids ---------- */
SG.K.sphinx = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 1) { const cx = 1.3, cy = .02; c.save(); c.globalCompositeOperation = "source-over"; const gr = c.createRadialGradient(cx, cy, 0, cx, cy, .16); gr.addColorStop(0, "rgba(3,0,8,.9)"); gr.addColorStop(.7, "rgba(6,2,14,.6)"); gr.addColorStop(1, "rgba(6,2,14,0)"); c.globalAlpha = Math.min(1, g.k); c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, .16, 0, 6.283); c.fill(); c.restore();
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.6); c.globalAlpha = Math.min(1, (.55 + .35 * g.st.atk) * g.k); c.beginPath(); c.ellipse(cx, cy, .2, .07, -.3, 0, 6.283); c.stroke(); g.glow(G2.c1, cx, cy, .6, .45, .45);
    const n = g.N(14); for (let i = 0; i < n; i++) { const ph = (s * (.1 + .04 * sgR(i, 61, h)) + sgR(i, 62, h)) % 1, a = sgR(i, 63, h) * 6.283 + ph * 5, r = .55 * (1 - ph); g.spr(i % 2 ? 2 : 10, G2.c2, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .5, .04, ph * .8); } }
  const A = []; for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + s * .07, z = Math.sin(a); A.push([Math.cos(a) * 1.2, z * .4 - .04, z]); }
  if (lay === 0) { ibLine(g, G2.c1, 1, .25, [A[0], A[1], A[2], A[0]]); }
  A.forEach(([x, y, z], i) => { if ((z < 0) !== (lay === 0)) return; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1.5); c.globalAlpha = Math.min(1, .8 * g.k); c.beginPath(); c.arc(x, y, .085, 0, 6.283); c.stroke(); ascRune(c, [2, 9, 17][i], x, y, .09, s * .2 * (i - 1)); c.stroke(); g.glow(G2.c2, x, y, .35, .35, .4); });
  const np = 3; for (let i = 0; i < np; i++) { const a = i / np * 6.283 + s * .05 + 1, z = Math.sin(a); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(a) * .7, y = -.5 + z * .08 + Math.sin(s * .4 + i) * .02, w = .07;
    ibShape(g, G2, q => { q.moveTo(x - w, y + w * .5); q.lineTo(x, y - w * .8); q.lineTo(x + w, y + w * .5); q.closePath(); }, G2.c2, .85); g.spr(2, G2.c2, x, y - w * .8, .05, .7); } };

/* ---------- gaze: Medusara's twin red beams sweeping from the bow, gold serpent heads, a violet storm below ---------- */
SG.K.gaze = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 0) { for (let i = 0; i < g.N(7); i++) g.spr(3, "#6a3aa0", -.9 + sgR(i, 71, h) * 1.8 + Math.sin(s * .12 + i) * .08, .45 + sgR(i, 72, h) * .12, .4, .45);
    const per = 2.2, k = Math.floor(s / per), u = (s % per) / per; if (u < .18) { const x0 = -.7 + sgR(k, 73, h) * 1.4, pts = [[x0, .4]]; for (let j = 1; j <= 6; j++) pts.push([x0 + (sgR(k * 7 + j, 74, h) - .5) * .2, .4 + j * .06]); ibLine(g, "#c8a8ff", 1.2, (1 - u / .18) * .8, pts); } return; }
  for (let i = 0; i < 8; i++) { const a = -1.1 + i / 7 * 2.2, bx = .55 + Math.cos(a) * .35, by = -.04 + Math.sin(a) * .42, sw = Math.sin(s * .7 + i * .9) * .06, hx = bx + Math.cos(a) * .24 + sw, hy = by + Math.sin(a) * .2 - .04;
    ibLine(g, G2.c2, 3.2, .45, [[bx, by], [(bx + hx) / 2 + sw, (by + hy) / 2 - .03], [hx, hy]]); ibShape(g, G2, q => { q.ellipse(hx, hy, .035, .022, a, 0, 6.283); }, G2.c2, .9); g.spr(2, "#ff4a3a", hx + .015, hy - .005, .025, .8); }
  const ch = .25 + .65 * g.st.atk; for (const d of [-1, 1]) { const a = Math.sin(s * .3) * .35 + d * .06, x0 = 1.0, y0 = -.12 + d * .02, l = 1.1, gr = c.createLinearGradient(x0, y0, x0 + Math.cos(a) * l, y0 + Math.sin(a) * l);
    gr.addColorStop(0, "rgba(255,70,50,.85)"); gr.addColorStop(1, "rgba(255,70,50,0)"); c.strokeStyle = gr; c.lineWidth = g.lw(2.4); c.globalAlpha = Math.min(1, ch * g.k); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + Math.cos(a) * l, y0 + Math.sin(a) * l); c.stroke(); g.glow("#ff4a3a", x0, y0, .16, .16, ch * .8); } };

/* ---------- elem: the Elementals (0 Gravemorn, 1 Ignaroth, 2 Auricor, 3 Voltaris, 4 Viridrax) ---------- */
SG.K.elem = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v;
  if (v === 0) { if (lay === 0) for (const d of [-1, 1]) ibShape(g, G2, q => { q.ellipse(-.05, -.04 + d * .52, 1.0, .14, 0, d < 0 ? Math.PI : 0, d < 0 ? 6.283 : Math.PI); q.ellipse(-.05, -.04 + d * .48, .82, .08, 0, d < 0 ? 6.283 : Math.PI, d < 0 ? Math.PI : 0, true); q.closePath(); }, G2.c3, .7);
    else { const n = g.N(18); for (let i = 0; i < n; i++) { const ph = (s * .12 + i / n) % 1, a = sgR(i, 81, h) * 6.283 + ph * 4, r = 1.4 * (1 - ph); g.spr(i % 2 ? 3 : 2, i % 2 ? G2.c1 : G2.c3, Math.cos(a) * r, -.04 + Math.sin(a) * r * .4, .07, ph * .7); } } return; }
  if (v === 1) { if (lay === 1) { for (const d of [-1, 1]) ibShape(g, G2, q => { q.moveTo(d * .12, -.5); q.bezierCurveTo(d * .3, -.62, d * .42, -.8, d * .34, -.96); q.bezierCurveTo(d * .3, -.78, d * .2, -.64, d * .04, -.56); q.closePath(); }, G2.c2, .9); g.glow(G2.c2, 0, -.6, .6, .3, .4); }
    else { const n = g.N(16); for (let i = 0; i < n; i++) { const ph = (s * (.18 + .06 * sgR(i, 82, h)) + sgR(i, 83, h)) % 1; g.spr(0, i % 2 ? G2.c1 : G2.c2, -.95 - ph * .3 + sgR(i, 84, h) * .25, .1 + ph * .7, .09, (1 - ph) * .8); } g.glow(G2.c1, -.95, .3, .5, .7, .35); } return; }
  if (v === 2) { if (lay === 0) { const gr = c.createLinearGradient(0, -1.2, 0, 1), q = sgRgba(G2.c3); gr.addColorStop(0, q.replace(",1)", ",0)")); gr.addColorStop(.5, q.replace(",1)", ",.35)")); gr.addColorStop(1, q.replace(",1)", ",0)")); c.fillStyle = gr; c.globalAlpha = Math.min(1, .7 * g.k); c.fillRect(-.22, -1.2, .44, 2.2); return; }
    const a0 = s * .1; for (let i = 0; i < 4; i++) { const a = a0 + i * Math.PI / 2, x = Math.cos(a) * .62, y = -.04 + Math.sin(a) * .3, l = i % 2 ? .1 : .16; ibShape(g, G2, q => { q.moveTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .5); q.lineTo(x + Math.cos(a + 1.57) * .04, y + Math.sin(a + 1.57) * .03); q.lineTo(x - Math.cos(a) * .04, y - Math.sin(a) * .02); q.lineTo(x - Math.cos(a + 1.57) * .04, y - Math.sin(a + 1.57) * .03); q.closePath(); }, G2.c3, .9); g.spr(6, G2.c3, x, y, .06, .8); }
    ibLine(g, G2.c2, 1.2, .5, Array.from({ length: 33 }, (_, j) => [Math.cos(j / 32 * 6.283) * .62, -.04 + Math.sin(j / 32 * 6.283) * .3])); return; }
  if (v === 3) { if (lay === 0) { for (let k = 0; k < 3; k++) ibShape(g, G2, q => { const y = -.3 + k * .2, w = .9 - k * .15; q.ellipse(-.15, y, w, .1, 0, Math.PI, 6.283); q.ellipse(-.15, y + .03, w * .85, .06, 0, 6.283, Math.PI, true); q.closePath(); }, G2.c2, .55);
      c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.2); for (let k = 0; k < 4; k++) { c.globalAlpha = Math.min(1, .45 * g.k); c.beginPath(); c.ellipse(-.15, -.04, .15 + k * .08, .06 + k * .03, 0, s * (.6 + k * .2) + k, s * (.6 + k * .2) + k + 3); c.stroke(); } return; }
    const per = 1.4, k = Math.floor(s / per), u = (s % per) / per; if (u < .2) { const a = sgR(k, 85, h) * 6.283, pts = [[-.15, -.04]]; for (let j = 1; j <= 7; j++) pts.push([-.15 + Math.cos(a) * j * .2 + (sgR(k * 9 + j, 86, h) - .5) * .12, -.04 + Math.sin(a) * j * .08 + (sgR(k * 9 + j, 87, h) - .5) * .08]); ibLine(g, G2.c2, 4, (1 - u / .2) * .35, pts); ibLine(g, G2.c3, 1.3, (1 - u / .2) * .9, pts); } return; }
  if (lay === 0) { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + s * .05, l = i % 2 ? .75 : 1.05; ibShape(g, G2, q => { q.moveTo(-.1 + Math.cos(a + .12) * .3, -.04 + Math.sin(a + .12) * .16); q.lineTo(-.1 + Math.cos(a) * l, -.04 + Math.sin(a) * l * .5); q.lineTo(-.1 + Math.cos(a - .12) * .3, -.04 + Math.sin(a - .12) * .16); q.closePath(); }, G2.c3, .75); } return; }
  const op = Math.max(.35, .5 + .5 * Math.sin(s * .4)); c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.4); c.globalAlpha = Math.min(1, .9 * g.k); c.beginPath(); c.moveTo(-.28, -.58); c.quadraticCurveTo(-.1, -.58 - .12 * op, .08, -.58); c.quadraticCurveTo(-.1, -.58 + .12 * op, -.28, -.58); c.stroke();
  g.glow(G2.c2, -.1, -.58, .4, .3, .5 * op); g.spr(4, G2.c2, -.1, -.58, .07 * op + .02, op); const n = g.N(10); for (let i = 0; i < n; i++) { const ph = (s * .1 + i / n) % 1; g.spr(4, G2.c3, -.9 + sgR(i, 88, h) * 1.8, .3 - ph * .4, .04, Math.sin(ph * 3.14) * .6); } };

/* ---------- their sounds (slow and quiet, like the others) ---------- */
Object.assign(SG.V, {
  crown: ({ t, f0, os }) => { [0, 7, 12].forEach((m, i) => os("triangle", f0 * 2 * Math.pow(2, m / 12), .03, 2.4, t + i * .35, null, .3)); },
  rebuild: ({ t, f0, os, nz }) => { for (let i = 0; i < 5; i++) os("square", f0 * 3 * (1 + i * .25), .012, .18, t + i * .22, null, .01); nz("bandpass", 1400, 3, .04, 1.6, t + 1.2, 500, .8); },
  manif: ({ t, f0, os, nz }) => { os("sine", f0 * .75, .07, 3.6, t, f0 * .6, 1.2); nz("lowpass", 900, 1, .04, 3, t + .4, 300, 1.2); },
  wheel: ({ t, f0, os }) => { os("sine", f0 * .5, .06, 3.4, t, null, 1); for (let i = 0; i < 6; i++) os("triangle", f0 * 6 * (1 + (i % 3) * .2), .015, .5, t + .4 + i * .4, null, .02); },
  aegis: ({ t, f0, os, nz }) => { os("sawtooth", f0, .02, 2.2, t, f0 * 1.5, .6); nz("highpass", 2600, 1, .03, 1.4, t + .6, 4000, .4); },
  sphinx: ({ t, f0, os, nz }) => { os("sine", f0 * .35, .09, 4, t, f0 * .25, 1.6); nz("lowpass", 220, 2, .05, 3.2, t + .2, 120, 1.4); },
  gaze: ({ t, f0, os, nz }) => { nz("highpass", 3600, .8, .04, 2.2, t, 5600, .8); os("sine", f0 * 1.5, .04, 2.6, t + .3, f0 * 1.2, .8); },
  elem: ({ t, f0, os, nz, G }) => { const v = (G && G.v) | 0; if (v === 1) nz("lowpass", 400, 1, .07, 3, t, 160, 1); else if (v === 3) nz("bandpass", 2000, 2, .05, 2, t, 600, .5); else os("sine", f0 * (v === 2 ? 2 : .6), .06, 3.2, t, null, 1); } });

/* ---------- the finds: the boss's own set, on top of the shared set's (same daily cap and server roll as every monster set) ---------- */
function ibKeyOf(rep) { if (!rep || rep.__ss || rep.test) return null; let id = null, seg = 0, kill = false;
  if (rep.sbk && typeof SBW !== "undefined" && SBW[rep.sbk] && Array.isArray(rep.sbSeg)) { id = rep.sbk; seg = Math.max(0, (rep.sbSeg[0] | 0) - (rep.sbSeg[1] | 0)); kill = seg > 0 && (rep.sbSeg[1] | 0) === 0; }
  else if (rep.wb && Array.isArray(rep.wbSeg)) { id = rep.wb; seg = Math.max(0, (rep.wbSeg[0] | 0) - (rep.wbSeg[1] | 0)); kill = seg > 0 && (rep.wbSeg[1] | 0) === 0; }
  else { const m = msKeyOf(rep); if (!m || !/^m:[^#*]/.test(m.key)) return null; id = rep.mimB && BSRC["m:*" + rep.mimB] ? rep.mimB : m.key.slice(2); seg = m.seg; kill = m.kill; }
  const key = "m:*" + id, set = BSRC[key]; return set && seg > 0 ? { key, set, seg, kill, el: false, pt: false } : null; }
setTimeout(() => {
  const s0 = msSrcName; msSrcName = function (k) { const m = String(k); if (/^m:\*/.test(m) && IB_SRCN[m.slice(3)]) return IB_SRCN[m.slice(3)]; return s0.apply(this, arguments); };
  const f0 = msFind; msFind = function (rep) { f0.apply(this, arguments); try { if (rep && !rep.__ss && !(typeof invOn === "function" && invOn() && !INV.ready)) { const m = ibKeyOf(rep); if (m) f0({ __ss: m }); } } catch (e) { console.warn("ib", e); } };
  const g0 = csSigRoll; if (typeof g0 === "function") csSigRoll = async function (rep) { await g0.apply(this, arguments); try { const m = ibKeyOf(rep); if (m) await g0({ __ss: m, id: "b" + (rep.id || rep.at || now()) }); } catch (e) {} };
  /* Nemesis: the boss's own set worn 6 / 8 against that boss, on top of the shared set's */
  const n0 = msNemX; msNemX = function (t, x) { let r = n0.apply(this, arguments); try { const id = x && (x.id && BSRC["m:*" + x.id] ? x.id : x.mon && BSRC["m:*" + x.mon] ? x.mon : null); if (id) r = bsNem(r, "m:*" + id); } catch (e) {} return r; };
  const b0 = bsNem; bsNem = function (t, key) { let r = b0.apply(this, arguments); try { if (!/^m:/.test(String(key)) && BSRC["m:*" + key]) r = b0(r, "m:*" + key); } catch (e) {} return r; };
}, 80);
/* the super bosses: Nemesis of their own set (they had no set before) */
function ibSbNem(t, k) { try { return BSRC["m:*" + k] ? bsNem(t, "m:*" + k) : t; } catch (e) { return t; } }
