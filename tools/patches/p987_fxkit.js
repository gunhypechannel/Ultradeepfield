/* ---------- v987 the elemental effects kit (owner: "focus on all bosses and titans battle attack animations, they should all feel extra
   significant special, using as much elemental energies and effects, sparks, flames, sparkles, cracks, rips, vacuums, smoke, emissions,
   thermals, aqua, bubble energies for each boss whenever necessary, their attacks should feel deadly and heart poundingly addictive") ----------
   Every boss, super boss, world boss and Titan has an element now (EFX_EL), and every blow its attacks land on your fleet erupts in that
   element on top of the explosion: fire throws embers, sparks and black smoke with a ring of heat; ice bursts into shards and frost; water
   into droplets, bubbles and foam; storms into crackling arcs; the void pulls everything inward into a dark rip; nature scatters spores and
   petals; light flares in stars and rays; the prism does all of them. Every blow also leaves a shock ring, debris and smoke, and the heavy
   ones stop time for a split second. Between blows the field itself carries the element: rising embers and heat, falling snow, drifting
   bubbles, crackling static, motes sinking into the void, floating spores, glittering light. */
const EFX_EL = { vae: "void", aex: "storm", khz: "void", med: "fire", omg: "void", ovl: "void", dev: "void", war: "void", c0: "void", c1: "void", c2: "void", c3: "void", brd: "nature", tyr: "fire", wym: "void", col: "void", lev: "fire", krk: "water",
  eic: "ice", efi: "fire", eli: "light", est: "storm", ena: "nature", epx: "prism", pn_sol: "fire", pn_ves: "void", pn_nex: "nature", pn_xer: "void", pn_aur: "light", pn_aurs: "light", pn_shv: "light", pn_shvf: "fire", pn_qtz: "storm", pn_qtzf: "void",
  pn_tha: "water", pn_ifx: "light", pn_ifxf: "fire", anU: "light", anI: "fire" };
const EFX_COL = { fire: ["255,120,40", "255,210,120"], ice: ["150,220,255", "235,250,255"], water: ["70,180,255", "220,245,255"], storm: ["120,200,255", "240,250,255"], void: ["170,80,255", "90,30,160"], nature: ["120,255,90", "230,255,160"], light: ["255,220,120", "255,255,235"], prism: ["255,160,255", "200,255,255"] };
function efxElOf(b) { if (b.fxElK !== undefined) return b.fxElK; let k = null; try { k = epicKey(b); } catch (e) {} const r = b.r || {};
  if (!k && r.sbk) k = r.sbk; if (!k && r.wb) k = r.wb; if (!k && r.omega) k = "omg"; if (!k) { const q = (b.Q || []).find(q => q && q.side === "d" && EFX_EL[q.k]); if (q) k = q.k; }
  return b.fxElK = (k && EFX_EL[k]) || (k ? "void" : null); }
