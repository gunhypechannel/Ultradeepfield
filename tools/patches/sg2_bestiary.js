/* ---------- v1310 THE BESTIARY ON THE HULL (needs sg1_sig.js). Every other monster, hunt, season and invasion set gets its creature's
   motif over its element, each with its own quiet sound: the Worldeater, Star Eater and Eclipse Gate a maw of light falling into dark; the
   Caged Void bars of void round the hull; serpents (Celestial Serpent, Glass Horizon, Black Scale, Quetzalcoatl, Eternity Wyrm) coiling
   round the ship; the Five Seals orbiting; the Gravity Spider's web with the spider on it; the Solar Moth's and Vespera's wings; the Comet
   Ram's coma and tail; rocks orbiting for the Rock Eater, Vorakh and the Dominion Colossus; a star's corona for the Great Stars, Solarion
   and Ifryx; frost spikes for Shivara and Nivalor; Nexaris' vines; Xerathis' lightning; Aurelion's halo; a mimic copy of the ship for the
   Mimics; eyes opening round the hull for the Neural Nexus, the Trench Oracle and the Sleeping Intelligence; claws and bubbles for the
   Carcinid crabs; targeting rings for the Continuum and the Aetherion; the Hollow Choir's resonance rings; Anima's chains.
   The Set Book and the Flagship tab's look card name each set's signature. ---------- */
Object.assign(SG_NAME, { maw: "Devouring maw", cage: "Void cage", serpent: "Coiling serpent", seals: "Five seals", web: "Gravity web", wings: "Wings of light", comet: "Comet tail",
  rocks: "Orbiting rocks", corona: "Stellar corona", ice: "Frost spikes", vines: "Living vines", storm: "Storm cell", halo: "Halo", mimic: "Mimic echo", eyes: "Watching eyes",
  claws: "Claws and bubbles", reticle: "Targeting rings", rings: "Resonance rings", chains: "Chains of light", swarmmotes: "Motes" });
Object.assign(SG_DEF, { tesc: ["starhive", "", 3], bdev: ["maw", "veins", 0], qeater: ["maw", "", 1], qgate: ["maw", "", 2], bwar: ["cage", "", 0],
  hserp: ["serpent", "scales", 0], bwym: ["serpent", "", 1], blev: ["serpent", "scales", 2], tqtz: ["serpent", "scales", 3], awyrm: ["serpent", "", 4], bpen: ["seals", "", 0],
  hspider: ["web", "", 0], hmoth: ["wings", "", 0], tves: ["wings", "", 1], hram: ["comet", "", 0], hrock: ["rocks", "", 0], tvor: ["rocks", "", 1], ecolos: ["rocks", "circuit", 2],
  tsol: ["corona", "", 20], tifx: ["corona", "veins", 21], tshv: ["ice", "plates", 4], tniv: ["ice", "", 5], tnex: ["vines", "veins", 0], txer: ["storm", "", 0], taur: ["halo", "", 0], ttha: ["whale", "", 2],
  mhive: ["mimic", "veins", 0], malpha: ["mimic", "", 1], momega: ["mimic", "", 2], mproto: ["mimic", "circuit", 3], mnexus: ["eyes", "circuit", 0], coracle: ["eyes", "", 1], eintel: ["eyes", "veins", 2],
  cmarsh: ["claws", "", 0], cmatron: ["claws", "", 1], ckorvax: ["claws", "", 2], cbehem: ["claws", "", 3], cpale: ["claws", "", 4], ccrown: ["claws", "", 5], ctide: ["claws", "", 6], etyrant: ["claws", "scales", 7],
  nark: ["reticle", "circuit", 0], ncmd: ["reticle", "", 1], neterm: ["reticle", "circuit", 2], nprime: ["reticle", "", 3], ncont: ["reticle", "circuit", 4], eaeth: ["reticle", "", 5],
  qcantor: ["rings", "", 0], qfirst: ["rings", "", 1], qsov: ["rings", "", 2], qchoir: ["rings", "", 3], qark: ["rings", "circuit", 4],
  aanima: ["chains", "", 0], aexec: ["chains", "", 1], acond: ["chains", "", 2], apunish: ["chains", "", 3] });
/* the Great Stars: each its own corona (0 rays and prominences, 1 a ring of flame, 2 a flare star, 3 a veil), told apart by their colours too */
{ const sty = [0, 1, 2, 1, 3, 2, 0, 2, 3, 0, 1, 0]; for (const k in BSET) { const i = BSET[k].gs; if (i != null && !SG_DEF[k]) SG_DEF[k] = ["corona", "", (sty[i] | 0) + 4 * i]; } }
SG.sig.clear();

/* ---------- maw: light spiralling into a dark core behind the ship (Worldeater, Star Eater, Eclipse Gate) ---------- */
SG.K.maw = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v, cx = -.2, cy = -.06;
  if (lay === 0) { const n = g.N(34); for (let i = 0; i < n; i++) { const ph = (s * (.07 + .03 * sgR(i, 1, h)) + sgR(i, 2, h)) % 1, r = .25 + 1.45 * (1 - ph), an = sgR(i, 3, h) * 6.283 + ph * 6 + s * .25;
      g.spr(i % 3 ? 10 : 2, i % 2 ? G2.c2 : G2.c3, cx + Math.cos(an) * r, cy + Math.sin(an) * r * .36, .04 + .04 * (1 - ph), Math.min(1, ph * 3) * .8); }
    c.save(); c.globalCompositeOperation = "source-over"; const gr = c.createRadialGradient(cx, cy, 0, cx, cy, .42); gr.addColorStop(0, "rgba(2,0,6,.82)"); gr.addColorStop(.6, "rgba(4,2,10,.5)"); gr.addColorStop(1, "rgba(4,2,10,0)");
    c.globalAlpha = Math.min(1, g.k); c.fillStyle = gr; c.scale(1, .5); c.beginPath(); c.arc(cx, cy * 2, .42, 0, 6.283); c.fill(); c.restore();
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(v === 2 ? 2.4 : 1.4); c.globalAlpha = Math.min(1, (v === 2 ? .85 : .55) * g.k); c.beginPath(); c.ellipse(cx, cy, .36, .13, 0, 0, 6.283); c.stroke(); g.glow(G2.c2, cx, cy, 1.1, .45, v === 2 ? .5 : .3);
    if (v === 2) for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283 + s * .05, l = .5 + .2 * Math.sin(s * .7 + i * 2); c.globalAlpha = Math.min(1, .35 * g.k); c.beginPath(); c.moveTo(cx + Math.cos(an) * .38, cy + Math.sin(an) * .14); c.lineTo(cx + Math.cos(an) * (.38 + l), cy + Math.sin(an) * (.14 + l * .36)); c.stroke(); } } };

