"""v1300 CELESTIAL LEGENDS (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial made unique"): serial numbers,
the first finder's name engraved, the owners' log, a galaxy news story per find (server: tools/sql/cl_v1.sql), a faint star-chart halo
while one is worn, and the Celestial Hall (sheet "clhall", ACT.clHall; a tile on the Exchange's Showroom, or inside any element with
data-lt-hall). Code in lt3_celestial.js (needs lt1_drop.js and lt2_living.js); calls in window.udfLt (tools/patches/lt_supa.py)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1300;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lt3_celestial.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
rep("lkhall: () => lkHallHTML(),", "lkhall: () => lkHallHTML(), clhall: () => clHallHTML(),")
open(p, "w").write(s); print("p1300 ok")
