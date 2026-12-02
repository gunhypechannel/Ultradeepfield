/* ---------- v976 Nexaris and Aurelion fight with their own attacks; the Titans' move names fly at you ----------
   Owner: "nexaris needs some new unique attacks all of his animations feel super reused, what else can we come up with for him?", "aurelion
   needs some better unique attacks and animations he looks boring, what can we do for him, build it all", then "Build it all"; and "for
   the titans attack banners they should start small at the top and expand and fade out passed the screen".
   Nexaris, the Worldroot: Root Lash (roots tear out of it and whip across the fleet), Seed Bombardment (pods arc out of the canopy and burst
   into thorns), Sap Siphon (amber tethers drain the ships and the light runs back up into it), Canopy Bloom (a great flower opens over the
   fleet and bursts), Spore Storm (a violet cloud drifts down through the fleet, popping), and its signature, The Worldroot Wakes (roots the
   size of mountains erupt from below the whole fleet).
   Aurelion, the Eternal Bastion: Fortress Artillery (shells lobbed from batteries all along the walls), Defensive Spire Activation (three
   spires charge and lightning leaps to the ships), Celestial Shield Matrix (a wall of hexes drives down through the fleet), Rampart Cannon
   (the main gun gathers light and fires one great beam), and its signature, Eternal Core Exposure (the walls part, the core blazes and its
   beams sweep round). The Ascendant: Sanctuary Breach (it leaps and slams down, a shockwave and flying rubble), Bastion's Wrath (it tears
   a wall off and hurls it), Fortress Artillery, Bulwark Charge (a wall of light rams through the fleet), and Eternal Core Exposure as a
   beam from its chest sweeping the whole line. Its body answers: it rises and slams, leans into the throw and the charge; Nexaris swells
   as it blooms. */
Object.assign(BMV_DUR, { rootlash: 2.2, seeds: 2.4, siphon: 2.6, bloom: 2.4, spores: 2.8, worldroot: 3.4, barrage: 2.6, spires: 2.4, matrix: 2.4, cannon: 2.8, core: 3.4, slam: 2.2, wallthrow: 2.6, charge: 2.2, corebeam: 3.2 });
{ const mv = (k, seq, sig, nm) => { BMV[k].seq = seq; BMV[k].sig = sig; BMV_NM[k] = nm; };
  mv("pn_nex", ["rootlash", "seeds", "siphon", "bloom", "spores"], "worldroot", { rootlash: "Root Lash", seeds: "Seed Bombardment", siphon: "Sap Siphon", bloom: "Canopy Bloom", spores: "Spore Storm", worldroot: "The Worldroot Wakes" });
  mv("pn_aur", ["barrage", "spires", "matrix", "cannon"], "core", { barrage: "Fortress Artillery", spires: "Defensive Spire Activation", matrix: "Celestial Shield Matrix", cannon: "Rampart Cannon", core: "Eternal Core Exposure" });
  mv("pn_aurs", ["slam", "wallthrow", "barrage", "charge"], "corebeam", { slam: "Sanctuary Breach", wallthrow: "Bastion's Wrath", barrage: "Fortress Artillery", charge: "Bulwark Charge", corebeam: "Eternal Core Exposure" }); }
