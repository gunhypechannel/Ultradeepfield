# The Null Spire, after the owner's paintings (art/hc/c_spire.webp, s_spires.webp): a cathedral of black glass the height of a moon, one
# great spike in a ring of lesser spires, buttresses of scythe blades, a crown of horns round a gold heart, a jagged base. (Its turning
# halos are added by the game.)
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-3.6, -.2, -3.6), (3.6, 10.2, 3.6), float(sys.argv[2]) if len(sys.argv) > 2 else .035)
M.add('main', lambda p: rcone(p, (0, 0, 0), (0, 10.0, 0), .7, .02), OBS)
M.add('mainG', lambda p: rcone(p, (0, 1.0, 0), (0, 8.5, 0), .08, .01) - .0, GOLD)
M.add('collar', lambda p: rcone(p, (0, 0, 0), (0, 1.8, 0), 1.05, .55), CHROME)
for i in range(6):
    a = i / 6 * 2 * np.pi + .26; h = 4.6 + (i % 3) * 1.2; x, z = np.cos(a) * 1.0, np.sin(a) * 1.0
    M.add(f's{i}', lambda p, x=x, z=z, h=h: rcone(p, (x, 0, z), (x * 1.25, h, z * 1.25), .32, .02), BONE if i % 2 else OBS)
for i in range(10):
    a = i / 10 * 2 * np.pi; h = 2.0 + (i * .37) % 1.8; x, z = np.cos(a) * 1.9, np.sin(a) * 1.9
    M.add(f't{i}', lambda p, x=x, z=z, h=h: rcone(p, (x, 0, z), (x * 1.3, h, z * 1.3), .2, .01), OBS if i % 3 else CHROME)
for i in range(6):
    a = i / 6 * 2 * np.pi; n = (-np.sin(a), 0, np.cos(a)); B = basis(n, (0, 1, 0))   # u = up, outward = -v (as the Cantor's legs)
    scythe(M, f'b{i}', (np.cos(a) * .9, 2.6, np.sin(a) * .9), 2.4, .42, -.25, -(np.pi * .62), .1, B, hook=.3, teeth=4)
for i in range(5):
    a = i / 5 * 2 * np.pi + .4; x, z = np.cos(a) * .4, np.sin(a) * .4
    M.add(f'h{i}', lambda p, x=x, z=z, a=a: spike(p, (x, 6.4, z), (np.cos(a) * 1.3, 7.9, np.sin(a) * 1.3), .1), CHROME)
M.add('heart', lambda p: sphere(p, (0, 6.6, 0), .32), CORE)
M.add('heartR', lambda p: ring(p, (0, 6.6, 0), 'y', .55, .07, .07), GOLD)
for i in range(9):
    a = i / 9 * 2 * np.pi + .2; d = 2.7 + (i % 3) * .3
    M.add(f'g{i}', lambda p, a=a, d=d: spike(p, (np.cos(a) * 1.4, .05, np.sin(a) * 1.4), (np.cos(a) * d, .5 + (i % 2) * .4, np.sin(a) * d), .28), OBS)
M.bake(sys.argv[1], marble)
