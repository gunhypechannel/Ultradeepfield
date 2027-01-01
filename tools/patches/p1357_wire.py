"""v1357 the Exchange comes alive: real 3D caches, the best sale on a pedestal, the turning star (ex1_show.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1357;", s); assert k == 1
a = "/* ---------- salvage claim: a wiped world's owner gets 6 hours of first claim on its debris ---------- */"; assert s.count(a) == 1
s = s.replace(a, open(os.path.join(D, "ex1_show.js"), encoding="utf-8").read() + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1357 ok")
