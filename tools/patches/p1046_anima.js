/* ---------- v1046 Anima: the Breaking of the Chains (owner's brief "ANIMA: THE BREAKING OF THE CHAINS", approved plan "build it all") ----------
   1. Anima is silent: the live event's lines captioned as his are gone (the Advisor keeps hers), and his recorded cry is replaced by chains and stone.
   2. The five siege attacks the brief names (Divine Judgment, Stellar Extinction, Gravitational Collapse, the Weight of Eternity, Eternal Agony) are
      now seen in his fights whenever their rule is in force, every one fired from his eye: a readable wind-up, the release, the target it marks,
      and a recovery. Sound is built in the browser. Nothing about damage, targeting or balance changes: the fight is settled before it plays.
   3. Four phases by his remaining hull in that fight (100-75-40-15%): The Awakened Judge, The Judgment Intensifies, The Unchained, Final Verdict.
   4. The breakout film plays once per player before their first fight with him, at the start of the live event (from where it has got to for
      a late arrival), and from the Boss Lab, with a preview fight that fires each phase and all five attacks in turn. ---------- */
const AN5 = { judge: [1.4, 1.2, 1], extinct: [1.6, 1.6, .8], collapse: [1.4, 1, 1], weight: [1.8, 2, 1.2], agony: [1.2, 1.4, .6] }; /* wind-up, release, recovery (seconds) */
const AN_PH46 = [[1, "The Awakened Judge", ""], [.75, "The Judgment Intensifies", "Phase 2 of 4"], [.4, "The Unchained", "Phase 3 of 4"], [.15, "Final Verdict", "Phase 4 of 4"]];
/* 1. silence */
try { for (const k in AN_LV_SAY) AN_LV_SAY[k] = AN_LV_SAY[k].filter(l => l[0] !== "an"); } catch (e) {}
anCry = function (b) { try { if (!b || b.anCry) return; b.anCry = 1; anShatterSnd(); } catch (e) {} };
/* his hull in this fight: the volleys that reach him, as the recording plays */
/* the whole fight is recorded before it plays. His strength in it is his whole host (his body and what guards it): the damage it takes as
   the recording plays, against all it takes if he falls (if he survives, its pool sets the scale; a kill comes at about 40% of the listed
   hull, measured) */
function anHull46(b, A, T) { if (!(b.n[A.i] > 0)) return 0; if (A.hmax == null) { const sd = b.Q[A.i].side, mine = new Set(b.Q.map((q, j) => q && q.side === sd ? j : -1).filter(j => j >= 0)); A.hv = ((b.R || {}).vols || []).filter(v => mine.has(v.e)).sort((x, y) => x.t - y.t); const tot = A.hv.reduce((s, v) => s + (v.hull || 0) + (v.sh || 0), 0);
    A.hmax = A.hv.some(v => v.e === A.i && v.dead > 0) ? tot : Math.max(tot * 1.05, .4 * [...mine].reduce((s, j) => { const q = b.Q[j]; return s + (q.n0 || 1) * ((q.hull || 1) + (q.shPer || 0)); }, 0)); A.hi = 0; A.hd = 0; A.hfall = A.hv.some(v => v.e === A.i && v.dead > 0); }
  if (T < A.hT) { A.hi = 0; A.hd = 0; } A.hT = T; while (A.hi < A.hv.length && A.hv[A.hi].t <= T) { const v = A.hv[A.hi++]; A.hd += (v.hull || 0) + (v.sh || 0); } const f = clamp(1 - A.hd / (A.hmax || 1), 0, 1); /* when he falls in this fight its damage comes late (his guards first): the arc follows the fight's clock too, so every phase is seen before the end */
  return A.hfall ? Math.min(f, 1 - 1.06 * clamp(T / (b.end || 20), 0, 1)) : f; }
