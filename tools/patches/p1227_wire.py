"""v1227 THE ADVISOR SPEAKS THE EMPIRE ORIGINS BRIDGE LINES.
Seven fixed lines of the v1224 Founder greeting are voiced (UDF Advisor v4, eleven_v4; flow HMeJwPQwQQ6uNqTlV84N, list "EO bridge lines"):
the five "The Seal of <Flame|Light|Roots|Storms|Void> held strongest of all." and the two Founder lines. The first line names the player's
EO empire and its seal counts, so it stays text only. Clips are in udf-media/voice and docs/voice/index.json; no code change but the
version. GAME_V 1227."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1227;", s); assert k == 1
open(p, "w").write(s); print("p1227 ok")
