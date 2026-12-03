/* ---------- v1003 Ifryx: HELLFIRE OVERDRIVE (owner: "ifryx should have a unique Hellfire Overdrive attack") ----------
   His last signature, once, late in the fight, in either form (the Celestial Flame lets the hellfire through for it).
   IGNITION: he drives both fists into the ground; the light goes red and black, embers start to rise everywhere and burning cracks race out
   from him toward the fleet under a rumble. THE GATE: a burning sigil opens under the fleet, its ring of runes turning, flames licking up its
   edge. OVERDRIVE: he rears up and roars with his arms flung wide, a pillar of hellfire tears up into the sky behind him and a ring of flame
   rolls out from him across the whole field, swallowing every ship, with black smoke boiling up behind it. AFTERMATH: the field burns low,
   ash falls, the red drains away. */
const IFX_FAM = k => k === "pn_ifx" || k === "pn_ifxf";
BMV_DUR.ifxod = 8; BMV_NM.pn_ifx.ifxod = "Hellfire Overdrive"; BMV_NM.pn_ifxf.ifxod = "Hellfire Overdrive";
IFX_POSE.ifxod = [.45, IFX_POSE.erupt[2], IFX_POSE.cataclysm[1], 1];   /* fists into the ground, then rearing up to roar, arms flung wide */
{ const a0 = bmvAdd; bmvAdd = function (b, v) { const k = bmvKey(b); if (IFX_FAM(k)) { const q = b.Q[v.s], A = b.bmA || (b.bmA = []), last = A[A.length - 1], end = b.end && b.end < 1e8 ? b.end : 40;
      if (q && q.side === b.superSide && !A.some(x => x.od) && v.t > end * .78 && A.filter(x => x.sig).length >= 1 && !(last && v.t - last.t0 < BMV_DUR[last.a] + .7)) { A.push({ a: "ifxod", t0: v.t, e: v.e, seed: A.length * 7 % 13, sig: 1, od: 1, nm: "Hellfire Overdrive" }); return; } }
    return a0.apply(this, arguments); }; }
const ifxOdU = (b, T) => { for (const m of (b && b.bmA) || []) if (m.a === "ifxod") { const u = (T - m.t0) / BMV_DUR.ifxod; if (u >= -.02 && u <= 1.05) return { u: clamp(u, 0, 1), m }; } return null; };
function ifxOdSnd(kind) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, R = Math.random, o = efxOut(t, 0, kind === "boom" ? .55 : .35, kind === "rumble" ? 4 : kind === "boom" ? 4 : 3); if (!o) return;
    if (kind === "rumble") { efxNz(o, t, "lowpass", 140, 60, .8, .35, 1.2, 3.6, .6); efxOsc(o, t, "sine", 38, 31, .32, 1.4, 3.6); for (let i = 0; i < 10; i++) efxNz(o, t + .4 + R() * 3, "bandpass", 300 + R() * 500, 200, 4, .08, .01, .2); }   /* the ground giving way */
    else if (kind === "boom") { efxOsc(o, t, "sine", 70, 20, .7, .003, 2.6); efxNz(o, t, "lowpass", 3000, 80, .6, .45, .004, 1.8); efxNz(o, t + .05, "bandpass", 500, 2500, .8, .3, .4, 2.6, .7); for (let i = 0; i < 40; i++) efxNz(o, t + .2 + R() * 2.6, "highpass", 2500 + R() * 3000, 2000, 1, .06 + R() * .06, .001, .02 + R() * .03); }   /* the blast, the whoosh, the fire crackling */
    else if (kind === "crackle") for (let i = 0; i < 30; i++) efxNz(o, t + R() * 2.6, "highpass", 2000 + R() * 4000, 1500, 1, .05 + R() * .07, .001, .02 + R() * .03); } catch (e) {} }
