"""v1355 the preview deck: slide the Armory's pieces past your own flagship, live (ld1_deck.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1355;", s); assert k == 1
a = "/* ---------- salvage claim: a wiped world's owner gets 6 hours of first claim on its debris ---------- */"; assert s.count(a) == 1
z = max([int(x) for x in re.findall(r"#vsp\{[^}]*z-index:(\d+)", s)]); s = s.replace(a, open(os.path.join(D, "ld1_deck.js"), encoding="utf-8").read().replace("LDZ", str(z - 1)) + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1355 ok")
