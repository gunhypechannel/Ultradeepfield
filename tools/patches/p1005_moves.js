/* ---------- v1005 Nivalor's and Vorakh's own attacks, and their overdrives (the owner's briefs) ----------
   Drawn over each move as it plays, in that Titan's terms, every one with its own sound:
   NIVALOR. Eternal Blizzard (a storm of snow and ice driven across the whole field, the light going white-blue), Glacial Rupture (crystals
   erupting under the fleet one after another, the ice cracking out to them), Absolute Zero (his core charges and a ring of freezing light
   rolls out, frosting every ship it crosses), Frozen Dominion (great crystals grow up round the field while his core and eyes blaze).
   DIAMOND DUST: THE LAST WINTER, once, late: the silence (the field dims, snow stops and hangs in the air), crystallization (motes of ice
   gather round him in turning rings, faster and faster), accumulation (his core grows blinding), DIAMOND DUST (it bursts: a storm of
   glittering crystal and white light across the field), the aftermath (frozen spires stand over the field, the last motes settle).
   VORAKH. Annihilation Cannons (the shoulder canisters charge, then two thick beams of gold), Iron Barrage (every weapon at once: streams of
   bolts raking the fleet), Titan Breaker (both fists come down: a shockwave and the ground splitting under the fleet), Reactor Overload (his
   chest reactor spins up and throws arcs of lightning into the fleet).
   WORLD ENGINE: OMEGA ANNIHILATION, once, late: weapon deployment (the shoulder assemblies swing out), accumulation (the canisters charge,
   lighting everything gold), reactor activation (the chest opens on a turning core), transformation (locks clank home, steam bursts),
   surge (lightning crawls between the cannons and the core), OMEGA (all three fire together, a golden explosion over the field), aftermath
   (smoke and steam, the reactor winding down, the visor still lit). */
const NV_FAM = k => k === "pn_niv" || k === "pn_niva", VR_FAM = k => k === "pn_vor" || k === "pn_vora";
BMV_DUR.nivod = 9; BMV_DUR.vorod = 10;
for (const k of ["pn_niv", "pn_niva"]) BMV_NM[k].nivod = "Diamond Dust: The Last Winter";
for (const k of ["pn_vor", "pn_vora"]) BMV_NM[k].vorod = "World Engine: Omega Annihilation";
{ const a0 = bmvAdd; bmvAdd = function (b, v) { const k = bmvKey(b); if (NV_FAM(k) || VR_FAM(k)) { const q = b.Q[v.s], A = b.bmA || (b.bmA = []), last = A[A.length - 1], end = b.end && b.end < 1e8 ? b.end : 40, od = NV_FAM(k) ? "nivod" : "vorod";
      if (q && q.side === b.superSide && !A.some(x => x.od) && v.t > end * .76 && A.filter(x => x.sig).length >= 1 && !(last && v.t - last.t0 < BMV_DUR[last.a] + .7)) { A.push({ a: od, t0: v.t, e: v.e, seed: A.length * 7 % 13, sig: 1, od: 1, nm: BMV_NM[k][od] }); return; } }
    return a0.apply(this, arguments); }; }
/* sound: each built in the browser on the effects bus */
function nvSnd(kind) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, R = Math.random, o = efxOut(t, 0, .5, 7); if (!o) return;
    if (kind === "wind") { efxNz(o, t, "bandpass", 500, 1400, 1.5, .3, .6, 2.4, .5); efxNz(o, t + .3, "bandpass", 1800, 700, 3, .15, .5, 2.2); efxOsc(o, t, "sine", 60, 48, .15, .8, 2.4); }   /* the blizzard's wind, howling */
    else if (kind === "crack") { for (let i = 0; i < 7; i++) { const tt = t + i * .18 + R() * .08; efxNz(o, tt, "highpass", 3000, 1800, 1, .22, .001, .07); efxOsc(o, tt, "triangle", 1700 + R() * 1400, 900, .08, .001, .25); efxOsc(o, tt, "sine", 80, 40, .2, .002, .4); } }   /* ice splitting, crystal ringing */
    else if (kind === "zero") { efxOsc(o, t, "sine", 110, 880, .12, 1.0, 1.1); efxOsc(o, t + 1, "sine", 46, 22, .5, .005, 2.4); efxNz(o, t + 1, "lowpass", 2400, 120, .8, .35, .01, 2.2); for (let i = 0; i < 14; i++) efxOsc(o, t + 1.1 + R() * 1.2, "sine", 2400 + R() * 2600, 2200, .04, .001, .5); }   /* the charge, the release, the frost tinkling */
    else if (kind === "grow") { for (let i = 0; i < 9; i++) { const tt = t + i * .2; efxNz(o, tt, "bandpass", 600 + i * 120, 1200, 4, .14, .05, .4); efxOsc(o, tt, "triangle", 300 + i * 90, 520 + i * 120, .05, .02, .6); } efxOsc(o, t, "sine", 40, 55, .25, 1.2, 2.2); }   /* crystal growing, groaning */
    else if (kind === "hush") { efxOsc(o, t, "sine", 55, 50, .18, 1.5, 3.2); efxOsc(o, t + .5, "sine", 1320, 1320, .02, 1.5, 2.6); }   /* the silence before */
    else if (kind === "spin") { const s1 = c.createOscillator(), g = c.createGain(); s1.type = "triangle"; s1.frequency.setValueAtTime(220, t); s1.frequency.exponentialRampToValueAtTime(1760, t + 3); s1.connect(g); g.connect(o); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + 2.6); g.gain.linearRampToValueAtTime(0, t + 3.2); s1.start(t); s1.stop(t + 3.3);
      for (let i = 0; i < 30; i++) efxOsc(o, t + i * .1, "sine", 2000 + R() * 3000, 1800, .02 + i * .001, .001, .25); }   /* the rings turning faster, glittering */
    else if (kind === "dust") { efxOsc(o, t, "sine", 70, 18, .75, .003, 3.4); efxNz(o, t, "lowpass", 5000, 90, .7, .5, .004, 2.8); try { SFX.blast(2.6, 0); } catch (e) {}
      for (let i = 0; i < 70; i++) efxOsc(o, t + .1 + Math.pow(R(), 1.6) * 4.5, "sine", 2500 + R() * 4500, 2400, .05 * R() + .02, .001, .3 + R() * .5);   /* a million crystals ringing */
      efxNz(o, t + .2, "bandpass", 900, 3500, 1.5, .25, .4, 4); } } catch (e) {} }
