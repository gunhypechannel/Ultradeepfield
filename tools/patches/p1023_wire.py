"""v1023 batch 18 story voices: 106 Advisor lines for the connected story (v1008-1009 omens, signs and outcomes) installed in docs/voice; version bump only."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
a, b = "const GAME_V = 1022;", "const GAME_V = 1023;"
assert s.count(a) == 1; s = s.replace(a, b)
open(p, "w", encoding="utf-8").write(s); print("ok")
