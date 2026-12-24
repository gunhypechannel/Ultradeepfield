"""v1309 SET SIGNATURES (sg1_sig.js, needs st1_setfx.js and st2_mastery.js). Owner approved "Yes please build it all" ("enhance each set
even further for pyramids monsters etc, even more dynamic and high visual and special effects"). On top of its element family each set's
hull effect gets a signature from where the set comes from: pyramid sets gold hieroglyph cracks, pouring sand and the pyramid's eye opening
while attacking; Depth-forged pieces a heat shimmer and more cracks the deeper they were forged; the Kraken tentacles, the Space Shark a fin
wake, the Starhive a drone swarm, the Ghost Whale passing behind, the Crystal Tortoise growing shell plates; cube sets orbiting shards that
lock into a lattice shield on a hit; pirate sets smoke, scorch and sparks. Mastery adds one visible detail per level. Each signature has
its own quiet sound. API: window.SFX_SIG(setKey) -> {kind, params}. Publishes the Depth-forged level with the mastery (tech.stx "dfN")."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1309;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/sg1_sig.js").read() + mk)
# others see how deep your worn pieces were forged: "df3" leads the published mastery
rep('stx: fsBuilt() ? stmPubX() : ""', 'stx: fsBuilt() ? sgPubX(stmPubX()) : ""')
open(p, "w").write(s); print("p1309 ok")
