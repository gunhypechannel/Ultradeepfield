/* ---------- v1311 SET EFFECTS THAT REACT TO THE BATTLE, AND THE WHOLE FLEET IN THE SET'S LOOK (owner: "How do we enhance each set even
   further ... they should be even more dynamic and high visual and special effects", "Yes please build it all").
   - The flagship's set effect reacts to the fight: it flares when the flagship's guns fire (the element puffs off each gun in the set's
     colours), ripples over its shield where stray fire lands (the ripple runs along the shield in the element's colours, textured with the
     set's sprites) and burns brighter and more detailed the more of the enemy your side destroys in that fight (a slow ramp: brightness and
     detail only, never a white flash, never any swelling).
   - The squadrons a flagship leads wear a LIGHT version of its set's look: the hull tinted in the set's colour (etched, never flat), a thin
     element edge round the hull (4+ pieces) and a few motes moving the element's way (flames rise, sand streams aft, frost drifts), so the
     whole formation reads as one army. Drawn in one batch per ship type after the squadrons (cached sprites, nothing baked per frame),
     capped in count, off on weak devices, low effects, calm mode and memory-tier 2+ phones. Ships are never moved: the anchored formations
     and the Cube Destroyer's corner are untouched.
   Visual only: nothing here changes the battle, its sim or its result. ---------- */
const S3 = { off: false, b: null, scr: null, t: 0, real: 16, d: 1, W: 0, H: 0, sq: [], spr: new Map(), bud: 0, stat: { ms: 0, n: 0, fl: 0 }, id: 0, boost: null, err: 0 };
const s3Warn = (w, e) => { if (!(S3.err & w)) { S3.err |= w; console.warn("s3", e); } };
/* the way a family's motes move: [dx, dy] per second in hull lengths (x along the heading), and a flicker */
const S3_MOVE = { flame: [-.05, -.32, 0], magma: [-.03, -.18, 0], smoke: [-.08, -.16, 0], steam: [-.06, -.24, 0], storm: [-.1, -.06, 1], aurora: [0, -.12, 0], spore: [0, -.08, 0],
  frost: [-.04, .05, 0], shard: [-.03, 0, 0], dust: [-.04, -.02, 0], lens: [0, 0, 0], lattice: [-.02, 0, 0], sand: [-.42, .02, 0], tide: [-.3, .03, 0], holo: [0, -.02, 1], arc: [-.02, 0, 1], obsidian: [-.04, -.1, 0] };
const s3Fam = D => D.hy >= 0 ? SFX_FAMS[D.hy] : D.a.fam;
const s3On = () => { try { return !S3.off && sfxQ() >= 2; } catch (e) { return false; } };

/* ---------- each frame, before the flagships: the kill tally, the squadron map and the fleet's light looks (one batch) ---------- */
{ const f0 = drawBattleFlags; drawBattleFlags = function (ctx, b, scr, pos, W, H, t, real, T, lo, d) { const t0 = performance.now();
    try { s3Pre(ctx, b, scr, W, H, t, real, lo, d); } catch (e) { s3Warn(1, e); } S3.sq.length = 0; S3.stat.ms += performance.now() - t0; return f0.apply(this, arguments); }; }
function s3Pre(ctx, b, scr, W, H, t, real, lo, d) { if (S3.b !== b) { S3.b = b; S3.sq.length = 0; } S3.scr = scr; S3.real = Math.min(100, real || 16); S3.d = d; S3.W = W; S3.H = H; S3.bud = 2; S3.stat.n++;
  if (lo || !b.flags) { S3.t = S3.tFix != null ? S3.tFix : t; /* tFix: a frozen moment, for checking the art */ return; } const Q = b.Q, tot = { a: 0, d: 0 }, gone = { a: 0, d: 0 };
  /* what each side has lost so far, by firepower: the other side's kills */
  for (let i = 0; i < Q.length; i++) { const q = Q[i], w = q.n0 * (q.pow || 1); tot[q.side] += w; gone[q.side] += Math.max(0, q.n0 - Math.max(0, b.n[i])) * (q.pow || 1); }
  b.s3K = { a: tot.d ? Math.min(1, gone.d / tot.d) : 0, d: tot.a ? Math.min(1, gone.a / tot.a) : 0 };
  for (const sd of ["a", "d"]) for (const e of b.flags[sd]) e.s3sd = sd;
  if (S3.sq.length) s3Fleet(ctx, b, t, d); S3.t = S3.tFix != null ? S3.tFix : t; /* tFix: a frozen moment, for checking the art */ }
