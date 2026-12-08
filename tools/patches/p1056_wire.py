"""v1056: the Anima breakout film goes back to Anima's original face (owner chose "Put the original back" after seeing the cleaned
face side by side). The film file and its cache-busting number (AN_BO_V 1056) live in p1046_anima.js; this wire moves GAME_V."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1056;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s)