/* ---------- cage: bars of void round the hull, light crawling along them ---------- */
SG.K.cage = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, n = 12; c.lineWidth = g.lw(2.2);
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .03, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.15, bow = .05 * z, fl = sgR(Math.floor(s * 3 + i), 4, h) > .9 ? 1.6 : 1;
    const gr = c.createLinearGradient(x, -.58, x, .52), col = sgRgba(G2.c2); gr.addColorStop(0, col.replace(",1)", ",0)")); gr.addColorStop(.5, col.replace(",1)", ",.7)")); gr.addColorStop(1, col.replace(",1)", ",0)"));
    c.strokeStyle = gr; c.globalAlpha = Math.min(1, (z < 0 ? .4 : .65) * g.k * fl); c.beginPath(); c.moveTo(x, -.58); c.quadraticCurveTo(x * 1.08 + bow, -.03, x, .52); c.stroke();
    const ph = (s * .3 + i * .37) % 1; g.spr(2, G2.c3, x * (1 + .08 * Math.sin(ph * 3.14)), -.58 + ph * 1.1, .07, .8 * Math.sin(ph * 3.14)); g.spr(3, G2.c1, x, -.6, .16, .4); g.spr(3, G2.c1, x, .54, .16, .4); }
  if (lay === 1) { c.strokeStyle = sgRgba(G2.c1); c.lineWidth = g.lw(1.2); c.globalAlpha = Math.min(1, .45 * g.k); c.beginPath(); c.ellipse(0, -.58, 1.15, .1, 0, 0, Math.PI); c.moveTo(1.15, .52); c.ellipse(0, .52, 1.15, .1, 0, 0, Math.PI); c.stroke(); } };

/* ---------- serpent: a scaled body coiling round the hull, head leading ---------- */
SG.K.serpent = function (g, G2, lay) { const c = g.c, s = g.s, v = G2.v, N = g.q >= 3 ? 40 : 26, fill = sgPat(G2.sk || (G2.sk = v === 2 ? ascMix(ascRGB(G2.col), [8, 6, 10], .7) : ascMix(ascRGB(G2.col), [10, 14, 30], .35)), g), P = [];
  for (let j = 0; j <= N; j++) { const u = j / N, ph = s * .32 - u * 4.4, z = Math.sin(ph); P.push([Math.cos(ph) * 1.22, Math.sin(ph * 2 + .6) * .14 - .04 + (u - .5) * .08, z, (.075 - .055 * u) * (1 + .12 * z)]); }
  const run = (a, b) => { if (b - a < 1) return; const side = sg => { for (let j = a; j <= b; j++) { const p = P[j], q = P[Math.min(N, j + 1)], o = P[Math.max(0, j - 1)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1; c.lineTo(p[0] - sg * dy / l * p[3], p[1] + sg * dx / l * p[3]); } };
    c.beginPath(); c.moveTo(P[a][0], P[a][1]); side(1); for (let j = b; j >= a; j--) { const p = P[j], q = P[Math.min(N, j + 1)], o = P[Math.max(0, j - 1)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1; c.lineTo(p[0] + dy / l * p[3], p[1] - dx / l * p[3]); } c.closePath();
    c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, (v === 1 ? .45 : .88) * g.k); c.fillStyle = fill; c.fill(); c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1); c.globalAlpha = Math.min(1, (v === 1 ? .85 : .55) * g.k); c.stroke();
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(.8); c.globalAlpha = Math.min(1, .5 * g.k); c.beginPath(); for (let j = a; j <= b; j++) { const p = P[j]; c.moveTo(p[0] - p[3] * .5, p[1] - p[3] * .2); c.quadraticCurveTo(p[0], p[1] - p[3] * .75, p[0] + p[3] * .5, p[1] - p[3] * .2); } c.stroke(); };
  let a = -1; for (let j = 0; j <= N + 1; j++) { const inn = j <= N && (P[j][2] < 0) === (lay === 0); if (inn && a < 0) a = j; if (!inn && a >= 0) { run(Math.max(0, a - 1), Math.min(N, j)); a = -1; } }
  for (let j = 0; j <= N; j++) { const p = P[j]; if ((p[2] < 0) !== (lay === 0)) continue; if ((v === 1 || v === 4) && j % 2) g.spr(6, G2.c3, p[0], p[1], p[3] * 1.6, .5);
    if (v === 3 && j % 3 === 1) { g.spr(0, j % 2 ? "#6aff8a" : "#ffcf5a", p[0], p[1] - p[3] * 1.4, p[3] * 2.6, .75); g.spr(0, "#6ae8ff", p[0], p[1] + p[3] * 1.3, p[3] * 2, .55); }
    if (j === 0) { g.glow(G2.c2, p[0], p[1], p[3] * 6, p[3] * 4, .45); g.spr(2, "#ffffff", p[0] + p[3] * .4, p[1] - p[3] * .3, p[3] * 1.2, .9); g.spr(2, G2.c3, p[0] + p[3] * .4, p[1] + p[3] * .25, p[3], .8); } } };

/* ---------- the Five Seals: elemental seals orbiting the hull, each with its rune ---------- */
SG.K.seals = function (g, G2, lay) { const c = g.c, s = g.s, cols = ["#ff6a3a", "#9fe6ff", "#d58cff", "#6ae8ff", "#6aff8a"];
  for (let i = 0; i < 5; i++) { const an = i / 5 * 6.283 + s * .12, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.2, y = z * .38 - .05, r = .1 * (1 + .15 * z), col = cols[i];
    g.glow(col, x, y, r * 5, r * 5, .4); c.strokeStyle = sgRgba(col); c.lineWidth = g.lw(1.6); c.globalAlpha = Math.min(1, .9 * g.k); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke();
    c.lineWidth = g.lw(.9); c.beginPath(); c.arc(x, y, r * .78, s * .4 + i, s * .4 + i + 4.5); c.stroke(); ascRune(c, i * 5 + 2, x, y, r * 1.1, Math.sin(s * .3 + i) * .4); c.lineWidth = g.lw(1.2); c.stroke(); } };