/* which look each squadron wears: the look of the flagship that leads it (refreshed each second; flagship looks are read in st1's pass) */
function s3SqMap(b, t) { if (b.s3M && t - b.s3Mt < 1000) return b.s3M; const M = []; b.s3Mt = t;
  if (b.flags) for (const sd of ["a", "d"]) for (const e of b.flags[sd]) if (e.sfx) for (const i of e.idx) M[i] = e.sfx; return b.s3M = M; }
/* squadrons are recorded as they are drawn (after their own finishes) and drawn together before the flagships */
{ const h0 = hfxOver; hfxOver = function (ctx, b, i, cx, cy, L, face, t, T, busy, d, scr) { const r = h0.apply(this, arguments); try { s3SqRec(b, i, cx, cy, L, face, t, busy); } catch (e) { s3Warn(2, e); } return r; }; }
const S3_CAP = () => MOBILE ? 18 : 30;
function s3SqRec(b, i, cx, cy, L, face, t, busy) { if (b.lowFx || b.tier >= 2 || !s3On() || S3.sq.length >= S3_CAP()) return; const D = s3SqMap(b, t)[i]; if (!D) return; const q = b.Q[i];
  if (!q || !SH[q.k] || MON[q.k] || BOSSK[q.k] || q.k === "worldbreaker" || q.role === "station" || q.role === "turret") return; const g = b.geo && b.geo[i];
  S3.sq.push({ i, k: q.k, acc: q.acc || b.acc[q.side], cx, cy, L, face, vc: g ? g.vc : 1, small: g ? g.small : false, busy, D, K: (b.s3K || {})[q.side] || 0 }); }
/* the light look's sprites for one hull picture and one set: the hull in the set's colour etched with noise (2 pieces), and at 4+ a thin edge of the element over that tint */
function s3Spr(art, D) { const key = (art.src || "") + (art.__s3id || (art.__s3id = "a" + (++S3.id))) + D.a.k + (D.hy >= 0 ? D.hy : D.b ? D.b.k : ""); let o = S3.spr.get(key); if (o) return o; if (S3.bud <= 0) return null; S3.bud--;
  if (S3.spr.size > 48) S3.spr.delete(S3.spr.keys().next().value); const A = D.a, fam = s3Fam(D), W = 192, H = 96, mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
  const tn = mk(), tx = tn.getContext("2d"); tx.drawImage(art, 0, 0, W, H); tx.globalCompositeOperation = "source-in"; const g = tx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, A.c3); g.addColorStop(.55, A.col); g.addColorStop(1, D.b ? D.b.c1 : A.c1);
  tx.fillStyle = g; tx.fillRect(0, 0, W, H); tx.globalCompositeOperation = "destination-in"; tx.drawImage(ascNoise(64, true), 0, 0, W, H);
  const sil = mk(), sx = sil.getContext("2d"); sx.drawImage(art, 0, 0, W, H); sx.globalCompositeOperation = "source-in"; sx.fillStyle = "#fff"; sx.fillRect(0, 0, W, H);
  const ed = mk(), ex = ed.getContext("2d"); ex.globalAlpha = .16; for (let r = 3; r <= 7; r += 2) for (let k = 0; k < 10; k++) { const an = k / 10 * 6.283 + r; ex.drawImage(sil, Math.cos(an) * r, Math.sin(an) * r * .8, W, H); }
  ex.globalAlpha = 1; for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283; ex.drawImage(sil, Math.cos(an) * 2.2, Math.sin(an) * 2.2, W, H); }
  ex.globalCompositeOperation = "destination-out"; ex.drawImage(sil, 0, 0, W, H); ex.globalCompositeOperation = "source-in"; const g2 = ex.createLinearGradient(0, 0, W, 0); g2.addColorStop(0, A.c2); g2.addColorStop(.6, A.c3); g2.addColorStop(1, D.b ? D.b.c2 : A.c2);
  ex.fillStyle = g2; ex.fillRect(0, 0, W, H); ex.globalCompositeOperation = "destination-in";
  /* the element's lean: fire, smoke, steam, storms and aurora burn on the top edge; sand and tide on the stern; the rest all round */
  const up = /^(flame|magma|smoke|steam|storm|aurora|spore|obsidian)$/.test(fam), aft = fam === "sand" || fam === "tide"; if (up || aft) { const g3 = up ? ex.createLinearGradient(0, 0, 0, H) : ex.createLinearGradient(0, 0, W, 0); g3.addColorStop(0, "rgba(0,0,0,1)"); g3.addColorStop(.62, "rgba(0,0,0,.55)"); g3.addColorStop(1, "rgba(0,0,0,.2)"); ex.fillStyle = g3; ex.fillRect(0, 0, W, H); }
  ex.drawImage(ascNoise(64, true), 0, 0, W, H);
  /* one picture per hull at 4+ pieces: the edge with the tint under it (one draw instead of two) */
  ex.globalCompositeOperation = "destination-over"; ex.globalAlpha = .38; ex.drawImage(tn, 0, 0, W, H); o = { tn, ed }; S3.spr.set(key, o); return o; }
