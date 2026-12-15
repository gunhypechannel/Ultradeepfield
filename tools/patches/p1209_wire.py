"""v1209/v1210: the Advisor's dialog portrait and season outfits re-cut without the thin white edge the painter left at the sides. GAME_V 1210 (bar detection by near-white columns; v1209 still left one)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1210;", s); assert k == 1
open(p, "w").write(s); print("p1209 ok")
