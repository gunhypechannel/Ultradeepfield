/* ---------- v1325 battles: anchored formations for the whole fight, a bigger field, sharper canvases, hulls that break apart ----------
   Owner: "in battle simulations can we shrink the bezels to maximize the battle and also when units get destroyed can we stop the fleet
   from resizing and cluttering, the battles starts orderly then everything gets all bunched up ... every fight has optimal viewing,
   everything should be sharp crisp HDR, ships anchored in formations with clean salvos and high destruction effects and feeling".
   Why fleets bunched (v1322): the v1266/v1287 anchor only held sides with 2+ ship types that were not monsters, and only inside the
   layout pass; three later passes still moved every squadron each frame: the v75 push (footprints follow the live count, so a
   formation shrank and its neighbours slid in when ships died), bFinalLay (pushes squadrons out of a moving giant, Titan or boss and
   re-spaces them with eased offsets that restart whenever the drawn representative of a merged formation dies) and the eased field
   margins. Single-type sides (monster packs, pirates), Depths floors and wide screens (where the sides were stacked top/bottom into one
   row) were never anchored at all.
   Now: once the fleets have settled (still out of sight), every fleet formation (one per ship type and side, reinforcements included)
   gets a fixed slot from the starting fleets: each side its own half of the field (left/right on a wide screen, top/bottom in
   portrait), small hulls in front, capitals behind, rows that keep clear of bosses, giants, the Cube Destroyer's corner and the buttons,
   with a minimum spacing; one size for the whole fight. Every frame, after all the other layout passes, each squadron is put back on its
   slot (a slow drift of a few pixels only) at its fixed size; a destroyed squadron plays its destruction where it stood and leaves its
   slot empty. The simulation and every result are untouched: this is drawing only. */
const BT25 = { pc: [], N: 0 };
function bt25Giant(b, q, i) { return q.k === "worldbreaker" || (b.superSide && q.side === b.superSide) || q.role === "station" || q.role === "turret" || ((!!BOSSK[q.k] || !!MON[q.k]) && bLen(q.k) >= 1.8) /* a lone giant beast, not a pack */ || !!(typeof TITAN_LEN !== "undefined" && TITAN_LEN[q.k]) || (b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i) || !!(typeof AN_BQ !== "undefined" && AN_BQ[q.k]); }
/* the field's top and bottom: just clear of the (now slimmer) HUD panels and the playback bar */
function bt25Fr(b) { const f = b.f25 || (b.f25 = { t: .14, b: .79, n: 0 }); if (f.n-- > 0) return f; f.n = 30;
  try { const cv = document.getElementById("bcv"), w = cv && cv.parentNode; if (!w) return f; const cr = cv.getBoundingClientRect(); if (cr.height < 50) return f;
    const ht = w.querySelector(".bhud.top"), hb = w.querySelector(".bhud.bot"), bc = w.querySelector("#bctl"); let T0 = cr.top + cr.height * .06, B0 = cr.bottom - cr.height * .06;
    if (ht && ht.offsetHeight) T0 = ht.getBoundingClientRect().bottom; if (hb && hb.offsetHeight) B0 = hb.getBoundingClientRect().top;
    if (bc && bc.offsetWidth && !bc.hidden) { const r = bc.getBoundingClientRect(); if (r.width > cr.width * .55 || r.top < B0) B0 = Math.min(B0, r.top); }
    f.t = clamp((T0 - cr.top + 6) / cr.height, .04, .2); f.b = clamp((B0 - cr.top - 6) / cr.height, .7, .965); } catch (e) {} return f; }