/* sound, all built in the browser: chains, stone, energy, space; nothing of his own */
function an5Snd(k, st, n) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime;
  if (k === "judge") { if (!st) { const o = efxOut(t, 0, .35, 1.6); o && efxOsc(o, t, "sine", 260, 1900, .07, .9, 1.45); o && efxOsc(o, t, "sawtooth", 130, 950, .025, 1, 1.4); }
    else { const o = efxOut(t, 0, .45, 1.6); if (o) { efxNz(o, t, "lowpass", 5200, 700, .7, .28, .01, 1.3); efxOsc(o, t, "sawtooth", 92, 70, .08, .01, 1.2); efxOsc(o, t, "sine", 55, 40, .2, .01, 1); } } }
  else if (k === "extinct") { if (!st) { const o = efxOut(t, 0, .4, 1.8); o && efxOsc(o, t, "sine", 240, 96, .09, .3, 1.6); o && efxOsc(o, t, "triangle", 482, 190, .03, .3, 1.6); }
    else { const o = efxOut(t, 0, .55, 2.6); if (o) for (let i = 0; i < 4; i++) for (const [m, a] of [[1, 1], [2.4, .4], [3.9, .2]]) efxOsc(o, t + i * .36, "triangle", 620 * m / (1 + i * .18), 610 * m / (1 + i * .18), .05 * a, .004, 1.2); } }
  else if (k === "collapse") { if (!st) { const o = efxOut(t, 0, .4, 1.6); o && efxNz(o, t, "bandpass", 3000, 260, 2, .16, 1.2, 1.45); }
    else { const o = efxOut(t, 0, .45, 1.4); o && efxOsc(o, t, "sine", 75, 28, .38, .004, .8); o && efxNz(o, t, "lowpass", 1400, 80, .7, .22, .004, .7); } }
  else if (k === "weight") { if (!st) { const o = efxOut(t, 0, .5, 4.2); o && efxOsc(o, t, "sine", 36, 52, .2, 1.6, 3.8); o && efxNz(o, t, "lowpass", 260, 140, .7, .12, 1.6, 3.8); } }
  else if (k === "agony") { if (st) { const o = efxOut(t, 0, .35, 1.6); if (o) { let tt = t; const dt = Math.max(.03, .09 - .008 * (n || 0)); while (tt < t + 1.4) { efxNz(o, tt, "highpass", 5200 + Math.random() * 3000, 3000, 1.5, .07 + Math.random() * .05, .001, .025 + Math.random() * .03); tt += dt * (.5 + Math.random()); } } } }
  } catch (e) {} }
