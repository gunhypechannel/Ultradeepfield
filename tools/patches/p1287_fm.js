/* ---------- v1287 bigger ships in the anchored formations; the Depths' floor battles play by themselves ---------- */
/* Owner: "in battle simulation i love the spacing and formations but cant we make all the ships bigger to maximize their appearance
   across platforms? just dont want all the empty wasted space, keep it neat and clean".
   The formations stay anchored: one slot per ship type, small hulls in the front rows, capitals in the rear, the Cube Destroyer in the
   bottom-left corner with everyone kept clear of it. What changed is the fit rule. Before, each side's slots were a fixed grid on fixed
   fractions of the field, and ships could only SHRINK until the biggest fitted its slot, so most fights left the field mostly empty.
   Now each side gets a box (its half of the field), its types are stacked in rows (portrait) or columns (landscape) whose depth follows
   the hulls in them, every row/column uses the full width that is free (the Cube's corner and the Back/Log buttons are cut out of the
   rows they touch), and while the fleets settle out of sight the side's scale grows or shrinks until the rows fill the box with a margin.
   Once the fleets show, slots and sizes are held for the whole fight. */
const FM87 = { MA: 1.16, MD: 1.12 }; /* across / depth margins: a little more than the layout push (1.12 / 1.08), so nothing is pushed */
function fm87CdR(rx, ry, W, top, bot, b) { const FH = Math.max(1, bot - top), sc = Math.min(1, Math.min(FH * .34, W * .2, b && b.cd87 ? b.cd87 * 2 : 1e9) / Math.max(1, ry * 2)); rx *= sc; ry *= sc; return { rx, ry, x: W * .02 + rx * .9, y: bot - ry * .95 }; } /* the Cube Destroyer as bFinalLay draws it */
function fm87Zones(b, Q, W, H, top, bot, fp) { const Z = [], fh = Math.max(1, bot - top); let nCd = 0;
  /* the Cube Destroyer's corner (as bFinalLay draws it, capped), with a margin */
  Q.forEach((q, i) => { if (!q || q.k !== "worldbreaker" || b.superSide === q.side || !(b.n[i] > 0 || (b.deadAt[i] == null))) return; nCd++; const p = fp[i], c = p ? fm87CdR(p.rx0 || p.rx, p.ry0 || p.ry, W, top, bot, b) : fm87CdR(fh * .3, fh * .2, W, top, bot, b), cx = nCd % 2 === 1 ? c.x : W - c.x;
    Z.push({ x0: cx - c.rx * 1.12 - W * .015, x1: cx + c.rx * 1.12 + W * .015, y0: c.y - c.ry * 1.1 - fh * .015, y1: bot + fh }); });
  /* the buttons over the field: Back with the Log pill under it, and the playback bar where it floats inside the field (wide screens) */
  try { const cv = document.getElementById("bcv"), cr = cv.getBoundingClientRect(), k = W / Math.max(1, cr.width), w = cv.parentNode, bx = w.querySelector(".bx"), bev = w.querySelector(".bev"), bc = w.querySelector("#bctl");
    if (bx && bx.offsetWidth) { const r = bx.getBoundingClientRect(); let R = r.right, B = r.bottom + 40;
      if (bev) for (const e of bev.children) { const s = e.getBoundingClientRect(); if (s.width && s.width < cr.width * .4) { R = Math.max(R, s.right); B = Math.max(B, s.bottom); } }
      Z.push({ x0: -W, x1: (R - cr.left) * k + W * .02, y0: -H, y1: (B - cr.top) * k + 6 }); }
    if (bc && bc.offsetWidth && !bc.hidden) { const r = bc.getBoundingClientRect(), y0 = (r.top - cr.top) * k - 6; if (y0 < bot - 2) Z.push({ x0: (r.left - cr.left) * k - 8, x1: (r.right - cr.left) * k + 8, y0, y1: bot + fh }); } } catch (e) {}
  /* bosses and giants (no squadron may stand inside one: bClearBoss / bFinalLay push them out) */
  if (b.superSide && b.scC) { const Lc = Math.min(W, H) * .62, wb = b.r && (b.r.wb || b.r.sbk || b.r.omega); Z.push({ e: 1, x: b.scC.x, y: b.cyF != null ? b.cyF : b.scC.y, rx: wb ? Math.min(W * .3, Lc * .62) : Lc * .44, ry: wb ? Math.min(fh * .44, Lc * .52) : Lc * .44 }); }
  const gk = k => !!(typeof TITAN_LEN !== "undefined" && TITAN_LEN[k]) || !!BOSSK[k] || (MON[k] && typeof bBig === "function" && bBig(k));
  Q.forEach((q, i) => { if (!q || q.k === "worldbreaker" || (b.superSide && q.side === b.superSide)) return; const p = fp[i]; if (!p || !p.rx) return;
    if ((b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i) || (q.role === "station" && typeof PN_M !== "undefined" && PN_M[q.k]) || gk(q.k)) Z.push({ e: 1, x: p.x, y: p.y, rx: p.rx * .92, ry: p.ry * .92 }); });
  return Z; }
