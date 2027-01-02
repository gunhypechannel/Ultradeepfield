"""v1359 the 4 January release number: p1353 (the fresh start) goes on after 1358, which is already live, so the number has to rise for open games to notice."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1359;", s); assert k == 1
open(p, "w", encoding="utf-8", newline="").write(s); print("p1359 ok")
