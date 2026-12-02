# Aurelion, the Eternal Bastion (v897; re-sculpted in v955 after the owner's painting tools/art_src/pn/aur.webp, as it stands there): a
# floating gothic cathedral of ivory and dark iron, face on. A keep with tall pointed-arch windows burning blue and a glass armillary
# sphere at its heart; a forest of spires and pinnacles over it and a central spire piercing two great halos; a dark iron gallery ringing
# its waist; inverted spires hanging beneath it down to a long glowing keel; two great cracked crescent walls curving round its sides,
# window-slit and ringed; spire-clusters floating round it. Built front +x, sideways z; turned to face the camera (CRC_FACE, as Thalassor).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.2, -5.0, -4.6), (3.2, 5.0, 4.6), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
IVORY = mat((.36, .33, .28), .42, .2)
CRACK = mat((.18, .16, .14), .5, .2)                                   # the dark lines where its ivory has split
IRON = mat((.07, .075, .09), .35, .85)
GOLD = mat((.62, .46, .2), .22, 1)
GLASS = mat((.25, .55, 1), .08, .1, e=(.22, .55, 1.2))
CORE = mat((.7, .9, 1), .1, 0, e=(.6, .85, 1.6))
rng = np.random.default_rng(11)
def ribbon(p, P, W, T, nrm):  # a curved band along the points P, width W[i], thickness T[i], flat face toward nrm
    n = np.array(nrm, f32); n /= np.linalg.norm(n); best = None
    for i in range(len(P) - 1):
        a = np.array(P[i], f32); b = np.array(P[i + 1], f32); ab = b - a; h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); q = p - (a + h[..., None] * ab)
        th = np.abs(q @ n); wd = np.linalg.norm(q - (q @ n)[..., None] * n, axis=-1); w = W[i] + (W[i + 1] - W[i]) * h; t = T[i] + (T[i + 1] - T[i]) * h
        d = np.maximum(wd - w, th - t); best = d if best is None else np.minimum(best, d)
    return best * .8
def arch(p, c, w, h, depth):  # a pointed gothic arch opening facing +x: a slot with a lancet top
    q = p - np.array(c); y = q[..., 1]; z = q[..., 2]; side = np.abs(z) - w; top = np.sqrt((np.abs(z) + w) ** 2 + np.maximum(y - h, 0) ** 2) - 2 * w
    return np.maximum(np.maximum(np.where(y > h, top, side), -h - y), np.abs(q[..., 0]) - depth)
def ring_y(p, c, R, w, h): q = p - np.array(c); return np.maximum(np.abs(np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2) - R) - w, np.abs(q[..., 1]) - h)
# --- the keep: ivory, its front cut with lancet windows and a great round window over the armillary sphere
WIN = [(.0, -.55, .14), (.6, -.55, .14), (-.6, -.55, .14), (.0, .25, .1), (1.0, -.2, .1), (-1.0, -.2, .1)]
def keep(p):
    d = box(p, (0, .55, 0), (.95, 1.45, 1.3), .12); d = smin(d, box(p, (0, 2.1, 0), (.7, .35, .9), .1), .1)
    for (z, y, w) in WIN: d = np.maximum(d, -arch(p, (.95, y, z), w, .55, .14))
    d = np.maximum(d, -(np.linalg.norm(p - np.array((.95, 1.15, 0)), axis=-1) - .62))           # the round window
    cr = np.abs(noise3(p, 2.5, 3) - .5) - .012; return np.maximum(d, -np.maximum(cr, np.abs(d) - .02))   # hairline cracks in the ivory
M.add('keep', keep, IVORY)
M.add('glass', lambda p: box(p, (.75, .55, 0), (.05, 1.3, 1.2)), GLASS)                      # the light behind every window
M.add('core', lambda p: sphere(p, (.95, 1.15, 0), .45), CORE)                               # the armillary sphere and its rings
for k, ax in enumerate(((0, 1, 0), (0, .7, .7), (0, .7, -.7))):
    M.add(f'rose{k}', lambda p, ax=ax: np.maximum(np.abs(np.linalg.norm(p - np.array((.95, 1.15, 0)), axis=-1) - .56) - .025, np.abs((p - np.array((.95, 1.15, 0))) @ (np.array(ax) / np.linalg.norm(ax))) - .03), GOLD)
M.add('roset', lambda p: torus(p, (.97, 1.15, 0), 'x', .64, .05), GOLD)
for k in range(5):  # buttresses down the front, gold-capped
    z = (k - 2) * .55; M.add(f'bu{k}', lambda p, z=z: box(p, (1.0, .1, z), (.08, 1.1, .05), .02), IVORY); M.add(f'bg{k}', lambda p, z=z: spike(p, (1.02, 1.2, z), (1.15, 1.6, z), .06), GOLD)
