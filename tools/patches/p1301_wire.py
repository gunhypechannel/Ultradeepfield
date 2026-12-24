"""v1301 THE DYNAMIC BLACK MARKET (approved plan "Exchange and loot remaster", section 6; owner: "Build it all"). The wandering
merchant's stall: six pieces a day for everyone (at least one Legendary), refreshing at 00:00 UTC; stock shared by the galaxy; a stall
that follows the season (Frostfall in December); merchant reputation (5% off, a hidden seventh slot); cards with live previews, set
progress and price-trend arrows; the Weekend Vault (one Mythic auctioned for Galactic Credits each weekend, the winner in the galaxy feed).
Code in bm1_market.js; server in tools/sql/bm_v1.sql (not applied); docs/udf-supabase.js gains udfXc.bmGet/bmBuy/bmBid via
tools/patches/bm_supa.py. Until the server has it the old dealer shows as before. Needs p1297 (bz1_bazaar.js) for the art helpers."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1301;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bm1_market.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1301 ok")