/* one side's rows: counts front to rear; dims [wa, wd] per type (across, depth half-sizes); returns the misfit and every type's place.
   Each row uses every stretch of its width that is free: zones (the Cube's corner, buttons, a boss) are cut out of the rows they touch. */
function fm87Lay(F, G2, dims, cnt, bx, Z) { const [a0, a1, d0, d1] = bx, DD = Math.max(1, d1 - d0), rows = []; let k = 0, MA = FM87.MA, MD = FM87.MD;
  for (const c of cnt) { const ks = []; for (let j = 0; j < c; j++) ks.push(k++); rows.push({ ks, h: Math.max(...ks.map(t => dims[t][1] * 2 * MD)) }); }
  const D = rows.reduce((s, r) => s + r.h, 0), gap = Math.max(0, DD - D) / (rows.length + 1); let s = 0, mr = D / DD; const pos = [];
  for (const r of rows) { s += gap + r.h / 2; const dc = G2.front > 0 ? d0 + s : d1 - s, r0 = dc - r.h / 2, r1 = dc + r.h / 2; s += r.h / 2;
    const wa = Math.max(...r.ks.map(t => dims[t][0])), wd = Math.max(...r.ks.map(t => dims[t][1])); let segs = [[a0, a1]];
    const cut = (u0, u1) => { const o = []; for (const g of segs) { if (u1 <= g[0] || u0 >= g[1]) { o.push(g); continue; } if (u0 > g[0]) o.push([g[0], u0]); if (u1 < g[1]) o.push([u1, g[1]]); } segs = o; };
    for (const z of Z) { if (z.e) { const ra = (z.ra + wa * .82) * 1.05, rd = (z.rd + wd * .82) * 1.05, dd = Math.abs(dc - z.cd); if (dd >= rd) continue; const hw = ra * Math.sqrt(1 - (dd / rd) ** 2); cut(z.ca - hw, z.ca + hw); }
      else if (!(z.d1 <= r0 || z.d0 >= r1)) cut(z.a0, z.a1); }
    const ws = r.ks.map(t => dims[t][0] * 2 * MA), wmin = Math.min(...ws); segs = segs.filter(g => g[1] - g[0] >= wmin * .9);
    const tot = ws.reduce((a, b) => a + b, 0), free = segs.reduce((a, g) => a + g[1] - g[0], 0);
    /* fill the stretches in order; whatever does not fit makes the row misfit (the scale then steps down) */
    let q = 0; const put = segs.map(() => []);
    for (let g = 0; g < segs.length && q < ws.length; g++) { let u = 0; const L = segs[g][1] - segs[g][0]; while (q < ws.length && u + ws[q] <= L + .5) { u += ws[q]; put[g].push(q++); } }
    if (q < ws.length || !segs.length) { mr = Math.max(mr, 1.02, free > 0 ? tot / free : 3); if (!segs.length) segs = [[a0, a1]], put.length = 0, put.push([]); while (q < ws.length) put[put.length - 1].push(q++); }
    else for (let g = 0; g < segs.length; g++) if (put[g].length) mr = Math.max(mr, put[g].reduce((a, x) => a + ws[x], 0) / Math.max(1, segs[g][1] - segs[g][0]));
    /* even gaps inside each stretch; a row that uses one stretch of the full width spreads across it */
    for (let g = 0; g < segs.length; g++) { const P = put[g]; if (!P.length) continue; const L = segs[g][1] - segs[g][0], w = P.reduce((a, x) => a + ws[x], 0), g2 = Math.max(0, L - w) / (P.length + 1); let a = segs[g][0];
      for (const x of P) { a += g2 + ws[x] / 2; pos[r.ks[x]] = [a, dc]; a += ws[x] / 2; } } }
  return { mr, pos }; }