const MV976 = new Set(Object.keys({ rootlash: 1, seeds: 1, siphon: 1, bloom: 1, spores: 1, worldroot: 1, barrage: 1, spires: 1, matrix: 1, cannon: 1, core: 1, slam: 1, wallthrow: 1, charge: 1, corebeam: 1 }));
const h976 = (a, x) => { const v = Math.sin(a * 127.1 + x * 311.7) * 43758.5453; return v - Math.floor(v); };
function mv976(ctx, b, T, W, H, d, lo, t) { const k = epicKey(b); if (!k || !BMV[k] || !b.scC) return; const A = (b.bmA || []).filter(m => MV976.has(m.a)); if (!A.length) return;
  const cx = b.scC.x, cy = b.scC.y, C = a => `rgba(${BMV[k].col},${a})`, foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== "d" && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const gl = (c, x, y, r, a) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 45); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 12); };
  const pick = (m, j) => fx.length ? fx[Math.floor(h976(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * h976(m.seed, j)), y: H * .78 };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const m of A) { const D = BMV_DUR[m.a], u = (T - m.t0) / D; if (u < 0 || u > 1.05) continue; const once = (key, f) => { if (!m[key]) { m[key] = 1; f(); } }, fade = Math.min(1, u / .08, (1.05 - u) / .2);
    const hitIf = (test, size) => { const hit = m.h976 || (m.h976 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 120, size, Object.keys(hit).length % 3 === 1); }); };
    const snd = (f) => { try { f(); } catch (e) {} };
    switch (m.a) {
      /* ----- Nexaris ----- */
      case "rootlash": { const n = lo ? 3 : 5; for (let j = 0; j < n; j++) { const P = pick(m, j), g = clamp(u / .4, 0, 1), sw = u > .4 ? Math.sin(clamp((u - .4) / .45, 0, 1) * Math.PI) : 0, ex = P.x + (j % 2 ? 1 : -1) * W * .25 * sw, ey = P.y - H * .02, sx = cx + (j - (n - 1) / 2) * W * .06, sy = cy + H * .05;
          const q1x = sx + (ex - sx) * .3 + (j % 2 ? -1 : 1) * W * .15, q1y = sy + (ey - sy) * .2, q2x = sx + (ex - sx) * .7, q2y = ey - H * .12, L = g * (u > .85 ? 1 - (u - .85) / .2 : 1);
          if (L <= 0) continue; ctx.save(); ctx.beginPath(); const N = 24; for (let s2 = 0; s2 <= N * L; s2++) { const v = s2 / N, x = (1 - v) ** 3 * sx + 3 * (1 - v) ** 2 * v * q1x + 3 * (1 - v) * v * v * q2x + v ** 3 * ex, y = (1 - v) ** 3 * sy + 3 * (1 - v) ** 2 * v * q1y + 3 * (1 - v) * v * v * q2y + v ** 3 * ey; s2 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
          ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; ctx.strokeStyle = "rgba(34,52,22,1)"; ctx.lineWidth = 15 * d; ctx.stroke(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = C(.9); ctx.lineWidth = 3 * d; ctx.setLineDash([9 * d, 7 * d]); ctx.lineDashOffset = -t * .05; ctx.stroke(); ctx.restore(); }
        if (u > .4) { once("b1", () => { big(9); snd(() => mimSfx("whip", 0)); }); hitIf(p => true, 1.5); } break; }
      case "seeds": { const n = lo ? 5 : 9; for (let j = 0; j < n; j++) { const P = pick(m, j + 7), t0 = j * .04, v = clamp((u - t0) / .55, 0, 1); if (u < t0) continue; const sx = cx + (h976(m.seed, j) - .5) * W * .3, sy = cy - H * .08;
          if (v < 1) { const x = sx + (P.x - sx) * v, y = sy + (P.y - sy) * v - Math.sin(v * Math.PI) * H * .22; ctx.globalAlpha = fade; ctx.strokeStyle = C(.35); ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(sx + (P.x - sx) * v * .8, sy + (P.y - sy) * v * .8 - Math.sin(v * .8 * Math.PI) * H * .22); ctx.lineTo(x, y); ctx.stroke(); gl("rgba(190,255,120,1)", x, y, 9 * d, .95); gl(C(1), x, y, 18 * d, .5); }
          else { const e = clamp((u - t0 - .55) / .35, 0, 1); if (e >= 1) continue; ctx.globalAlpha = (1 - e) * fade; ctx.strokeStyle = C(1); ctx.lineWidth = 2.5 * d; for (let r = 0; r < 8; r++) { const a = r / 8 * TAU + j; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(P.x + Math.cos(a) * 34 * d * (.3 + e), P.y + Math.sin(a) * 26 * d * (.3 + e)); ctx.stroke(); } gl("rgba(220,255,160,1)", P.x, P.y, 30 * d * (1 - e * .5), (1 - e)); } }
        if (u > .6) { once("b1", () => { big(8); snd(() => SFX.blast(1.8, 0)); }); hitIf(p => true, 1.3); } break; }
      case "siphon": { const n = Math.min(lo ? 4 : 8, Math.max(1, fx.length)); const k2 = clamp(u / .2, 0, 1) * (u > .85 ? (1.05 - u) / .2 : 1); for (let j = 0; j < n; j++) { const P = fx.length ? fx[Math.floor(j * fx.length / n)] : pick(m, j);
          ctx.globalAlpha = .55 * k2; ctx.strokeStyle = "rgba(255,190,80,1)"; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.quadraticCurveTo((P.x + cx) / 2 + (j % 2 ? 1 : -1) * W * .06, (P.y + cy) / 2, cx, cy); ctx.stroke();
          for (let q = 0; q < (lo ? 2 : 5); q++) { const v = ((t * .0006 + q / 5 + j * .13) % 1), x = (1 - v) ** 2 * P.x + 2 * (1 - v) * v * ((P.x + cx) / 2 + (j % 2 ? 1 : -1) * W * .06) + v * v * cx, y = (1 - v) ** 2 * P.y + 2 * (1 - v) * v * (P.y + cy) / 2 + v * v * cy; gl("rgba(255,210,110,1)", x, y, 7 * d, k2); } }
        gl(C(1), cx, cy, W * .18 * (.6 + .4 * u), .35 * k2); if (u > .3) { once("b1", () => snd(() => mimSfx("hum", 0))); hitIf(p => h976(m.seed, p.x) < (u - .3) * 1.6, .9); } break; }
      case "bloom": { const k2 = clamp(u / .55, 0, 1), x = mx, y = my - H * .05, R = W * .3 * (.35 + .65 * k2); ctx.globalAlpha = fade * (u < .7 ? .85 : (1 - u) / .3);
          for (let p = 0; p < 8; p++) { const a = p / 8 * TAU + t * .0004, op = k2 * .9; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1, .5); const g = ctx.createRadialGradient(R * .5 * op, 0, 0, R * .5 * op, 0, R * .5); g.addColorStop(0, "rgba(255,240,200,.6)"); g.addColorStop(.6, C(.45)); g.addColorStop(1, C(0)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(R * .5 * op, 0, R * .5, R * .18, 0, 0, TAU); ctx.fill(); ctx.restore(); }
          gl("rgba(255,230,140,1)", x, y, W * .06 * (1 + k2), fade);
          if (u > .55) { const e = (u - .55) / .45; once("b1", () => { big(11); snd(() => SFX.blast(2.2, 0)); }); ctx.globalAlpha = (1 - e) * .9; ctx.strokeStyle = "rgba(255,240,180,1)"; ctx.lineWidth = 6 * d * (1 - e); ctx.beginPath(); ctx.ellipse(x, y, R * (1 + e * 1.4), R * .5 * (1 + e * 1.4), 0, 0, TAU); ctx.stroke(); hitIf(p => Math.hypot(p.x - x, (p.y - y) * 2) < R * (1 + e * 1.4), 1.6); } break; }
      case "spores": { const n = lo ? 30 : 90; for (let j = 0; j < n; j++) { const x0 = W * h976(m.seed, j), v = clamp((u - h976(m.seed + 1, j) * .35) / .65, 0, 1); if (v <= 0) continue; const x = x0 + Math.sin(t * .002 + j) * W * .03, y = cy + (my + H * .1 - cy) * v;
          gl(j % 4 ? "rgba(190,130,255,1)" : C(1), x, y, (4 + 5 * h976(m.seed + 2, j)) * d, fade * (1 - v * .4) * .8); }
        if (u > .25) { once("b1", () => snd(() => mimSfx("hum", 0))); hitIf(p => p.y < cy + (my + H * .1 - cy) * ((u - .25) / .75) + H * .03 && h976(m.seed, p.x + p.y) < .9, .8); } break; }
      case "worldroot": { const n = lo ? 3 : 5; for (let j = 0; j < n; j++) { const x = W * (j + .5) / n + (h976(m.seed, j) - .5) * W * .08, v = clamp((u - .12 - j * .05) / .35, 0, 1), top = H * (1.05 - .62 * v * (.8 + .3 * h976(m.seed + 1, j))), wd = W * (.07 + .03 * h976(m.seed + 2, j));
          if (v <= 0) continue; ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; ctx.fillStyle = "rgba(26,40,18,1)"; ctx.beginPath(); ctx.moveTo(x - wd, H * 1.05); ctx.quadraticCurveTo(x - wd * .6 + Math.sin(j) * wd, (top + H) / 2, x + Math.sin(j * 3) * wd * .4, top); ctx.quadraticCurveTo(x + wd * .6, (top + H) / 2, x + wd, H * 1.05); ctx.fill(); ctx.restore();
          ctx.globalAlpha = fade * .9; ctx.strokeStyle = C(1); ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.moveTo(x, H * 1.05); ctx.quadraticCurveTo(x + Math.sin(j) * wd * .3, (top + H) / 2, x + Math.sin(j * 3) * wd * .4, top); ctx.stroke(); gl(C(1), x, top, wd * .9, fade * .8); }
        if (u < .15) { ctx.globalAlpha = u / .15 * .5; ctx.fillStyle = C(.25); ctx.fillRect(0, H * .8, W, H * .2); }
        if (u > .2) { once("b1", () => { big(26); snd(() => { SFX.blast(2.8, 0); levRoar(); }); }); hitIf(p => true, 2.4); } break; }
      /* ----- Aurelion, the Eternal Bastion ----- */
      case "barrage": { const n = lo ? 7 : 14; for (let j = 0; j < n; j++) { const P = pick(m, j + 2), t0 = h976(m.seed + 5, j) * .35, v = clamp((u - t0) / .45, 0, 1); if (u < t0) continue; const sx = cx + (j / (n - 1) - .5) * W * .7, sy = cy + H * (.02 + .05 * Math.abs(j / (n - 1) - .5));
          if (v < 1) { const x = sx + (P.x - sx) * v, y = sy + (P.y - sy) * v - Math.sin(v * Math.PI) * H * .18; gl("rgba(255,240,200,1)", x, y, 6 * d, .95); ctx.globalAlpha = .5 * fade; ctx.strokeStyle = C(1); ctx.lineWidth = 2 * d; const v2 = Math.max(0, v - .12); ctx.beginPath(); ctx.moveTo(sx + (P.x - sx) * v2, sy + (P.y - sy) * v2 - Math.sin(v2 * Math.PI) * H * .18); ctx.lineTo(x, y); ctx.stroke(); if (v < .1) gl(C(1), sx, sy, 16 * d, 1 - v * 10); }
          else { const e = clamp((u - t0 - .45) / .25, 0, 1); if (e < 1) { gl("rgba(255,220,150,1)", P.x, P.y, 26 * d * (.5 + e), 1 - e); if (!m["bb" + j]) { m["bb" + j] = 1; aexBoom(b, P.x, P.y, t, 1.1, j % 4 === 0); } } } }
        once("b1", () => snd(() => SFX.blast(1.6, 0))); if (u > .5) once("b2", () => big(7)); break; }
      case "spires": { const S = [-.25, 0, .25].map(o => ({ x: cx + o * W, y: cy - H * .06 })); const ch = clamp(u / .4, 0, 1);
        for (const s of S) { gl(C(1), s.x, s.y, 14 * d * (.4 + ch), .9 * fade); gl("rgba(255,255,255,1)", s.x, s.y, 6 * d * (.4 + ch), fade); }
        if (u > .4) { once("b1", () => { big(8); snd(() => mimSfx("hum", 0)); }); const fr = Math.floor(t / 70); fx.slice(0, lo ? 4 : 9).forEach((P, j) => { const s = S[j % 3]; ctx.globalAlpha = fade * .9; ctx.strokeStyle = j % 2 ? C(1) : "rgba(255,255,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(s.x, s.y); for (let q = 1; q < 8; q++) { const v = q / 8; ctx.lineTo(s.x + (P.x - s.x) * v + (h976(fr, j * 9 + q) - .5) * 24 * d, s.y + (P.y - s.y) * v + (h976(fr + 1, j * 9 + q) - .5) * 24 * d); } ctx.lineTo(P.x, P.y); ctx.stroke(); gl(C(1), P.x, P.y, 14 * d, fade); }); hitIf(p => true, 1.2); } break; }
      case "matrix": { const k2 = clamp((u - .2) / .7, 0, 1), y = cy + H * .08 + (my + H * .15 - cy - H * .08) * k2, s = 16 * d, a = fade * (u < .2 ? u / .2 : 1);
        ctx.globalAlpha = a * .75; ctx.strokeStyle = C(1); ctx.lineWidth = 1.5 * d; for (let r = 0; r < 2; r++) for (let x = -s; x < W + s; x += s * 1.75) { const hx = x + (r ? s * .87 : 0), hy = y + r * s * 1.5; ctx.beginPath(); for (let q = 0; q <= 6; q++) { const g = q * TAU / 6 + Math.PI / 6; ctx[q ? "lineTo" : "moveTo"](hx + Math.cos(g) * s, hy + Math.sin(g) * s); } ctx.stroke(); }
        ctx.globalAlpha = a * .25; ctx.fillStyle = C(1); ctx.fillRect(0, y - s, W, s * 3.5); if (u > .2) { once("b1", () => { big(9); snd(() => SFX.shield && SFX.shield(0)); }); hitIf(p => p.y < y + s * 2, 1.3); } break; }
      case "cannon": { const sx = cx, sy = cy + H * .04, ch = clamp(u / .45, 0, 1);
        if (u < .45) { for (let q = 0; q < (lo ? 8 : 20); q++) { const a = h976(m.seed, q) * TAU, r = W * .25 * (1 - ((ch + h976(m.seed + 1, q)) % 1)); gl(C(1), sx + Math.cos(a) * r, sy + Math.sin(a) * r * .6, 5 * d, .8); } gl("rgba(255,255,255,1)", sx, sy, 30 * d * ch, ch); }
        else { const e = (u - .45) / .55, wdt = 26 * d * Math.sin(Math.min(1, e * 1.3) * Math.PI) + 4 * d, dx = mx - sx, dy = my - sy, L = Math.hypot(dx, dy) * 1.6; once("b1", () => { big(16); snd(() => SFX.megaBeam && SFX.megaBeam(0)); });
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.atan2(dy, dx)); for (const [w2, c2] of [[1, C(.9)], [.4, "rgba(255,255,255,1)"]]) { ctx.globalAlpha = fade; ctx.fillStyle = c2; ctx.fillRect(0, -wdt * w2 / 2, L, wdt * w2); } ctx.restore();
          hitIf(p => { const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy), px = p.x - sx, py = p.y - sy; return Math.abs(px * uy - py * ux) < W * .12; }, 1.8); } break; }
      case "core": { const op = clamp(u / .3, 0, 1);
        ctx.globalAlpha = fade; ctx.fillStyle = "rgba(255,255,255,1)"; ctx.fillRect(cx - 3 * d - op * 10 * d, cy - H * .12, 6 * d + op * 20 * d, H * .24); gl("rgba(255,250,220,1)", cx, cy, W * .25 * op, op * fade);
        if (u > .3) { const e = (u - .3) / .7; once("b1", () => { big(24); snd(() => { SFX.megaBeam && SFX.megaBeam(0); SFX.blast(2.6, 0); }); });
          for (let q = 0; q < (lo ? 5 : 8); q++) { const a = q / 8 * TAU + e * 1.4, L = Math.hypot(W, H); ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.globalAlpha = fade * .8; ctx.fillStyle = C(1); ctx.fillRect(0, -9 * d, L, 18 * d); ctx.fillStyle = "rgba(255,255,255,1)"; ctx.fillRect(0, -3 * d, L, 6 * d); ctx.restore(); }
          hitIf(p => true, 2.4); } break; }
      /* ----- Aurelion Ascendant ----- */
      case "slam": { if (u > .45) { const e = clamp((u - .45) / .55, 0, 1), R = W * (.1 + 1.1 * e); once("b1", () => { big(20); snd(() => { SFX.blast(2.6, 0); levRoar(); }); });
          ctx.globalAlpha = (1 - e) * fade; ctx.strokeStyle = C(1); ctx.lineWidth = 10 * d * (1 - e) + 2 * d; ctx.beginPath(); ctx.ellipse(cx, my, R, R * .28, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,1)"; ctx.lineWidth *= .35; ctx.stroke();
          ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "rgba(120,110,90,1)"; for (let q = 0; q < (lo ? 8 : 20); q++) { const a = h976(m.seed, q) * TAU, r = R * (.5 + .5 * h976(m.seed + 1, q)), x = cx + Math.cos(a) * r, y = my + Math.sin(a) * r * .28 - Math.sin(e * Math.PI) * H * .08 * h976(m.seed + 2, q), z = (4 + 6 * h976(m.seed + 3, q)) * d; ctx.globalAlpha = (1 - e) * fade; ctx.fillRect(x - z / 2, y - z / 2, z, z); } ctx.globalCompositeOperation = "lighter";
          hitIf(p => Math.hypot(p.x - cx, (p.y - my) / .28) < R, 1.8); } break; }
      case "wallthrow": { const lift = clamp(u / .3, 0, 1), v = clamp((u - .3) / .45, 0, 1), sx = cx + W * .22, sy = cy - H * .05 * lift, x = sx + (mx - sx) * v, y = sy + (my - sy) * v - Math.sin(v * Math.PI) * H * .15, rot = v * 5;
        if (u < .75) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; const w2 = W * .16, h2 = W * .08; ctx.fillStyle = "rgba(170,160,130,1)"; ctx.fillRect(-w2 / 2, -h2 / 2, w2, h2); ctx.strokeStyle = "rgba(90,80,60,1)"; ctx.lineWidth = 1.5 * d; for (let r = 1; r < 3; r++) { ctx.beginPath(); ctx.moveTo(-w2 / 2, -h2 / 2 + r * h2 / 3); ctx.lineTo(w2 / 2, -h2 / 2 + r * h2 / 3); ctx.stroke(); } ctx.strokeStyle = C(1); ctx.globalCompositeOperation = "lighter"; ctx.lineWidth = 2 * d; ctx.strokeRect(-w2 / 2, -h2 / 2, w2, h2); ctx.restore(); }
        else { const e = (u - .75) / .3; once("b1", () => { big(18); snd(() => SFX.blast(2.6, 0)); }); gl("rgba(255,230,170,1)", mx, my, W * .2 * (.5 + e), (1 - e) * fade); hitIf(p => Math.hypot(p.x - mx, p.y - my) < W * .32, 2); } break; }
      case "charge": { const v = clamp((u - .15) / .7, 0, 1), y = cy + H * .1 + (my + H * .2 - cy - H * .1) * v, a = fade * (u < .15 ? u / .15 : 1);
        ctx.globalAlpha = a * .8; ctx.strokeStyle = C(1); ctx.lineWidth = 8 * d; ctx.beginPath(); ctx.ellipse(W / 2, y, W * .6, H * .05, 0, Math.PI, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,1)"; ctx.lineWidth = 3 * d; ctx.stroke();
        for (let q = 0; q < (lo ? 6 : 14); q++) { const x = W * h976(m.seed, q); ctx.globalAlpha = a * .4; ctx.lineWidth = 1.5 * d; ctx.strokeStyle = C(1); ctx.beginPath(); ctx.moveTo(x, y - H * .12); ctx.lineTo(x, y - H * .03); ctx.stroke(); }
        if (u > .15) { once("b1", () => { big(12); snd(() => mimSfx("whip", 0)); }); hitIf(p => p.y < y + H * .02, 1.6); } break; }
      case "corebeam": { const ch = clamp(u / .35, 0, 1), sx = cx, sy = cy + H * .03; gl("rgba(255,255,255,1)", sx, sy, 36 * d * ch, ch * fade); gl(C(1), sx, sy, W * .14 * ch, .7 * ch * fade);
        if (u > .35) { const e = (u - .35) / .65, tx = W * (.05 + .9 * e), ty = my, wdt = 22 * d; once("b1", () => { big(24); snd(() => SFX.megaBeam && SFX.megaBeam(0)); });
          ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.atan2(ty - sy, tx - sx)); const L = Math.hypot(tx - sx, ty - sy) * 1.5; ctx.globalAlpha = fade; ctx.fillStyle = C(.9); ctx.fillRect(0, -wdt / 2, L, wdt); ctx.fillStyle = "rgba(255,255,255,1)"; ctx.fillRect(0, -wdt / 5, L, wdt / 2.5); ctx.restore();
          gl("rgba(255,240,200,1)", tx, ty, 40 * d, fade); hitIf(p => p.x < tx + W * .05, 2.2); } break; }
    } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv976(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }
/* the body answers: Aurelion's Ascendant rises and slams down, leans into a throw and a charge; Nexaris swells as it blooms and when it wakes */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || !(q.k === "pn_aurs" || q.k === "pn_aur" || q.k === "pn_nex")) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    let dy = 0, dx = 0, sc = 1; for (const m of b.bmA || []) { const D = BMV_DUR[m.a]; if (!D || !MV976.has(m.a)) continue; const u = (T - m.t0) / D; if (u < 0 || u > 1) continue;
      if (m.a === "slam") dy += u < .45 ? -Math.sin(u / .45 * Math.PI / 2) * Lr * .18 : (u < .52 ? -Lr * .18 * (1 - (u - .45) / .07) : Math.sin((u - .52) / .48 * Math.PI) * Lr * .03 * (1 - u));
      else if (m.a === "wallthrow") { dx += (u < .3 ? u / .3 : u < .5 ? 1 - (u - .3) / .2 * 2 : -1 + (u - .5) * 2) * Lr * .05; dy -= Math.sin(clamp(u / .3, 0, 1) * Math.PI) * Lr * .04; }
      else if (m.a === "charge") { dy += Math.sin(clamp((u - .05) / .5, 0, 1) * Math.PI) * Lr * .06; sc *= 1 + Math.sin(clamp((u - .05) / .5, 0, 1) * Math.PI) * .05; }
      else if (m.a === "bloom" || m.a === "worldroot") sc *= 1 + Math.sin(clamp(u / .6, 0, 1) * Math.PI) * (m.a === "worldroot" ? .08 : .05);
      else if (m.a === "rootlash" || m.a === "cannon") sc *= 1 + Math.sin(clamp(u / .5, 0, 1) * Math.PI) * .03; }
    if (!dx && !dy && sc === 1) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); try { return s0(ctx, b, q, i, cx, cy, Lr, T, real); } finally { ctx.restore(); } }; }