function bt25T() { try { return battle ? bt25Fr(battle).t : .14; } catch (e) { return .14; } }
function bt25B() { try { return battle ? bt25Fr(battle).b : .79; } catch (e) { return .79; } }
/* the slots: worked out once per fight (and again only if the window changes size) */
function bt25Plan(b, scr, Q, W, H, top, bot) { const fh = Math.max(1, bot - top), fp = {}; for (const p of b.lastP || []) fp[p.i] = p;
  const vert = H > W * 1.05, U = {}, side = { a: [], d: [] };
  Q.forEach((q, i) => { if (!q || !scr[i] || bt25Giant(b, q, i)) return; const k = q.side + "|" + q.k; (U[k] || (U[k] = { k: q.k, side: q.side, ix: [], rep: null })).ix.push(i); if (fp[i] && (!U[k].rep || fp[i].rx > fp[U[k].rep].rx)) U[k].rep = i; });
  /* which side holds which half: from where everything of that side stands now (bosses included) */
  const cen = sd => { let x = 0, y = 0, n = 0; Q.forEach((q, i) => { if (q && q.side === sd && scr[i] && (b.n[i] > 0 || !(b.deadAt[i] != null))) { x += scr[i].x; y += scr[i].y; n++; } }); return n ? [x / n, y / n] : null; };
  const ca = cen("a") || [W * .3, bot], cd = cen("d") || [W * .7, top], low = vert ? (ca[1] <= cd[1] ? "a" : "d") : (ca[0] <= cd[0] ? "a" : "d"); /* low: top (portrait) or left (wide) */
  /* giants stand where the lock will keep them (their own half), so the rows keep clear of that spot */
  const fp2 = {}; for (const i in fp) { const p = fp[i], q = Q[+i]; fp2[i] = p; if (!q || !bt25Free(b, q, +i)) continue; const G = q.role === "station" ? { rx: p.rx * .9, ry: p.ry * .9, gap: vert ? fh * .03 : W * .03 } : bt26Gd(b, q, scr[+i] ? scr[+i].s : 1, W, fh, vert), c = bt25Cl(vert, q.side === low, top, fh, W, p.x, p.y, G.rx, G.ry, G.gap); fp2[i] = Object.assign({}, p, { x: c[0], y: c[1], rx: G.rx / .92, ry: G.ry / .92 }); }
  { const ti = bt26Ti(b, Q); if (ti >= 0 && fp[ti]) { const T6 = bt26TiAt(b, Q[ti], W, H, top, bot, vert, Q[ti].side === low); fp2[ti] = Object.assign({}, fp[ti], { x: T6.x, y: T6.y, rx: T6.rx / .92 * 1.04, ry: T6.ry / .92 * 1.06 }); } }
  const zc = Z => Z.map(z => z.e ? (vert ? { e: 1, ca: z.x, cd: z.y, ra: z.rx, rd: z.ry } : { e: 1, ca: z.y, cd: z.x, ra: z.ry, rd: z.rx }) : vert ? { a0: z.x0, a1: z.x1, d0: z.y0, d1: z.y1 } : { a0: z.y0, a1: z.y1, d0: z.x0, d1: z.x1 });
  const Zall = (() => { try { return fm87Zones(b, Q, W, H, top, bot, fp2); } catch (e) { return []; } })(), Zs = zc(Zall), Zui = zc(Zall.filter(z => !z.e));
  const bossy = sd => Q.some((q, i) => q && q.side === sd && bt25Giant(b, q, i) && q.k !== "worldbreaker" && (b.n[i] > 0 || b.deadAt[i] == null));
  const P = { vert, low, W, H, top, bot, u: {}, side: {} };
  for (const sd of ["a", "d"]) { const L = Object.values(U).filter(u => u.side === sd); if (!L.length) continue; L.sort((x, y) => bLen(x.k) - bLen(y.k) || (x.k < y.k ? -1 : 1));
    const kn = L.find(u => u.rep != null); if (!kn) continue; const r0 = fp[kn.rep];
    const R = L.map(u => { const p = u.rep != null ? fp[u.rep] : null; if (p && p.rx) return [p.rx0 || p.rx, p.ry0 || p.ry, scr[u.rep].s]; const f = clamp(bLen(u.k) / Math.max(.05, bLen(kn.k)), .5, 2.2); return [(r0.rx0 || r0.rx) * f, Math.max((r0.ry0 || r0.ry) * Math.sqrt(f), (r0.ry0 || r0.ry) * .8), scr[kn.rep].s * f]; });
    const isLow = sd === low, enB = bossy(sd === "a" ? "d" : "a"), myB = bossy(sd), tiF = bt26Ti(b, Q) >= 0 && Q[bt26Ti(b, Q)].side !== sd, share = tiF ? (vert ? .52 : .54) : enB && !myB ? .56 : myB && !enB ? .44 : .5, g = .012;
    let bx; if (vert) bx = isLow ? [W * .03, W * .97, top + fh * .01, top + fh * (share - g)] : [W * .03, W * .97, bot - fh * (share - g), bot - fh * .01];
    else bx = isLow ? [top + fh * .02, bot - fh * .02, W * .035, W * (share - g)] : [top + fh * .02, bot - fh * .02, W * (1 - share + g), W * .965];
    const G2 = { front: isLow ? -1 : 1 }, n = L.length, fCap = Math.min(vert ? 1.3 : 1.6, ...R.map(r => Math.min(fh * (vert ? .17 : .25) / Math.max(1, r[1]), W * (vert ? .3 : .15) / Math.max(1, r[0])))); let best = null;
    const fit = Zx => { let bb = null; for (let f = fCap; f >= .35 && !(bb && bb.mr <= .98); f *= .95) { const dims = R.map((r, t) => { const m = SH[L[t].k] ? 1 : 1.25; return vert ? [r[0] * f * 1.1 * m, r[1] * f * 1.14 * m] : [r[1] * f * 1.14 * m, r[0] * f * 1.1 * m]; }); let B = null;
      for (let r = 1; r <= n; r++) for (const fhv of [true, false]) { const cnt = fm87Counts(n, r, fhv); if (cnt.some(c => !c)) continue; const Lr = fm87Lay({}, G2, dims, cnt, bx, Zx); if (!B || (!vert && B.mr <= .95 && Lr.mr <= .95 ? Lr.mr > B.mr + 1e-9 : Lr.mr < B.mr - 1e-9)) B = Object.assign(Lr, { f, cnt }); } /* wide screens: of the layouts that fit, the fullest (formations stacked down the height, not strung out in one line) */
      if (B && (!bb || B.mr <= .98 || B.mr < bb.mr)) bb = B; } return bb; };
    best = fit(Zs); if (!best || best.mr > 1.02) { const b2 = fit(Zui); if (b2 && (!best || b2.mr < best.mr)) best = b2; } /* no room round the giants: rows keep clear of the buttons and the Cube only */
    if (!best) continue; P.side[sd] = { isLow };
    L.forEach((u, t) => { const p = best.pos[t]; if (!p) return; const x = vert ? p[0] : p[1], y = vert ? p[1] : p[0]; let rk = 0, ok = t; for (const c of best.cnt || [L.length]) { if (ok < c) break; ok -= c; rk++; } const e = { x, y, s: R[t][2] * best.f, face: vert ? null : (isLow ? 1 : -1), ph: hash(u.side + u.k) % 1000 / 159, rk, ok, w: SH[u.k] ? 0 : Math.min(vert ? W * .3 : W * .15, (vert ? fh * .17 : fh * .28) * 2) /* alien and beast art runs larger than its footprint: its drawn width is held to this */, dk: (DRAWK[u.k] || (AL[u.k] ? 2 : 1.8)) * (typeof MON_WAVE !== "undefined" && MON_WAVE[u.k] ? MBF_Z : 1), n: 0 }; for (const i of u.ix) P.u[i] = e; }); }
  return P; }