function fm87Counts(n, r, frontHeavy) { const base = Math.floor(n / r), ex = n - base * r, o = []; for (let j = 0; j < r; j++) o.push(base + (frontHeavy ? (j < ex ? 1 : 0) : (j >= r - ex ? 1 : 0))); return o; }
function fm87Fit(b, F, Q, W, H, top, bot) { const fh = Math.max(1, bot - top), settle = !b.setl, fp = {}; for (const p of b.lastP) fp[p.i] = p; if (!b.fitS) return;
  if (b.cd87 == null) for (const p of b.lastP) if (Q[p.i] && Q[p.i].k === "worldbreaker" && p.ry) { const ry = p.ry0 || p.ry; b.cd87 = ry * Math.min(1, Math.min(fh * .34, W * .2) / Math.max(1, ry * 2)) * 1.15; break; } /* the Cube as it stood before the fleets grew */
  if (settle || !F.z87) F.z87 = fm87Zones(b, Q, W, H, top, bot, fp);
  for (const sd in F.S) { const G2 = F.S[sd], ks = G2.ks || []; if (!ks.length) continue;
    /* each type's footprint: the biggest of its squadrons on screen; a type still warping in is sized from its hull length */
    const R = ks.map(() => null); for (const i in G2.slot) { const p = fp[i], t = ks.indexOf(Q[+i] && Q[+i].k); if (!p || !p.rx || t < 0) continue; const o = R[t]; R[t] = o ? [Math.max(o[0], p.rx), Math.max(o[1], p.ry)] : [p.rx, p.ry]; }
    const kn = R.findIndex(Boolean); if (kn < 0) continue;
    for (let t = 0; t < ks.length; t++) if (!R[t]) { const f = clamp(bLen(ks[t]) / Math.max(.05, bLen(ks[kn])), .5, 2.2); R[t] = [R[kn][0] * f, Math.max(R[kn][1] * Math.sqrt(f), R[kn][1] * .8)]; }
    const dims = R.map(r => F.vert ? [r[0], r[1]] : [r[1], r[0]]);
    if (settle || !G2.bx87) { let bx; const eb = G2.eb || (b.superSide && b.superSide !== sd), nb = b.superSide && b.superSide !== sd ? .3 : eb ? .46 : .52 /* facing one colossal boss: more of the field, the boss cut out of the rows it touches */, gp = fh * .015;
      if (F.vert) { const Y0 = top + fh * .01, Y1 = bot - fh * .01; bx = G2.front > 0 ? [W * .03, W * .97, top + fh * nb + gp, Y1] : [W * .03, W * .97, Y0, top + fh * (1 - nb) - gp]; }
      else { const X0 = W * .02, X1 = W * .98; const xa = G2.front > 0 ? [W * nb + W * .012, X1] : [X0, W * (1 - nb) - W * .012]; bx = [top + fh * .02, bot - fh * .02, xa[0], xa[1]]; }
      G2.bx87 = bx; G2.zz87 = F.z87.map(z => z.e ? (F.vert ? { e: 1, ca: z.x, cd: z.y, ra: z.rx, rd: z.ry } : { e: 1, ca: z.y, cd: z.x, ra: z.ry, rd: z.rx }) : F.vert ? { a0: z.x0, a1: z.x1, d0: z.y0, d1: z.y1 } : { a0: z.y0, a1: z.y1, d0: z.x0, d1: z.x1 }); }
    const bx = G2.bx87, Zs = G2.zz87, n = ks.length;
    let B = null; if (settle || !G2.cnt87) { for (let r = 1; r <= n; r++) for (const fhv of [true, false]) { const cnt = fm87Counts(n, r, fhv), L = fm87Lay(F, G2, dims, cnt, bx, Zs); if (!B || L.mr < B.mr - 1e-9) B = Object.assign(L, { cnt }); }
      if (G2.cnt87 && B.cnt.join() !== G2.cnt87.join()) { const L = fm87Lay(F, G2, dims, G2.cnt87, bx, Zs); if (L.mr <= B.mr * 1.04) B = Object.assign(L, { cnt: G2.cnt87 }); } /* no flip-flopping between two layouts */
      G2.cnt87 = B.cnt; }
    else B = fm87Lay(F, G2, dims, G2.cnt87, bx, Zs);
    if (settle || !G2.p87 || b.intro > 0) G2.p87 = B.pos.map(p => p && (F.vert ? [p[0], p[1]] : [p[1], p[0]]));
    G2.L87 = 1; const mr = G2.mrN = B.mr;
    if (settle) { if (G2.w87 > 0) { G2.w87--; b.dnF = b.stF || 0; continue; } /* the footprints lag the scale by two frames: wait for them */
      if (mr < 1 && G2.stop87) continue; let f = clamp(.97 / Math.max(.05, mr), .55, 1.8);
      if (f > 1 && G2.mr87 != null && G2.f87 > 1.005 && mr > G2.mr87 * .995) { G2.stop87 = 1; continue; } /* already drawn at its largest (hull caps) */
      G2.mr87 = mr; G2.f87 = f; if (Math.abs(f - 1) > .008) { b.fitS[sd] = clamp(b.fitS[sd] * f, .15, 6); G2.w87 = 2; b.dnF = b.stF || 0; /* the fleets stay out of sight until this settles */ } }
    else if (mr > 1.06 && b.intro > 0 && !(G2.w87 > 0)) { b.fitS[sd] /= Math.min(mr / .97, 1.6); G2.w87 = 2; } /* not settled in time (a slow device) or a late ally that would not fit: down, still during the intro */
    else if (G2.w87 > 0) G2.w87--; }
  if (settle) { /* the two fleets stay within 1.6x of each other (a boss side is sized by its own rules) */ const fl = sd => b.fitS[sd] && sd !== b.superSide && !(F.S[sd === "a" ? "d" : "a"] || {}).eb && !(F.S[sd] || {}).eb;
    if (fl("a") && fl("d")) { const lo = Math.min(b.fitS.a, b.fitS.d); for (const sd of ["a", "d"]) if (b.fitS[sd] > lo * 1.6) { b.fitS[sd] = lo * 1.6; if (F.S[sd]) F.S[sd].stop87 = 1; } } } }
