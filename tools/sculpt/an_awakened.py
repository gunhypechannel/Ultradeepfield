# Anima, the Neverending Punishment (v903): the awakened form, after the owner's painting (tools/art_src/an/anima_awakened.webp). The judge
# above: a gaunt skull crowned in gold, blue-white fire for hair, gold armour, his arms crossed over a bar of gold; a great gold ring of the
# heavens behind him. His body: vast coils of blue scale with crimson spines, set with gold eye-medallions. The beast below, unchained: a
# gold-horned crown, a burning face, a white mane, crimson arms with gold talons, and a spiral of fire beneath it. Broken chains hang from
# him. Front toward +x, up +y; the same scale as the sealed form.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
def basis_y(a):
    c, s_ = np.cos(a + np.pi / 2), np.sin(a + np.pi / 2); return np.array([[c, 0, -s_], [0, 1, 0], [s_, 0, c]], f32)
M = Model((-2.8, -4.4, -4.0), (3.2, 4.6, 4.0), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
GOLD = mat((.62, .44, .16), .22, 1, v=(1, .72, .3)); BONE = mat((.55, .5, .62), .35, .3, v=(.5, .8, 1.2))
FLAME = mat((.8, .92, 1), .2, 0, e=(.55, .8, 1.4)); SCALE = mat((.04, .07, .24), .28, .6, e=(.01, .03, .1), v=(.3, .5, 1), a=(.13, .035))
CRIM = mat((.42, .03, .05), .3, .4, e=(.16, .0, .02), v=(1, .3, .15)); EYE = mat((.9, .7, .3), .2, 1, e=(.7, .45, .12))
FIRE = mat((1, .55, .15), .2, 0, e=(.9, .32, .05)); FACE = mat((.9, .45, .1), .3, .6, e=(.55, .2, .03), v=(1, .5, .1)); MANE = mat((.82, .82, .88), .6, .05); CLAW = mat((.55, .04, .04), .3, .6, e=(.2, 0, 0))
# the judge: skull, crown, the fire of his hair
M.add('skull', lambda p: ell(p, (.45, 2.85, 0), (.34, .42, .3)), BONE)
M.add('jaw', lambda p: ell(p, (.6, 2.55, 0), (.22, .17, .2)), BONE)
for s in (1, -1): M.add(f'ey{s}', lambda p, s=s: ell(p, (.74, 2.92, .12 * s), (.04, .03, .07)), FLAME)
M.add('crownb', lambda p: ring(p, (.42, 3.12, 0), 'y', .32, .06, .06), GOLD)
for j in range(7):
    a = (j - 3) * .42; M.add(f'cr{j}', lambda p, a=a: spike(p, (.42 + np.cos(a) * .3, 3.15, np.sin(a) * .3), (.45 + np.cos(a) * .36, 3.5 + (.15 if j == 3 else 0), np.sin(a) * .38), .05), GOLD)
rng = np.random.default_rng(7)
for j in range(34):  # blue-white fire for hair, streaming up and back
    a = rng.uniform(-np.pi, np.pi); r = rng.uniform(.15, .38); b0 = (.3 + np.cos(a) * r * .6, 3.15 + rng.uniform(0, .2), np.sin(a) * r)
    e = (b0[0] - rng.uniform(.3, .9), b0[1] + rng.uniform(.5, 1.3), b0[2] * rng.uniform(1.4, 2.4)); M.add(f'fl{j}', lambda p, b0=b0, e=e: spike(p, b0, e, .07), FLAME)
# his armour and crossed arms over a bar of gold
M.add('chest', lambda p: ell(p, (.3, 1.75, 0), (.55, .8, .75)), GOLD)
for j in range(5):
    for s in (1, -1): M.add(f'pl{s}{j}', lambda p, s=s, j=j: blade_d(p, (.6, 2.15 - j * .22, .15 * s), (-.1, -.25, s), .7, .1, .05, (1, 0, 0), .3), GOLD)
for s in (1, -1):
    M.add(f'pd{s}', lambda p, s=s: ell(p, (.15, 2.25, .85 * s), (.42, .3, .42)), GOLD)
    for j in range(4): M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (.1, 2.35, (.85 + j * .12) * s), (-.1 + j * .05, 2.9 + j * .1, (1.1 + j * .2) * s), .06), CRIM)
    tube(M, f'ar{s}', [(.2, 2.1, .95 * s), (.75, 1.65, .7 * s), (1.0, 1.55, -.1 * s), (.9, 1.75, -.55 * s)], .17, .13, GOLD)