/* the batch: grouped by ship type and look, one composite state for all of it */
function s3Fleet(ctx, b, t, d) { const L = S3.sq, s = t * .001, grp = new Map(); S3.stat.fl += L.length; for (const r of L) { const k = r.k + "|" + r.D.key; let g = grp.get(k); if (!g) grp.set(k, g = []); g.push(r); }
  ctx.save(); ctx.globalCompositeOperation = "lighter"; let nm = 0; const mCap = MOBILE ? 40 : 80;
  for (const g of grp.values()) { const r0 = g[0], art = shipArtSoon(r0.k, r0.acc, "side"); if (!art) continue; const sp = s3Spr(art, r0.D); if (!sp) continue; const D = r0.D, tier = sfxTier(D), A = D.a, fam = s3Fam(D), mv = S3_MOVE[fam] || S3_MOVE.dust;
    for (const r of g) { const nH = Math.min(r.vc, r.busy ? 1 : 3), K = r.K, wk = r.k in DRAWK ? DRAWK[r.k] : AL[r.k] ? 2 : 1.8;
      for (let j = 0; j < nH; j++) { const o = OFFS[j], sz = r.L * (j ? .8 : 1), w = sz * wk, h = w / 2, sx = r.cx - r.face * o[0] * r.L * .62, sy = r.cy + o[1] * r.L * .5 + (r.small ? Math.sin(t * .0024 + r.i * 1.7 + j * 2.3) * r.L * .14 : 0);
        ctx.translate(sx, sy); ctx.scale(r.face, 1);
        if (tier >= 4) { ctx.globalAlpha = Math.min(.95, (.66 + .16 * Math.sin(s * 1.3 + r.i + j)) * (1 + K * .4)); ctx.drawImage(sp.ed, -w / 2, -h / 2, w, h); }
        else { ctx.globalAlpha = (.24 + .05 * Math.sin(s * .5 + r.i)) * (1 + K * .5); ctx.drawImage(sp.tn, -w / 2, -h / 2, w, h); }
        ctx.scale(r.face, 1); ctx.translate(-sx, -sy); }
      /* a few motes round the lead hull, moving the element's way */
      const nmo = Math.min(r.busy ? 2 : 3 + Math.round(K * 2), mCap - nm); nm += Math.max(0, nmo);
      for (let m = 0; m < nmo; m++) { const S2 = m === 2 && D.b ? D.b : A, ph = (s * .22 + ascR(m, r.i, A.h)) % 1, x0 = (ascR(m, 7, A.h + r.i) - .5) * 1.3, y0 = (ascR(m, 8, A.h + r.i) - .5) * .5, fl = mv[2] ? .55 + .45 * Math.sin(s * 2.1 + m * 3 + r.i) : 1;
        const X = r.cx + r.face * (x0 + mv[0] * ph * 3) * r.L, Y = r.cy + (y0 + mv[1] * ph * 3) * r.L, z = Math.max(6 * d, r.L * .22); ctx.globalAlpha = Math.min(1, Math.sin(Math.PI * ph) * .8 * fl * (1 + K * .3));
        ctx.drawImage(ascSpr(S2.spr, m % 2 ? S2.c3 : S2.col), X - z / 2, Y - z / 2, z, z); } } }
  ctx.restore(); }

/* ---------- the flagship: firing flare, kill intensity (brightness and detail through st1's shader) and shield ripples ---------- */
{ const b0 = ascBat; ascBat = function (ctx, e, x, y, L0, d, fade, face, pass, lo) { const on = !lo && e && e.dead == null && S3.b && s3On(); let t0 = performance.now();
    if (on) try { s3Boost(e, pass); } catch (er) { s3Warn(4, er); } S3.stat.ms += performance.now() - t0; let r; try { r = b0.apply(this, arguments); } finally { S3.boost = null; }
    if (on && pass === 1) { t0 = performance.now(); try { s3Front(ctx, e, x, y, L0, d, fade, face); } catch (er) { s3Warn(8, er); } S3.stat.ms += performance.now() - t0; } return r; }; }
