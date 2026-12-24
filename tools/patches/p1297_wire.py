"""v1297 THE EXCHANGE SCREEN REMASTERED (approved plan "Exchange and loot remaster", section 2; owner: "Build it all"). The Showroom is
the Bazaar floor (hero strip with the five rarest lots turning on a pedestal in the preview's own stages, Fresh drops, Ending soon with
countdown rings, the galaxy's trades as cards, best sales of all time when quiet); Browse is art first (picture category tiles, rarity
gem chips, sort and set chips, a More filters sheet, instant results, art tiles with real previews and a price-trend arrow, saved
searches / wishlist / watching behind a star). Every old capability stays: tapping a lot opens the full listing card (Buy, Record,
Prices, Inspect, preview, try-on). Code in bz1_bazaar.js; the 14-day trend and the all-time top sales come from xc_trend / xc_top_all
(tools/sql/bm_v1.sql) and fall back to the 30-day prices / today's top sales until that is applied."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1297;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bz1_bazaar.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1297 ok")
