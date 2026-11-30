# The Void Lancer, after the owner's painting (tools/art_src/hc/lancer.webp): a long spinal cannon ringed in gold, a heavy rear head
# with its great gold eye, four scythe blades fanning from the head, small blades along the spine.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-3.0, -2.2, -2.2), (4.7, 2.2, 2.2), float(sys.argv[2]) if len(sys.argv) > 2 else .028)
M.add('spine', lambda p: rcone(p, (-.6, 0, 0), (4.3, 0, 0), .26, .12), OBS)
for i, x in enumerate((.4, 1.2, 2.0, 2.8, 3.6)): M.add(f'r{i}', lambda p, x=x: ring(p, (x, 0, 0), 'x', .24 - x * .02, .06, .06), GOLD)
M.add('tip', lambda p: sphere(p, (4.4, 0, 0), .13), CORE)
M.add('head', lambda p: ell(p, (-.9, 0, 0), (.9, .6, .6)), OBS)
eye(M, 'eye', (-1.75, 0, 0), 'x', .55)
M.add('eyeB', lambda p: ring(p, (-1.5, 0, 0), 'x', .7, .1, .08), CHROME)
Bz = basis((0, 0, 1), (1, 0, 0)); By = basis((0, 1, 0), (1, 0, 0))
for s in (1, -1):
    scythe(M, f'bz{s}', (-1.0, 0, 0), 1.4, .85, 2.75 * s, .45 * s, .17, Bz, hook=.5, teeth=4)
    scythe(M, f'by{s}', (-1.0, 0, 0), 1.2, .65, -2.75 * s, -.5 * s, .14, By, hook=.4, mat=OBS)
    for i, x in enumerate((.9, 1.9, 2.9)):
        M.add(f'sb{s}{i}', lambda p, s=s, x=x: spike(p, (x, 0, 0), (x - .7, .5 * s, .3), .07), CHROME)
        M.add(f'sc{s}{i}', lambda p, s=s, x=x: spike(p, (x, 0, 0), (x - .7, -.2, .55 * s), .07), OBS)
M.add('tail', lambda p: spike(p, (-1.6, 0, 0), (-2.9, 0, 0), .25), OBS)
M.bake(sys.argv[1], marble)
