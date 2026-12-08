"""v1054: the Anima breakout film re-rendered with the cleaned-up face (the film itself and its cache-busting number live in
p1046_anima.js). This wire only moves the game's own version to 1054 so it matches docs/version.json; without it the game keeps
offering the v1054 update after it has already been installed."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1054;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s)
