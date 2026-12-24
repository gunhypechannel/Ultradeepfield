"""v1317 SET EFFECTS IN 3D ON THE GALAXY MAP (mp1_mapfx.js, needs st1_setfx.js and sg1_sig.js). Owner approved "build it all": fleets on
the galaxy map show each worn set's real effect round the flying flagship (flames, frost, magma, sand, holo glyphs, sparks, smoke, spores,
spray, shards, lattice, lens, star-dust and the 4 + 4 blends) in the set's own colours, its signature motif where cheap (cube shards,
drones, tentacle shadows, fin wake, pouring sand, rocks, corona, serpents, wings, chains, eyes, claws, rings) and an element trail.
GPU particles (one shared program, one shared sprite atlas, geometry shared per look), v1307's hull shell with one material per look and
an aura shell round the hull. Budgeted per frame: nearest fleets full, then the element, then the trail; shells on the nearest one or two;
weak devices a short trail only. Replaces sfxMapAdd/sfxMapFree (disposeFleet frees it) and wraps fleetLod. Battle drawing untouched."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1317;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/mp1_mapfx.js").read() + mk)
open(p, "w").write(s); print("p1317 ok")
