"""v1238 THE GALAXY'S FIRST OPEN, PART 2 (iPhone report on v1230: 0.8 s on the first open: map 739 ms + textures 321 ms).
iPhones never prewarm the map (one 3D world at a time), so the first open built everything at once. Measured on a cold open:
resource-node textures 189 ms (seven 256x256 noise textures drawn pixel by pixel), plus the Cube's plating, the Warden's ship, the
pyramids and the Great Stars' clouds.
1. The resource-node noise textures are drawn at 128x128 on phones (the same periodic noise at half the resolution, so it still
   tiles seamlessly; four times less work), and the whole resource kit (geometry, materials, textures) is built once per session and
   shared by every rebuild of the map (Android frees and rebuilds the map to save memory).
2. While you sit calmly on the base, the map's shared textures are prepared in the background, one per idle moment: the resource kit,
   the Cube's plating (green and red), the world boss's hull, the pyramids, the Great Stars' rays and clouds. All platforms,
   including iPhone. Never during a battle, a panel or a cinematic."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1238;", s); assert k == 1
rep('const noiseTex = (seed, draw) => { const t = texCanvas(256, 256, (x, w, h) => { const n = fbm2(seed), img = x.createImageData(w, h); for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const v = n(xx / 32, y / 32, 8, 5), [r, g, b, a] = draw(v, xx, y);',
    'const NS = MOBILE ? 128 : 256, NK = 256 / NS; /* v1238 phones: half resolution, same periodic noise (still tiles) */ const noiseTex = (seed, draw) => { const t = texCanvas(NS, NS, (x, w, h) => { const n = fbm2(seed), img = x.createImageData(w, h); for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const v = n(xx * NK / 32, y * NK / 32, 8, 5), [r, g, b, a] = draw(v, xx * NK, y * NK);')
rep('function resKit(W) {\n  if (W.resK) return W.resK;', 'let RES_K0 = null; /* v1238 one resource kit per session, shared by every rebuild of the map */\nfunction resKit(W) {\n  if (W.resK) return W.resK; if (RES_K0) return (W.resK = RES_K0);')
rep('return (W.resK = { rocks: [rock(91), rock(92), rock(93)],', 'return (W.resK = RES_K0 = { rocks: [rock(91), rock(92), rock(93)],')
rep('/* fb-20261129 Android: map + base together closed the Fold app (~400 MB) */\nsetInterval(() => {', '''/* v1238 the map's shared textures, prepared one per idle moment while you're calm on the base (iPhones included: they never prewarm the map) */
const MTX_JOBS = [() => resKit({}), () => wbTex(), () => pydTex(), () => borgMats(false), () => borgMats(true), () => gsRayTex(), () => gsCloudTex(0), () => gsCloudTex(1), () => gsCloudTex(2), () => gsCloudTex(3)];
setInterval(() => { try { if (!MTX_JOBS.length || !TH || !G.ready || view !== "base" || sheet || battle || document.hidden || G.cineOn || G.chr || performance.now() - (G.lastIn || 0) < 3000) return;
    (window.requestIdleCallback || setTimeout)(() => { try { if (view !== "base" || sheet || battle) return; const j = MTX_JOBS.shift(); if (j) { const t0 = performance.now(); j(); const d = performance.now() - t0; if (d > 60) try { crumb(`map texture prepared (${Math.round(d)} ms)`); } catch (e) {} } } catch (e) {} }, { timeout: 2000 }); } catch (e) {} }, 2500);
/* fb-20261129 Android: map + base together closed the Fold app (~400 MB) */
setInterval(() => {''')
open(p, "w").write(s); print("p1238 ok")
