"""v1083 (owner: "scale up the ships a little to make them more significant"): map-battle squadrons drawn larger: 1.6x in every
battle on the map (was 1x), 8x while you watch one (was 6x). GAME_V 1083."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1083;", s); assert k == 1
rep("c.wk = (c.wk || 1) + ((G3 && G3.cam.cine && G3.cam.cineBattle === c ? 6 : 1) - (c.wk || 1)) * .05;",
    "c.wk = (c.wk || 1.6) + ((G3 && G3.cam.cine && G3.cam.cineBattle === c ? 8 : 1.6) - (c.wk || 1.6)) * .05; /* v1083 */")
open(p, "w", encoding="utf-8").write(s); print("ok v1083")