/* ---------- Gravity Spider: a web behind the hull, the spider crawling on it ---------- */
SG.K.web = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, n = 8, A = [];
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + .2, pull = 1 + .04 * Math.sin(s * .8 + i); A.push([Math.cos(an) * 1.35 * pull, Math.sin(an) * .62 * pull - .04]); }
  if (lay === 0) { c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(.9); c.globalAlpha = Math.min(1, .4 * g.k); c.beginPath(); for (const p of A) { c.moveTo(0, -.04); c.lineTo(p[0], p[1]); } c.stroke();
    for (let k = 1; k <= 5; k++) { const f = k / 5.5; c.globalAlpha = Math.min(1, .3 * g.k); c.beginPath(); for (let i = 0; i <= n; i++) { const p = A[i % n], sag = .04 * Math.sin(s * .6 + k); (i ? c.lineTo : c.moveTo).call(c, p[0] * f, p[1] * f + sag); } c.stroke();
      for (let i = 0; i < n; i += 2) g.spr(5, G2.c3, A[i][0] * f, A[i][1] * f, .035, .5 + .4 * Math.sin(s + i + k)); } g.glow(G2.c1, 0, -.04, 2.8, 1.3, .12); }
  else { const j = Math.floor(s / 7) % n, f = .35 + .45 * (.5 + .5 * Math.sin(s * .45)), p = A[j], x = p[0] * f, y = p[1] * f, a = Math.atan2(p[1], p[0]), z = .045;
    c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1.1); c.globalAlpha = Math.min(1, .85 * g.k); c.beginPath();
    for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const st = Math.sin(s * 5 + k * 1.3 + (sd > 0 ? 0 : 1.5)) * .2, b = (-.5 + k * .35) + st; c.moveTo(0, 0); c.lineTo(Math.cos(b) * z * 1.6 * (k < 2 ? 1 : -1) * .7, sd * z * 1.2); c.lineTo(Math.cos(b) * z * 2.4 * (k < 2 ? 1 : -1), sd * z * 2); } c.stroke();
    c.globalCompositeOperation = "source-over"; c.fillStyle = sgPat(G2.sk || (G2.sk = ascMix(ascRGB(G2.col), [6, 4, 12], .6)), g); c.beginPath(); c.ellipse(-z * .5, 0, z * 1.1, z * .75, 0, 0, 6.283); c.ellipse(z * .7, 0, z * .55, z * .5, 0, 0, 6.283); c.fill(); c.restore();
    g.spr(2, G2.c3, x, y, .05, .9); } };

/* ---------- wings: two great wings of light behind the hull, beating slowly, dust falling from them (Solar Moth, Vespera) ---------- */
SG.K.wings = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v, beat = Math.sin(s * .85) * .22;
  if (lay === 0) for (const sd of [-1, 1]) { c.save(); c.translate(-.05, -.12); c.rotate(sd * beat * .6 - (sd < 0 ? .25 : -.05)); c.scale(1, sd < 0 ? 1 : -.75);
      const wing = (sx, sy, k) => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(sx * .3, -sy * 1.1, sx * .9, -sy * 1.2, sx, -sy * .55); c.bezierCurveTo(sx * .85, -sy * .1, sx * .4, sy * .05 * k, 0, 0); };
      const gr = c.createRadialGradient(0, 0, 0, 0, 0, 1.1), a1 = sgRgba(G2.c2), a2 = sgRgba(G2.c1); gr.addColorStop(0, a1.replace(",1)", ",.55)")); gr.addColorStop(.6, a2.replace(",1)", ",.3)")); gr.addColorStop(1, a2.replace(",1)", ",.05)"));
      c.globalAlpha = Math.min(1, .8 * g.k); c.fillStyle = gr; wing(-1.05, .55, 1); c.fill(); wing(.75, .4, 1); c.fill(); c.globalAlpha = Math.min(1, .35 * g.k); c.fillStyle = sgPat(G2.c3, g); wing(-1.05, .55, 1); c.fill();
      c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.1); c.globalAlpha = Math.min(1, .7 * g.k); wing(-1.05, .55, 1); c.stroke(); wing(.75, .4, 1); c.stroke();
      c.globalAlpha = Math.min(1, .35 * g.k); c.beginPath(); for (let k = 1; k < 5; k++) { c.moveTo(0, 0); c.quadraticCurveTo(-k * .2, -.4, -.25 - k * .17, -.6 + k * .06); } c.stroke();
      c.globalAlpha = Math.min(1, .8 * g.k); c.lineWidth = g.lw(1.4); c.beginPath(); c.arc(-.62, -.42, .08, 0, 6.283); c.stroke(); g.spr(v ? 8 : 4, G2.c3, -.62, -.42, .1, .9);
      if (v === 1) for (let k = 0; k < 10; k++) g.spr(2, "#ffffff", -.15 - sgR(k, 5, h) * .8, -.15 - sgR(k, 6, h) * .45, .03, .4 + .4 * Math.sin(s * 2 + k)); c.restore(); }
  else { const n = g.N(14); for (let i = 0; i < n; i++) { const ph = (s * .18 + i / n) % 1, x = -.3 - sgR(i, 7, h) * .9 - ph * .2, y = -.4 + ph * .9; g.spr(10, i % 2 ? G2.c2 : G2.c3, x, y, .03, (1 - ph) * .8); } } };

/* ---------- Comet Ram: a coma at the prow, a long icy tail, the ram's horns ---------- */
SG.K.comet = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 0) { const n = g.N(40); for (let i = 0; i < n; i++) { const ph = (s * .25 + i / n) % 1, sp = (sgR(i, 1, h) - .5) * (.1 + ph * .7); g.spr(i % 3 ? 1 : 10, i % 2 ? G2.c3 : G2.c2, .9 - ph * 3.2, -.02 + sp, .05 + ph * .08, (1 - ph) * .75); }
    const gr = c.createLinearGradient(.9, 0, -2.3, 0), a = sgRgba(G2.c2); gr.addColorStop(0, a.replace(",1)", ",.45)")); gr.addColorStop(1, a.replace(",1)", ",0)")); c.globalAlpha = Math.min(1, g.k); c.fillStyle = gr;
    c.beginPath(); c.moveTo(.95, -.06); c.quadraticCurveTo(-.6, -.3, -2.3, -.42); c.lineTo(-2.3, .38); c.quadraticCurveTo(-.6, .26, .95, .06); c.closePath(); c.fill(); }
  else { g.glow(G2.c3, .98, -.02, .5, .36, .55 + .1 * Math.sin(s * 1.3)); g.spr(1, "#ffffff", .98, -.02, .14, .8); c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(2); c.globalAlpha = Math.min(1, .75 * g.k);
    for (const sd of [-1, 1]) { c.beginPath(); for (let k = 0; k <= 16; k++) { const a = k / 16 * 4.2, r = .09 * (1 - k / 22); const x = .7 + Math.cos(a) * r - k * .004, y = -.12 * (sd < 0 ? 1 : -.9) + Math.sin(a) * r * sd; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } } };

