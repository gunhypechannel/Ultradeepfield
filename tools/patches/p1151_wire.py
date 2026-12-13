"""v1151 THE INFINITE ARMORY, part two: weapons, in the owner's Void Exchange 3.0 wording (owner: "build all the rest", then the directive).
* Firing effects (3.2): Quantum Fracture, Celestial Judgment, Omega Disruption, Neural Execution, Abyssal Collapse, Event Horizon,
  Firstborn Radiance, Phantom Barrage, Ruby Nova, Diamond Lance, each drawn on your flagship's shots in battle (trail, head, firing and impact).
* Weapon colours (3.1): Red, Blue, Green, Purple, Gold, White, Cyan, Orange, Pink, Black-violet, Dual Gradient, Spectral.
* Effect mixing (3.4): one firing effect and one weapon colour can be worn together; the Preview Chamber fires the combination.
  Colours and effects never change damage (they only touch drawing).
* The ten thrusters now follow the directive's descriptions (2.2), with new drawing for Omega's orbiting fragments, Crimson's neural pulses
  and black-chrome rings, Firstborn's gold rings with blue starlight, and Mimic's slow shift between energy states.
* Server items for all of it (cos_v2.sql): finds from monsters, Cubes, World Bosses, Super Bosses, Titans and the Omega Cube; serials,
  escrow, trading. The Armory has three families: Thrusters, Firing effects, Weapon colours.
* Thruster plumes read better at battle size (a soft colour halo, larger effect details).
GAME_V 1151."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1151;", s); assert k == 1

# flagship shots and muzzle flashes in the weapon's colour, with its style
rep('eqId = st.eq && st.eq.thruster, eqIt', 'eqId = st.eq && st.eq[iaSlot(IA_TH[sheet.iaDef] ? sheet.iaDef : "th_omega")], eqIt')
rep('${esc(T[0])} thruster${item.minted', '${esc(T[0])} ${iaFamLbl(item.def)}${item.minted')
rep('${esc(T[0])} thruster found', '${esc(T[0])} ${iaFamLbl(it.def)} found')
rep("rgba: e.rgba, hit: 0", "rgba: iaWpCol(e, sd), hit: 0, wp: iaWpOf(e.u)")
rep("ctx.drawImage(starSprite(e.rgba), m.x - mr, m.y - mr, mr * 2, mr * 2);", "ctx.drawImage(starSprite(iaMuzCol(e)), m.x - mr, m.y - mr, mr * 2, mr * 2);")
rep("ctx.strokeStyle = \"#ffffff\"; ctx.globalAlpha = .95; ctx.lineWidth = .95 * d; ctx.stroke(); }\n  if (!lo) for (const sd of [\"a\", \"d\"])",
    "ctx.strokeStyle = \"#ffffff\"; ctx.globalAlpha = .95; ctx.lineWidth = .95 * d; ctx.stroke(); }\n  if (!lo) try { iaShotFx(ctx, b, scr, t, d); } catch (e) {}\n  if (!lo) for (const sd of [\"a\", \"d\"])")

JS = r'''
/* ---------- v1151 the Armory's weapon effects ---------- */
/* the owner's Void Exchange 3.0 directive, part 3.2: the ten rare firing effects */
const IA_WP = {
  wf_quantum: { fam: "wpn", n: "Quantum Fracture", rar: 6, o: "150,215,255", c: "rgba(240,250,255,1)", fx: "crack", src: "Cube battles", d: "Projectiles leave brief crystalline dimensional cracks." },
  wf_judgment: { fam: "wpn", n: "Celestial Judgment", rar: 7, o: "170,215,255", c: "rgba(255,248,225,1)", fx: "judg", src: "Titans", d: "Golden rings briefly surround the firing cannon before a blue-white blast." },
  wf_omega: { fam: "wpn", n: "Omega Disruption", rar: 7, o: "70,255,120", c: "rgba(215,255,225,1)", fx: "cube", src: "The Omega Cube", d: "Green geometric energy pulses with Cube-shaped particles." },
  wf_neural: { fam: "wpn", n: "Neural Execution", rar: 6, o: "255,50,70", c: "rgba(255,215,215,1)", fx: "arc", src: "Super Bosses", d: "Controlled crimson arcs connecting designated impact points." },
  wf_abyss: { fam: "wpn", n: "Abyssal Collapse", rar: 5, o: "40,215,210", c: "rgba(215,255,250,1)", fx: "ripple", src: "World Bosses and monster hunts", d: "Turquoise plasma ripples outward at impact." },
  wf_horizon: { fam: "wpn", n: "Event Horizon", rar: 7, o: "185,160,255", c: "rgba(250,245,255,1)", fx: "lens", src: "World Bosses and the Omega Cube", d: "A ring of bent light around each projectile, like a tiny event horizon." },
  wf_firstborn: { fam: "wpn", n: "Firstborn Radiance", rar: 7, o: "255,228,160", c: "rgba(255,255,255,1)", fx: "halo", src: "Titans", d: "White-gold energy with ancient geometric halos." },
  wf_phantom: { fam: "wpn", n: "Phantom Barrage", rar: 4, o: "140,190,255", c: "rgba(235,245,255,1)", fx: "phantom", src: "Cube battles and monster hunts", d: "Spectral projectiles leaving faint blue trails." },
  wf_ruby: { fam: "wpn", n: "Ruby Nova", rar: 5, o: "220,30,60", c: "rgba(255,200,210,1)", fx: "ruby", src: "Super Bosses and World Bosses", d: "Deep-red beams with gemstone-like refraction." },
  wf_diamond: { fam: "wpn", n: "Diamond Lance", rar: 6, o: "235,245,255", c: "rgba(255,255,255,1)", fx: "diamond", src: "Titans and Super Bosses", d: "Bright refractive energy with controlled prismatic highlights." } };
/* part 3.1: weapon colours (a colour and a firing effect can be worn together) */
const IA_WC = {
  wc_red: ["Red", "255,60,60"], wc_blue: ["Blue", "70,130,255"], wc_green: ["Green", "70,240,110"], wc_purple: ["Purple", "170,90,255"], wc_gold: ["Gold", "255,200,70"], wc_white: ["White", "240,245,255"],
  wc_cyan: ["Cyan", "60,230,255"], wc_orange: ["Orange", "255,140,40"], wc_pink: ["Pink", "255,110,200"], wc_voidviolet: ["Black-violet", "110,40,190"], wc_dual: ["Dual Gradient", "255,90,170", "80,200,255"], wc_spectral: ["Spectral", "255,255,255"] };
const IA_WCR = { wc_red: 2, wc_blue: 2, wc_green: 2, wc_purple: 3, wc_gold: 3, wc_white: 3, wc_cyan: 2, wc_orange: 2, wc_pink: 3, wc_voidviolet: 4, wc_dual: 5, wc_spectral: 6 };
for (const k in IA_WC) IA_WP[k] = { fam: "wcol", n: IA_WC[k][0] + " Weapon Colour", rar: IA_WCR[k], o: IA_WC[k][1], o2: IA_WC[k][2], c: "rgba(255,255,255,1)", fx: k === "wc_spectral" ? "spec" : k === "wc_dual" ? "dual" : "solid", src: IA_WCR[k] <= 3 ? "Monster hunts and Cube battles" : "World Bosses, Super Bosses and Titans", d: k === "wc_spectral" ? "Shots cycle through the spectrum." : k === "wc_dual" ? "Shots alternate between two colours." : `Your flagship's shots in ${IA_WC[k][0].toLowerCase()}.` };
/* the directive's own wording for the ten thrusters (2.2) */
Object.assign(IA_TH.th_celestial, { n: "Celestial Chain Drive", o: "90,150,255", c: "rgba(225,240,255,1)", mc: 0x5a96ff, mc2: 0xe1f0ff, d: "Blue cosmic flames with delicate glowing gold chain particles flowing behind the ship." });
Object.assign(IA_TH.th_omega, { n: "Omega Singularity Thrusters", fx: "frag", d: "Intense emerald-green Cube energy with geometric fragments orbiting each exhaust." });
Object.assign(IA_TH.th_crimson, { n: "Crimson Resurrection Engines", fx: "neural", d: "Deep red neural energy pulses with black-chrome exhaust rings." });
Object.assign(IA_TH.th_abyssal, { n: "Abyssal Current Engines", o: "40,220,205", d: "Turquoise bioluminescent plasma that ripples like ocean currents." });
Object.assign(IA_TH.th_voidfire, { n: "Voidfire Thrusters", o: "120,40,200", d: "Black-violet flame with purple edge illumination." });
Object.assign(IA_TH.th_phoenix, { n: "Stellar Phoenix Engines", d: "Golden-orange energy wings that flare during acceleration." });
Object.assign(IA_TH.th_quantum, { n: "Quantum Fracture Drive", o: "170,215,255", c: "rgba(245,250,255,1)", mc: 0xaad7ff, d: "Blue-white exhaust with refractive crystalline distortions." });
Object.assign(IA_TH.th_ghost, { n: "Ghostwake Engines", d: "Translucent spectral exhaust resembling drifting cosmic mist." });
Object.assign(IA_TH.th_firstborn, { n: "Firstborn Astral Drive", o: "120,170,255", c: "rgba(240,246,255,1)", mc: 0x78aaff, fx: "rings", d: "Ornate gold energy rings and controlled blue starlight." });
Object.assign(IA_TH.th_mimic, { n: "Mimic Adaptive Engines", fx: "states", d: "Shifts slowly between approved energy states: emerald, violet, gold and blue." });
Object.assign(IA_TH, IA_WP);
const IA_WORDER = ["wf_omega", "wf_judgment", "wf_horizon", "wf_firstborn", "wf_neural", "wf_quantum", "wf_diamond", "wf_ruby", "wf_abyss", "wf_phantom"], IA_CORDER = Object.keys(IA_WC);
const iaFamOf = def => (IA_TH[def] && IA_TH[def].fam) || "thruster";
const iaSlot = def => iaFamOf(def);
const iaFamLbl = def => ({ thruster: "thruster", wpn: "firing effect", wcol: "weapon colour", warp: "arrival effect" })[iaFamOf(def)] || "cosmetic";
/* other commanders' looks: thruster, firing effect and weapon colour from one ask */
iaThOf = function (u) { const c = iaLk(u); return c ? c.th : null; };
function iaWpOf(u) { if (!u) return null; const c = iaLk(u); return c ? c.wp : null; }
function iaWcOf(u) { if (!u) return null; const c = iaLk(u); return c ? c.wc : null; }
function iaLk(u) { if (!u) return null; if (u === G.me) return { th: iaMyTh(), wp: iaMySlot("wpn"), wc: iaMySlot("wcol") }; const c = IA.lk[u]; if ((!c || now() - c.at > 600000) && iaOnline() && !IA.lkQ[u] && typeof u === "string" && /^[0-9a-f-]{36}$/.test(u)) { IA.lkQ[u] = 1;
    window.udfXc.cosLook(u).then(r => { const g = k => r && r[k] && IA_TH[r[k].def] ? r[k].def : null; IA.lk[u] = { at: now(), th: g("thruster"), wp: g("wpn"), wc: g("wcol"), wa: g("warp") }; }).catch(() => { IA.lk[u] = { at: now(), th: null, wp: null, wc: null }; }).finally(() => { IA.lkQ[u] = 0; }); }
  return c || null; }
function iaMySlot(sl) { const st = iaState(), id = st.eq && st.eq[sl]; if (!id) return null; const it = st.items.find(x => x.id === id && x.status === "owned"); return it && IA_TH[it.def] && iaFamOf(it.def) === sl ? it.def : null; }
const iaMyWp = () => iaMySlot("wpn");
const IA_PRC = ["rgba(255,110,140,1)", "rgba(255,200,100,1)", "rgba(140,255,150,1)", "rgba(100,210,255,1)", "rgba(180,140,255,1)", "rgba(255,140,235,1)"];
/* a shot's colour: the weapon colour if one is worn, else the firing effect's own, else the faction's */
function iaShotCol(wp, wc, n) { const C = wc && IA_TH[wc]; if (C) { if (C.fx === "spec") return IA_PRC[n % IA_PRC.length]; if (C.fx === "dual") return `rgba(${n % 2 ? C.o2 : C.o},1)`; return `rgba(${C.o},1)`; } const D = wp && IA_TH[wp]; return D ? `rgba(${D.o},1)` : null; }
function iaWpCol(e, sd) { if (!e) return "#fff"; const wp = iaWpOf(e.u), wc = iaWcOf(e.u); if (!wp && !wc) return e.rgba; IA.shn = (IA.shn || 0) + 1; return iaShotCol(wp, wc, IA.shn) || e.rgba; }
function iaMuzCol(e) { const wp = iaWpOf(e.u), wc = iaWcOf(e.u); return (wp || wc) && iaShotCol(wp, wc, 0) || e.rgba; }
/* the firing effect on each shot in flight */
function iaShotFx(ctx, b, scr, t, d) { const L = b.fgS; if (!L || !L.length) return; ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (const o of L) { if (!o.wp || !IA_TH[o.wp]) continue; const s = scr[o.i]; if (!s || t < o.t) continue; const D = IA_TH[o.wp], k = (t - o.t) / o.life, tx = s.x + o.ox, ty = s.y + o.oy, dx = tx - o.x, dy = ty - o.y, Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln, hx = o.x + dx * k, hy = o.y + dy * k;
    iaShotOne(ctx, D, hx, hy, ux, uy, d, o.t, o.rgba, k, o.x, o.y, tx, ty); }
  ctx.restore(); }
function iaPoly(ctx, x, y, r, n, a) { ctx.beginPath(); for (let i = 0; i <= n; i++) { const q = a + i / n * Math.PI * 2; i ? ctx.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r) : ctx.moveTo(x + Math.cos(q) * r, y + Math.sin(q) * r); } }
function iaShotOne(ctx, D, hx, hy, ux, uy, d, seed, col, k, ox, oy, tx, ty) { const r = 5 * d, c = col || `rgba(${D.o},1)`, px = -uy, py = ux, imp = k > .84 ? (k - .84) / .16 : -1, lw = Math.max(.8, 1.2 * d);
  ctx.globalAlpha = .85; ctx.drawImage(glowSprite(c), hx - r * 1.6, hy - r * 1.6, r * 3.2, r * 3.2); ctx.lineWidth = lw; ctx.strokeStyle = c;
  if (D.fx === "crack") { for (let j = 1; j <= 3; j++) { const bx = hx - ux * j * 9 * d, by = hy - uy * j * 9 * d, s2 = (iaRnd(seed + j) - .5) * 2; ctx.globalAlpha = .7 - j * .18; ctx.strokeStyle = "rgba(220,240,255,1)"; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + px * 5 * d * s2 + ux * 2 * d, by + py * 5 * d * s2 + uy * 2 * d); ctx.lineTo(bx + px * 8 * d * s2 - ux * 2 * d, by + py * 8 * d * s2 - uy * 2 * d); ctx.stroke(); } }
  else if (D.fx === "judg") { if (k < .22 && ox != null) { const q = k / .22; ctx.globalAlpha = .8 * (1 - q); ctx.strokeStyle = "rgba(255,210,110,1)"; for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.ellipse(ox, oy, (5 + j * 4 + q * 3) * d, (2.5 + j * 2) * d, Math.atan2(uy, ux) + Math.PI / 2, 0, Math.PI * 2); ctx.stroke(); } } ctx.globalAlpha = .9; ctx.drawImage(glowSprite("rgba(200,230,255,1)"), hx - r, hy - r, r * 2, r * 2); }
  else if (D.fx === "cube") { for (let j = 0; j < 3; j++) { const a = seed * .002 + j * 2.1 + k * 6, bx = hx - ux * (5 + j * 6) * d + px * Math.cos(a) * 4 * d, by = hy - uy * (5 + j * 6) * d + py * Math.cos(a) * 4 * d, z = 2.2 * d; ctx.globalAlpha = .8 - j * .2; ctx.strokeStyle = "rgba(120,255,160,1)"; ctx.strokeRect(bx - z, by - z, z * 2, z * 2); } }
  else if (D.fx === "arc") { if (imp >= 0 && tx != null) { ctx.globalAlpha = .8 * (1 - imp); ctx.strokeStyle = "rgba(255,80,90,1)"; ctx.beginPath(); let x = tx, y = ty; ctx.moveTo(x, y); for (let j = 1; j <= 4; j++) { x = tx + px * j * 6 * d + (iaRnd(seed + j) - .5) * 6 * d; y = ty + py * j * 6 * d + (iaRnd(seed + j * 3) - .5) * 6 * d; ctx.lineTo(x, y); } ctx.stroke(); } }
  else if (D.fx === "ripple") { if (imp >= 0 && tx != null) for (let j = 0; j < 2; j++) { ctx.globalAlpha = .7 * (1 - imp); ctx.strokeStyle = "rgba(80,240,230,1)"; ctx.beginPath(); ctx.arc(tx, ty, (3 + imp * 12 + j * 5) * d, 0, Math.PI * 2); ctx.stroke(); } }
  else if (D.fx === "lens") { const pr = ctx.globalCompositeOperation; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .65; ctx.fillStyle = "rgba(4,2,12,1)"; ctx.beginPath(); ctx.arc(hx, hy, 1.8 * d, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = pr; ctx.globalAlpha = .85; ctx.strokeStyle = "rgba(220,205,255,1)"; ctx.beginPath(); ctx.arc(hx, hy, 4.2 * d, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(hx, hy, 6.5 * d, 0, Math.PI * 2); ctx.stroke(); }
  else if (D.fx === "halo") { ctx.globalAlpha = .8; ctx.strokeStyle = "rgba(255,225,150,1)"; iaPoly(ctx, hx, hy, 4.5 * d, 6, seed * .001 + k * 2); ctx.stroke(); ctx.globalAlpha = .45; iaPoly(ctx, hx, hy, 7 * d, 3, -seed * .001 - k * 2); ctx.stroke(); }
  else if (D.fx === "phantom") { for (let j = 1; j <= 4; j++) { ctx.globalAlpha = .3 - j * .06; ctx.drawImage(glowSprite("rgba(150,200,255,1)"), hx - ux * j * 7 * d - r, hy - uy * j * 7 * d - r, r * 2, r * 2); } }
  else if (D.fx === "ruby") { ctx.globalAlpha = .8; ctx.fillStyle = "rgba(255,120,150,1)"; iaPoly(ctx, hx, hy, 3.2 * d, 4, Math.atan2(uy, ux)); ctx.fill(); for (const sg of [-1, 1]) { ctx.globalAlpha = .45; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - ux * 10 * d + px * sg * 3 * d, hy - uy * 10 * d + py * sg * 3 * d); ctx.stroke(); } }
  else if (D.fx === "diamond") { ctx.globalAlpha = .9; ctx.fillStyle = "rgba(255,255,255,1)"; iaPoly(ctx, hx, hy, 3 * d, 4, Math.atan2(uy, ux)); ctx.fill(); for (let j = 0; j < 3; j++) { ctx.globalAlpha = .55; ctx.strokeStyle = IA_PRC[(j * 2 + (seed | 0)) % IA_PRC.length]; ctx.beginPath(); ctx.moveTo(hx - ux * 3 * d, hy - uy * 3 * d); ctx.lineTo(hx - ux * (8 + j * 3) * d + px * (j - 1) * 3 * d, hy - uy * (8 + j * 3) * d + py * (j - 1) * 3 * d); ctx.stroke(); } }
  ctx.globalAlpha = 1; }
/* thrusters: the directive's effects not in part one */
{ const f0 = iaFx; iaFx = function (ctx, D, pL, L0, t, d, ni, foe) { const ga = ctx.globalAlpha, lw = Math.max(.7, L0 * .006);
    if (D.fx === "frag") { ctx.strokeStyle = "rgba(120,255,165,.95)"; ctx.lineWidth = lw; for (let k = 0; k < 4; k++) { const a = t * .0009 + k * Math.PI / 2 + ni, x = L0 * .02 + Math.cos(a) * L0 * .035, y = Math.sin(a) * L0 * .03, z = L0 * .008; ctx.globalAlpha = ga * .85; ctx.save(); ctx.translate(x, y); ctx.rotate(a * 1.5); ctx.strokeRect(-z, -z, z * 2, z * 2); ctx.restore(); }
      for (let k = 0; k < 5; k++) { const ph = (t * .0003 + k / 5 + ni * .2) % 1, x = ph * pL * .9, z = L0 * .006; ctx.globalAlpha = ga * .7 * (1 - ph); ctx.save(); ctx.translate(x, Math.sin(ph * 7 + k) * L0 * .02); ctx.rotate(ph * 4); ctx.strokeRect(-z, -z, z * 2, z * 2); ctx.restore(); } ctx.globalAlpha = ga; return; }
    if (D.fx === "neural") { for (let k = 0; k < 4; k++) { const ph = (t * .00045 + k / 4 + ni * .15) % 1; ctx.globalAlpha = ga * .9 * (1 - ph); ctx.drawImage(glowSprite("rgba(255,70,80,1)"), ph * pL * .9 - L0 * .025, -L0 * .02, L0 * .05, L0 * .04); }
      const pr = ctx.globalCompositeOperation; ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = "rgba(30,30,36,1)"; ctx.lineWidth = Math.max(1, L0 * .007); for (let k = 0; k < 3; k++) { const x = L0 * (.03 + k * .05); ctx.globalAlpha = ga * (.7 - k * .18); ctx.beginPath(); ctx.ellipse(x, 0, L0 * .006, L0 * (.03 - k * .005), 0, 0, Math.PI * 2); ctx.stroke(); } ctx.globalCompositeOperation = pr; ctx.globalAlpha = ga; return; }
    if (D.fx === "rings") { ctx.strokeStyle = "rgba(255,212,120,.95)"; ctx.lineWidth = lw; for (let k = 0; k < 4; k++) { const ph = (t * .00022 + k / 4 + ni * .1) % 1, x = ph * pL * .85; ctx.globalAlpha = ga * .85 * (1 - ph); ctx.beginPath(); ctx.ellipse(x, 0, L0 * .006, L0 * (.028 + ph * .012), 0, 0, Math.PI * 2); ctx.stroke(); }
      for (let k = 0; k < 6; k++) { const ph = (t * .00025 + iaRnd(k + ni * 7)) % 1, x = ph * pL, y = (iaRnd(k * 3 + ni) - .5) * L0 * .05, z = L0 * .012; ctx.globalAlpha = ga * .8 * Math.sin(ph * Math.PI); ctx.drawImage(glowSprite("rgba(150,200,255,1)"), x - z, y - z * .2, z * 2, z * .4); ctx.drawImage(glowSprite("rgba(150,200,255,1)"), x - z * .2, y - z, z * .4, z * 2); } ctx.globalAlpha = ga; return; }
    if (D.fx === "states") { const S4 = ["rgba(80,255,150,1)", "rgba(170,90,255,1)", "rgba(255,205,90,1)", "rgba(90,170,255,1)"], T = t / 5000, i = Math.floor(T) % 4, f = T - Math.floor(T), w = f > .8 ? (f - .8) / .2 : 0;
      for (const [cc, a] of [[S4[i], 1 - w], [S4[(i + 1) % 4], w]]) { if (a <= .01) continue; ctx.globalAlpha = ga * .75 * a; ctx.drawImage(glowSprite(cc), -pL * .05, -L0 * .07, pL * 1.02, L0 * .14); } return f0.apply(this, arguments); }
    return f0.apply(this, arguments); }; }
/* the Preview Chamber fires the weapon (a firing effect, or a colour on the plain shot, or both together) */
function iaPrevMix() { const fam = iaFamOf(sheet && sheet.iaDef), st = iaState(), myWp = iaMySlot("wpn"), myWc = iaMySlot("wcol"); return fam === "wcol" ? { wp: myWp, wc: sheet.iaDef } : { wp: sheet.iaDef, wc: myWc }; }
{ const st0 = iaStage; iaStage = function (cv, th, opt) { const fam = th && iaFamOf(th); if (!th || (fam !== "wpn" && fam !== "wcol")) return st0.apply(this, arguments); if (!cv || cv._ia === th) return; cv._ia = th; if (cv._raf) return; const acc = iaAcc(), stars = []; for (let i = 0; i < 70; i++) stars.push([iaRnd(i * 3.1), iaRnd(i * 7.7), .3 + iaRnd(i * 1.3) * .7]);
    const loop = () => { if (!cv.isConnected) { cv._raf = 0; return; } cv._raf = requestAnimationFrame(loop); const r = cv.getBoundingClientRect(); if (!r.width) return; const dp = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dp), H = Math.round(r.height * dp); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const ctx = cv.getContext("2d"), t = performance.now(), cur = cv._ia, f2 = iaFamOf(cur); if (!IA_TH[cur] || (f2 !== "wpn" && f2 !== "wcol")) return;
      const inRev = !!cv.closest(".iarev"), mix = inRev ? (f2 === "wcol" ? { wp: null, wc: cur } : { wp: cur, wc: null }) : (sheet && sheet.type === "armory" ? iaPrevMix() : (f2 === "wcol" ? { wp: null, wc: cur } : { wp: cur, wc: null })), D = mix.wp && IA_TH[mix.wp], base = IA_TH[cur];
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#03060e"; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(W * .6, H * .5, 0, W * .6, H * .5, Math.max(W, H) * .7); g.addColorStop(0, `rgba(${base.o},.12)`); g.addColorStop(1, "rgba(3,6,14,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (const [x, y, a] of stars) { ctx.globalAlpha = a * .6; ctx.fillStyle = "#cfe0ff"; ctx.fillRect(x * W, y * H, dp, dp); } ctx.globalAlpha = 1;
      const art = shipArtSoon("flagship", acc, "side"), L0 = Math.min(W * .22, H * .5), sx = W * .26, sy = H * .55 + Math.sin(t * .0007) * H * .01; if (art) ctx.drawImage(art, sx - L0, sy - L0 / 2, L0 * 2, L0);
      const tx = W * .86, ty = H * .45; ctx.globalAlpha = .5; ctx.drawImage(glowSprite("rgba(120,140,170,1)"), tx - 18 * dp, ty - 18 * dp, 36 * dp, 36 * dp); ctx.globalAlpha = 1;
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (let j = 0; j < 3; j++) { const per = 1500, n = Math.floor((t + j * per / 3) / per), ph = ((t + j * per / 3) % per) / per, k = Math.min(1, ph / .7), ox = sx + L0 * .85, oy = sy - L0 * .06 + (j - 1) * L0 * .05, ex = tx + (j - 1) * 6 * dp, ey = ty + (j - 1) * 5 * dp, dx = ex - ox, dy = ey - oy, Ln = Math.hypot(dx, dy), ux = dx / Ln, uy = dy / Ln, hx = ox + dx * k, hy = oy + dy * k;
        if (ph > .76) continue; const col = iaShotCol(mix.wp, mix.wc, n * 3 + j) || "rgba(255,90,110,1)";
        ctx.globalAlpha = .55; ctx.strokeStyle = col; ctx.lineWidth = 3.2 * dp; ctx.beginPath(); ctx.moveTo(hx - ux * 22 * dp, hy - uy * 22 * dp); ctx.lineTo(hx, hy); ctx.stroke(); ctx.globalAlpha = .95; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.1 * dp; ctx.stroke();
        if (D) iaShotOne(ctx, D, hx, hy, ux, uy, dp * 1.7, n * 977 + j, col, Math.min(1, ph / .76), ox, oy, ex, ey); else { ctx.globalAlpha = .85; ctx.drawImage(glowSprite(col), hx - 8 * dp, hy - 8 * dp, 16 * dp, 16 * dp); }
        if (k < .12) { ctx.globalAlpha = 1 - k / .12; ctx.drawImage(starSprite(col), ox - 9 * dp, oy - 9 * dp, 18 * dp, 18 * dp); } }
      ctx.restore(); };
    cv._raf = requestAnimationFrame(loop); }; }
/* a stage that switches family starts over with the right drawing */
{ const m0 = iaMount; iaMount = function () { document.querySelectorAll("canvas[data-ia]").forEach(cv => { const th = cv.dataset.ia === "-" ? null : cv.dataset.ia, sh = x => iaFamOf(x) === "thruster" ? "t" : "w"; if (cv._ia && th && sh(cv._ia) !== sh(th) && cv._raf) { cancelAnimationFrame(cv._raf); cv._raf = 0; cv._ia = null; } }); return m0.apply(this, arguments); }; }
function iaSwatchW(def) { const D = IA_TH[def]; if (!D) return iaSwatch0(null); const bg = D.fx === "spec" ? "linear-gradient(90deg,#ff6e8c,#ffc864,#8cff96,#64d2ff,#b48cff)" : D.fx === "dual" ? `linear-gradient(90deg,rgba(${D.o},1),rgba(${D.o2},1))` : ""; return `<span class="iasw iasww${D.fam === "wcol" ? " iaswc" : ""}" style="--o:${D.o}${bg ? `;--bg:${bg}` : ""}"><i></i></span>`; }
const iaSwatch0 = iaSwatch;
iaSwatch = function (th) { return th && iaFamOf(th) !== "thruster" ? iaSwatchW(th) : iaSwatch0.apply(this, arguments); };
/* the Armory with its three families */
const IA_FAMS = [["thruster", "Thrusters", () => IA_ORDER, "Thrusters"], ["wpn", "Firing effects", () => IA_WORDER, "Firing effects"], ["wcol", "Weapon colours", () => IA_CORDER, "Weapon colours"]];
{ const a0 = shArmory; shArmory = function () { const fam = IA_FAMS.some(f => f[0] === sheet.iaFam) ? sheet.iaFam : IA_TH[sheet.iaDef] ? iaFamOf(sheet.iaDef) : "thruster"; sheet.iaFam = fam;
    if (!(IA_TH[sheet.iaDef] && iaFamOf(sheet.iaDef) === fam)) { const st = iaState(), eq = st.items.find(x => x.id === (st.eq || {})[fam]); sheet.iaDef = eq ? eq.def : fam === "thruster" ? null : ((st.items.find(x => iaFamOf(x.def) === fam) || {}).def || IA_FAMS.find(f => f[0] === fam)[2]()[0]); }
    let h = a0.apply(this, arguments); const tabs = `<div class="segc iafam">${IA_FAMS.map(([k, n]) => `<button class="${fam === k ? "on" : ""}" data-act="iaFam" data-v="${k}">${n}</button>`).join("")}</div>`;
    h = h.replace('<div class="iastage">', tabs + '<div class="iastage">');
    if (fam !== "thruster") { const F = IA_FAMS.find(f => f[0] === fam), L = F[2](), st = iaState(), mine = st.items.filter(x => x.status === "owned" || x.status === "escrow"), cnt = {}; for (const it of mine) cnt[it.def] = (cnt[it.def] || 0) + 1; const eqIt = mine.find(x => x.id === (st.eq || {})[fam] && x.status === "owned");
      const grid = `<h2 class="sec">${F[3]} <small>${L.filter(k => cnt[k]).length} of ${L.length} collected</small></h2><div class="iagrid">${L.map(k => { const Dk = IA_TH[k], Tk = iaRar(Dk.rar), own = cnt[k] || 0; return `<button class="iacard${sheet.iaDef === k ? " on" : ""}${own ? "" : " dim"}" style="--rc:${Tk[1]}" data-act="iaSel" data-def="${k}">${iaSwatch(k)}<b>${esc(Dk.n.replace(" Weapon Colour", ""))}</b><small>${eqIt && eqIt.def === k ? "Equipped" : own ? (own > 1 ? `${own} owned` : "Owned") : esc(Tk[0])}</small></button>`; }).join("")}</div>`;
      const mixNote = `<p class="note iamix">${fam === "wpn" ? `Wear one firing effect and one weapon colour together. ${iaMySlot("wcol") ? `The preview shows it with your ${esc(IA_TH[iaMySlot("wcol")].n)}.` : ""}` : `Wear one weapon colour and one firing effect together. ${iaMySlot("wpn") ? `The preview shows it with your ${esc(IA_TH[iaMySlot("wpn")].n)}.` : ""}`} Colours and effects never change damage.</p>`;
      h = h.replace(/<h2 class="sec">Thrusters <small>[\s\S]*?<\/div>(?=<p class="note iaday">|<div class="iasoon">)/, (fam === "wpn" || fam === "wcol" ? mixNote : "") + grid).replace(/ thruster(?=[ ·<])/, " " + iaFamLbl(sheet.iaDef)).replace("Equip on my flagship", fam === "wpn" || fam === "wcol" ? "Equip on my flagship's guns" : "Equip on my flagship");
      h = h.replace("Weapon colours and effects, hull finishes,", "Hull finishes, ship attachments, shield effects,"); }
    else h = h.replace("Weapon colours and effects, hull finishes,", "Hull finishes, ship attachments, shield effects,");
    return h; }; }
setTimeout(() => { try { Object.assign(ACT, {
  iaFam: d => { sheet.iaFam = d.v; sheet.iaDef = null; sheet.iaId = null; sheet.iaSell = null; sheet.iaFrom = 0; renderSheet(); },
  iaEq: async d => { if (!iaOnline()) { toast("Sign in and play online to equip cosmetics.", "info"); return; } const id = d.id === "" || d.id == null ? null : +d.id, it = id ? iaState().items.find(x => x.id === id) : null, slot = it ? iaSlot(it.def) : iaSlot(sheet.iaDef);
    try { const r = await window.udfXc.cosEquip(slot, id); if (r && r.v) { iaSet(r.v); toast(id ? `${iaName(r.v.items.find(x => x.id === id) || {})} equipped. ${slot !== "thruster" ? "Your flagship's guns fire with it in battle." : "Your flagship flies with it in battle and on the map."}` : "Unequipped.", id ? "win" : "info"); } else if (r && r.err) toast(r.err === "own" ? "That one isn't in your Armory right now." : "Couldn't equip that. Please try again.", "warn"); } catch (e) { toast("Couldn't reach the Armory. Please try again.", "warn"); } if (sheet && sheet.type === "armory") renderSheet(); } }); } catch (e) {} }, 180);
document.head.insertAdjacentHTML("beforeend", `<style>
.iafam{flex-shrink:0;margin:2px 0 8px}
.iasww::before{left:3px;width:38px;height:3px;margin-top:-1.5px;border-radius:2px;background:linear-gradient(90deg,rgba(var(--o),0),rgba(var(--o),1) 60%,#fff);filter:blur(.6px);box-shadow:0 0 6px rgba(var(--o),.9)}
.iaswc::before{height:5px;margin-top:-2.5px;background:var(--bg,linear-gradient(90deg,rgba(var(--o),.2),rgba(var(--o),1)))}
.iamix{flex-shrink:0;margin:4px 0}
.iasww i{left:auto;right:4px;width:7px;height:7px;margin-top:-3.5px;background:#fff;box-shadow:0 0 8px rgba(var(--o),1)}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1151")
