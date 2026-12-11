# Anima, the Upper Manifestation (v1099 rebuild), after the owner's painting C (art/an/anima_upper_manifestation.webp): the judge risen.
# A gaunt blue-grey skull with a fanged jaw, a gold crown of spikes, a mane of blue-white fire; ornate gold armour layered at the
# shoulders, a blue gem at the throat; his arms crossed over a bar of gold; two vast wings of deep-blue scale whose plates are tipped in
# crimson, rising behind his shoulders and sweeping down to either side; the gold ring of the heavens behind him, chains hanging from it.
# Front toward +x, up +y. Part names are the rig's (pup_rigs.py 'an_up'): sk/jw/ey/cr/fl = head, ch/pl/pd/ps/gm/bt = torso,
# ar{s}/hd{s} = arms, bar, wg{s}/wp{s}/wt{s} = wings, hl/hb = halo, kc = chains.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
TAU = 2 * np.pi
M = Model((-3.4, -4.6, -6.4), (2.6, 6.0, 6.4), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
GOLD = mat((.66, .46, .15), .2, 1, v=(1, .72, .3)); GOLD['x'] = (.02, 6.0, 11)
DGOLD = mat((.36, .22, .07), .3, 1, v=(.8, .5, .2))
BONE = mat((.09, .13, .21), .42, .15); BONE['x'] = (.03, 5.0, 3)
FLAME = mat((.25, .5, 1), .2, 0, e=(.15, .45, 1.3))
SCALE = mat((.01, .025, .11), .24, .5, e=(.002, .006, .03)); SCALE['x'] = (.03, 9.0, 5)
CRIM = mat((.17, .004, .01), .3, .4, e=(.05, 0, .004))
GEM = mat((.1, .35, 1), .1, .2, e=(.15, .45, 1.3)); EYE = mat((1, .85, .5), .2, 0, e=(1.4, 1.0, .4)); FANG = mat((.85, .82, .72), .4, .05)
rng = np.random.default_rng(41)
# ---- the head: a long gaunt skull, a fanged jaw, burning eyes, a crown of gold spikes, a mane of blue-white fire
HD = np.array((.35, 3.55, 0), f32)
DARK = mat((.02, .02, .04), .6, 0); MAW = mat((.25, .02, .03), .5, 0, e=(.12, .01, .01))
M.add('sk0', lambda p: ell(p, tuple(HD), (.55, .7, .46)), BONE)                                   # the cranium, tall and narrow
M.add('sk1', lambda p: ell(p, tuple(HD + (.3, -.2, 0)), (.36, .5, .38)), BONE)                  # the face's mass
for s in (1, -1):
    M.add(f'skc{s}', lambda p, s=s: blade_d(p, tuple(HD + (.45, -.18, .2 * s)), (-.3, -.25, s), .5, .16, .08, (1, .2, 0), 0), BONE)   # cheekbones, sharp
    M.add(f'sko{s}', lambda p, s=s: ell(p, tuple(HD + (.6, .03, .19 * s)), (.09, .11, .13)), DARK)                                   # the sockets
    M.add(f'ey{s}', lambda p, s=s: ell(p, tuple(HD + (.66, .03, .19 * s)), (.045, .045, .07)), EYE)                                 # burning eyes
    M.add(f'eyb{s}', lambda p, s=s: blade_d(p, tuple(HD + (.62, .12, .05 * s)), (0, .5, s), .55, .14, .06, (1, 0, 0), 0), BONE)      # the brow, angled up and out in anger
    M.add(f'eyh{s}', lambda p, s=s: spike(p, tuple(HD + (.4, .45, .3 * s)), tuple(HD + (.1, 1.0, .62 * s)), .07), BONE)               # small horns at the temples
M.add('nse', lambda p: ell(p, tuple(HD + (.7, -.14, 0)), (.05, .08, .07)), DARK)                                                     # the nose, a dark slit
M.add('jw0', lambda p: ell(p, tuple(HD + (.42, -.58, 0)), (.3, .2, .3)), BONE)
M.add('jwm', lambda p: ell(p, tuple(HD + (.58, -.46, 0)), (.1, .12, .2)), MAW)                                                       # the open mouth
for j in range(8):
    z = (j - 3.5) * .05; M.add(f'jwf{j}', lambda p, z=z, j=j: spike(p, (HD[0] + .66, HD[1] - .34, z), (HD[0] + .69, HD[1] - .5 - (.1 if j in (1, 6) else .02), z), .022), FANG)
    M.add(f'jwg{j}', lambda p, z=z, j=j: spike(p, (HD[0] + .64, HD[1] - .6, z), (HD[0] + .67, HD[1] - .47 - (.06 if j in (1, 6) else 0), z), .02), FANG)
M.add('crb', lambda p: ring(p, tuple(HD + (0, .55, 0)), 'y', .56, .08, .07), GOLD)
for j in range(9):
    a = (j - 4) * .36; tip = HD + (np.cos(a) * .6 + .05, 1.15 + (.4 if j == 4 else .16 * (1 - abs(j - 4) / 4)), np.sin(a) * .66)
    M.add(f'cr{j}', lambda p, a=a, tip=tuple(tip): spike(p, (HD[0] + np.cos(a) * .54, HD[1] + .57, np.sin(a) * .56), tip, .075), GOLD)
M.add('crg', lambda p: sphere(p, tuple(HD + (.6, .66, 0)), .09), GEM)
for j in range(70):   # the fire of his hair: streaming up and back, wider than his shoulders, as in the painting
    a = rng.uniform(-np.pi * .9, np.pi * .9); r = rng.uniform(.3, .6); b0 = HD + (-.1 + np.cos(a) * r * .5, .45 + rng.uniform(0, .35), np.sin(a) * r)
    ln = rng.uniform(1.0, 2.4); e = (b0[0] - rng.uniform(.4, 1.1), b0[1] + ln * rng.uniform(.45, .9), b0[2] * rng.uniform(1.8, 3.8))
    rr = rng.uniform(.06, .12); M.add(f'fl{j}', lambda p, b0=tuple(b0), e=e, rr=rr: spike(p, b0, e, rr), FLAME)
# ---- the torso: a gold cuirass of layered plates, great pauldrons, a blue gem at the throat, a belt of gold
M.add('ch0', lambda p: ell(p, (.15, 2.0, 0), (.62, 1.0, .95)), GOLD)
M.add('ch1', lambda p: ell(p, (.45, 2.3, 0), (.3, .55, .75)), DGOLD)
for j in range(6):
    for s in (1, -1): M.add(f'pl{s}{j}', lambda p, s=s, j=j: blade_d(p, (.62, 2.75 - j * .27, .12 * s), (-.05, -.3, s), .8 - j * .04, .11, .05, (1, 0, 0), .3), GOLD)
M.add('gm', lambda p: ell(p, (.72, 2.85, 0), (.08, .12, .1)), GEM)
M.add('gmr', lambda p: ring(p, (.7, 2.85, 0), 'x', .16, .03, .03), GOLD)
for s in (1, -1):
    for j in range(3):   # the pauldrons: three tiers of gold plates, each rimmed and spiked
        c = (.1 - j * .05, 2.8 - j * .2, (1.05 + j * .18) * s); M.add(f'pd{s}{j}', lambda p, c=c, j=j: ell(p, c, (.55 - j * .07, .3, .5 - j * .05)), GOLD if j != 1 else DGOLD)
    for j in range(5): M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (.0 + j * .06, 3.0, (1.0 + j * .15) * s), (-.15 + j * .08, 3.55 + j * .08, (1.25 + j * .26) * s), .07), CRIM)
