"""v1065: the four Wednesday titans' battles (owner: "build it all"). Drawn over the battle replay, in each titan's colour, slow:
* All four: a phase change mid-fight (hull crossing 50% and 25%; the Colossus 50% and 20%) brings a slow camera close-up on the
  titan and a banner; each has a weak spot marked by a slowly turning reticle, and the hull you take off shows there as big gold
  critical numbers (at most one a second).
* Brood Matriarch: her egg pods burst as her hull falls (they followed the hull at the start of the fight, now the live hull);
  below half she hatches a brood wave, drones peeling off her and diving at your ships, and a few more keep coming every few
  seconds; her acid strikes leave glowing green pools on the field that bubble and fade.
* Iron Tyrant: its broadsides ripple gun by gun along the hull, alternating sides; at half hull its armour plates blow off and a
  furnace core glows through; loot spills from its vault whenever it is hit.
* Event Horizon Wyrm: every 14 seconds its gravity well pulls: streams of light drag from your ships into its maw and an accretion
  swirl turns there; space round the maw bends light (a lens over the picture); while its shield is open the maw is marked as
  the weak point.
* Shard Colossus: six crystal shards orbit it as shields; its prism beam splits into red, green and blue beams that sweep your
  fleet; at 20% it shatters and the shards fly at your ships.
* GAME_V 1065."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1065;", s); assert k == 1
rep("try { wbStrike(ctx, b, scr, Q, W, H, t, d, lo); } catch (e) {}", "try { ttnFx(ctx, b, scr, Q, W, H, t, d, lo); } catch (e) {} try { wbStrike(ctx, b, scr, Q, W, H, t, d, lo); } catch (e) {}")
rep('if (key === "brd" && battle && battle.r && battle.r.wbSeg) WBR.b.pods = brdPods({ hp: { brd: battle.r.wbSeg[0] } });',
    'if (key === "brd" && battle && battle.r && battle.r.wbSeg) WBR.b.pods = brdPods({ hp: { brd: Math.round((b.hp != null ? b.hp : battle.r.wbSeg[0] / WB_SEG) * WB_SEG) } }); /* v1065 the pods burst as her hull falls */')

JS = r"""/* ---------- v1065 the Wednesday titans' battles: phases, weak spots, and each titan's own field effects (drawn over the replay) ---------- */
const TTN = { brd: { ph: [[.5, "The brood wakes"], [.25, "The last clutch"]], col: "#a8ff3a", rgb: "168,255,58" }, tyr: { ph: [[.5, "Armour breached · the furnace is open"], [.25, "The furnace runs wild"]], col: "#ff8a3a", rgb: "255,138,58" },
  wym: { ph: [[.5, "The gravity well deepens"], [.25, "The horizon tightens"]], col: "#c58bff", rgb: "197,139,255" }, col: { ph: [[.5, "The shards loosen"], [.2, "The Colossus shatters"]], col: "#7fe8ff", rgb: "127,232,255" } };
