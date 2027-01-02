"""v1356 the selling deck: real previews, live prices, flick up to list (sd1_sell.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1356;", s); assert k == 1
a = "/* ---------- salvage claim: a wiped world's owner gets 6 hours of first claim on its debris ---------- */"; assert s.count(a) == 1
z = max([int(x) for x in re.findall(r"#vsp\{[^}]*z-index:(\d+)", s)]); s = s.replace(a, open(os.path.join(D, "sd1_sell.js"), encoding="utf-8").read().replace("SDZ", str(z - 1)) + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1356 ok")
