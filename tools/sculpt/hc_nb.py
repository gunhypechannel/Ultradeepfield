# The Nullbreaker (v890), after the owner's painting (tools/art_src/hc/nullbreaker.webp): a spear of pale violet Choir-glass grown round a
# Sovereign Heart Fragment. A needle prow edged in gold; ribbed flanks split open on a burning gold core; raked scythe-thorns all down both
# flanks; a city of black spires on the deck; at the stern a crown of horns round the heart itself, a gold ring with a black eclipse in it,
# two great tusks curling in over it. Violet engines. Frame: head toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from hc_lib import *
LIL = {'c': (.33, .28, .44), 'r': .22, 'm': .9}; CORE2 = {'c': (.9, .6, .2), 'r': .3, 'm': 0, 'e': (1, .62, .16)}
M = Model((-5.3, -2.2, -3.4), (6.6, 4.4, 3.4), float(sys.argv[2]) if len(sys.argv) > 2 else .035)
OUT = [(6.4, 0), (4.6, .32), (2.4, .7), (0, 1.0), (-2.4, 1.12), (-3.9, .95), (-4.6, .55), (-4.6, 0)]
def halfw(x):  # the hull's half-width at x (on its outline)
    xs = [a for a, _ in OUT][::-1]; zs = [b for _, b in OUT][::-1]; return np.interp(x, xs, zs)
side = lambda p: profile(p, [(6.5, .02), (3.0, .5), (-4.7, .62), (-4.7, -.5), (3.0, -.36)])
def hraw(p): return np.maximum(hull(p, OUT, .55, -.5, .42), side(p))
def craw(p): return np.maximum(hull(p, [(x * .97, z * .78) for x, z in OUT], .3, -.3, .2), side(p) + .1)
def hullf(p):
    # long ribbed vents down both flanks, open on the gold core within
    x = p[..., 0]; z = p[..., 2]; y = p[..., 1]
    xm = np.mod(x + 3.6, .78) - .39; w = halfw(x)
    slot = np.maximum(np.maximum(np.abs(xm) - .27, np.abs(y + .02 + xm * .25) - .15), np.maximum(w * .6 - np.abs(z), np.maximum(-3.6 - x, x - 2.6)))
    return np.maximum(hraw(p), -slot)
M.add('hull', hullf, LIL)
M.add('core', craw, CORE2)
M.add('ribs', lambda p: np.maximum(np.maximum(np.abs(np.mod(p[..., 0], .13) - .065) - .02, hraw(p) + .03), -craw(p) - .02), OBS)
# layered armour along the back, stepping down toward the prow
for i, (x0, x1, w, y0) in enumerate(((2.6, -.4, .55, .5), (.9, -2.2, .78, .56), (-.8, -3.9, .9, .6))):
    M.add(f'pl{i}', lambda p, x0=x0, x1=x1, w=w, y0=y0: hull(p, [(x0, 0), (x0 - .6, w * .7), (x1 + .4, w), (x1, w * .6), (x1, 0)], y0 + .12, y0 - .05, .1), LIL if i % 2 else OBS)
M.add('stern', lambda p: hull(p, [(-3.4, 0), (-3.6, .8), (-4.5, .75), (-4.9, .4), (-4.9, 0)], .5, -.6, .2), OBS)
M.add('belly', lambda p: hull(p, [(4.0, 0), (2.0, .4), (-1.0, .62), (-3.6, .6), (-4.3, 0)], -.38, -.78, .18), OBS)
M.add('deck', lambda p: hull(p, [(3.4, 0), (1.6, .3), (-1.0, .5), (-3.4, .5), (-3.9, 0)], .7, .4, .12), OBS)
# the gold-lit spear: edges and a seam down the prow
for s in (1, -1):
    M.add(f'edge{s}', lambda p, s=s: cap(p, (6.38, 0, 0), (2.4, 0, .72 * s), .035), GOLD)
    M.add(f'edge2{s}', lambda p, s=s: cap(p, (2.4, 0, .72 * s), (-.6, 0, 1.02 * s), .03), GOLD)
M.add('seam', lambda p: cap(p, (6.2, .03, 0), (2.4, .47, 0), .03), GOLD)
# raked scythe-thorns along both flanks, out, up and back; smaller ones curling down beneath
def thorn(nm, base, out, R, w, t, sweep=1.25, hook=.35, teeth=0, gold=True, mat=LIL):
    e1 = np.array(out, f32); e1 /= np.linalg.norm(e1); e2 = np.array((-1, 0, 0), f32); e2 -= e1 * np.dot(e2, e1); e2 /= np.linalg.norm(e2)
    B = np.stack([e1, e2, np.cross(e1, e2)], 1).astype(f32); c = np.array(base, f32) + e2 * R
    scythe(M, nm, tuple(c), R, w, -np.pi / 2, -np.pi / 2 + sweep, t, B, hook=hook, teeth=teeth, gold=gold, mat=mat)
