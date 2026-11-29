# The Eclipse Reaver, after the owner's painting (tools/art_src/hc/reaver.webp): two great scythe wings curving out and back like a bat's,
# lesser chrome wings inside them, a cathedral spine rising and falling through the hull, side cannons, the gold eye at the front.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-2.3, -3.0, -3.2), (2.2, 2.8, 3.2), float(sys.argv[2]) if len(sys.argv) > 2 else .03)
for s in (1, -1):
    B = basis((0, .45, -.89 * s), (1, 0, 0))   # each wing tilted up toward its tip (dihedral)
    a = (lambda x: -x) if s > 0 else (lambda x: x)
    scythe(M, f'wing{s}', (-.1, .15, 1.25 * s), 1.5, 1.0, a(.6), a(np.pi + .55), .2, B, hook=.5, teeth=5)
    scythe(M, f'inner{s}', (.1, .05, .9 * s), 1.0, .48, a(.9), a(np.pi + .9), .1, B, hook=.3, mat=CHROME, gold=False)
    M.add(f'gun{s}', lambda p, s=s: cap(p, (.35, -.05, .45 * s), (.6, -.05, 2.9 * s), .1), CHROME)
    for z in (1.3, 2.0, 2.6): M.add(f'gunr{s}{z}', lambda p, s=s, z=z: ring(p, (.6 - .0, -.05, z * s), 'z', .15, .05, .05), GOLD)
    M.add(f'gunt{s}', lambda p, s=s: sphere(p, (.6, -.05, 2.95 * s), .09), CORE)
    M.add(f'claw{s}', lambda p, s=s: spike(p, (0, -.5, .35 * s), (.5, -2.1, 1.15 * s), .14), OBS)
    M.add(f'horn{s}', lambda p, s=s: spike(p, (-.1, .4, .3 * s), (-.6, 1.9, .9 * s), .1), CHROME)
M.add('hull', lambda p: ell(p, (.1, 0, 0), (1.05, .55, .5)), OBS)
M.add('prow', lambda p: spike(p, (.6, 0, 0), (2.0, -.1, 0), .3), OBS)
M.add('up', lambda p: spike(p, (0, .3, 0), (-.2, 2.7, 0), .22), OBS); M.add('upG', lambda p: spike(p, (.1, .5, 0), (-.1, 2.3, 0), .05), GOLD)
M.add('dn', lambda p: spike(p, (0, -.3, 0), (.15, -2.9, 0), .24), OBS)
eye(M, 'eye', (1.0, .12, 0), 'x', .36)
M.bake(sys.argv[1], marble)
