"""v1103 alliance gifts on purchases (owner: Game of War-style alliance gifts: "when a player buys Void Shards/packs, their alliance members
get gifts"). When a pack bought for real money or claimed as a tester pack is delivered, every member of the buyer's alliance gets a gift to
open (the existing alliance-gift system, shown in Events > Alliance gifts with "from <name> · Supply drop"): a Common gift for packs under
$5, Rare under $20, Epic from $20. Owner grants send none. GAME_V 1103."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1103;", s); assert k == 1
rep("const got = pkApply(g.contents || {}, 1); S.grants[g.id] = now(); dirty();",
    "const got = pkApply(g.contents || {}, 1); S.grants[g.id] = now(); dirty(); if ((g.source === \"purchase\" || g.source === \"tester\") && P) try { const pu = +P.priceUsd || 0; sendGift(pu >= 20 ? 2 : pu >= 5 ? 1 : 0, \"Supply drop\"); } catch (e) {}   /* v1103 the alliance shares the purchase */")
open(p, "w", encoding="utf-8").write(s); print("ok v1103")
