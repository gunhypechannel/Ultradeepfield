"""v1306 HUNT OF THE WEEK (owner approved; server: tools/sql/ec_v2.sql). Three monster or Titan sets a UTC week drop 50% more often:
a card on the Events page, a badge and the boosted odds on their hunt boards, a badge on their Set Book cards. Code in ec2_hunt.js
(wraps shEvents, ltOdds, ltBoard, shSets; needs p1305's EC rules)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1306;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ec2_hunt.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1306 ok")