function s3Boost(e, pass) { const b = S3.b, rl = S3.real; if (pass === 0 && e.s3T !== S3.t) { e.s3T = S3.t;
    if (e.fired !== e.s3Fc) { e.s3Fc = e.fired; e.s3Fl = S3.t; } const fTg = S3.t - (e.s3Fl || -1e9) < 280 ? 1 : 0; e.s3F = (e.s3F || 0) + (fTg - (e.s3F || 0)) * Math.min(1, rl / (fTg ? 240 : 950));
    const K = (b.s3K || {})[e.s3sd] || 0; e.s3K = (e.s3K || 0) + (K - (e.s3K || 0)) * Math.min(1, rl / 2600); }
  const F = e.s3F || 0, K = e.s3K || 0; S3.boost = { e, amp: 1 + .3 * F + .42 * K, lvl: .2 * F + .5 * K, q: K > .45 ? 1 : 0 }; }
/* st1 draws the element; while a flagship is drawn its amplitude and detail carry the fight */
{ const d0 = sfxDraw2; sfxDraw2 = function (ctx, o, D, art, cx, cy, L, face, fade, pass, opt) { const B = S3.boost; if (B && B.e === o && opt) opt.amp = (opt.amp || 1) * B.amp; return d0.apply(this, arguments); }; }
{ const u0 = sfxSetU; sfxSetU = function (u, D, t, q, amp, rev) { const r = u0.apply(this, arguments); const B = S3.boost; if (B) { u.uLvl.value = Math.min(1, u.uLvl.value + B.lvl); if (q >= 3) u.uQ.value = Math.min(6, u.uQ.value + B.q); } return r; }; }
function s3Front(ctx, e, x, y, L0, d, fade, face) { const D = e.sfx; if (!D || fade <= 0) return; const A = D.a, fam = s3Fam(D), mv = S3_MOVE[fam] || S3_MOVE.dust, t = S3.t, s = t * .001, b = S3.b, K = e.s3K || 0, q = sfxQ();
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  /* the guns: each shot puffs the element off its muzzle, drifting the element's way and fading (no flash, no growth) */
  if (e.mz) for (let j = 0; j < e.mz.length; j++) { const m = e.mz[j], u = (t - m.t) / 560; if (u < 0 || u >= 1) continue; const S2 = j % 3 === 2 && D.b ? D.b : A, z = L0 * .085;
    for (let k = 0; k < 2; k++) { const X = m.x + face * (mv[0] - .06 * k) * u * L0 * .45, Y = m.y + (mv[1] - .03 + k * .05) * u * L0 * .45, zz = z * (k ? .7 : .8); ctx.globalAlpha = (1 - u) * (.7 - k * .25) * fade; ctx.drawImage(ascSpr(k ? 2 : S2.spr, k ? S2.c2 : S2.c3), X - zz / 2, Y - zz / 2, zz, zz); } }
  /* kill intensity: more of the element round the hull as the enemy falls (detail, brightness) */
  const nK = Math.round(K * (q >= 3 ? 22 : 14)); for (let i = 0; i < nK; i++) { const S2 = i % 3 === 2 && D.b ? D.b : A, ph = (s * (.12 + .05 * ascR(i, 71, A.h)) + ascR(i, 72, A.h)) % 1, an = ascR(i, 73, A.h) * 6.283,
      X = x + face * (Math.cos(an) * .95 + mv[0] * ph * 2) * L0, Y = y + (Math.sin(an) * .36 + mv[1] * ph * 2) * L0, z = L0 * (.1 + .05 * ascR(i, 74, A.h)); ctx.globalAlpha = Math.sin(Math.PI * ph) * (.4 + .45 * K) * fade;
    ctx.drawImage(ascSpr(S2.spr, i % 2 ? S2.c3 : S2.c2), X - z / 2, Y - z / 2, z, z); }
  if (!b.paused && !b.done && b.intro <= 0) s3Stray(e, x, y, L0, t);
  s3Ripples(ctx, e, D, x, y, L0, d, fade, t); ctx.restore(); }
