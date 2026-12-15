"""v1211 THE COMMANDER PROFILE, REORGANISED (owner, with a Fold screenshot of his profile: "How do we organize and optimize all of
this, what can we do to make it simple and visually pleasing", then "Build it all"). Four blocks: the card (banner, portrait, name,
title, rank, one row of chips, bio quote), the commander showcase with its own name strip, a 2x2 grid (Locker, Achievements,
Leaderboards, Faction) and one stats card with tabs. Titles and name/bio editing moved to their own sheets. The Back bar sits on
a solid strip. Code in p1211_pf.js. GAME_V 1211."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1211;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1211_pf.js")).read()
rep("lktitle: () => lkTitleHTML(),", "lktitle: () => lkTitleHTML(), pftitle: () => pfTitleHTML(), pfedit: () => pfEditHTML(),")
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1211 ok")