for s in (1, -1):
    for j, x in enumerate((3.6, 2.4, 1.0, -.5, -2.0)):
        k = j / 4; w0 = halfw(x)
        thorn(f'tu{s}{j}', (x, .25, w0 * .85 * s), (0, .6 + .15 * k, .8 * s), .9 + 1.1 * k, .45 + .35 * k, .1 + .06 * k, sweep=1.25, teeth=2 + j)
        thorn(f'td{s}{j}', (x - .3, -.3, w0 * .8 * s), (0, -.6, .8 * s), .6 + .7 * k, .32 + .2 * k, .08 + .04 * k, sweep=1.2, gold=j % 2 == 0, mat=OBS)
    thorn(f'tr{s}', (-3.6, .0, .9 * s), (0, .15, 1 * s), 1.8, .65, .14, sweep=1.45, teeth=5)
    for j, x in enumerate((1.8, -.2)): thorn(f'sw{s}{j}', (x, .1, halfw(x) * .9 * s), (0, .3, .95 * s), 2.6 - j * .3, .55, .1, sweep=.95, hook=.25, teeth=4)          # the great stern claws
    thorn(f'tb{s}', (-3.2, -.4, .6 * s), (0, -.8, .5 * s), 1.5, .55, .12, sweep=1.35, teeth=4, mat=OBS)
# the city of spires on the deck
rng = np.random.default_rng(7)
for i in range(42):
    x = rng.uniform(-2.4, 1.4); z = rng.uniform(-.42, .42) * (1 - max(0, x - .4) / 1.6); h = rng.uniform(.35, 1.5) * (1 - abs(z) * .9) * (1.15 - abs(x + .6) / 3.2)
    M.add(f'sp{i}', lambda p, x=x, z=z, h=h: spike(p, (x, .6, z), (x - .08, .7 + h, z), .045 + .03 * h), GOLD if i % 7 == 0 else OBS)
# the stern crown round the heart: a gold ring holding a black eclipse, the heart burning at its centre; horns behind it, two great tusks curling in
E = (-3.0, 1.45, 0)
M.add('eyeR', lambda p: ring(p, E, 'x', .88, .15, .14), GOLD)
M.add('eyeC', lambda p: ring(p, (E[0] - .06, E[1], 0), 'x', 1.12, .08, .1), CHROME)
M.add('eyeD', lambda p: cyl(p, (E[0] - .05, E[1], 0), 'x', .74, .05, .02), DARK)
M.add('heart', lambda p: sphere(p, (E[0] + .02, E[1], 0), .2), CORE)
M.add('eyeS', lambda p: rcone(p, (-3.1, .45, 0), (-3.05, .7, 0), .45, .3), OBS)
for i in range(8):
    a = (i - 3.5) / 3.5; h = 1.4 + 1.0 * (1 - abs(a)) ** .5
    M.add(f'cr{i}', lambda p, a=a, h=h: spike(p, (-3.35, 1.0 + abs(a) * .5, a * 1.15), (-4.3 - abs(a) * .4, 1.0 + h + abs(a) * .3, a * 1.6), .1), GOLD if i in (2, 5) else OBS)
for s in (1, -1):
    e1 = np.array((0, .82, .57 * s), f32); e1 /= np.linalg.norm(e1); e2 = np.array((-.35, 0, -1 * s), f32); e2 -= e1 * np.dot(e2, e1); e2 /= np.linalg.norm(e2)
    B = np.stack([e1, e2, np.cross(e1, e2)], 1).astype(f32); R = 1.55; c = np.array((-2.2, .4, 1.05 * s), f32) + e2 * R
    scythe(M, f'tusk{s}', tuple(c), R, .6, -np.pi / 2, -np.pi / 2 + 1.75, .14, B, hook=.45, teeth=6, mat=LIL)
    for j, (y, z) in enumerate(((0, .32), (.2, 0), (-.2, 0))):
        if j and s < 0: continue
        M.add(f'eng{s}{j}', lambda p, y=y, z=z, s=s: cyl(p, (-4.92, y, z * s), 'x', .17, .1, .02), VIO)
def nbpaint(P, N, A, E2, idx):
    lil = (A[:, 0] > .3) & (A[:, 0] < .36) & (A[:, 2] > .4) & (E2[:, 0] < .05)
    # pale violet glass on the faces turned up and out, darker violet-black in the folds below
    up = np.clip(N[:, 1] * .7 + np.abs(N[:, 2]) * .5, 0, 1); n = noise3(P * np.array([.6, 1.4, 1.4], f32), 1.6, 4)
    k = (.45 + .55 * up) * (.85 + .3 * n); A[lil, :3] = A[lil, :3] * k[lil, None]
    # gold fractures across the pale glass, as in the painting
    f = np.clip(1 - np.abs(noise3(P * np.array([.7, 1.3, 1.3], f32), 2.4, 11)) * 9, 0, 1) ** 3 * (noise3(P, .8, 12) > -.1)
    A[lil, :3] = A[lil, :3] * (1 - f[lil, None]) + np.array([.7, .5, .2], f32) * f[lil, None]; E2[lil, :3] += np.array([.9, .55, .14], f32) * f[lil, None]
    marble(P, N, A, E2, idx)
M.bake(sys.argv[1], nbpaint)
