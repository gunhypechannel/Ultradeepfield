/* ---------- v977 Ifryx's own attacks, a living body, and fixes (owner: "ifryx first form looks small, still and needs way more unique
   attacks, how can we remaster that?", "is solarions outter ring supposed to be looks like it falls out of alignment mid fight?", "vespera
   is tiny, what happen?", "in the anima celestial crown right why is that guy floating near animas head") ----------
   The Celestial Flame: Solar Judgment (pillars of sunfire fall on the ships one after another), Purifying Firestorm (a column of white fire
   sweeps across the fleet), Celestial Inferno (two great wings of flame sweep down from him), and Radiant Flame Nova (he lifts the small
   sun out of his chest; it rises, swells and bursts across the whole sky). The Infernal Sovereign: Molten Meteor Storm (burning rock
   rains in at a slant), Hellfire Eruption (geysers of lava burst up under the ships), Volcanic Rupture (a fissure tears across the field
   and erupts along its length), and Infernal Cataclysm (the sky turns red, meteors and a shockwave all at once).
   His body: a slow breath and a hover that never stops, a lunge into each strike, rising for the nova, slamming down for the eruption and
   the rupture, shaking with the roar of the cataclysm. */
Object.assign(BMV_DUR, { judg: 2.6, fstorm: 2.8, wings: 2.4, radnova: 3.4, meteors: 2.8, erupt: 2.4, rupture: 2.6, cataclysm: 3.6 });
BMV.pn_ifx.seq = ["judg", "fstorm", "wings"]; BMV.pn_ifx.sig = "radnova"; BMV_NM.pn_ifx = { judg: "Solar Judgment", fstorm: "Purifying Firestorm", wings: "Celestial Inferno", radnova: "Radiant Flame Nova" };
BMV.pn_ifxf.seq = ["meteors", "erupt", "rupture"]; BMV.pn_ifxf.sig = "cataclysm"; BMV_NM.pn_ifxf = { meteors: "Molten Meteor Storm", erupt: "Hellfire Eruption", rupture: "Volcanic Rupture", cataclysm: "Infernal Cataclysm" };
const MV977 = new Set(["judg", "fstorm", "wings", "radnova", "meteors", "erupt", "rupture", "cataclysm"]);
/* in the Sovereign's fight his Celestial strikes are remapped by v972; its signature hold keeps the Cataclysm for last. His Celestial
   signature, when it comes in his own fight, is the Radiant Flame Nova */
