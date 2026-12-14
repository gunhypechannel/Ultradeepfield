"""v1183 THE CUBE DESTROYER IN THE CORNER, IN EVERY FIGHT; FORMATIONS KEEP THEIR SPACING (owner, with a Nexaris screenshot: "i dont know
how many times ive asked for the cube destroyer to be in the corner and for the other ships to have neatly spaced formations. we need to
figure this out, im tired of coming back to this issue over and over").
Why it kept coming back: the corner rule (v1020) lived inside the normal layout, and later stages ran after it and moved the Cube
Destroyer again: the Titan stage (v959) put it at the bottom centre, the wide-screen size bump (v1142) made it 1.35x bigger, and the
v1181 boss clearing treated it as a boss of its own side, so its own fleet was allowed to sit on top of it.
Now one final rule runs last, after every stage, in every fight:
* Each Cube Destroyer goes to its own side's rear corner (attackers: bottom left; defenders: top left; a second one takes the other
  corner), at a size capped to about a third of the screen's height, eased once into place and then held there.
* Nothing stands inside it: every other formation, friend or foe, is moved out of its footprint; then formations that touch are spaced
  apart again, using each formation's real size (v1181 used a rough size for all).
GAME_V 1183."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1183;", s); assert k == 1
rep("  try { bClearBoss(b, scr, Q, W, H, top, bot, real); } catch (e) {} /* v1181 nothing stands inside a boss */",
    "  try { bFinalLay(b, scr, Q, W, H, top, bot, real); } catch (e) {} /* v1183 the Cube Destroyer's corner and the spacing, last of all */")
JS = r'''
/* ---------- v1183 the last layout pass: Cube Destroyers in their corners, nothing inside a giant, formations spaced ---------- */
function bFinalLay(b, scr, Q, W, H, top, bot, real) { if (!scr || !Q) return; const x0 = W * .02, x1 = W * .98, y0 = top, y1 = bot, FH = Math.max(1, y1 - y0), seen = new Set(), fp = {};
  for (const P of (b.lastP || [])) fp[P.i] = P; const fpI = i => { const P = fp[i], p = scr[i]; if (P && P.rx) { const k = p && p.s && P.s0 ? p.s / P.s0 : 1; return [P.rx * k, P.ry * k]; } return [W * .03, H * .03]; };
  for (const P of (b.lastP || [])) if (scr[P.i] && P.s0 == null) P.s0 = scr[P.i].s;
  const alive = i => b.n[i] > 0 || (b.deadAt[i] != null && (b.simT || 0) - b.deadAt[i] < .6);
  const giantK = k => !!(typeof TITAN_LEN !== "undefined" && TITAN_LEN[k]) || !!BOSSK[k] || (MON[k] && typeof bBig === "function" && bBig(k));
  /* 1. Cube Destroyers: their own side's rear corner, size capped, eased in once and then held */
  const CD = b.cdC || (b.cdC = {}), cnt = { a: 0, d: 0 }, k0 = Math.min(1, (real || 16) / 600), Bs = [];
  Q.forEach((q, i) => { if (!q || q.k !== "worldbreaker" || !scr[i] || b.superSide === q.side || !alive(i)) return; const p = scr[i] = Object.assign({}, scr[i]); let [rx, ry] = fpI(i);
    const cap = Math.min(FH * .34, W * .2) / Math.max(1, ry * 2), sc = Math.min(1, cap); p.s *= sc; rx *= sc; ry *= sc;
    const n = cnt[q.side]++, low = q.side === "a", left = n % 2 === 0, tx = left ? x0 + rx * .9 : x1 - rx * .9, ty = low ? y1 - ry * .95 : y0 + ry * .9;
    const c = CD[i] || (CD[i] = { x: p.x, y: p.y }); c.x += (tx - c.x) * k0; c.y += (ty - c.y) * k0; p.x = c.x; p.y = c.y; Bs.push({ x: p.x, y: p.y, rx: rx * .85, ry: ry * .85, side: "*" }); seen.add(p); });
  /* 2. the giants and bosses everyone keeps clear of */
  if (b.superSide && b.scC) { const Lc = Math.min(W, H) * .62, wb = b.r && (b.r.wb || b.r.sbk || b.r.omega); Bs.push({ x: b.scC.x, y: b.cyF != null ? b.cyF : b.scC.y, rx: wb ? Math.min(W * .3, Lc * .62) : Lc * .44, ry: wb ? Math.min(FH * .44, Lc * .52) : Lc * .44, side: b.superSide }); }
  const isB = new Set(); Q.forEach((q, i) => { if (!q || !scr[i]) return; if (q.k === "worldbreaker" && b.superSide !== q.side) { isB.add(i); return; } if (b.superSide && q.side === b.superSide) { isB.add(i); return; }
    const pnT = b.pnTF && q.role === "station" && PN_M[q.k]; if ((b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i) || pnT || giantK(q.k)) { isB.add(i); if (!alive(i)) return;
      if (pnT) Bs.push({ x: scr[i].x, y: scr[i].y, rx: W * .2, ry: FH * .3, side: q.side }); else { const [rx, ry] = fpI(i); Bs.push({ x: scr[i].x, y: scr[i].y, rx: rx * .9, ry: ry * .9, side: q.side }); } } });
  /* 3. everyone else: out of the giants, then spaced */
  const M = []; Q.forEach((q, i) => { const p = scr[i]; if (!p || isB.has(i) || !alive(i) || seen.has(p)) return; seen.add(p); const [rx, ry] = fpI(i); M.push({ i, p, x: p.x, y: p.y, rx: rx * .82, ry: ry * .82, side: q.side }); });
  if (!M.length) return;
  const out = m => { for (const B of Bs) { if (B.side === m.side) continue; const ax = B.rx + m.rx, ay = B.ry + m.ry, dx = m.x - B.x, dy = m.y - B.y, dn = Math.hypot(dx / ax, dy / ay); if (dn >= 1.02) continue;
      let ux = dx / ax, uy = dy / ay; if (Math.hypot(ux, uy) < .05) { ux = B.x < W / 2 ? 1 : -1; uy = 0; } const l = Math.hypot(ux, uy); ux /= l; uy /= l; let nx = B.x + ux * ax * 1.04, ny = B.y + uy * ay * 1.04;
      if (ny < y0 + m.ry * .6 || ny > y1 - m.ry * .6) { ny = clamp(ny, y0 + m.ry * .6, y1 - m.ry * .6); const r = 1 - ((ny - B.y) / ay) ** 2; const wx = r > 0 ? Math.sqrt(r) * ax * 1.04 : 0; nx = B.x + (dx >= 0 ? 1 : -1) * Math.max(wx, Math.abs(nx - B.x)); }
      if (nx < x0 + m.rx * .6 || nx > x1 - m.rx * .6) { nx = clamp(nx, x0 + m.rx * .6, x1 - m.rx * .6); const r = 1 - ((nx - B.x) / ax) ** 2; const wy = r > 0 ? Math.sqrt(r) * ay * 1.04 : 0; ny = clamp(B.y + (dy >= 0 ? 1 : -1) * wy, y0 + m.ry * .6, y1 - m.ry * .6); }
      m.x = nx; m.y = ny; } };
  for (const m of M) out(m);
  for (let it = 0; it < (M.length > 40 ? 4 : 7); it++) { for (let a = 0; a < M.length; a++) for (let c = a + 1; c < M.length; c++) { const A = M[a], C = M[c], dx = C.x - A.x, dy = C.y - A.y, ox = (A.rx + C.rx) * 1.08 - Math.abs(dx), oy = (A.ry + C.ry) * 1.08 - Math.abs(dy); if (ox <= 0 || oy <= 0) continue;
      if (ox / (x1 - x0) < oy / FH) { const sx = (dx >= 0 ? 1 : -1) * ox * .5; A.x -= sx; C.x += sx; } else { const sy = (dy >= 0 ? 1 : -1) * oy * .5; A.y -= sy; C.y += sy; } }
    for (const m of M) { m.x = clamp(m.x, x0 + m.rx * .6, x1 - m.rx * .6); m.y = clamp(m.y, y0 + m.ry * .6, y1 - m.ry * .6); out(m); } }
  const C0 = b.clr || (b.clr = {}), k = Math.min(1, (real || 16) / 420);
  for (const m of M) { const c = C0[m.i] || (C0[m.i] = { x: 0, y: 0 }); c.x += ((m.x - m.p.x) - c.x) * k; c.y += ((m.y - m.p.y) - c.y) * k; m.p.x += c.x; m.p.y += c.y; } }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1183 ok")
