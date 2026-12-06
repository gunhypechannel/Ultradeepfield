/* ---------- v1036 Vorakh remastered (owner: "Remaster and refine Vorakh ... sharper, more metallic, other popping details and HDR",
   "He should have exhaust, yellow emissive glow and aura. He should [have] a really dynamic doomsday missile barrage, build it all").
   In battle he now burns: a yellow aura breathing behind him, heat shimmer and embers, and his four stacks (the two canister towers and the
   two back exhausts) venting hot gas and dark smoke the whole fight. His Iron Barrage becomes DOOMSDAY BARRAGE (4.2 s): the pods
   open with a klaxon and target locks snap onto every ship, then forty missiles ripple out of his towers and back racks, climb on smoke
   trails, turn over high above and dive onto the fleet; each lands with a fireball, a shockwave ring and debris, and the smoke hangs. ---------- */
const VR_K = k => k === "pn_vor" || k === "pn_vora";
BMV_DUR.vdb = 4.2;
/* applied once Vorakh's tables exist (this patch loads before the v1004 block that builds them) */
setTimeout(() => { for (const k of ["pn_vor", "pn_vora"]) { if (BMV[k]) BMV[k].seq = BMV[k].seq.map(a => a === "rain" ? "vdb" : a); if (BMV_NM[k]) BMV_NM[k].vdb = "Doomsday Barrage"; try { PN_FX[k][3][1][0] = "Doomsday Barrage"; } catch (e) {} } }, 0);
function vdbSnd(kind, n) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, R = Math.random, o = efxOut(t, 0, .45, 6); if (!o) return;
    if (kind === "klaxon") { for (let i = 0; i < 3; i++) { const tt = t + i * .32; efxOsc(o, tt, "square", 520, 520, .035, .01, .22); efxOsc(o, tt + .11, "square", 390, 390, .035, .01, .2); } efxOsc(o, t, "sine", 48, 60, .2, .4, 1.2); }   /* the pods opening: a warning, the doors' hum */
    else if (kind === "lock") { for (let i = 0; i < (n || 6); i++) efxOsc(o, t + i * .06, "sine", 1800 + i * 90, 1800 + i * 90, .025, .002, .06); }   /* target locks */
    else if (kind === "launch") { for (let i = 0; i < (n || 8); i++) { const tt = t + i * .09 + R() * .04; efxNz(o, tt, "bandpass", 700 + R() * 500, 2600, 1.2, .16, .005, .5); efxNz(o, tt, "lowpass", 900, 200, .8, .14, .002, .35); efxOsc(o, tt, "sine", 120, 55, .12, .002, .25); } }   /* the ripple of launches: a roar and a rising hiss each */
    else if (kind === "scream") { efxNz(o, t, "bandpass", 1200, 4200, 3, .1, .6, 1.1); efxOsc(o, t, "sawtooth", 600, 1500, .02, .8, 1.1); }   /* the dive */
    else if (kind === "impacts") { for (let i = 0; i < (n || 10); i++) { const tt = t + i * .085 + R() * .05; efxOsc(o, tt, "sine", 85 + R() * 30, 24, .45, .003, .9); efxNz(o, tt, "lowpass", 3200, 110, .7, .32, .003, .7); } try { SFX.blast && SFX.blast(2, 0); } catch (e) {} }   /* the carpet of explosions */
  } catch (e) {} }
/* where his stacks and pods sit on screen, from his centre and the size he is drawn at */
function vdbGeo(b, W, H) { const m0 = Math.min(W, H), cx = b.scC.x, cy = b.scC.y, s = m0;
  return { m0, cx, cy, tw: [1, -1].map(q => ({ x: cx + q * s * .155, y: cy - s * .235 })), back: [1, -1].map(q => ({ x: cx + q * s * .06, y: cy - s * .2 })),
    pods: [1, -1].flatMap(q => [{ x: cx + q * s * .155, y: cy - s * .24 }, { x: cx + q * s * .2, y: cy - s * .14 }, { x: cx + q * s * .07, y: cy - s * .19 }]) }; }