function mv977(ctx, b, T, W, H, d, lo, t) { const k = epicKey(b); if (k !== "pn_ifx" && k !== "pn_ifxf") return; if (!b.scC) return; const A = (b.bmA || []).filter(m => MV977.has(m.a)); if (!A.length) return;
  const cx = b.scC.x, cy = b.scC.y, foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== "d" && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const gl = (c, x, y, r, a) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 45); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 12); };
  const pick = (m, j) => fx.length ? fx[Math.floor(h976(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * h976(m.seed, j)), y: H * .78 };
  const snd = f => { try { f(); } catch (e) {} };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (const m of A) { const D = BMV_DUR[m.a], u = (T - m.t0) / D; if (u < 0 || u > 1.05) continue; const once = (key, f) => { if (!m[key]) { m[key] = 1; f(); } }, fade = Math.min(1, u / .08, (1.05 - u) / .2);
    const gold = m.a === "judg" || m.a === "fstorm" || m.a === "wings" || m.a === "radnova", C1 = gold ? "rgba(255,214,120,1)" : "rgba(255,90,30,1)", C2 = gold ? "rgba(255,250,225,1)" : "rgba(255,200,90,1)";
    const hitIf = (test, size) => { const hit = m.h977 || (m.h977 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 100, size, Object.keys(hit).length % 3 === 1); }); };
    switch (m.a) {
      case "judg": { const n = lo ? 4 : 7; for (let j = 0; j < n; j++) { const P = pick(m, j), t0 = j * .09, v = (u - t0) / .4; if (v < 0 || v > 1.2) continue; const w = W * .05 * (1 - Math.abs(v - .4) * .8);
          if (v < .3) gl(C1, P.x, P.y, W * .05 * (v / .3), .7); else { const e = clamp((v - .3) / .9, 0, 1), a = (1 - e) * fade; ctx.globalAlpha = a; for (const [ww, c] of [[1, C1], [.35, C2]]) { ctx.fillStyle = c; ctx.fillRect(P.x - w * ww / 2, -H * .05, w * ww, P.y + H * .05); } gl(C2, P.x, P.y, W * .09 * (1 - e * .4), a); if (!m["j" + j]) { m["j" + j] = 1; aexBoom(b, P.x, P.y, t, 1.4, j % 2 === 0); } } }
        once("b1", () => snd(() => SFX.blast(1.8, 0))); if (u > .3) once("b2", () => big(8)); break; }
      case "fstorm": { const v = clamp((u - .1) / .8, 0, 1), x = W * (-.1 + 1.2 * v), n = lo ? 18 : 46;
        for (let j = 0; j < n; j++) { const h = j / n, a = t * .012 + j * .9, r = W * (.03 + .06 * h), y = my + H * .1 - h * (my + H * .1 - cy - H * .05); gl(j % 3 ? C1 : C2, x + Math.cos(a) * r, y, (6 + 8 * (1 - h)) * d, fade * .8); }
        gl(C1, x, my, W * .12, fade * .5); if (u > .1) { once("b1", () => { big(10); snd(() => mimSfx("whip", 0)); }); hitIf(p => p.x < x + W * .06, 1.4); } break; }
      case "wings": { const v = clamp(u / .6, 0, 1); for (const sg of [-1, 1]) { const n = lo ? 10 : 24; for (let j = 0; j < n; j++) { const f = j / (n - 1), a0 = -Math.PI / 2 - sg * (.3 + 2.0 * v * f), R = Math.hypot(W, H) * .55 * (.3 + .7 * f), x = cx + Math.cos(a0) * R * sg * -1 * -1, y = cy + Math.sin(-a0) * R * .1 + (my - cy) * v * f;
            gl(f > .7 ? C2 : C1, cx + sg * R * Math.sin(v * f * 1.6) * .8, cy + (my - cy) * Math.pow(f, .8) * v + Math.sin(f * 7 + t * .005) * 8 * d, (10 + 14 * f) * d, fade * .75); } }
        if (u > .45) { once("b1", () => { big(12); snd(() => SFX.blast(2.2, 0)); }); hitIf(p => true, 1.6); } break; }
      case "radnova": { const r1 = clamp(u / .45, 0, 1), sy = cy - H * (.05 + .18 * r1), R = W * (.04 + .1 * r1);
        if (u < .55) { gl(C2, cx, sy, R * 1.6, fade); gl(C1, cx, sy, R * 3, .6 * fade); for (let j = 0; j < (lo ? 6 : 14); j++) { const a = j / 14 * TAU + t * .002, L2 = R * (2 + Math.sin(t * .01 + j)); ctx.globalAlpha = .5 * fade; ctx.strokeStyle = C1; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R, sy + Math.sin(a) * R); ctx.lineTo(cx + Math.cos(a) * L2, sy + Math.sin(a) * L2); ctx.stroke(); } }
        else { const e = (u - .55) / .45, RR = Math.hypot(W, H) * e; once("b1", () => { big(26); snd(() => { SFX.megaBeam && SFX.megaBeam(0); SFX.blast(2.8, 0); }); }); gl(C2, cx, sy, RR * .6, (1 - e) * .9); ctx.globalAlpha = (1 - e); ctx.strokeStyle = C1; ctx.lineWidth = 14 * d * (1 - e) + 2 * d; ctx.beginPath(); ctx.arc(cx, sy, RR, 0, TAU); ctx.stroke(); hitIf(p => Math.hypot(p.x - cx, p.y - sy) < RR, 2.4); } break; }
      case "meteors": { const n = lo ? 7 : 16; for (let j = 0; j < n; j++) { const P = pick(m, j + 4), t0 = h976(m.seed, j) * .45, v = (u - t0) / .4; if (v < 0) continue; const sx = P.x - W * .55, sy = P.y - H * .75;
          if (v < 1) { const x = sx + (P.x - sx) * v, y = sy + (P.y - sy) * v; ctx.globalAlpha = fade * .7; ctx.strokeStyle = C1; ctx.lineWidth = 5 * d; ctx.beginPath(); ctx.moveTo(x - (P.x - sx) * .12, y - (P.y - sy) * .12); ctx.lineTo(x, y); ctx.stroke(); gl(C2, x, y, 9 * d, 1); }
          else if (v < 1.6) { const e = (v - 1) / .6; gl(C1, P.x, P.y, 30 * d * (.4 + e), 1 - e); if (!m["m" + j]) { m["m" + j] = 1; aexBoom(b, P.x, P.y, t, 1.2, j % 3 === 0); } } }
        once("b1", () => snd(() => SFX.blast(1.8, 0))); if (u > .4) once("b2", () => big(9)); break; }
      case "erupt": { const n = lo ? 4 : 7; for (let j = 0; j < n; j++) { const P = pick(m, j + 9), t0 = j * .06, v = (u - t0) / .5; if (v < 0 || v > 1.3) continue;
          if (v < .3) { ctx.globalAlpha = v / .3 * fade; ctx.strokeStyle = C1; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.ellipse(P.x, P.y + H * .02, 22 * d, 7 * d, 0, 0, TAU); ctx.stroke(); }
          else { const e = clamp((v - .3) / 1, 0, 1), top = P.y - H * .3 * Math.sin(Math.min(1, e * 1.6) * Math.PI / 2); ctx.globalAlpha = (1 - e) * fade; for (let q = 0; q < (lo ? 6 : 14); q++) gl(q % 3 ? C1 : C2, P.x + Math.sin(q * 2.3 + t * .01) * 10 * d, P.y - (P.y - top) * q / 14, (14 - q * .5) * d, (1 - e)); if (!m["e" + j]) { m["e" + j] = 1; aexBoom(b, P.x, P.y, t, 1.5, j % 2 === 0); } } }
        if (u > .2) once("b1", () => { big(14); snd(() => SFX.blast(2.4, 0)); }); break; }
      case "rupture": { const y = my + H * .02, v = clamp(u / .45, 0, 1), x0 = W * .05, x1 = W * (.05 + .9 * v); ctx.globalAlpha = fade; ctx.strokeStyle = C1; ctx.lineWidth = 4 * d; ctx.beginPath(); for (let q = 0; q <= 24; q++) { const x = x0 + (x1 - x0) * q / 24; ctx[q ? "lineTo" : "moveTo"](x, y + (h976(m.seed, q) - .5) * 18 * d); } ctx.stroke(); ctx.strokeStyle = C2; ctx.lineWidth = 1.5 * d; ctx.stroke();
        if (u > .45) { const e = (u - .45) / .55; once("b1", () => { big(18); snd(() => { SFX.blast(2.6, 0); levRoar(); }); }); for (let q = 0; q < (lo ? 8 : 20); q++) { const x = W * (.05 + .9 * q / 19); for (let z = 0; z < 4; z++) gl(z % 2 ? C2 : C1, x, y - H * .2 * e * (z / 4) * (.6 + .4 * h976(m.seed + 2, q)), (16 - z * 3) * d, (1 - e) * .9); } hitIf(p => Math.abs(p.y - y) < H * .2, 1.8); } break; }
      case "cataclysm": { const r1 = clamp(u / .3, 0, 1); ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .35 * r1 * fade; ctx.fillStyle = "rgba(120,10,0,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
        for (let j = 0; j < (lo ? 10 : 26); j++) { const P = pick(m, j + 20), t0 = .2 + h976(m.seed + 7, j) * .5, v = (u - t0) / .3; if (v < 0 || v > 1.5) continue; const sx = P.x + W * .4, sy = -H * .1; if (v < 1) { const x = sx + (P.x - sx) * v, y = sy + (P.y - sy) * v; ctx.globalAlpha = .8; ctx.strokeStyle = C1; ctx.lineWidth = 6 * d; ctx.beginPath(); ctx.moveTo(x + W * .05, y - H * .07); ctx.lineTo(x, y); ctx.stroke(); gl(C2, x, y, 10 * d, 1); } else { gl(C1, P.x, P.y, 36 * d, 1.5 - v); if (!m["c" + j]) { m["c" + j] = 1; aexBoom(b, P.x, P.y, t, 1.6, j % 3 === 0); } } }
        if (u > .7) { const e = (u - .7) / .3, RR = Math.hypot(W, H) * e; once("b1", () => { big(28); snd(() => { SFX.blast(2.8, 0); levRoar(); }); }); ctx.globalAlpha = 1 - e; ctx.strokeStyle = C1; ctx.lineWidth = 16 * d * (1 - e) + 2 * d; ctx.beginPath(); ctx.arc(cx, cy, RR, 0, TAU); ctx.stroke(); hitIf(p => true, 2.4); } else once("b0", () => snd(() => levRoar())); break; }
    } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv977(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }
