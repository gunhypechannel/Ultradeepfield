"""v1305 THE LOOT ECONOMY (owner approved: "so rare loot means something and display loot stays cheap"; server: tools/sql/ec_v1.sql).
Each source finds its own tier (pirates/patrols Common-Rare, monsters Rare-Epic, the Pyramid Depths Legendary-Mythic with Depth-forged
monster-set pieces, Cubes/world bosses/Titans Legendary-Celestial); price bands by kind and rarity shown in every Sell form; the Exchange fee
grows with rarity; Mythic and above trade once ("Bound"); Fusion of five spare display cosmetics in the Locker's Hold. Code in ec1_econ.js
(wraps shXc, shArmory, vsSellForm, vsMine, vsTile, vsOpen, invMirror, xcItemOf, lootBadge, ltTierOdds, ltOdds, lk2HoldHTML and ACT.lk2Hold).
docs/udf-supabase.js needs ec_supa.py (window.udfEc)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1305;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ec1_econ.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1305 ok")
