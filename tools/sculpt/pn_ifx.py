# Ifryx, the Celestial Flame / the Infernal Sovereign (v897, remastered), after the owner's painting (tools/art_src/pn/ifx_f.webp):
# a colossal horned god hunched forward: plated chest and ribs, shoulders of layered blade armour bristling with spikes, heavy arms
# finned with blades, hands of long hooked claws, a fanged skull under a brow ridge, two vast horns curling out and forward, a crown of
# thorns, a ring of thorns behind, a burning core in its chest, a skirt of jagged plates.
# Infernal (argv[3] == 'f'): obsidian split with molten red-orange. Celestial: ivory-gold split with white-gold, the core a small sun.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-2.8, -3.95, -3.8), (2.6, 3.95, 3.8), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F:
    BODY = mat((.03, .022, .02), .3, .6, e=(.05, .008, .002)); PLATE = mat((.05, .035, .03), .25, .7, e=(.04, .006, .001)); HORN = mat((.05, .035, .03), .3, .55)   # v958 obsidian, its lava drawn per pixel
    CORE = mat((1, .35, .1), .2, 0, e=(1.4, .3, .05)); GLOW = mat((1, .25, .05), .2, 0, e=(1.3, .18, .03))
else:
    BODY = mat((.28, .22, .14), .35, .5, e=(.05, .038, .012)); PLATE = mat((.4, .31, .16), .25, .85, e=(.04, .03, .01)); HORN = mat((.36, .28, .15), .3, .75)   # v958 ivory-gold, its fire drawn per pixel
    CORE = mat((1, .95, .8), .2, 0, e=(1.2, 1.0, .6)); GLOW = mat((1, .88, .5), .2, 0, e=(1.1, .85, .4))
for s in (1, -1):  # legs: thick, plated, spiked at the knee
    tube(M, f'lg{s}', [(0, -.9, .7 * s), (.45, -2.0, .9 * s), (.1, -3.3, 1.0 * s)], .55, .38, BODY)
    M.add(f'kn{s}', lambda p, s=s: spike(p, (.55, -1.95, .9 * s), (1.2, -1.75, 1.0 * s), .2), HORN)
    M.add(f'ft{s}', lambda p, s=s: ell(p, (.35, -3.65, 1.0 * s), (.7, .25, .42)), BODY)
    for j in range(3): horn(M, f'tc{s}{j}', (.9, -3.6, (.8 + j * .2) * s), (.25, -.05, 0), (0, -.25, 0), .09, HORN, 3)
for i in range(9):  # the skirt of jagged plates
    a = (i - 4) / 4 * 1.6; b = (np.cos(a) * .75 - .1, -.75, np.sin(a) * 1.15)
    M.add(f'sk{i}', lambda p, b=b, a=a: blade_d(p, b, (np.cos(a) * .35, -1, np.sin(a) * .5), 1.35, .32, .07, (np.cos(a), .2, np.sin(a)), -.1), PLATE)
M.add('hips', lambda p: ell(p, (0, -.75, 0), (.8, .5, 1.15)), BODY)
M.add('torso', lambda p: hull(p, [(1.0, 0), (.7, 1.3), (-.7, 1.3), (-1.0, 0)], 1.6, -.6, .35), BODY)
M.add('chest', lambda p: hull(p, [(1.15, 0), (.85, .9), (.6, .9), (.6, 0)], 1.55, .35, .25), PLATE)
for j in range(4):  # ribs
    for s in (1, -1): M.add(f'rb{s}{j}', lambda p, s=s, j=j: blade_d(p, (.95, .1 - j * .22, .25 * s), (-.15, -.25, s), 1.1, .1, .05, (0, 1, 0), .35), PLATE)
