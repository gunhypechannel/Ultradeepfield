# Aurelion, the Eternal Bastion (v897), after the owner's painting (tools/art_src/pn/aur.webp): a living fortress of ivory alloy and
# weathered gold: a cathedral keep tapering to a great spike beneath, two vast curved walls sweeping round it like a pair of horns,
# spires and buttresses, a radiant blue core, halo rings above.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.9, -3.9, -3.9), (3.9, 3.9, 3.9), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
IVORY = mat((.52, .48, .41), .4, .25, v=(.5, .8, 1), a=(.40, .025)); GOLD = mat((.6, .45, .2), .25, 1); BLUE = mat((.6, .85, 1), .2, 0, e=(.35, .7, 1.2)); DARK = mat((.07, .08, .1), .4, .6)
M.add('keep', lambda p: hull(p, [(1.0, 0), (.6, .8), (-.6, .8), (-1.0, 0)], 1.4, -1.2, .2), IVORY)
M.add('spike', lambda p: rcone(p, (0, -1.0, 0), (0, -3.8, 0), .85, .03), IVORY)
M.add('core', lambda p: rcone(p, (.85, .4, 0), (.85, -1.6, 0), .2, .05), BLUE); M.add('rose', lambda p: ring(p, (.95, .55, 0), 'x', .45, .05, .05), BLUE)
for i in range(9):  # the city of spires on the keep
    x = ((i % 3) - 1) * .5; z = ((i // 3) - 1) * .45; h = 1.2 + (1 - abs(x) - abs(z)) * 1.6
    M.add(f'sp{i}', lambda p, x=x, z=z, h=h: rcone(p, (x, 1.3, z), (x, 1.3 + h, z), .16, .01), IVORY if i % 3 else GOLD)
for s in (1, -1):  # the great walls: crescents curving up round it
    pts = arc_pts((0, .3, 0), 2.9, -1.2, 1.25, 12, 'yz' if False else 'xy')
    pts = [(-.2 + .2 * k / 12, y, z * 0 + s * (1.0 + 1.9 * np.cos((k / 12 - .45) * 2.2))) for k, (x, y, z) in enumerate(pts)]
    pts = [(x, y, zz) for (x, y, zz) in pts]
    tube(M, f'wl{s}', pts, .42, .08, IVORY)
    tube(M, f'wg{s}', [(x + .32, y, zz) for (x, y, zz) in pts], .08, .03, GOLD)
    for j in range(4):
        c = pts[2 + j * 2]; M.add(f'tw{s}{j}', lambda p, c=c: rcone(p, c, (c[0], c[1] + .9, c[2]), .14, .01), IVORY)
    for j in range(3):  # buttresses joining wall and keep
        c = pts[3 + j * 3]; M.add(f'bt{s}{j}', lambda p, c=c, s=s: cap(p, (0, c[1] * .6, .7 * s), c, .1), GOLD)
for k in range(3):
    M.add(f'halo{k}', lambda p, k=k: ring(p, (0, 3.2 + k * .25, 0), 'y', .9 + k * .45, .03, .04), GOLD)
for i in range(8):  # floating weapon platforms round it
    a = i / 8 * 2 * np.pi; c = (np.cos(a) * 3.3, -.6 + (i % 3) * .9, np.sin(a) * 3.3)
    M.add(f'fp{i}', lambda p, c=c: rcone(p, (c[0], c[1] + .35, c[2]), (c[0], c[1] - .55, c[2]), .2, .02), IVORY); M.add(f'fg{i}', lambda p, c=c: ring(p, c, 'y', .26, .03, .04), GOLD)
M.bake(sys.argv[1], paint(M))