/* a jagged bolt from (x0,y0) to (x1,y1) */
function an5Bolt(ctx, x0, y0, x1, y1, seed, segs, amp) { let r = seed; const rn = () => ((r = (r * 9301 + 49297) % 233280) / 233280 - .5); const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 1; i < segs; i++) { const k = i / segs, o = rn() * amp * Math.sin(Math.PI * k); ctx.lineTo(x0 + dx * k + nx * o, y0 + dy * k + ny * o); } ctx.lineTo(x1, y1); ctx.stroke(); }
function an5Draw(ctx, b, A, m, T, W, H, d, lo, t, foes, fc) { const P = AN5[m.a], [w, r, c] = P, e = T - m.t0, D = w + r + c; if (e < 0 || e > D) return;
  const B = A.box, hx = A.eye ? A.eye.x : B.cx, hy = A.eye ? A.eye.y : B.cy, st = e < w ? 0 : e < w + r ? 1 : 2, kw = clamp(e / w, 0, 1), kr = clamp((e - w) / r, 0, 1), kc = clamp((e - w - r) / c, 0, 1), big = m.big ? 1.35 : 1;
  const gl = (col, x, y, rr, a) => { if (!(rr > 0) || !(a > 0)) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(col), x - rr, y - rr, rr * 2, rr * 2); };
  if (m.st46 == null) { m.st46 = -1; const nm = (AN_ATKB[m.a] || [0, ""])[1]; A.ban = { txt: m.big ? "Final Verdict" : nm, sub: m.big ? nm : "", t, big: !!m.big }; }
  if (m.st46 !== st) { m.st46 = st; an5Snd(m.a, st, m.n); if (st === 1) { b.slowUntil = Math.max(b.slowUntil || 0, t + (m.a === "weight" ? 2400 : 800)); b.shake = Math.max(b.shake || 0, (m.a === "collapse" ? 9 : m.a === "judge" ? 7 : 3) * d * big); } }
  const tg = m.tg && b.n[m.tg.j] > 0 && foes.find(f => f.j === m.tg.j) || foes.reduce((a, f) => !a || f.n > a.n ? f : a, null) || { x: fc.x, y: fc.y, n: 0, j: -1 }; if (!m.tg && tg.j >= 0) m.tg = { j: tg.j };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  /* the eye itself: every attack gathers here first */ const eg = st === 0 ? .25 + .75 * kw : st === 1 ? 1 : 1 - kc * .85;
  if (m.a === "judge") { const col = "rgba(255,214,140,1)";
    if (st === 0) { for (let j = 0; j < 3; j++) { const k = (kw * 1.6 + j / 3) % 1, rr = B.w * .16 * big * (1 - k); ctx.globalAlpha = .55 * k; ctx.strokeStyle = col; ctx.lineWidth = (1.5 + 2 * k) * d; ctx.beginPath(); ctx.arc(hx, hy, rr, 0, TAU); ctx.stroke(); }
      if (!lo) { ctx.strokeStyle = "rgba(255,246,220,1)"; ctx.lineWidth = 1.4 * d; ctx.globalAlpha = .7 * kw; const sd = Math.floor(T * 14); for (let j = 0; j < 4; j++) { const a = (sd * 1.7 + j * 1.9) % TAU, rr = B.w * (.03 + .05 * kw); an5Bolt(ctx, hx, hy, hx + Math.cos(a) * rr, hy + Math.sin(a) * rr, sd * 7 + j, 4, 8 * d); } }
      /* the gold reticle on the largest formation: this is who the rule punishes */ ctx.globalAlpha = .85 * kw; ctx.strokeStyle = col; ctx.lineWidth = 2 * d; const rr = (60 - 30 * kw) * d; ctx.beginPath(); ctx.arc(tg.x, tg.y, rr, 0, TAU); ctx.stroke(); for (let j = 0; j < 4; j++) { const a = j * TAU / 4 + T * .8; ctx.beginPath(); ctx.moveTo(tg.x + Math.cos(a) * rr * .7, tg.y + Math.sin(a) * rr * .7); ctx.lineTo(tg.x + Math.cos(a) * rr * 1.3, tg.y + Math.sin(a) * rr * 1.3); ctx.stroke(); } }
    if (st === 1) { const k = Math.min(1, kr / .12), x1 = hx + (tg.x - hx) * k, y1 = hy + (tg.y - hy) * k, fl = .9 + .1 * Math.sin(T * 60), wd = (1 - Math.max(0, kr - .75) / .25);
      for (const [cc, ww, al] of [["rgba(255,170,70,1)", 30, .32], ["rgba(255,214,140,1)", 13, .75], ["rgba(255,252,240,1)", 4.5, 1]]) { ctx.globalAlpha = al * fl * wd; ctx.strokeStyle = cc; ctx.lineWidth = ww * d * big; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(x1, y1); ctx.stroke(); }
      if (k >= 1 && !lo) { ctx.strokeStyle = "rgba(255,236,190,1)"; ctx.lineWidth = 1.6 * d; const sd = Math.floor(T * 12); for (const f of foes.filter(f => f !== tg).slice(0, 4)) { ctx.globalAlpha = .55 * wd; const mx = hx + (tg.x - hx) * .78, my = hy + (tg.y - hy) * .78; an5Bolt(ctx, mx, my, f.x, f.y, sd * 13 + f.j, 7, 16 * d); } }
      gl(col, tg.x, tg.y, 70 * d * big * k, .9 * wd); gl("rgba(255,255,245,1)", tg.x, tg.y, 26 * d * k, wd); }
    if (st === 2) { ctx.globalAlpha = .35 * (1 - kc); ctx.strokeStyle = "rgba(255,120,50,1)"; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tg.x, tg.y); ctx.stroke(); gl("rgba(255,120,50,1)", tg.x, tg.y, 40 * d, .4 * (1 - kc)); }
    gl(col, hx, hy, B.w * (.04 + .08 * eg) * big, .45 + .5 * eg); gl("rgba(255,255,248,1)", hx, hy, B.w * .022 * (1 + eg), .9 * eg); }
  else if (m.a === "extinct") { /* a star behind the fleet gives its light to his eye */ const sx = clamp(fc.x + (fc.x < W / 2 ? W * .28 : -W * .28), W * .1, W * .9), sy = clamp(fc.y + H * .08, H * .55, H * .92), sl = st === 0 ? 1 - kw * .85 : st === 1 ? .15 * (1 - kr) : 0;
    gl("rgba(255,236,190,1)", sx, sy, 50 * d * (.4 + sl), sl); gl("rgba(255,255,250,1)", sx, sy, 12 * d, sl);
    if (st === 0) { const N = lo ? 14 : 34; for (let j = 0; j < N; j++) { const k = (kw * 1.3 + j / N) % 1, bx = sx + (hx - sx) * k, by = sy + (hy - sy) * k - Math.sin(Math.PI * k) * H * .08; gl(j % 3 ? "rgba(255,214,140,1)" : "rgba(255,250,230,1)", bx, by, (2.5 + 2 * k) * d, .8 * Math.sin(Math.PI * k)); } }
    if (st >= 1) { const k0 = st === 1 ? kr : 1 + kc * .4; for (let j = 0; j < 3; j++) { const k = clamp(k0 - j * .16, 0, 1.4), rr = Math.max(W, H) * .95 * k, al = (st === 1 ? .7 : .7 * (1 - kc)) * (1 - Math.min(1, k) * .5); if (k <= 0) continue;
        ctx.globalAlpha = al; ctx.strokeStyle = "rgba(255,214,140,1)"; ctx.lineWidth = (5 - j) * d; ctx.beginPath(); ctx.ellipse(hx, hy, rr, rr * .62, 0, 0, TAU); ctx.stroke();
        if (!lo && j === 0) { ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "rgba(255,226,160,1)"; ctx.font = `${Math.round(15 * d)}px serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; const n = 28; for (let i = 0; i < n; i++) { const a = i / n * TAU + j; ctx.globalAlpha = al * .9; ctx.fillText(AN_RUNES[(i * 5 + j) % AN_RUNES.length], hx + Math.cos(a) * rr, hy + Math.sin(a) * rr * .62); } ctx.globalCompositeOperation = "lighter"; } }
      /* every ship's shield drains; the share the Defense Stations turn away flashes gold instead */ let def = 0; try { def = clamp(+(anSt().def) || 0, 0, 10) / 10; } catch (e) {} const hit = st === 1 ? kr : 1 - kc;
      foes.slice(0, 10).forEach((f, i) => { const gold = (i + .5) / 10 < def; ctx.globalAlpha = .7 * hit; ctx.strokeStyle = gold ? "rgba(255,214,120,1)" : "rgba(110,190,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.arc(f.x, f.y, 22 * d, -Math.PI / 2, -Math.PI / 2 + TAU * (gold ? 1 : 1 - .7 * hit)); ctx.stroke(); }); }
    gl("rgba(255,226,160,1)", hx, hy, B.w * (.04 + .07 * eg), .4 + .5 * eg); }
  else if (m.a === "collapse") { const px = tg.x, py = tg.y, col = "rgba(176,128,255,1)";
    gl(col, hx, hy, B.w * (.03 + .05 * eg), .35 + .5 * eg); if (st === 0 && kw < .5) { ctx.globalAlpha = .6 * (1 - kw * 2); ctx.strokeStyle = col; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + (px - hx) * kw * 2, hy + (py - hy) * kw * 2); ctx.stroke(); }
    if (st === 0) { const N = lo ? 18 : 48; for (let j = 0; j < N; j++) { const s = (j * 37 % N) / N, k = (kw * 1.4 + s) % 1, rr = W * .32 * (1 - k), a = j * 2.39 + kw * 5 * (1 + k); gl(j % 4 ? "rgba(176,128,255,1)" : "rgba(230,215,255,1)", px + Math.cos(a) * rr, py + Math.sin(a) * rr * .55, (1.5 + 2.5 * k) * d, .9 * k * kw); }
      ctx.globalAlpha = .55 * kw; ctx.strokeStyle = "rgba(220,200,255,1)"; ctx.lineWidth = 2.2 * d; ctx.beginPath(); ctx.ellipse(px, py, 44 * d * (1.2 - kw * .5), 15 * d * (1.2 - kw * .5), T * .9, 0, TAU); ctx.stroke(); }
    if (st === 1) { const pull = Math.sin(Math.PI * kr); for (const f of foes.slice(0, 10)) { ctx.globalAlpha = .55 * pull; ctx.strokeStyle = col; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + (px - f.x) * .35 * pull, f.y + (py - f.y) * .35 * pull); ctx.stroke(); }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .85 * pull; ctx.fillStyle = "#05010c"; ctx.beginPath(); ctx.arc(px, py, (10 + 26 * pull) * d, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = .9 * pull; ctx.strokeStyle = "rgba(230,210,255,1)"; ctx.lineWidth = 2.5 * d; ctx.beginPath(); ctx.arc(px, py, (12 + 26 * pull) * d, 0, TAU); ctx.stroke(); }
    if (st === 2) { const rr = W * .35 * kc; ctx.globalAlpha = .6 * (1 - kc); ctx.strokeStyle = col; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.ellipse(px, py, rr, rr * .55, 0, 0, TAU); ctx.stroke(); } }
  else if (m.a === "weight") { const col = "rgba(122,138,255,1)", lv = st === 0 ? kw : st === 1 ? 1 : 1 - kc;
    gl(col, hx, hy, B.w * (.04 + .06 * eg), .4 + .5 * eg);
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .22 * lv; ctx.fillStyle = "#0a1030"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
    /* the field descends, bending the light as it comes */ const top = st === 0 ? -H * .2 + H * 1.1 * kw : st === 1 ? H * .9 : H * .9 - H * 1.2 * kc, N = lo ? 5 : 9;
    for (let j = 0; j < N; j++) { const y = top - j * H * .11; if (y < -20 || y > H + 20) continue; ctx.globalAlpha = .28 * lv * (1 - j / N); ctx.strokeStyle = col; ctx.lineWidth = (2 + (N - j) * .3) * d; ctx.beginPath(); for (let x = 0; x <= W; x += 24 * d) { const yy = y + Math.sin(x / W * 7 + T * 1.3 + j) * 10 * d; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); }
    if (st === 1) for (const f of foes.slice(0, 10)) { ctx.globalAlpha = .45; ctx.strokeStyle = col; ctx.lineWidth = 1.6 * d; ctx.beginPath(); ctx.moveTo(f.x, f.y - 14 * d); ctx.lineTo(f.x, f.y + 14 * d); ctx.stroke(); }
    /* the Gravitational Anchors already brought down push back */ let gn = 0; try { gn = anDownN("ganc"); } catch (e) {} for (let j = 0; j < gn; j++) { const x = W * (.12 + .76 * (j + .5) / 3); ctx.globalAlpha = .5 * lv; const g = ctx.createLinearGradient(0, H, 0, H * .35); g.addColorStop(0, "rgba(255,214,120,.9)"); g.addColorStop(1, "rgba(255,214,120,0)"); ctx.fillStyle = g; ctx.fillRect(x - 6 * d, H * .35, 12 * d, H * .65); } }
  else if (m.a === "agony") { const col = "rgba(190,110,255,1)", n = m.n || 0, hz = 1.6 + .6 * n, pul = .5 + .5 * Math.sin(e * hz * TAU);
    gl(col, hx, hy, B.w * (.04 + .06 * eg * (st === 0 ? pul : 1)), .45 + .5 * eg); gl("rgba(255,200,255,1)", hx, hy, B.w * .02 * (1 + eg), .8 * eg);
    if (st >= 1) { const lvl = st === 1 ? 1 : 1 - kc, sd = Math.floor(T * 16); ctx.strokeStyle = col; for (const f of foes.slice(0, 10)) { ctx.globalAlpha = (.45 + .08 * Math.min(6, n)) * lvl; ctx.lineWidth = (1.6 + .25 * Math.min(6, n)) * d; an5Bolt(ctx, hx, hy, f.x, f.y, sd * 31 + f.j, lo ? 6 : 10, 26 * d); ctx.globalAlpha = .6 * lvl; ctx.strokeStyle = "rgba(255,230,255,1)"; ctx.lineWidth = .8 * d; an5Bolt(ctx, hx, hy, f.x, f.y, sd * 31 + f.j, lo ? 6 : 10, 26 * d); ctx.strokeStyle = col; gl(col, f.x, f.y, 22 * d, .6 * lvl); } } }
  ctx.restore(); }
anAtkDraw = (f0 => function (ctx, b, scr, T, W, d, lo, t, H) { const A = anbInit(b); if (!A || !A.box) return f0.apply(this, arguments);
  try { if (!A.p46) { A.p46 = { ph: 0 }; const r = b.r || {}, end = b.end || 20, ak = r.anAtk;
      if (r.anPv) { /* the owner's preview: all five in turn, the phases between them, Final Verdict last; squeezed to fit the fight */
        const seq = [["judge"], ["extinct"], [1], ["collapse"], ["weight"], [2], ["agony"], [3], ["judge", 1]], len = x => typeof x[0] === "number" ? 2.4 : AN5[x[0]].reduce((s, v) => s + v, 0) + .6;
        const k = Math.min(1, (end - 2.6) / seq.reduce((s, x) => s + len(x), 0)); let tt = 1.4; A.ev = []; A.p46.pt = [];
        for (const x of seq) { if (typeof x[0] === "number") A.p46.pt[x[0]] = tt; else A.ev.push({ a: x[0], t0: tt, n: 3, big: x[1] }); tt += len(x) * k; } }
      else if (AN5[ak] && !A.ev.some(m => m.a === ak)) A.ev.push({ a: ak, t0: Math.max(1.6, end * .18) });
      let n = 0; try { n = ((anS().fx) || []).filter(x => now() - x < 2 * 3600e3).length; } catch (e) {} for (const m of A.ev) if (m.a === "agony" && m.n == null) m.n = n; }
    /* the phase: his hull in this fight (the owner's preview steps through them on its own clock) */
    const P = A.p46; let ph = 0; if (P.pt) { while (ph < 3 && T >= P.pt[ph + 1]) ph++; } else { const f = anHull46(b, A, T); while (ph < 3 && f <= AN_PH46[ph + 1][0]) ph++; }
    if (ph > P.ph && b.n[A.i] > 0) { P.ph = ph; const [, nm, sub] = AN_PH46[ph]; A.ban = { txt: nm, sub, t };
      if (!P.pt) { const ak = (b.r || {}).anAtk, a5 = AN5[ak] ? ak : A.kind === "up" ? "judge" : null, busy = A.ev.reduce((s, m) => AN5[m.a] && m.t0 <= T + 2.6 ? Math.max(s, m.t0 + AN5[m.a].reduce((x, v) => x + v, 0) + .8) : s, 0), t0 = Math.max(T + (ph === 3 ? 1.2 : 2.6), busy);
        if (ph === 1 && a5) A.ev.push({ a: a5, t0 }); if (ph === 2) A.ev.push({ a: A.kind === "up" ? "claw" : "surge", t0 }); if (ph === 3) A.ev.push(a5 ? { a: a5, t0, big: 1 } : { a: "hyper", t0 }); } }
    /* readability: his other moves wait until an eye attack has finished, so each one is seen whole */
    const win = A.ev.filter(m => AN5[m.a]).map(m => [m.t0 - .4, m.t0 + AN5[m.a].reduce((x, v) => x + v, 0) + .5]);
    if (win.length) for (let pass = 0; pass < 4; pass++) { let mv = 0; for (const m of A.ev.filter(m => !AN5[m.a])) { if (T >= m.t0) continue; const D = 3; for (const [a, z] of win) if (m.t0 < z && m.t0 + D > a) { m.t0 = z; mv = 1; } } if (!mv) break; }
    if (P.ph === 3) { /* Final Verdict: the field dims and his eye is the only light */ const k = clamp((T - (P.t3 || (P.t3 = T))) / 1.5, 0, 1) * (b.n[A.i] > 0 ? 1 : 0); if (k > 0) { ctx.save(); ctx.globalAlpha = .42 * k; ctx.fillStyle = "#020208"; ctx.fillRect(0, 0, W, H); ctx.restore(); } } } catch (e) {}
  const ev = A.ev; A.ev = ev.filter(m => !AN5[m.a]); try { f0.apply(this, arguments); } finally { A.ev = ev; }
  try { const foes = []; (b.Q || []).forEach((q, j) => { if (q && q.side !== b.Q[A.i].side && b.n[j] > 0 && scr[j]) foes.push({ x: scr[j].x, y: scr[j].y, n: b.n[j], j }); });
    const fc = foes.length ? { x: foes.reduce((s, p) => s + p.x, 0) / foes.length, y: foes.reduce((s, p) => s + p.y, 0) / foes.length } : { x: W / 2, y: H * .8 };
    for (const m of ev) if (AN5[m.a]) an5Draw(ctx, b, A, m, T, W, H, d, lo, t, foes, fc); } catch (e) { console.error(e); } })(anAtkDraw);
/* his painted moves (v982) start on his volleys: none starts while an eye attack is playing, so each eye attack is seen whole */
{ const ba0 = bmvAdd; bmvAdd = function (b, v) { try { const A = b.anb; if (A && A.p46 && A.ev.some(m => AN5[m.a] && v.t > m.t0 - 1 && v.t < m.t0 + AN5[m.a].reduce((x, y) => x + y, 0) + .5)) return; } catch (e) {} return ba0.apply(this, arguments); }; }
/* 4. the breakout film: once per player before their first fight with him, at the live event's start, and from the Boss Lab */
const AN_BO_V = 1046, AN_BO_LEN = 80;
function anBoPlay(o) { o = o || {}; if (document.getElementById("anbo")) return; const w = document.createElement("div"); w.id = "anbo";
  w.innerHTML = `<video src="films/an_breakout.mp4?v=${AN_BO_V}" autoplay playsinline preload="auto"></video><button class="btn ghost" data-act="anBoSkip">Skip ›</button>`;
  document.body.appendChild(w); const v = w.querySelector("video"); let done = 0;
  const fin = () => { if (done) return; done = 1; try { v.pause(); } catch (e) {} w.classList.add("out"); try { if (AU.mus && AU.boG != null) { AU.mus.gain.setTargetAtTime(AU.boG, AU.ctx.currentTime, .6); AU.boG = null; } } catch (e) {} setTimeout(() => w.remove(), 1300); try { o.then && o.then(); } catch (e) { console.error(e); } };
  anBoPlay.fin = fin; v.addEventListener("ended", fin); v.addEventListener("error", fin); setTimeout(() => { if (v.currentTime < .1 && v.readyState < 2) fin(); }, 20000); /* never left waiting on a film that will not load */ if (o.at > 0) v.addEventListener("loadedmetadata", () => { try { v.currentTime = Math.min(o.at, (v.duration || AN_BO_LEN) - .5); } catch (e) {} }, { once: true });
  v.play().catch(() => { v.muted = true; v.play().catch(fin); }); try { if (AU.mus) { AU.boG = AU.mus.gain.value; AU.mus.gain.setTargetAtTime(0, AU.ctx.currentTime, .3); } } catch (e) {} }
ACT.anBoSkip = () => { try { anBoPlay.fin && anBoPlay.fin(); } catch (e) {} };
document.head.insertAdjacentHTML("beforeend", `<style>#anbo{position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center;opacity:1;transition:opacity 1.2s ease}
#anbo.out{opacity:0;pointer-events:none}#anbo video{width:100%;height:100%;object-fit:contain;background:#000}
#anbo button{position:absolute;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));opacity:.7}</style>`);
{ const pb0 = playBattle; playBattle = function (r) { try { if (r && !r.test && !r.anBoSeen && typeof AN_SG !== "undefined" && AN_SG[r.mon] && !(S.anBo)) { S.anBo = 1; dirty(); r.anBoSeen = 1; anBoPlay({ then: () => pb0.call(this, r) }); return; } } catch (e) {} return pb0.apply(this, arguments); }; }
{ const c0 = anCap; anCap = function (k) { try { if (+k === 0) { const L = anLv(now()), key = "bo" + anLvKey(); S.anBoLv = S.anBoLv || {}; if (L.on && L.ph === 0 && !S.anBoLv[key] && L.phE / 1000 < AN_BO_LEN - 8 && !battle) { S.anBoLv[key] = 1; S.anBo = 1; dirty(); anBoPlay({ at: L.phE / 1000 }); } } } catch (e) {} return c0.apply(this, arguments); }; }
/* the Boss Lab: the film, and a preview fight with every phase and all five attacks in turn */
ACT.anBoLab = () => { if (!ownerFree() && !duelOwner()) return; if (sheet) closeSheet(); anBoPlay({}); };
ACT.anPvLab = d => { if (!ownerFree() && !duelOwner()) return; const L = AN_LAB_X(), o = L.find(o => AN_SGB[o.x.sgk] && AN_SGB[o.x.sgk].k === "up"); if (!o) return toast("No fight with the Upper Manifestation to preview here.", "bad");
  const pb0 = playBattle, a0 = anAtkNow; anAtkNow = () => ({ a: AN_ATKB.judge }); playBattle = function (rep) { playBattle = pb0; anAtkNow = a0; rep.anPv = 1; rep.anAtk = "judge"; rep.title = "Lab · Preview: the four phases and the five attacks"; const go = () => pb0(rep); if (d && d.k === "film") anBoPlay({ then: go }); else go(); };
  try { ACT.anLabFight({ k: String(L.indexOf(o)) }); } finally { playBattle = pb0; anAtkNow = a0; } };
anLabFights = (f0 => function (row, b) { const h = f0(row, b); try { return h + row("⛓", "The Breaking of the Chains", "The breakout film every player sees before their first fight with him, and a preview fight: the four phases and all five eye attacks (Divine Judgment, Stellar Extinction, Gravitational Collapse, the Weight of Eternity, Eternal Agony) in turn.",
  b("anBoLab", "", "▶ The film") + b("anPvLab", "film", "Film, then the preview fight") + b("anPvLab", "", "Preview fight only")); } catch (e) { return h; } })(anLabFights);
