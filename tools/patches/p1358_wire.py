"""v1358 the sold moment, the living showroom and the auction finale (mo1_moments.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1358;", s); assert k == 1
a = "/* ---------- salvage claim: a wiped world's owner gets 6 hours of first claim on its debris ---------- */"; assert s.count(a) == 1
s = s.replace(a, open(os.path.join(D, "mo1_moments.js"), encoding="utf-8").read() + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1358 ok")