M.add('core', lambda p: sphere(p, (1.0, .75, 0), .42), CORE); M.add('coreR', lambda p: ring(p, (1.02, .75, 0), 'x', .52, .1, .1), HORN)
for k in range(6): M.add(f'cs{k}', lambda p, k=k: spike(p, (1.05, .75 + np.sin(k * 1.047) * .52, np.cos(k * 1.047) * .52), (1.4, .75 + np.sin(k * 1.047) * .8, np.cos(k * 1.047) * .8), .07), GLOW)
for s in (1, -1):
    for j in range(4):  # shoulders: layered blade plates, each spiked
        M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.1 + j * .1, 1.8 - j * .22, (1.0 + j * .1) * s), (.1, -.3, s), 1.2 + j * .1, .6 - j * .08, .12, (0, 1, .2 * s), .3), PLATE if j % 2 else BODY)
        M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.4 + j * .25, 1.9, (1.4 + j * .08) * s), (-.9 + j * .3, 3.0 + (j % 2) * .4, (2.0 + j * .3) * s), .18), HORN)
    tube(M, f'ar{s}', [(0, 1.4, 1.7 * s), (.35, .3, 2.25 * s), (1.0, -.55, 2.15 * s)], .48, .34, BODY)
    for j in range(3): M.add(f'af{s}{j}', lambda p, s=s, j=j: blade_d(p, (.35 + j * .2, .3 - j * .3, 2.5 * s), (-.6, .5, .5 * s), .9 - j * .15, .18, .05, (0, 0, s), .2), HORN)
    M.add(f'hd{s}', lambda p, s=s: ell(p, (1.2, -.85, 2.15 * s), (.4, .32, .36)), BODY)
    for j in range(4):  # claws
        a = (j - 1.5) * .3
        horn(M, f'cl{s}{j}', (1.5, -.95, 2.15 * s + np.sin(a) * .3), (.38, -.2, np.sin(a) * .14), (-.3, -.5, 0), .15, HORN, 7)
rng = np.random.default_rng(17)
def studs(nm, pts, r, n, L=.18, mat_=None):
    P = np.array(pts, float)
    for i in range(n):
        t = rng.uniform(0, len(P) - 1.001); j = int(t); c = P[j] + (P[j + 1] - P[j]) * (t - j); a = rng.uniform(0, 2 * np.pi); d = np.array((np.cos(a) * .6 + .2, np.sin(a) * .8 + .3, np.sin(a * 1.7)))
        d /= np.linalg.norm(d); M.add(f'{nm}{i}', lambda p, b=tuple(c + d * r * .8), t2=tuple(c + d * (r + L)): spike(p, b, t2, .055), mat_ or HORN)
for s in (1, -1):
    studs(f'ar{s}9', [(0, 1.4, 1.7 * s), (.35, .3, 2.25 * s), (1.0, -.55, 2.15 * s)], .45, 9)
    studs(f'lg{s}9', [(0, -.9, .7 * s), (.45, -2.0, .9 * s), (.1, -3.3, 1.0 * s)], .5, 7)
studs('bk', [(-.6, 1.6, 0), (-.8, .4, 0), (-.6, -.6, 0)], .6, 14, .3)
M.add('neck', lambda p: rcone(p, (0, 1.4, 0), (.45, 2.0, 0), .5, .38), BODY)
M.add('head', lambda p: ell(p, (.55, 2.1, 0), (.55, .45, .45)), BODY)
M.add('jaw', lambda p: ell(p, (.85, 1.8, 0), (.4, .2, .34)), BODY)
for j in range(5):
    for s in (1, -1): M.add(f'fg{s}{j}', lambda p, s=s, j=j: spike(p, (.95 + j * .05, 1.75, (.08 + j * .06) * s), (1.0 + j * .05, 1.5, (.08 + j * .06) * s), .045), GLOW)
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: blade_d(p, (.85, 2.3, .05 * s), (.15, .12, s), .6, .16, .07, (0, 1, 0), -.1), HORN)
    M.add(f'ey{s}', lambda p, s=s: ell(p, (1.02, 2.17, .2 * s), (.04, .035, .12)), GLOW)
    horn(M, f'hn{s}', (.45, 2.4, .35 * s), (-.1, .28, .62 * s), (.1, .42, -.3 * s), .34, HORN, 12)   # the great horns: out, up, curling forward
    horn(M, f'h2{s}', (.2, 2.45, .2 * s), (-.35, .3, .15 * s), (-.25, -.1, .1 * s), .13, HORN, 6)
for i in range(11):  # the crown of thorns
    a = (i - 5) * .2; M.add(f'cn{i}', lambda p, a=a: blade_d(p, (.35, 2.5, np.sin(a) * .35), (-.2, 1, np.sin(a) * .9), .75 + np.cos(a * 2) * .35, .08, .035, (1, 0, 0), 0), GLOW if i % 2 else HORN)
M.add('ring', lambda p: np.maximum(ring(p, (-1.5, 1.9, 0), 'x', 2.7, .12, .2), -p[..., 1] + .2), HORN)
for i in range(13):
    a = .1 + i * .24; c = (-1.5, 1.9 + np.sin(a) * 2.7, np.cos(a) * 2.7)
    M.add(f'rt{i}', lambda p, c=c, a=a: spike(p, c, (c[0], c[1] + np.sin(a) * 1.0, c[2] + np.cos(a) * 1.0), .14), GLOW if i % 3 == 0 else HORN)
M.bake(sys.argv[1], paint(M))
