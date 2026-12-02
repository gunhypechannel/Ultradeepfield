# Quetzalcoatl, the Radiant Storm / the Abyssal Tempest (v897; rebuilt in v960 after the owner's two paintings tools/art_src/pn/qtz_r.webp,
# qtz_f.webp, as they stand): a colossal serpent-dragon rising through the storm in great S-curves facing the viewer: a body of silver
# scale bands with a ridge of spines, fringes of crystal feathers standing out along both edges, great crystalline feather-wings fanned
# left and right from its shoulders, a dragon's head with open fanged jaws and a crest of crystal plumes, an orb of energy held in its
# coils, arcs of light behind it. Radiant: silver scales, violet-blue crystal feathers, cyan light. Abyssal (argv[3] == 'f'): darkened
# steel, feathers of molten orange, violet fire, broken bronze gear-rings and crystal shards floating round it. Smooth surfaces; its
# light drawn per pixel (p950) and its edges crisp (p958).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-4.6, -4.4, -2.2), (4.8, 4.6, 2.2), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
if F:
    SCALE = mat((.16, .15, .16), .28, .9); FEATH = mat((.8, .3, .06), .3, .1, e=(.26, .07, .012)); FEATH2 = mat((.4, .18, .7), .3, .1, e=(.12, .04, .24))
    EYE = mat((1, .5, .1), .2, 0, e=(1.6, .5, .05)); BOLT = mat((.6, .4, 1), .2, 0, e=(.7, .45, 1.4)); BELLY = mat((.3, .26, .24), .3, .8); TRIM = mat((.5, .32, .14), .25, 1)
else:
    SCALE = mat((.3, .33, .38), .25, .95); FEATH = mat((.1, .13, .42), .3, .1, e=(.015, .02, .09)); FEATH2 = mat((.06, .26, .42), .3, .1, e=(.006, .05, .1))
    EYE = mat((.7, .95, 1), .2, 0, e=(.6, 1.1, 1.6)); BOLT = mat((.6, .85, 1), .2, 0, e=(.5, .8, 1.5)); BELLY = mat((.6, .62, .68), .3, .8); TRIM = mat((.55, .5, .6), .22, 1)
# --- the body: great S-curves rising, facing the viewer (x across, y up, a little depth in z)
P = []
for t in np.linspace(0, 1, 30):
    a = t * 2.6 * np.pi; A = 2.5 * (1 - .35 * t); P.append(np.array((np.sin(a) * A - .3 * t, -3.9 + t * 6.6, .7 * np.cos(a) * (1 - .4 * t)), f32))
P += [P[-1] + np.array((.5, .55, -P[-1][2] * .4), f32), P[-1] + np.array((1.15, .7, -P[-1][2] * .8), f32)]
n = len(P); rad = lambda i: .08 + .5 * min(1, i / (n * .62))
def seg(i):  # a body segment with a ring of scale plate at its joint (a crisp ridge)
    a = P[i]; b = P[i + 1]; r0 = rad(i); r1 = rad(i + 1); d = (b - a) / np.linalg.norm(b - a)
    def f(p):
        body = rcone(p, tuple(a), tuple(b), r0, r1); q = p - a; t = q @ d; rr = np.linalg.norm(q - t[..., None] * d, axis=-1)
        band = np.maximum(rr - r0 * 1.1, np.abs(t - .08) - .07)
        return np.minimum(body, band)
    return f
for i in range(n - 1): M.add(f'b{i}', seg(i), SCALE)
for i in range(3, n - 2):  # fringes of crystal feathers standing out along both edges (in the picture's plane), spines on the ridge
    a = P[i]; tg = P[i + 1] - P[i - 1]; tg /= np.linalg.norm(tg); side = np.cross(tg, (0, 0, 1)); side /= np.linalg.norm(side) + 1e-6; L = .6 + 1.2 * min(1, i / n * 1.3)
    for sg in (1, -1):
        dd = side * sg * .85 - tg * .55
        M.add(f'f{i}{sg}', lambda p, b=tuple(a + side * sg * rad(i) * .75), d=tuple(dd), L=L, i=i: blade_d(p, b, d, L, .13 + L * .07, .03, (0, 0, 1), .2), FEATH if (i + (sg > 0)) % 2 else FEATH2)
    if i % 2 == 0: M.add(f'pl{i}', lambda p, b=tuple(a + np.array((0, 0, rad(i) * .85))), d=tuple(-tg * .5 + np.array((0, 0, .8))), L=.35 + rad(i): spike(p, b, tuple(np.array(b) + np.array(d) * L), .06), TRIM)