function bt25Free(b, q, i) { return bt25Giant(b, q, i) && q.k !== "worldbreaker" && !(b.superSide && q.side === b.superSide) && !(q.role === "station" && typeof PN_M !== "undefined" && PN_M[q.k]) && q.role !== "turret" && !(b.anb && i === b.anb.i) && !(b.pnb && i === b.pnb.i) && !(typeof AN_BQ !== "undefined" && AN_BQ[q.k]); }
function bt25Cl(vert, lowS, top, fh, W, x, y, rx, ry, gap) { gap = (gap || 0) * 1.3; rx *= 1.2; ry *= 1.2; /* deep enough that its keep-clear zone never reaches the other side's front row */ if (vert) { const lim = lowS ? top + fh * .5 - ry - gap : top + fh * .5 + ry + gap; return [x, lowS ? Math.min(y, lim) : Math.max(y, lim)]; } const lim = lowS ? W * .5 - rx - gap : W * .5 + rx + gap; return [lowS ? Math.min(x, lim) : Math.max(x, lim), y]; }
function bt25Lock(b, scr, Q, W, H, top, bot) { if (!b || !scr || !Q || !b.lastP) return;
  let P = b.l25; if (P && (P.W !== W || P.H !== H)) { const kx = W / P.W, ky = H / P.H;
    if (!P.bad && Math.abs(kx / ky - 1) < .02) { const seen = new Set(); for (const i in P.u) { const e = P.u[i]; if (seen.has(e)) continue; seen.add(e); e.x *= kx; e.y *= ky; } P.W = W; P.H = H; P.top *= ky; P.bot *= ky; } /* only the resolution changed (the frame-time fallback): the same slots, scaled */
    else P = b.l25 = null; }
  const want = sd => Q.some((q, i) => q && q.side === sd && !bt25Giant(b, q, i)), seen = sd => b.lastP.some(p => Q[p.i] && Q[p.i].side === sd && !bt25Giant(b, Q[p.i], p.i));
  if (!P) { if (!b.lastP.length || (b.stF || 0) < 4) return; if (!["a", "d"].every(sd => !want(sd) || seen(sd)) && (b.stF || 0) < 60 && !b.setl) return; /* both fleets on screen first */
    try { P = b.l25 = bt25Plan(b, scr, Q, W, H, top, bot); } catch (e) { b.l25 = { W, H, u: {}, side: {}, bad: 1 }; return; } }
  else if (!P.bad && (b.f25n = (b.f25n || 0) + 1) % 20 === 0) for (const sd of ["a", "d"]) if (!P.side[sd] && want(sd) && seen(sd)) { try { const P2 = bt25Plan(b, scr, Q, W, H, top, bot); if (P2.side[sd]) { P.side[sd] = P2.side[sd]; for (const i in P2.u) if (Q[i].side === sd) P.u[i] = P2.u[i]; } } catch (e) {} } /* a side that arrived late */
  const t = performance.now(), fh = Math.max(1, bot - top);
  for (const i in P.u) { const e = P.u[i]; if (!scr[i]) continue;
    if (e.n < 1 && e.w) { const g = b.geo && b.geo[i]; if (g && g.L && g.f >= (b.gf || 0) - 3 && g.f !== e.gf) { e.gf = g.f; const wA = g.L * e.dk + (g.vc > 1 ? g.L * .45 : 0); if (wA > e.w * 1.05) { e.s *= Math.max(.65, e.w / wA); } e.n++; } } /* v1325b an alien hull drawn wider than its slot: stepped down to fit it, at the start */ const dx = Math.sin(t * .00031 + e.ph) * W * .0035, dy = Math.cos(t * .00027 + e.ph * 1.3) * fh * .003;
    scr[i] = Object.assign({}, scr[i], { x: e.x + dx, y: e.y + dy, s: e.s }); if (e.face && b.face) b.face[i] = e.face; }
  /* v1325b a giant (a beast, a Hive Leviathan, a boss ship) outside the formations: drawn no larger than its own half allows and kept in
     that half with a clear gap before the other side's front row (a lunge still moves it, within its half) */
  if (P.side) Q.forEach((q, i) => { if (!q || !scr[i] || P.u[i] || !bt25Free(b, q, i) || !P.side[q.side === "a" ? "d" : "a"]) return; const gk = P.gk || (P.gk = {});
    if (!gk[i]) gk[i] = q.role === "station" ? { s: scr[i].s, rx: (p0 => p0 && p0.rx ? p0.rx * .9 : W * .08)(scr[i].fp), ry: (p0 => p0 && p0.ry ? p0.ry * .9 : W * .05)(scr[i].fp), gap: P.vert ? fh * .03 : W * .03, wm: 1e9, dk: 1, n: 9 } : bt26Gd(b, q, scr[i].s, W, fh, P.vert); const G = gk[i];
    { const rp = b.repOf && b.repOf[i] != null ? b.repOf[i] : i, g = b.geo && b.geo[rp]; if (g && g.L && g.f >= (b.gf || 0) - 3 && g.f !== G.gf) { G.gf = g.f; const wA = g.L * G.dk * (g.vc > 1 ? 1.3 : 1); /* as drawn last frame */
        if (wA > G.wm * 1.03 && G.n++ < 6) { G.s *= G.wm / wA; G.rx = G.wm * .5; G.ry = G.wm * .27; } else if (wA > G.rx * 2) { G.rx = wA * .5; G.ry = wA * .27; } } } /* a hull drawn bigger than asked (a size the estimate missed): stepped down, a few times at most */
    const p = scr[i], c = bt25Cl(P.vert, q.side === P.low, top, fh, W, p.x, p.y, G.rx, G.ry, G.gap);
    scr[i] = Object.assign({}, p, { x: c[0], y: c[1], s: G.s }); });
  /* v1325b a Titan stands in its own side's half at a size that fits it (pnStage put it in the middle of the field) */
  { const ti = bt26Ti(b, Q); if (ti >= 0 && scr[ti] && P.side) { const T6 = bt26TiAt(b, Q[ti], W, H, top, bot, P.vert, Q[ti].side === P.low), br = Math.sin(t * .00035) * fh * .005; scr[ti] = Object.assign({}, scr[ti], { x: T6.x, y: T6.y + br }); } }
  b.scr25 = scr; }
{ const f0 = bFinalLay; bFinalLay = function (b, scr, Q, W, H, top, bot, real) { const r = f0.apply(this, arguments); try { bt25Lock(b, scr, Q, W, H, top, bot); } catch (e) {} return r; }; }