/* ---------- rocks orbiting the hull, now and then one crumbling (Rock Eater, Vorakh with sand, the Colossus' armour plates) ---------- */
function sgRock(g, G2, x, y, z, rot, i, al) { const c = g.c, h = G2.h, nv = 6 + (i % 3); c.save(); c.translate(x, y); c.rotate(rot); c.beginPath();
  for (let k = 0; k < nv; k++) { const a = k / nv * 6.283, r = z * (.7 + .45 * sgR(i * 7 + k, 11, h)); k ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath();
  c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, al * g.k); c.fillStyle = sgPat(G2.rk || (G2.rk = ascMix(ascRGB(G2.col), [52, 44, 38], .7)), g); c.fill();
  c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1); c.globalAlpha = Math.min(1, al * .6 * g.k); c.stroke();
  if (G2.v === 2) { c.strokeStyle = sgRgba(G2.c3); c.beginPath(); c.moveTo(-z * .4, 0); c.lineTo(0, -z * .3); c.lineTo(z * .4, 0); c.stroke(); } c.restore(); }
SG.K.rocks = function (g, G2, lay) { const s = g.s, h = G2.h, n = g.N(9), cr = Math.floor(s / 6), cp = (s % 6) / 6;
  for (let i = 0; i < n; i++) { const an = sgR(i, 12, h) * 6.283 + s * (.09 + .05 * sgR(i, 13, h)), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * (1.1 + .25 * sgR(i, 14, h)), y = z * .36 - .04, rz = (.06 + .05 * sgR(i, 15, h)) * (1 + .15 * z);
    if (i === cr % n && cp < .5) { for (let k = 0; k < 6; k++) { const fa = k / 6 * 6.283, d = cp * .5; sgRock(g, G2, x + Math.cos(fa) * d, y + Math.sin(fa) * d * .6, rz * .35, s + k, i * 9 + k, 1 - cp * 2); g.spr(3, G2.c1, x + Math.cos(fa) * d * .7, y + Math.sin(fa) * d * .4, .12, (1 - cp * 2) * .5); } continue; }
    sgRock(g, G2, x, y, rz, s * (.3 + .4 * sgR(i, 16, h)) + i, i, .92); if (G2.v === 1) for (let k = 0; k < 3; k++) g.spr(10, G2.c2, x - .05 * (k + 1), y + .01 * k, .03, .5 - k * .12); } };

/* ---------- a star's corona: rays turning behind the hull, prominences arching over it (Great Stars, Solarion, Ifryx) ---------- */
SG.K.corona = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, v = G2.v, nr = 10 + (v % 5) * 2, sp = (.03 + .02 * (v % 3)) * (v % 2 ? 1 : -1), sty = v % 4;
  if (sty === 1) { const n = g.N(26); for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * sp * 2, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const f = .8 + .3 * Math.sin(s * 1.3 + i * 1.7);
      g.spr(0, i % 2 ? G2.c2 : G2.c3, Math.cos(an) * 1.18, z * .4 - .05 - .04 * f, .16 * f, .8); } if (lay === 0) g.glow(G2.c2, 0, -.05, 2.8, 1.2, .3); return; }
  if (sty === 2 && lay === 0) { const r = 1.3 + .1 * Math.sin(s * .5); g.glow(G2.c3, -.1, -.08, .9, .9, .55); for (const [a, l, w] of [[0, r, 3], [Math.PI / 2, r * .45, 3], [Math.PI / 4 + s * .02, r * .5, 1.6], [-Math.PI / 4 + s * .02, r * .5, 1.6]]) {
      const gr = c.createLinearGradient(-.1 - Math.cos(a) * l, -.08 - Math.sin(a) * l, -.1 + Math.cos(a) * l, -.08 + Math.sin(a) * l), q = sgRgba(G2.c3); gr.addColorStop(0, q.replace(",1)", ",0)")); gr.addColorStop(.5, q.replace(",1)", ",.8)")); gr.addColorStop(1, q.replace(",1)", ",0)"));
      c.strokeStyle = gr; c.lineWidth = g.lw(w); c.globalAlpha = Math.min(1, g.k); c.beginPath(); c.moveTo(-.1 - Math.cos(a) * l, -.08 - Math.sin(a) * l); c.lineTo(-.1 + Math.cos(a) * l, -.08 + Math.sin(a) * l); c.stroke(); } return; }
  if (sty === 3) { const n = g.N(10); c.globalCompositeOperation = lay === 0 ? "source-over" : "lighter"; for (let i = 0; i < n; i++) { const an = sgR(i, 23, h) * 6.283 + s * .05 * (i % 2 ? 1 : -1), z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue;
      g.spr(3, lay === 0 ? G2.c1 : G2.c2, Math.cos(an) * 1.05, z * .38 - .05, .5, lay === 0 ? .55 : .35); } c.globalCompositeOperation = "lighter"; if (lay === 0) { c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(2); c.globalAlpha = Math.min(1, .5 * g.k); c.beginPath(); c.ellipse(-.1, -.06, 1.25, .5, 0, 0, 6.283); c.stroke(); } return; }
  if (lay === 0) { g.glow(G2.c2, 0, -.05, 2.6, 1.3, .3); for (let i = 0; i < nr; i++) { const an = i / nr * 6.283 + s * sp, l = .55 + .35 * Math.sin(s * .5 + i * 2.3) + .2 * sgR(i, 21, h), x0 = Math.cos(an) * .7, y0 = Math.sin(an) * .3 - .05;
      const gr = c.createLinearGradient(x0, y0, x0 + Math.cos(an) * l, y0 + Math.sin(an) * l * .6), a = sgRgba(i % 2 ? G2.c2 : G2.c3); gr.addColorStop(0, a.replace(",1)", ",.5)")); gr.addColorStop(1, a.replace(",1)", ",0)"));
      c.strokeStyle = gr; c.lineWidth = g.lw(3 + (i % 3)); c.globalAlpha = Math.min(1, g.k); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + Math.cos(an) * l, y0 + Math.sin(an) * l * .6); c.stroke(); } }
  else { const na = 2 + (v % 2); for (let k = 0; k < na; k++) { const x0 = -.55 + k * .55 + .1 * Math.sin(s * .2 + k), w = .3 + .1 * sgR(k, 22, h), ht = .3 + .12 * Math.sin(s * .4 + k * 2), y0 = -.2;
      c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(2.4); c.globalAlpha = Math.min(1, .45 * g.k); c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 + w * .1, y0 - ht * 1.3, x0 + w * .9, y0 - ht * 1.3, x0 + w, y0); c.stroke();
      for (let j = 0; j < 6; j++) { const u = ((s * .25 + j / 6 + k * .3) % 1), it = 1 - u, bx = it * it * it * x0 + 3 * it * it * u * (x0 + w * .1) + 3 * it * u * u * (x0 + w * .9) + u * u * u * (x0 + w), by = it * it * it * y0 + 3 * it * it * u * (y0 - ht * 1.3) + 3 * it * u * u * (y0 - ht * 1.3) + u * u * u * y0;
        g.spr(0, G2.c3, bx, by, .07, .7); } } } };