function mv1003(ctx, b, T, W, H, d, lo, t) { const O = ifxOdU(b, T); if (!O || !b.scC) return; const { u, m } = O, cx = b.scC.x, cy = b.scC.y, foes = [], fx = [];
  b.Q.forEach((q, i) => { if (q && q.side !== b.superSide && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const m0 = Math.min(W, H), gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const once = (k, f) => { if (!m[k]) { m[k] = 1; try { f(); } catch (e) {} } }, big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, Math.min(.2, s / 90)); };
  const FIRE = "rgba(255,110,25,1)", HOT = "rgba(255,210,120,1)", WHITE = "rgba(255,245,220,1)", BLOOD = "rgba(200,20,10,1)", q = lo ? .4 : 1;
  const base = { x: cx, y: cy + m0 * .2 }, fade = Math.min(1, u / .05, (1.03 - u) / .12);
  /* the light goes red and black */
  ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .5 * Math.min(1, u / .12) * (u > .85 ? (1 - u) / .15 : 1); ctx.fillStyle = "rgba(40,3,0,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  once("s0", () => { ifxOdSnd("rumble"); big(6); });
  /* embers rising everywhere */
  for (let j = 0; j < 90 * q; j++) { const sp = .05 + .08 * h976(j, 1), ph = (h976(j, 2) + t * sp * .001) % 1, x = W * h976(j, 3) + Math.sin(t * .001 + j) * 14 * d, y = H * (1.05 - ph * 1.15); gl(j % 4 ? FIRE : HOT, x, y, (2 + 3 * h976(j, 4)) * d, Math.sin(ph * Math.PI) * .9 * fade); }
  /* burning cracks racing out from him to the fleet */
  if (u > .04) { const k = clamp((u - .04) / .3, 0, 1); for (let j = 0; j < (lo ? 4 : 8); j++) { const P = fx.length ? fx[j % fx.length] : { x: W * (.1 + .8 * j / 7), y: H * .85 }, ex = base.x + (P.x - base.x) * k, ey = base.y + (P.y - base.y) * k;
      ctx.beginPath(); ctx.moveTo(base.x, base.y); for (let s = 1; s <= 10; s++) { const f = s / 10; if (f > k) break; ctx.lineTo(base.x + (P.x - base.x) * f + (h976(m.seed + j, s) - .5) * 26 * d, base.y + (P.y - base.y) * f + (h976(m.seed + j, s + 20) - .5) * 14 * d); } ctx.lineTo(ex, ey);
      for (const [w, c, a] of [[9, BLOOD, .35], [4, FIRE, .7], [1.5, HOT, .9]]) { ctx.globalAlpha = a * fade; ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.stroke(); } gl(HOT, ex, ey, 10 * d, .8 * fade); } }
  /* the gate: a burning sigil under the fleet */
  if (u > .2 && u < .82) { const k = clamp((u - .2) / .2, 0, 1), R = m0 * .34 * (.6 + .4 * k), rot = t * .0004, A = fade * Math.min(1, (.82 - u) / .08);
    ctx.globalAlpha = .8 * A; ctx.strokeStyle = FIRE; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.ellipse(mx, my, R, R * .32, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 1.5 * d; ctx.strokeStyle = HOT; ctx.beginPath(); ctx.ellipse(mx, my, R * .86, R * .86 * .32, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); for (let j = 0; j <= 7; j++) { const a = rot + j * 3 * TAU / 7; ctx[j ? "lineTo" : "moveTo"](mx + Math.cos(a) * R * .84, my + Math.sin(a) * R * .84 * .32); } ctx.globalAlpha = .55 * A * k; ctx.strokeStyle = BLOOD; ctx.lineWidth = 2 * d; ctx.stroke();   /* a seven-pointed star */
    for (let j = 0; j < 21; j++) { const a = -rot * 1.6 + j / 21 * TAU, x = mx + Math.cos(a) * R * .93, y = my + Math.sin(a) * R * .93 * .32; ctx.globalAlpha = .7 * A; ctx.strokeStyle = HOT; ctx.lineWidth = 1.4 * d; ctx.beginPath(); ctx.moveTo(x - 4 * d, y - 3 * d); ctx.lineTo(x, y + 3 * d); ctx.lineTo(x + 4 * d, y - 3 * d); ctx.stroke(); }   /* its runes */
    for (let j = 0; j < 36 * q; j++) { const a = j / 36 * TAU + rot * 2, x = mx + Math.cos(a) * R, y = my + Math.sin(a) * R * .32, fl = .5 + .5 * Math.sin(t * .012 + j * 1.7); for (let z = 0; z < 4; z++) gl(z < 2 ? FIRE : HOT, x, y - z * 7 * d * (1 + fl), (9 - z * 1.8) * d * (.7 + .5 * fl), .55 * A * k); }   /* flames licking up its edge */
    for (const p of fx) gl(BLOOD, p.x, p.y, 18 * d, .25 * A * k); }
  /* OVERDRIVE: the pillar and the ring of flame */
  if (u > .45) { const e = clamp((u - .45) / .33, 0, 1), A = fade * (u < .8 ? 1 : 1 - (u - .8) / .2);
    once("s1", () => { ifxOdSnd("boom"); try { levRoar(); } catch (er) {} try { SFX.blast(2.9, 0); } catch (er) {} big(30); });
    if (u > .5) once("s2", () => ifxOdSnd("crackle"));
    /* the pillar of hellfire behind him */ const ph = Math.min(1, e * 2.2); for (let j = 0; j < 30 * q; j++) { const f = j / 30, y = cy + m0 * .15 - f * H * 1.1 * ph, wob = Math.sin(t * .01 + j * .9) * m0 * .025 * (1 - f * .5); gl(f < .15 ? HOT : j % 3 ? FIRE : BLOOD, cx + wob, y, m0 * (.09 - f * .05) * (1 + .2 * Math.sin(t * .02 + j)), .34 * A); } gl(HOT, cx, cy + m0 * .1, m0 * .08, .4 * A * (1 - e * .6));
    /* the ring of flame rolling out over the field */ const RR = Math.hypot(W, H) * .95 * ifxEzo(e), n = Math.round(80 * q);
    const tong = (c, x, y, w, h, a) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - w, y - h * 1.6, w * 2, h * 2); };   /* a flame tongue: a glow stretched upward */
    ctx.globalAlpha = .5 * A; ctx.strokeStyle = FIRE; ctx.lineWidth = 14 * d * (1 - e * .5); ctx.beginPath(); ctx.ellipse(cx, cy + m0 * .12, RR, RR * .42, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = .6 * A; ctx.strokeStyle = HOT; ctx.lineWidth = 4 * d; ctx.stroke();   /* the burning front on the ground */
    const n2 = Math.round(150 * q); for (let j = 0; j < n2; j++) { const a = j / n2 * TAU, x = cx + Math.cos(a) * RR, y = cy + Math.sin(a) * RR * .42 + m0 * .12, fl = .5 + .5 * Math.sin(t * .017 + j * 2.3) * Math.sin(t * .006 + j), hgt = m0 * (.05 + .12 * fl) * (1.1 - e * .5);
      if (x < -60 || x > W + 60 || y < -80 || y > H + 60) continue; tong(FIRE, x, y, 11 * d, hgt, .32 * A); tong(HOT, x, y, 6 * d, hgt * .6, .38 * A); if (j % 3 === 0) tong(WHITE, x, y, 3 * d, hgt * .3, .3 * A); }
    for (let j = 0; j < n / 2; j++) { const a = j / (n / 2) * TAU + .3, r2 = RR * (.55 + .4 * h976(m.seed, j)), x = cx + Math.cos(a) * r2, y = cy + Math.sin(a) * r2 * .42 + m0 * .12; gl(BLOOD, x, y, 20 * d, .18 * A); }   /* burning ground behind it */
    /* the ships it reaches */ const hit = m.h1003 || (m.h1003 = {}); fx.forEach((p, j) => { const i = foes[j], r = Math.hypot(p.x - cx, (p.y - cy - m0 * .12) / .42); if (hit[i] || r > RR) return; hit[i] = 1; aexBoom(b, p.x, p.y, t + 40, 2.2, j % 3 === 0); });
    /* black smoke boiling up behind the ring */ ctx.save(); ctx.globalCompositeOperation = "source-over"; for (let j = 0; j < 24 * q; j++) { const a = j / 24 * TAU + .1, r2 = RR * .8, x = cx + Math.cos(a) * r2, y = cy + Math.sin(a) * r2 * .42 + m0 * .05 - e * m0 * .1, R2 = m0 * (.06 + .05 * h976(j, 9));
      const g = ctx.createRadialGradient(x, y, 0, x, y, R2); g.addColorStop(0, "rgba(20,8,4,.5)"); g.addColorStop(1, "rgba(20,8,4,0)"); ctx.globalAlpha = A * .8 * e; ctx.fillStyle = g; ctx.fillRect(x - R2, y - R2, R2 * 2, R2 * 2); } ctx.restore(); ctx.globalCompositeOperation = "lighter"; }
  /* AFTERMATH: the field burns low and ash falls */
  if (u > .72) { const e = clamp((u - .72) / .28, 0, 1); for (const p of fx) for (let z = 0; z < 3; z++) gl(z ? FIRE : HOT, p.x + Math.sin(t * .01 + z) * 4 * d, p.y - z * 6 * d, (8 - z * 2) * d, (1 - e) * .7);
    ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "rgba(170,160,150,1)"; for (let j = 0; j < 70 * q; j++) { const x = W * h976(j, 31) + Math.sin(t * .0007 + j) * 20 * d, y = (H * h976(j, 32) + t * .02 * (.5 + h976(j, 33))) % H; ctx.globalAlpha = .45 * Math.sin(e * Math.PI); ctx.fillRect(x, y, 2 * d, 2 * d); } ctx.restore(); }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { if (IFX_FAM(epicKey(b))) { b.scr = scr; mv1003(ctx, b, T, W, H, d, lo, t); } } catch (e) {} return r; }; }
/* his body through it: driven down into the ground, then rearing up huge, shaking with the roar */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || !IFX_FAM(q.k)) return s0(ctx, b, q, i, cx, cy, Lr, T, real); const O = ifxOdU(b, T); if (!O) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const u = O.u, tt = performance.now(), dn = u < .45 ? Math.sin(clamp(u / .45, 0, 1) * Math.PI / 2) : Math.max(0, 1 - (u - .45) / .06), up = u > .45 ? Math.min(1, (u - .45) / .08) * (u < .85 ? 1 : 1 - (u - .85) / .15) : 0;
    const dy = Lr * (.05 * dn - .06 * up), sc = 1 + .1 * up, sx = up * Math.sin(tt * .06) * Lr * .006;
    ctx.save(); ctx.translate(cx + sx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); try { return s0(ctx, b, q, i, cx, cy, Lr, T, real); } finally { ctx.restore(); } }; }
