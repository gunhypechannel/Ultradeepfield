/* ---------- v1287 bigger ships in anchored formations; the Depths' floor battles play by themselves ---------- */
/* Owner: "i love the spacing and formations but cant we make all the ships bigger ... just dont want all the empty wasted space, keep it neat and clean".
   The formations stay anchored (one slot per ship type, small hulls front, capitals rear, slots given once, the Cube Destroyer bottom-left
   and kept clear). What changed is the scale rule: each side gets a box (its half of the field, less the Cube's corner and the Back button
   with one line of battle news), the grid of slots is chosen to suit that box (columns x rows that let the ships be largest), slot centres
   sit inside the box instead of on its edges, and while the fleets settle out of sight the side's scale grows or shrinks until its biggest
   hull fills its slot with a margin (nothing is pushed apart afterwards). After the fleets show, the size is held (it can only step down
   if a late ally would not fit). */
function fm87CdR(rx, ry, W, top, bot) { const FH = Math.max(1, bot - top), sc = Math.min(1, Math.min(FH * .34, W * .2) / Math.max(1, ry * 2)); rx *= sc; ry *= sc; return { rx, ry, x: W * .02 + rx * .9, y: bot - ry * .95 }; } /* as bFinalLay draws it */
function fm87Grid(n, cols) { const rows = Math.ceil(n / cols), st = rows > 1 && cols > 1 ? .5 : 0, sl = [];
  for (let k = 0; k < n; k++) { const r = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, n - r * cols), off = (cols - inRow) / 2 + (st && inRow === cols ? (r % 2 ? .25 : -.25) : 0);
    sl.push([(c + .5 + off + st / 2) / (cols + st), (r + .5) / rows]); }
  return { rows, st, sl }; }
function fm87Mr(F, n, cols, bx, rx, ry) { const g = fm87Grid(n, cols), cc = (F.vert ? bx[1] - bx[0] : bx[3] - bx[2]) / (cols + g.st), cd = (F.vert ? bx[3] - bx[2] : bx[1] - bx[0]) / g.rows, cw = F.vert ? cc : cd, ch = F.vert ? cd : cc;
  return Math.max(2 * rx * 1.12 / Math.max(1, cw), 2 * ry * 1.08 / Math.max(1, ch)); }
function fm87Best(F, G2, bx, rx, ry) { let B = null; for (let c = 1; c <= G2.n; c++) { const mr = fm87Mr(F, G2.n, c, bx, rx, ry); if (!B || mr < B.mr - 1e-9) B = { c, mr }; }
  if (G2.c87 && G2.c87 !== B.c) { const mp = fm87Mr(F, G2.n, G2.c87, bx, rx, ry); if (mp <= B.mr * 1.03) B = { c: G2.c87, mr: mp }; } return B; }
