"""v1051: every battle fits every screen (owner: "why have we not gotten a got scaling and formation for all screen sizes? we should have
optimisation done for iPhone max, android and foldables and pc and tablet screens"). Ships were sized from the field's width alone, so on a
wide, short field (a PC window, a tablet or foldable held sideways) a few big squads - a Cube Destroyer above all - grew taller than the
field and ran off the top and the sides. Now:
1. no squad is drawn taller than its share of the field's height (round giants, a Cube Destroyer or a Tactical Sphere, up to about a third;
   long hulls about half), while world bosses, Titans and their own staging keep the sizes they were given;
2. a squad near the edge is pulled in by its own size, not just its centre, so no ship or label is cut by the edge of the screen."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1051;", s); assert k == 1
rep("const bFitL = (k, L, W) => Math.min(L, W * (PN_FX[k] && !PN_FX[k][5] ? 2.05 : .95) / (DRAWK[k] || (AL[k] ? 2 : 1.8)));",
    """const bFitL = (k, L, W) => { L = Math.min(L, W * (PN_FX[k] && !PN_FX[k][5] ? 2.05 : .95) / (DRAWK[k] || (AL[k] ? 2 : 1.8)));
  const fh = bFitL.H; if (fh > 0 && !PN_FX[k] && !AL[k] && !BOSSK[k]) L = Math.min(L, fh * (DRAWK[k] > 2.5 || MON[k] ? .5 : .85)); /* v1051 never taller than its share of the field */
  return L; };""")
rep("const top = mg.top, bot = mg.bot, xl = mg.xl, xr = mg.xl, T = b.simT, Q = b.Q, r = b.r, lo = b.lowFx;",
    "const top = mg.top, bot = mg.bot, xl = mg.xl, xr = mg.xl, T = b.simT, Q = b.Q, r = b.r, lo = b.lowFx; bFitL.H = bot - top; /* v1051 */")
# 2. bFitAll again: the field between the two panels (not the whole canvas), each squad's own size, and the on-screen buttons (Back, the
#    log, the replay controls): no squad sits under them or under the panels
i = s.index("function bFitAll(b, scr, W, H) {"); j = s.index("\n", s.index("scr[i] = Object.assign({}, p, { x, y }); } }", i)); assert i > 0 and j > i
s = s[:i] + r"""function bFitAll(b, scr, W, H) { const mg = b.mg || { top: 0, bot: H }, T0 = mg.top, B0 = Math.max(mg.top + 10, mg.bot), mx = W * .05, my = (B0 - T0) * .05;
  const soft = (v, a, z) => { if (z - a < 2) return (a + z) / 2; const w = (z - a) * .12; if (v < a + w) return a + w * Math.exp((v - a - w) / w); if (v > z - w) return z - w * Math.exp((z - w - v) / w); return v; };
  const boss = i => { const q = b.Q[i]; return !q || (b.superSide && q.side === b.superSide) || (b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i); };
  let U = b.uiR; if (!U || U.W !== W || U.H !== H || ++U.n > 45) { U = b.uiR = { W, H, n: 0, box: [] }; try { const cv = document.getElementById("bcv"), cr = cv.getBoundingClientRect(), k = cv.width / Math.max(1, cr.width);
      for (const sel of [".bx", "#bev", "#bctl"]) { const e = cv.parentNode.querySelector(sel); if (!e || e.hidden || !e.offsetWidth) continue; const r = e.getBoundingClientRect(); U.box.push({ x0: (r.left - cr.left) * k, x1: (r.right - cr.left) * k, y0: (r.top - cr.top) * k, y1: (r.bottom - cr.top) * k }); } } catch (e) {} }
  const fp = {}; for (const o of (b.lastP || [])) fp[o.i] = o;
  for (let i = 0; i < scr.length; i++) { const p = scr[i]; if (!p || boss(i)) continue; const f = fp[i], rx = f ? f.rx : 0, ry = f ? f.ry : 0, ax = Math.min(W * .4, Math.max(mx, rx * 1.05 + W * .015)), ay = Math.min((B0 - T0) * .4, Math.max(my, ry * 1.1 + (B0 - T0) * .02));
    let lo = T0 + ay, hi = B0 - ay; const x = soft(p.x, ax, W - ax);
    for (const u of U.box) { if (x + rx < u.x0 || x - rx > u.x1) continue; if ((u.y0 + u.y1) / 2 < (T0 + B0) / 2) lo = Math.max(lo, u.y1 + ry * 1.05); else hi = Math.min(hi, u.y0 - ry * 1.05); }
    const y = soft(p.y, lo, Math.max(lo, hi)); if (x !== p.x || y !== p.y) scr[i] = Object.assign({}, p, { x, y }); } } /* v1051 the field, each squad's size, the buttons */""" + s[j:]
open(p, "w", encoding="utf-8").write(s); print("ok")
