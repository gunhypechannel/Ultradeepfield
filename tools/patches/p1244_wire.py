"""v1244 GALAXY FIRST OPEN, PART 6: on a cold map (iPhone always, Android while the base is loaded) the map's warm-up queue started on the
very first frame, because it waited on the game's global frame count (long past 20) instead of the map's own. Its first step is a whole extra
close-up draw that compiles shaders and builds fleet models, so the opening frame did both: 1.2 s in the harness (draw3D 1016, of it the warm
step 968), 670-830 ms on the Fold, iPhone and Adreno 840 reports. The warm-up now waits for the map's own 50th frame on screen, and ship shapes (shipGeo, ~470 ms of that first frame in the harness) are kept
across map rebuilds."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1244;", s); assert k == 1
rep('if (G3 && G3.warmed !== 2 && (frame.n || 0) > 20) mapWarmStep(t); // v124: compile close-up shaders once, up front',
    'if (G3 && G3.warmed !== 2 && (G3.gF = (G3.gF || 0) + 1) > 50) mapWarmStep(t); // v124: compile close-up shaders once, up front; v1244 after the map\'s own 50th frame (was the game\'s global count, so a cold map did it on its first frame)')
rep('W.fkm[fkey] = { mats, geo: {}, acc: new Map(), engT: glowTex("255,255,255", 1) }',
    'W.fkm[fkey] = { mats, geo: SGEO[fkey] || (SGEO[fkey] = {}), acc: new Map(), engT: glowTex("255,255,255", 1) }')
rep('function shipGeo(K, k) {', '/* v1244 ship shapes are plain geometry: kept across map rebuilds, so a map built again (iPhone, Android with the base loaded) does not rebuild every hull in its first frame */\nconst SGEO = {};\nfunction shipGeo(K, k) {')
rep('  if (!C) C = W.cwar = cwBuild(W);', '  if (!C) { if ((W.cwF = (W.cwF || 0) + 1) < 24) return; C = W.cwar = cwBuild(W); } /* v1244 a fresh map builds the Cube war a few frames in, not in its first frame */')
rep('if (!X) X = W.cubeX = cubeLiveBuild(W);', 'if (!X) { if ((W.cxF = (W.cxF || 0) + 1) < 34) return; X = W.cubeX = cubeLiveBuild(W); } /* v1244 likewise, ten frames after the war */')
rep('for (const id of M.near) {', 'const nbT = performance.now(); let nbN = 0; for (const id of M.near) {')
rep('if (!o) { o = isN ? nodeObj(W, it) : isY ? pyramidObj(W, it) : pirateObj(W, it); M2.set(id, o); }',
    'if (!o) { if (nbN++ && id !== G.selNode && performance.now() - nbT > 8) continue; o = isN ? nodeObj(W, it) : isY ? pyramidObj(W, it) : pirateObj(W, it); M2.set(id, o); } /* v1244 new close-up objects for up to 8 ms a frame, at least one (a cold map built all in view at once: pirates ~180 ms) */')
open(p, "w").write(s); print("p1244 ok")
