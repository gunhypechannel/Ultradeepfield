"""v1308 SET MASTERY, THE COMPLETION REVEAL AND SET BADGES (st2_mastery.js, needs st1_setfx.js). Wins while wearing 4+ pieces of a set raise
its mastery (S.stMas, five levels, a title at the top) and brighten its hull effect; the set ceremony reveals the full look on your own
flagship with the set's sound and adds the set's badge to your profile; the Flagship tab shows each worn set's effect ladder, mastery and
blend; the Set Book names each set's element. Other commanders see your mastery and badges (tech.stx, tech.stb)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1308;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/st2_mastery.js").read() + mk)
# publish mastery and badges with the look, and read them back for other commanders
rep('fsx: fsBuilt() ? ascPub(1) : "" }', 'fsx: fsBuilt() ? ascPub(1) : "", stx: fsBuilt() ? stmPubX() : "", stb: stmPubB() }')
rep('fsx: typeof (v.tech || {}).fsx === "string" ? v.tech.fsx.replace(/[^a-z0-9.\\-]/g, "").slice(0, 60) : "" }',
    'fsx: typeof (v.tech || {}).fsx === "string" ? v.tech.fsx.replace(/[^a-z0-9.\\-]/g, "").slice(0, 60) : "", stx: typeof (v.tech || {}).stx === "string" ? v.tech.stx.replace(/[^a-z0-9.]/g, "").slice(0, 60) : "", stb: typeof (v.tech || {}).stb === "string" ? v.tech.stb.replace(/[^a-z0-9.]/g, "").slice(0, 240) : "" }')
open(p, "w").write(s); print("p1308 ok")
