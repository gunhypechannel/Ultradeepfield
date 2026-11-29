# v893: battles against the Hollow Choir: the Hush, a signature attack for every Choir ship, unmaking and shattering, the chord and the
# chimes, boss moments, and the light coming back as you win.
import sys, os
f = sys.argv[1]; s = open(f, encoding="utf-8").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
rep("const GAME_V = 892;", "const GAME_V = 893;")
R = lambda p: open(os.path.join(D, p), encoding="utf-8").read()
rep('try { if (MIM_ATK[(b.Q[v.s] || {}).k]) mimAtkAdd(b, v); } catch (e) {} /* v676 */', 'try { if (MIM_ATK[(b.Q[v.s] || {}).k]) mimAtkAdd(b, v); } catch (e) {} /* v676 */ try { if (hcbQ(b.Q[v.s])) hcAtkAdd(b, v); } catch (e) {} /* v893 */')
rep('  else { ctx.setTransform(vs, 0, 0, vs, vtx + shx, vty + shy); ctx.drawImage(b.bg, 0, 0); }', '  else { ctx.setTransform(vs, 0, 0, vs, vtx + shx, vty + shy); ctx.drawImage(b.bg, 0, 0); }\n  try { hcHush(ctx, b, W, H, t, T, d, lo); } catch (e) {} /* v893 the Hush */')
rep('try { mimAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {}', 'try { mimAtkDraw(ctx, b, scr, T, W, d, lo, t, H); } catch (e) {} try { hcAtkDraw(ctx, b, scr, T, W, d, lo, t, H, mainCtx); } catch (e) {} /* v893 */')
rep('if (v.dead > 0) { applyVolley(b, v); const c = Math.min(', 'if (v.dead > 0) { applyVolley(b, v); const hck = hcKill(b, v); /* v893 */ const c = Math.min(')
rep('zs: e.s });', 'zs: e.s, hc: hck, ax: sx, ay: sy });', 3)
rep('if (qk.role !== "station" && qk.role !== "turret") { (b.wreckd', 'if (qk.role !== "station" && qk.role !== "turret" && hck !== 1) { /* v893 the Choir leaves nothing in its wake */ (b.wreckd')
rep('while (b.pend.length && b.pend[0].t <= t) { const e = b.pend.shift(); bExplode(', 'while (b.pend.length && b.pend[0].t <= t) { const e = b.pend.shift(); if (e.hc && hcPend(b, e, t, d * clamp(e.zs || 1, .55, 1.25))) continue; /* v893 */ bExplode(')
rep('function battleFree(b) { try { bglFree(b); } catch (e) {}', 'function battleFree(b) { try { bglFree(b); } catch (e) {} try { hcAuStop(b); } catch (e) {} /* v893 */')
rep('/* the blueprint, recovered from the Sovereign\'s wreck */', R("p893_hcb.js") + '/* the blueprint, recovered from the Sovereign\'s wreck */')
open(f, "w", encoding="utf-8").write(s); print("ok v893")