/* ---------- frost spikes growing along the rim, snow falling (Shivara with her arms of frost, Nivalor) ---------- */
SG.K.ice = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 1) { const n = g.N(12); for (let i = 0; i < n; i++) { const x = -.68 + 1.5 * (i / Math.max(1, n - 1)), top = i % 2 === 0, y = top ? -.3 + Math.abs(x - .1) * .1 : .24, gr = .6 + .4 * Math.sin(s * .3 + i), z = (.06 + .05 * sgR(i, 31, h)) * gr;
      c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.2); c.globalAlpha = Math.min(1, .8 * g.k); c.beginPath(); const d = top ? -1 : 1; c.moveTo(x - z * .3, y); c.lineTo(x, y + d * z * 2); c.lineTo(x + z * .3, y); c.stroke(); g.spr(1, G2.c2, x, y + d * z, z * 1.6, .7); }
    const m = g.N(14); for (let i = 0; i < m; i++) { const ph = (s * .07 + i / m) % 1; g.spr(1, "#eaf6ff", -1.2 + sgR(i, 32, h) * 2.4 + Math.sin(s * .5 + i) * .05, -.6 + ph * 1.2, .035, Math.sin(ph * 3.14) * .7); } }
  else if (G2.v === 4) { for (let k = 0; k < 6; k++) { const a0 = -2.4 + k * .35 + Math.sin(s * .3 + k) * .08; c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(2.2); c.globalAlpha = Math.min(1, .35 * g.k); c.beginPath();
      for (let j = 0; j <= 10; j++) { const u = j / 10, a = a0 + u * .6, r = .3 + u * 1.1; const x = -.05 + Math.cos(a) * r, y = -.08 + Math.sin(a) * r * .55; j ? c.lineTo(x, y) : c.moveTo(x, y); if (j % 3 === 2) g.spr(6, G2.c3, x, y, .06, .55); } c.stroke(); } } };

/* ---------- Nexaris: vines curling along the hull, buds opening ---------- */
SG.K.vines = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h; if (lay !== 1) return; const nv = 4;
  for (let k = 0; k < nv; k++) { const top = k % 2 === 0, y0 = top ? -.27 : .22, pts = []; for (let j = 0; j <= 18; j++) { const u = j / 18, x = -.85 + u * 1.75, y = y0 + Math.sin(u * 9 + s * .4 + k * 2) * .05 + (top ? Math.abs(x - .1) * .08 : 0); pts.push([x, y]); }
    c.strokeStyle = sgRgba(G2.c1); c.lineWidth = g.lw(2.2); c.globalAlpha = Math.min(1, .75 * g.k); c.beginPath(); pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(.9); c.globalAlpha = Math.min(1, .5 * g.k); c.stroke();
    for (let j = 2; j < 18; j += 3) { const p = pts[j], bl = .5 + .5 * Math.sin(s * .5 + j + k * 3); g.spr(4, j % 2 ? G2.c2 : G2.c3, p[0], p[1] + (top ? -.03 : .03), .05 + .04 * bl, .5 + .4 * bl); if (bl > .85) g.glow(G2.c3, p[0], p[1], .15, .15, .4); } } };

/* ---------- Xerathis: storm wisps over the hull, lightning forking round it ---------- */
SG.K.storm = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h;
  if (lay === 0) { c.globalCompositeOperation = "source-over"; for (let i = 0; i < g.N(10); i++) { const x = -1.1 + sgR(i, 41, h) * 2.2 + Math.sin(s * .15 + i) * .1, y = -.45 + sgR(i, 42, h) * .2; g.spr(3, G2.sk || (G2.sk = ascMix(ascRGB(G2.col), [20, 14, 34], .6)), x, y, .45, .55); } c.globalCompositeOperation = "lighter"; return; }
  for (let b = 0; b < 2; b++) { const per = 1.6 + b * .7, k = Math.floor(s / per), u = (s % per) / per; if (u > .22) continue; const al = 1 - u / .22, a0 = sgR(k, 43 + b, h) * 6.283, a1 = a0 + 1.4 + sgR(k, 45, h) * 1.6;
    let x = Math.cos(a0) * 1.15, y = Math.sin(a0) * .42 - .04; const x1 = Math.cos(a1) * 1.15, y1 = Math.sin(a1) * .42 - .04; const pts = [[x, y]]; for (let j = 1; j <= 9; j++) { const f = j / 9; pts.push([x + (x1 - x) * f + (sgR(k * 11 + j, 46, h) - .5) * .18 * (j < 9 ? 1 : 0), y + (y1 - y) * f + (sgR(k * 13 + j, 47, h) - .5) * .18 * (j < 9 ? 1 : 0)]); }
    for (const [w, col, a] of [[4, G2.c2, .35], [1.4, "#f4f0ff", .95]]) { c.strokeStyle = sgRgba(col); c.lineWidth = g.lw(w); c.globalAlpha = Math.min(1, al * a * g.k); c.beginPath(); pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
    g.glow(G2.c2, pts[0][0], pts[0][1], .3, .3, al * .6); g.glow(G2.c2, x1, y1, .3, .3, al * .6); } };

