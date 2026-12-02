# Ifryx, the Celestial Flame / the Infernal Sovereign (v897, remastered), after the owner's painting (tools/art_src/pn/ifx_f.webp):
# a colossal horned god hunched forward: plated chest and ribs, shoulders of layered blade armour bristling with spikes, heavy arms
# finned with blades, hands of long hooked claws, a fanged skull under a brow ridge, two vast horns curling out and forward, a crown of
# thorns, a ring of thorns behind, a burning core in its chest, a skirt of jagged plates.
# Infernal (argv[3] == 'f'): obsidian split with molten red-orange. Celestial: ivory-gold split with white-gold, the core a small sun.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-2.9, -3.95, -4.2), (3.4, 5.6, 4.2), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F:
    BODY = mat((.03, .022, .02), .3, .6, e=(.05, .008, .002)); PLATE = mat((.05, .035, .03), .25, .7, e=(.04, .006, .001)); HORN = mat((.05, .035, .03), .3, .55)   # v958 obsidian, its lava drawn per pixel
    CORE = mat((1, .35, .1), .2, 0, e=(1.4, .3, .05)); GLOW = mat((1, .25, .05), .2, 0, e=(1.3, .18, .03))
else:
    BODY = mat((.17, .13, .08), .35, .55, e=(.04, .03, .01)); PLATE = mat((.3, .23, .11), .25, .85, e=(.03, .022, .008)); HORN = mat((.26, .2, .1), .3, .75)   # v958 ivory-gold, its fire drawn per pixel
    CORE = mat((1, .95, .8), .2, 0, e=(1.2, 1.0, .6)); GLOW = mat((1, .88, .5), .2, 0, e=(1.1, .85, .4))
# v966 as the painting stands: a hunched colossus, its shoulders a mountain of layered crescent plates higher than its head; the head low
# and thrust forward under a crown of great curving horns; the arms reaching for the viewer, the hands armoured, each with four huge hooked
# scythe talons; a burning orb set off-centre in its chest; ribs and plates everywhere; the ring of thorns behind
for s in (1, -1):  # legs: thick, plated, spiked at the knee
    tube(M, f'lg{s}', [(0, -.9, .8 * s), (.5, -2.0, 1.05 * s), (.1, -3.3, 1.15 * s)], .66, .44, BODY)
    M.add(f'kn{s}', lambda p, s=s: spike(p, (.65, -1.95, 1.05 * s), (1.45, -1.7, 1.2 * s), .24), HORN)
    M.add(f'ft{s}', lambda p, s=s: ell(p, (.4, -3.65, 1.15 * s), (.78, .27, .48)), BODY)
    for j in range(3): horn(M, f'tc{s}{j}', (1.0, -3.6, (.92 + j * .22) * s), (.28, -.04, 0), (0, -.25, 0), .1, HORN, 3)
for i in range(9):  # the skirt of jagged plates
    a = (i - 4) / 4 * 1.6; b = (np.cos(a) * .8 - .1, -.75, np.sin(a) * 1.25)
    M.add(f'sk{i}', lambda p, b=b, a=a: blade_d(p, b, (np.cos(a) * .35, -1, np.sin(a) * .5), 1.45, .34, .07, (np.cos(a), .2, np.sin(a)), -.1), PLATE)
M.add('hips', lambda p: ell(p, (0, -.75, 0), (.85, .55, 1.25)), BODY)
# the torso hunched: a deep chest leaning forward under a great hump of back and shoulder
M.add('torso', lambda p: smin(smin(hull(p, [(1.05, 0), (.75, 1.35), (-.75, 1.35), (-1.0, 0)], 1.5, -.6, .35), ell(p, (-.35, 1.55, 0), (1.05, 1.0, 1.65)), .35), ell(p, (.55, .9, 0), (.75, .8, 1.2)), .3), BODY)
M.add('chest', lambda p: hull(p, [(1.25, 0), (.95, .9), (.7, .9), (.7, 0)], 1.45, .25, .25), PLATE)
for j in range(5):  # ribs: crescent plates curving round its flanks
    for s in (1, -1): M.add(f'rb{s}{j}', lambda p, s=s, j=j: blade_d(p, (1.05, .35 - j * .22, .2 * s), (-.2, -.3, s), 1.35, .12, .05, (0, 1, 0), .4), PLATE)