function vrSnd(kind) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, R = Math.random, o = efxOut(t, 0, .45, 6); if (!o) return;
    if (kind === "charge") { const s1 = c.createOscillator(), g = c.createGain(); s1.type = "sawtooth"; s1.frequency.setValueAtTime(70, t); s1.frequency.exponentialRampToValueAtTime(520, t + 1.1); s1.connect(g); g.connect(o); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + 1); g.gain.linearRampToValueAtTime(0, t + 1.15); s1.start(t); s1.stop(t + 1.2); efxOsc(o, t, "sine", 50, 60, .25, .8, 1.2); }   /* the canisters charging */
    else if (kind === "cannon") { for (const dt of [0, .12]) { efxOsc(o, t + dt, "sine", 90, 28, .7, .003, 1.4); efxNz(o, t + dt, "lowpass", 4000, 120, .7, .5, .003, 1.1); efxNz(o, t + dt, "bandpass", 1800, 600, 2, .2, .002, .5); } }   /* two cannons, a beat apart */
    else if (kind === "barrage") { for (let i = 0; i < 26; i++) { const tt = t + i * .07 + R() * .03; efxNz(o, tt, "bandpass", 1200 + R() * 900, 500, 2, .12, .001, .08); efxOsc(o, tt, "square", 160 + R() * 40, 70, .03, .001, .08); } }   /* every gun at once */
    else if (kind === "slam") { efxOsc(o, t, "sine", 60, 18, .9, .002, 2.2); efxNz(o, t, "lowpass", 2600, 60, .7, .6, .002, 1.6); for (let i = 0; i < 12; i++) efxNz(o, t + .05 + R() * 1.2, "bandpass", 300 + R() * 700, 300, 5, .1, .01, .3); efxOsc(o, t, "triangle", 210, 205, .1, .001, 1.4); }   /* steel on stone, the ground breaking */
    else if (kind === "arc") { for (let i = 0; i < 18; i++) efxNz(o, t + R() * 2, "highpass", 2500 + R() * 4000, 1800, 1, .1 + R() * .08, .001, .03 + R() * .05); const s1 = c.createOscillator(), g = c.createGain(); s1.type = "sawtooth"; s1.frequency.setValueAtTime(90, t); s1.frequency.linearRampToValueAtTime(240, t + 2); s1.connect(g); g.connect(o); g.gain.value = .035; s1.start(t); s1.stop(t + 2.2); }   /* lightning, the reactor screaming up */
    else if (kind === "clank") { for (let i = 0; i < 5; i++) { const tt = t + i * .32; efxNz(o, tt, "bandpass", 900, 600, 6, .3, .001, .12); efxOsc(o, tt, "triangle", 330 - i * 20, 300, .1, .001, .35); efxNz(o, tt + .1, "highpass", 3000, 1500, 1, .08, .05, .5); } }   /* locks clanking home, steam */
    else if (kind === "hum") { efxOsc(o, t, "sawtooth", 40, 55, .06, 1.2, 4.5); efxOsc(o, t, "sine", 80, 110, .2, 1.4, 4.5); }   /* the reactor hum climbing */
    else if (kind === "omega") { efxOsc(o, t, "sine", 80, 16, .9, .003, 4); efxNz(o, t, "lowpass", 6000, 70, .7, .6, .003, 3.4); efxNz(o, t + .05, "bandpass", 500, 3000, 1, .3, .3, 3); try { SFX.blast(3, 0); } catch (e) {} for (let i = 0; i < 20; i++) efxNz(o, t + .3 + R() * 3, "bandpass", 200 + R() * 600, 300, 4, .08, .02, .4); }
    else if (kind === "vent") { for (let i = 0; i < 4; i++) efxNz(o, t + i * .5 + R() * .2, "highpass", 2500, 900, .7, .18, .02, 1.2); efxOsc(o, t, "sine", 120, 40, .12, .2, 3); } } catch (e) {} }