function fm87Pos(F, G2, Q, i) { if (!G2.p87 || !G2.ks) return null; const t = G2.ks.indexOf(Q[i] && Q[i].k); return t >= 0 ? G2.p87[t] || null : null; }

/* ---------- the Depths: the floor's battle plays at once, with a Skip ---------- */
/* Owner: "when descending pyramids you shouldnt have to press play battle it should automatically play and allow you to skip it". */
const PYD87 = { hold: false, toasts: [], bs: false, sig: null };
function pyd87Release() { if (!PYD87.hold) return; PYD87.hold = false; const T = PYD87.toasts.splice(0), bs = PYD87.bs, sig = PYD87.sig; PYD87.bs = false; PYD87.sig = null;
  try { document.querySelectorAll(".pydbsk").forEach(e => e.remove()); } catch (e) {}
  try { if (typeof PYD !== "undefined") PYD.flown = null; if (typeof sheet !== "undefined" && sheet && sheet.type === "depths") renderSheet(); } catch (e) {}
  T.forEach((a, i) => setTimeout(() => { try { toast.apply(null, a); } catch (e) {} }, 350 + i * 900));
  setTimeout(() => { try { if (sig) pydSigShow.apply(null, sig); else if (bs) bsNext(); } catch (e) {} }, 600); }
{ const t0 = toast; toast = function () { if (PYD87.hold) { PYD87.toasts.push([...arguments]); return; } return t0.apply(this, arguments); }; }
{ const b0 = bsNext; bsNext = function () { if (PYD87.hold) { PYD87.bs = true; return; } return b0.apply(this, arguments); }; }
setTimeout(() => { try { const s0 = pydSigShow; pydSigShow = function () { if (PYD87.hold) { PYD87.sig = [...arguments]; return; } return s0.apply(this, arguments); }; } catch (e) {} }, 120);
{ const c0 = closeBattle; closeBattle = function () { const was = PYD87.hold; const r = c0.apply(this, arguments); if (was) pyd87Release(); return r; }; }
{ const p0 = pydSend; pydSend = function (f, won, choice, rep) { const r = p0.apply(this, arguments);
  if (rep && !PYD87.hold) { try { playBattle(rep); PYD87.hold = true; const w = document.getElementById("battle");
      if (w) { const k = document.createElement("button"); k.className = "pydbsk"; k.setAttribute("data-act", "pydSkip"); k.setAttribute("aria-label", "Skip the battle and see the result"); k.textContent = "Skip ›"; w.appendChild(k); }
      else pyd87Release(); } catch (e) { pyd87Release(); } }
  return r; }; }
setTimeout(() => Object.assign(ACT, { pydSkip: () => { if (battle) closeBattle(); else pyd87Release(); } }), 70);
document.head.insertAdjacentHTML("beforeend", `<style>.battle .pydbsk{position:absolute;top:calc(var(--bht,13%) + 8px);right:12px;z-index:4;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(232,194,90,.55);background:rgba(10,8,5,.78);color:#f0dfb0;font-family:var(--f-display);font-size:15px;letter-spacing:.04em;cursor:pointer}
.battle .pydbsk:hover{border-color:rgba(232,194,90,.9);color:#fff3cf}</style>`);