function ttnTargets(b, scr, Q) { const L = []; Q.forEach((q, i) => { if (q.side !== b.superSide && b.n[i] > 0 && scr[i]) L.push(scr[i]); }); return L; }
function ttnFx(ctx, b, scr, Q, W, H, t, d, lo) { const k = b.r && b.r.wb, C = TTN[k], box = b.wbBox; if (!C || !box || WBR.key !== k || b.done) return;
  const T = b.ttn || (b.ttn = { ph: {}, dr: [], pools: [], coins: [], deb: [], sh: [], crit: [], acc: 0, critT: 0, coinT: 0, mvT: 0, spawnT: 0 }), hp = WBR.hp != null ? WBR.hp : 1, tg = ttnTargets(b, scr, Q), live = hp > 0 && tg.length > 0;
  const R = x => `rgba(${C.rgb},${x})`, glow = (x, y, r, c, a) => { if (a <= 0) return; ctx.globalAlpha = a; ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); }, flash = (x, y, s) => b.flashes.push({ x, y, t, r: (24 + s * 26) * d, life: 300 + s * 160, rot: Math.random() * .8 });
  const cx = box.cx, cy = box.cy, aw = box.aw, ah = box.ah, MO = WBR.mouth ? { x: cx + (WBR.mouth.u - .5) * aw, y: cy + (WBR.mouth.v - .5) * ah } : null, pick = () => tg[(Math.random() * tg.length) | 0];
  if (T.prev == null) T.prev = hp;
  /* the phases: a slow close-up on the titan and a banner, once per threshold crossed in this fight */
  for (const [th, txt] of C.ph) if (T.prev > th && hp <= th && !T.ph[th]) { T.ph[th] = 1; b.focus = { s: 1.38, x: clamp(cx / W, .2, .8), y: clamp(cy / H, .2, .8), until: t + 2600, cine: "ttn" }; T.ban = { txt, t0: t }; b.shake = Math.max(b.shake || 0, 4 * d);
    if (k === "brd") ttnBrood(T, t, lo ? 8 : 14, cx, cy, tg); if (k === "tyr" && th === .5) for (let i = 0; i < (lo ? 7 : 12); i++) { const a = Math.random() * TAU, v = (.05 + Math.random() * .09) * W; T.deb.push({ x: cx + Math.cos(a) * aw * .12, y: cy + Math.sin(a) * ah * .12, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .04 * W, r: Math.random() * TAU, vr: (Math.random() - .5) * 2.4, s: (6 + Math.random() * 10) * d, t0: t }); }
    if (k === "col" && th === .2) { for (let i = 0; i < (lo ? 7 : 12); i++) { const p = pick(); if (p) T.sh.push({ x0: cx + (Math.random() - .5) * aw * .5, y0: cy + (Math.random() - .5) * ah * .3, x1: p.x, y1: p.y, t0: t + i * 140, dur: 2600 + Math.random() * 900, r: Math.random() * TAU }); } } }
  /* the hull taken off: gold critical numbers at the weak spot, at most one a second */
  if (hp < T.prev - 1e-5) { T.acc += T.prev - hp; if (k === "tyr" && t > T.coinT && !lo) { T.coinT = t + 900; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = (.06 + Math.random() * .07) * W; T.coins.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t0: t }); } } }
  T.prev = hp; const wk = k === "wym" && MO ? MO : k === "brd" ? { x: cx, y: cy + ah * .06 } : k === "tyr" ? { x: cx, y: cy + ah * .02 } : { x: cx, y: cy - ah * .02 };
  if (T.acc > 0 && t > T.critT) { T.critT = t + 1000; const v = T.acc * 100; T.acc = 0; if (v >= .05) T.crit.push({ x: wk.x + (Math.random() - .5) * aw * .12, y: wk.y - ah * .08, v, t0: t }); }
  /* each titan's moves */
  const M = WBR.mv; if (M && M.t0 !== T.mvT && live) { T.mvT = M.t0;
    if (k === "brd" && M.m === "acid") for (let i = 0; i < 3; i++) { const p = pick(); if (p) T.pools.push({ x: p.x + (Math.random() - .5) * 40 * d, y: p.y + (Math.random() - .5) * 30 * d, r: (34 + Math.random() * 26) * d, t0: t + 900 + i * 250 }); }
    if (k === "brd" && M.m === "hatch") ttnBrood(T, t, 4, cx, cy, tg);
    if (k === "tyr" && M.m === "broadside") T.bs = { t0: t, sd: T.bs ? -T.bs.sd : 1 };
    if (k === "col" && M.m === "prism") T.pr = { t0: t, a: [pick(), pick(), pick()] }; }
  if (k === "brd" && hp <= .5 && live && t > T.spawnT) { if (T.spawnT) ttnBrood(T, t, lo ? 2 : 3, cx, cy, tg); T.spawnT = t + 6000; }
  ctx.save();
  /* Brood Matriarch: acid pools under the fleet, the brood */
  if (T.pools.length) { T.pools = T.pools.filter(o => t - o.t0 < 7000); for (const o of T.pools) { const u = (t - o.t0) / 7000; if (u < 0) continue; const a = (u < .08 ? u / .08 : 1 - (u - .08) / .92) * .5; ctx.globalCompositeOperation = "lighter"; glow(o.x, o.y, o.r * (1 + u * .25), "rgba(120,255,40,1)", a);
      if (!lo) for (let j = 0; j < 3; j++) { const q = ((t * .0004 + j / 3 + o.r) % 1), bx = o.x + Math.sin(j * 2.1 + o.r) * o.r * .45, by = o.y - q * o.r * .5; ctx.globalAlpha = a * (1 - q); ctx.strokeStyle = "#c8ff7a"; ctx.lineWidth = 1.4 * d; ctx.beginPath(); ctx.arc(bx, by, (2 + q * 3) * d, 0, TAU); ctx.stroke(); } } }
  if (T.dr.length) { ctx.globalCompositeOperation = "lighter"; T.dr = T.dr.filter(o => t - o.t0 < o.dur + 50); for (const o of T.dr) { const u = (t - o.t0) / o.dur; if (u < 0) continue; if (u >= 1) { if (!o.hit) { o.hit = 1; flash(o.x1, o.y1, .5); } continue; }
      const e = u * u * (3 - 2 * u), mx = (o.x0 + o.x1) / 2 + o.cx, my = (o.y0 + o.y1) / 2 + o.cy, x = (1 - e) * (1 - e) * o.x0 + 2 * (1 - e) * e * mx + e * e * o.x1, y = (1 - e) * (1 - e) * o.y0 + 2 * (1 - e) * e * my + e * e * o.y1, x2 = (1 - e) * (1 - e) * o.x0 + 2 * (1 - e) * e * mx + e * e * o.x1 - (o.px != null ? x - o.px : 0) * 6, y2 = y - (o.py != null ? y - o.py : 0) * 6;
      glow(x, y, 9 * d, "rgba(150,255,60,1)", .8); ctx.globalAlpha = .55; ctx.strokeStyle = "#a8ff3a"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke();
      const an = Math.atan2(y - (o.py != null ? o.py : y), x - (o.px != null ? o.px : x - 1)); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#16240a"; ctx.strokeStyle = "#a8ff3a"; ctx.lineWidth = 1 * d; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 6 * d, y + Math.sin(an) * 6 * d); ctx.lineTo(x + Math.cos(an + 2.5) * 5 * d, y + Math.sin(an + 2.5) * 5 * d); ctx.lineTo(x + Math.cos(an - 2.5) * 5 * d, y + Math.sin(an - 2.5) * 5 * d); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalCompositeOperation = "lighter"; o.px = x; o.py = y; } }
  /* Iron Tyrant: the furnace, the plates, the broadside ripple, the vault's loot */
  if (k === "tyr") { if (hp <= .5 && live) { const pu = .75 + .25 * Math.sin(t * .0022); ctx.globalCompositeOperation = "lighter"; glow(cx, cy + ah * .02, aw * .2 * pu, "rgba(255,120,30,1)", .55); glow(cx, cy + ah * .02, aw * .07 * pu, "rgba(255,230,150,1)", .85); }
    if (T.deb.length) { T.deb = T.deb.filter(o => t - o.t0 < 3200); ctx.globalCompositeOperation = "source-over"; for (const o of T.deb) { const s2 = (t - o.t0) / 1000, x = o.x + o.vx * s2, y = o.y + o.vy * s2 + .05 * W * s2 * s2, a = 1 - (t - o.t0) / 3200; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(o.r + o.vr * s2); ctx.fillStyle = "#2a2622"; ctx.strokeStyle = "#ff8a3a"; ctx.lineWidth = 1.2 * d; ctx.beginPath(); ctx.moveTo(-o.s, -o.s * .5); ctx.lineTo(o.s * .8, -o.s * .7); ctx.lineTo(o.s, o.s * .4); ctx.lineTo(-o.s * .6, o.s * .6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    if (T.bs && t - T.bs.t0 < 2400) { ctx.globalCompositeOperation = "lighter"; for (let i = 0; i < 9; i++) { const ft = T.bs.t0 + 300 + i * 150, u = (t - ft) / 280; if (u < 0 || u > 1) continue; const x = cx + (i / 8 - .5) * aw * .7 * T.bs.sd, y = cy + ah * (i % 2 ? .1 : -.02); glow(x, y, (10 + 16 * (1 - u)) * d, "rgba(255,170,70,1)", 1 - u); glow(x, y, 5 * d, "#fff2d8", 1 - u); } }
    if (T.coins.length) { T.coins = T.coins.filter(o => t - o.t0 < 1700); ctx.globalCompositeOperation = "source-over"; for (const o of T.coins) { const s2 = (t - o.t0) / 1000, x = o.x + o.vx * s2, y = o.y + o.vy * s2 + .09 * W * s2 * s2, a = 1 - (t - o.t0) / 1700; ctx.globalAlpha = a; ctx.fillStyle = "#ffd36b"; ctx.beginPath(); ctx.ellipse(x, y, 3.4 * d, 2.4 * d * Math.abs(Math.cos(s2 * 6)) + .6 * d, 0, 0, TAU); ctx.fill(); } } }
  /* Event Horizon Wyrm: the gravity well's pull and the bent light round its maw */
  if (k === "wym" && MO && live) { const cyc = (t % 14000) / 14000, pu = cyc < .32 ? Math.sin(cyc / .32 * Math.PI) : 0;
    if (!lo && ctx.getTransform) { try { const m = ctx.getTransform(), px = m.a * MO.x + m.c * MO.y + m.e, py = m.b * MO.x + m.d * MO.y + m.f, sc = Math.hypot(m.a, m.b), r = (aw * .13 + aw * .05 * pu) * sc, z = 1.12 + .1 * pu, cv = ctx.canvas;
        if (px - r > 0 && py - r > 0 && px + r < cv.width && py + r < cv.height) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.clip(); const sr = r / z; ctx.drawImage(cv, px - sr, py - sr, sr * 2, sr * 2, px - r, py - r, r * 2, r * 2); ctx.restore(); } } catch (e) {} }
    ctx.globalCompositeOperation = "lighter"; const rr = aw * .1;
    for (let j = 0; j < 3; j++) { ctx.globalAlpha = (.18 + .3 * pu) * (1 - j * .25); ctx.strokeStyle = j ? "#c58bff" : "#ffd9a0"; ctx.lineWidth = (2 - j * .4) * d; ctx.beginPath(); ctx.ellipse(MO.x, MO.y, rr * (1 + j * .35), rr * (.35 + j * .1), t * .0003 * (j % 2 ? -1 : 1), 0, TAU); ctx.stroke(); }
    if (pu > .02) for (const p of tg) { const g = ctx.createLinearGradient(p.x, p.y, MO.x, MO.y); g.addColorStop(0, "rgba(197,139,255,0)"); g.addColorStop(.6, `rgba(197,139,255,${.22 * pu})`); g.addColorStop(1, `rgba(255,220,170,${.5 * pu})`); ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(MO.x, MO.y); ctx.stroke();
      if (!lo) for (let j = 0; j < 2; j++) { const q = (t * .00035 + j * .5 + (p.x % 7) / 7) % 1, x = p.x + (MO.x - p.x) * q * q, y = p.y + (MO.y - p.y) * q * q; glow(x, y, 4 * d, "rgba(220,190,255,1)", pu * (1 - q)); } } }
  /* Shard Colossus: the orbiting shards, the prism's split beams, the shattered shards flying at the fleet */
  if (k === "col") { const N = hp > .2 && live ? 6 : 0; ctx.globalCompositeOperation = "source-over";
    for (let i = 0; i < N; i++) { const a = i * TAU / 6 + t * .00025, sz = Math.sin(a), x = cx + Math.cos(a) * aw * .42, y = cy - ah * .04 + sz * ah * .1, s2 = (sz < 0 ? 9 : 12) * d * (hp <= .5 ? 1.15 : 1); ctx.globalAlpha = sz < 0 ? .45 : .95;
      ctx.fillStyle = "#bdf4ff"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1 * d; ctx.beginPath(); ctx.moveTo(x, y - s2 * 1.6); ctx.lineTo(x + s2 * .55, y); ctx.lineTo(x, y + s2 * 1.1); ctx.lineTo(x - s2 * .55, y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalCompositeOperation = "lighter"; glow(x, y, s2 * 2.2, "rgba(127,232,255,1)", sz < 0 ? .25 : .5); ctx.globalCompositeOperation = "source-over"; }
    if (T.pr && t - T.pr.t0 < 3000) { const u = (t - T.pr.t0) / 3000; if (u > .32 && u < .86) { const v = (u - .32) / .54, env = Math.sin(v * Math.PI); ctx.globalCompositeOperation = "lighter";
        ["#ff4a4a", "#5dff6a", "#4a8aff"].forEach((c, j) => { const p = T.pr.a[j]; if (!p) return; const sw = (v - .5) * W * .22 * (j - 1 || 1), ex = p.x + sw, ey = p.y; ctx.globalAlpha = .7 * env; ctx.strokeStyle = c; ctx.lineWidth = 6 * d; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.globalAlpha = env; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6 * d; ctx.stroke(); glow(ex, ey, 22 * d, c, .8 * env); if (!T.pr["h" + j] && v > .5) { T.pr["h" + j] = 1; flash(ex, ey, .7); } }); } }
    if (T.sh.length) { T.sh = T.sh.filter(o => t - o.t0 < o.dur + 50); for (const o of T.sh) { const u = (t - o.t0) / o.dur; if (u < 0) continue; if (u >= 1) { if (!o.hit) { o.hit = 1; flash(o.x1, o.y1, .8); } continue; } const e = u * u, x = o.x0 + (o.x1 - o.x0) * e, y = o.y0 + (o.y1 - o.y0) * e - Math.sin(u * Math.PI) * H * .06, s2 = 8 * d;
        ctx.save(); ctx.translate(x, y); ctx.rotate(o.r + u * 5); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#bdf4ff"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1 * d; ctx.beginPath(); ctx.moveTo(0, -s2 * 1.5); ctx.lineTo(s2 * .5, 0); ctx.lineTo(0, s2); ctx.lineTo(-s2 * .5, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.globalCompositeOperation = "lighter"; glow(x, y, 16 * d, "rgba(127,232,255,1)", .6); } } }
  /* the weak spot (marked red while the Wyrm's shield is open) */
  if (live) { const open = k === "wym" && WBR.b && WBR.b.open, rr = (open ? 30 : 22) * d, a0 = t * .0006, col = open ? "#ff5a5a" : C.col; ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = open ? .85 : .5; ctx.strokeStyle = col; ctx.lineWidth = 1.6 * d;
    ctx.beginPath(); ctx.arc(wk.x, wk.y, rr, 0, TAU); ctx.stroke(); for (let j = 0; j < 4; j++) { const a = a0 + j * Math.PI / 2; ctx.beginPath(); ctx.moveTo(wk.x + Math.cos(a) * rr * .7, wk.y + Math.sin(a) * rr * .7); ctx.lineTo(wk.x + Math.cos(a) * rr * 1.25, wk.y + Math.sin(a) * rr * 1.25); ctx.stroke(); }
    if (open) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .9; ctx.fillStyle = "#ffb0b0"; ctx.font = `700 ${10 * d}px system-ui, sans-serif`; ctx.textAlign = "center"; ctx.fillText("WEAK POINT", wk.x, wk.y + rr + 13 * d); } }
  /* the critical numbers and the phase banner */
  ctx.globalCompositeOperation = "source-over"; T.crit = T.crit.filter(o => t - o.t0 < 2200); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (const o of T.crit) { const u = (t - o.t0) / 2200, pop = u < .12 ? .7 + u / .12 * .5 : 1.2 - Math.min(.2, (u - .12) * .6), a = u < .7 ? 1 : 1 - (u - .7) / .3, fs = 17 * d * pop; ctx.globalAlpha = a; ctx.font = `800 ${fs}px system-ui, sans-serif`; ctx.lineWidth = 3.5 * d; ctx.strokeStyle = "rgba(40,20,0,.85)"; const tx = `CRIT −${o.v >= 10 ? Math.round(o.v) : o.v.toFixed(1)}%`, y = o.y - u * 34 * d; ctx.strokeText(tx, o.x, y); ctx.fillStyle = "#ffd36b"; ctx.fillText(tx, o.x, y); }
  if (T.ban && t - T.ban.t0 < 3200) { const u = (t - T.ban.t0) / 3200, a = u < .15 ? u / .15 : u > .75 ? 1 - (u - .75) / .25 : 1, y = H * .16; ctx.globalAlpha = a * .7; ctx.fillStyle = "#05060c"; ctx.fillRect(0, y - 20 * d, W, 40 * d); ctx.globalAlpha = a; ctx.fillStyle = C.col; ctx.fillRect(0, y - 20 * d, W, 1.5 * d); ctx.fillRect(0, y + 18.5 * d, W, 1.5 * d);
    ctx.font = `800 ${Math.min(17 * d, W / 22)}px system-ui, sans-serif`; ctx.fillStyle = "#ffffff"; ctx.fillText(T.ban.txt.toUpperCase(), W / 2, y); }
  ctx.restore(); }
function ttnBrood(T, t, n, cx, cy, tg) { if (!tg.length) return; for (let i = 0; i < n; i++) { const p = tg[(Math.random() * tg.length) | 0]; T.dr.push({ x0: cx + (Math.random() - .5) * 30, y0: cy + (Math.random() - .5) * 20, x1: p.x + (Math.random() - .5) * 18, y1: p.y + (Math.random() - .5) * 14, cx: (Math.random() - .5) * 260, cy: -60 - Math.random() * 140, t0: t + i * 180, dur: 2600 + Math.random() * 1100 }); } }
"""
anchor = "function wbStrike(ctx, b, scr, Q, W, H, t, d, lo) {"
assert s.count(anchor) == 1
s = s.replace(anchor, JS + anchor)
open(p, "w", encoding="utf-8").write(s)
print("ok")
