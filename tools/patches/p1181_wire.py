"""v1181 BATTLES: NOTHING VANISHES, NOTHING STANDS INSIDE A BOSS (owner: "cube battle stuck in FX lo and after starting battle enemies
disappear", "of all the space we things overlapping and disappearing.. we need to fix all of them", "the same for all titan boss fights").
* The cause of the vanishing: a glow drawn with a missing colour threw an error on every frame since v1165 (the owner's crash log), so the
  rest of that frame, the enemies drawn after it, was never drawn, and after 20 errors the battle locked itself into FX lo.
  - A glow with a missing colour now falls back to a soft blue instead of throwing (and the spot is logged for us once).
  - One squadron that fails to draw no longer takes the rest of the frame with it.
  - FX hi can be switched back on: the error count starts again when you press it, and clears after three quiet seconds.
* No ship inside a boss: after the usual layout, every squadron that stands inside a Titan, a super boss, the Super Cube, Anima or any
  other giant is moved out to the nearest clear space beside it (eased, so it glides), and squadrons pushed together are spaced apart
  again. The battle itself, its sides, rows and movement are unchanged: this is spacing only.
GAME_V 1181."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1181;", s); assert k == 1
rep('else { g.addColorStop(0, "#ffffff"); g.addColorStop(.16, "#ffffff"); g.addColorStop(.42, kind); g.addColorStop(1, kind); }',
    'else { let kc = kind; if (typeof kc !== "string" || !kc || kc === "undefined") { kc = "rgba(150,190,255,1)"; try { if (!glowSprite.bad) { glowSprite.bad = 1; errCrumb("glow colour missing " + String(new Error().stack || "").split("\\n").slice(2, 4).join(" | ")); } } catch (e) {} } /* v1181 a missing colour no longer throws */\n    g.addColorStop(0, "#ffffff"); g.addColorStop(.16, "#ffffff"); try { g.addColorStop(.42, kc); g.addColorStop(1, kc); } catch (e) { g.addColorStop(.42, "rgba(150,190,255,1)"); g.addColorStop(1, "rgba(150,190,255,1)"); } }')
rep("const drawSq = (q, i) => drawSq0(q, i, bossHd(ctx, b, q)); /* v1022 every boss on the sharp layer */",
    "const drawSq = (q, i) => { try { drawSq0(q, i, bossHd(ctx, b, q)); } catch (e) { try { ctx.restore(); } catch (e2) {} try { errCrumb(\"battle squad: \" + (e && e.message) + \" \" + String((e && e.stack) || \"\").split(\"\\n\")[1]); } catch (e2) {} } }; /* v1022 every boss on the sharp layer; v1181 one squad's error no longer blanks the rest */")
rep("  /* v78 light sources this frame (from the effects already on screen): blasts, beam impacts and muzzle flashes */",
    "  try { bClearBoss(b, scr, Q, W, H, top, bot, real); } catch (e) {} /* v1181 nothing stands inside a boss */\n  /* v78 light sources this frame (from the effects already on screen): blasts, beam impacts and muzzle flashes */")
rep("bfx: () => { const b = battle; if (!b) return; b.lowFx = !b.lowFx;", "bfx: () => { const b = battle; if (!b) return; b.errs = 0; b.lowFx = !b.lowFx;")
rep("const b = battle; if (!b) return; b.errs = (b.errs || 0) + 1;", "const b = battle; if (!b) return; { const nw = performance.now(); if (b.errT && nw - b.errT > 3000) b.errs = 0; b.errT = nw; } b.errs = (b.errs || 0) + 1;")
JS = r'''
/* v1181 canvas guards: a bad colour or a negative radius draws nothing for that one call instead of throwing and blanking the frame */
{ const P = CanvasGradient.prototype, a0 = P.addColorStop; P.addColorStop = function (o, c) { try { return a0.call(this, o, c); } catch (e) { try { if (!P.addColorStop.bad) { P.addColorStop.bad = 1; errCrumb("colour stop " + String(c) + " " + String(new Error().stack || "").split("\n").slice(2, 4).join(" | ")); } } catch (e2) {} return a0.call(this, Math.min(1, Math.max(0, +o || 0)), "rgba(0,0,0,0)"); } };
  const C = CanvasRenderingContext2D.prototype, e0 = C.ellipse; C.ellipse = function (x, y, rx, ry, ...r) { return e0.call(this, x, y, rx > 0 ? rx : 0, ry > 0 ? ry : 0, ...r); };
  const r0 = C.arc; C.arc = function (x, y, rr, ...r) { return r0.call(this, x, y, rr > 0 ? rr : 0, ...r); };
  for (const k of ["createRadialGradient"]) { const f0 = C[k]; C[k] = function (x0, y0, r0_, x1, y1, r1) { return f0.call(this, x0, y0, r0_ > 0 ? r0_ : 0, x1, y1, r1 > 0 ? r1 : 0); }; } }
/* ---------- v1181 no squadron stands inside a boss ---------- */
function bClearBoss(b, scr, Q, W, H, top, bot, real) { if (!scr || !Q) return; const x0 = W * .03, x1 = W * .97, y0 = top, y1 = bot, Bs = [];
  const giantK = k => k === "worldbreaker" || !!(typeof TITAN_LEN !== "undefined" && TITAN_LEN[k]) || !!BOSSK[k] || (MON[k] && typeof bBig === "function" && bBig(k));
  if (b.superSide && b.scC) { const Lc = Math.min(W, H) * .62, wb = b.r && (b.r.wb || b.r.sbk || b.r.omega); Bs.push({ x: b.scC.x, y: b.cyF != null ? b.cyF : b.scC.y, rx: wb ? Math.min(W * .3, Lc * .62) : Lc * .44, ry: wb ? Math.min((bot - top) * .44, Lc * .52) : Lc * .44, side: b.superSide }); }
  const isB = new Set(); Q.forEach((q, i) => { if (!q || !scr[i]) return; if (b.superSide && q.side === b.superSide) { isB.add(i); return; }
    if ((b.anb && i === b.anb.i) || (b.pnb && i === b.pnb.i) || (q.role === "station" && typeof PN_M !== "undefined" && PN_M[q.k]) || giantK(q.k)) { isB.add(i); if (b.n[i] > 0 || (b.deadAt[i] != null)) { const f = scr[i].fp; const rx = f ? f.rx : W * .12, ry = f ? f.ry : H * .12; Bs.push({ x: scr[i].x, y: scr[i].y, rx: rx * .92, ry: ry * .92, side: q.side, i }); } } });
  if (!Bs.length) return; const seen = new Set(), M = [];
  Q.forEach((q, i) => { const p = scr[i]; if (!p || isB.has(i) || !(b.n[i] > 0) || seen.has(p)) return; seen.add(p); const f = p.fp, rx = f ? f.rx : W * .03, ry = f ? f.ry : H * .03; M.push({ i, p, x: p.x, y: p.y, rx: rx * .8, ry: ry * .8, side: q.side }); });
  if (!M.length) return;
  const out = m => { for (const B of Bs) { if (B.side === m.side) continue; const ax = B.rx + m.rx, ay = B.ry + m.ry, dx = m.x - B.x, dy = m.y - B.y, dn = Math.hypot(dx / ax, dy / ay); if (dn >= 1.02) continue;
      let ux = dx / ax, uy = dy / ay; if (Math.hypot(ux, uy) < .05) { ux = 0; uy = m.side === "a" ? 1 : -1; } const l = Math.hypot(ux, uy); ux /= l; uy /= l;
      let nx = B.x + ux * ax * 1.04, ny = B.y + uy * ay * 1.04;
      if (ny < y0 + m.ry * .6 || ny > y1 - m.ry * .6) { ny = clamp(ny, y0 + m.ry * .6, y1 - m.ry * .6); const r = 1 - ((ny - B.y) / ay) ** 2; const wx = r > 0 ? Math.sqrt(r) * ax * 1.04 : 0; nx = B.x + (dx >= 0 ? 1 : -1) * Math.max(wx, Math.abs(nx - B.x)); }
      if (nx < x0 + m.rx * .6 || nx > x1 - m.rx * .6) { nx = clamp(nx, x0 + m.rx * .6, x1 - m.rx * .6); const r = 1 - ((nx - B.x) / ax) ** 2; const wy = r > 0 ? Math.sqrt(r) * ay * 1.04 : 0; ny = clamp(B.y + (dy >= 0 ? 1 : -1) * wy, y0 + m.ry * .6, y1 - m.ry * .6); }
      m.x = nx; m.y = ny; } };
  for (const m of M) out(m);
  for (let it = 0; it < 4; it++) { for (let a = 0; a < M.length; a++) for (let c = a + 1; c < M.length; c++) { const A = M[a], C = M[c], dx = C.x - A.x, dy = C.y - A.y, ox = (A.rx + C.rx) * 1.04 - Math.abs(dx), oy = (A.ry + C.ry) * 1.04 - Math.abs(dy); if (ox <= 0 || oy <= 0) continue;
      if (ox < oy * (W > H ? 1.2 : .8)) { const s = (dx >= 0 ? 1 : -1) * ox * .5; A.x -= s; C.x += s; } else { const s = (dy >= 0 ? 1 : -1) * oy * .5; A.y -= s; C.y += s; } }
    for (const m of M) { m.x = clamp(m.x, x0 + m.rx * .6, x1 - m.rx * .6); m.y = clamp(m.y, y0 + m.ry * .6, y1 - m.ry * .6); out(m); } }
  const C0 = b.clr || (b.clr = {}), k = Math.min(1, (real || 16) / 420);
  for (const m of M) { const c = C0[m.i] || (C0[m.i] = { x: 0, y: 0 }); c.x += ((m.x - m.p.x) - c.x) * k; c.y += ((m.y - m.p.y) - c.y) * k; m.p.x += c.x; m.p.y += c.y; } }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1181 ok")
