"""v1328 the Titans drawn large again (owner: "Also now the titans are tiny, vorkah should be the rest"). bt3_titan.js: v1325b capped each
Titan's picture box (2L x L) to the field, but a Titan fills only part of its box (Vorakh about a fifth of its width), so they came out small
and the tall ones tiny. The cap is now on the visible model (box x its fill): in portrait the full width and 45% of the field's height, on a
wide screen 40% of the width and 88% of the height; each Titan stands in its own half and the fleet's rows keep clear of it."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1328;", s); assert k == 1
rep("const P = b.l25, fh = Math.max(1, P.bot - P.top), Lm = bt26TiL(P.vert, P.W, fh), L = PNR.fitLr * MBF_Z; b.tk26 = clamp(k * Lm / Math.max(1, L), .15, 1);",
    "b.tk26 = bt28K(b, q, k, F0); /* v1328 the visible model, not its box */")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/bt3_titan.js").read() + mk)
open(p, "w").write(s); print("p1328 ok")