/* the shared drawing */
function n5Ctx(ctx, b, W, H, d) { const m0 = Math.min(W, H), cx = b.scC.x, cy = b.scC.y, foes = [], fx = [];
  b.Q.forEach((q, i) => { if (q && q.side !== b.superSide && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  return { m0, cx, cy, foes, fx, mx, my, gl, big: s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, Math.min(.18, s / 90)); } }; }
const n5Once = (m, k, f) => { if (!m[k]) { m[k] = 1; try { f(); } catch (e) {} } };
const n5Hit = (b, m, key, fx, foes, test, t, sz, snd) => { const h = m[key] || (m[key] = {}); fx.forEach((p, j) => { const i = foes[j]; if (h[i] || !test(p)) return; h[i] = 1; aexBoom(b, p.x, p.y, t + 30, sz, snd && j % 3 === 0); }); };
function n5Crystal(ctx, x, y, h, w, lean, c1, c2, a) { if (a <= 0 || h <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.beginPath(); ctx.moveTo(x - w, y); ctx.lineTo(x - w * .7 + lean * .3, y - h * .78); ctx.lineTo(x + lean, y - h); ctx.lineTo(x + w * .7 + lean * .3, y - h * .78); ctx.lineTo(x + w, y); ctx.closePath();
  const g = ctx.createLinearGradient(x - w, y, x + w, y - h); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fill(); ctx.globalAlpha = Math.min(1, a) * .8; ctx.strokeStyle = "rgba(230,248,255,1)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + lean, y - h); ctx.lineTo(x + w * .1, y); ctx.stroke(); }
function n5Bolt(ctx, x0, y0, x1, y1, sd, d, cols) { const P = [[x0, y0], [x1, y1]]; for (let g = 0; g < 4; g++) { const Q = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], c = P[i], L = Math.hypot(c[0] - a[0], c[1] - a[1]); Q.push([(a[0] + c[0]) / 2 + (h976(sd + g, i) - .5) * L * .45, (a[1] + c[1]) / 2 + (h976(sd + g, i + 9) - .5) * L * .45]); Q.push(c); } P.splice(0, P.length, ...Q); }
  ctx.beginPath(); P.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](p[0], p[1])); for (const [w, c, a] of cols) { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.stroke(); } }