M.add('core', lambda p: sphere(p, (1.2, .85, -.55), .46), CORE); M.add('coreR', lambda p: ring(p, (1.22, .85, -.55), 'x', .56, .1, .1), HORN)
for k in range(8): M.add(f'cs{k}', lambda p, k=k: spike(p, (1.25, .85 + np.sin(k * .785) * .56, -.55 + np.cos(k * .785) * .56), (1.6, .85 + np.sin(k * .785) * .9, -.55 + np.cos(k * .785) * .9), .07), GLOW)
for s in (1, -1):
    for j in range(5):  # the shoulders: a mountain of layered crescent plates, each arching out and down, higher than the head
        M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.25 + j * .16, 2.95 - j * .3, (.85 + j * .22) * s), (.08, .3 - j * .1, s), 2.3 - j * .15, .8 - j * .08, .14, (0, 1, .3 * s), .75), PLATE if j % 2 else BODY)
    M.add(f'pm{s}', lambda p, s=s: ell(p, (-.1, 2.3, 1.6 * s), (.95, .8, .9)), BODY)   # the shoulder's mass, towering over the head
    for j in range(4):
        M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.3 + j * .22, 2.9 - j * .22, (1.25 + j * .22) * s), (-.85 + j * .2, 4.1 - j * .28, (1.9 + j * .38) * s), .2), HORN)
    # the arms reaching for the viewer
    tube(M, f'ar{s}', [(0, 1.9, 1.9 * s), (.6, .9, 3.1 * s), (1.3, -.1, 2.6 * s)], .64, .46, BODY)
    for j in range(3): M.add(f'af{s}{j}', lambda p, s=s, j=j: blade_d(p, (.6 + j * .25, .85 - j * .3, 3.5 * s), (-.4, .6, .5 * s), 1.1 - j * .15, .22, .05, (1, 0, 0), .2), HORN)
    M.add(f'hd{s}', lambda p, s=s: ell(p, (1.45, -.2, 2.65 * s), (.5, .5, .5)), BODY)
    for j in range(4):  # the talons: four huge hooked scythes
        a = (j - 1.5) * .3
        horn(M, f'cl{s}{j}', (1.6 + np.cos(a) * .1, -.25 + (j - 1.5) * .24, 2.6 * s), (.15, -.12, .38 * s), (.1, -.45, -.22 * s), .22, HORN, 8)   # out from the hand, hooking down and in, in the picture's plane
rng = np.random.default_rng(17)
def studs(nm, pts, r, n, L=.18, mat_=None):
    P = np.array(pts, float)
    for i in range(n):
        t = rng.uniform(0, len(P) - 1.001); j = int(t); c = P[j] + (P[j + 1] - P[j]) * (t - j); a = rng.uniform(0, 2 * np.pi); d = np.array((np.cos(a) * .6 + .2, np.sin(a) * .8 + .3, np.sin(a * 1.7)))
        d /= np.linalg.norm(d); M.add(f'{nm}{i}', lambda p, b=tuple(c + d * r * .8), t2=tuple(c + d * (r + L)): spike(p, b, t2, .06), mat_ or HORN)
for s in (1, -1):
    studs(f'ar{s}9', [(0, 1.9, 1.9 * s), (.6, .9, 3.1 * s), (1.3, -.1, 2.6 * s)], .57, 9)
    studs(f'lg{s}9', [(0, -.9, .8 * s), (.5, -2.0, 1.05 * s), (.1, -3.3, 1.15 * s)], .6, 7)
studs('bk', [(-.9, 2.2, 0), (-1.1, .8, 0), (-.7, -.6, 0)], .7, 16, .35)
# the head: low and thrust forward from under the shoulders, a long skull, a fanged maw, burning eyes
M.add('neck', lambda p: rcone(p, (0, 1.3, 0), (.8, 1.15, 0), .58, .42), BODY)
M.add('head', lambda p: smin(ell(p, (1.0, 1.2, 0), (.58, .44, .44)), ell(p, (1.35, 1.08, 0), (.35, .26, .3)), .15), BODY)
M.add('jaw', lambda p: ell(p, (1.32, .82, 0), (.42, .18, .33)), BODY)
for j in range(5):
    for s in (1, -1): M.add(f'fg{s}{j}', lambda p, s=s, j=j: spike(p, (1.42 + j * .05, .92, (.07 + j * .06) * s), (1.47 + j * .05, .65, (.07 + j * .06) * s), .05), GLOW)
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: blade_d(p, (1.4, 1.38, .05 * s), (.1, .15, s), .65, .17, .07, (0, 1, 0), -.1), HORN)
    M.add(f'ey{s}', lambda p, s=s: ell(p, (1.55, 1.25, .2 * s), (.05, .04, .13)), GLOW)
    horn(M, f'hn{s}', (.9, 1.5, .32 * s), (-.05, .3, .6 * s), (.05, .42, -.15 * s), .32, HORN, 9)    # the great horns: out, up, curling in
    horn(M, f'h2{s}', (.75, 1.6, .2 * s), (-.25, .38, .22 * s), (-.3, .12, .04 * s), .15, HORN, 6)
for i in range(11):  # the crown of thorns between the horns
    a = (i - 5) * .2; M.add(f'cn{i}', lambda p, a=a: blade_d(p, (.85, 1.6, np.sin(a) * .3), (-.1, 1, np.sin(a) * .9), .8 + np.cos(a * 2) * .4, .08, .035, (1, 0, 0), 0), GLOW if i % 2 else HORN)
M.add('ring', lambda p: np.maximum(ring(p, (-1.7, 2.1, 0), 'x', 3.0, .13, .2), -p[..., 1] + .4), HORN)
for i in range(13):
    a = .1 + i * .24; c = (-1.7, 2.1 + np.sin(a) * 3.0, np.cos(a) * 3.0)
    M.add(f'rt{i}', lambda p, c=c, a=a: spike(p, c, (c[0], c[1] + np.sin(a) * 1.1, c[2] + np.cos(a) * 1.1), .15), GLOW if i % 3 == 0 else HORN)
M.bake(sys.argv[1], paint(M))
