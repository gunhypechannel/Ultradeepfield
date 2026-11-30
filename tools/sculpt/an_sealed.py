# Anima, the Eternal Prisoner (v898), after the owner's painting (tools/art_src/an/anima_sealed.webp): a vertical celestial sarcophagus
# whose cloak is a field of stars, its crimson edges rising in blades past his shoulders; within it a gaunt golden god, arms crossed over a
# ribbed chest, a tall spiked crown, halo rings behind his head; golden chains wrapped round the whole; below him the second face, a
# horned beast with a white mane, open jaws and a gold-clawed hand; astronomical rings round everything. Front toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
def basis(n, up=(0, 1, 0)):
    n = np.array(n, f32); n /= np.linalg.norm(n); u = np.array(up, f32) - n * np.dot(up, n); u /= np.linalg.norm(u); v = np.cross(n, u); return np.stack([u, v, n], 1).astype(f32)
M = Model((-2.6, -4.2, -3.9), (3.0, 4.4, 3.9), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
GAL = mat((.05, .03, .12), .3, .3, e=(.06, .03, .16)); GAL['g'] = 1; CRIM = mat((.3, .02, .05), .25, .4, e=(.14, .0, .03), v=(1, .25, .2))
GOLD = mat((.6, .42, .16), .22, 1, v=(1, .7, .3)); BONE = mat((.55, .4, .2), .3, .9, v=(1, .75, .35), a=(.3, .02)); FIRE = mat((.8, .9, 1), .2, 0, e=(.6, .8, 1.3))
MANE = mat((.75, .74, .8), .6, .05); MAW = mat((.35, .02, .04), .5, 0, e=(.5, .05, .04)); BLUE = mat((.5, .75, 1), .2, 0, e=(.3, .55, 1.1))
def slab(p):  # the sarcophagus: a tall tapered slab behind him, curved like a cloak
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; w = 1.55 + .25 * np.clip((y - .5) / 2.5, -1, 1) - .35 * np.clip((-y - 1) / 2.5, 0, 1)
    xc = -.55 - .25 * (z / 1.6) ** 2
    return np.maximum(np.maximum(np.abs(z) - w, np.abs(x - xc) - .32), np.maximum(-3.9 - y, y - 2.9)) * .9
M.add('slab', slab, GAL)
for s in (1, -1):  # crimson blades along both edges, rising past his shoulders
    for j in range(6):
        y0 = -3.4 + j * 1.05; M.add(f'ed{s}{j}', lambda p, s=s, y0=y0, j=j: blade_d(p, (-.5, y0, 1.45 * s + (.25 if j > 3 else 0) * s), (0, 1, .15 * s), 1.3 + (j > 3) * .9, .2, .07, (0, 0, s), -.1), CRIM)
    M.add(f'wg{s}', lambda p, s=s: blade_d(p, (-.55, 2.1, 1.3 * s), (-.1, 1, .55 * s), 2.2, .45, .08, (1, 0, 0), .2), CRIM)
# the god within: ribs, crossed arms, a gaunt crowned head
M.add('torso', lambda p: ell(p, (.05, .6, 0), (.55, 1.25, .62)), BONE)
for j in range(6):
    for s in (1, -1): M.add(f'rb{s}{j}', lambda p, s=s, j=j: blade_d(p, (.5, 1.2 - j * .26, .05 * s), (-.25, -.15, s), .75, .07, .04, (0, 1, 0), .4), GOLD)
M.add('spine', lambda p: cap(p, (.55, 1.5, 0), (.55, -.6, 0), .07), GOLD)
M.add('core', lambda p: ell(p, (.62, .2, 0), (.08, .32, .1)), FIRE)
for s in (1, -1):
    tube(M, f'ar{s}', [(.1, 1.45, .75 * s), (.55, .85, .55 * s), (.75, .75, -.15 * s), (.65, 1.0, -.5 * s)], .17, .12, BONE)  # crossed arms
    M.add(f'sh{s}', lambda p, s=s: ell(p, (.0, 1.5, .72 * s), (.35, .25, .35)), GOLD)
M.add('neck', lambda p: cap(p, (.15, 1.7, 0), (.25, 2.1, 0), .17), BONE)
M.add('head', lambda p: ell(p, (.35, 2.35, 0), (.3, .38, .27)), BONE)
M.add('jawh', lambda p: ell(p, (.45, 2.12, 0), (.18, .15, .18)), BONE)
for s in (1, -1): M.add(f'ey{s}', lambda p, s=s: ell(p, (.6, 2.42, .1 * s), (.03, .025, .06)), FIRE)
M.add('crown', lambda p: rcone(p, (.3, 2.55, 0), (.15, 3.5, 0), .32, .03), GOLD)
for j in range(9):
    a = (j - 4) * .3; M.add(f'cs{j}', lambda p, a=a: spike(p, (.3, 2.65, np.sin(a) * .3), (.2 - abs(a) * .1, 3.0 + np.cos(a) * .35, np.sin(a) * .55), .04), GOLD)
for k in range(3): M.add(f'hl{k}', lambda p, k=k: ring(p, (-.25 - k * .05, 2.4, 0), 'x', .7 + k * .38, .025, .04), GOLD if k != 1 else FIRE)
for j in range(12): M.add(f'hs{j}', lambda p, j=j: spike(p, (-.35, 2.4 + np.sin(j * .5236) * 1.46, np.cos(j * .5236) * 1.46), (-.35, 2.4 + np.sin(j * .5236) * 1.8, np.cos(j * .5236) * 1.8), .04), GOLD)
# chains wrapped round the sarcophagus
def chain(nm, pts, R=.15):
    P = []; pts = [np.array(q, f32) for q in pts]
    for a, b in zip(pts[:-1], pts[1:]):
        n = max(1, int(np.linalg.norm(b - a) / (R * 1.7)))
        for i in range(n): P.append((a + (b - a) * (i + .5) / n, (b - a) / np.linalg.norm(b - a)))
    for i, (c, d) in enumerate(P):
        B = basis(d, (0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0))
        if i % 2: B = B[:, [1, 0, 2]]
        def link(p, c=tuple(c), B=B):
            q = (p - V(*c)) @ B; u, v, w = q[..., 0], q[..., 1], q[..., 2]
            uu = np.maximum(np.abs(w) - R * .45, 0); r = np.sqrt(uu ** 2 + u ** 2) - R * .55
            return np.sqrt(r ** 2 + v ** 2) - R * .22
        M.add(f'{nm}{i}', link, GOLD)
for k, (y0, y1, z0) in enumerate(((2.0, -.6, 1), (1.0, -1.8, -1), (-.4, -3.0, 1))):
    chain(f'ch{k}', [(-1.0, y0, -1.9 * z0), (.85, (y0 + y1) / 2 + .3, -.2 * z0), (1.0, (y0 + y1) / 2, .4 * z0), (-.9, y1, 2.0 * z0)])
chain('cx0', [(-.9, -.6, 2.0), (-.5, -.2, 3.6)]); chain('cx1', [(-1.0, 2.0, -1.9), (-.6, 2.6, -3.7)])
# the second face, below: a horned beast with a white mane and open jaws
H = np.array((1.05, -2.5, 0), f32); SK = 1.35
M.add('skull', lambda p: ell(p, tuple(H), (.85, .7, .8)), BONE)
M.add('snout', lambda p: ell(p, tuple(H + np.array((.5, -.05, 0))), (.4, .25, .38)), BONE)
M.add('ljaw', lambda p: ell(p, tuple(H + np.array((.4, -.55, 0))), (.45, .14, .34)), BONE)
M.add('maw', lambda p: ell(p, tuple(H + np.array((.6, -.33, 0))), (.32, .15, .26)), MAW)
for s in (1, -1):
    horn(M, f'hn{s}', tuple(H + np.array((-.1, .35, .45 * s))), (-.1, .25, .45 * s), (.15, -.5, .2 * s), .2, GOLD, 7)
    M.add(f'bey{s}', lambda p, s=s: ell(p, tuple(H + np.array((.55, .2, .25 * s))), (.04, .05, .09)), FIRE)
    for j in range(4):
        M.add(f'fu{s}{j}', lambda p, s=s, j=j: spike(p, tuple(H + np.array((.75 + j * .06, -.2, (.08 + j * .07) * s))), tuple(H + np.array((.8 + j * .06, -.5, (.08 + j * .07) * s))), .045), MANE)
        M.add(f'fl{s}{j}', lambda p, s=s, j=j: spike(p, tuple(H + np.array((.72 + j * .06, -.5, (.08 + j * .07) * s))), tuple(H + np.array((.76 + j * .06, -.22, (.08 + j * .07) * s))), .04), MANE)
for j in range(9):
    a = (j - 4) * .28; M.add(f'bc{j}', lambda p, a=a: spike(p, tuple(H + np.array((.1, .45, np.sin(a) * .4))), tuple(H + np.array((.0, .95 + np.cos(a) * .2, np.sin(a) * .6))), .06), GOLD)
rng = np.random.default_rng(3)
for j in range(60):  # the mane, falling
    a = rng.uniform(-np.pi * .95, np.pi * .95); b0 = H + np.array((-.1, .1 + .5 * np.cos(a), .8 * np.sin(a)))
    M.add(f'mn{j}', lambda p, b0=tuple(b0), e=(b0[0] - .2, b0[1] - 1.2 - rng.uniform(0, .6), b0[2] * 1.7): spike(p, b0, e, .11), MANE)
tube(M, 'arm', [(-.3, -1.5, -1.3), (.5, -2.2, -1.9), (1.3, -2.6, -1.9)], .2, .15, BONE)
for j in range(4):
    a = (j - 1.5) * .3; horn(M, f'cl{j}', (1.4, -2.65, -1.9 + np.sin(a) * .25), (.3, -.1, np.sin(a) * .1), (-.1, -.35, 0), .07, GOLD, 5)
M.add('tail', lambda p: tube_d(p, [(-.6, -3.9, 0), (-.4, -3.3, 0), (0, -3.1, 0)], .4, .3), GAL)
for k, (tx, tz) in enumerate(((.25, .4), (-.35, -.5))):  # the astronomical rings
    Rm = rot('x', tx) @ rot('z', tz)
    M.add(f'ring{k}', lambda p, Rm=Rm, k=k: ring(p @ Rm.T, (0, .2, 0), 'y', 3.45 - k * .3, .03, .04), GOLD)
    for j in range(4):
        a = j * 1.57 + k; c = np.array((np.cos(a) * (3.45 - k * .3), .2, np.sin(a) * (3.45 - k * .3))) @ Rm
        M.add(f'ro{k}{j}', lambda p, c=tuple(c): sphere(p, c, .1), FIRE)
base = paint(M)
mats = [m for (_, _, m, _) in M.parts]
def gpaint(P, N, A, E, idx):
    base(P, N, A, E, idx)
    g = np.array([m.get('g', 0) for m in mats])[idx] > 0
    if g.any():  # the cloak is a field of stars: violet and rose nebula, specks of starlight
        n = noise3(P * np.array([1, .6, 1], f32), 1.6, 41); neb = np.clip(n * 1.4 + .3, 0, 1)
        col = np.array([.06, .05, .3], f32) * (1 - neb[:, None]) + np.array([.35, .1, .5], f32) * neb[:, None]
        h = (np.sin(P @ np.array([127.1, 311.7, 74.7], f32)) * 43758.5453) % 1; st = (h > .985).astype(f32)
        E[g, :3] = col[g] * (.22 + .35 * neb[g, None]) + st[g, None] * np.array([1, .95, .9], f32) * 1.4; A[g, :3] = col[g] * .3
M.bake(sys.argv[1], gpaint)
