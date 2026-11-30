# The Pale Cantor, after the owner's painting (art/hc/b_cantor.webp): a pale crown of blades over a gold heart, eight long scythe legs
# sweeping down round it like a spider's, a crown of spikes fanning from its head.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-2.8, -2.4, -2.8), (2.8, 3.6, 2.8), float(sys.argv[2]) if len(sys.argv) > 2 else .03)
M.add('body', lambda p: rcone(p, (0, -1.9, 0), (0, 2.0, 0), .08, .42), BONE)
M.add('top', lambda p: spike(p, (0, 1.6, 0), (0, 3.4, 0), .3), CHROME)
M.add('heart', lambda p: sphere(p, (0, .4, 0), .36), CORE)
M.add('heartR', lambda p: ring(p, (0, .4, 0), 'y', .5, .08, .07), GOLD)
for i in range(9):
    a = (i - 4) * .26
    M.add(f'cr{i}', lambda p, a=a, i=i: spike(p, (0, 1.9, 0), (np.sin(a) * 1.3, 2.1 + np.cos(a) * 1.2 - abs(i - 4) * .08, np.sin(a) * .2), .07), GOLD if i % 2 else BONE)
for i in range(8):
    f = i / 8 * 2 * np.pi + .2; n = (-np.sin(f), 0, np.cos(f)); B = basis(n, (0, 1, 0))
    scythe(M, f'leg{i}', (0, .7, 0), 2.1, .42, -.35, -(np.pi - .12), .1, B, hook=.35, teeth=4, mat=BONE if i % 2 else OBS, gold=i % 2 == 0)
M.bake(sys.argv[1], marble)
