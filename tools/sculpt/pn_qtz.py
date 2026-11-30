# Quetzalcoatl, the Radiant Storm / the Abyssal Tempest (v897), after the owner's two paintings (tools/art_src/pn/qtz_r.webp, qtz_f.webp):
# a colossal feathered serpent coiled upward through the storm: armoured scales, a fringe of long feathers down both sides of the body,
# great feathered wings at its shoulders, a dragon's head with open jaws and a swept crest of plumes, lightning round it.
# Radiant: gold scales, turquoise and white feathers. Abyssal (argv[3] == 'f'): blackened bronze, black-violet feathers, crimson light.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-3.6, -3.9, -3.8), (3.9, 3.9, 3.8), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F: SCALE = mat((.14, .08, .04), .3, .9, v=(1, .35, .08), a=(.2, .02)); FEATH = mat((.06, .03, .08), .35, .3, e=(.2, .04, .1), v=(1, .3, .1)); EYE = mat((1, .2, .1), .2, 0, e=(1.3, .1, .05)); BOLT = mat((1, .25, .3), .2, 0, e=(1.0, .15, .35)); BELLY = mat((.25, .12, .08), .3, .7)
else: SCALE = mat((.58, .42, .16), .25, 1, v=(.4, 1, 1), a=(.2, .02)); FEATH = mat((.3, .34, .75), .35, .2, e=(.1, .14, .45), v=(.75, .9, 1)); EYE = mat((.7, .9, 1), .2, 0, e=(.5, .8, 1.2)); BOLT = mat((.7, .85, 1), .2, 0, e=(.45, .65, 1.1)); BELLY = mat((.75, .68, .5), .3, .4)
P = []
for t in np.linspace(0, 1, 30):  # the coil: tail at the bottom, rising in two turns to the neck
    a = t * 3.4 * np.pi; R = 2.0 * (1 - .45 * t); P.append(np.array((np.cos(a) * R * .9, -3.5 + t * 5.2, np.sin(a) * R), f32))
P += [P[-1] + np.array((.45, .5, -P[-1][2] * .4), f32), P[-1] + np.array((1.1, .85, -P[-1][2] * .75), f32)]
n = len(P); rad = lambda i: .07 + .45 * min(1, i / (n * .7))
for i in range(n - 1):
    M.add(f'b{i}', lambda p, a=tuple(P[i]), b=tuple(P[i + 1]), r0=rad(i), r1=rad(i + 1): rcone(p, a, b, r0, r1), SCALE)
for i in range(3, n - 2):  # feathers: a fringe down both sides, plumes along the back
    a = P[i]; tg = P[i + 1] - P[i - 1]; tg /= np.linalg.norm(tg); out = np.array((a[0], 0, a[2])); out /= np.linalg.norm(out) + 1e-6
    side = np.cross(tg, (0, 1, 0)); side /= np.linalg.norm(side) + 1e-6; L = .5 + 1.0 * min(1, i / n * 1.4)
    for sg in (1, -1):
        dd = side * sg * .8 - tg * .6 + np.array((0, -.15, 0))
        M.add(f'f{i}{sg}', lambda p, b=tuple(a + side * sg * rad(i) * .7), d=tuple(dd), L=L: blade_d(p, b, d, L, .14 + L * .06, .03, (0, 1, 0), .15), FEATH)
    if i % 2 == 0: M.add(f'pl{i}', lambda p, b=tuple(a + np.array((0, rad(i) * .8, 0))), d=tuple(-tg * .7 + np.array((0, .7, 0)) + out * .2), L=L * .8: blade_d(p, b, d, L, .12, .03, tuple(out), .2), FEATH)
H = P[-1]; fwd = np.array((1, .05, 0), f32)
M.add('skull', lambda p: ell(p, tuple(H + np.array((.25, .12, 0))), (.55, .3, .32)), SCALE)
M.add('snout', lambda p: rcone(p, tuple(H + np.array((.5, .1, 0))), tuple(H + np.array((1.2, .02, 0))), .24, .1), SCALE)
M.add('jaw', lambda p: rcone(p, tuple(H + np.array((.35, -.12, 0))), tuple(H + np.array((1.05, -.38, 0))), .18, .07), BELLY)
for s in (1, -1):
    M.add(f'ey{s}', lambda p, s=s: sphere(p, tuple(H + np.array((.55, .26, .2 * s))), .065), EYE)
    for j in range(4): M.add(f'th{s}{j}', lambda p, s=s, j=j: spike(p, tuple(H + np.array((.7 + j * .12, -.05, .1 * s))), tuple(H + np.array((.72 + j * .12, -.22, .1 * s))), .03), BELLY)
    horn(M, f'hn{s}', tuple(H + np.array((0, .3, .18 * s))), (-.25, .2, .12 * s), (-.3, -.05, .08 * s), .08, SCALE, 5)
    for j in range(7):  # the crest of plumes, swept back and out
        M.add(f'cr{s}{j}', lambda p, s=s, j=j: blade_d(p, tuple(H + np.array((.1 - j * .06, .25, .1 * s))), (-1, .5 + j * .12, (.25 + j * .12) * s), .9 + j * .12, .14, .03, (0, 0, s), .1), FEATH)
    W0 = P[-7] + np.array((0, .2, 0))
    for j in range(9):  # the wings: fans of long feathers
        ang = j / 8 * 1.5
        d = (-.4 - .5 * np.sin(ang), np.cos(ang) * .9 + .2, s * (.9 + np.sin(ang) * .5))
        M.add(f'w{s}{j}', lambda p, d=d, s=s: blade_d(p, tuple(W0 + np.array((0, 0, .3 * s))), d, 2.4 - abs(j - 3) * .18, .3, .04, (1, 0, 0), .1), FEATH)
M.add('rg', lambda p: ring(p, (0, -.6, 0), 'y', 2.9, .025, .04), BOLT)
rng = np.random.default_rng(5)
for k in range(5):  # lightning
    p0 = np.array([rng.uniform(-2, 2), rng.uniform(-2, 3), rng.uniform(-2, 2)]); pts = [tuple(p0)]
    for j in range(5): p0 = p0 + rng.normal(0, .45, 3); pts.append(tuple(p0))
    tube(M, f'lt{k}', pts, .03, .015, BOLT)
M.bake(sys.argv[1], paint(M))