/* ---------- Aurelion: a halo over the ship, light falling from it ---------- */
SG.K.halo = function (g, G2, lay) { const c = g.c, s = g.s, y = -.5;
  if (lay === 0) { for (let i = 0; i < 7; i++) { const x = -.4 + i * .13, gr = c.createLinearGradient(x, y, x, y + .8), a = sgRgba(G2.c2); gr.addColorStop(0, a.replace(",1)", ",.25)")); gr.addColorStop(1, a.replace(",1)", ",0)")); c.fillStyle = gr; c.globalAlpha = Math.min(1, (.6 + .4 * Math.sin(s * .6 + i)) * g.k); c.fillRect(x - .03, y, .06, .8); }
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(3); c.globalAlpha = Math.min(1, .6 * g.k); c.beginPath(); c.ellipse(0, y, .5, .12, 0, Math.PI, 6.283); c.stroke(); }
  else { c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(3); c.globalAlpha = Math.min(1, .85 * g.k); c.beginPath(); c.ellipse(0, y, .5, .12, 0, 0, Math.PI); c.stroke(); g.glow(G2.c2, 0, y, 1.3, .45, .45);
    for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + s * .4; if (Math.sin(an) < 0) continue; g.spr(2, "#fffbe8", Math.cos(an) * .5, y + Math.sin(an) * .12, .08, .9); }
    const n = g.N(8); for (let i = 0; i < n; i++) { const ph = (s * .1 + i / n) % 1; g.spr(8, G2.c3, -.45 + sgR(i, 51, G2.h) * .9, y + ph * .7, .04, Math.sin(ph * 3.14) * .7); } } };

/* ---------- Mimics: a copy of the ship shadowing it, slipping out of step now and then ---------- */
SG.K.mimic = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, art = g.art; if (lay === 1) { for (let i = 0; i < g.N(8); i++) { const an = sgR(i, 61, h) * 6.283 + s * .15; g.spr(4, G2.c3, Math.cos(an) * 1.1, Math.sin(an) * .34, .06, .6); } return; }
  if (!art) return; const per = 3.4, k = Math.floor(s / per), gl = (s % per) < .5, ox = -.32 - .04 * Math.sin(s * .5), oy = -.17 + .02 * Math.sin(s * .7), tint = art.sgLive ? null : sfxTint(art, G2.c2);
  const put = (src, dx, sy, sh) => { if (art.sgLive) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const W = c.canvas.width, H = c.canvas.height, px = dx * g.L * g.face; c.drawImage(src, 0, sy * src.height, src.width, sh * src.height, px + ox * g.L * g.face, sy * H + oy * g.L, W, sh * H); c.restore(); }
    else c.drawImage(src, 0, sy * src.height, src.width, sh * src.height, -1 + ox + dx, -.5 + oy + sy, 2, sh); };
  const src = tint || art; c.globalAlpha = Math.min(1, (gl ? .5 : .32) * g.k);
  if (!gl) put(src, 0, 0, 1); else for (let j = 0; j < 6; j++) put(src, (sgR(k * 7 + j, 62, h) - .5) * .12, j / 6, 1 / 6);
  if (G2.v === 2) { c.globalAlpha = Math.min(1, .2 * g.k); put(src, -.3, 0, 1); } };

/* ---------- eyes opening round the hull, threads of thought joining them (Neural Nexus, Trench Oracle, Sleeping Intelligence) ---------- */
SG.K.eyes = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h, n = g.N(G2.v === 2 ? 6 : 9);
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * .03, z = Math.sin(an); if ((z < 0) !== (lay === 0)) continue; const x = Math.cos(an) * 1.18, y = z * .42 - .06, w = .075 * (1 + .2 * z);
    let op = ascSS(.2, .7, .5 + .5 * Math.sin(s * (.35 + .15 * sgR(i, 71, h)) + i * 2.1)); if (G2.v === 2) op = Math.max(op * .25, g.st.atk);
    c.strokeStyle = sgRgba(G2.c1); c.lineWidth = g.lw(.8); c.globalAlpha = Math.min(1, .25 * g.k); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x * .5, y - .1, 0, -.04); c.stroke();
    const pu = (s * .5 + i * .3) % 1; g.spr(2, G2.c3, x * (1 - pu), y + (-.04 - y) * pu - Math.sin(pu * 3.14) * .05, .03, .6);
    c.strokeStyle = sgRgba(G2.c3); c.lineWidth = g.lw(1.3); c.globalAlpha = Math.min(1, .85 * g.k); c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - w * op * 1.3, x + w, y); c.quadraticCurveTo(x, y + w * op * 1.3, x - w, y); c.stroke();
    if (op > .15) { g.glow(G2.c2, x, y, w * 2.6, w * 2.6, .5 * op); g.spr(8, G2.c2, x, y, w * 1.1 * op, op); } } };