M.add('bt', lambda p: ring(p, (.15, 1.15, 0), 'y', .72, .09, .08), GOLD)
M.add('bt1', lambda p: ell(p, (.78, 1.15, 0), (.12, .16, .16)), GEM)
for j in range(9):   # the skirt of gold plates below the belt
    a = (j - 4) * .3; M.add(f'sr{j}', lambda p, a=a: blade_d(p, (.15 + np.cos(a) * .6, 1.05, np.sin(a) * .7), (np.cos(a) * .3, -1, np.sin(a) * .3), .95, .16, .05, (np.cos(a), 0, np.sin(a)), .2), GOLD if j % 2 else DGOLD)
# ---- the arms, crossed over a bar of gold, gauntlets clenched
for s in (1, -1):
    tube(M, f'ar{s}', [(.1, 2.55, 1.3 * s), (.6, 2.0, 1.25 * s), (1.05, 1.95, .35 * s), (1.0, 2.05, -.65 * s)], .25, .19, GOLD)
    for j in range(4): M.add(f'arr{s}{j}', lambda p, s=s, j=j: ring(p, (.35 + j * .2, 2.3 - j * .1, (1.28 - j * .25) * s), 'x', .26, .03, .04), DGOLD)
    M.add(f'hd{s}', lambda p, s=s: ell(p, (1.05, 2.05, -.75 * s), (.22, .2, .2)), GOLD)
    for j in range(3): M.add(f'hdk{s}{j}', lambda p, s=s, j=j: spike(p, (1.15, 2.15 - j * .07, -.75 * s), (1.35, 2.25 - j * .1, -.8 * s), .04), CRIM)
