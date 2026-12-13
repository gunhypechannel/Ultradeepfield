"""v1147 THE INFINITE ARMORY, part one (owner: the Void Exchange 3.0 directive, "build it all no mistakes").
* Server-owned cosmetics (tools/sql/cos_v1.sql): every cosmetic is one row on the server with a serial number and its history. Finds are
  rolled by the server after a win (chance, a cooldown per source, three finds a day). Equipping, listing and buying go through the server;
  a listed cosmetic sits in escrow, and whoever the Exchange hands it to next owns it.
* Thrusters, the first family: ten engine effects (Celestial Chain, Omega Singularity, Crimson Resurrection, Abyssal Current, Voidfire,
  Stellar Phoenix, Quantum Fracture, Ghostwake, Firstborn Astral, Mimic Adaptive). An equipped thruster changes your flagship's plumes in
  battle (colour and its own effect), your squadrons' engine colour, and your flagship's engines on the galaxy map. Other commanders see it.
* The Preview Chamber: every thruster (owned, found or for sale) can be seen burning on your own flagship before you equip or buy it.
  A listing whose preview this game can't draw can't be bought here, and the server won't list one without a preview.
* Where they come from: the Omega Cube (always, once a day), Titans, Super Bosses, World Bosses, Cube battles and monster hunts.
* The Exchange: a Cosmetics category, cards with a Preview button, and listing straight from the Armory.
Motion is slow; nothing grows, shrinks or flashes white. Hull colours stay premium-only and are untouched.
GAME_V 1147."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1147;", s); assert k == 1

# the sheet, the Exchange category and header button
rep('xc: shXc, sets: shSets,', 'xc: shXc, armory: shArmory, sets: shSets,')
rep('["mat", "Crafting materials"]];', '["mat", "Crafting materials"], ["cos", "Cosmetics"]];')
rep('<button class="btn ghost sm" data-act="bsBook">✦ Set Book</button>', '<button class="btn ghost sm" data-act="bsBook">✦ Set Book</button><button class="btn ghost sm" data-act="iaOpen">🜂 Armory</button>')
# battle: squadron plumes in your thruster's colour
rep('ctx.drawImage(glowSprite(col.gk || (col.gk = `rgba(${col.glow},1)`)), face > 0 ? ex0 - pl * 1.6 : ex0 - pl * .4, sy - pw * 1.6, pl * 2, pw * 3.2);\n          ctx.drawImage(glowSprite("#ffffff"), ex0 - pw * 1.3',
    'ctx.drawImage(glowSprite(iaSqO(q, col)), face > 0 ? ex0 - pl * 1.6 : ex0 - pl * .4, sy - pw * 1.6, pl * 2, pw * 3.2);\n          ctx.drawImage(glowSprite(iaSqC(q)), ex0 - pw * 1.3')
# battle: the flagship's plumes and the thruster's own effect
rep('for (const [tx, ty] of thr) { const pL = L0 * .66 * plK * fli; ctx.save(); ctx.translate(tx * L0, ty * L0); ctx.rotate(axA); ctx.drawImage(glowSprite(e.rgba), -pL * .08, -L0 * .055, pL, L0 * .11); ctx.drawImage(glowSprite(e.rgba), -L0 * .06, -L0 * .06, L0 * .12, L0 * .12); ctx.drawImage(glowSprite("rgba(255,255,255,1)"), -L0 * .025, -L0 * .022, L0 * .17 * plK, L0 * .044); ctx.restore(); }',
    'iaFlagPlume(ctx, thr, axA, L0, plK, fli, t, d, lo, iaThOf(e.u), e.rgba, SIDE_COL[sd === "a" ? "d" : "a"].glow);')
# galaxy map: your flagship's engines
rep('fcE = fc && fc.clone().lerp(new TH.Color(0xffffff), .22);', 'fcE = look && look.ia && IA_TH[look.ia] ? new TH.Color(IA_TH[look.ia].mc) : fc && fc.clone().lerp(new TH.Color(0xffffff), .22), fcC = look && look.ia && IA_TH[look.ia] ? new TH.Color(IA_TH[look.ia].mc2) : fcE;')
rep('pts.push([s, x, y, z - j * rr * 2.1, rr * (j ? 4.6 - j * .55 : 5.6), j ? .8 - j * .1 : 1, fcE, 0]);', 'pts.push([s, x, y, z - j * rr * 2.1, rr * (j ? 4.6 - j * .55 : 5.6), j ? .8 - j * .1 : 1, j ? fcE : fcC, 0]);')
rep('flag ? uidLook(fleetFlagU(f, hostile)) : null)', 'flag ? iaLook(fleetFlagU(f, hostile)) : null)')

JS = r'''
/* ---------- v1147 THE INFINITE ARMORY: server-owned cosmetics, thrusters first ---------- */
/* o: plume colour (r,g,b); c: white-hot core; mc/mc2: galaxy-map engine colours; fx: the thruster's own effect; len: plume length */
const IA_TH = {
  th_celestial: { n: "Celestial Chain", rar: 6, o: "255,206,110", c: "rgba(255,248,222,1)", mc: 0xffcf6e, mc2: 0xfff4d8, fx: "chain", len: 1.15, src: "Titans", d: "A gold drive flame with links of light that run back along the plume." },
  th_omega: { n: "Omega Singularity", rar: 7, o: "70,255,130", c: "rgba(205,255,218,1)", mc: 0x46ff82, mc2: 0xd2ffdc, fx: "sing", len: 1.25, src: "The Omega Cube", d: "A green plume around a black point at each nozzle; motes of light are drawn back into it." },
  th_crimson: { n: "Crimson Resurrection", rar: 5, o: "255,58,72", c: "rgba(255,214,196,1)", mc: 0xff3a48, mc2: 0xffd6c4, fx: "ember", len: 1.15, src: "Super Bosses", d: "A deep red flame that sheds embers into the dark behind the ship." },
  th_abyssal: { n: "Abyssal Current", rar: 4, o: "36,196,214", c: "rgba(205,255,255,1)", mc: 0x24c4d6, mc2: 0xcdffff, fx: "current", len: 1.2, src: "World Bosses and monster hunts", d: "A sea-teal drive with two slow currents winding through it." },
  th_voidfire: { n: "Voidfire", rar: 5, o: "150,72,255", c: "rgba(236,218,255,1)", mc: 0x9648ff, mc2: 0xecdaff, fx: "flame", len: 1.2, src: "World Bosses, Titans and Super Bosses", d: "Violet fire with a dark heart, its tongues licking back slowly." },
  th_phoenix: { n: "Stellar Phoenix", rar: 6, o: "255,140,44", c: "rgba(255,240,204,1)", mc: 0xff8c2c, mc2: 0xfff0cc, fx: "phoenix", len: 1.3, src: "Titans and Super Bosses", d: "An orange-gold flame that opens behind the ship like a pair of wings." },
  th_quantum: { n: "Quantum Fracture", rar: 5, o: "80,226,255", c: "rgba(232,255,255,1)", mc: 0x50e2ff, mc2: 0xe8ffff, fx: "glitch", len: 1.1, src: "Cube battles", d: "A cyan drive that breaks into shards of light, as if it flickers between places." },
  th_ghost: { n: "Ghostwake", rar: 4, o: "186,212,255", c: "rgba(246,250,255,1)", mc: 0xbad4ff, mc2: 0xf6faff, fx: "ghost", len: 1.45, src: "Cube battles and monster hunts", d: "A long pale wake, with fainter echoes of the plume trailing behind it." },
  th_firstborn: { n: "Firstborn Astral", rar: 7, o: "200,170,255", c: "rgba(255,255,255,1)", mc: 0xc8aaff, mc2: 0xffffff, fx: "astral", len: 1.3, src: "The Omega Cube and Titans", d: "A pale star-flame strewn with sparks of every colour." },
  th_mimic: { n: "Mimic Adaptive", rar: 6, o: "110,255,180", c: "rgba(236,255,244,1)", mc: 0x6effb4, mc2: 0xecfff4, fx: "mimic", len: 1.15, src: "Cube battles", d: "In battle it takes on the colour of the fleet you are fighting, with scales of light along the flame." } };
const IA_SRC = { omega: "the Omega Cube", titan: "a Titan", sb: "a Super Boss", wb: "a World Boss", cube: "a Cube battle", monster: "a monster hunt" };
const IA_ORDER = ["th_omega", "th_firstborn", "th_celestial", "th_phoenix", "th_mimic", "th_crimson", "th_voidfire", "th_quantum", "th_abyssal", "th_ghost"];
const IA = { busy: 0, at: 0, lk: {}, lkQ: {} };
const iaOnline = () => G.mode === "online" && !!(window.udfXc && window.udfXc.cosMine);
function iaState() { if (!S) return { items: [], eq: {} }; if (!S.ia || typeof S.ia !== "object") S.ia = { items: [], eq: {} }; if (!Array.isArray(S.ia.items)) S.ia.items = []; if (!S.ia.eq || typeof S.ia.eq !== "object") S.ia.eq = {}; return S.ia; }
function iaSet(v) { if (!v || !Array.isArray(v.items) || !S) return; const st = iaState(), had = new Set(st.items.filter(x => x.status === "owned").map(x => x.id)); S.ia = { items: v.items.slice(0, 400), eq: v.eq || {}, day: v.day || null, at: now() }; dirty();
  return v.items.filter(x => x.status === "owned" && !had.has(x.id)); }
async function iaSync(force, quiet) { if (!iaOnline() || IA.busy) return; if (!force && now() - IA.at < 20000) return; IA.busy = 1; try { const r = await window.udfXc.cosMine(); IA.at = now(); if (r && Array.isArray(r.items)) { const first = !S.ia || !S.ia.at, nu = iaSet(r) || [];
      if (!first && !quiet) for (const it of nu) if (!IA.justGot || IA.justGot !== it.id) toast(`${iaName(it)} is in your Armory.`, "win"); if (sheet && (sheet.type === "armory" || sheet.type === "xc")) renderSheet(); } } catch (e) {} finally { IA.busy = 0; } }
const iaName = it => `${(IA_TH[it.def] || {}).n || it.name || "A cosmetic"} #${it.serial || "?"}`;
function iaMyTh() { const st = iaState(), id = st.eq && st.eq.thruster; if (!id) return null; const it = st.items.find(x => x.id === id && x.status === "owned"); return it && IA_TH[it.def] ? it.def : null; }
/* another commander's look, asked once every ten minutes at most */
function iaThOf(u) { if (!u) return null; if (u === G.me) return iaMyTh(); const c = IA.lk[u]; if ((!c || now() - c.at > 600000) && iaOnline() && !IA.lkQ[u] && typeof u === "string" && /^[0-9a-f-]{36}$/.test(u)) { IA.lkQ[u] = 1;
    window.udfXc.cosLook(u).then(r => { IA.lk[u] = { at: now(), th: r && r.thruster && IA_TH[r.thruster.def] ? r.thruster.def : null }; }).catch(() => { IA.lk[u] = { at: now(), th: null }; }).finally(() => { IA.lkQ[u] = 0; }); }
  return c ? c.th : null; }
function iaLook(u) { const L = uidLook(u), th = iaThOf(u); if (!th) return L; return Object.assign({}, L || {}, { ia: th }); }
/* squadrons: engine colour only */
function iaSqO(q, col) { const th = q && typeof q.own === "string" && q.own !== "pirates" && q.own !== "cube" ? iaThOf(q.own) : null; if (!th) return col.gk || (col.gk = `rgba(${col.glow},1)`); return `rgba(${IA_TH[th].o},1)`; }
function iaSqC(q) { const th = q && typeof q.own === "string" && q.own !== "pirates" && q.own !== "cube" ? iaThOf(q.own) : null; return th ? IA_TH[th].c : "#ffffff"; }
/* the flagship's plumes: drawn in the hull's own space (the same code draws the Preview Chamber) */
function iaFlagPlume(ctx, thr, axA, L0, plK, fli, t, d, lo, th, base, foe, fxk) { const D = th && IA_TH[th], oc = D ? `rgba(${D.fx === "mimic" && foe ? foe : D.o},1)` : base, cc = D ? D.c : "rgba(255,255,255,1)", k = D ? D.len : 1;
  thr.forEach(([tx, ty], ni) => { const pL = L0 * .66 * plK * fli * k; ctx.save(); ctx.translate(tx * L0, ty * L0); ctx.rotate(axA); const ga = ctx.globalAlpha;
    if (D && D.fx === "ghost") { for (let j = 3; j >= 1; j--) { ctx.globalAlpha = ga * .16 / j; ctx.drawImage(glowSprite(oc), pL * (.2 + j * .3), -L0 * .05, pL, L0 * .1); } ctx.globalAlpha = ga * .8; }
    if (D) { ctx.globalAlpha = ga * .6; ctx.drawImage(glowSprite(oc), -pL * .05, -L0 * .1, pL * 1.08, L0 * .2); ctx.globalAlpha = ga; } ctx.drawImage(glowSprite(oc), -pL * .08, -L0 * .055, pL, L0 * .11); ctx.drawImage(glowSprite(oc), -L0 * .06, -L0 * .06, L0 * .12, L0 * .12); ctx.globalAlpha = ga; ctx.drawImage(glowSprite(cc), -L0 * .025, -L0 * .022, L0 * .17 * plK, L0 * .044);
    if (D && !lo) try { iaFx(ctx, D, pL, L0 * (fxk || 1.8), t, d, ni, foe); } catch (e) {} ctx.globalAlpha = ga; ctx.restore(); }); }
const iaRnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const IA_PRISM = ["rgba(255,120,150,1)", "rgba(255,200,110,1)", "rgba(150,255,160,1)", "rgba(110,220,255,1)", "rgba(170,140,255,1)", "rgba(255,150,240,1)"];
function iaFx(ctx, D, pL, L0, t, d, ni, foe) { const ga = ctx.globalAlpha, o = `rgba(${D.fx === "mimic" && foe ? foe : D.o},1)`, lw = Math.max(.7, L0 * .006);
  if (D.fx === "chain") { ctx.strokeStyle = "rgba(255,226,150,.9)"; ctx.lineWidth = lw; for (let k = 0; k < 6; k++) { const ph = (t * .00022 + k / 6 + ni * .13) % 1, x = ph * pL * .95; ctx.globalAlpha = ga * .85 * (1 - ph); ctx.beginPath(); if (k % 2) ctx.ellipse(x, 0, L0 * .02, L0 * .011, 0, 0, Math.PI * 2); else ctx.ellipse(x, 0, L0 * .02, L0 * .0035, 0, 0, Math.PI * 2); ctx.stroke(); } }
  else if (D.fx === "sing") { const pr = ctx.globalCompositeOperation; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * .9; ctx.fillStyle = "rgba(2,10,6,1)"; ctx.beginPath(); ctx.arc(L0 * .015, 0, L0 * .016, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = pr;
    ctx.strokeStyle = "rgba(120,255,170,.95)"; ctx.lineWidth = lw; ctx.globalAlpha = ga * .9; ctx.beginPath(); ctx.ellipse(L0 * .015, 0, L0 * .03, L0 * .011, t * .0006, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 7; k++) { const ph = 1 - ((t * .00028 + k / 7 + ni * .21) % 1), x = L0 * .015 + ph * pL * .8, y = Math.sin(ph * 9 + k) * L0 * .03 * ph; ctx.globalAlpha = ga * .8 * (1 - ph * .6); ctx.drawImage(glowSprite(o), x - L0 * .012, y - L0 * .012, L0 * .024, L0 * .024); } }
  else if (D.fx === "ember") { for (let k = 0; k < 8; k++) { const ph = (t * .00018 + iaRnd(k + ni * 9)) % 1, x = pL * (.25 + ph * .95), y = (iaRnd(k * 3 + ni) - .5) * L0 * .05 + Math.sin(ph * 4 + k) * L0 * .015 - ph * L0 * .02; ctx.globalAlpha = ga * .85 * (1 - ph); ctx.drawImage(glowSprite(k % 3 ? o : "rgba(255,170,90,1)"), x - L0 * .014, y - L0 * .014, L0 * .028, L0 * .028); } }
  else if (D.fx === "current") { ctx.lineWidth = lw * 1.2; for (let k = 0; k < 2; k++) { ctx.globalAlpha = ga * .55; ctx.strokeStyle = k ? "rgba(150,255,250,.9)" : "rgba(60,210,230,.9)"; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = i / 24 * pL * .95, y = Math.sin(i / 24 * 7 - t * .0016 + k * Math.PI) * L0 * .022 * (i / 24); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }
  else if (D.fx === "flame") { const pr = ctx.globalCompositeOperation; for (let k = 0; k < 4; k++) { const ph = (t * .00035 + k / 4 + ni * .17) % 1, x = pL * (.1 + ph * .7), y = Math.sin(t * .002 + k * 2) * L0 * .018; ctx.globalAlpha = ga * .6 * (1 - ph); ctx.drawImage(glowSprite("rgba(190,110,255,1)"), x - L0 * .035, y - L0 * .02, L0 * .07, L0 * .04); }
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = ga * .55; ctx.strokeStyle = "rgba(24,4,44,1)"; ctx.lineWidth = Math.max(1, L0 * .012); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(L0 * .03, 0); ctx.lineTo(pL * .42, 0); ctx.stroke(); ctx.globalCompositeOperation = pr; }
  else if (D.fx === "phoenix") { ctx.lineWidth = lw; ctx.lineCap = "round"; for (const sg of [-1, 1]) for (let k = 0; k < 4; k++) { const sw = Math.sin(t * .0011 + k) * .04, a = sg * (.1 + k * .07 + sw), r0 = pL * .15, r1 = pL * (.55 + k * .1); ctx.globalAlpha = ga * (.6 - k * .1); ctx.strokeStyle = k % 2 ? "rgba(255,210,120,1)" : "rgba(255,140,60,1)"; ctx.beginPath(); ctx.moveTo(r0, 0); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke(); } }
  else if (D.fx === "glitch") { const st = Math.floor(t / 170); ctx.fillStyle = "rgba(150,240,255,1)"; for (let k = 0; k < 5; k++) { const r = iaRnd(st * 13 + k * 7 + ni * 31); if (r < .25) continue; const x = iaRnd(st + k * 3 + ni) * pL * .9, y = (iaRnd(st * 2 + k + ni * 5) - .5) * L0 * .06; ctx.globalAlpha = ga * .75; ctx.fillRect(x, y, L0 * (.02 + r * .03), Math.max(1, L0 * .007)); } }
  else if (D.fx === "ghost") { ctx.lineWidth = lw; ctx.strokeStyle = "rgba(220,235,255,1)"; ctx.globalAlpha = ga * .25; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = i / 20 * pL * 1.5, y = Math.sin(i / 20 * 5 - t * .0009 + ni) * L0 * .015 * (i / 20); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  else if (D.fx === "astral") { for (let k = 0; k < 9; k++) { const ph = (t * .0002 + iaRnd(k + ni * 4)) % 1, x = pL * ph * 1.05, y = (iaRnd(k * 5 + ni) - .5) * L0 * .07, c = IA_PRISM[(k + ni) % IA_PRISM.length], r = L0 * .018; ctx.globalAlpha = ga * .85 * Math.sin(ph * Math.PI); ctx.drawImage(glowSprite(c), x - r * 1.6, y - r * .18, r * 3.2, r * .36); ctx.drawImage(glowSprite(c), x - r * .18, y - r * 1.6, r * .36, r * 3.2); } }
  else if (D.fx === "mimic") { ctx.strokeStyle = o.replace(",1)", ",.9)"); ctx.lineWidth = lw; for (let k = 0; k < 5; k++) { const ph = (t * .00024 + k / 5 + ni * .11) % 1, x = ph * pL * .9, r = L0 * .012; ctx.globalAlpha = ga * .7 * (1 - ph); ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; i ? ctx.lineTo(x + Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); } }
  ctx.globalAlpha = ga; }
/* ---------- the Preview Chamber: your own flagship with a thruster burning ---------- */
const iaAcc = () => { const f = playerFac(G.me); return "#" + (FLAG_GLOW[f] || 0x2aa6ff).toString(16).padStart(6, "0") + "@" + f + "^me"; };
function iaStage(cv, th, opt) { if (!cv || cv._ia === th) return; cv._ia = th; if (cv._raf) return; const acc = iaAcc(), stars = []; for (let i = 0; i < 70; i++) stars.push([iaRnd(i * 3.1), iaRnd(i * 7.7), .3 + iaRnd(i * 1.3) * .7]);
  const loop = () => { if (!cv.isConnected) { cv._raf = 0; return; } cv._raf = requestAnimationFrame(loop); const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = cv.getContext("2d"), t = performance.now(), D = IA_TH[cv._ia]; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * .5, H * .55, 0, W * .5, H * .55, Math.max(W, H) * .7); g.addColorStop(0, D ? `rgba(${D.o},.16)` : "rgba(90,140,255,.12)"); g.addColorStop(1, "rgba(3,6,14,0)"); ctx.fillStyle = "#03060e"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const [x, y, a] of stars) { ctx.globalAlpha = a * .6; ctx.fillStyle = "#cfe0ff"; ctx.fillRect(((x * W - t * .006 * a * dp) % W + W) % W, y * H, dp, dp); } ctx.globalAlpha = 1;
    const art = shipArtSoon("flagship", acc, "side"); if (!art) return; const L0 = Math.min(W * .34, H * .7), x = W * .6, y = H * .5 + Math.sin(t * .0007) * H * .012;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * .0005) * .01); ctx.drawImage(art, -L0, -L0 / 2, L0 * 2, L0); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .82 + .18 * Math.sin(t * .03);
    const thr = art.thr || [[-.92, -.045], [-.92, .03], [-.92, .075]], axA = art.ang != null ? art.ang : Math.PI, fli = .94 + .06 * Math.sin(t * .04);
    iaFlagPlume(ctx, thr, axA, L0, 1, fli, t, dp, false, cv._ia, `rgba(${(FLAG_GLOW[playerFac(G.me)] || 0x2aa6ff) >> 16},${(FLAG_GLOW[playerFac(G.me)] || 0x2aa6ff) >> 8 & 255},${(FLAG_GLOW[playerFac(G.me)] || 0x2aa6ff) & 255},1)`, opt && opt.foe || "255,120,90", 1.7); ctx.restore(); };
  cv._raf = requestAnimationFrame(loop); }
function iaMount() { document.querySelectorAll("canvas[data-ia]").forEach(cv => iaStage(cv, cv.dataset.ia === "-" ? null : cv.dataset.ia, { foe: cv.dataset.foe })); }
const iaRar = r => FS_TIER[r] || FS_TIER[4];
function iaSwatch(th) { const D = IA_TH[th]; if (!D) return `<span class="iasw" style="--o:120,140,170"></span>`; return `<span class="iasw" style="--o:${D.o}"><i></i></span>`; }
function iaBand() { try { const st = iaState(), n = st.items.filter(x => x.status === "owned").length, th = iaMyTh(); return `<button class="iaband" data-act="iaOpen">${iaSwatch(th)}<span><b>The Infinite Armory</b><small>${th ? `Thruster: ${esc(IA_TH[th].n)}` : n ? `${n} cosmetic${n > 1 ? "s" : ""} · none equipped` : "Thruster effects for your flagship · preview any of them"}</small></span><em>Open ›</em></button>`; } catch (e) { return ""; } }
function shArmory() { setTimeout(iaMount, 30); if (!sheet.iaInit) { sheet.iaInit = 1; iaSync(true); }
  const st = iaState(), on = iaOnline(), mine = st.items.filter(x => x.status === "owned" || x.status === "escrow"), eqId = st.eq && st.eq.thruster, eqIt = mine.find(x => x.id === eqId && x.status === "owned");
  const selDef = IA_TH[sheet.iaDef] ? sheet.iaDef : eqIt ? eqIt.def : mine[0] ? mine[0].def : "th_omega", selIt = mine.find(x => x.id === sheet.iaId && x.def === selDef) || mine.find(x => x.def === selDef && x.status === "owned") || mine.find(x => x.def === selDef), D = IA_TH[selDef], T = iaRar(D.rar);
  const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#7dffb0">Void Exchange · Cosmetics</div><h2>The Infinite Armory</h2><p class="note">Cosmetics change how your flagship looks, never how it fights. Each one is numbered and kept on the server, and can be traded on the Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const stage = `<div class="iastage"><canvas data-ia="${selDef}" aria-label="${esc(D.n)} on your flagship"></canvas><div class="iacap" style="--rc:${T[1]};--o:${D.o}"><small>${esc(T[0])} thruster${sheet.iaFrom ? ` · previewing a listing` : selIt ? ` · yours, #${selIt.serial}${selIt.minted ? ` of ${selIt.minted}` : ""}` : " · not yet yours"}</small><b>${esc(D.n)}</b><p>${esc(D.d)}</p><em>Found in: ${esc(D.src)}</em></div></div>`;
  let act = ""; if (selIt) { const isEq = selIt.id === eqId; if (selIt.status === "escrow") act = `<p class="note">Listed on the Exchange. It comes back if you cancel the listing or it ends.</p>`;
    else act = `<div class="iaacts">${isEq ? `<button class="btn ghost" data-act="iaEq" data-id="">Unequip</button>` : `<button class="btn amber" data-act="iaEq" data-id="${selIt.id}" ${on ? "" : "disabled"}>Equip on my flagship</button>`}${selIt.bound ? `<small class="note">Bound to your account</small>` : `<button class="btn ghost" data-act="iaSellOpen" data-id="${selIt.id}" ${on ? "" : "disabled"}>List on the Exchange</button>`}</div>${sheet.iaSell === selIt.id ? iaSellHTML(selIt) : ""}`;
    const pv = Array.isArray(selIt.pv) ? selIt.pv : []; if (pv.length) act += `<div class="iapv"><b>History of #${selIt.serial}</b>${pv.slice(-8).map(h => `<i>${h.k === "found" ? `Found by ${esc(h.to || "a commander")} in ${esc(IA_SRC[h.src] || h.src || "battle")}` : `${esc(h.from || "?")} → ${esc(h.to || "?")}${h.cr ? ` for ₵${fmt(+h.cr)}` : ""}`} · ${new Date(h.at || 0).toLocaleDateString()}</i>`).join("")}</div>`; }
  else act = `<p class="note">${sheet.iaFrom ? "This is how it would look on your flagship." : "You don't own this one yet."} ${on ? `Look for it on the Exchange, or win it from ${esc(D.src)}.` : "Sign in and play online to collect cosmetics."}</p>${on ? `<div class="iaacts"><button class="btn ghost" data-act="iaFind" data-def="${selDef}">Find it on the Exchange</button></div>` : ""}`;
  const cnt = {}; for (const it of mine) cnt[it.def] = (cnt[it.def] || 0) + 1;
  const grid = `<h2 class="sec">Thrusters <small>${Object.keys(cnt).length} of ${IA_ORDER.length} collected</small></h2><div class="iagrid">${IA_ORDER.map(k => { const Dk = IA_TH[k], Tk = iaRar(Dk.rar), own = cnt[k] || 0, isEq = eqIt && eqIt.def === k; return `<button class="iacard${selDef === k ? " on" : ""}${own ? "" : " dim"}" style="--rc:${Tk[1]}" data-act="iaSel" data-def="${k}">${iaSwatch(k)}<b>${esc(Dk.n)}</b><small>${isEq ? "Equipped" : own ? (own > 1 ? `${own} owned` : "Owned") : esc(Tk[0])}</small></button>`; }).join("")}</div>`;
  const dup = mine.filter(x => x.def === selDef); const copies = dup.length > 1 ? `<div class="iacopies">${dup.map(x => `<button class="${selIt && x.id === selIt.id ? "on" : ""}" data-act="iaPick" data-id="${x.id}">#${x.serial}${x.status === "escrow" ? " · listed" : x.id === eqId ? " · equipped" : ""}</button>`).join("")}</div>` : "";
  const day = st.day ? `<p class="note iaday">Finds today: ${st.day.finds || 0} of 3.</p>` : "";
  const later = `<div class="iasoon"><b>Coming to the Armory</b><p>Weapon colours and effects, hull finishes, planet skins and atmospheres, base themes, Commander outfits and companions. All previewable, all tradeable.</p></div>`;
  return head + stage + copies + act + grid + day + later; }
function iaSellHTML(it) { const b = XC.bal, fee = b ? b.fee : 5, pr = Math.round(+(sheet.iaPr || 0)); return `<div class="iasell"><label>Price (₵) <input class="minput" id="iaprice" type="number" min="10" value="${pr || ""}" placeholder="e.g. 2000"></label><label>Lasts <select class="minput" id="iahrs">${[[24, "1 day"], [72, "3 days"], [168, "7 days"]].map(([h, n]) => `<option value="${h}"${(+sheet.iaHr || 72) === h ? " selected" : ""}>${n}</option>`).join("")}</select></label><small class="note" id="iafee">${pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : "Set a price of at least ₵10."} The Exchange holds it until it sells, you cancel, or it ends.</small><button class="btn amber" data-act="iaList" data-id="${it.id}">List ${esc(iaName(it))}</button></div>`; }
document.addEventListener("input", e => { const el = e.target; if (!el || (el.id !== "iaprice" && el.id !== "iahrs") || !sheet || sheet.type !== "armory") return; sheet.iaPr = (document.getElementById("iaprice") || {}).value || ""; sheet.iaHr = +((document.getElementById("iahrs") || {}).value || 72);
  const pr = Math.round(+sheet.iaPr || 0), fee = XC.bal ? XC.bal.fee : 5, n = document.getElementById("iafee"); if (n) n.innerHTML = `${pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : "Set a price of at least ₵10."} The Exchange holds it until it sells, you cancel, or it ends.`; });
/* a find: the reveal, with the thruster already burning on your ship */
function iaReveal(it) { try { const D = IA_TH[it.def]; if (!D) return; const T = iaRar(D.rar), o = document.createElement("div"); o.className = "iarev"; o.style.setProperty("--rc", T[1]); o.style.setProperty("--o", D.o);
    o.innerHTML = `<div class="iarevin"><small>${esc(T[0])} thruster found${it.src && IA_SRC[it.src] ? ` · ${esc(IA_SRC[it.src])}` : ""}</small><b>${esc(D.n)}</b><em>#${it.serial}${it.minted ? ` of ${it.minted}` : ""}</em><canvas data-ia="${it.def}"></canvas><p>${esc(D.d)}</p><div><button class="btn amber" data-r="eq">Equip it now</button><button class="btn ghost" data-r="arm">Open the Armory</button><button class="btn ghost" data-r="x">Later</button></div></div>`;
    document.body.appendChild(o); iaMount(); requestAnimationFrame(() => o.classList.add("on"));
    o.addEventListener("click", ev => { const r = ev.target.closest("[data-r]"); if (!r && ev.target !== o) return; const k = r ? r.dataset.r : "x"; o.classList.remove("on"); setTimeout(() => o.remove(), 500); if (k === "eq") ACT.iaEq({ id: it.id }); else if (k === "arm") openSheet({ type: "armory", iaDef: it.def, iaId: it.id }); }); } catch (e) {} }
/* finds after a win: the server decides */
function iaSrcOf(rep) { if (!rep || rep.test || rep.winner !== "a" || !Array.isArray(rep.aUids) || !rep.aUids.includes(G.me)) return null; const ti = String(rep.title || "");
  if (rep.omega) return rep.omSeg && rep.omSeg[1] === 0 ? "omega" : null;
  if (rep.wb) { const seg = rep.wbSeg ? rep.wbSeg[0] - rep.wbSeg[1] : 0; if (!(seg > 0)) return null; return /^e(ic|fi|li|st|na|px)$/.test(rep.wb) ? "titan" : "wb"; }
  if (/Titan|Pantheon/.test(ti)) return "titan";
  if (rep.sbk) return rep.sbSeg && rep.sbSeg[0] - rep.sbSeg[1] > 0 ? "sb" : null;
  if (rep.mon && /^Hunt:|^Joint strike/.test(ti)) return "monster";
  if (/\bCube\b/.test(ti) && !/Omega|^Cube strike on|^DEMO|^Hive raid/.test(ti)) return "cube"; return null; }
async function iaRep(rep) { const src = iaSrcOf(rep); if (!src || !iaOnline() || !S) return; S.iaCd = S.iaCd && typeof S.iaCd === "object" ? S.iaCd : {}; if ((S.iaCd[src] || 0) > now()) return;
  const key = ("r" + src + (rep.id || rep.at || now()) + String(rep.title || "").slice(0, 20)).replace(/[^\w-]/g, "").slice(0, 70);
  try { const r = await window.udfXc.cosRoll(src, key); if (!r) return; if (r.v) iaSet(r.v); if (r.why === "cool" && r.next) S.iaCd[src] = new Date(r.next).getTime(); dirty();
    if (r.ok && r.got) { IA.justGot = r.got.id; setTimeout(() => iaReveal(r.got), 1400); S.log && S.log.unshift({ t: S.t, msg: `${iaName(r.got)} found in the fight with ${IA_SRC[src] || "the enemy"}.`, kind: "win" }); changed = true; } } catch (e) {} }
{ const a0 = addReport; addReport = function (rep) { const r = a0.apply(this, arguments); try { if (rep && !rep.test) setTimeout(() => iaRep(rep), 600); } catch (e) {} return r; }; }
/* the Exchange: cosmetics cards with a preview */
{ const c0 = xcCard; xcCard = function (item, extra, rar) { if (!item || item.kind !== "cos") return c0.apply(this, arguments); const D = IA_TH[item.def], T = iaRar(rar || item.t || (D && D.rar) || 4);
    return `<div class="xcard r${rar || item.t || 4}" style="--rc:${T[1]}"><span class="xci">${iaSwatch(D ? item.def : null)}</span><div class="xcm"><b style="color:${T[1]}">${esc(item.name || "Cosmetic")}</b><small>${esc(T[0])} thruster${item.minted ? ` · ${item.minted} in the galaxy` : ""}</small>${D ? `<button class="xcpv iapvb" data-act="iaPrev" data-def="${esc(item.def)}">Preview on my flagship</button>` : `<small class="note">Update the game to preview this one. It can't be bought until you can.</small>`}${extra || ""}</div></div>`; }; }
{ const s0 = armSetsHTML; armSetsHTML = function () { const h = s0.apply(this, arguments); try { return iaBand() + h; } catch (e) { return h; } }; }
{ const i0 = xcInbox; xcInbox = async function () { const r = await i0.apply(this, arguments); try { iaSync(true); } catch (e) {} return r; }; }
setTimeout(() => { try { Object.assign(ACT, {
  iaOpen: () => openSheet({ type: "armory" }),
  iaSel: d => { sheet.iaDef = d.def; sheet.iaId = null; sheet.iaFrom = 0; sheet.iaSell = null; renderSheet(); },
  iaPick: d => { const it = iaState().items.find(x => String(x.id) === String(d.id)); if (it) { sheet.iaId = it.id; sheet.iaDef = it.def; } renderSheet(); },
  iaPrev: d => { if (!IA_TH[d.def]) return; openSheet({ type: "armory", iaDef: d.def, iaFrom: 1, back: "xc" }); },
  iaFind: d => { XC.f = Object.assign(XC.f || {}, { cat: "cos", q: (IA_TH[d.def] || {}).n || "" }); openSheet({ type: "xc", tab: "market" }); setTimeout(() => { try { ACT.xcFind({}); } catch (e) {} }, 80); },
  iaEq: async d => { if (!iaOnline()) { toast("Sign in and play online to equip cosmetics.", "info"); return; } const id = d.id === "" || d.id == null ? null : +d.id; try { const r = await window.udfXc.cosEquip("thruster", id); if (r && r.v) { iaSet(r.v); toast(id ? `${iaName(r.v.items.find(x => x.id === id) || {})} equipped. Your flagship flies with it in battle and on the map.` : "Thruster unequipped.", id ? "win" : "info"); } else if (r && r.err) toast(r.err === "own" ? "That one isn't in your Armory right now." : "Couldn't equip that. Please try again.", "warn"); } catch (e) { toast("Couldn't reach the Armory. Please try again.", "warn"); } if (sheet && sheet.type === "armory") renderSheet(); },
  iaSellOpen: d => { sheet.iaSell = sheet.iaSell === +d.id ? null : +d.id; renderSheet(); },
  iaList: async d => { const id = +d.id, pr = Math.round(+(sheet.iaPr || 0)), hr = +(sheet.iaHr || 72); if (!(pr >= 10)) { toast("Set a price of at least ₵10.", "warn"); return; } try { const r = await window.udfXc.cosPost(id, pr, hr, xcKey()); if (r && r.ok) { if (r.v) iaSet(r.v); sheet.iaSell = null; toast(`Listed on the Exchange for ₵${fmt(pr)}.`, "win"); } else toast(`Listing refused (${r && r.err === "preview" ? "this one has no preview yet" : xcErr(r && r.err)}).`, "warn"); } catch (e) { toast("Couldn't reach the Exchange. Please try again.", "warn"); } renderSheet(); } });
  const cf0 = ACT.xcConf; if (cf0) ACT.xcConf = d => { try { const r = (XC.rows || []).find(x => String(x.id) === String(d.id)); if (r && r.item && r.item.kind === "cos" && !IA_TH[r.item.def]) { toast("Update the game to preview this cosmetic before buying it.", "warn"); return; } } catch (e) {} return cf0(d); };
  } catch (e) {} }, 100);
document.head.insertAdjacentHTML("beforeend", `<style>
.iaband{flex-shrink:0;display:flex;align-items:center;gap:12px;width:100%;margin:6px 0 4px;padding:10px 14px;border-radius:14px;border:1px solid rgba(125,255,176,.22);background:linear-gradient(100deg,rgba(125,255,176,.08),rgba(80,140,255,.05));color:inherit;font:inherit;text-align:left}
.iaband span:nth-child(2){flex:1;min-width:0;display:flex;flex-direction:column}.iaband b{font-size:13.5px}.iaband small{opacity:.72;font-size:11.5px}.iaband em{font-style:normal;font-size:12px;color:#7dffb0}
.iasw{flex-shrink:0;position:relative;display:inline-block;width:44px;height:26px;border-radius:13px;background:#060a12;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.iasw::before{content:"";position:absolute;left:4px;top:50%;width:34px;height:10px;margin-top:-5px;border-radius:6px;background:linear-gradient(90deg,#fff 0,rgba(var(--o),1) 22%,rgba(var(--o),.5) 60%,rgba(var(--o),0));filter:blur(1.5px)}
.iasw i{position:absolute;left:4px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#fff;filter:blur(1px)}
.iastage{flex-shrink:0;position:relative;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#03060e}
.iastage canvas{display:block;width:100%;height:min(48vw,280px)}
.iacap{display:flex;flex-direction:column;gap:2px;padding:10px 14px 12px;border-top:1px solid rgba(255,255,255,.06);background:linear-gradient(180deg,rgba(var(--o,120,140,170),.07),transparent)}
.iacap small{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--rc)}.iacap b{font:700 19px var(--f-display,system-ui)}.iacap p{margin:0;font-size:12px;opacity:.8;max-width:60ch}.iacap em{font-style:normal;font-size:11px;opacity:.6}
.iaacts{flex-shrink:0;display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}
.iacopies{flex-shrink:0;display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.iacopies button{padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:none;color:inherit;font:inherit;font-size:12px}.iacopies button.on{border-color:#7dffb0;color:#7dffb0}
.iasell{flex-shrink:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0;padding:12px;border-radius:14px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)}.iasell label{display:flex;flex-direction:column;gap:4px;font-size:12px;min-width:0}.iasell small,.iasell .btn{grid-column:1/-1}
.iapv{flex-shrink:0;display:flex;flex-direction:column;gap:2px;margin:8px 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.025)}.iapv b{font-size:12px;margin-bottom:2px}.iapv i{font-style:normal;font-size:11.5px;opacity:.75}
.iagrid{flex-shrink:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:4px 0}
.iacard{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 6px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02);color:inherit;font:inherit;text-align:center;min-width:0}
.iacard b{font-size:12px;line-height:1.2}.iacard small{font-size:10.5px;color:var(--rc);opacity:.9}.iacard.on{border-color:var(--rc);background:color-mix(in srgb,var(--rc) 10%,transparent)}.iacard.dim .iasw{opacity:.45;filter:grayscale(.5)}
.iaday{flex-shrink:0}.iasoon{flex-shrink:0;margin:10px 0 4px;padding:12px 14px;border-radius:14px;border:1px dashed rgba(255,255,255,.12)}.iasoon b{font-size:12.5px}.iasoon p{margin:4px 0 0;font-size:12px;opacity:.7}
.xcard .iapvb{margin-top:4px;align-self:flex-start}
.iarev{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:16px;background:rgba(2,4,10,.82);opacity:0;transition:opacity .5s ease}.iarev.on{opacity:1}
.iarevin{width:min(440px,100%);display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;padding:18px;border-radius:20px;border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:radial-gradient(90% 60% at 50% 40%,rgba(var(--o),.14),transparent 70%),#060a14}
.iarevin small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--rc)}.iarevin b{font:700 22px var(--f-display,system-ui)}.iarevin em{font-style:normal;font-size:12px;opacity:.6}
.iarevin canvas{width:100%;height:180px;border-radius:14px;margin:6px 0}.iarevin p{margin:0 0 8px;font-size:12.5px;opacity:.8}.iarevin div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1147")
