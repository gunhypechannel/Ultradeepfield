"""v983: the beast's left eye where the owner marked it; four omen lines voiced."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 982;", "const GAME_V = 983;")
rep("AN_LM.sl.eyes = [[.386, .262], [.441, .266]];", "AN_LM.sl.eyes = [[.367, .262], [.441, .266]]; /* v983 the left eye where the owner marked it */")
open(p, "w", encoding="utf-8").write(s); print("ok")