M.add('bar', lambda p: cap(p, (1.05, 1.6, -1.2), (1.05, 1.6, 1.2), .08), GOLD)
M.add('core', lambda p: ell(p, (.85, 1.55, 0), (.08, .12, .12)), FLAME)
# the ring of the heavens behind him, set with gold spheres
M.add('halo', lambda p: ring(p, (-.6, 2.5, 0), 'x', 2.3, .05, .07), GOLD)
M.add('halo2', lambda p: ring(p, (-.65, 2.5, 0), 'x', 1.95, .03, .04), GOLD)
for j in range(10): a = j / 10 * 2 * np.pi; M.add(f'hb{j}', lambda p, a=a: sphere(p, (-.6, 2.5 + np.sin(a) * 2.3, np.cos(a) * 2.3), .12), EYE)
# the coils (v910, after the painting): two great loops wrapping his middle, clad in overlapping plates of deep-blue scale whose tips show
# crimson, each loop swelling into scaled pods set with gold eye-medallions under a fan of crimson-tipped plates; great crimson horn-blades
# curve up beside the pods; gold bands between the segments
def loop(cy, rz, ph, a): return np.array((np.cos(a) * .72, cy + np.sin(a * 2) * .2, np.sin(a) * rz), f32)
def bumps(c, T, r, n, rad, off, sh=0.0):
    # a ring of n scale-bumps round the tube at c (axis T): flattened ellipsoids lying along it; off pushes them back along T (for the red rims)
    T = T / np.linalg.norm(T); u0 = np.cross(T, (0, 1, 0)); u0 = u0 / max(np.linalg.norm(u0), 1e-6); v0 = np.cross(T, u0); B = []
    for i in range(n):
        th = (i + sh) / n * 2 * np.pi; N = u0 * np.cos(th) + v0 * np.sin(th); W = np.cross(T, N)
        B.append((c + N * r - T * off, np.stack([T, N, W], 1).astype(f32)))
    return lambda p, B=B: np.minimum.reduce([ell((p - V(*cc)) @ R_, (0, 0, 0), rad) for cc, R_ in B])
