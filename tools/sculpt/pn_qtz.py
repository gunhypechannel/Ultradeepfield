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
M = Model((-4.6, -4.4, -3.2), (5.0, 6.0, 2.4), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
if F:
    SCALE = mat((.16, .15, .16), .28, .9); FEATH = mat((.8, .3, .06), .3, .1, e=(.26, .07, .012)); FEATH2 = mat((.4, .18, .7), .3, .1, e=(.12, .04, .24))
    MOUTH = mat((.6, .3, 1), .2, 0, e=(.35, .15, .6)); EYE = mat((1, .5, .1), .2, 0, e=(1.6, .5, .05)); BOLT = mat((.6, .4, 1), .2, 0, e=(.7, .45, 1.4)); BELLY = mat((.3, .26, .24), .3, .8); TRIM = mat((.5, .32, .14), .25, 1)
else:
    SCALE = mat((.3, .33, .38), .25, .95); FEATH = mat((.1, .13, .42), .3, .1, e=(.015, .02, .09)); FEATH2 = mat((.06, .26, .42), .3, .1, e=(.006, .05, .1))
    MOUTH = mat((.6, .85, 1), .2, 0, e=(.2, .4, .7)); EYE = mat((.7, .95, 1), .2, 0, e=(.6, 1.1, 1.6)); BOLT = mat((.6, .85, 1), .2, 0, e=(.5, .8, 1.5)); BELLY = mat((.6, .62, .68), .3, .8); TRIM = mat((.55, .5, .6), .22, 1)
# --- the body: great S-curves rising, facing the viewer (x across, y up, a little depth in z)
P = []
for t in np.linspace(0, 1, 30):
    a = t * 3.0 * np.pi; A = 2.6 * (1 - .2 * t); P.append(np.array((-np.sin(a) * A - .3 * t, -3.9 + t * 6.6, 1.5 * np.cos(a) * (1 - .4 * t)), f32))   # v1007 rounder: the bends loop out in depth too (was .7); v965 a fuller S: three bends, the head rising at the top right
P += [P[-1] + np.array((.5, .55, -P[-1][2] * .4), f32), P[-1] + np.array((1.15, .7, -P[-1][2] * .8), f32)]
n = len(P); rad = lambda i: .08 + .5 * min(1, i / (n * .62))
def seg(i):  # a body segment with a ring of scale plate at its joint (a crisp ridge)
    a = P[i]; b = P[i + 1]; r0 = rad(i); r1 = rad(i + 1); d = (b - a) / np.linalg.norm(b - a)
    def f(p):
        body = rcone(p, tuple(a), tuple(b), r0, r1); q = p - a; t = q @ d; rr = np.linalg.norm(q - t[..., None] * d, axis=-1)
        return body
    return f
for i in range(n - 1): M.add(f'b{i}', seg(i), SCALE)
# v965 scales, as painted: rows of overlapping leaf-shaped plates along its length, each lying back toward the tail, a gold edge showing
# under every one (the old ring bands read as a segmented tube)
def plates(i, edge):
    a = P[i]; b = P[i + 1]; tg = (b - a) / np.linalg.norm(b - a); sl = np.linalg.norm(b - a); side = np.cross(tg, (0, 0, 1)); side /= np.linalg.norm(side) + 1e-6
    fr = np.cross(side, tg); fr = fr if fr[2] >= 0 else -fr; r = rad(i); L = []
    for row in (0, .5):
        c = a + (b - a) * row
        for m in range(7):
            th = -1.65 + (m + row) * .55; nn = fr * np.cos(th) + side * np.sin(th); base = c + nn * r * (.9 if not edge else .87) + tg * sl * .35
            L.append((tuple(base), tuple(-tg * .95 + nn * .28), sl * (1.0 if not edge else 1.06), r * (.4 if not edge else .45), .035 if not edge else .02, tuple(nn)))
    def f(p):
        d = None
        for (bs, dd, ll, ww, tt, uu) in L:
            e = blade_d(p, bs, dd, ll, ww, tt, uu, -.04); d = e if d is None else np.minimum(d, e)
        return d
    return f
for i in range(1, n - 2): M.add(f'sc{i}', plates(i, 0), SCALE); M.add(f'sg{i}', plates(i, 1), TRIM)
for i in range(3, n - 2):  # fringes of crystal feathers standing out along both edges (in the picture's plane), spines on the ridge
    a = P[i]; tg = P[i + 1] - P[i - 1]; tg /= np.linalg.norm(tg); side = np.cross(tg, (0, 0, 1)); side /= np.linalg.norm(side) + 1e-6; L = .6 + 1.2 * min(1, i / n * 1.3)
    for sg in (1, -1):
        dd = side * sg * .85 - tg * .55
        M.add(f'f{i}{sg}', lambda p, b=tuple(a + side * sg * rad(i) * .75), d=tuple(dd), L=L, i=i: blade_d(p, b, d, L, .13 + L * .07, .03, (0, 0, 1), .2), FEATH if (i + (sg > 0)) % 2 else FEATH2)
    if i % 2 == 0: M.add(f'pl{i}', lambda p, b=tuple(a + np.array((0, 0, rad(i) * .85))), d=tuple(-tg * .5 + np.array((0, 0, .8))), L=.35 + rad(i): spike(p, b, tuple(np.array(b) + np.array(d) * L), .06), TRIM)
H = P[-1]
# --- the head (v963, after the paintings' profile): a long wedge of a skull, a muzzle tapering to a hooked nose with flared nostrils, a
# heavy brow over slanted burning eyes, jaws open on rows of fangs (the front pair long) with light in the throat, swept-back horns,
# cheek frills, and a mane of crystal spikes fanning back from the crown and down the nape
hv = lambda *v: tuple(H + np.array(v))
HEAD0 = len(M.parts)   # v963 the head is built at its old size, then grown by HS about the neck (the paintings give it a bigger head)
def muzzle(p):
    q = p - H; x = q[..., 0]; t = np.clip((x - .2) / 1.25, 0, 1)
    return np.maximum(ell(p, hv(.75, .12, 0), (.78, .23, .3)), np.abs(q[..., 2]) - (.3 - .17 * t)) * .9
M.add('skull', lambda p: smin(smin(ell(p, hv(-.02, .2, 0), (.52, .38, .4)), muzzle(p), .14), ell(p, hv(.3, .32, 0), (.32, .14, .28)), .1), SCALE)
M.add('snout', lambda p: np.minimum(blade_d(p, hv(.1, .4, 0), (1, -.22, 0), 1.35, .08, .07, (0, 1, 0), .05), np.minimum(sphere(p, hv(1.42, .14, .1), .07), sphere(p, hv(1.42, .14, -.1), .07))), TRIM)   # the nose ridge and nostrils
M.add('jaw', lambda p: np.maximum(smin(rcone(p, hv(.12, -.08, 0), hv(1.12, -.72, 0), .2, .08), ell(p, hv(.15, -.05, 0), (.3, .2, .3)), .1), np.abs((p - H)[..., 2]) - .27), BELLY)
M.add('mo', lambda p: ell(p, hv(.5, -.2, 0), (.38, .1, .15)), MOUTH)                     # the light in its throat
for s in (1, -1):
    M.add(f'ey{s}', lambda p, s=s: ell(p, hv(.44, .3, .3 * s), (.16, .055, .07)), EYE)
    M.add(f'br{s}', lambda p, s=s: blade_d(p, hv(.62, .4, .2 * s), (-1, .32, .32 * s), .95, .12, .05, (0, 1, 0), -.1), TRIM)       # the brow, swept back
    for j in range(7):
        L = .1 + (.24 if j == 6 else .03 * j); x = .42 + j * .15
        M.add(f'th{s}{j}', lambda p, s=s, x=x, L=L: spike(p, hv(x, .0, .17 * s * (1 - (x - .4) * .45)), hv(x + .02, -L, .17 * s * (1 - (x - .4) * .45)), .035 + L * .08), BELLY)
        M.add(f'jt{s}{j}', lambda p, s=s, j=j: spike(p, hv(.3 + j * .13, -.13 - j * .085, .15 * s * (1 - j * .08)), hv(.32 + j * .13, -.0 - j * .085 + (.12 if j == 6 else 0), .15 * s * (1 - j * .08)), .03), BELLY)
    horn(M, f'hn{s}', hv(-.05, .4, .24 * s), (-.33, .28, .12 * s), (-.42, .02, .05 * s), .11, TRIM, 7)
    for j in range(3):  # cheek frills off the jaw hinge
        M.add(f'ck{s}{j}', lambda p, s=s, j=j: blade_d(p, hv(-.05, -.05 - j * .1, .3 * s), (-1, -.15 - j * .25, (.45 + j * .1) * s), .7 - j * .12, .1, .03, (0, 0, s), .1), FEATH if j % 2 else FEATH2)
    for j in range(13):  # the mane: crystal spikes fanning from straight up, back, to down the nape
        a = .25 + j / 12 * 1.75; d = (-np.sin(a), np.cos(a), (.18 + .2 * (j % 3)) * s); b = hv(-.1 - j * .06, .38 - j * .045, (.12 + .04 * (j % 3)) * s)
        M.add(f'cr{s}{j}', lambda p, s=s, j=j, d=d, b=b: blade_d(p, b, d, 1.05 + .35 * np.sin(np.pi * j / 12), .14, .035, (0, 0, s), .12), FEATH2 if j % 2 else FEATH)
# v1020 the face remastered (owner: "remaster Quetzalcoatl face and refine it even more"): deep sockets with a burning slit-pupil eye and a
# white-hot core, a heavy brow ridge and cheekbones, scale plates down the muzzle, glowing nostrils, a second row of fangs above and below,
# a forked tongue, and a pair of long swept-back horns over the mane
DARK = mat((.015, .015, .03), .45, .2); EYEC = mat((1, 1, 1), .1, 0, e=((2.4, 1.3, .4) if F else (1.6, 2.2, 2.8)))
TONGUE = mat((.35, .06, .4), .35, 0, e=(.1, .01, .14)) if F else mat((.5, .12, .3), .35, 0, e=(.12, .02, .07))
def slant(c, r, a):   # an ellipsoid tipped by a about z (the eye's almond, rising toward the back of the head)
    ca, sa = np.cos(a), np.sin(a)
    def f(p):
        q = p - np.array(c, f32); x = q[..., 0] * ca + q[..., 1] * sa; y = -q[..., 0] * sa + q[..., 1] * ca
        return ell(np.stack([x, y, q[..., 2]], -1), (0, 0, 0), r)
    return f
for s in (1, -1):
    M.add(f'fcs{s}', slant(hv(.43, .3, .27 * s), (.24, .1, .085), -.22), DARK, .02)                                  # the socket, dark round the eye
    M.add(f'fce{s}', slant(hv(.45, .3, .3 * s), (.17, .058, .055), -.22), EYE)                                      # the eye: a slanted almond
    M.add(f'fcc{s}', lambda p, s=s: ell(p, hv(.47, .3, .345 * s), (.04, .04, .02)), EYEC)                            # its white-hot core
    M.add(f'fcu{s}', lambda p, s=s: ell(p, hv(.47, .3, .356 * s), (.016, .056, .014)), DARK)                         # the slit pupil
    M.add(f'fcb{s}', slant(hv(.4, .4, .25 * s), (.28, .05, .085), -.18), SCALE, .06)                                # the brow ridge, grown out of the skull
    M.add(f'fck{s}', slant(hv(.2, .09, .28 * s), (.26, .065, .065), .12), SCALE, .06)                               # the cheekbone
    M.add(f'fcn{s}', lambda p, s=s: sphere(p, hv(1.4, .16, .1 * s), .035), MOUTH)                                      # a glowing nostril
    for j in range(5):   # a second, shorter row of fangs inside the first
        x = .5 + j * .15; L = .06 + .015 * j
        M.add(f'fct{s}{j}', lambda p, s=s, x=x, L=L: spike(p, hv(x, .01, .1 * s * (1 - (x - .4) * .45)), hv(x + .015, -L, .1 * s * (1 - (x - .4) * .45)), .028), BELLY)
    for j in range(3):
        M.add(f'jt{s}{j + 7}', lambda p, s=s, j=j: spike(p, hv(.4 + j * .16, -.17 - j * .1, .09 * s), hv(.41 + j * .16, -.07 - j * .1, .09 * s), .024), BELLY)
    horn(M, f'hn{s}8', hv(-.12, .46, .2 * s), (-.12, .2, .1 * s), (-.3, -.04, .03 * s), .085, TRIM, 9)                   # the long swept horns
for j in range(5):   # scale plates down the ridge of the muzzle
    M.add(f'fcp{j}', lambda p, j=j: ell(p, hv(.55 + j * .17, .37 - .05 * j, 0), (.11, .03, .13 * (1 - j * .12))), TRIM, .03)
M.add('jxt', lambda p: np.minimum(tube_d(p, [hv(.12, -.1, 0), hv(.5, -.17, 0), hv(.85, -.26, 0)], .07, .03),
                                  np.minimum(rcone(p, hv(.85, -.26, 0), hv(1.0, -.27, .07), .03, .006), rcone(p, hv(.85, -.26, 0), hv(1.0, -.27, -.07), .03, .006))), TONGUE)   # the forked tongue
HS = 1.4
for i in range(HEAD0, len(M.parts)):
    nm, fn, mt, kk = M.parts[i]; M.parts[i] = (nm, (lambda fn: lambda p: fn(H + (p - H) / HS) * HS)(fn), mt, kk)
# --- the wings (v963 set behind the body, so they never pass through its neck or coils as they beat): great fans of crystal feathers spread
# left and right from the shoulders, each on an arm of scale reaching back from the spine
W0 = P[-7] + np.array((0, .2, 0)); WZ = -.95
for s in (1, -1):
    M.add(f'wa{s}', lambda p, s=s: rcone(p, tuple(W0 + np.array((0, 0, -.1))), tuple(W0 + np.array((.3 * s, 0, WZ))), .3, .17), SCALE)
    for j in range(9):
        ang = j / 8 * 1.5; d = (s * (.95 + np.sin(ang) * .4), np.cos(ang) * 1.0 + .1, -.38)
        M.add(f'w{s}{j}', lambda p, d=d, s=s, j=j: blade_d(p, tuple(W0 + np.array((.3 * s, 0, WZ))), d, 3.0 - abs(j - 3) * .2, .38, .04, (0, 0, 1), .15), FEATH if j % 2 else FEATH2)
        # v965 three tiers, as painted: shorter secondaries over the primaries, and silver coverts at the root
        dn = np.array(d) / np.linalg.norm(d); r2 = W0 + np.array((.3 * s, 0, WZ)) + dn * .25 + np.array((0, 0, .07))
        M.add(f'w{s}{j}b', lambda p, d=d, r2=tuple(r2), j=j: blade_d(p, r2, d, (3.0 - abs(j - 3) * .2) * .62, .32, .035, (0, 0, 1), .12), FEATH2 if j % 2 else FEATH)
        M.add(f'w{s}{j}c', lambda p, d=d, r2=tuple(r2 + np.array((0, 0, .06))), j=j: blade_d(p, r2, d, (3.0 - abs(j - 3) * .2) * .3, .24, .04, (0, 0, 1), .08), TRIM)
# --- the orb held in its coils, arcs of light behind
def gear(c, R, w, gaps, seed):
    def f(p):
        q = p - np.array(c); r = np.sqrt(q[..., 0] ** 2 + q[..., 1] ** 2); an = np.arctan2(q[..., 1], q[..., 0]); teeth = .06 * (np.sin(an * 40) > 0)
        return np.maximum(np.maximum(np.abs(r - R) - w - teeth, np.abs(q[..., 2]) - .1), -(np.sin(an * gaps + seed) - .4) * .3)
    return f
OC = (-.9, 1.6, .35)   # v965 the orb sits in the upper bend of its coils
if not F:  # the Radiant Storm holds a spiral galaxy: a blazing core, three arms of light winding out, a fine silver ring
    def galaxy(p):
        d = sphere(p, OC, .26)
        for k in range(3):
            pts = [(OC[0] + np.cos(ph + k * 2.094) * .16 * np.exp(.5 * ph), OC[1] + np.sin(ph + k * 2.094) * .16 * np.exp(.5 * ph), OC[2] + .02) for ph in np.linspace(0, 3.0, 9)]
            d = np.minimum(d, tube_d(p, pts, .06, .012))
        return d
    M.add('orb', galaxy, BOLT); M.add('orbR', lambda p: torus(p, OC, 'z', .82, .025), TRIM)
else:  # the Abyssal Tempest holds a void eye: a black sphere with a violet iris and slit, in a broken bronze gear
    M.add('orb', lambda p: sphere(p, OC, .34), mat((.02, .0, .03), .2, .3, e=(.03, .0, .06)))
    M.add('orbI', lambda p: np.minimum(torus(p, (OC[0], OC[1], OC[2] + .26), 'z', .2, .035), ell(p, (OC[0], OC[1], OC[2] + .3), (.03, .17, .03))), BOLT)
    M.add('orbR', gear(OC, .72, .07, 3, 1.3), TRIM)
M.add('rg', lambda p: np.maximum(torus(p, (0, .9, -1.3), 'z', 3.4, .05), -(np.sin(np.arctan2(p[..., 1] - .9, p[..., 0]) * 3) - .2)), BOLT)
M.add('rg2', lambda p: np.maximum(torus(p, (0, 1.8, -1.0), 'z', 2.2, .035), -(np.sin(np.arctan2(p[..., 1] - 1.8, p[..., 0]) * 2 + 1) - .3)), BOLT)
if F:  # broken bronze gear-rings and crystal shards floating round it
    M.add('gr0', gear((-2.4, 2.6, -1.4), 1.4, .14, 2, .5), TRIM); M.add('gr1', gear((2.6, .2, -1.6), 1.0, .1, 3, 2.), TRIM)
    rng = np.random.default_rng(9)
    for k in range(7):
        c = np.array((rng.uniform(-4.2, 4.4), rng.uniform(-3.8, 3.6), rng.uniform(-1.5, 1.0))); L = rng.uniform(.5, .9)
        M.add(f'sd{k}', lambda p, c=tuple(c), L=L: rcone(p, (c[0], c[1] + L / 2, c[2]), (c[0], c[1] - L / 2, c[2]), L * .22, .01), FEATH2)
M.bake(sys.argv[1], paint(M))
