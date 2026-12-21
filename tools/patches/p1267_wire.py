"""v1267 the Keeper's two ending lines voiced (keys 17jvqd4, 1lm8gmo; clips in udf-media). Version bump only."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1267;", s); assert k == 1
open(p, "w").write(s); print("p1267 ok")
