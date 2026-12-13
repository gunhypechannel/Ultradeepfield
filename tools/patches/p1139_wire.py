"""v1139 Cube battles on phones (owner, on the v1138 screenshots: "the first screen shot looked ok but the second looks way to overlapped
and cluttered"). The code is in p1138 (section v1138b): Cube and Sphere stacks no longer keep their size when they overlap; like ordinary
ships, their side steps down until every stack stands clear. Single giant bosses still keep their size.
GAME_V 1139."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1139;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s)
print("p1139 ok")