/* ---- NIVALOR ---- */
const NV_1 = "rgba(150,215,255,1)", NV_2 = "rgba(220,245,255,1)", NV_W = "rgba(255,255,255,1)", NV_D = "rgba(40,110,220,1)";
function mv1005n(ctx, b, T, W, H, d, lo, t) { const X = n5Ctx(ctx, b, W, H, d), { m0, cx, cy, fx, foes, mx, my, gl, big } = X, q = lo ? .45 : 1, core = { x: cx, y: cy - m0 * .03 };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (const m of b.bmA || []) { const D = (BMV_DUR[m.a] || 2) + .6, u = (T - m.t0) / D; if (u < 0 || u > 1 || m.a === "nivod") continue; const fade = Math.min(1, u / .08, (1 - u) / .2);
    if (m.a === "rain") { n5Once(m, "s", () => nvSnd("wind"));   /* Eternal Blizzard */
      ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .22 * fade; ctx.fillStyle = "rgba(200,225,255,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
      for (let j = 0; j < 220 * q; j++) { const sp = .5 + h976(j, 1), x = (W * h976(j, 2) + t * .55 * sp * d) % (W + 80) - 40, y = (H * h976(j, 3) + t * .2 * sp * d + Math.sin(t * .002 + j) * 20 * d) % H;
        ctx.globalAlpha = .7 * fade; ctx.strokeStyle = j % 5 ? NV_2 : NV_W; ctx.lineWidth = (1 + h976(j, 4) * 1.6) * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16 * sp * d, y - 6 * sp * d); ctx.stroke(); }
      for (let j = 0; j < 10 * q; j++) gl(NV_1, (W * h976(j, 7) + t * .3 * d) % W, H * h976(j, 8), m0 * .18, .1 * fade);   /* the gusts */
      n5Hit(b, m, "h", fx, foes, () => u > .45 && Math.random() < .03, t, 1.2, 0); }
    else if (m.a === "lances") { n5Once(m, "s", () => nvSnd("crack"));   /* Glacial Rupture */
      fx.forEach((p, j) => { const k = clamp((u - .1 - j * .05) / .25, 0, 1); if (k <= 0) return; const by = p.y + 14 * d, sx = core.x + (p.x - core.x) * Math.min(1, k * 2), sy = cy + m0 * .2 + (by - cy - m0 * .2) * Math.min(1, k * 2);
        ctx.globalAlpha = .6 * fade; ctx.strokeStyle = NV_1; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(cx, cy + m0 * .2); ctx.lineTo(sx, sy); ctx.stroke();   /* the crack racing out */
        if (k > .45) { const e = Math.min(1, (k - .45) / .25); ctx.globalCompositeOperation = "source-over"; for (let z = 0; z < 4; z++) n5Crystal(ctx, p.x + (z - 1.5) * 9 * d, by, (30 + 28 * h976(j, z)) * d * e, 7 * d, (z - 1.5) * 6 * d, "rgba(40,100,190,.85)", "rgba(200,240,255,.95)", .9 * fade); ctx.globalCompositeOperation = "lighter"; gl(NV_2, p.x, by - 20 * d, 24 * d, .5 * fade * (1 - e * .5)); } });
      n5Hit(b, m, "h", fx, foes, p => u > .45, t, 1.6, 1); }
    else if (m.a === "wave") { n5Once(m, "s", () => nvSnd("zero"));   /* Absolute Zero */
      const ch = clamp(u / .35, 0, 1); gl(NV_1, core.x, core.y, m0 * (.04 + .08 * ch), .8 * fade); gl(NV_W, core.x, core.y, m0 * .03 * (1 + ch), fade);
      if (u > .35) { const e = clamp((u - .35) / .5, 0, 1), RR = Math.hypot(W, H) * e; if (!m.b1) { m.b1 = 1; big(14); }
        for (const [w, c, a] of [[18, NV_D, .3], [7, NV_1, .6], [2.5, NV_W, .9]]) { ctx.globalAlpha = a * fade * (1 - e * .4); ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); ctx.ellipse(core.x, core.y + m0 * .1, RR, RR * .45, 0, 0, TAU); ctx.stroke(); }
        fx.forEach(p => { const r = Math.hypot(p.x - core.x, (p.y - core.y - m0 * .1) / .45); if (r < RR) { ctx.globalCompositeOperation = "source-over"; for (let z = 0; z < 3; z++) n5Crystal(ctx, p.x + (z - 1) * 7 * d, p.y + 6 * d, 18 * d, 6 * d, (z - 1) * 5 * d, "rgba(120,180,240,.6)", "rgba(235,250,255,.85)", .7 * fade); ctx.globalCompositeOperation = "lighter"; } });   /* ships encased */
        n5Hit(b, m, "h", fx, foes, p => Math.hypot(p.x - core.x, (p.y - core.y - m0 * .1) / .45) < RR, t, 1.4, 0); } }
    else if (m.a === "shards") { n5Once(m, "s", () => nvSnd("grow"));   /* Frozen Dominion */
      const e = clamp(u / .55, 0, 1); ctx.globalCompositeOperation = "source-over";
      for (let j = 0; j < 16; j++) { const side = j % 2 ? 1 : -1, x = W * (.5 + side * (.22 + .27 * h976(j, 1))), y = H * (.62 + .36 * h976(j, 2)), h = H * (.15 + .3 * h976(j, 3)) * pnSm(clamp(e * 1.4 - h976(j, 4) * .4, 0, 1));
        n5Crystal(ctx, x, y, h, h * .12, (h976(j, 5) - .5) * h * .3, "rgba(20,60,140,.9)", "rgba(170,225,255,.95)", .85 * fade); }
      ctx.globalCompositeOperation = "lighter"; gl(NV_1, core.x, core.y, m0 * .12 * (1 + e), .6 * fade); gl(NV_W, core.x, core.y, m0 * .05, .9 * fade);
      for (const s of [1, -1]) gl(NV_W, cx + s * m0 * .025, cy - m0 * .2, m0 * .03 * (1 + e), .9 * fade);   /* the eyes */
      for (let j = 0; j < 50 * q; j++) { const a = h976(j, 6) * TAU, r = m0 * .5 * (1 - ((u * 1.5 + h976(j, 7)) % 1)); gl(NV_2, core.x + Math.cos(a) * r, core.y + Math.sin(a) * r * .6, 3 * d, .7 * fade); }   /* the zone's cold drawn into him */
      n5Hit(b, m, "h", fx, foes, () => u > .6 && Math.random() < .05, t, 1.2, 0); } }
  /* DIAMOND DUST: THE LAST WINTER */
  for (const m of b.bmA || []) { if (m.a !== "nivod") continue; const u = (T - m.t0) / BMV_DUR.nivod; if (u < 0 || u > 1.04) continue; const U = clamp(u, 0, 1), fade = Math.min(1, U / .04, (1.04 - u) / .1);
    const dim = U < .55 ? Math.min(1, U / .1) : Math.max(0, 1 - (U - .55) / .1); ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .55 * dim; ctx.fillStyle = "rgba(2,6,16,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();   /* the silence */
    n5Once(m, "s0", () => nvSnd("hush"));
    for (let j = 0; j < 120 * q; j++) { const x = W * h976(j, 11), y0 = H * h976(j, 12), lift = U < .55 ? pnSm(clamp(U / .3, 0, 1)) * H * .05 * h976(j, 13) : 0; gl(NV_2, x + Math.sin(t * .0006 + j) * 6 * d, y0 - lift, (1.5 + 2 * h976(j, 14)) * d, .5 * fade * (U < .55 ? 1 : .4)); }   /* snow hanging in the air */
    if (U > .12 && U < .58) { const k = clamp((U - .12) / .36, 0, 1); n5Once(m, "s1", () => nvSnd("spin"));   /* crystallization */
      for (let r = 0; r < 3; r++) for (let j = 0; j < 46 * q; j++) { const a = j / 46 * TAU + t * .0004 * (1 + k * 6) * (r % 2 ? -1 : 1) + r, R = m0 * (.16 + r * .09) * (1.25 - k * .3), x = cx + Math.cos(a) * R, y = cy - m0 * .02 + Math.sin(a) * R * (.35 + r * .1);
        gl(r === 1 ? NV_W : NV_2, x, y, (2 + 2 * k) * d, (.4 + .5 * k) * fade); } }
    if (U > .3 && U < .6) { const k = clamp((U - .3) / .28, 0, 1); gl(NV_1, cx, cy - m0 * .03, m0 * (.05 + .2 * k * k), .8 * fade); gl(NV_W, cx, cy - m0 * .03, m0 * (.03 + .1 * k * k), fade);   /* accumulation */
      for (const s of [1, -1]) gl(NV_W, cx + s * m0 * .025, cy - m0 * .2, m0 * (.02 + .05 * k), fade); }
    if (U > .58) { const e = clamp((U - .58) / .3, 0, 1), A = fade * (U < .88 ? 1 : 1 - (U - .88) / .12);   /* DIAMOND DUST */
      n5Once(m, "s2", () => { nvSnd("dust"); try { levRoar(); } catch (er) {} big(34); });
      if (e < .2) { ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .55 * (1 - e / .2); ctx.fillStyle = "rgba(235,248,255,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      const RR = Math.hypot(W, H) * pnSm(e); for (const [w, c, a] of [[26, NV_D, .3], [10, NV_1, .55], [3, NV_W, .9]]) { ctx.globalAlpha = a * A; ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); ctx.ellipse(cx, cy + m0 * .08, RR, RR * .5, 0, 0, TAU); ctx.stroke(); }
      for (let j = 0; j < 420 * q; j++) { const a = h976(j, 21) * TAU, sp = .3 + h976(j, 22), r = RR * sp * (.6 + .4 * h976(j, 23)), x = cx + Math.cos(a) * r, y = cy + m0 * .05 + Math.sin(a) * r * .55, tw = .5 + .5 * Math.sin(t * .03 + j * 2.7);   /* millions of crystals, glittering */
        if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue; gl(j % 4 ? NV_2 : NV_W, x, y, (1.5 + 3 * tw) * d, .9 * A * tw);
        if (j % 9 === 0) { ctx.globalAlpha = .6 * A * tw; ctx.strokeStyle = NV_W; ctx.lineWidth = 1 * d; ctx.beginPath(); ctx.moveTo(x - 6 * d * tw, y); ctx.lineTo(x + 6 * d * tw, y); ctx.moveTo(x, y - 6 * d * tw); ctx.lineTo(x, y + 6 * d * tw); ctx.stroke(); } }
      n5Hit(b, m, "h", fx, foes, p => Math.hypot(p.x - cx, (p.y - cy - m0 * .08) / .5) < RR, t, 2.3, 1); }
    if (U > .74) { const e = clamp((U - .74) / .26, 0, 1); ctx.globalCompositeOperation = "source-over";   /* the aftermath: frozen spires stand over the field */
      for (let j = 0; j < 14; j++) { const x = W * (.06 + .88 * h976(j, 41)), y = H * (.7 + .28 * h976(j, 42)), h = H * (.1 + .22 * h976(j, 43)) * pnSm(Math.min(1, e * 3)); n5Crystal(ctx, x, y, h, h * .13, (h976(j, 44) - .5) * h * .25, "rgba(20,55,130,.9)", "rgba(190,235,255,.95)", .9 * fade); }
      ctx.globalCompositeOperation = "lighter"; for (let j = 0; j < 80 * q; j++) gl(NV_2, W * h976(j, 51), (H * h976(j, 52) + t * .01 * (.5 + h976(j, 53))) % H, 2 * d, .5 * Math.sin(e * Math.PI) * fade); } }
  ctx.restore(); }
