"""v921: the battle simulation shows the old code-built Void Warden again (owner's call); the map and live events keep its model.
While wbArt builds the battle's boss (G.wbArtB), the model wrapper skips the Warden, so no model is attached and the code body stays whole."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 920;", "const GAME_V = 921;")
rep('if (WBR.key !== key) { if (WBR.b) { WBR.sc.remove(WBR.b.grp);', 'if (WBR.key !== key) { G.wbArtB = 1; if (WBR.b) { WBR.sc.remove(WBR.b.grp);')
rep('BOSS3D.paint = 0; if (key === "epx") {', 'BOSS3D.paint = 0; G.wbArtB = 0; if (key === "epx") {')
rep('warden: () => "warden",', 'warden: () => G.wbArtB ? null : "warden",')
open(p, "w", encoding="utf-8").write(s); print("ok")