for k, (cy, rz, ph) in enumerate(((.65, 1.55, 0), (-.55, 1.75, .6))):
    A = np.linspace(ph, ph + 2 * np.pi, 13); pts = [tuple(loop(cy, rz, ph, a)) for a in A]
    tube(M, f'co{k}', pts, .4 - k * .02, .37, SCALE)
    NS = 15
    for j in range(NS):
        a = ph + j / NS * 2 * np.pi; c = loop(cy, rz, ph, a); T = loop(cy, rz, ph, a + .02) - loop(cy, rz, ph, a - .02); sh = .5 * (j % 2)
        M.add(f'pc{k}{j}', bumps(c, T, .36, 7, (.26, .1, .19), .07, sh), CRIM); M.add(f'ps{k}{j}', bumps(c, T, .39, 7, (.25, .11, .18), 0, sh), SCALE)
        if j % 3 == 1: M.add(f'gb{k}{j}', lambda p, c=c, a=a: ring((p - V(*c)) @ basis_y(a), (0, 0, 0), 'x', .47, .035, .05), GOLD)
    for j in range(4):  # the pods, on the front half where the painting shows them, each with its medallion and its crest of plates
        a = ph + (j - 1.5) * .55 + (0 if k else .25); c = loop(cy, rz, ph, a); o = c / max(np.linalg.norm(c[[0, 2]]), 1e-3); o[1] = 0
        pc = c + o * .3; M.add(f'pod{k}{j}', lambda p, pc=tuple(pc): ell(p, pc, (.4, .46, .4)), SCALE)
        for i in range(7):  # the crest: plates fanning up and out round the pod
            t = (i - 3) / 3 * 1.1; up = np.array((0, 1, 0), f32); d = o * np.sin(t) * .6 + up * np.cos(t) + o * .35
            M.add(f'pr{k}{j}{i}', lambda p, b=tuple(pc + d * .25), e2=tuple(pc + d * .85 + o * .12): spike(p, b, e2, .075), CRIM)
        e = pc + o * .4; M.add(f'me{k}{j}', lambda p, e=tuple(e): sphere(p, e, .13), EYE)
        def mring(p, e=e, o=o):
            q = p - V(*e); ax = q @ o.astype(f32); rad = np.sqrt(np.maximum(np.sum(q * q, -1) - ax * ax, 0)); return np.sqrt((rad - .2) ** 2 + ax * ax) - .035
        M.add(f'mr{k}{j}', mring, GOLD)
        side = np.cross(o, (0, 1, 0)); side /= np.linalg.norm(side); upv = np.array((0, 1, 0), f32)
        M.add(f'roc{k}{j}', bumps(e - o * .14, o, .2, 9, (.1, .07, .15), -.0, 0), CRIM); M.add(f'ros{k}{j}', bumps(e - o * .2, o, .28, 11, (.1, .09, .17), 0, .5), SCALE)
    for s in (1, -1):  # the horn-blades beside the pods
        a = ph + s * 1.15 + (0 if k else .25); c = loop(cy, rz, ph, a); o = c / max(np.linalg.norm(c[[0, 2]]), 1e-3); o[1] = 0
        horn(M, f'hb{k}{s}', tuple(c + o * .3), tuple(o * .28 + np.array((0, .12, 0))), (0, .45, 0), .17, CRIM, 7)
# the beast below, unchained: a gold-horned crown, a burning face, a white mane, crimson arms with gold talons
H = np.array((1.1, -2.35, 0), f32)
M.add('bskull', lambda p: ell(p, tuple(H), (.8, .62, .78)), mat((.5, .32, .12), .3, .9, v=(1, .5, .1), a=(.2, .02)))
M.add('bface', lambda p: ell(p, tuple(H + np.array((.55, -.05, 0))), (.32, .45, .55)), FACE)
for s in (1, -1): M.add(f'bey{s}', lambda p, s=s: ell(p, tuple(H + np.array((.83, .12, .2 * s))), (.04, .05, .1)), FIRE)
M.add('bmaw', lambda p: ell(p, tuple(H + np.array((.72, -.4, 0))), (.2, .22, .3)), CLAW)
for s in (1, -1):
    horn(M, f'bh{s}', tuple(H + np.array((.1, .4, .45 * s))), (.15, .3, .5 * s), (.2, -.2, .25 * s), .2, GOLD, 8)
    for j in range(5): M.add(f'ft{s}{j}', lambda p, s=s, j=j: spike(p, tuple(H + np.array((.75, -.55, (.08 + j * .08) * s))), tuple(H + np.array((.8, -.85, (.08 + j * .08) * s))), .04), GOLD)
    tube(M, f'ba{s}', [(.2, -1.8, 1.3 * s), (1.0, -2.0, 2.1 * s), (1.6, -2.7, 2.3 * s)], .22, .17, CLAW)
    AP = [np.array(q, f32) for q in ((.2, -1.8, 1.3 * s), (1.0, -2.0, 2.1 * s), (1.6, -2.7, 2.3 * s))]
    for j in range(8):  # the arm's scale and its gold bracers
        u = j / 8; i0 = 0 if u < .5 else 1; v = (u - .5 * i0) * 2; c = AP[i0] + (AP[i0 + 1] - AP[i0]) * v; T = AP[i0 + 1] - AP[i0]
        M.add(f'bas{s}{j}', bumps(c, T, .19, 6, (.14, .06, .1), 0, .5 * (j % 2)), CRIM)
        if j in (2, 6): M.add(f'bab{s}{j}', lambda p, c=tuple(c), T=tuple(T / np.linalg.norm(T)): (lambda q: np.sqrt((np.sqrt(np.maximum(np.sum(q * q, -1) - (q @ V(*T)) ** 2, 0)) - .24) ** 2 + (q @ V(*T)) ** 2) - .05)(p - V(*c)), GOLD)
    for j in range(4):
        a = (j - 1.5) * .35; horn(M, f'tl{s}{j}', (1.65, -2.75, 2.3 * s + np.sin(a) * .3), (.35, -.1, np.sin(a) * .15 * s), (-.1, -.4, 0), .07, GOLD, 5)
