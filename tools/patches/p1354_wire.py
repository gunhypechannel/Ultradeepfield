"""v1354 the caches open: a 3D opening for the Void Cache and the Astral Cache, and every item inside with its real odds (co1_cache.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1354;", s); assert k == 1
def rep(a, b, n=1):
    global s; assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
a = "/* ---------- salvage claim: a wiped world's owner gets 6 hours of first claim on its debris ---------- */"
z = max([int(x) for x in re.findall(r"#vsp\{[^}]*z-index:(\d+)", s)]); js = open(os.path.join(D, "co1_cache.js"), encoding="utf-8").read().replace("CXZ", str(z - 1))
rep(a, js + a)
open(p, "w", encoding="utf-8", newline="").write(s); print("p1354 ok, stage z", z - 1)
