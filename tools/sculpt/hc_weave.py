# The Gravity Weaver, after the owner's painting (art/hc/c_weaver.webp): a gold core in a chrome cage, four scythe blades round it like a
# compass, spines at its points. (Its three gyroscope rings, which turn, are added by the game.)
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-2.0, -2.0, -2.0), (2.0, 2.0, 2.0), float(sys.argv[2]) if len(sys.argv) > 2 else .022)
M.add('core', lambda p: sphere(p, (0, 0, 0), .32), CORE)
for ax in 'xyz': M.add('cage' + ax, lambda p, ax=ax: ring(p, (0, 0, 0), ax, .48, .05, .05), CHROME)
Bz = basis((0, 0, 1), (1, 0, 0))
for i in range(4):
    a0 = i * np.pi / 2 + .25; scythe(M, f'bl{i}', (0, 0, 0), 1.3, .36, a0, a0 + 1.2, .08, Bz, hook=.4, teeth=3)
for i in range(4):
    a = i * np.pi / 2 + np.pi / 4; M.add(f'sp{i}', lambda p, a=a: spike(p, (np.cos(a) * .5, np.sin(a) * .5, 0), (np.cos(a) * 1.7, np.sin(a) * 1.7, 0), .07), BONE)
for s in (1, -1): M.add(f'pz{s}', lambda p, s=s: spike(p, (0, 0, .4 * s), (0, 0, 1.3 * s), .09), OBS)
M.bake(sys.argv[1], marble)
