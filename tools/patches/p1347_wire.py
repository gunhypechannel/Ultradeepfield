"""v1347 the Leviathan returns changed (the Bearers, story 1): scars, one dark eye, the Old Wounds attack and the "it remembers" rule. Only in the years it returns."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1347;", s); assert k == 1
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
rep("wbFightRise(() => stacksOf(f.n, bsNem(techEl(BOSS_EL[key]), key), G.me),", "wbFightRise(() => lv2A(stacksOf(f.n, bsNem(techEl(BOSS_EL[key]), key), G.me), key), ")
rep('wbFightRise(() => c.mkA ? c.mkA() : stacksOf(STRESS_FLEET, techOf(null), G.me),', 'wbFightRise(() => c.mkA ? c.mkA() : lv2A(stacksOf(STRESS_FLEET, techOf(null), G.me), c.key),')
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "br1_lev.js"), encoding="utf-8").read() + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1347 ok")