/* every blow a boss lands, queued with its time */
{ const a0 = aexBoom; aexBoom = function (b, x, y, at, size, snd) { try { if (efxElOf(b)) (b.fxq || (b.fxq = [])).push({ x, y, at, size: size || 1 }); } catch (e) {} return a0.apply(this, arguments); }; }
function efxSpawn(b, el, x, y, size, d, lo) { const P = b.fxp || (b.fxp = []), cap = lo ? 140 : 420; if (P.length > cap) P.splice(0, P.length - cap);
  const R = (a, c) => a + Math.random() * (c - a), n = Math.round((lo ? 7 : 17) * Math.min(2.2, size)), [C1, C2] = EFX_COL[el] || EFX_COL.void, add = o => P.push(Object.assign({ x, y, t: 0, life: 1, vx: 0, vy: 0, g: 0, s: 3, c: C1, k: "glow", r: 0, vr: 0 }, o));
  /* every blow: a shock ring, smoke and debris */
  add({ k: "flash", life: .32, s: 38 * d * Math.sqrt(size), c: C1 }); add({ k: "ring", life: .5, s: 30 * d * size, c: C2 }); for (let j = 0; j < (lo ? 2 : 5); j++) add({ k: "smoke", life: R(1.4, 2.4), vx: R(-14, 14) * d, vy: R(-26, -8) * d, s: R(12, 22) * d * size });
  for (let j = 0; j < (lo ? 3 : 6); j++) { const a = R(0, TAU), v = R(60, 160) * d * size; add({ k: "debris", life: R(.7, 1.2), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40 * d, g: 260 * d, s: R(1.5, 3.5) * d, r: R(0, 6), vr: R(-9, 9) }); }
  for (let j = 0; j < n; j++) { const a = R(0, TAU), v = R(40, 220) * d * Math.sqrt(size);
    switch (el) {
      case "fire": if (j % 4 === 0) add({ k: "flame", life: R(.5, .9), vx: Math.cos(a) * v * .25, vy: -R(40, 90) * d, s: R(7, 13) * d * Math.sqrt(size) }); add(j % 3 ? { k: "ember", life: R(.8, 1.8), vx: Math.cos(a) * v * .5, vy: -R(30, 110) * d, g: -20 * d, s: R(1.5, 3.2) * d, c: j % 2 ? C1 : C2 } : { k: "spark", life: R(.3, .6), vx: Math.cos(a) * v * 1.4, vy: Math.sin(a) * v * 1.4, g: 200 * d, s: R(6, 12) * d, c: C2 }); break;
      case "ice": add(j % 3 ? { k: "shard", life: R(.6, 1.2), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30 * d, g: 220 * d, s: R(4, 9) * d, r: a, vr: R(-8, 8), c: C2 } : { k: "mist", life: R(.8, 1.4), vx: Math.cos(a) * v * .2, vy: Math.sin(a) * v * .2, s: R(8, 16) * d, c: C1 }); break;
      case "water": add(j % 3 ? { k: "drop", life: R(.5, 1), vx: Math.cos(a) * v * .8, vy: -R(80, 220) * d, g: 380 * d, s: R(2, 3.6) * d, c: C2 } : { k: "bubble", life: R(1, 1.8), vx: Math.cos(a) * v * .3, vy: -R(20, 60) * d, s: R(3, 9) * d, c: C2 }); break;
      case "storm": add(j % 2 ? { k: "arc", life: R(.15, .35), vx: 0, vy: 0, s: R(26, 56) * d * size, r: a, c: C2 } : { k: "spark", life: R(.2, .5), vx: Math.cos(a) * v * 1.5, vy: Math.sin(a) * v * 1.5, g: 120 * d, s: R(5, 10) * d, c: C1 }); break;
      case "void": { const rr = R(40, 90) * d * size; add({ k: "suck", life: R(.4, .8), x: x + Math.cos(a) * rr, y: y + Math.sin(a) * rr, vx: -Math.cos(a) * rr * 2.2, vy: -Math.sin(a) * rr * 2.2, s: R(2, 4) * d, c: j % 2 ? C1 : "200,150,255" }); break; }
      case "nature": add({ k: j % 2 ? "leaf" : "glow", life: R(1, 2), vx: Math.cos(a) * v * .5, vy: Math.sin(a) * v * .4 - 30 * d, g: 30 * d, s: R(2, 4) * d, r: a, vr: R(-4, 4), c: j % 2 ? C1 : C2 }); break;
      case "light": add(j % 2 ? { k: "star", life: R(.5, 1.1), vx: Math.cos(a) * v * .6, vy: Math.sin(a) * v * .6, s: R(4, 9) * d, r: R(0, 1), c: C2 } : { k: "spark", life: R(.25, .5), vx: Math.cos(a) * v * 1.4, vy: Math.sin(a) * v * 1.4, s: R(6, 12) * d, c: C1 }); break;
      default: { const e2 = ["fire", "ice", "water", "storm", "void", "nature", "light"][j % 7]; efxSpawn.inner = 1; const [c1] = EFX_COL[e2]; add({ k: "star", life: R(.5, 1), vx: Math.cos(a) * v * .6, vy: Math.sin(a) * v * .6, s: R(4, 8) * d, c: c1 }); }
    } }
  if (size >= 1.6 && !lo) { const L = []; for (let q = 0; q < 6; q++) { let a = R(0, TAU), px = 0, py = 0; const seg = [[0, 0]]; for (let z = 0; z < 5; z++) { a += R(-.6, .6); const l = R(6, 14) * d * size; px += Math.cos(a) * l; py += Math.sin(a) * l * .6; seg.push([px, py]); } L.push(seg); } add({ k: "crack", life: 1, L, c: C1 }); }
  if (el === "ice") add({ k: "ring", life: .7, s: 22 * d * size, c: "235,250,255" }); if (el === "water") add({ k: "ring", life: .8, s: 34 * d * size, c: C1 }); if (el === "void") add({ k: "rip", life: .8, s: 42 * d * size, r: Math.random() * Math.PI, c: C1 }); if (el === "fire") add({ k: "heat", life: .8, s: 40 * d * size, c: C1 }); if (el === "storm" || el === "light") add({ k: "flash", life: .18, s: 50 * d * size, c: C2 }); }
