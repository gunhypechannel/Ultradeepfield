# Nexaris, the Worldroot (v897), after the owner's painting (tools/art_src/pn/nex.webp): a living-metal tree with a world in its roots:
# roots of dark metal wrapped round a planet, a twisting trunk, a green heart burning in it, and a canopy of branches lit with green
# channels and hanging bulbs.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.6, -3.7, -3.6), (3.6, 3.7, 3.6), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
ROOT = mat((.2, .22, .18), .35, .85, v=(.35, 1, .45)); PLANET = mat((.07, .08, .09), .8, .1, v=(.3, .9, .5)); HEART = mat((.2, .7, .25), .2, 0, e=(.06, .42, .1)); BULB = mat((.3, .8, .35), .3, 0, e=(.12, .6, .18))
LEAF = mat((.04, .12, .05), .6, .2, e=(.03, .28, .07), v=(.3, 1, .4))
M.add('planet', lambda p: sphere(p, (0, -2.2, 0), 1.45) - noise3(p, 2, 9) * .05, PLANET)
rng = np.random.default_rng(3)
for i in range(9):  # roots wrapping the world
    a0 = i / 9 * 2 * np.pi; pts = []
    for t in np.linspace(0, 1, 9):
        a = a0 + t * 1.6; el = .6 - t * 2.1; R = 1.55
        pts.append((np.cos(a) * np.cos(el) * R, -2.2 + np.sin(el) * R, np.sin(a) * np.cos(el) * R))
    pts = [(0, -.4, 0)] + pts
    tube(M, f'rt{i}', pts, .22, .03, ROOT)
def trunk(p):
    y = p[..., 1]; tw = y * .6; q = np.stack([p[..., 0] * np.cos(tw) - p[..., 2] * np.sin(tw), y, p[..., 0] * np.sin(tw) + p[..., 2] * np.cos(tw)], -1)
    d = None
    for k in range(4):
        a = k * np.pi / 2; c = np.stack([np.cos(a) * .18 + 0 * y, y, np.sin(a) * .18 + 0 * y], -1)
        e = np.sqrt((q[..., 0] - c[..., 0]) ** 2 + (q[..., 2] - c[..., 2]) ** 2) - (.32 - .06 * np.clip(y, -1, 2))
        d = e if d is None else smin(d, e, .1)
    return np.maximum(d, np.maximum(-1.0 - y, y - 2.0))
M.add('trunk', trunk, ROOT)
M.add('heart', lambda p: sphere(p, (0, .7, 0), .66), HEART)
M.add('cage', lambda p: ring(p, (0, .7, 0), 'y', .7, .08, .06), ROOT); M.add('cage2', lambda p: ring(p, (0, .7, 0), 'x', .7, .06, .05), ROOT)
for i in range(16):  # the canopy
    a = i / 16 * 2 * np.pi + .3; up = .6 + (i % 3) * .25; L = 1.9 + (i % 4) * .35
    pts = [(0, 1.6 + (i % 3) * .15, 0)]; p0 = np.array(pts[0]); d = np.array([np.cos(a) * .5, up * .5, np.sin(a) * .5])
    for j in range(5):
        p0 = p0 + d * L / 4; d = d * .8 + np.array([np.cos(a) * .1, -.12, np.sin(a) * .1]); pts.append(tuple(p0))
    tube(M, f'br{i}', pts, .14, .03, ROOT)
    tip = np.array(pts[-1])
    M.add(f'lf{i}', lambda p, c=tuple(tip + np.array([0, .25, 0])): ell(p, c, (.42, .16, .42)) - noise3(p, 5, i) * .07, LEAF)
    M.add(f'bb{i}', lambda p, c=tuple(np.array(pts[3]) + np.array([0, -.45, 0])): ell(p, c, (.09, .18, .09)), BULB)
    M.add(f'bs{i}', lambda p, a=tuple(pts[3]), b=tuple(np.array(pts[3]) + np.array([0, -.3, 0])): cap(p, a, b, .015), ROOT)
for i in range(16):  # twigs off every branch, drooping, each with a lit tip
    a = i / 16 * 2 * np.pi + .5; b = np.array([np.cos(a) * 1.0, 2.3 + (i % 3) * .2, np.sin(a) * 1.0])
    tube(M, f'tw{i}', [tuple(b), tuple(b + np.array([np.cos(a) * .5, .2, np.sin(a) * .5])), tuple(b + np.array([np.cos(a) * .9, -.2, np.sin(a) * .9])), tuple(b + np.array([np.cos(a) * 1.1, -.8, np.sin(a) * 1.1]))], .06, .015, ROOT)
    M.add(f'tb{i}', lambda p, c=tuple(b + np.array([np.cos(a) * 1.1, -.9, np.sin(a) * 1.1])): ell(p, c, (.07, .15, .07)), BULB)
M.bake(sys.argv[1], paint(M))