/* stray fire at the flagship: a squadron's shot now and then lands on its shield (art only, like the flagship's own guns) */
function s3Stray(e, x, y, L0, t) { const b = S3.b, scr = S3.scr; if (!scr) return; if (e.s3Rn == null) e.s3Rn = t + 700 + Math.random() * 900; if (t < e.s3Rn) return;
  const Q = b.Q, foes = []; for (let i = 0; i < Q.length; i++) if (Q[i].side !== e.s3sd && b.n[i] > 0 && scr[i]) foes.push(i); e.s3Rn = t + (foes.length > 6 ? 700 : 1300) + Math.random() * 1300; if (!foes.length) return;
  const s = scr[foes[Math.random() * foes.length | 0]], rx = L0 * 1.22, ry = L0 * .6, th = Math.atan2((s.y - y) / ry + (Math.random() - .5) * .5, (s.x - x) / rx + (Math.random() - .5) * .5), R = e.s3R || (e.s3R = []);
  R.push({ t0: t, th, sx: s.x, sy: s.y, sd: Q[foes[0]].side }); if (R.length > 6) R.shift(); }
function s3Ripples(ctx, e, D, x, y, L0, d, fade, t) { const R = e.s3R; if (!R || !R.length) return; const A = D.a, rx = L0 * 1.22, ry = L0 * .6;
  for (let n = R.length - 1; n >= 0; n--) { const o = R[n], age = t - o.t0, ix = x + rx * Math.cos(o.th), iy = y + ry * Math.sin(o.th); if (age > 1560) { R.splice(n, 1); continue; }
    if (age < 300) { const k = age / 300, gc = (SIDE_COL[o.sd] || SIDE_COL.d).shot, px =o.sx + (ix - o.sx) * k, py = o.sy + (iy - o.sy) * k, qx = o.sx + (ix - o.sx) * Math.max(0, k - .18), qy = o.sy + (iy - o.sy) * Math.max(0, k - .18);
      ctx.globalAlpha = .7 * fade; ctx.strokeStyle = gc; ctx.lineWidth = 2.4 * d; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px, py); ctx.stroke(); continue; }
    const u = (age - 300) / 1260, al = Math.pow(1 - u, 1.3) * fade, sp = .16 + u * 1.3, w = .42;
    /* the shield shows where the ripple runs: a band of light between the two fronts, and a patch of hex cells round the impact */
    ctx.globalAlpha = .22 * al; ctx.strokeStyle = A.c1; ctx.lineWidth = 7 * d; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, o.th - sp, o.th + sp); ctx.stroke();
    ctx.globalAlpha = .3 * al; ctx.strokeStyle = A.c2; ctx.lineWidth = 1 * d; ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = o.th + (k - 3) * .16, hx = x + rx * .93 * Math.cos(a), hy = y + ry * .93 * Math.sin(a), hr = L0 * .055;
      for (let j = 0; j <= 6; j++) { const b2 = j / 6 * 6.283; j ? ctx.lineTo(hx + Math.cos(b2) * hr, hy + Math.sin(b2) * hr * .7) : ctx.moveTo(hx + hr, hy); } } ctx.stroke();
    for (const sg of [-1, 1]) { const a0 = o.th + sg * sp; ctx.globalAlpha = .7 * al; ctx.strokeStyle = A.c2; ctx.lineWidth = 4 * d; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, a0 - w / 2, a0 + w / 2); ctx.stroke();
      ctx.globalAlpha = .85 * al; ctx.strokeStyle = A.c3; ctx.lineWidth = 1.5 * d; ctx.stroke();
      ctx.globalAlpha = .55 * al; ctx.lineWidth = 1.2 * d; ctx.beginPath(); for (let k = -1; k <= 1; k++) { const a = a0 + k * w * .3, hx = x + rx * .9 * Math.cos(a), hy = y + ry * .9 * Math.sin(a), hr = L0 * .07; for (let j = 0; j <= 6; j++) { const b2 = j / 6 * 6.283; j ? ctx.lineTo(hx + Math.cos(b2) * hr, hy + Math.sin(b2) * hr * .7) : ctx.moveTo(hx + hr, hy); } } ctx.stroke();
      for (let k = 0; k < 5; k++) { const a = a0 + (k - 2) * w * .22, z = L0 * (.11 - Math.abs(k - 2) * .02), X = x + rx * Math.cos(a), Y = y + ry * Math.sin(a), S2 = k === 2 && D.b ? D.b : A; ctx.globalAlpha = (.8 - Math.abs(k - 2) * .15) * al; ctx.drawImage(ascSpr(S2.spr, k % 2 ? S2.c3 : S2.col), X - z / 2, Y - z / 2, z, z); } }
    const z = L0 * .18; ctx.globalAlpha = .8 * al; ctx.drawImage(ascSpr(A.spr, A.c2), ix - z / 2, iy - z / 2, z, z); ctx.globalAlpha = .5 * al; ctx.drawImage(ascSpr(8, A.c3), ix - z * .4, iy - z * .4, z * .8, z * .8); } }
