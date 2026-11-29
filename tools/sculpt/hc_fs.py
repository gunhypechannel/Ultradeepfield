# The First Silence, after the owner's painting (art/hc/b_firstsilence.webp): a flying cathedral the size of a world, a broad black hull
# crowded with spires, a black sun for a heart in a gold ring at its prow, swept wings, stalactites hanging beneath it.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-3.6, -3.0, -4.6), (3.8, 4.4, 4.6), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
M.add('deck', lambda p: hull(p, [(3.4, 0), (2.4, 1.3), (.4, 2.0), (-2.6, 1.6), (-3.2, 0)], .35, -.45, .18), OBS)
M.add('keel', lambda p: hull(p, [(2.8, 0), (1.6, .9), (-2.2, 1.0), (-2.8, 0)], -.3, -.95, .2), CHROME)
for s in (1, -1):
    M.add(f'wing{s}', lambda p, s=s: hull(p, [(1.2, 0), (-.4, 2.4), (-2.2, 2.8), (-1.6, 0)], .12, -.12, .05, c=(0, 0, 1.2 * s)), OBS)
    M.add(f'wt{s}', lambda p, s=s: spike(p, (-1.4, 0, 3.6 * s), (-3.2, -.2, 4.4 * s), .25), OBS)
rng = np.random.default_rng(3)
for i in range(16):
    x = rng.uniform(-2.4, 2.0); z = rng.uniform(-1.6, 1.6); h = 1.2 + rng.uniform(0, 1.6) * (1 - abs(z) / 2)
    M.add(f'sp{i}', lambda p, x=x, z=z, h=h: rcone(p, (x, .2, z), (x, .3 + h, z), .2, .01), OBS if i % 3 else BONE)
M.add('tower', lambda p: rcone(p, (0, .2, 0), (0, 4.2, 0), .5, .02), OBS); M.add('towerG', lambda p: rcone(p, (.4, .5, 0), (.12, 3.4, 0), .06, .01), GOLD)
for i in range(14):
    x = rng.uniform(-2.6, 2.2); z = rng.uniform(-2.6, 2.6); h = .6 + rng.uniform(0, 1.8)
    M.add(f'st{i}', lambda p, x=x, z=z, h=h: rcone(p, (x, -.5, z), (x, -.6 - h, z), .16, .01), OBS)
M.add('sun', lambda p: sphere(p, (3.05, 0, 0), .75), DARK)
M.add('sunR', lambda p: ring(p, (3.05, 0, 0), 'x', .95, .12, .12), GOLD)
M.add('sunR2', lambda p: ring(p, (2.9, 0, 0), 'x', 1.25, .1, .08), CHROME)
M.add('beam', lambda p: cap(p, (3.0, -.9, 0), (3.0, -2.8, 0), .07), GOLD)
M.bake(sys.argv[1], marble)
