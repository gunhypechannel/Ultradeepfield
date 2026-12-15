"""v1197 PAINTED COMPANION FORMS (owner: "Approved all, build it"). Ascended (bond 5) and Exalted (bond 10) paintings for all
39 painted companions, ElevenLabs gpt-image-2.5-sunburst edits of each base painting (rune ring + crystals / gold halo + trim),
keyed to docs/art/cp/<id>_a.webp and <id>_x.webp. p1196 picks them up into CP_ARTF; this bumps GAME_V and the image cache key."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1197;", s); assert k == 1
n = s.count('CP_AV = "?v=1196"'); assert n == 1, n
s = s.replace('CP_AV = "?v=1196"', 'CP_AV = "?v=1197"')
open(p, "w").write(s); print("p1197 ok")
