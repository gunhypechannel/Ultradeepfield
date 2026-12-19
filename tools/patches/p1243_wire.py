"""v1243 SMOOTH BATTLES: every battle made two new GPU layers (WebGL contexts), compiled all their shaders and uploaded every glow sprite
again, then destroyed them when it ended. On the Fold that first frame took 600-850 ms in every battle (perf reports: bdraw:719/842/605).
The two layers now stay ready between battles (parked off-screen at 1x1 with their big buffers released), so a battle only re-attaches them;
and while the base is idle they are made one shader at a time before the first battle, so even the first fight opens without the stall."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1243;", s); assert k == 1

# bglInit: reuse the parked layers, finishing any shaders still missing
rep('''function bglInit(b, cv) {
  const o = bglLayer(b, cv, "bgl", false, { alpha: true, premultipliedAlpha: true }), u = o && bglLayer(b, cv, "bgu", true, { alpha: false });
  if (!o || !u) { try { o && o.c.remove(); } catch (e) {} return null; }
  const P = {}; for (const k in BGL_FS) P[k] = o.prog(BGL_VS, BGL_FS[k], ["p"]); P.quad = o.prog(BGL_QVS, BGL_QFS, ["p", "q", "a"]); o.P = P; o.L = o.tex(); o.T = []; o.w = 0; o.h = 0; o.tx = new WeakMap(); o.batch = { l: new Map(), a: new Map() };
  u.P = { quad: u.prog(BGL_QVS, BGL_QFS, ["p", "q", "a"]) }; u.bgT = u.tex(); u.bgSrc = null;
  return { o, u }; }''',
'''function bglInit(b, cv) { /* v1243 the two layers are kept between battles (BGL_POOL) and only made once */
  const live = g => g && !g.lost && !g.gl.isContextLost();
  let o = live(BGL_POOL.o) ? BGL_POOL.o : null, u = live(BGL_POOL.u) ? BGL_POOL.u : null; BGL_POOL.o = BGL_POOL.u = null;
  if (!o) o = bglMk("bgl", { alpha: true, premultipliedAlpha: true }); if (o) while (!bglPrepO(o, 1)) ;
  if (!u) u = bglMk("bgu", { alpha: false }); if (u) bglPrepU(u);
  if (!o || !u) { for (const g of [o, u]) if (g) { g.freed = 1; try { const x = g.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } catch (e) {} } return null; }
  cv.parentNode.insertBefore(u.c, cv); cv.parentNode.insertBefore(o.c, cv.nextSibling);
  o.freed = u.freed = 0; o.bt = u.bt = b; u.bgSrc = null; o.batch.l.clear(); o.batch.a.clear();
  return { o, u }; }
const BGL_POOL = { o: null, u: null };
/* a GPU layer's canvas, not yet on the page */
function bglMk(cls, opts) { const c = document.createElement("canvas"); c.className = cls; c.setAttribute("aria-hidden", "true"); c.width = c.height = 1;
  const g = bglCtx(c, opts); if (!g) return null; c.addEventListener("webglcontextlost", e => { e.preventDefault(); g.lost = 1; if (g.freed) return; const B = g.bt; if (B) B.glFail = 1; try { crumb("battle GPU layer lost"); } catch (er) {} }, false); return g; }
/* the over layer's shaders, one at a time when one is set (idle prewarm); true once all are made */
function bglPrepO(o, one) { o.P = o.P || {}; for (const k of [...Object.keys(BGL_FS), "quad"]) { if (o.P[k]) continue; o.P[k] = k === "quad" ? o.prog(BGL_QVS, BGL_QFS, ["p", "q", "a"]) : o.prog(BGL_VS, BGL_FS[k], ["p"]); if (one) return false; }
  if (!o.L) { o.L = o.tex(); o.T = []; o.w = 0; o.h = 0; o.tx = new WeakMap(); o.batch = { l: new Map(), a: new Map() }; } return true; }
function bglPrepU(u) { if (!u.P) { u.P = { quad: u.prog(BGL_QVS, BGL_QFS, ["p", "q", "a"]) }; u.bgT = u.tex(); u.bgSrc = null; } }
/* idle prewarm on the base, one small step per call: true when there is more to do */
function bglWarm() { try { if (!BGL_OK || battle) return false; const P = BGL_POOL; if (!P.o) { P.o = bglMk("bgl", { alpha: true, premultipliedAlpha: true }); return !!P.o; }
  if (!bglPrepO(P.o, 1)) return true; if (!P.u) { P.u = bglMk("bgu", { alpha: false }); if (P.u) bglPrepU(P.u); } return false; } catch (e) { BGL_POOL.o = BGL_POOL.u = null; return false; } }''')

# bglFree: park the layers instead of destroying them
rep('function bglFree(b) { const G = b && b.gl; if (!G) return; for (const g of [G.o, G.u]) { if (!g) continue; g.freed = 1; try { const x = g.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } catch (e) {} try { g.c.remove(); } catch (e) {} } b.gl = null; }',
    '''function bglFree(b) { const G = b && b.gl; if (!G) return; b.gl = null; const live = g => g && !g.lost && !g.gl.isContextLost();
  for (const g of [G.o, G.u]) { if (!g) continue; g.freed = 1; g.bt = null; try { g.c.remove(); } catch (e) {} }
  if (live(G.o) && live(G.u) && !BGL_POOL.o && !BGL_POOL.u) try { /* v1243 park them small: the big buffers go, the shaders and sprite textures stay */
    const o = G.o, u = G.u, gl = o.gl; for (const T of o.T || []) { gl.deleteTexture(T[2]); gl.deleteFramebuffer(T[3]); } o.T = []; o.w = 0; o.h = 0;
    const tiny = (g, t) => { if (!t) return; g.gl.bindTexture(g.gl.TEXTURE_2D, t); g.gl.texImage2D(g.gl.TEXTURE_2D, 0, g.gl.RGBA, 1, 1, 0, g.gl.RGBA, g.gl.UNSIGNED_BYTE, null); };
    tiny(o, o.L); tiny(u, u.bgT); u.bgSrc = null; o.batch.l.clear(); o.batch.a.clear(); o.c.width = o.c.height = u.c.width = u.c.height = 1; BGL_POOL.o = o; BGL_POOL.u = u; return; } catch (e) {}
  for (const g of [G.o, G.u]) { if (!g) continue; try { const x = g.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } catch (e) {} } }''')

# idle prewarm on the base, after the map textures
rep('const BGL_FS = {',
    '''/* v1243 the battle GPU layers, one small step per idle moment outside battles and the map (about 7 steps) */
{ let bw = 1; const iv = setInterval(() => { try { if (!bw) return clearInterval(iv); if (!G.ready || battle || view === "galaxy" || document.hidden || G.cineOn || G.chr) return;
  (window.requestIdleCallback || setTimeout)(() => { try { if (!battle && view !== "galaxy") bw = bglWarm() ? 1 : 0; } catch (e) { bw = 0; } }, { timeout: 1500 }); } catch (e) {} }, 1300); }
const BGL_FS = {''')
open(p, "w").write(s); print("p1243 ok")
