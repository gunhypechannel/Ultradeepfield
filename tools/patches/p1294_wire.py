"""v1294 THE LOCKER, LOADOUT-FIRST (owner: "focus on the locker we need to innovate some clean way to deliver the locker. Its still
kinda all over the place", then "Build it all"). One opaque screen: a big live preview (the commander in the Chamber, or the flagship
turning slowly with engines lit and guns firing), a row of slots that show what you wear, a drawer per slot with art-first tiles
(owned first, rarity as glow and gem, try-on on the preview, one pinned Equip), three whole-look loadouts, and two tabs: Style and
Hold. Old duplicates are one slot with parts (Engines, Lasers, Arrival). Every older Locker page stays reachable. Code in
lk2_locker.js."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1294;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lk2_locker.js")).read()
rep("lkhall: () => lkHallHTML(),", "lkhall: () => lkHallHTML(), lk2: () => lk2HTML(),")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1294 ok")
