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
BONE = mat((.36, .42, .55), .45, .15, v=(.35, .6, 1.0)); BONE['x'] = (.025, 5.0, 3)
FLAME = mat((.75, .9, 1), .2, 0, e=(.5, .8, 1.5))
SCALE = mat((.03, .07, .26), .26, .55, e=(.006, .02, .08), v=(.25, .45, 1), a=(.13, .035)); SCALE['x'] = (.02, 7.0, 5)
CRIM = mat((.5, .03, .05), .3, .4, e=(.14, 0, .015), v=(1, .3, .15))
GEM = mat((.1, .35, 1), .1, .2, e=(.15, .45, 1.3)); EYE = mat((1, .85, .5), .2, 0, e=(1.4, 1.0, .4)); FANG = mat((.85, .82, .72), .4, .05)
rng = np.random.default_rng(41)
# ---- the head: a long gaunt skull, a fanged jaw, burning eyes, a crown of gold spikes, a mane of blue-white fire
HD = np.array((.35, 3.55, 0), f32)
M.add('sk0', lambda p: ell(p, tuple(HD), (.46, .56, .44)), BONE)
M.add('sk1', lambda p: ell(p, tuple(HD + (.28, -.1, 0)), (.26, .38, .36)), BONE)            # the brow and the cheekbones
for s in (1, -1):
    M.add(f'skc{s}', lambda p, s=s: ell(p, tuple(HD + (.3, -.22, .25 * s)), (.18, .14, .14)), BONE)
    M.add(f'ey{s}', lambda p, s=s: ell(p, tuple(HD + (.5, .02, .15 * s)), (.05, .04, .08)), EYE)
    M.add(f'eyb{s}', lambda p, s=s: ell(p, tuple(HD + (.45, .1, .16 * s)), (.12, .04, .13)), DGOLD)   # the heavy brow over each eye
M.add('jw0', lambda p: ell(p, tuple(HD + (.32, -.5, 0)), (.26, .2, .27)), BONE)
for j in range(8):
    z = (j - 3.5) * .055; M.add(f'jwf{j}', lambda p, z=z, j=j: spike(p, (HD[0] + .5, HD[1] - .42 - (.04 if j in (0, 7) else 0), z), (HD[0] + .55, HD[1] - .62 - (.08 if j in (1, 6) else 0), z), .025), FANG)
M.add('crb', lambda p: ring(p, tuple(HD + (0, .4, 0)), 'y', .42, .07, .06), GOLD)
for j in range(9):
    a = (j - 4) * .36; tip = HD + (np.cos(a) * .46 + .05, .9 + (.3 if j == 4 else .12 * (1 - abs(j - 4) / 4)), np.sin(a) * .5)
    M.add(f'cr{j}', lambda p, a=a, tip=tuple(tip): spike(p, (HD[0] + np.cos(a) * .4, HD[1] + .42, np.sin(a) * .42), tip, .06), GOLD)
M.add('crg', lambda p: sphere(p, tuple(HD + (.45, .5, 0)), .07), GEM)
for j in range(70):   # the fire of his hair: streaming up and back, wider than his shoulders, as in the painting
    a = rng.uniform(-np.pi * .9, np.pi * .9); r = rng.uniform(.2, .45); b0 = HD + (-.05 + np.cos(a) * r * .5, .3 + rng.uniform(0, .3), np.sin(a) * r)
    ln = rng.uniform(.8, 2.0); e = (b0[0] - rng.uniform(.2, .8), b0[1] + ln * rng.uniform(.5, 1.0), b0[2] * rng.uniform(1.6, 3.4))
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
    a = (j - 4) * .3; M.add(f'sk{j}', lambda p, a=a: blade_d(p, (.15 + np.cos(a) * .6, 1.05, np.sin(a) * .7), (np.cos(a) * .3, -1, np.sin(a) * .3), .95, .16, .05, (np.cos(a), 0, np.sin(a)), .2), GOLD if j % 2 else DGOLD)
# ---- the arms, crossed over a bar of gold, gauntlets clenched
for s in (1, -1):
    tube(M, f'ar{s}', [(.1, 2.55, 1.3 * s), (.6, 2.0, 1.25 * s), (1.05, 1.95, .35 * s), (1.0, 2.05, -.65 * s)], .25, .19, GOLD)
    for j in range(4): M.add(f'arr{s}{j}', lambda p, s=s, j=j: ring(p, (.35 + j * .2, 2.3 - j * .1, (1.28 - j * .25) * s), 'x', .26, .03, .04), DGOLD)
    M.add(f'hd{s}', lambda p, s=s: ell(p, (1.05, 2.05, -.75 * s), (.22, .2, .2)), GOLD)
    for j in range(3): M.add(f'hdk{s}{j}', lambda p, s=s, j=j: spike(p, (1.15, 2.15 - j * .07, -.75 * s), (1.35, 2.25 - j * .1, -.8 * s), .04), CRIM)
M.add('bar', lambda p: cap(p, (1.18, 1.95, -1.9), (1.18, 1.95, 1.9), .1), GOLD)
for s in (1, -1): M.add(f'barc{s}', lambda p, s=s: ell(p, (1.18, 1.95, 1.95 * s), (.16, .16, .1)), GEM)
for j in range(7): M.add(f'bars{j}', lambda p, j=j: ring(p, (1.18, 1.95, (j - 3) * .5), 'z', .13, .02, .03), DGOLD)
# ---- the wings: masses of deep-blue scale rising behind his shoulders and sweeping down to either side, every plate tipped in crimson
def wing(s):
    for row in range(9):   # rows of plates from the shoulder outwards
        u = row / 8
        root = np.array((-.5 - u * .4, 3.2 - u * .6, (1.4 + u * 3.6) * s), f32)
        n = 7 + row
        for i in range(n):
            v = i / (n - 1); c = root + np.array((-.2 * v, 1.3 - v * 5.2 + np.sin(v * 3) * .4 * (1 - u), -.4 * v * s * (1 - u)), f32)
            d = np.array((.15, -.55 - .2 * v, .45 * s), f32); d /= np.linalg.norm(d)
            L = .9 + .5 * (1 - abs(v - .4)) - u * .15
            M.add(f'wg{s}{row}_{i}', lambda p, c=tuple(c), d=tuple(d), L=L: blade_d(p, c, d, L, .26, .07, (1, 0, 0), .35), SCALE)
            M.add(f'wt{s}{row}_{i}', lambda p, c=tuple(c + np.array(d) * L * .8), d=tuple(d), L=L: blade_d(p, c, d, L * .35, .2, .05, (1, 0, 0), .2), CRIM)
    M.add(f'wb{s}', lambda p: cap(p, (-.4, 3.2, 1.3 * s), (-.9, 2.6, 5.0 * s), .32), SCALE)   # the wing's bone
    for j in range(6): M.add(f'wp{s}{j}', lambda p, j=j: spike(p, (-.5 - j * .07, 3.3 - j * .1, (1.6 + j * .6) * s), (-.7 - j * .1, 4.2 + j * .15 - (j * j) * .03, (1.9 + j * .75) * s), .1), CRIM)  # the crimson spines along its top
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
