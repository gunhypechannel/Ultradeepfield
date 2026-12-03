"""v984: the beast's left eye nudged a little further left and lower, where the owner circled it."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 983;", "const GAME_V = 984;")
rep("AN_LM.sl.eyes = [[.367, .262], [.441, .266]];", "AN_LM.sl.eyes = [[.361, .276], [.441, .266]];")
open(p, "w", encoding="utf-8").write(s); print("ok")
