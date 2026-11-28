"""v869: the Breach Nest shows its attacks in every fight (p869_nest.js)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
D = __file__.rsplit('/', 1)[0]
rep("const GAME_V = 868;", "const GAME_V = 869;")
rep("function nestAtkAdd(b, v) {", open(D + "/p869_nest.js", encoding="utf-8").read() + "function nestAtkAdd(b, v) {")
rep("sigScan(b); /* v868 */", "sigScan(b); /* v868 */ nestAuto(b); /* v869 */")
open(p, "w", encoding="utf-8").write(s); print("ok")
