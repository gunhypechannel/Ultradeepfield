"""v1323 filmic set effects, round two (vf2_sheets.js, on top of v1322's vf1_sheets.js). 22 more seamless-loop sprite sheets from
Higgsfield AI video (docs/art/fx2/*.webp, 6x6 frames, 15 s loops) give every element family a filmic placement on the hull (magma veins on
the edge, bio-light spores rising, a caustic wash masked to the hull, orbiting crystal shards, flickering gold lattice panels, a gravity
lens ring, a star-dust stream aft, steam jets, obsidian cracks, a storm cell overhead, an aurora ribbon, holo2 panels) and each signature
its motif at 6/8 pieces (tentacles, drone swarm, cubes, corona, chains, serpent, wings, claws, rune circle, eye). 135 per-set emblem loops
(docs/art/fx2/s_<set>.webp, 5x5 frames, 8 s) play on the Set Book cards and the Flagship tab's set rows, large in the set-complete and
"<Set> awakened" reveals, as a soft backdrop behind the flagship (Locker, Flagship tab) when all 8 are worn, and in battle for the 8-piece
entrance. Lazy, shared, freed when hidden; weak / memory-tier / GPU-safe / reduced-motion devices get still frames or v1321's look."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1323;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/vf2_sheets.js").read() + mk)
open(p, "w").write(s); print("p1323 ok")
