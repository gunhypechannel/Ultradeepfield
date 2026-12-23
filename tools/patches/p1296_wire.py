"""v1296 THE LOCKER ABSORBS THE COMMANDER CHAMBER (owner: "I want the locker to absorb and replace the commander chamber, how can we
do it elegantly", then "Do it"). Every way into the Chamber opens the Locker on the right slot; the Locker's Commander preview is the
Chamber (backdrop, the arrival playing softly as it opens, inspect / compare / replay / calm on the preview); the bond card, evolving
progress, favourites, filters and search, six loadouts with the alliance uniform, and Collections and Craft as Locker pages. The
Display slot "Chamber" is now "Backdrop". Code in lk3_chamber.js (wraps lk2_locker.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1296;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "lk3_chamber.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1296 ok")
