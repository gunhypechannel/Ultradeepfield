"""v1315 every invasion boss has its own set (ib1_sets.js + ib2_look.js). 33 new 8-piece sets: Alpha Sovereign I-IV, the Central Neural
Nexus, the four Arks and eight named commanders of the Resurrection War, Anima's Manifestations and four more of the Neverending
Punishment, the Aetherion's Central Nexus, the super bosses Vaelthar, Aexion, Khezaroth and Medusara, and the five Elementals. Each is
found in its own boss's fights on top of the set the boss shared (server: tools/sql/ib_v1.sql), with a hull element and a signature motif
of its own (8 new motifs), a signature colour, and Nemesis against its boss."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1315;", s); assert k == 1
# the sets join BSET after the monster (ms1) and star/invasion (ss1) sets, before BSRC, FS_SETS and FS_LOOK are built from it
rep('const BSRC = {}; for (const k in BSET) {', open(D + "/ib1_sets.js").read() + '\nconst BSRC = {}; for (const k in BSET) {')
# their looks, after the set signatures (sg1, sg2) and the battle/Titan effects (st3, st4)
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/ib2_look.js").read() + mk)
# Nemesis in the super boss fights (their own set worn 6 / 8)
rep('sbFightRise(() => stacksOf(f.n, techEl(BOSS_EL[k]), G.me), mkD,', 'sbFightRise(() => stacksOf(f.n, ibSbNem(techEl(BOSS_EL[k]), k), G.me), mkD,')
open(p, "w").write(s); print("p1315 ok")