# --- the spires: a forest over the keep, the great central spire through the halos
for k in range(15):
    z = (k % 5 - 2) * .42; x = (k // 5 - 1) * .5; h = 1.0 + .7 * ((k * 7) % 5) / 4 - .25 * abs(z)
    M.add(f'sp{k}', lambda p, x=x, z=z, h=h: smin(box(p, (x, 2.55, z), (.13, .25, .13), .02), spike(p, (x, 2.75, z), (x, 2.75 + h, z), .12), .03), IVORY)
M.add('sps', lambda p: smin(box(p, (0, 2.6, 0), (.25, .4, .25), .04), spike(p, (0, 2.9, 0), (0, 5.0, 0), .2), .05), IVORY)
M.add('spg', lambda p: torus(p, (0, 3.05, 0), 'y', .3, .04), GOLD)
# --- the iron gallery round its waist and the spires hanging beneath, down to the keel
M.add('gal', lambda p: np.maximum(ring_y(p, (0, -1.0, 0), 1.55, .55, .14), -(box(p, (0, -1.0, 0), (.6, .3, .8)))), IRON)
M.add('galg', lambda p: ring_y(p, (0, -.86, 0), 2.07, .05, .04), GOLD)
M.add('spike', lambda p: rcone(p, (0, -1.0, 0), (0, -4.9, 0), .95, .03), IRON)
M.add('spikel', lambda p: rcone(p, (.55, -1.2, 0), (.42, -4.2, 0), .18, .02), GLASS)          # its glowing seam
for k in range(12):
    a = k / 12 * 2 * np.pi; r = 1.05 + .35 * (k % 2); c = (np.cos(a) * r * .75, -1.1, np.sin(a) * r); L = 1.1 + .9 * ((k * 5) % 3) / 2
    M.add(f'hs{k}', lambda p, c=c, L=L: smin(box(p, c, (.12, .18, .12), .02), spike(p, (c[0], c[1] - .1, c[2]), (c[0] * .9, c[1] - L, c[2] * .9), .14), .03), IRON if k % 2 else IVORY)
# --- the two great crescent walls, cracked ivory with dark iron inner faces and burning window slits, each ringed
for s in (1, -1):
    S = '%d' % s; P = []; W = []; T = []
    for k in range(16):
        u = k / 15; an = -.25 + 3.0 * u; P.append((-.2 - .2 * np.sin(np.pi * u), .4 + 2.3 * np.cos(an) - .4 * u, (1.5 + 2.1 * np.sin(np.clip(an, 0, np.pi)) ** .8 + .2 * u) * s)); W.append(.03 + .5 * np.sin(np.pi * u) ** .7); T.append(.08 + .14 * np.sin(np.pi * u))
    M.add(f'wl{S}0', lambda p, P=P, W=W, T=T: (lambda d: np.maximum(d, -np.maximum(np.abs(noise3(p, 2.2, 5 + s) - .5) - .012, np.abs(d) - .025)))(ribbon(p, P, W, T, (1, 0, 0))), IVORY)
    M.add(f'wl{S}1', lambda p, P=P, W=W, T=T: ribbon(p, P, [w * .55 for w in W], [t + .04 for t in T], (1, 0, 0)), IRON)   # dark iron rib inside
    for k in range(2, 14, 2):
        M.add(f'tw{S}{k}', lambda p, a=P[k], b=P[k + 1]: rcone(p, (a[0] + .22, a[1], a[2]), (b[0] + .22, b[1], b[2]), .07, .07), GLASS)
    M.add(f'bt{S}0', lambda p, c=P[8]: torus(p, (c[0], c[1], c[2]), 'y', .85, .045), GOLD)
    M.add(f'bt{S}1', lambda p, c=P[4]: torus(p, (c[0], c[1], c[2]), 'y', .7, .035), GOLD)
    for k in (3, 7, 11):
        c = P[k]; M.add(f'wg{S}{k}', lambda p, c=c: spike(p, c, (c[0] - .1, c[1] + .6, c[2] + .35 * np.sign(c[2])), .12), IVORY)
# --- two great halos crowning it
M.add('halo0', lambda p: torus(p, (0, 3.9, 0), 'y', 2.4, .07), GOLD)
M.add('halo1', lambda p: torus(p, (0, 3.55, 0), 'y', 1.6, .05), CORE)
# --- spire-clusters floating round it: a short keep, a spire up, a spire down, a glowing heart, a ring
for i in range(8):
    a = i / 8 * 2 * np.pi; c = np.array((np.cos(a) * 3.3, -.6 + (i % 3) * .9, np.sin(a) * 3.3)) * np.array((.55, 1, 1.25))
    M.add(f'fp{i}', lambda p, c=tuple(c): smin(smin(box(p, c, (.16, .2, .16), .03), spike(p, (c[0], c[1] + .15, c[2]), (c[0], c[1] + .9, c[2]), .14), .03), spike(p, (c[0], c[1] - .15, c[2]), (c[0], c[1] - 1.1, c[2]), .14), .03), IVORY)
    M.add(f'fg{i}', lambda p, c=tuple(c): torus(p, c, 'y', .35, .03), GOLD)
M.bake(sys.argv[1], paint(M))