H = P[-1]
# --- the head: long skull, open fanged jaws, a crest of crystal plumes swept back, horns
M.add('skull', lambda p: smin(ell(p, tuple(H + np.array((.3, .12, 0))), (.62, .32, .34)), ell(p, tuple(H + np.array((-.1, .2, 0))), (.4, .3, .36)), .15), SCALE)
M.add('snout', lambda p: rcone(p, tuple(H + np.array((.55, .12, 0))), tuple(H + np.array((1.35, .02, 0))), .26, .1), SCALE)
M.add('jaw', lambda p: rcone(p, tuple(H + np.array((.35, -.12, 0))), tuple(H + np.array((1.2, -.5, 0))), .19, .07), BELLY)
for s in (1, -1):
    M.add(f'ey{s}', lambda p, s=s: ell(p, tuple(H + np.array((.62, .28, .22 * s))), (.1, .05, .05)), EYE)
    for j in range(5): M.add(f'th{s}{j}', lambda p, s=s, j=j: spike(p, tuple(H + np.array((.72 + j * .13, -.02, .1 * s))), tuple(H + np.array((.74 + j * .13, -.25, .1 * s))), .035), BELLY)
    horn(M, f'hn{s}', tuple(H + np.array((0, .35, .2 * s))), (-.3, .25, .1 * s), (-.35, -.05, .06 * s), .09, TRIM, 6)
    for j in range(9):  # the crest of crystal plumes, swept back and up
        M.add(f'cr{s}{j}', lambda p, s=s, j=j: blade_d(p, tuple(H + np.array((.15 - j * .07, .28, .08 * s))), (-1, .45 + j * .14, (.12 + j * .05) * s), 1.0 + j * .14, .16, .03, (0, 0, s), .15), FEATH2 if j % 2 else FEATH)
# --- the wings: great fans of crystal feathers spread left and right from the shoulders
W0 = P[-7] + np.array((0, .2, 0))
for s in (1, -1):
    for j in range(9):
        ang = j / 8 * 1.5; d = (s * (.95 + np.sin(ang) * .4), np.cos(ang) * 1.0 + .1, -.15)
        M.add(f'w{s}{j}', lambda p, d=d, s=s, j=j: blade_d(p, tuple(W0 + np.array((.3 * s, 0, 0))), d, 3.0 - abs(j - 3) * .2, .38, .04, (0, 0, 1), .15), FEATH if j % 2 else FEATH2)
# --- the orb held in its coils, arcs of light behind
M.add('orb', lambda p: sphere(p, (.35, .55, .9), .45), BOLT)
M.add('rg', lambda p: np.maximum(torus(p, (0, .9, -1.3), 'z', 3.4, .05), -(np.sin(np.arctan2(p[..., 1] - .9, p[..., 0]) * 3) - .2)), BOLT)
M.add('rg2', lambda p: np.maximum(torus(p, (0, 1.8, -1.0), 'z', 2.2, .035), -(np.sin(np.arctan2(p[..., 1] - 1.8, p[..., 0]) * 2 + 1) - .3)), BOLT)
if F:  # broken bronze gear-rings and crystal shards floating round it
    def gear(c, R, w, gaps, seed):
        def f(p):
            q = p - np.array(c); r = np.sqrt(q[..., 0] ** 2 + q[..., 1] ** 2); an = np.arctan2(q[..., 1], q[..., 0]); teeth = .06 * (np.sin(an * 40) > 0)
            return np.maximum(np.maximum(np.abs(r - R) - w - teeth, np.abs(q[..., 2]) - .1), -(np.sin(an * gaps + seed) - .4) * .3)
        return f
    M.add('gr0', gear((-2.4, 2.6, -1.4), 1.4, .14, 2, .5), TRIM); M.add('gr1', gear((2.6, .2, -1.6), 1.0, .1, 3, 2.), TRIM)
    rng = np.random.default_rng(9)
    for k in range(7):
        c = np.array((rng.uniform(-4.2, 4.4), rng.uniform(-3.8, 3.6), rng.uniform(-1.5, 1.0))); L = rng.uniform(.5, .9)
        M.add(f'sd{k}', lambda p, c=tuple(c), L=L: rcone(p, (c[0], c[1] + L / 2, c[2]), (c[0], c[1] - L / 2, c[2]), L * .22, .01), FEATH2)
M.bake(sys.argv[1], paint(M))