/* ---------- claws: the crab's pincers beside the hull, opening and closing; bubbles rising (the Carcinid) ---------- */
function sgClaw(g, G2, x, y, sd, op, sc) { const c = g.c; c.save(); c.translate(x, y); c.scale(sc, sc * sd);
  const fill = sgPat(G2.sk || (G2.sk = ascMix(ascRGB(G2.col), [30, 14, 18], .45)), g), lw = g.lw(1.1) / sc;
  const shape = () => { c.moveTo(-.34, .1); c.quadraticCurveTo(-.2, .02, -.08, .02); c.lineTo(-.06, .07); c.quadraticCurveTo(-.2, .1, -.34, .15); c.closePath();
    c.moveTo(-.1, .03); c.bezierCurveTo(-.08, -.08, .1, -.1, .14, -.02); c.bezierCurveTo(.12, .07, -.05, .1, -.1, .03); c.closePath();
    c.moveTo(.1, -.05); c.bezierCurveTo(.2, -.13, .34, -.1, .4, .0); c.quadraticCurveTo(.3, -.04, .14, .0); c.closePath(); };
  c.globalCompositeOperation = "source-over"; c.globalAlpha = Math.min(1, .85 * g.k); c.fillStyle = fill; c.beginPath(); shape(); c.fill();
  c.save(); c.translate(.12, .03); c.rotate(.1 + op * .5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(.08, .1, .24, .09, .28, .01); c.quadraticCurveTo(.16, .03, .03, -.03); c.closePath(); c.fill();
  c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(G2.c3); c.lineWidth = lw; c.globalAlpha = Math.min(1, .6 * g.k); c.stroke(); c.restore();
  c.globalCompositeOperation = "lighter"; c.strokeStyle = sgRgba(G2.c3); c.lineWidth = lw; c.globalAlpha = Math.min(1, .6 * g.k); c.beginPath(); shape(); c.stroke();
  if (G2.v === 5) { c.beginPath(); c.moveTo(-.06, -.08); c.lineTo(-.03, -.15); c.lineTo(0, -.09); c.lineTo(.03, -.16); c.lineTo(.06, -.08); c.stroke(); } c.restore(); }
SG.K.claws = function (g, G2, lay) { const s = g.s, h = G2.h;
  if (lay === 0) { const op = Math.max(.5 + .5 * Math.sin(s * .6), g.st.atk); sgClaw(g, G2, .78, -.3, -1, op, 1.1); sgClaw(g, G2, .78, .25, 1, Math.max(.5 + .5 * Math.sin(s * .6 + 1.4), g.st.atk), 1); return; }
  const n = g.N(14); for (let i = 0; i < n; i++) { const ph = (s * (.12 + .05 * sgR(i, 81, h)) + sgR(i, 82, h)) % 1, x = -.9 + sgR(i, 83, h) * 1.8 + Math.sin(s + i * 3) * .03, y = .35 - ph * .95; g.spr(4, G2.c3, x, y, .03 + .03 * sgR(i, 84, h), Math.sin(ph * 3.14) * .75); }
  if (G2.v === 1) for (let i = 0; i < 4; i++) { const an = s * .2 + i * 1.57, z = Math.sin(an); if (z < 0) continue; g.glow("#fff4f8", Math.cos(an) * 1.05, z * .3, .12, .12, .6); g.spr(5, "#ffffff", Math.cos(an) * 1.05, z * .3, .07, .9); } };

/* ---------- targeting rings, brackets and a scan line (the Continuum; the Aetherion's ancient runes) ---------- */
SG.K.reticle = function (g, G2, lay) { const c = g.c, s = g.s, h = G2.h; if (lay !== 1) { g.glow(G2.c1, 0, -.04, 2.6, 1.1, .12); return; }
  c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1.3); for (const [rx, ry, sp, al] of [[1.2, .44, .12, .55], [1.32, .5, -.08, .35]]) { c.globalAlpha = Math.min(1, al * g.k); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + s * sp; c.beginPath(); c.ellipse(0, -.04, rx, ry, 0, a, a + .6); c.stroke(); } }
  const sx = -1 + ((s * .25) % 1) * 2; g.glow(G2.c2, sx, -.04, .12, .7, .45); c.globalAlpha = Math.min(1, .6 * g.k); c.beginPath(); c.moveTo(sx, -.36); c.lineTo(sx, .28); c.stroke();
  const tx = 1.45 + .05 * Math.sin(s * 2), b = .12 * (1 - .3 * g.st.atk); c.lineWidth = g.lw(1.6); c.globalAlpha = Math.min(1, (.35 + .6 * g.st.atk) * g.k); c.beginPath();
  for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.moveTo(tx + dx * b, -.04 + dy * b - dy * b * .5); c.lineTo(tx + dx * b, -.04 + dy * b); c.lineTo(tx + dx * b - dx * b * .5, -.04 + dy * b); } c.stroke();
  const n = g.N(8); c.lineWidth = g.lw(1); for (let i = 0; i < n; i++) { const ph = (s * .2 + i / n) % 1, x = -1.1 + ph * 2.2, y = -.48 - .04 * Math.sin(i); c.globalAlpha = Math.min(1, Math.sin(ph * 3.14) * .7 * g.k); ascRune(c, (h + i * 5) % 24, x, y, .06, 0); c.stroke(); } };

/* ---------- the Hollow Choir: rings of resonance spreading from the hull, notes rising ---------- */
SG.K.rings = function (g, G2, lay) { const c = g.c, s = g.s; c.strokeStyle = sgRgba(G2.c3);
  for (let k = 0; k < 4; k++) { const ph = (s * .22 + k / 4) % 1, rx = .9 + ph * .8, ry = .3 + ph * .3; c.lineWidth = g.lw(1.6 * (1 - ph) + .5); c.globalAlpha = Math.min(1, (1 - ph) * .6 * g.k); c.beginPath(); c.ellipse(0, -.04, rx, ry, 0, lay === 0 ? Math.PI : 0, lay === 0 ? 6.283 : Math.PI); c.stroke(); }
  if (lay === 1) { const n = g.N(9); for (let i = 0; i < n; i++) { const ph = (s * .12 + i / n) % 1; g.spr(8, i % 2 ? G2.c2 : G2.c3, -.8 + sgR(i, 91, G2.h) * 1.6 + Math.sin(s + i) * .04, -.2 - ph * .5, .05, Math.sin(ph * 3.14) * .8); } } };

/* ---------- Anima: chains of light orbiting the hull, one always breaking ---------- */
SG.K.chains = function (g, G2, lay) { const c = g.c, s = g.s, nc = 2 + (G2.v === 0 ? 1 : 0);
  for (let k = 0; k < nc; k++) { const tilt = (k - (nc - 1) / 2) * .35, n = g.q >= 3 ? 30 : 22, brk = Math.floor(s / 5 + k) % n, sp = (.1 + k * .03) * (k % 2 ? -1 : 1), P = [];
    for (let i = 0; i < n; i++) { const an = i / n * 6.283 + s * sp, z = Math.sin(an); let x = Math.cos(an) * (1.15 + k * .1), y = z * .3 - .04 + Math.cos(an) * tilt * .4;
      if (i === brk || i === (brk + 1) % n) { const d = ((s / 5 + k) % 1) * .4; x += Math.cos(an) * d; y += -d * .3; } P.push([x, y, z, an]); }
    c.strokeStyle = sgRgba(G2.c2); c.lineWidth = g.lw(1); c.globalAlpha = Math.min(1, .3 * g.k); c.beginPath(); for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n]; if (i === brk || ((p[2] < 0) !== (lay === 0))) continue; c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); } c.stroke();
    for (let i = 0; i < n; i++) { const p = P[i]; if ((p[2] < 0) !== (lay === 0)) continue; c.save(); c.translate(p[0], p[1]); c.rotate(p[3] + Math.PI / 2); c.drawImage(ascSpr(i % 2 ? 9 : 11, i % 2 ? G2.c3 : G2.c2), -.065, -.065, .13, .13); c.restore(); } } };
