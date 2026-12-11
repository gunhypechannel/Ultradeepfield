"""v1105 hull finish signatures (owner: "we gave different auras effects to flagships for equipment and sets, can we do something like that?
... build it all"). Like the flagship gear sets, a finish now shows on the hull's surroundings, never in its stats:
* the four top finishes each get a signature, on the galaxy map and in battle, all of it slow:
  - Mimic Bioweave: a living mist drifts off the hull; in battle the hull takes on the colour of what it fires at.
  - Continuum Black Chrome: a red scan ring sweeps the hull; in battle red lock-on lines and brackets mark each target.
  - Carcinid Chitin: gold scale shards orbit the hull; in battle they close into a shell when it takes a hit.
  - Eternal Judgment: a halo wheel turns slowly behind the hull; in battle a judgment glyph lights under each target.
* every other finish glows softly in its own colour, on the map and in battle.
Other commanders see it (finishes already travel with fleets). Low-effects mode skips it all. GAME_V 1105."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1105;", s); assert k == 1

# ---------- the galaxy map: extra glow points that move with the fleet (the engine-glow batch grows a per-point mover) ----------
rep("const eng = sizedPoints(K.engT, Math.max(1, pts.length), true);",
    "try { hfxMap(pts, slots, k => shipGeo(K, k), FLEET_FIN); } catch (e) {} /* v1105 */\n  const eng = sizedPoints(K.engT, Math.max(1, pts.length), true);")
rep("pts.forEach(([s, x, y, z, sz, a, pc, slow], i) => {",
    "pts.forEach((P0, i) => { let [s, x, y, z, sz, a, pc, slow, mv] = P0; if (mv) [x, y, z, sz, a] = mv(t); /* v1105 */")

MAP = r'''
/* v1105 hull finish signatures on the galaxy map: glow points around up to three hulls of the fleet, moving slowly with it */
const HFX_PREM = { mimic: 1, continuum: 1, carcinid: 1, eternal: 1 };
const HFX_TXT = { mimic: "Signature: a living mist drifts off the hull, and in battle it takes on the colour of whatever it fires at.", continuum: "Signature: a red scan ring sweeps the hull, and in battle red lock-on lines mark each target.", carcinid: "Signature: gold scale shards orbit the hull, and close into a shell when it takes a hit.", eternal: "Signature: a halo wheel turns slowly behind the hull, and a judgment glyph lights under each target." };
function hfxMap(pts, slots, gk, spec) { const f = spec ? finSplit(spec)[0] : null; if (!f || !HULL_F[f] || !TH) return;
  let use = slots.filter(s => s.k !== "flagship").sort((a, b) => (b.big ? 1 : 0) - (a.big ? 1 : 0) || a.i - b.i).slice(0, MOBILE ? 2 : 3); if (!use.length) use = slots.slice(0, 1); /* a lone flagship wears it */
  for (const s of use) { const g = gk(s.k) || {}, len = g.len || 1, wid = g.wid || len * .5, add = (mv, c) => pts.push([s, 0, 0, 0, 0, 0, c, 1, mv]), ph = s.i * 1.7;
    if (f === "mimic") { for (let k = 0; k < 5; k++) { const c = new TH.Color(); add(t => { const p = (t * .00016 + k / 5 + ph) % 1; c.setHSL((.47 + .1 * Math.sin(t * .00025 + k)) % 1, .75, .55); return [Math.sin(k * 2.1 + t * .0004) * wid * .35, Math.cos(k * 1.7 + t * .0003) * wid * .2, len * (.25 - p * 1.1), len * (.28 + p * .5), .3 * Math.sin(Math.PI * p)]; }, c); } }
    else if (f === "continuum") { const c = new TH.Color(0xff3a30); for (let k = 0; k < 8; k++) add(t => { const p = (t * .0002 + ph) % 1, a = k / 8 * TAU; return [Math.cos(a) * wid * .62, Math.sin(a) * wid * .45, len * (.5 - p), len * .07, .75 * Math.sin(Math.PI * p)]; }, c); }
    else if (f === "carcinid") { const c = new TH.Color(0xffc850); for (let k = 0; k < 6; k++) add(t => { const a = t * .00035 + k / 6 * TAU + ph; return [Math.cos(a) * len * .55, Math.sin(t * .0006 + k) * wid * .12, Math.sin(a) * len * .55, len * .1, .85 + .15 * Math.sin(t * .002 + k)]; }, c); }
    else if (f === "eternal") { const c = new TH.Color(0xffe6a0); add(t => [0, wid * .1, -len * .12, len * .95, .13 + .04 * Math.sin(t * .0012 + ph)], c);
      for (let k = 0; k < 12; k++) add(t => { const a = t * .0002 + k / 12 * TAU; return [Math.cos(a) * len * .42, wid * .1, Math.sin(a) * len * .42 - len * .12, len * (k % 3 ? .05 : .08), k % 3 ? .7 : 1]; }, c); } /* a flat halo, read from above */
    else { const c = new TH.Color(HULL_F[f].col); add(t => [0, 0, 0, len * .9, .1 + .05 * Math.sin(t * .0012 + ph)], c); } } }
/* v1105 in battle: which finish each squadron wears (baked once per battle), when a premium one last fired, and the two drawing passes */
function hfxFin(b, i) { const H = b.hfx || (b.hfx = []); if (H[i] !== undefined) return H[i]; let f = null;
  try { const q = b.Q[i]; if (q && SH[q.k] && !MON[q.k] && !BOSSK[q.k]) { const m = /~h([a-z.]+)/.exec(hullAccK(q.k, q.acc || b.acc[q.side])); f = m ? finSplit(m[1])[0] : null; } } catch (e) {} return H[i] = f; }
function hfxFire(b, v, t) { try { if (!v || v.s == null || v.e == null || v.e < 0) return; const f = hfxFin(b, v.s); if (!f || !HFX_PREM[f] || f === "carcinid") return; const F = b.hfF || (b.hfF = {}), o = F[v.s]; if (o && t - o.t < 1100) return; F[v.s] = { t, e: v.e }; } catch (e) {} }
function hfxUnder(ctx, b, i, cx, cy, L, face, t, busy, d) { const f = hfxFin(b, i); if (!f) return; ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (!HFX_PREM[f]) { ctx.globalAlpha = .16 + .05 * Math.sin(t * .0012 + i); ctx.drawImage(glowSprite(HULL_F[f].col), cx - L * .8, cy - L * .35, L * 1.6, L * .7); }
  else if (f === "eternal") { const hx = cx - face * L * .08, hy = cy - L * .04, R = L * .36, rot = t * .00012 + i; ctx.globalAlpha = .2 + .05 * Math.sin(t * .0011 + i); ctx.drawImage(glowSprite("rgba(255,214,120,1)"), hx - R * 1.35, hy - R * 1.35, R * 2.7, R * 2.7);
    ctx.strokeStyle = "rgba(255,218,130,1)"; ctx.lineWidth = 2 * d; ctx.globalAlpha = .5; ctx.beginPath(); ctx.arc(hx, hy, R, 0, TAU); ctx.stroke(); ctx.lineWidth = 1.2 * d; ctx.globalAlpha = .3; ctx.beginPath(); ctx.arc(hx, hy, R * .8, 0, TAU); ctx.stroke();
    ctx.lineWidth = 1.6 * d; ctx.globalAlpha = .55; ctx.beginPath(); for (let k = 0; k < 12; k++) { const a = rot + k / 12 * TAU, r0 = R * (k % 3 ? .86 : .8); ctx.moveTo(hx + Math.cos(a) * r0, hy + Math.sin(a) * r0); ctx.lineTo(hx + Math.cos(a) * R * .98, hy + Math.sin(a) * R * .98); } ctx.stroke(); }
  else if (f === "mimic" && !busy) { const C = ["rgba(90,255,220,1)", "rgba(170,120,255,1)", "rgba(120,200,255,1)", "rgba(90,255,220,1)"];
    for (let k = 0; k < 4; k++) { const p = (t * .00018 + k / 4 + i * .21) % 1, r = L * (.18 + p * .3), x = cx - face * L * (.1 + p * .7), y = cy + Math.sin(k * 2 + t * .0005) * L * .08 - p * L * .05; ctx.globalAlpha = .26 * Math.sin(Math.PI * p); ctx.drawImage(glowSprite(C[k]), x - r, y - r * .6, r * 2, r * 1.2); } }
  ctx.restore(); }
function hfxOver(ctx, b, i, cx, cy, L, face, t, T, busy, d, scr) { const f = hfxFin(b, i); if (!f || !HFX_PREM[f]) return; ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (f === "continuum") { const p = (t * .0003 + i * .13) % 1, x = cx + face * L * (.45 - p * .9), h = L * .2; const sa = Math.sin(Math.PI * p); ctx.globalAlpha = .35 * sa; ctx.drawImage(glowSprite("rgba(255,50,40,1)"), x - L * .07, cy - h * 1.1, L * .14, h * 2.2); ctx.strokeStyle = "rgba(255,90,70,1)"; ctx.lineWidth = 1.8 * d; ctx.globalAlpha = .75 * sa; ctx.beginPath(); ctx.moveTo(x, cy - h); ctx.lineTo(x, cy + h); ctx.stroke(); }
  if (f === "carcinid" && (!busy || i % 2 === 0)) { const hs = Math.max(b.hullHit[i] != null ? b.hullHit[i] : -9, b.shHit[i] != null ? b.shHit[i] : -9), cl = clamp(1 - (T - hs) / .6, 0, 1), rx = L * (.62 - .28 * cl), ry = L * (.22 - .08 * cl), sz = L * .075;
    ctx.fillStyle = "rgba(255,205,110,1)"; for (let k = 0; k < 5; k++) { const a = t * .00042 + k * TAU / 5 + i, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; ctx.globalAlpha = (.25 + .2 * cl) * (.75 + .25 * Math.sin(a)); ctx.drawImage(glowSprite("rgba(255,190,80,1)"), x - sz * 1.6, y - sz * 1.6, sz * 3.2, sz * 3.2); ctx.globalAlpha = (.65 + .3 * cl) * (.75 + .25 * Math.sin(a)); ctx.save(); ctx.translate(x, y); ctx.rotate(a * .5); ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * .55, 0); ctx.lineTo(0, sz); ctx.lineTo(-sz * .55, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (cl > 0) { ctx.strokeStyle = "rgba(255,205,110,1)"; ctx.lineWidth = 2 * d; ctx.globalAlpha = .55 * cl; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 1.05, ry * 1.35, 0, 0, TAU); ctx.stroke(); } }
  const o = b.hfF && b.hfF[i], age = o ? t - o.t : 1e9, tg = o ? scr[o.e] : null;
  if (o && age >= 0) {
    if (f === "mimic" && age < 900 && b.Q[o.e]) { const k = 1 - age / 900, gc = (SIDE_COL[b.Q[o.e].side] || {}).glow || "255,255,255"; ctx.globalAlpha = .38 * k; ctx.drawImage(glowSprite(`rgba(${gc},1)`), cx - L * .75, cy - L * .3, L * 1.5, L * .6); ctx.globalAlpha = .22 * k; ctx.drawImage(glowSprite(`rgba(${gc},1)`), cx - L * 1.1, cy - L * .45, L * 2.2, L * .9); }
    if (f === "continuum" && tg) { if (age < 500) { ctx.strokeStyle = "rgba(255,70,55,1)"; ctx.lineWidth = 1.3 * d; ctx.globalAlpha = .75 * (1 - age / 500); ctx.beginPath(); for (const oy of [-.04, .04]) { ctx.moveTo(cx + face * L * .3, cy + oy * L); ctx.lineTo(tg.x, tg.y); } ctx.stroke(); }
      if (age < 800) { const r = 14 * d * Math.max(.7, tg.s || 1) * (1.3 - .3 * Math.min(1, age / 250)), q = r * .45; ctx.globalAlpha = .3 * (1 - age / 800); ctx.drawImage(glowSprite("rgba(255,50,40,1)"), tg.x - r * 1.2, tg.y - r * 1.2, r * 2.4, r * 2.4); ctx.strokeStyle = "rgba(255,80,65,1)"; ctx.lineWidth = 2 * d; ctx.globalAlpha = .95 * (1 - age / 800); ctx.beginPath();
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.moveTo(tg.x + sx * r, tg.y + sy * r - sy * q); ctx.lineTo(tg.x + sx * r, tg.y + sy * r); ctx.lineTo(tg.x + sx * r - sx * q, tg.y + sy * r); } ctx.stroke(); } }
    if (f === "eternal" && tg && age < 1300) { const k = Math.min(1, age / 200) * (1 - Math.max(0, age - 500) / 800), rx = 34 * d * Math.max(.7, tg.s || 1), ry = rx * .32, gy = tg.y + rx * .35, rot = t * .0006;
      ctx.globalAlpha = .32 * k; ctx.drawImage(glowSprite("rgba(255,214,120,1)"), tg.x - rx * 1.2, gy - ry * 1.4, rx * 2.4, ry * 2.8); ctx.strokeStyle = "rgba(255,226,150,1)"; ctx.lineWidth = 2 * d; ctx.globalAlpha = .8 * k; ctx.beginPath(); ctx.ellipse(tg.x, gy, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = .3 * k; ctx.beginPath(); ctx.ellipse(tg.x, gy, rx * .7, ry * .7, 0, 0, TAU); ctx.stroke();
      ctx.fillStyle = "rgba(255,240,200,1)"; ctx.globalAlpha = .9 * k; for (let j = 0; j < 6; j++) { const a = rot + j / 6 * TAU, x = tg.x + Math.cos(a) * rx * .85, y = gy + Math.sin(a) * ry * .85; ctx.fillRect(x - 1.8 * d, y - 1.8 * d, 3.6 * d, 3.6 * d); } } }
  ctx.restore(); }
function drawBattle(t) {'''
rep("function drawBattle(t) {", MAP.lstrip("\n"))

# ---------- battle hooks ----------
rep("spawnVolley(b, b.R.vols[b.vi++])", "{ const v105 = b.R.vols[b.vi++]; spawnVolley(b, v105); if (!lo) hfxFire(b, v105, t); }")
rep("let acc3 = null, acc3b = null, w3 = 0; for (let j = vc - 1;",
    "if (!lo && !dying) try { hfxUnder(ctx, b, i, cx, cy, L, face, t, busy, d); } catch (e) {} /* v1105 */\n      let acc3 = null, acc3b = null, w3 = 0; for (let j = vc - 1;")
rep("ctx.restore(); if (dying) ctx.restore(); }",
    "ctx.restore(); if (dying) ctx.restore(); }\n      if (!lo && !dying) try { hfxOver(ctx, b, i, cx, cy, L, face, t, T, busy, d, scr); } catch (e) {} /* v1105 */")

# ---------- the picker says what the finish does ----------
rep("+ `</div>${ok ? hullTrimRow(k, ok) : \"\"}",
    "+ `</div>${ok ? `<p class=\"hfx105\" style=\"margin:6px 2px 2px;font-size:12px;line-height:1.35;color:#e8d9a8\">✦ ${HFX_TXT[ok] || \"Glows softly in its own colour on the galaxy map and in battle.\"}</p>` : \"\"}${ok ? hullTrimRow(k, ok) : \"\"}")
open(p, "w", encoding="utf-8").write(s); print("ok v1105")