/* ---- VORAKH ---- */
const VR_G = "rgba(255,190,50,1)", VR_W = "rgba(255,240,190,1)", VR_D = "rgba(255,120,20,1)", VR_A = "rgba(255,230,140,1)";
function mv1005v(ctx, b, T, W, H, d, lo, t) { const X = n5Ctx(ctx, b, W, H, d), { m0, cx, cy, fx, foes, mx, my, gl, big } = X, q = lo ? .45 : 1, sh = s => ({ x: cx + s * m0 * .15, y: cy - m0 * .15 }), chest = { x: cx, y: cy - m0 * .04 };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
  for (const m of b.bmA || []) { const D = (BMV_DUR[m.a] || 2) + .6, u = (T - m.t0) / D; if (u < 0 || u > 1 || m.a === "vorod") continue; const fade = Math.min(1, u / .08, (1 - u) / .2);
    if (m.a === "lances") { n5Once(m, "s", () => vrSnd("charge"));   /* Annihilation Cannons */
      const ch = clamp(u / .4, 0, 1); for (const s of [1, -1]) { const P = sh(s); gl(VR_G, P.x, P.y, m0 * (.03 + .06 * ch), .8 * fade); gl(VR_W, P.x, P.y, m0 * .025 * (1 + ch), fade); }
      if (u > .4) { n5Once(m, "f", () => { vrSnd("cannon"); big(16); }); const k = clamp((u - .4) / .12, 0, 1), A = fade * (u < .8 ? 1 : (1 - u) / .2);
        [1, -1].forEach((s, j) => { const P = sh(s), Tg = fx.length ? fx[(j * 3) % fx.length] : { x: mx + s * 60 * d, y: my }, ex = P.x + (Tg.x - P.x) * k, ey = P.y + (Tg.y - P.y) * k;
          for (const [w, c, a] of [[30, VR_D, .25], [14, VR_G, .55], [5, VR_W, .95]]) { ctx.globalAlpha = a * A; ctx.strokeStyle = c; ctx.lineWidth = w * d * (1 + .15 * Math.sin(t * .05)); ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(ex, ey); ctx.stroke(); }
          if (k >= 1) gl(VR_W, Tg.x, Tg.y, 40 * d, .7 * A); });
        n5Hit(b, m, "h", fx, foes, p => k >= 1 && Math.hypot(p.x - mx, p.y - my) < m0 * .25, t, 1.8, 1); } }
    else if (m.a === "rain") { n5Once(m, "s", () => vrSnd("barrage"));   /* Iron Barrage */
      const srcs = [sh(1), sh(-1), { x: cx + m0 * .2, y: cy + m0 * .05 }, { x: cx - m0 * .2, y: cy + m0 * .05 }, chest];
      for (let j = 0; j < 60 * q; j++) { const S = srcs[j % srcs.length], ph = (u * 3 + h976(j, 1)) % 1, Tg = fx.length ? fx[j % fx.length] : { x: W * h976(j, 2), y: H * .8 }, x = S.x + (Tg.x + (h976(j, 3) - .5) * 40 * d - S.x) * ph, y = S.y + (Tg.y - S.y) * ph;
        const dx = (Tg.x - S.x), dy = (Tg.y - S.y), L = Math.hypot(dx, dy) || 1; ctx.globalAlpha = .85 * fade; ctx.strokeStyle = j % 3 ? VR_G : VR_W; ctx.lineWidth = 2.2 * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx / L * 18 * d, y - dy / L * 18 * d); ctx.stroke(); }
      for (const S of srcs) gl(VR_W, S.x, S.y, (10 + 6 * Math.sin(t * .04)) * d, .7 * fade);   /* the muzzles flashing */
      n5Hit(b, m, "h", fx, foes, () => u > .3 && Math.random() < .06, t, 1.1, 0); }
    else if (m.a === "crush") { if (u > .25) n5Once(m, "s", () => { vrSnd("slam"); big(26); });   /* Titan Breaker */
      if (u > .25) { const e = clamp((u - .25) / .5, 0, 1), RR = m0 * 1.2 * e, gy = cy + m0 * .3;
        for (const [w, c, a] of [[22, VR_D, .3], [8, VR_G, .55], [3, VR_W, .8]]) { ctx.globalAlpha = a * fade * (1 - e * .6); ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); ctx.ellipse(cx, gy, RR, RR * .3, 0, 0, TAU); ctx.stroke(); }
        fx.forEach((p, j) => { const k = clamp(e * 1.6 - j * .05, 0, 1); n5Bolt(ctx, cx, gy, cx + (p.x - cx) * k, gy + (p.y + 10 * d - gy) * k, m.seed + j * 5, d, [[7, "rgba(255,90,10,1)", .35 * fade], [2.5, VR_G, .8 * fade]]); });   /* the ground splitting toward the fleet */
        gl(VR_W, cx, gy, m0 * .12 * (1 - e), .8 * fade); n5Hit(b, m, "h", fx, foes, p => Math.hypot(p.x - cx, (p.y - gy) / .3) < RR, t, 1.7, 1); } }
    else if (m.a === "nova") { n5Once(m, "s", () => vrSnd("arc"));   /* Reactor Overload */
      const sp = t * .001 * (2 + u * 14); for (let r = 0; r < 3; r++) { ctx.globalAlpha = .7 * fade; ctx.strokeStyle = r === 1 ? VR_W : VR_G; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.arc(chest.x, chest.y, m0 * (.05 + r * .025), sp * (r % 2 ? -1 : 1), sp * (r % 2 ? -1 : 1) + 4.2); ctx.stroke(); }
      gl(VR_W, chest.x, chest.y, m0 * (.05 + .05 * u), fade);
      if (u > .25) for (let j = 0; j < (lo ? 3 : 6); j++) { if (h976(Math.floor(t / 70) + j, 3) < .4) continue; const Tg = fx.length ? fx[(j + Math.floor(t / 300)) % fx.length] : { x: W * h976(j, 4), y: H * .8 }; n5Bolt(ctx, chest.x, chest.y, Tg.x, Tg.y, Math.floor(t / 60) + j * 11, d, [[8, VR_D, .25 * fade], [3, VR_A, .7 * fade], [1, "rgba(255,255,255,1)", .9 * fade]]); gl(VR_W, Tg.x, Tg.y, 16 * d, .6 * fade); }
      n5Hit(b, m, "h", fx, foes, () => u > .3 && Math.random() < .05, t, 1.3, 0); } }
  /* WORLD ENGINE: OMEGA ANNIHILATION */
  for (const m of b.bmA || []) { if (m.a !== "vorod") continue; const u = (T - m.t0) / BMV_DUR.vorod; if (u < 0 || u > 1.04) continue; const U = clamp(u, 0, 1), fade = Math.min(1, U / .04, (1.04 - u) / .1);
    ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .45 * Math.min(1, U / .08) * (U > .86 ? (1 - U) / .14 : 1); ctx.fillStyle = "rgba(14,8,2,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
    const out = pnSm(clamp(U / .14, 0, 1)), S = s => ({ x: cx + s * m0 * (.14 + .06 * out), y: cy - m0 * (.2 + .03 * out) });   /* 1: the shoulder assemblies swing out */
    n5Once(m, "s0", () => vrSnd("clank"));
    if (U > .1) { const k = clamp((U - .1) / .3, 0, 1); n5Once(m, "s1", () => vrSnd("hum")); for (const s of [1, -1]) { const P = S(s); gl(VR_G, P.x, P.y, m0 * (.03 + .08 * k), .8 * fade); gl(VR_W, P.x, P.y, m0 * (.02 + .03 * k), fade); }   /* 2: the canisters charging */
      for (let j = 0; j < 30 * q; j++) gl(VR_G, W * h976(j, 61), H * h976(j, 62), 30 * d, .05 * k * fade); }   /* lighting the machinery round him */
    if (U > .25) { const k = clamp((U - .25) / .2, 0, 1), sp = t * .001 * (1 + k * 10); for (let r = 0; r < 4; r++) { ctx.globalAlpha = .75 * fade * k; ctx.strokeStyle = r % 2 ? VR_W : VR_G; ctx.lineWidth = (3 + r) * d; ctx.beginPath(); ctx.arc(cx, cy - m0 * .04, m0 * (.04 + r * .022) * (1 + k), sp * (r % 2 ? -1.3 : 1), sp * (r % 2 ? -1.3 : 1) + 4.6); ctx.stroke(); }   /* 3: the chest opens on the turning core */
      gl(VR_W, cx, cy - m0 * .04, m0 * (.03 + .06 * k), fade); }
    if (U > .4) n5Once(m, "s2", () => { vrSnd("clank"); big(8); });   /* 4: locking into the overdrive configuration */
    if (U > .4 && U < .5) for (let j = 0; j < 10; j++) { const s = j % 2 ? 1 : -1, x = cx + s * m0 * (.08 + .12 * h976(j, 71)), y = cy + m0 * (-.2 + .35 * h976(j, 72)), k = (U - .4) / .1; ctx.save(); ctx.globalCompositeOperation = "source-over"; const g = ctx.createRadialGradient(x, y, 0, x, y, 30 * d * (1 + k)); g.addColorStop(0, "rgba(230,230,230,.4)"); g.addColorStop(1, "rgba(230,230,230,0)"); ctx.globalAlpha = (1 - k) * fade; ctx.fillStyle = g; ctx.fillRect(x - 60 * d, y - 60 * d, 120 * d, 120 * d); ctx.restore(); }   /* steam bursting */
    if (U > .48 && U < .62) { n5Once(m, "s3", () => vrSnd("arc")); const ch = { x: cx, y: cy - m0 * .04 }, L = [S(1), S(-1), ch, { x: cx + m0 * .2, y: cy + m0 * .15 }, { x: cx - m0 * .2, y: cy + m0 * .15 }];   /* 5: the surge across his body */
      for (let j = 0; j < 4; j++) { if (h976(Math.floor(t / 80) + j, 5) < .3) continue; const a = L[(j + Math.floor(t / 120)) % L.length], c = L[(j + 2 + Math.floor(t / 90)) % L.length]; n5Bolt(ctx, a.x, a.y, c.x, c.y, Math.floor(t / 50) + j * 7, d, [[6, VR_D, .3 * fade], [2, VR_A, .8 * fade], [.8, "rgba(255,255,255,1)", .9 * fade]]); } }
    if (U > .6) { const e = clamp((U - .6) / .25, 0, 1), A = fade * (U < .85 ? 1 : 1 - (U - .85) / .15);   /* 6: OMEGA */
      n5Once(m, "s4", () => { vrSnd("omega"); try { levRoar(); } catch (er) {} big(36); });
      if (e < .15) { ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .5 * (1 - e / .15); ctx.fillStyle = "rgba(255,240,200,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      const srcs = [S(1), S(-1), { x: cx, y: cy - m0 * .04 }]; srcs.forEach((P, j) => { const w = j === 2 ? 1.4 : 1; for (const [lw, c, a] of [[44 * w, VR_D, .22], [22 * w, VR_G, .5], [8 * w, VR_W, .95]]) { ctx.globalAlpha = a * A * (1 - e * .5); ctx.strokeStyle = c; ctx.lineWidth = lw * d; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(mx + (P.x - cx) * .2, my); ctx.stroke(); } });
      const RR = Math.hypot(W, H) * .8 * pnSm(e); gl(VR_W, mx, my, m0 * .12 + RR * .3, .7 * A * (1 - e * .7)); for (const [w, c, a] of [[30, VR_D, .3], [10, VR_G, .55], [3, VR_W, .9]]) { ctx.globalAlpha = a * A; ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); ctx.ellipse(mx, my, RR, RR * .45, 0, 0, TAU); ctx.stroke(); }
      for (let j = 0; j < 120 * q; j++) { const a = h976(j, 81) * TAU, r = RR * (.3 + .7 * h976(j, 82)); gl(j % 3 ? VR_G : VR_W, mx + Math.cos(a) * r, my + Math.sin(a) * r * .45, (3 + 4 * h976(j, 83)) * d, .7 * A); }
      n5Hit(b, m, "h", fx, foes, p => Math.hypot(p.x - mx, (p.y - my) / .45) < RR, t, 2.4, 1); }
    if (U > .8) { const e = clamp((U - .8) / .2, 0, 1); n5Once(m, "s5", () => vrSnd("vent"));   /* 7: the aftermath: smoke and steam, the reactor winding down */
      ctx.save(); ctx.globalCompositeOperation = "source-over"; for (let j = 0; j < 22 * q; j++) { const x = W * h976(j, 91), y = H * (.55 + .45 * h976(j, 92)) - e * 40 * d, R2 = m0 * (.06 + .06 * h976(j, 93)); const g = ctx.createRadialGradient(x, y, 0, x, y, R2); g.addColorStop(0, "rgba(40,34,30,.5)"); g.addColorStop(1, "rgba(40,34,30,0)"); ctx.globalAlpha = Math.sin(e * Math.PI) * fade; ctx.fillStyle = g; ctx.fillRect(x - R2, y - R2, R2 * 2, R2 * 2); } ctx.restore();
      gl(VR_G, cx, cy - m0 * .04, m0 * .04 * (1 - e * .6), .7 * fade); } }
  ctx.restore(); }
