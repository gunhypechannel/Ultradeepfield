# The Nullbreaker, the Concord's answer to the Hollow Choir: a Titan forged round a Sovereign Heart Fragment. Concord steel and black Choir
# glass grown together: an armoured spearhead hull, the captured heart burning gold in an open cage amidships, a null lance down its spine,
# two great Choir scythes bent back as wings, a row of Concord engines glowing blue.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
STEEL = {'c': (.2, .21, .24), 'r': .28, 'm': .95}; BLUE = {'c': (.03, .06, .1), 'r': .3, 'm': .2, 'e': (.12, .45, .95)}
M = Model((-4.6, -2.6, -3.6), (5.4, 2.4, 3.6), float(sys.argv[2]) if len(sys.argv) > 2 else .035)
side = lambda p: profile(p, [(5.5, .05), (3.2, .55), (-4.2, .75), (-4.2, -.62), (3.2, -.4)])
M.add('hull', lambda p: np.maximum(hull(p, [(5.2, 0), (3.6, .55), (.4, 1.05), (-3.2, 1.15), (-4.1, .8), (-4.1, 0)], .75, -.62, .38), side(p)), STEEL)
M.add('deck', lambda p: np.maximum(hull(p, [(4.2, 0), (2.8, .38), (-.2, .7), (-3.4, .8), (-3.8, 0)], 1.0, .4, .26), profile(p, [(4.6, .4), (-3.9, 1.05), (-3.9, .3), (4.6, .3)])), OBS)
M.add('keel', lambda p: hull(p, [(3.6, 0), (2.2, .4), (-2.8, .65), (-3.6, 0)], -.4, -.9, .14), OBS)
M.add('lance', lambda p: rcone(p, (-2.6, .9, 0), (5.3, .55, 0), .16, .05), GOLD)
for x in (-1.8, -.6, .6, 1.8, 3.0): M.add(f'lr{x}', lambda p, x=x: ring(p, (x, .86 - x * .04, 0), 'x', .26, .07, .07), CHROME)
M.add('heart', lambda p: sphere(p, (-.6, .05, 0), .56), CORE)
for a in np.linspace(0, np.pi, 6)[1:-1]:
    for s in (1, -1): M.add(f'cage{a:.2f}{s}', lambda p, a=a, s=s: cap(p, (-1.3, .05 + .7 * np.cos(a), .72 * np.sin(a) * s), (.1, .05 + .7 * np.cos(a), .72 * np.sin(a) * s), .05), CHROME)
M.carve('win', lambda p: box(p, (-.6, .05, 0), (.62, .45, 1.4)), OBS)
By = basis((0, 1, 0), (1, 0, 0))
for s in (1, -1):
    scythe(M, f'wing{s}', (-.6, -.05, .25 * s), 2.4, .8, -2.6 * s, -.45 * s, .15, By, hook=.5, teeth=5)
    M.add(f'tower{s}', lambda p, s=s: rcone(p, (-2.2, .6, .5 * s), (-2.6, 2.2, .7 * s), .22, .02), OBS)
    for j, (y, z) in enumerate(((0, .55), (.35, .3), (-.35, .3))): engine = M.add(f'eng{s}{j}', lambda p, s=s, y=y, z=z: cyl(p, (-4.15, y, z * s), 'x', .2, .14, .03), BLUE)
    M.add(f'fin{s}', lambda p, s=s: spike(p, (-3.0, .4, .9 * s), (-4.4, 1.3, 1.6 * s), .1), STEEL)
eye(M, 'prow', (4.6, 0, 0), 'x', .22)
def nbpaint(P, N, A, E, idx):
    steel = (A[:, 0] > .15) & (A[:, 0] < .25) & (E[:, 0] < .05); v = panels(P, .55, .3, .4); A[steel, :3] *= (.86 + .28 * v[steel])[:, None]
    marble(P, N, A, E, idx)
M.bake(sys.argv[1], nbpaint)
