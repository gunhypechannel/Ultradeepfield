# The Choir Sovereign, after the owner's paintings (art/hc/b_sovereign.webp, tools/art_src/hc/sovereign.webp): a crown of great scythe
# horns round an eclipse, facing whoever comes for it, a spined body falling away beneath, lesser blades fanning behind.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
M = Model((-2.6, -4.6, -4.8), (2.0, 4.8, 4.8), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
Bx = basis((1, 0, 0), (0, 1, 0))   # facing +x: u = up, v = +z... angle 0 up
M.add('sun', lambda p: sphere(p, (.3, .6, 0), .9), DARK)
M.add('cor', lambda p: ring(p, (.3, .6, 0), 'x', 1.15, .1, .12), GOLD)
M.add('cor2', lambda p: ring(p, (.1, .6, 0), 'x', 1.55, .08, .07), CHROME)
M.add('crown', lambda p: rcone(p, (0, 1.4, 0), (-.2, 4.6, 0), .45, .02), OBS)
for i in range(7):
    a = (i - 3) * .3; M.add(f'cr{i}', lambda p, a=a: spike(p, (0, 2.0, 0), (np.sin(a) * .1, 2.4 + np.cos(a) * 1.6, np.sin(a) * 1.9), .1), GOLD if i % 2 else OBS)
M.add('spine', lambda p: rcone(p, (-.2, -.2, 0), (0, -4.4, 0), .55, .03), OBS); M.add('spineG', lambda p: rcone(p, (.25, -.4, 0), (.08, -3.6, 0), .06, .01), GOLD)
for s in (1, -1):
    a = (lambda x: x * s)
    scythe(M, f'h1{s}', (0, .8, 1.4 * s), 2.3, .9, a(.2), a(np.pi * .95), .2, Bx, hook=.5, teeth=6)          # great horns, up and out, curling down
    scythe(M, f'h2{s}', (-.4, .2, 1.9 * s), 2.6, .6, a(1.2), a(np.pi * 1.05), .14, Bx, hook=.4, mat=CHROME, gold=False)
    scythe(M, f'h3{s}', (-.2, -1.4, .9 * s), 2.0, .5, a(1.5), a(np.pi * .98), .12, Bx, hook=.4, teeth=4)     # lower claws
    for j in range(4):
        M.add(f'b{s}{j}', lambda p, s=s, j=j: spike(p, (-.3, -.2 - j * .6, .4 * s), (-1.6, .6 - j * .9, (2.2 + j * .3) * s), .14), OBS)
M.bake(sys.argv[1], marble)
