"""v1352 the Starhive looms in battle: hv1_starhive.js."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1352;", s); assert k == 1
a = 'function pnFight(x, f) {'; assert s.count(a) == 1
s = s.replace(a, open(D + "/hv1_starhive.js", encoding="utf-8").read() + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1352 ok")
