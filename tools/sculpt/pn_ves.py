# Vespera, the Veil Empress (v897), after the owner's painting (tools/art_src/pn/ves.webp): a manta the size of a moon, translucent violet
# wings swept back to long trailing points, silver biological armour down its back, a crest of blades on its head, a brilliant
# gravitational heart under the chest, long appendages trailing.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-4.6, -1.8, -4.2), (3.4, 1.8, 4.2), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
WING = mat((.12, .05, .26), .22, .1, e=(.2, .07, .5), v=(.85, .55, 1)); SILV = mat((.28, .27, .34), .3, .95, v=(.7, .45, 1)); HEART = mat((1, .85, 1), .2, 0, e=(.9, .6, 1.2)); EYE = mat((1, .8, 1), .2, 0, e=(.6, .3, .9))
DARKV = mat((.06, .04, .1), .3, .6)
M.add('body', lambda p: ell(p, (0, 0, 0), (2.4, .38, 1.0)), SILV)
M.add('head', lambda p: ell(p, (2.4, .1, 0), (.9, .35, .5)), SILV)
for s in (1, -1):  # the wings: a thin swept plate, thick at the root, a leading edge of silver
    def wing(p, s=s):
        x, y, z = p[..., 0], p[..., 1], p[..., 2] * s
        zz = np.clip(z, 0, 4.2); le = 1.5 - zz * .3 - zz * zz * .1; te = -1.9 - zz * .2 + .35 * np.sin(zz * 2.6) ** 2
        cy = .03 * zz * zz - .02 - .12 * np.sin(zz * 1.3)
        th = .2 * np.clip(1 - zz / 4.2, 0, 1) ** 1.5 + .02
        d = np.maximum(np.maximum(x - le, te - x), np.maximum(z - 4.1 + np.maximum(0, -x - 2.2) * .1, -z))
        return np.maximum(d, np.abs(y - cy) - th) * .8
    M.add(f'w{s}', wing, WING)
    M.add(f'le{s}', lambda p, s=s: tube_d(p, [(1.2, -.02, 0), (.6, .05, 1.1 * s), (-.6, .3, 2.5 * s), (-2.6, .75, 4.0 * s)], .16, .02), SILV)
    for j in range(5):  # ribs through the membrane
        z0 = .7 + j * .7
        M.add(f'rb{s}{j}', lambda p, s=s, z0=z0: cap(p, (.9 - z0 * .55, .03, z0 * s * .6), (-1.3 - z0 * .6, .05 * z0 * z0, z0 * s), .035), SILV)
    horn(M, f'cr{s}', (2.6, .35, .25 * s), (.35, .35, .12 * s), (-.6, .25, .2 * s), .12, SILV, 6)  # head crest
    horn(M, f'ap{s}', (-.4, -.3, .6 * s), (-.5, -.3, .25 * s), (-.6, .05, .1 * s), .1, DARKV, 7)  # trailing appendages
for j in range(6):
    M.add(f'sp{j}', lambda p, j=j: spike(p, (1.4 - j * .6, .35, 0), (1.0 - j * .6, .9 - j * .06, 0), .1), SILV)
M.add('tail', lambda p: tube_d(p, [(-2.4, 0, 0), (-3.3, .1, 0), (-4.0, .3, .1), (-4.5, .55, .2)], .22, .02), SILV)
M.add('heart', lambda p: sphere(p, (1.0, -.38, 0), .34), HEART)
for s in (1, -1):
    for j in range(8):  # spines along the leading edge
        z = .6 + j * .42; x = 1.5 - z * .3 - z * z * .1
        M.add(f'ls{s}{j}', lambda p, x=x, z=z, s=s: spike(p, (x, .03 * z * z, z * s), (x + .25, .03 * z * z + .2, (z + .15) * s), .05), SILV)
M.add('eyeL', lambda p: sphere(p, (2.95, .22, .28), .06), EYE); M.add('eyeR', lambda p: sphere(p, (2.95, .22, -.28), .06), EYE)
for s in (1, -1):
    for j in range(5):  # silver tendrils sweeping back from the trailing edge
        z0 = .9 + j * .75; horn(M, f'td{s}{j}', (-1.2 - z0 * .25, .02 * z0 * z0, z0 * s), (-.5, -.04, .05 * s), (-.3, .1, .6 * s), .09 - j * .008, SILV, 6)
M.bake(sys.argv[1], paint(M))
