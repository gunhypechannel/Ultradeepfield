# The Null Seeker, after the owner's painting (tools/art_src/hc/seeker.webp): a great scythe crescent sweeping forward over a short
# obsidian hull, layered inner blades, a forward beak, swept side fins and the gold reactor eye on both flanks.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-1.8, -1.8, -1.1), (2.6, 1.8, 1.1), float(sys.argv[2]) if len(sys.argv) > 2 else .025)
Bz = basis((0, 0, 1), (1, 0, 0))   # the plane of the ship's side: u = forward, v = up
scythe(M, 'scythe', (.2, -.1, 0), 1.15, .9, .7, 2 * np.pi - 1.25, .19, Bz, hook=.55, teeth=6)
for s, dz in ((1, .2), (-1, -.2)): scythe(M, f'inner{s}', (.5, -.05, dz), .78, .3, 1.0, 2 * np.pi - 1.4, .07, Bz, hook=.3, mat=CHROME, gold=False)
M.add('hull', lambda p: ell(p, (.35, 0, 0), (1.0, .3, .32)), OBS)
M.add('beak', lambda p: spike(p, (.9, 0, 0), (2.45, -.05, 0), .22), OBS)
M.add('beakG', lambda p: spike(p, (1.0, .07, 0), (2.15, -.02, 0), .045), GOLD)
for s in (1, -1):
    M.add(f'fin{s}', lambda p, s=s: spike(p, (.2, 0, .22 * s), (-1.4, .15, 1.0 * s), .13), OBS)
    M.add(f'finb{s}', lambda p, s=s: spike(p, (.4, -.05, .2 * s), (-.8, -.45, .8 * s), .08), CHROME)
    eye(M, f'eye{s}', (.1, 0, .32 * s), 'z', .25)
M.add('tail', lambda p: spike(p, (-.4, 0, 0), (-1.6, 0, 0), .17), OBS)
M.bake(sys.argv[1], marble)