M.add('bar', lambda p: cap(p, (1.18, 1.95, -1.9), (1.18, 1.95, 1.9), .1), GOLD)
for s in (1, -1): M.add(f'barc{s}', lambda p, s=s: ell(p, (1.18, 1.95, 1.95 * s), (.16, .16, .1)), GEM)
for j in range(7): M.add(f'bars{j}', lambda p, j=j: ring(p, (1.18, 1.95, (j - 3) * .5), 'z', .13, .02, .03), DGOLD)
# ---- the wings: two vast fans of long curved scale-feathers rising behind his shoulders and sweeping out and down to either side, in
# overlapping tiers (short coverts over long primaries), deep blue with dark crimson tips, crimson spines along the leading edge
def wing(s):
    root = np.array((-.55, 3.2, 1.25 * s), f32)
    tiers = [(1.0, 1.25, 11, .42, .1), (1.6, 2.0, 13, .46, -.1), (2.2, 2.7, 15, .5, -.3)]   # (length min, max, count, width, x offset back)
    for ti, (l0, l1, n, wd, xo) in enumerate(tiers):
        for i in range(n):
            v = i / (n - 1); ang = np.radians(70 - v * 165)            # from up-and-out round to straight down
            d = np.array((-.2 + .55 * v * v, np.sin(ang), np.cos(ang) * s * (1 - .25 * v)), f32); d /= np.linalg.norm(d)
            L = l0 + (l1 - l0) * np.sin(min(1, v * 1.4) * np.pi / 2) * (1 - .25 * max(0, v - .8) * 5)
            base = root + np.array((xo - ti * .05, -.15 * ti, .25 * ti * s), f32) + d * (.35 + ti * .45)
            M.add(f'wg{s}{ti}_{i}', lambda p, c=tuple(base), d=tuple(d), L=L, wd=wd, s=s: blade_d(p, c, d, L, wd, .09, (1, 0, 0), 0), SCALE)
            tip = base + d * L * .74
            M.add(f'wt{s}{ti}_{i}', lambda p, c=tuple(tip), d=tuple(d), L=L, wd=wd, s=s: blade_d(p, c, d, L * .27, wd * .55, .1, (1, 0, 0), 0), CRIM)
    M.add(f'wb{s}', lambda p: cap(p, tuple(root + np.array((-.35, 0, 0), f32)), tuple(root + np.array((-.6, .6, 1.0 * s), f32)), .2), SCALE)   # the wing's shoulder
    for j in range(7): M.add(f'wp{s}{j}', lambda p, j=j: spike(p, (-.55 - j * .05, 3.45 + j * .18, (1.4 + j * .32) * s), (-.75 - j * .08, 4.0 + j * .3, (1.75 + j * .45) * s), .09), CRIM)
for s in (1, -1): wing(s)
# ---- the ring of the heavens behind him, set with gold spheres, chains hanging from it
M.add('hl0', lambda p: ring(p, (-1.4, 3.3, 0), 'x', 2.9, .07, .09), GOLD)
M.add('hl1', lambda p: ring(p, (-1.45, 3.3, 0), 'x', 2.5, .035, .05), DGOLD)
for j in range(14): a = j / 14 * TAU; M.add(f'hb{j}', lambda p, a=a: sphere(p, (-1.4, 3.3 + np.sin(a) * 2.9, np.cos(a) * 2.9), .14), GOLD)
def chain(nm, pts, R=.16):
    P = []; pts = [np.array(q, f32) for q in pts]
    for a, b in zip(pts[:-1], pts[1:]):
        n = max(1, int(np.linalg.norm(b - a) / (R * 1.7)))
        for i in range(n): P.append((a + (b - a) * (i + .5) / n, (b - a) / np.linalg.norm(b - a)))
    for i, (c, d) in enumerate(P):
        n_ = np.array(d, f32); w0 = np.array((0, 1, 0) if abs(d[1]) < .9 else (1, 0, 0), f32); u = w0 - n_ * np.dot(w0, n_); u /= np.linalg.norm(u); v = np.cross(n_, u); B = np.stack([u, v, n_], 1).astype(f32)
        if i % 2: B = B[:, [1, 0, 2]]
        def link(p, c=tuple(c), B=B):
            q = (p - V(*c)) @ B; uu = np.maximum(np.abs(q[..., 2]) - R * .45, 0); r = np.sqrt(uu ** 2 + q[..., 0] ** 2) - R * .55
            return np.sqrt(r ** 2 + q[..., 1] ** 2) - R * .22
        M.add(f'{nm}{i}', link, GOLD)
chain('kc0', [(-1.2, 5.8, 2.2), (.2, 3.2, 1.9), (.9, 1.6, 1.6)]); chain('kc1', [(-1.2, 5.8, -2.2), (.2, 3.2, -1.9), (.9, 1.6, -1.6)])
chain('kc2', [(-1.3, .6, 2.8), (-.2, -.8, 2.2), (-.1, -2.4, 2.0)]); chain('kc3', [(-1.3, .6, -2.8), (-.2, -.8, -2.2), (-.1, -2.4, -2.0)])
M.bake(sys.argv[1], paint(M))
