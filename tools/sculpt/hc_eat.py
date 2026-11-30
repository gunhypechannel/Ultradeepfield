# The Star Eater, after the owner's painting (art/hc/b_stareater.webp): a vast barrel of black rings round a captured star, ribbed and
# spiked, bound by beams, its maw flared at the front, two great scythes over and under it.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-4.0, -3.6, -2.8), (4.0, 3.6, 2.8), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
M.add('star', lambda p: sphere(p, (.3, 0, 0), 1.0), CORE)
for i in range(6):
    x = -2.6 + i * 1.05; R = 1.6 + np.sin(i / 5 * np.pi) * .45
    M.add(f'ring{i}', lambda p, x=x, R=R: ring(p, (x, 0, 0), 'x', R, .22, .2), OBS)
    M.add(f'rg{i}', lambda p, x=x, R=R: ring(p, (x, 0, 0), 'x', R - .22, .1, .03), GOLD)
    for a in np.linspace(0, 2 * np.pi, 9)[:-1]: M.add(f'sp{i}{a:.2f}', lambda p, x=x, R=R, a=a: spike(p, (x, (R + .1) * np.cos(a), (R + .1) * np.sin(a)), (x - .3, (R + .65) * np.cos(a), (R + .65) * np.sin(a)), .09), OBS if i % 2 else CHROME)
for a in np.linspace(0, 2 * np.pi, 7)[:-1]: M.add(f'b{a:.2f}', lambda p, a=a: cap(p, (-3.0, 1.95 * np.cos(a), 1.95 * np.sin(a)), (3.0, 1.95 * np.cos(a), 1.95 * np.sin(a)), .1), OBS)
M.add('maw', lambda p: ring(p, (3.2, 0, 0), 'x', 2.1, .16, .26), CHROME); M.add('mawG', lambda p: ring(p, (3.35, 0, 0), 'x', 1.85, .06, .05), GOLD)
M.add('rear', lambda p: rcone(p, (-2.9, 0, 0), (-3.9, 0, 0), 1.0, .3), OBS)
Bz = basis((0, 0, 1), (1, 0, 0))
for s in (1, -1): scythe(M, f'sc{s}', (-.4, 0, 0), 2.85, .7, 2.6 * s, .45 * s, .18, Bz, hook=.4, teeth=6)
M.bake(sys.argv[1], marble)
