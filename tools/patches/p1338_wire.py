"""v1338 the 3D models load from the media site (udf-media/models). GLB_BASE is the one address to change for a later move (e.g. Cloudflare).
On a test server MEDIA is empty, so they load from docs/models as before. A model the media site cannot give is asked for once from the game's own site."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1338;", s); assert k == 1
rep("function glbNext() {", '/* v1338 where the 3D models live: one address, then the game\'s own copy if that one fails */\nconst GLB_BASE = () => MEDIA + "models/";\nfunction glbLoad(u, ok, bad) { const go = (b, no) => new TH.GLTFLoader().load(b + u, ok, undefined, no), b = GLB_BASE(); go(b, b === "models/" ? bad : () => { try { crumb("model fallback " + u); } catch (e) {} try { go("models/", bad); } catch (e) { bad(e); } }); }\nfunction glbNext() {')
rep('new TH.GLTFLoader().load("models/" + (MOBILE ?', 'glbLoad((MOBILE ?')
rep('}, undefined, () => { GLB[k].fail = true; done(); if (C3 && C3.keys) C3.keys[k] = null; });', '}, () => { GLB[k].fail = true; done(); if (C3 && C3.keys) C3.keys[k] = null; });')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1338 ok")
