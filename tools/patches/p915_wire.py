"""v915: the live-event sieges are mixed faction flagships; the Convergence reveals the Pentarch model as the fusion locks; Khezaroth's
singularity between the model's paws (the code itself is in p914_*.js; this only bumps the version)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
assert s.count("const GAME_V = 914;") == 1
s = s.replace("const GAME_V = 914;", "const GAME_V = 915;")
open(p, "w", encoding="utf-8").write(s); print("ok")
