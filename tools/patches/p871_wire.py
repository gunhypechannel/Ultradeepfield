"""v871: Mimic fights given a voice (p871_mim.js)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
D = __file__.rsplit('/', 1)[0]
rep("const GAME_V = 870;", "const GAME_V = 871;")
rep('const BSIG_HALF = "Its shell is cracking! Keep at it!";', 'const BSIG_HALF = "Its shell is cracking! Keep at it!";\n' + open(D + "/p871_mim.js", encoding="utf-8").read())
rep("sigScan(b); /* v868 */ nestAuto(b); /* v869 */", "sigScan(b); /* v868 */ nestAuto(b); /* v869 */ mimSig(b); try { mimCallTick(b); mimCallDraw(ctx, b, scr, T, d, W); } catch (e) {} /* v871 */")
open(p, "w", encoding="utf-8").write(s); print("ok")