/* his body: always breathing and hovering; lunging, rising, slamming with his strikes */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || (q.k !== "pn_ifx" && q.k !== "pn_ifxf")) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const tt = performance.now(); let dy = Math.sin(tt * .0009) * Lr * .025, dx = Math.sin(tt * .00041) * Lr * .012, sc = 1 + .018 * Math.sin(tt * .0011);
    for (const m of b.bmA || []) { if (!MV977.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u < 0 || u > 1) continue; const p = Math.sin(clamp(u / .55, 0, 1) * Math.PI);
      if (m.a === "radnova") { dy -= Math.sin(clamp(u / .6, 0, 1) * Math.PI / 2) * Lr * .08 * (u < .9 ? 1 : (1 - u) * 10); sc *= 1 + .05 * p; }
      else if (m.a === "erupt" || m.a === "rupture") dy += u < .2 ? -Lr * .06 * (u / .2) : u < .28 ? -Lr * .06 * (1 - (u - .2) / .08) + Lr * .03 * ((u - .2) / .08) : Lr * .03 * Math.max(0, 1 - (u - .28) / .3);
      else if (m.a === "cataclysm") { sc *= 1 + .06 * p; dx += Math.sin(tt * .05) * Lr * .008 * p; }
      else sc *= 1 + .045 * p; }
    ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); try { return s0(ctx, b, q, i, cx, cy, Lr, T, real); } finally { ctx.restore(); } }; }