/* the field's own weather for the element */
function efxAmbient(b, el, W, H, d, dt) { const P = b.fxp || (b.fxp = []), R = (a, c) => a + Math.random() * (c - a), [C1, C2] = EFX_COL[el] || EFX_COL.void; b.fxAmb = (b.fxAmb || 0) + dt * 9; while (b.fxAmb > 1) { b.fxAmb -= 1;
    const x = R(0, W), o = { t: 0, life: R(3, 6), r: 0, vr: 0, g: 0, c: C1, amb: 1 };
    if (el === "fire") Object.assign(o, { k: "ember", x, y: H * 1.02, vx: R(-8, 8) * d, vy: -R(25, 60) * d, s: R(1, 2.2) * d, c: Math.random() < .5 ? C1 : C2 });
    else if (el === "ice") Object.assign(o, { k: "snow", x, y: -10, vx: R(-10, 10) * d, vy: R(18, 40) * d, s: R(1, 2.2) * d, c: C2 });
    else if (el === "water") Object.assign(o, { k: "bubble", x, y: H * 1.02, vx: R(-5, 5) * d, vy: -R(15, 40) * d, s: R(2, 5) * d });
    else if (el === "storm") Object.assign(o, { k: "spark", x, y: R(0, H * .8), vx: R(-40, 40) * d, vy: R(-40, 40) * d, s: R(4, 8) * d, life: R(.2, .5), c: C2 });
    else if (el === "void") Object.assign(o, { k: "glow", x, y: R(0, H), vx: 0, vy: R(6, 16) * d, s: R(1.2, 2.5) * d });
    else if (el === "nature") Object.assign(o, { k: "leaf", x, y: R(-10, H * .5), vx: R(-12, 12) * d, vy: R(8, 20) * d, s: R(1.5, 3) * d, r: R(0, 6), vr: R(-2, 2) });
    else Object.assign(o, { k: "star", x, y: R(0, H), vx: 0, vy: R(-6, 6) * d, s: R(2, 5) * d, c: C2 });
    if (P.filter(p => p.amb).length < 60) P.push(o); } }