/* ---------- v1325b sizes that fit the field: giants, stations (the Carcinid nest, Mimic hives) and the Titans ---------- */
function bt26Vert(W, H) { return H > W * 1.05; }
/* a giant's drawn size, capped: its width within its half (wide screens) or the field (portrait), its height within a third of the field */
function bt26Gd(b, q, s, W, fh, vert) { const d = b.qs || 1, rs = (() => { try { return bRise(b, q); } catch (e) { return 1; } })(), vk = (() => { try { return bVsK(b, q); } catch (e) { return 1; } })();
  const base = Math.max(8 * d, clamp(W * .1 * bLen(q.k), 11 * d, W * bCapW(q.k)) * rs * vk) / Math.max(1e-6, s) /* per unit of s */, dk = (DRAWK[q.k] || (AL[q.k] ? 2 : 1.8)) * (typeof MON_WAVE !== "undefined" && MON_WAVE[q.k] ? MBF_Z : 1);
  const Lraw = base * s, L = bFitL(q.k, Lraw, W) /* capped by the field width */, w = L * dk, wm = Math.min(vert ? W * .9 : W * .34, (vert ? fh * .36 : fh * .6) * 2);
  const L2 = Math.min(L, wm / dk), s2 = s * L2 / Math.max(1e-6, Lraw) /* the size asked for so the drawn hull is L2 (below the width cap, so it takes effect) */;
  return { s: Math.min(s, s2), rx: L2 * dk * .5, ry: L2 * dk * .27, gap: vert ? fh * .035 : W * .03, wm, dk, n: 0 }; }
