"""v1050: the owner's twelve new Titan planet skins load fresh everywhere (their sphere art and 3D maps carry a new version, so no phone
keeps the old pictures from its cache)."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1050;", s); assert k == 1
K = "vespera nexaris xerathis solarion thalassor ifryx aurelion shivara quetzal aurs shvf qtzf".split()
rep("const PX_FIX = { ", "const PX_FIX = { " + "".join(f'"{k}.webp": 2, "{k}-map.webp": 2, ' for k in K))
open(p, "w", encoding="utf-8").write(s); print("ok")
