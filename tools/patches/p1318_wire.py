"""v1318 every boss set rolls Rare to Celestial, and later sets are better (rt1_stage.js + rt2_tier.js; server tools/sql/rt_v1.sql).
Owner: "every boss set should have a legendary and celestial version, some sets should be progressively better for later game sets".
Every boss, Great Star and invasion set has a tier I-VIII from the game's own strength data (the same table as public.inv_stage); its
pieces roll every rarity from Rare to Celestial (the odds rise with the tier; offline play rolls the same odds here), its 2/4/6/8 set
bonuses are multiplied by the tier's factor (x1 .. x1.6) before FS_SETS is built, and the Set Book, the flagship's set panel and the hunt
boards show the tier."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1318;", s); assert k == 1
# the tiers and the scaled bonuses join BSET after every set is in it (ms1, ss1, ib1), before BSRC, FS_SETS and FS_LOOK are built from it
a = 'const BSRC = {}; for (const k in BSET) {'
rep(a, open(D + "/rt1_stage.js").read() + "\n" + a)
# the odds, the offline roll and the tier on screen, after the hunt boards (lt1) and the loot economy (ec1) they wrap
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/rt2_tier.js").read() + mk)
open(p, "w").write(s); print("p1318 ok")
