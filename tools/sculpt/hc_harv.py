# The Star Harvester, after the owner's painting (art/hc/c_harvester.webp): a long siphon hull, a gold-rimmed maw at the front that
# glows with the light it drinks, a tank of stolen light behind black ribs, great crescent claws wrapping the maw, canisters hanging below.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-3.3, -2.4, -2.0), (3.4, 2.4, 2.0), float(sys.argv[2]) if len(sys.argv) > 2 else .03)
M.add('spine', lambda p: rcone(p, (-3.1, 0, 0), (-.8, 0, 0), .16, .42), OBS)
M.add('tank', lambda p: cap(p, (-.8, 0, 0), (1.0, 0, 0), .33), CORE)
for i in range(7): M.add(f'rib{i}', lambda p, i=i: ring(p, (-.75 + i * .29, 0, 0), 'x', .44, .06, .08), OBS if i % 2 else CHROME)
for a in np.linspace(0, 2 * np.pi, 7)[:-1]: M.add(f'st{a:.2f}', lambda p, a=a: cap(p, (-.8, .44 * np.cos(a), .44 * np.sin(a)), (1.05, .44 * np.cos(a), .44 * np.sin(a)), .05), OBS)
M.add('neck', lambda p: rcone(p, (1.0, 0, 0), (1.4, 0, 0), .45, .55), OBS)
M.add('maw', lambda p: np.maximum(np.abs(rcone(p, (1.3, 0, 0), (2.55, 0, 0), .5, 1.15)) - .06, -cyl(p, (2.62, 0, 0), 'x', 1.4, .08)), OBS)
M.add('mawR', lambda p: ring(p, (2.55, 0, 0), 'x', 1.15, .07, .08), GOLD)
M.add('mawC', lambda p: cyl(p, (1.85, 0, 0), 'x', .75, .03), CORE)
for a in np.linspace(0, 2 * np.pi, 10)[:-1]: M.add(f'th{a:.2f}', lambda p, a=a: spike(p, (2.5, 1.12 * np.cos(a), 1.12 * np.sin(a)), (3.2, .85 * np.cos(a), .85 * np.sin(a)), .07), OBS)
Bz = basis((0, 0, 1), (1, 0, 0)); By = basis((0, 1, 0), (1, 0, 0))
for s in (1, -1):
    scythe(M, f'claw{s}', (1.0, 0, 0), 1.75, .85, 2.5 * s, .3 * s, .18, Bz, hook=.55, teeth=5)
    scythe(M, f'side{s}', (.6, 0, 0), 1.45, .6, -2.6 * s, -.45 * s, .13, By, hook=.4, mat=CHROME, gold=False)
for i, x in enumerate((-1.9, -1.4, -.5, .1, .7)):
    h = .6 + (i * .37) % .7
    M.add(f'dr{i}', lambda p, x=x, h=h: cap(p, (x, -.4, 0), (x, -.5 - h, 0), .025), CHROME)
    M.add(f'dc{i}', lambda p, x=x, h=h: cap(p, (x, -.55 - h, 0), (x, -.75 - h, 0), .07), CORE)
M.bake(sys.argv[1], marble)