/* Anima's objectives are parts of his painted body: no grey marker floating beside him; they sit on the painting's focus (his crown, his
   armour, his chains...) and show as a slow-burning reticle of light there */
const AN_PAINTOBJ = k => typeof PN_FX !== "undefined" && PN_FX[k] && PN_FX[k][5] === "an";
{ const f0 = shipArtSoon; shipArtSoon = function (k) { if (AN_PAINTOBJ(k) && battle && battle.pnb && battle.pnb.F && battle.pnb.F[5] === "an") return null; return f0.apply(this, arguments); }; }
{ const s0 = pnStage; pnStage = function (b, scr, W, H) { const r = s0(b, scr, W, H); try { const A = b.pnb; if (A && A.F && A.F[5] === "an" && A.src) b.Q.forEach((q, i) => { if (q && q.side === "d" && AN_PAINTOBJ(q.k) && q.role === "station" && scr[i]) scr[i] = Object.assign({}, scr[i], { x: A.src.x, y: A.src.y }); else if (q && q.side === "d" && scr[i] && scr[i].y < H * .42) scr[i] = Object.assign({}, scr[i], { y: H * .42 + (scr[i].y % 1) * 0 + (i % 3) * H * .03 }); }); } catch (e) {} return r; }; }
/* (its own guards keep to the field below his face, in front of him) and the objective's old fortress marker is not drawn over his body */
{ const f0 = drawFortress; drawFortress = function (ctx, x, y) { try { const A = battle && battle.pnb; if (A && A.F && A.F[5] === "an" && A.src && Math.abs(x - A.src.x) < 2 && Math.abs(y - A.src.y) < 2) return; } catch (e) {} return f0.apply(this, arguments); }; }
{ const p0 = pnBack; pnBack = function (ctx, b, W, H, t, T, d, lo) { const r = p0(ctx, b, W, H, t, T, d, lo); try { const A = b.pnb; if (A && A.F && A.F[5] === "an" && A.src && b.Q.some((q, i) => q && q.side === "d" && AN_PAINTOBJ(q.k) && b.n[i] > 0)) {
      const x = A.src.x, y = A.src.y, R = Math.min(W, H) * .09, c = `rgba(${A.F[2]},1)`; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = .25 + .15 * Math.sin(t * .002); ctx.drawImage(glowSprite(c), x - R * 1.6, y - R * 1.6, R * 3.2, R * 3.2);
      ctx.globalAlpha = .6; ctx.strokeStyle = c; ctx.lineWidth = 2 * d; for (let j = 0; j < 4; j++) { const a = t * .0006 + j * Math.PI / 2; ctx.beginPath(); ctx.arc(x, y, R, a, a + .9); ctx.stroke(); } ctx.restore(); } } catch (e) {} return r; }; }
