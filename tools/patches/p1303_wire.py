"""v1303 THEME LINES (the approved loot plan: "New looks for Omens, seasons and themes", names as the plan has them). Omen Sigils,
Sealbreaker, Eclipse, Lattice (Cube Queen), Great Star Crowns, the holiday lines (Lunar Lanterns, Spring Bloom, Hollow Night, Launch
Anniversary) and Bestiary echoes: each a full look of Armory pieces (ts_*) and Locker pieces (lk:<kind>T<n>), drawn in code, in the
Locker's slots (the echo as a new "Echo" part of Battle FX) and on the Exchange. Finds rolled on the server by th_roll (tools/sql/th_v1.sql)
after the fights the plan names. Code in th1_lines.js; needs window.udfBk.thRoll (tools/patches/bk_supa.py)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1303;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "th1_lines.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1303 ok")