function bt26Ti(b, Q) { if (b.anb || !Q) return -1; if (b.ti26 != null) return b.ti26; return (b.ti26 = Q.findIndex(q => q && q.role === "station" && typeof PN_M !== "undefined" && PN_M[q.k])); }
/* the Titan's picture is 2L x L (L = Lr x MBF_Z): portrait at most 40% of the field tall and 88% of the width; wide at most 82% tall and 40% wide */
function bt26TiL(vert, W, fh) { return vert ? Math.min(fh * .37, W * .44) : Math.min(fh * .82, W * .2); }
function bt26TiAt(b, q, W, H, top, bot, vert, lowS) { const fh = Math.max(1, bot - top), L = Math.min(bt26TiL(vert, W, fh), W * .24 * 1.25 * MBF_Z);
  return vert ? { x: W / 2, y: lowS ? top + L * .5 + fh * .01 : bot - L * .5 - fh * .02, rx: L, ry: L * .5 } : { x: lowS ? W * .03 + L : W * .97 - L, y: (top + bot) / 2, rx: L, ry: L * .5 }; }
function bt26StaK(b, q, W, H, fh, zs) { try { if (!q || q.role !== "station" || (b.anb && b.Q && b.Q[b.anb.i] === q)) return 1; const vert = bt26Vert(W, H), raw = (MIM_STA[q.k] ? W * MIM_STA[q.k] : W * .24 * clamp(zs || 1, .6, 1.25)) * (b.anb ? .55 : 1);
    const pn = typeof PN_M !== "undefined" && PN_M[q.k], max = pn ? bt26TiL(vert, W, fh) / MBF_Z : vert ? Math.min(fh * .34, W * .24) : Math.min(fh * .42, W * .13);
    return clamp(max / Math.max(1, raw), .2, 1); } catch (e) { return 1; } }

