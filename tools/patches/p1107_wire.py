"""v1107 the finale fights get their own arenas and bigger moments (owner: "amazing battle scenes ... build it all").
* Every season finale boss is fought in its own place, drawn behind the fleets (cached once, a few slow moving parts on top):
  - the Leviathan at the burning breach in the Architects' wall, embers rising;
  - the Brood Matriarch inside the Starhive's green membrane, spores drifting;
  - the Event Horizon Wyrm in the dark, a door rimmed in violet;
  - Aexion among fractured crystal, shards turning slowly;
  - Vaelthar before drifting ruins and a great wheel turning behind the field;
  - Khezaroth before the Gate and its seven seals;
  - Medusara in the stone galaxy, her gaze sweeping slowly across it.
  The same arena shows whenever that boss is fought, in or out of its finale.
* The killing blow in a finale replays in slow motion with a KILLING BLOW title; a hard hit on the boss sends a slow, faint ring out from it.
  No white flashes anywhere. Low-effects mode keeps only the still arena. GAME_V 1107."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1107;", s); assert k == 1

AR = r'''
/* ---------- v1107 finale arenas, the killing blow and the boss's shock rings ---------- */
function lvxArK(b) { if (b.lvxK !== undefined) return b.lvxK; const r = b.r || {}; let k = null; if (r.wb && FIN_EV[r.wb] && FIN_EV[r.wb].typ === "wb") k = r.wb; else if (r.sbk && FIN_EV[r.sbk] && FIN_EV[r.sbk].typ === "sb") k = r.sbk; return b.lvxK = k; }
function lvxArStatic(k, W, H, d) { const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"), R = rnd(hash("ar" + k) % 9973);
  const rg = (cx, cy, r, col) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); };
  if (k === "lev") { /* the wall: a band of dark hex plating across the far field, broken open, its torn edges burning */
    const y0 = H * .15, y1 = H * .47, gx = W * .58, gw = W * .16; x.fillStyle = "rgba(20,12,12,.86)"; x.beginPath(); x.moveTo(0, y0); x.lineTo(gx - gw * .5, y0 + H * .01);
    for (let i = 0; i <= 8; i++) { const f = i / 8; x.lineTo(gx - gw * (.5 - .2 * Math.sin(i * 2.3)) + (R() - .5) * W * .02, y0 + (y1 - y0) * f); } x.lineTo(0, y1); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(W, y0 - H * .02); x.lineTo(gx + gw * .5, y0 + H * .02); for (let i = 0; i <= 8; i++) { const f = i / 8; x.lineTo(gx + gw * (.5 - .2 * Math.cos(i * 1.9)) + (R() - .5) * W * .02, y0 + (y1 - y0) * f); } x.lineTo(W, y1 + H * .03); x.closePath(); x.fill();
    x.strokeStyle = "rgba(255,140,60,.16)"; x.lineWidth = d; for (let yy = y0; yy < y1; yy += 14 * d) { x.beginPath(); x.moveTo(0, yy); x.lineTo(gx - gw * .55, yy + 2); x.moveTo(gx + gw * .55, yy); x.lineTo(W, yy + 4); x.stroke(); }
    x.globalCompositeOperation = "lighter"; rg(gx, (y0 + y1) / 2, W * .24, "rgba(255,110,40,.34)"); rg(gx, (y0 + y1) / 2, W * .09, "rgba(255,190,110,.3)"); for (let i = 0; i < 14; i++) rg(gx + (Math.round(R()) ? 1 : -1) * gw * (.3 + R() * .3), y0 + R() * (y1 - y0), W * .035, "rgba(255,120,40,.4)"); x.globalCompositeOperation = "source-over"; x.strokeStyle = "rgba(255,150,70,.5)"; x.lineWidth = 2 * d; x.beginPath(); x.moveTo(0, y1); x.lineTo(gx - gw * .55, y1 - H * .01); x.moveTo(gx + gw * .55, y1 + H * .01); x.lineTo(W, y1 + H * .03); x.stroke(); }
  else if (k === "brd") { /* the Starhive: a living green membrane of cells */ x.globalCompositeOperation = "lighter"; rg(W * .6, H * .3, W * .7, "rgba(60,160,40,.20)");
    for (let i = 0; i < 46; i++) { const cx = R() * W, cy = R() * H * .8, r = W * (.025 + R() * .06); x.strokeStyle = `rgba(140,255,90,${.05 + R() * .07})`; x.lineWidth = (1 + R() * 1.5) * d; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.stroke(); if (R() < .3) rg(cx, cy, r * .8, "rgba(120,255,80,.06)"); }
    x.strokeStyle = "rgba(170,255,110,.07)"; x.lineWidth = 2 * d; for (let i = 0; i < 7; i++) { x.beginPath(); let px = R() * W, py = R() * H * .7; x.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (R() - .5) * W * .2; py += (R() - .3) * H * .12; x.lineTo(px, py); } x.stroke(); } }
  else if (k === "wym") { /* the dark: the light has died; a door at the back, rimmed in violet */ x.fillStyle = "rgba(0,0,4,.5)"; x.fillRect(0, 0, W, H);
    const dx = W * .62, dy = H * .3, dw = W * .14, dh = H * .34; x.fillStyle = "rgba(0,0,0,.85)"; x.beginPath(); x.moveTo(dx - dw / 2, dy + dh / 2); x.lineTo(dx - dw / 2, dy - dh * .2); x.quadraticCurveTo(dx, dy - dh * .75, dx + dw / 2, dy - dh * .2); x.lineTo(dx + dw / 2, dy + dh / 2); x.closePath(); x.fill();
    x.globalCompositeOperation = "lighter"; x.strokeStyle = "rgba(150,90,255,.35)"; x.lineWidth = 2 * d; x.stroke(); rg(dx, dy, W * .18, "rgba(110,60,220,.12)"); }
  else if (k === "aex") { /* fractured time: crystal cracks across space */ x.globalCompositeOperation = "lighter"; rg(W * .55, H * .35, W * .6, "rgba(80,200,255,.14)");
    for (let i = 0; i < 9; i++) { let px = W * .55, py = H * .32, a = R() * TAU; x.strokeStyle = `rgba(170,240,255,${.22 + R() * .18})`; x.lineWidth = (1.4 + R() * 1.2) * d; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 7; j++) { a += (R() - .5) * .9; const L = W * (.03 + R() * .06); px += Math.cos(a) * L; py += Math.sin(a) * L * .7; x.lineTo(px, py); } x.stroke(); } }
  else if (k === "vae") { /* the ruin tide: a violet nebula and broken pillars drifting in */ x.globalCompositeOperation = "lighter"; rg(W * .5, H * .3, W * .75, "rgba(150,80,255,.18)"); rg(W * .2, H * .6, W * .4, "rgba(220,140,255,.08)"); x.globalCompositeOperation = "source-over";
    for (let i = 0; i < 7; i++) { const px = W * (.1 + R() * .85), py = H * (.12 + R() * .3), w = W * (.012 + R() * .018), h = H * (.06 + R() * .12), a = (R() - .5) * .8; x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = "rgba(24,16,40,.75)"; x.fillRect(-w / 2, -h / 2, w, h); x.fillRect(-w * .8, -h / 2, w * 1.6, h * .1); x.strokeStyle = "rgba(200,150,255,.18)"; x.lineWidth = d; x.strokeRect(-w / 2, -h / 2, w, h); x.restore(); } }
  else if (k === "khz") { /* the Gate and its seven seals */ const gx = W * .6, gy = H * .32, gr = H * .26; x.globalCompositeOperation = "lighter"; rg(gx, gy, gr * 1.6, "rgba(255,200,90,.10)");
    x.strokeStyle = "rgba(255,214,120,.22)"; x.lineWidth = 3 * d; x.beginPath(); x.arc(gx, gy, gr, Math.PI * .95, Math.PI * 2.05); x.stroke(); x.lineWidth = 1.5 * d; x.beginPath(); x.arc(gx, gy, gr * .82, Math.PI * .95, Math.PI * 2.05); x.stroke();
    x.beginPath(); x.moveTo(gx - gr, gy + gr * .15); x.lineTo(gx - gr, gy + gr * .9); x.moveTo(gx + gr, gy + gr * .15); x.lineTo(gx + gr, gy + gr * .9); x.stroke(); }
  else if (k === "med") { /* the stone galaxy: a petrified grey-green cast and stone drifting */ x.fillStyle = "rgba(60,72,60,.16)"; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) { const px = R() * W, py = R() * H * .55, r = W * (.008 + R() * .03); x.fillStyle = `rgba(${90 + R() * 30 | 0},${100 + R() * 30 | 0},${88 + R() * 20 | 0},.55)`; x.beginPath(); for (let j = 0; j < 7; j++) { const a = j / 7 * TAU, rr = r * (.7 + R() * .5); j ? x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr) : x.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } x.closePath(); x.fill(); }
    x.globalCompositeOperation = "lighter"; rg(W * .62, H * .22, W * .3, "rgba(120,255,160,.06)"); }
  return c; }
function lvxArena(ctx, b, W, H, t, T, d, lo) { const k = lvxArK(b); if (!k) return; if (!b.lvxA || b.lvxA.width !== W || b.lvxA.height !== H) b.lvxA = lvxArStatic(k, W, H, d); ctx.drawImage(b.lvxA, 0, 0); if (lo) return;
  ctx.save(); ctx.globalCompositeOperation = "lighter"; const s = t * .001;
  if (k === "lev") { for (let i = 0; i < 26; i++) { const p = (s * (.04 + (i % 5) * .008) + i * .137) % 1, x = W * (.45 + ((i * 37) % 30) / 100) + Math.sin(s * .5 + i) * W * .01, y = H * (.5 - p * .38), r = (1.2 + (i % 3)) * d; ctx.globalAlpha = .5 * Math.sin(Math.PI * p); ctx.fillStyle = i % 3 ? "#ff8a3a" : "#ffd08a"; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } }
  else if (k === "brd") { for (let i = 0; i < 18; i++) { const x = (W * ((i * 53) % 100) / 100 + s * W * .006 * (1 + i % 3)) % W, y = H * (((i * 31) % 70) / 100) + Math.sin(s * .4 + i) * H * .02, r = (2 + i % 3) * d; ctx.globalAlpha = .18 + .12 * Math.sin(s * .8 + i); ctx.drawImage(glowSprite("rgba(150,255,90,1)"), x - r * 3, y - r * 3, r * 6, r * 6); } }
  else if (k === "wym") { const dx = W * .62, dy = H * .3; ctx.globalAlpha = .16 + .08 * Math.sin(s * .5); ctx.drawImage(glowSprite("rgba(150,90,255,1)"), dx - W * .12, dy - H * .22, W * .24, H * .44); }
  else if (k === "aex") { for (let i = 0; i < 10; i++) { const x = W * (.15 + ((i * 41) % 80) / 100), y = H * (.08 + ((i * 23) % 45) / 100) + Math.sin(s * .3 + i) * 6 * d, r = (5 + i % 4 * 3) * d, a = s * .12 * (i % 2 ? 1 : -1) + i; ctx.globalAlpha = .28; ctx.strokeStyle = "rgba(190,240,255,1)"; ctx.lineWidth = d; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * .45, 0); ctx.lineTo(0, r); ctx.lineTo(-r * .45, 0); ctx.closePath(); ctx.stroke(); ctx.restore(); } }
  else if (k === "vae") { const wx = W * .55, wy = H * .3, R = H * .3, rot = s * .05; ctx.globalAlpha = .16; ctx.strokeStyle = "rgba(210,160,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.arc(wx, wy, R, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(wx, wy, R * .3, 0, TAU); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < 12; i++) { const a = rot + i / 12 * TAU; ctx.moveTo(wx + Math.cos(a) * R * .3, wy + Math.sin(a) * R * .3); ctx.lineTo(wx + Math.cos(a) * R, wy + Math.sin(a) * R); } ctx.stroke(); }
  else if (k === "khz") { const gx = W * .6, gy = H * .32, gr = H * .26; for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6), x = gx + Math.cos(a) * gr * 1.12, y = gy + Math.sin(a) * gr * 1.12, pu = .5 + .5 * Math.sin(s * .7 + i * .9); ctx.globalAlpha = .2 + .25 * pu; ctx.strokeStyle = "rgba(255,220,130,1)"; ctx.lineWidth = 1.5 * d; ctx.beginPath(); ctx.arc(x, y, 9 * d, 0, TAU); ctx.stroke(); ctx.globalAlpha = .12 * pu; ctx.drawImage(glowSprite("rgba(255,210,120,1)"), x - 16 * d, y - 16 * d, 32 * d, 32 * d); } ctx.globalAlpha = .07 + .04 * Math.sin(s * .4); ctx.drawImage(glowSprite("rgba(255,200,110,1)"), gx - gr * .8, gy - gr * .5, gr * 1.6, gr * 1.4); }
  else if (k === "med") { const p = (s / 14) % 1, a = -.5 + p * 1.0, ox = W * .62, oy = H * .1; ctx.globalAlpha = .07 * Math.sin(Math.PI * p); const L = Math.hypot(W, H), g = ctx.createLinearGradient(ox, oy, ox + Math.sin(a) * L, oy + Math.cos(a) * L); g.addColorStop(0, "rgba(120,255,160,1)"); g.addColorStop(1, "rgba(120,255,160,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.sin(a - .08) * L, oy + Math.cos(a - .08) * L); ctx.lineTo(ox + Math.sin(a + .08) * L, oy + Math.cos(a + .08) * L); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* the killing blow and the shock rings, over everything, in screen space */
function lvxLate(ctx, b, t, T, W, H, d, scr, vs, vtx, vty, lo) { const k = lvxArK(b); if (!k) return; const Q = b.Q, u = FIN_EV[k].typ === "wb" ? (WB[k] || {}).k : (SBW[k] || {}).u;
  if (b.lvxBi === undefined) b.lvxBi = Q.findIndex(q => q.side === "d" && q.k === u); const i = b.lvxBi; if (i < 0) return; const p = scr[i];
  if (p && !lo && b.hullHit && b.hullHit[i] != null && b.hullHit[i] !== b.lvxHh && t - (b.lvxRingT || 0) > 1600) { b.lvxHh = b.hullHit[i]; b.lvxRingT = t; (b.lvxRings = b.lvxRings || []).push({ t, x: p.x * vs + vtx, y: p.y * vs + vty }); }
  if (b.lvxRings && b.lvxRings.length) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = FIN_EV[k].col; b.lvxRings = b.lvxRings.filter(o => t - o.t < 2400);
    for (const o of b.lvxRings) { const q = (t - o.t) / 2400, r = (40 + q * 260) * d; ctx.globalAlpha = .22 * (1 - q) * (1 - q); ctx.lineWidth = (3 - 2 * q) * d; ctx.beginPath(); ctx.ellipse(o.x, o.y, r, r * .55, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
  if ((b.r || {}).lvxKill && b.n[i] <= 0 && b.deadAt && b.deadAt[i] != null) { if (!b.lvxKT) { b.lvxKT = t; b.slowUntil = Math.max(b.slowUntil || 0, t + 2800); }
    const e = (t - b.lvxKT) / 4200; if (e < 1) { const a = e < .15 ? e / .15 : e > .7 ? (1 - e) / .3 : 1; ctx.save(); ctx.globalAlpha = clamp(a, 0, 1); ctx.textAlign = "center"; ctx.font = `800 ${34 * d}px Oxanium, sans-serif`; ctx.fillStyle = FIN_EV[k].col; ctx.shadowColor = "rgba(0,0,0,.8)"; ctx.shadowBlur = 10 * d; ctx.fillText("KILLING BLOW", W / 2, H * .2); ctx.font = `600 ${15 * d}px Oxanium, sans-serif`; ctx.fillStyle = "#f2f6ff"; ctx.fillText(`${lvxBossN(k)} falls. The seal holds.`, W / 2, H * .2 + 26 * d); ctx.restore(); } } }
'''
rep("function drawBattle(t) {", AR.lstrip("\n") + "function drawBattle(t) {")
rep("try { pnBack(ctx, b, W, H, t, T, d, lo); } catch (e) {}", "try { pnBack(ctx, b, W, H, t, T, d, lo); } catch (e) {} try { lvxArena(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v1107 */")
rep("fx590Ult(ctx, b, t, W, H, d, scr, vs, vtx, vty); /* v590 */", "fx590Ult(ctx, b, t, W, H, d, scr, vs, vtx, vty); /* v590 */ try { lvxLate(ctx, b, t, T, W, H, d, scr, vs, vtx, vty, lo); } catch (e) {} /* v1107 */")
open(p, "w", encoding="utf-8").write(s); print("ok v1107")