function fm87Fit(b, F, Q, W, H, top, bot) { const fh = Math.max(1, bot - top), settle = !b.setl, fp = {}; for (const p of b.lastP) fp[p.i] = p;
  if (!b.fitS) return;
  if (settle || !F.z87) { /* the places formations keep clear of */ const Z = []; let nCd = 0, resv = top;
    Q.forEach((q, i) => { if (!q || q.k !== "worldbreaker" || b.superSide === q.side || !(b.n[i] > 0)) return; nCd++; const p = fp[i], c = p ? fm87CdR(p.rx, p.ry, W, top, bot) : fm87CdR(Math.min(fh * .17, W * .1) * 1.6, Math.min(fh * .17, W * .1), W, top, bot), cx = nCd % 2 === 1 ? c.x : W - c.x;
      Z.push({ x0: cx - c.rx * 1.14 - W * .012, x1: cx + c.rx * 1.14 + W * .012, y0: c.y - c.ry * 1.1 - fh * .012, y1: bot + fh }); });
    try { const cv = document.getElementById("bcv"), cr = cv.getBoundingClientRect(), k = W / Math.max(1, cr.width), bx = cv.parentNode.querySelector(".bx");
      if (bx && bx.offsetWidth) { const r = bx.getBoundingClientRect(); resv = (r.bottom - cr.top + 46) * k; Z.push({ x0: -W, x1: Math.max((r.right - cr.left) * k, W * .5), y0: -H, y1: resv }); } } catch (e) {}
    F.z87 = Z; F.r87 = resv; }
  const Z = F.z87, out = {};
  for (const sd in F.S) { const G2 = F.S[sd]; let mx = 0, my = 0; for (const i in G2.slot) { const p = fp[i]; if (p && p.rx) { mx = Math.max(mx, p.rx); my = Math.max(my, p.ry); } } if (!mx) continue;
    if (settle || !G2.bx87) { const share = G2.eb ? .5 : .46; let bx;
      if (F.vert) { const Y0 = Math.max(top + fh * .01, F.r87 || 0), Y1 = bot - fh * .01, D = (Y1 - Y0) * share; bx = [W * .03, W * .97, G2.front > 0 ? Y1 - D : Y0, G2.front > 0 ? Y1 : Y0 + D]; }
      else { const X0 = W * .02, X1 = W * .98, D = (X1 - X0) * share; bx = [G2.front > 0 ? X1 - D : X0, G2.front > 0 ? X1 : X0 + D, top + fh * .02, bot - fh * .02]; }
      for (const z of Z) { if (F.vert && z.y1 <= (F.r87 || 0) + 1 && z.y0 < 0) continue; /* portrait: the top reserve is already out of the field */
        if (z.x1 <= bx[0] || z.x0 >= bx[1] || z.y1 <= bx[2] || z.y0 >= bx[3]) continue;
        const opt = [[z.x1, bx[1], bx[2], bx[3]], [bx[0], z.x0, bx[2], bx[3]], [bx[0], bx[1], z.y1, bx[3]], [bx[0], bx[1], bx[2], z.y0]].filter(o => o[1] - o[0] > W * .12 && o[3] - o[2] > fh * .12);
        if (opt.length) bx = opt.map(o => [o, fm87Best(F, G2, o, mx, my).mr]).sort((a, c) => a[1] - c[1])[0][0]; }
      const B = fm87Best(F, G2, bx, mx, my); G2.bx87 = bx;
      if (B.c !== G2.c87) { G2.c87 = B.c; const g = fm87Grid(G2.n, B.c), ks = G2.ks || []; for (const i in G2.slot) { const k = ks.indexOf(Q[+i] && Q[+i].k); if (k >= 0) G2.slot[i] = g.sl[k]; } G2.cols = B.c; G2.rows = g.rows; } }
    const mr = fm87Mr(F, G2.n, G2.c87, G2.bx87, mx, my); out[sd] = mr;
    if (settle) { if (G2.stop87 && mr < .97) continue; const f = clamp(.97 / mr, .8, 1.25); if (f > 1 && G2.mr87 != null && mr > G2.mr87 * .985 && G2.f87 > 1) { G2.stop87 = 1; continue; } /* drawn at its cap already */ G2.mr87 = mr; G2.f87 = f; if (Math.abs(f - 1) > .015) b.fitS[sd] = Math.min(6, b.fitS[sd] * f); }
    else if (mr > 1.02) b.fitS[sd] /= Math.min(mr, 1.25); }
  if (settle && F.S.a && F.S.d && b.fitS.a && b.fitS.d) { /* the two fleets stay within 1.6x of each other */ const lo = Math.min(b.fitS.a, b.fitS.d); for (const sd of ["a", "d"]) if (b.fitS[sd] > lo * 1.6) b.fitS[sd] = lo * 1.6; } }
function fm87Pos(F, G2, u, v) { const bx = G2.bx87; if (!bx) return null;
  if (F.vert) return [bx[0] + u * (bx[1] - bx[0]), G2.front > 0 ? bx[2] + v * (bx[3] - bx[2]) : bx[3] - v * (bx[3] - bx[2])];
  return [G2.front > 0 ? bx[0] + v * (bx[1] - bx[0]) : bx[1] - v * (bx[1] - bx[0]), bx[2] + u * (bx[3] - bx[2])]; }

/* the Depths: after the descent the floor's battle plays at once (owner: "you shouldnt have to press play battle it should automatically
   play and allow you to skip it"). The result is already decided and sent to the server exactly as before; the rewards, toasts and
   the Signature ceremony wait until the battle closes (Skip, Back, or its end), then show on the Depths page. "Watch the battle" still replays it. */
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
  if (rep && !PYD87.hold) { try { PYD87.hold = true; playBattle(rep); const w = document.getElementById("battle");
      if (w) { const k = document.createElement("button"); k.className = "pydbsk"; k.setAttribute("data-act", "pydSkip"); k.setAttribute("aria-label", "Skip the battle and see the result"); k.textContent = "Skip ›"; w.appendChild(k); }
      else pyd87Release(); } catch (e) { pyd87Release(); } }
  return r; }; }
setTimeout(() => Object.assign(ACT, { pydSkip: () => { if (battle) closeBattle(); else pyd87Release(); } }), 70);
document.head.insertAdjacentHTML("beforeend", `<style>.battle .pydbsk{position:absolute;top:calc(var(--bht,13%) + 8px);right:12px;z-index:4;height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(232,194,90,.55);background:rgba(10,8,5,.78);color:#f0dfb0;font-family:var(--f-display);font-size:15px;letter-spacing:.04em;cursor:pointer}
.battle .pydbsk:hover{border-color:rgba(232,194,90,.9);color:#fff3cf}</style>`);