/* the Titans' own fit (v1039) sizes them from the whole canvas (the full width on a phone, most of a Fold): their fill is scaled down for the
   call so the drawn picture (2L x L) stays within bt26TiL, measured from the size that fit actually chose (PNR.fitLr) and settled over a few frames */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const F0 = q && typeof PN_FILL !== "undefined" ? PN_FILL[q.k] : null;
    if (!b || !F0 || !b.l25 || b.anb || !(Math.max(F0.fx, F0.fy) > .2)) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const k = b.tk26 || 1, Fs = { fx: F0.fx / k, fy: F0.fy / k }; PN_FILL[q.k] = Fs; let r, dy = 0;
    try { if (b.lr26 > 0) { const m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1, Wd = ctx.canvas.width / sx, Hd = ctx.canvas.height / sx, z = MBF_Z, kk = q.k === "pn_ves" ? .84 : 1;
        const Lw = Wd * (Hd > Wd ? .96 : 1) / (2 * Fs.fx), Lh = Hd * (Hd > Wd ? .88 : .86) * (q.k === "pn_shvf" ? .64 : q.k === "pn_ves" ? .58 : q.k === "pn_ifx" || q.k === "pn_ifxf" ? .62 : .52) / Fs.fy, L0 = Math.min(Lw, Lh) / (z * kk);
        if (b.lr26 > L0) dy = (b.lr26 - L0) * Fs.fy * .74 * z * kk; } } catch (e) {}
    try { r = s0(ctx, b, q, i, cx, cy - dy, Lr, T, real); if (PNR.fitQ === q && PNR.fitLr > 0) b.lr26 = PNR.fitLr; } finally { const F1 = PN_FILL[q.k]; if (F1 === Fs) PN_FILL[q.k] = F0; else if (F1) { const ex = (F1.fx - .88 * Fs.fx) / .12, ey = (F1.fy - .88 * Fs.fy) / .12; PN_FILL[q.k] = { fx: F0.fx + (ex - F0.fx) * .12, fy: F0.fy + (ey - F0.fy) * .12 }; } }
    try { if (PNR.fitQ === q && PNR.fitLr > 0) { const P = b.l25, fh = Math.max(1, P.bot - P.top), Lm = bt26TiL(P.vert, P.W, fh), L = PNR.fitLr * MBF_Z; b.tk26 = clamp(k * Lm / Math.max(1, L), .15, 1); } } catch (e) {}
    return r; }; }

/* ---------- v1325b clean salvos: on each beat a side's formations fire front row first, then the rows behind, a moment apart ---------- */
/* The volley itself (its target, its hits, its kills) is the simulation's; only when its shots leave is staggered (at most ~0.4 s of battle time). */
{ const v0 = spawnVolley; spawnVolley = function (b, v) { try { const P = b && b.l25, e = P && P.u && P.u[v.s];
      if (e && !b.settling && !(b.simT >= b.end)) { const st = (e.rk || 0) * .085 + (e.ok || 0) * .03, t0 = Math.max(v.t, b.simT || 0) + Math.min(.4, st); if (t0 > v.t + 1e-4) v = Object.assign({}, v, { t: t0 }); } } catch (e) {}
    return v0.call(this, b, v); }; }