/* ---------- sounds ---------- */
Object.assign(SG.V, {
  maw: ({ t, f0, os, nz }) => { os("sine", f0 * .5, .09, 4, t, f0 * .35, 1.4); nz("lowpass", 180, 1.5, .06, 3.6, t + .3, 90, 1); },
  cage: ({ t, f0, os }) => { for (let i = 0; i < 4; i++) os("triangle", f0 * 2 * (1 + i * .5), .03, 2.6 - i * .3, t + i * .5, f0 * 1.9 * (1 + i * .5), .02); },
  serpent: ({ t, nz, os, f0 }) => { nz("highpass", 3200, .8, .05, 2.6, t, 5200, .9); os("sine", f0, .05, 3, t, f0 * .9, 1); },
  seals: ({ t, f0, os }) => { [0, 4, 7, 11, 14].forEach((m, i) => os("sine", f0 * 4 * Math.pow(2, m / 12), .03, 2.2, t + i * .4, null, .1)); },
  web: ({ t, f0, os }) => { for (let i = 0; i < 5; i++) os("triangle", f0 * 10 * (1 + i * .07), .02, .5, t + i * .5, f0 * 9, .01); os("sine", f0 * .5, .04, 3, t, null, 1); },
  wings: ({ t, nz }) => { for (let i = 0; i < 4; i++) nz("lowpass", 600, .7, .06, .9, t + i * .74, 260, .3); },
  comet: ({ t, nz, os, f0 }) => { nz("bandpass", 2400, 1, .06, 3.4, t, 700, 1.2); for (let i = 0; i < 4; i++) os("sine", f0 * 12 * (1 + i * .12), .015, .6, t + .8 + i * .4, null, .02); },
  rocks: ({ t, nz, os, f0 }) => { os("sine", f0 * .5, .07, 2.8, t, f0 * .4, .8); for (let i = 0; i < 5; i++) nz("lowpass", 500, 2, .07, .25, t + .6 + i * .45, 200, .02); },
  corona: ({ t, nz, os, f0 }) => { nz("lowpass", 900, .7, .08, 4, t, 400, 1.4); os("sine", f0, .05, 4, t, f0 * 1.02, 1.4); },
  ice: ({ t, f0, os, nz }) => { for (let i = 0; i < 5; i++) os("sine", f0 * 16 * Math.pow(2, [0, 7, 12, 16, 19][i] / 12), .02, 1.2, t + i * .3, null, .02); nz("highpass", 6000, .5, .02, 2.4, t, null, .8); },
  vines: ({ t, f0, os }) => { for (let i = 0; i < 4; i++) os("sine", f0 * 3 * (1 + i * .25), .035, 1.6, t + i * .5, f0 * 3.3 * (1 + i * .25), .4); },
  storm: ({ t, nz }) => { nz("lowpass", 160, 1, .09, 3.4, t, 70, .9); nz("bandpass", 2600, 2, .05, .3, t + 1.2, 900, .01); },
  halo: ({ t, f0, os }) => { for (const m of [1, 1.5, 2, 3]) os("sine", f0 * 4 * m, .025, 3.6, t, null, 1.4); },
  mimic: ({ t, f0, os }) => { os("sine", f0 * 2, .05, 2, t, null, .6); os("sine", f0 * 2.02, .05, 2, t + .35, null, .6); },
  eyes: ({ t, f0, os }) => { for (let i = 0; i < 3; i++) os("sine", f0 * 2 * (1 + i * .5), .04, 2.4, t + i * .6, f0 * 2.2 * (1 + i * .5), .9); },
  claws: ({ t, nz, os, f0 }) => { for (let i = 0; i < 3; i++) nz("bandpass", 1400, 5, .06, .08, t + i * .55, null, .005); for (let i = 0; i < 6; i++) os("sine", 400 + i * 80, .02, .2, t + .3 + i * .3, 700 + i * 60, .03); },
  reticle: ({ t, f0, os }) => { for (let i = 0; i < 6; i++) os("square", f0 * 16, .012, .07, t + i * .3, null, .005); os("sine", f0 * 2, .04, 2, t, null, .5); },
  rings: ({ t, f0, os }) => { for (const [m, d] of [[1, 0], [1.5, .6], [2, 1.2]]) os("sine", f0 * 3 * m, .035, 3.2, t + d, null, 1); },
  chains: ({ t, f0, os, nz }) => { for (let i = 0; i < 5; i++) { nz("bandpass", 3000 + i * 300, 6, .03, .1, t + i * .4, null, .005); os("triangle", f0 * 12, .01, .3, t + i * .4, null, .005); } } });

/* ---------- the Set Book and the look card name each set's signature ---------- */
{ const s0 = shSets; shSets = function () { const h = s0.apply(this, arguments); try { if (typeof h !== "string" || sheet.tab === "ws" || sheet.tab === "hall") return h;
    return h.replace(/(id="bs-(\w+)"[^>]*>)(<div class="stmbk"[^>]*><i><\/i>)([^<]*)/g, (m0, a, k, b, fam) => { const g = sgSig(k); return g ? `${a}${b}${fam}<span class="sgsig">· ${esc(g.name)}</span>` : m0; }); } catch (e) { return h; } }; }
{ const c0 = stmCardHTML; stmCardHTML = function (f) { let h = c0.apply(this, arguments); try { const c = fsSetCounts(fsEquipped(f)); for (const k in c) { if (!BSET[k] || c[k] < 2) continue; const g = sgSig(k), S2 = sfxSet(k); if (!g || !S2) continue;
      h = h.replace(`<b>${esc(BSET[k].n)}</b><small>${esc(SFX_FAMN[S2.fam])}`, `<b>${esc(BSET[k].n)}</b><small>${esc(SFX_FAMN[S2.fam])} · ${esc(g.name)}`); } } catch (e) {} return h; }; }
