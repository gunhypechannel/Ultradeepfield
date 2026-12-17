"""v1240 GALAXY FIRST OPEN, PART 4 (an Adreno 840 phone on v1239: 0.73 s when the galaxy was opened 1-3 s after the game started,
before any background preparation could run: map setup 263-527 ms, first map frame 512-525 ms, textures 126-146 ms).
Profiled the setup: the galaxy's nebula clouds (three to six 256x256 textures drawn pixel by pixel, 60 ms), the world boss's lighting
(an environment map rendered on the spot, ~40 ms) and the Great Stars (already one a frame since v1239).
1. The nebula cloud textures are made once per session and shared by every rebuild of the map.
2. The map's shared textures start being prepared about two seconds after the game is ready (the clouds first), whenever the base is
   idle, instead of only after three calm seconds: a player who opens the galaxy right away now finds most of them ready.
3. The world boss's ships and effects start drawing from the map's 20th frame (about a third of a second), so their lighting setup no
   longer lands in the map's first frame."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1240;", s); assert k == 1
rep('const MTX_JOBS = [() => resKit({}),', '{ const f = gal1108CloudTex, M = {}; gal1108CloudTex = sd => M[sd] || (M[sd] = f(sd)); } /* v1240 once per session */\n'
    'const MTX_JOBS = [...[0, 1, 2, 3, 4, 5].slice(0, MOBILE ? 3 : 6).map(i => () => gal1108CloudTex(31 + i * 17)), () => resKit({}),')
rep('if (!MTX_JOBS.length || !TH || !G.ready || view !== "base" || sheet || battle || document.hidden || G.cineOn || G.chr || performance.now() - (G.lastIn || 0) < 3000) return;',
    'if (!MTX_JOBS.length || !TH || !G.ready || view !== "base" || battle || document.hidden || G.cineOn || G.chr) return; if (!G.mtxT) G.mtxT = performance.now(); if (performance.now() - G.mtxT < 2000) return; /* v1240 from two seconds after ready, whenever the base is idle */')
rep('(window.requestIdleCallback || setTimeout)(() => { try { if (view !== "base" || sheet || battle) return;', '(window.requestIdleCallback || setTimeout)(() => { try { if (view !== "base" || battle) return;')
rep('}, { timeout: 2000 }); } catch (e) {} }, 2500);', '}, { timeout: 2000 }); } catch (e) {} }, 900);')
rep('function wbMapFx(W, t, T) {\n  if (typeof BOSS3D === "undefined") return;', 'function wbMapFx(W, t, T) {\n  if (typeof BOSS3D === "undefined") return; if ((W.wbF = (W.wbF || 0) + 1) < 20) return; /* v1240 not in a cold map\'s first frames */')
open(p, "w").write(s); print("p1240 ok")