/* ---------- destruction: a hull that dies breaks into pieces that drift from its own slot, glowing at the cuts ---------- */
function bt25Hull(b, i) { const q = b.Q[i]; if (!q) return null; const key = q.side + "|" + q.k; let n = 0; b.Q.forEach((q2, j) => { if (q2 && q2.side + "|" + q2.k === key) n += Math.max(0, b.n[j]); }); return n; }
function bt25Break(b, i, j, dead) { const q = b.Q[i], scr = b.scr25; if (!q || !scr || !scr[i] || b.lowFx || bt25Giant(b, q, i)) return;
  const rep = b.repOf && b.repOf[i] != null ? b.repOf[i] : i, g = b.geo && b.geo[rep]; if (!g || !g.L) return;
  const o = OFFS[j] || OFFS[0], L = g.L * (j ? .8 : 1), x = scr[i].x - g.face * o[0] * g.L * .62, y = scr[i].y + o[1] * g.L * .5, t = performance.now(), d = b.qs || 1;
  const big = BIG_R.has(q.role) || bLen(q.k) > .8; if (big && dead && j === 0) { b.rings.push({ x, y, t: t + 60, col: "255,214,170", r0: L * .2, r1: L * 1.9, life: 620 }); return; } /* a capital ship already breaks up as its wreck */
  const A = BT25.pc, cap = WEAK ? 6 : MOBILE ? 14 : 24; while (A.length >= cap) A.shift();
  const c1 = -.3 + (Math.random() - .5) * .2, c2 = .28 + (Math.random() - .5) * .2, tl = (Math.random() - .5) * .5, R = Math.random;
  const cuts = [[-1.05, c1], [c1, c2], [c2, 1.05]];
  cuts.forEach(([u0, u1], m) => { const mid = (u0 + u1) / 2, out = m === 0 ? -1 : m === 2 ? 1 : (R() - .5);
    A.push({ k: q.k, acc: q.acc || b.acc[q.side], x, y, L, face: g.face, u0, u1, tl, mid, t, life: 2300 + R() * 700, vx: (out * .16 + (R() - .5) * .04) * L / 1000 * g.face, vy: ((R() - .5) * .14 + (m - 1) * .05) * L / 1000, va: (R() - .5) * .0011, side: q.side }); });
  b.rings.push({ x, y, t, col: "255,226,190", r0: L * .15, r1: L * (1.3 + bLen(q.k) * .6), life: 520 });
  if (b.embers) for (let k = 0; k < (MOBILE ? 6 : 10); k++) { const a = R() * TAU, s = (.03 + R() * .08) * d; b.embers.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: t + R() * 80, life: 900 + R() * 1200, r: (.8 + R() * 1.2) * d, ph: R() * 9 }); }
  b.shake = Math.max(b.shake || 0, (2 + Math.min(4, bLen(q.k) * 4)) * d); }