function efxKit(ctx, b, W, H, d, lo, t) { const el = efxElOf(b); if (!el) return; b.fxWH = [W, H, d]; const P = b.fxp || (b.fxp = []), dt = clamp((t - (b.fxT || t)) / 1000, 0, .05); b.fxT = t;
  const Q = b.fxq || []; while (Q.length && Q[0].at <= t) { const e = Q.shift(); efxSpawn(b, el, e.x, e.y, e.size, d, lo); if (e.size >= 2 && !lo) { b.slowUntil = Math.max(b.slowUntil || 0, t + 70 * e.size); } } Q.sort((a, c) => a.at - c.at);
  if (!lo) efxAmbient(b, el, W, H, d, dt);
  ctx.save(); ctx.lineCap = "round";
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt / p.life; if (p.t >= 1 || p.y > H + 40 || p.y < -60) { P.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; const a = p.amb ? Math.min(1, p.t * 6, (1 - p.t) * 3) * .7 : 1 - p.t;
    ctx.globalCompositeOperation = p.k === "smoke" || p.k === "debris" ? "source-over" : "lighter";
    switch (p.k) {
      case "smoke": { const r = p.s * (1 + p.t * 2.2); ctx.globalAlpha = a * .5; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, "rgba(22,20,26,.95)"); g.addColorStop(.6, "rgba(40,36,42,.5)"); g.addColorStop(1, "rgba(40,36,42,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill(); break; }
      case "debris": ctx.globalAlpha = a; ctx.fillStyle = p.t < .3 ? `rgb(${EFX_COL[b.fxElK] ? EFX_COL[b.fxElK][1] : "200,180,160"})` : "rgb(120,112,110)"; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillRect(-p.s, -p.s * .6, p.s * 2, p.s * 1.2); ctx.restore(); break;
      case "ring": ctx.globalAlpha = a * .9; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = 4 * d * (1 - p.t); ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s * (.3 + p.t * 1.6), p.s * (.3 + p.t * 1.6) * .55, 0, 0, TAU); ctx.stroke(); break;
      case "heat": ctx.globalAlpha = a * .35; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = 6 * d * (1 - p.t); ctx.beginPath(); ctx.arc(p.x, p.y - p.t * 20 * d, p.s * (.5 + p.t), 0, TAU); ctx.stroke(); break;
      case "spark": { ctx.globalAlpha = a; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = 1.6 * d; const L = Math.hypot(p.vx, p.vy) || 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx / L * p.s, p.y - p.vy / L * p.s); ctx.stroke(); break; }
      case "arc": { ctx.beginPath(); let x = p.x, y = p.y; ctx.moveTo(x, y); for (let q = 0; q < 6; q++) { x += Math.cos(p.r + (Math.random() - .5) * 1.8) * p.s / 6; y += Math.sin(p.r + (Math.random() - .5) * 1.8) * p.s / 6; ctx.lineTo(x, y); } ctx.globalAlpha = a * .35; ctx.strokeStyle = "rgba(120,190,255,1)"; ctx.lineWidth = 6 * d; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = 1.8 * d; ctx.stroke(); break; }
      case "crack": { const g = Math.min(1, p.t * 5); ctx.globalAlpha = (1 - p.t) * .9; ctx.save(); ctx.translate(p.x, p.y); for (const [w, al, col] of [[5 * d, .3, p.c], [1.6 * d, 1, "255,250,235"]]) { ctx.globalAlpha = (1 - p.t) * al; ctx.strokeStyle = `rgba(${col},1)`; ctx.lineWidth = w; ctx.beginPath(); for (const seg of p.L) { const n = Math.max(1, Math.round(g * (seg.length - 1))); ctx.moveTo(0, 0); for (let q = 1; q <= n; q++) ctx.lineTo(seg[q][0], seg[q][1]); } ctx.stroke(); } ctx.restore(); break; }
      case "shard": ctx.globalAlpha = a; ctx.fillStyle = `rgba(${p.c},1)`; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.lineTo(p.s * .35, p.s * .5); ctx.lineTo(-p.s * .35, p.s * .5); ctx.closePath(); ctx.fill(); ctx.restore(); break;
      case "bubble": ctx.globalAlpha = a; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = Math.max(1, p.s * .2); ctx.beginPath(); ctx.arc(p.x + Math.sin(p.t * 12 + p.s) * 2 * d, p.y, p.s, 0, TAU); ctx.stroke(); break;
      case "leaf": ctx.globalAlpha = a; ctx.fillStyle = `rgba(${p.c},1)`; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.beginPath(); ctx.ellipse(0, 0, p.s * 1.6, p.s * .6, 0, 0, TAU); ctx.fill(); ctx.restore(); break;
      case "star": { ctx.globalAlpha = a * (.6 + .4 * Math.sin(p.t * 30)); ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = 1.2 * d; ctx.beginPath(); ctx.moveTo(p.x - p.s, p.y); ctx.lineTo(p.x + p.s, p.y); ctx.moveTo(p.x, p.y - p.s); ctx.lineTo(p.x, p.y + p.s); ctx.stroke(); ctx.drawImage(glowSprite(`rgba(${p.c},1)`), p.x - p.s * .6, p.y - p.s * .6, p.s * 1.2, p.s * 1.2); break; }
      case "rip": { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = a * .85; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); const w = p.s * (1 - Math.abs(.4 - p.t)), h2 = p.s * .12 * Math.sin(p.t * Math.PI); ctx.fillStyle = "rgba(4,0,12,1)"; ctx.beginPath(); ctx.ellipse(0, 0, w, h2 + 2 * d, 0, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "rgba(200,140,255,1)"; ctx.lineWidth = 2.2 * d; ctx.stroke(); ctx.globalAlpha = a * .5; ctx.lineWidth = 7 * d; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.stroke(); ctx.restore(); break; }
      case "flame": { const r = p.s * (1 + p.t * 1.4); ctx.globalAlpha = a; ctx.drawImage(glowSprite("fire"), p.x - r, p.y - r * 1.5, r * 2, r * 3); break; }
      case "suck": { ctx.globalAlpha = a; ctx.strokeStyle = `rgba(${p.c},1)`; ctx.lineWidth = p.s * .7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .06, p.y - p.vy * .06); ctx.stroke(); break; }
      case "flash": ctx.globalAlpha = a * .9; ctx.drawImage(glowSprite(`rgba(${p.c},1)`), p.x - p.s, p.y - p.s, p.s * 2, p.s * 2); break;
      case "snow": ctx.globalAlpha = a; ctx.fillStyle = `rgba(${p.c},1)`; ctx.beginPath(); ctx.arc(p.x + Math.sin(p.t * 8 + p.s * 3) * 6 * d, p.y, p.s, 0, TAU); ctx.fill(); break;
      default: { const r = p.k === "ember" ? p.s * (1.4 - p.t * .6) : p.k === "mist" ? p.s * (1 + p.t) : p.s; ctx.globalAlpha = a * (p.k === "mist" ? .45 : 1); ctx.drawImage(glowSprite(`rgba(${p.c},1)`), p.x - r * 2, p.y - r * 2, r * 4, r * 4); }
    } }
  ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { efxKit(ctx, b, W, H, d, lo, t); } catch (e) {} return r; }; }
/* the world bosses strike through their own routine: every flash it throws on your fleet becomes an elemental blow too */
{ const w0 = wbStrike; wbStrike = function (ctx, b, scr, Q, W, H, t, d, lo) { const F = b.flashes || [], n = F.length, r = w0.apply(this, arguments); try { if (efxElOf(b) && b.flashes) for (let i = n; i < b.flashes.length; i++) { const f = b.flashes[i]; (b.fxq || (b.fxq = [])).push({ x: f.x, y: f.y, at: t, size: clamp(((f.r || 40 * d) / d - 26) / 30, .6, 2.6) }); } } catch (e) {} return r; }; }
