"""v1158 THE EXCHANGE REMASTER GOES LIVE (p1154, held back until its Showroom was verified).
* The Exchange now opens on the Showroom (xcOpen tab "show"): headline lots, category chips, the Black Market when open, Just listed,
  Ending soon, Deals, Completes your set, watchlist and the galaxy trades feed; four main tabs Shop / Auctions / Sell / My Trades.
* Fixed before release: the headline cards were blank because the class .xshi was already used by the Xeno Sanctuary (opacity 0);
  renamed xrhi, and .xsfeed / .xcbadges to xrfeedc / xrbadges so they don't restyle the Sanctuary or older Exchange badges.
GAME_V 1158."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1158;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s)
print("p1158 ok")
