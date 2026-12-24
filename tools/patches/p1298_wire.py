"""v1298 THE LOOT WORTH GRINDING (plan doc "Exchange and loot remaster", section "Making the loot worth grinding"; owner: "Build it all"):
drop ceremonies by tier (quick card, Legendary flip, Mythic rise, Exotic / Celestial cinematic), the Resonance meter on screen (set cards,
each hunt type's row in the Set Book, hunt boards, a chip after a fight that found nothing), hunt boards on boss and monster pages, and the
set chase (silhouettes, an 8-step rail, the full set's look). Code in lt1_drop.js (wraps bsNext, bsDrop, bsResHTML, msBookTabs, shSets and
the boss / monster page renderers)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1298;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lt1_drop.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1298 ok")
