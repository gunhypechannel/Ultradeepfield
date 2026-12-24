"""v1299 MYTHIC LIVING LOOT AND EXOTIC SIGNATURE PIECES (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial
made unique"): Mythic kill counters with three awakenings (100 / 1,000 / 10,000) that add Ascension layers to the flagship look, Exotic
traits rolled by the server (hue, rune glyph, tone, name; "1 of a kind" seal), Prism Dust and trait rerolls. Server rules: tools/sql/lv_v1.sql;
calls: window.udfLt (tools/patches/lt_supa.py). Code in lt2_living.js (needs lt1_drop.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1299;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lt2_living.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1299 ok")