for j in range(9):
    a = (j - 4) * .3; M.add(f'bc{j}', lambda p, a=a: spike(p, tuple(H + np.array((.15, .45, np.sin(a) * .45))), tuple(H + np.array((.05, 1.0 + np.cos(a) * .2, np.sin(a) * .65))), .06), GOLD)
for j in range(16):  # the fire round his face
    a = j / 16 * 2 * np.pi; b0 = H + np.array((.6, .05 + np.sin(a) * .42, np.cos(a) * .5)); e = H + np.array((.75, .05 + np.sin(a) * .95, np.cos(a) * 1.05))
    M.add(f'bf{j}', lambda p, b0=tuple(b0), e=tuple(e): spike(p, b0, e, .09), FIRE)
for j in range(56):  # the mane, falling to either side
    a = rng.uniform(-np.pi * .95, np.pi * .95); b0 = H + np.array((-.05, .15 + .45 * np.cos(a), .8 * np.sin(a)))
    M.add(f'mn{j}', lambda p, b0=tuple(b0), e=(b0[0] - .1, b0[1] - 1.3 - rng.uniform(0, .6), b0[2] * 1.9): spike(p, b0, e, .11), MANE)
# the spiral of fire beneath, and broken chains hanging from him
M.add('vort', lambda p: ring(p, (.6, -4.0, 0), 'y', 1.5, .05, .08), FIRE)
M.add('vort2', lambda p: ring(p, (.6, -4.05, 0), 'y', .9, .04, .06), FIRE)
def chain(nm, pts, R=.15):
    P = []; pts = [np.array(q, f32) for q in pts]
    for a, b in zip(pts[:-1], pts[1:]):
        n = max(1, int(np.linalg.norm(b - a) / (R * 1.7)))
        for i in range(n): P.append((a + (b - a) * (i + .5) / n, (b - a) / np.linalg.norm(b - a)))
    for i, (c, d) in enumerate(P):
        n_ = np.array(d, f32); u = np.array((0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0), f32) - n_ * np.dot((0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0), n_); u /= np.linalg.norm(u); v = np.cross(n_, u); B = np.stack([u, v, n_], 1).astype(f32)
        if i % 2: B = B[:, [1, 0, 2]]
        def link(p, c=tuple(c), B=B):
            q = (p - V(*c)) @ B; uu = np.maximum(np.abs(q[..., 2]) - R * .45, 0); r = np.sqrt(uu ** 2 + q[..., 0] ** 2) - R * .55
            return np.sqrt(r ** 2 + q[..., 1] ** 2) - R * .22
        M.add(f'{nm}{i}', link, GOLD)
chain('kc0', [(.3, 1.0, 1.7), (.6, -.2, 2.6), (.4, -1.4, 3.0)]); chain('kc1', [(.2, .9, -1.8), (.5, -.4, -2.7), (.2, -1.6, -3.1)]); chain('kc2', [(-.2, -1.2, 1.9), (.2, -2.6, 2.6)])
M.bake(sys.argv[1], paint(M))