function vdbPuff(ctx, x, y, r, a, warm) { if (a <= .01 || r <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, warm ? `rgba(90,70,52,${a})` : `rgba(58,54,52,${a})`); g.addColorStop(.6, `rgba(40,37,35,${a * .55})`); g.addColorStop(1, "rgba(30,28,26,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
/* the ambient: aura, heat, embers and four venting stacks, every frame */
function vdbAmbient(ctx, b, T, W, H, d, lo, t) { const G = vdbGeo(b, W, H), { m0, cx, cy } = G, gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); }, q = lo ? .5 : 1, ts = t / 1000;
  const aw = epicKey(b) === "pn_vora" ? 1 : .6;   /* the awakened form burns hotter */
  ctx.save();
  /* the smoke, rising and spreading from each stack */
  ctx.globalCompositeOperation = "source-over";
  const stacks = G.tw.map(p => ({ x: p.x, y: p.y - m0 * .02 })).concat(G.back);
  stacks.forEach((S, si) => { const n = Math.round(9 * q); for (let j = 0; j < n; j++) { const ph = (ts * .22 + j / n + si * .17) % 1, drift = Math.sin(ts * .5 + j * 1.7 + si) * m0 * .03 * ph;
      vdbPuff(ctx, S.x + drift + ph * m0 * .02 * (si % 2 ? -1 : 1), S.y - ph * m0 * .2, m0 * (.012 + .05 * ph), .34 * (1 - ph) * Math.min(1, ph * 6), ph < .25); } });
  ctx.globalCompositeOperation = "lighter";
  /* the hot gas at each mouth, and a heat flicker */
  stacks.forEach((S, si) => { const fl = .75 + .25 * Math.sin(ts * 23 + si * 2.1) * Math.sin(ts * 9.7 + si); gl("rgba(255,150,30,1)", S.x, S.y, m0 * .03 * fl, .55 * aw); gl("rgba(255,235,170,1)", S.x, S.y, m0 * .012 * fl, .8 * aw);
    for (let j = 0; j < 3; j++) { const ph = (ts * 1.3 + j / 3 + si * .3) % 1; gl("rgba(255,170,40,1)", S.x + Math.sin(j * 4 + ts * 3) * m0 * .006, S.y - ph * m0 * .06, m0 * .014 * (1 - ph), .35 * (1 - ph) * aw); } });
  /* embers drifting up round him */
  for (let j = 0; j < 26 * q; j++) { const ph = (ts * (.08 + .06 * h976(j, 2)) + h976(j, 3)) % 1, x = cx + (h976(j, 4) - .5) * m0 * .55 + Math.sin(ts * .7 + j) * m0 * .02, y = cy + m0 * .25 - ph * m0 * .6;
    gl(j % 3 ? "rgba(255,180,50,1)" : "rgba(255,230,150,1)", x, y, (1.2 + 1.6 * h976(j, 5)) * d, .8 * Math.sin(ph * Math.PI) * aw); }
  ctx.restore(); }
/* the aura behind him: drawn before his body */
function vdbAura(ctx, b, cx, cy, Lr, k) { const ts = performance.now() / 1000, aw = k === "pn_vora" ? 1 : .65, br = .8 + .2 * Math.sin(ts * 1.6) + .06 * Math.sin(ts * 5.3);
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (const [c, r, a] of [["rgba(255,140,20,1)", 1.25, .2], ["rgba(255,190,50,1)", .85, .26], ["rgba(255,236,160,1)", .45, .22]]) { ctx.globalAlpha = a * br * aw; const R = Lr * r * (1 + .03 * Math.sin(ts * 2.3 + r)); ctx.drawImage(glowSprite(c), cx - R, cy - R * 1.08, R * 2, R * 2.16); }
  /* slow rays of light turning behind the machine */
  ctx.globalAlpha = .07 * aw * br; ctx.translate(cx, cy); ctx.rotate(ts * .05); const g = ctx.createRadialGradient(0, 0, Lr * .2, 0, 0, Lr * 1.5); g.addColorStop(0, "rgba(255,200,80,1)"); g.addColorStop(1, "rgba(255,160,40,0)"); ctx.fillStyle = g;
  for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Lr * 1.5, -Lr * .07); ctx.lineTo(Lr * 1.5, Lr * .07); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