function bt25Pieces(ctx, b, t, lo) { const A = BT25.pc; if (!A.length) return; for (let n = A.length - 1; n >= 0; n--) if (t - A[n].t > A[n].life) A.splice(n, 1);
  for (const p of A) { const e = t - p.t, k = e / p.life; if (e < 0) continue; const L = p.L, cx = p.x + p.vx * e, cy = p.y + p.vy * e, a = p.va * e, al = k < .55 ? 1 : 1 - (k - .55) / .45;
    const x0 = p.u0 * L, x1 = p.u1 * L, sh = p.tl * L * .5;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.globalAlpha = al;
    ctx.beginPath(); ctx.moveTo(x0 - sh, -L * .6); ctx.lineTo(x1 - sh, -L * .6); ctx.lineTo(x1 + sh * .6, 0); ctx.lineTo(x1 + sh, L * .6); ctx.lineTo(x0 + sh, L * .6); ctx.lineTo(x0 + sh * .6, 0); ctx.closePath(); ctx.save(); ctx.clip();
    try { drawSide(ctx, p.k, 0, 0, L, p.acc, p.face, true); } catch (er) {}
    ctx.globalCompositeOperation = "source-atop"; ctx.globalAlpha = al * Math.min(.62, k * 1.1); ctx.fillStyle = "#05070b"; ctx.fillRect(-L * 1.2, -L * .7, L * 2.4, L * 1.4); ctx.restore(); /* the pieces cool and darken */
    if (!lo) { const hot = Math.max(0, 1 - k * 1.6); if (hot > 0) { ctx.globalCompositeOperation = "lighter"; ctx.lineWidth = Math.max(1, L * .035); ctx.strokeStyle = `rgba(255,${150 + hot * 90 | 0},${70 + hot * 60 | 0},${hot * .9})`;
        ctx.beginPath(); if (p.u0 > -1) { ctx.moveTo(x0 - sh, -L * .3); ctx.lineTo(x0 + sh * .6, 0); ctx.lineTo(x0 + sh, L * .3); } if (p.u1 < 1) { ctx.moveTo(x1 - sh, -L * .3); ctx.lineTo(x1 + sh * .6, 0); ctx.lineTo(x1 + sh, L * .3); } ctx.stroke(); } }
    ctx.restore(); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
{ const a0 = applyVolley; applyVolley = function (b, v) { let n0 = null, q = null; try { if (v && v.dead > 0 && b && b.Q && b.scr25 && b.simT < b.end + 1) { q = b.Q[v.e]; n0 = bt25Hull(b, v.e); } } catch (e) {}
  const r = a0.apply(this, arguments);
  try { if (n0 != null && q && !b.settling) { const n1 = bt25Hull(b, v.e), c0 = n0 > 0 ? bVc(q, n0, 3) : 0, c1 = n1 > 0 ? bVc(q, n1, 3) : 0; for (let j = c0 - 1; j >= c1; j--) bt25Break(b, v.e, j, n1 <= 0); } } catch (e) {}
  return r; }; }
{ const s0 = settleBattle; settleBattle = function (b) { b.settling = 1; try { return s0.apply(this, arguments); } finally { b.settling = 0; BT25.pc.length = 0; } }; }
{ const f0 = drawBattleFlags; drawBattleFlags = function (ctx, b, scr, pos, W, H, t, real, T, lo, d) { try { bt25Pieces(ctx, b, t, lo); } catch (e) {} return f0.apply(this, arguments); }; }

/* ---------- sharp: battle canvases at the device's real pixel ratio, within a pixel budget (the frame-time fallback still steps down) ---------- */
function bt25Qs(b, cv) { const dpr = window.devicePixelRatio || 1, n = (b.Q || []).length, def = Math.min(dpr, WEAK ? 1.5 : IOS ? (n > 20 ? 1.5 : 2) : MOBILE ? (n > 24 ? 1.75 : 2) : (n > 24 ? 1.5 : 2));
  if (WEAK || IOS) return def; const z = bCvSz(cv), px = Math.max(1, z[0] * z[1]), bud = (MOBILE ? 4.2e6 : 5.6e6) * (n > 24 ? .72 : 1);
  return Math.max(def, Math.floor(Math.min(dpr, Math.sqrt(bud / px)) * 8) / 8); }
{ const d0 = drawBattle; drawBattle = function (t) { try { const b = battle, cv = document.getElementById("bcv"); if (b && cv) { if (!b.qs) { b.qs = bt25Qs(b, cv); b.qs0 = b.qs; } const c = cv.getContext("2d"); if (c.imageSmoothingQuality !== "high") c.imageSmoothingQuality = "high"; if (b.fxc) { const f = b.fxc.getContext("2d"); if (f.imageSmoothingQuality !== "high") f.imageSmoothingQuality = "high"; } } } catch (e) {}
  return d0.apply(this, arguments); }; }
{ const c0 = closeBattle; closeBattle = function () { BT25.pc.length = 0; return c0.apply(this, arguments); }; }

/* ---------- slimmer, see-through HUD round the battle (every control kept) ---------- */
document.head.insertAdjacentHTML("beforeend", `<style id="bt25css">
#battle .bhud{padding:4px 10px 3px;border-width:0!important}
#battle .bhud.top{min-height:0;padding-top:calc(4px + env(safe-area-inset-top,0px));background:linear-gradient(180deg,rgba(3,10,18,.8) 0%,rgba(3,10,18,.55) 70%,rgba(3,10,18,.12) 100%)}
#battle .bhud.bot{min-height:0;padding-bottom:calc(4px + env(safe-area-inset-bottom,0px));background:linear-gradient(0deg,rgba(3,10,18,.8) 0%,rgba(3,10,18,.55) 70%,rgba(3,10,18,.12) 100%)}
#battle .bh-k{font-size:12.5px}
#battle .bh-nm{font-size:11px}
#battle .bh-doc{font-size:9px}
#battle .bh-pw{height:3px;margin:3px 0 2px}
#battle .bh-st{font-size:10px;gap:1px 10px}
#battle .bh-ros{margin-top:3px;max-height:19px;gap:3px}
#battle .bh-ros.open{max-height:38vh}
#battle .bh-ros span{font-size:9.5px;padding:1px 6px 1px 5px}
#battle .bh-more{font-size:9.5px;padding:1px 7px}
#battle .bctl{bottom:calc(var(--bhb,11%) + 4px)}
#battle .bctl button{height:30px!important;background:rgba(6,18,28,.56);border-color:rgba(95,208,255,.32)}
#battle .bctl button.on{border-color:rgba(255,214,106,.6)}
#battle.battle .bx{top:calc(var(--bht,13%) + 4px);height:32px;padding:0 11px;font-size:13px!important;background:rgba(10,30,60,.55);border-width:1px}
#battle .bev{top:calc(var(--bht,13%) + 42px)}
#battle .bevt{height:24px;background:rgba(4,12,20,.55)}
#battle .pydbsk{top:calc(var(--bht,13%) + 4px);height:34px}
</style>`);