BMV_DUR.n5x = BMV_DUR.lances;   /* the shared Stabilizer Lances star is not theirs: under Glacial Rupture and the Annihilation Cannons only their own drawing shows */
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const k0 = epicKey(b), sw = (NV_FAM(k0) || VR_FAM(k0)) ? (b.bmA || []).filter(m => m.a === "lances") : []; sw.forEach(m => { m.a = "n5x"; });
    let r; try { r = d0(ctx, b, scr, T, W, H, d, lo, t); } finally { sw.forEach(m => { m.a = "lances"; }); } try { const k = epicKey(b); if (b.scC && (NV_FAM(k) || VR_FAM(k))) { b.scr = scr; (NV_FAM(k) ? mv1005n : mv1005v)(ctx, b, T, W, H, d, lo, t); } } catch (e) {} return r; }; }
/* the body through the overdrives: Nivalor rises slowly as the winter gathers; Vorakh braces, then recoils as everything fires */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || !(NV_FAM(q.k) || VR_FAM(q.k))) return s0(ctx, b, q, i, cx, cy, Lr, T, real); const m = (b.bmA || []).find(x => x.od); if (!m) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const u = (T - m.t0) / BMV_DUR[m.a]; if (u < 0 || u > 1) return s0(ctx, b, q, i, cx, cy, Lr, T, real); const tt = performance.now(); let dy = 0, sc = 1, sx = 0;
    if (m.a === "nivod") { const rise = pnSm(clamp(u / .55, 0, 1)) * (u < .9 ? 1 : 1 - (u - .9) / .1); dy = -Lr * .05 * rise; sc = 1 + .05 * rise; }
    else { const fire = u > .6 && u < .7 ? Math.sin((u - .6) / .1 * Math.PI) : 0; dy = Lr * .03 * fire; sx = (u > .48 && u < .7 ? Math.sin(tt * .08) * Lr * .004 : 0); sc = 1 + .04 * pnSm(clamp((u - .1) / .3, 0, 1)) * (u < .85 ? 1 : 1 - (u - .85) / .15); }
    ctx.save(); ctx.translate(cx + sx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); try { return s0(ctx, b, q, i, cx, cy, Lr, T, real); } finally { ctx.restore(); } }; }
