# The Eclipse Gate, after the owner's paintings (art/hc/c_gate.webp, tools/art_src/hc/gate_scene.webp): a vast ring of black glass,
# gold within, crescent blades round its rim, spines reaching inward. (The hole through it is drawn by the game.)
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-2.4, -11.6, -11.6), (2.4, 11.6, 11.6), float(sys.argv[2]) if len(sys.argv) > 2 else .07)
M.add('ring', lambda p: ring(p, (0, 0, 0), 'x', 9.0, .9, .8), OBS)
M.add('in', lambda p: ring(p, (0, 0, 0), 'x', 8.05, .5, .14), GOLD)
M.add('out', lambda p: ring(p, (0, 0, 0), 'x', 9.85, .35, .12), CHROME)
Bx = basis((1, 0, 0), (0, 1, 0))
for i in range(6):
    a0 = i * np.pi / 3 + .15; scythe(M, f'bl{i}', (0, 0, 0), 10.3, 1.0, a0, a0 + .85, .3, Bx, hook=.5, teeth=4)
for i in range(18):
    a = i / 18 * 2 * np.pi; c, s = np.cos(a), np.sin(a)
    M.add(f'sp{i}', lambda p, c=c, s=s: spike(p, (0, 8.3 * c, 8.3 * s), (0, 7.1 * c, 7.1 * s), .16), CHROME if i % 2 else OBS)
for s in (1, -1): M.add(f'pyl{s}', lambda p, s=s: spike(p, (0, -9.4, 1.5 * s), (0, -11.4, 2.8 * s), .5), OBS)
M.bake(sys.argv[1], marble)
