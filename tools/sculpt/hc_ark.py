# The Oblivion Ark, after the owner's painting (art/hc/c_ark.webp): a long black carrier ringed with gold, great crescent claws reaching
# forward round its prow, back-swept blades along its spine and keel, a reactor eye at the stern.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-4.3, -2.6, -2.6), (4.4, 2.6, 2.6), float(sys.argv[2]) if len(sys.argv) > 2 else .035)
M.add('hull', lambda p: rcone(p, (-3.4, 0, 0), (2.6, 0, 0), .55, .78), OBS)
M.add('prow', lambda p: spike(p, (2.4, 0, 0), (4.2, 0, 0), .62), OBS)
for i, x in enumerate((-2.6, -1.6, -.6, .4, 1.4)): M.add(f'r{i}', lambda p, x=x: ring(p, (x, 0, 0), 'x', .62 + x * .025 + .12, .08, .07), GOLD if i % 2 else CHROME)
for a in np.linspace(0, 2 * np.pi, 7)[:-1]:
    M.add(f'sl{a:.2f}', lambda p, a=a: cap(p, (-2.2, .66 * np.cos(a), .66 * np.sin(a)), (1.8, .76 * np.cos(a), .76 * np.sin(a)), .045), GOLD)
eye(M, 'eye', (-3.55, 0, 0), 'x', .5)
Bz = basis((0, 0, 1), (1, 0, 0)); By = basis((0, 1, 0), (1, 0, 0))
for s in (1, -1):
    scythe(M, f'cz{s}', (1.6, 0, 0), 2.0, .7, 2.7 * s, .35 * s, .16, Bz, hook=.5, teeth=5)
    scythe(M, f'cy{s}', (1.2, 0, 0), 1.7, .55, -2.7 * s, -.4 * s, .13, By, hook=.45, mat=CHROME, gold=False)
for i, x in enumerate((-2.4, -1.5, -.6, .3)):
    for s in (1, -1):
        M.add(f'f{i}{s}', lambda p, x=x, s=s: spike(p, (x + .4, .6 * s, 0), (x - .9, 1.7 * s, 0), .12), OBS)
        M.add(f'g{i}{s}', lambda p, x=x, s=s: spike(p, (x + .3, 0, .6 * s), (x - .8, 0, 1.5 * s), .1), CHROME)
M.bake(sys.argv[1], marble)