/* DOOMSDAY BARRAGE */
function vdbDraw(ctx, b, T, W, H, d, lo, t) { const G = vdbGeo(b, W, H), { m0, cx, cy } = G, gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== b.superSide && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); };
  for (const m of b.bmA || []) { if (m.a !== "vdb") continue; const D = BMV_DUR.vdb + .9, u = (T - m.t0) / D; if (u < 0 || u > 1) continue; const time = T - m.t0, fade = Math.min(1, (1 - u) / .15);
    const N = lo ? 20 : 40; if (!m.ms) { m.ms = []; for (let j = 0; j < N; j++) { const P = G.pods[j % G.pods.length], tg = fx.length ? fx[(j * 7) % fx.length] : { x: W * (.2 + .6 * h976(j, 9)), y: H * (.7 + .2 * h976(j, 10)) };
        m.ms.push({ p: j % G.pods.length, t0: .55 + j * (1.5 / N) + h976(j, 1) * .08, dur: 1.35 + h976(j, 2) * .35, ox: (h976(j, 3) - .5) * 70, oy: (h976(j, 4) - .5) * 26, tg: { x: tg.x, y: tg.y }, side: P.x < cx ? -1 : 1, apx: (h976(j, 5) - .5), aph: .3 + .2 * h976(j, 6), hit: 0 }); } }
    ctx.save(); ctx.lineCap = "round";
    /* 1: the pods open: the towers flare, a klaxon, and a lock on every ship */
    n5Once(m, "s0", () => vdbSnd("klaxon"));
    const open = clamp(time / .5, 0, 1) * (time < 2.2 ? 1 : Math.max(0, 1 - (time - 2.2) / .6)); ctx.globalCompositeOperation = "lighter";
    G.pods.forEach((P, i) => { const fl = .7 + .3 * Math.sin(t * .03 + i); gl("rgba(255,120,20,1)", P.x, P.y, m0 * .04 * open * fl, .6 * open); gl("rgba(255,240,190,1)", P.x, P.y, m0 * .014 * open, .9 * open); });
    if (time > .25) { n5Once(m, "s1", () => vdbSnd("lock", Math.min(10, fx.length || 6))); const lk = clamp((time - .25) / .35, 0, 1), la = Math.min(1, (3.6 - time) / .4);
      fx.forEach((p, j) => { const sz = (22 + 10 * (1 - lk)) * d, rot = (1 - lk) * 1.2 + t * .002; ctx.globalAlpha = .85 * la * (time > 3.6 ? 0 : 1); ctx.strokeStyle = j % 2 ? "rgba(255,70,40,1)" : "rgba(255,200,60,1)"; ctx.lineWidth = 2 * d;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(rot); for (let k = 0; k < 4; k++) { ctx.rotate(TAU / 4); ctx.beginPath(); ctx.moveTo(sz, sz * .45); ctx.lineTo(sz, sz); ctx.lineTo(sz * .45, sz); ctx.stroke(); } ctx.restore();
        if (lk >= 1 && (t * .006 + j) % 2 < 1) { ctx.globalAlpha = .7 * la; ctx.fillStyle = "rgba(255,70,40,1)"; ctx.fillRect(p.x - 2 * d, p.y - 2 * d, 4 * d, 4 * d); } }); }
    /* 2: the missiles: launch, climb on smoke, turn over high, dive onto their marks */
    let launched = 0, landed = 0;
    const path = (M, k) => { const P = G.pods[M.p], ax = P.x + M.side * m0 * (.12 + .25 * Math.abs(M.apx)) + M.apx * m0 * .2, ay = -m0 * M.aph * .2 + H * .02, ex = M.tg.x + M.ox * d, ey = M.tg.y + M.oy * d;
      const c1x = P.x + M.side * m0 * .05, c1y = P.y - m0 * .45, c2x = ax, c2y = ay - m0 * .1, mt = 1 - k;   /* cubic: up out of the pod, over the top, down onto the mark */
      return [mt * mt * mt * P.x + 3 * mt * mt * k * c1x + 3 * mt * k * k * c2x + k * k * k * ex, mt * mt * mt * P.y + 3 * mt * mt * k * c1y + 3 * mt * k * k * c2y + k * k * k * ey]; };
    const ease = k => k < .45 ? .45 * Math.pow(k / .45, 1.6) : .45 + .55 * Math.pow((k - .45) / .55, 1.35);   /* slow off the rail, faster as it dives */
    /* the smoke trails first (so the missiles burn on top) */
    ctx.globalCompositeOperation = "source-over";
    for (const M of m.ms) { const lt = time - M.t0; if (lt < 0) continue; launched++; const k = ease(clamp(lt / M.dur, 0, 1)), steps = lo ? 9 : 16;
      for (let s = 0; s < steps; s++) { const kk = k * s / steps, age = lt - (kk / Math.max(k, .01)) * Math.min(lt, M.dur), [x, y] = path(M, kk), r = m0 * (.006 + .012 * Math.min(1, age / 1.6)), a = .38 * Math.exp(-age / 1.8) * fade;
        vdbPuff(ctx, x + Math.sin(age * 2 + s) * m0 * .004 * age, y - age * m0 * .01, r, a, age < .25); } }
    ctx.globalCompositeOperation = "lighter";
    for (const M of m.ms) { const lt = time - M.t0; if (lt < 0) continue; const k0 = clamp(lt / M.dur, 0, 1), k = ease(k0);
      if (k0 < 1) { const [x, y] = path(M, k), [x2, y2] = path(M, Math.max(0, k - .02)), dx = x - x2, dy = y - y2, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        ctx.globalAlpha = .95; ctx.strokeStyle = "rgba(255,180,60,1)"; ctx.lineWidth = 4 * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - ux * 16 * d, y - uy * 16 * d); ctx.stroke();   /* the flame */
        ctx.strokeStyle = "rgba(255,250,220,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - ux * 7 * d, y - uy * 7 * d); ctx.stroke();
        gl("rgba(255,150,30,1)", x - ux * 6 * d, y - uy * 6 * d, 14 * d, .7); gl("rgba(255,245,210,1)", x, y, 5 * d, .9);
        if (lt < .18) gl("rgba(255,210,120,1)", G.pods[M.p].x, G.pods[M.p].y, m0 * .03 * (1 - lt / .18), .9); }   /* the launch flash at the pod */
      else { landed++; const e = lt - M.dur, [x, y] = path(M, 1);
        if (!M.hit) { M.hit = 1; const i = fx.findIndex(p => Math.hypot(p.x - M.tg.x, p.y - M.tg.y) < 1); aexBoom(b, x, y, t + 20, .9 + h976(M.p, 7) * .5, i >= 0 && landed % 5 === 0); }
        if (e < 1.4) { const a = (1 - e / 1.4) * fade, RR = m0 * (.02 + .07 * Math.sqrt(Math.min(1, e / .9)));
          gl("rgba(255,110,20,1)", x, y, RR * 1.6, .55 * a); gl("rgba(255,200,80,1)", x, y, RR, .7 * a); if (e < .18) gl("rgba(255,245,215,1)", x, y, RR * .6, (1 - e / .18));   /* the fireball */
          ctx.globalAlpha = .6 * a; ctx.strokeStyle = "rgba(255,190,90,1)"; ctx.lineWidth = 2.2 * d; ctx.beginPath(); ctx.ellipse(x, y, RR * 2.2, RR * .8, 0, 0, TAU); ctx.stroke();   /* the shockwave */
          for (let j = 0; j < (lo ? 4 : 8); j++) { const an = h976(j, M.p + 3) * TAU, sp = m0 * (.04 + .06 * h976(j, M.p + 5)), dx = Math.cos(an) * sp * e, dy = (Math.sin(an) * .6 - .5) * sp * e + e * e * m0 * .08; gl("rgba(255,200,90,1)", x + dx, y + dy, 2.2 * d, .9 * a); } }   /* debris */
        if (e < 3) { ctx.globalCompositeOperation = "source-over"; vdbPuff(ctx, x, y - e * m0 * .015, m0 * (.02 + .04 * Math.min(1, e / 1.5)), .4 * Math.max(0, 1 - e / 3) * fade, e < .5); ctx.globalCompositeOperation = "lighter"; } } }
    /* the sound and the shake follow the volley */
    if (launched) n5Once(m, "s2", () => vdbSnd("launch", 10));
    if (launched > N * .5) n5Once(m, "s3", () => vdbSnd("launch", 10));
    if (time > 1.6) n5Once(m, "s4", () => vdbSnd("scream"));
    if (landed) n5Once(m, "s5", () => { vdbSnd("impacts", 12); big(10); });
    if (landed > N * .5) n5Once(m, "s6", () => { vdbSnd("impacts", 14); big(16); });
    if (landed > N * .9) n5Once(m, "s7", () => big(12));
    ctx.restore(); } }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t);
    try { const k = epicKey(b); if (b.scC && VR_K(k)) { b.scr = scr; vdbAmbient(ctx, b, T, W, H, d, lo, t); vdbDraw(ctx, b, T, W, H, d, lo, t); } } catch (e) {} return r; }; }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (q && VR_K(q.k)) { try { vdbAura(ctx, b, cx, cy, Lr, q.k); } catch (e) {} } return s0(ctx, b, q, i, cx, cy, Lr, T, real); }; }
