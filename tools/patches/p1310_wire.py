"""v1310 THE BESTIARY ON THE HULL (sg2_bestiary.js, needs sg1_sig.js). Every other monster, hunt, season and invasion set gets its creature's
motif over its element, each with its own quiet sound (maws, a void cage, coiling serpents, the Five Seals, the Gravity Spider's web, wings,
a comet tail, orbiting rocks, stellar coronas, frost spikes, vines, lightning, a halo, a mimic copy of the ship, watching eyes, crab claws,
targeting rings, resonance rings, chains of light). The Set Book and the Flagship tab's look card name each set's signature."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1310;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/sg2_bestiary.js").read() + mk)
open(p, "w").write(s); print("p1310 ok")
