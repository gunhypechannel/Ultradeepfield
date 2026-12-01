# The Celestial Sentinel (v929), after the owner's painting (tools/art_src/an/ansent.webp): a hulking jailer in black armour traced
# with gold, a skull face with a grin of glowing gold teeth and gold eyes under a spiked crown, violet-blue spirit fire behind it;
# great spiked shoulder plates; a cloak of violet star-cloth sweeping wide to the ground; fists flung wide, each gripping a heavy gold
# chain; gold chains wound round its waist and from them a gold birdcage lantern with a fire inside; a great glyph circle behind its
# head and a ring of glyphs glowing on the ground. Front toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
M = Model((-2.6, -4.3, -4.6), (2.4, 5.4, 4.6), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
FLAME = mat((.25, .15, .6), .25, 0, e=(.12, .08, .5)); BONE = mat((.15, .13, .16), .4, .5, v=(1, .7, .3))
# the cloak: violet star-cloth sweeping wide behind and to the ground
def cloak(p):
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; w = 1.0 + 1.6 * np.clip((2.2 - y) / 6, 0, 1); xc = -.45 - .4 * (z / 2.6) ** 2 + .05 * np.sin(z * 3 + y)
    return np.maximum(np.maximum(np.abs(z) - w, np.abs(x - xc) - .14), np.maximum(-4.0 - y, y - 2.4)) * .9
M.add('cloak', cloak, VOID)
M.add('skirt', lambda p: rcone(p, (0, .3, 0), (0, -3.9, 0), .8, 1.3), mat((.04, .03, .08), .3, .6, v=(.55, .3, 1)))
for i in range(5): M.add(f'tas{i}', lambda p, i=i: blade_d(p, (.75, .1, (i - 2) * .32), (.3, -1, (i - 2) * .1), 2.6 - abs(i - 2) * .5, .18, .05, (1, 0, 0), 0), GOLD)
# the torso: barrel chest of black plate with gold rib traces
M.add('chest', lambda p: ell(p, (0, 1.7, 0), (1.0, 1.2, 1.35)), OBS)
for j in range(5):
    for s in (1, -1): M.add(f'rb{s}{j}', lambda p, s=s, j=j: blade_d(p, (.95, 2.3 - j * .3, .08 * s), (-.25, -.2, s), 1.15 - j * .1, .09, .05, (1, 0, 0), .35), GOLD)
M.add('gemc', lambda p: ell(p, (1.0, 2.4, 0), (.07, .15, .15)), EMBER)
for s in (1, -1): M.add(f'gem{s}', lambda p, s=s: ell(p, (.45, 2.55, .75 * s), (.12, .12, .12)), VIOLET)
# waist chains, and the birdcage lantern hanging from them
for k in range(3): M.add(f'wc{k}', lambda p, k=k: ring(p, (.05, .55 - k * .18, 0), 'y', .92 + k * .06, .05, .05), GOLDP)
chain(M, 'wl', [(.95, .5, -.5), (1.1, .0, -.2), (1.05, -.5, 0)], .12)
CC = np.array((1.15, -1.45, 0), f32)
M.add('cagetop', lambda p: rcone(p, tuple(CC + [0, .65, 0]), tuple(CC + [0, .95, 0]), .45, .08), GOLD)
M.add('cagebot', lambda p: cyl(p, tuple(CC + [0, -.65, 0]), 'y', .5, .06), GOLD)
for k in range(3): M.add(f'cager{k}', lambda p, k=k: ring(p, tuple(CC + [0, -.4 + k * .4, 0]), 'y', .47, .03, .03), GOLD)
for i in range(12):
    a = i / 12 * 2 * np.pi; M.add(f'bar{i}', lambda p, a=a: cap(p, tuple(CC + [np.cos(a) * .47, -.62, np.sin(a) * .47]), tuple(CC + [np.cos(a) * .44, .62, np.sin(a) * .44]), .025), GOLDP)
M.add('cagefire', lambda p: ell(p, tuple(CC + [0, -.1, 0]), (.24, .38, .24)), EMBER)
# the shoulders: great spiked plates
for s in (1, -1):
    M.add(f'pd{s}', lambda p, s=s: ell(p, (0, 2.5, 1.25 * s), (.95, .7, .85)), OBS)
    M.add(f'pdr{s}', lambda p, s=s: ring(p, (0, 2.4, 1.15 * s), 'z', .62, .06, .06), GOLD)
    for i in range(6): horn(M, f'ps{s}{i}', (-.5 + i * .22, 2.9, 1.3 * s), (0, .25, .2 * s), (.15, -.05, .25 * s), .14, GOLDP, 5)
    tube(M, f'ar{s}', [(0, 2.25, 1.6 * s), (.15, 2.05, 2.4 * s), (.3, 2.0, 3.0 * s)], .45, .38, OBS)
    for k in range(3): M.add(f'bnd{s}{k}', lambda p, s=s, k=k: ring(p, (.15, 2.05, (2.2 + k * .3) * s), 'z', .43, .04, .04), GOLD)
    M.add(f'fist{s}', lambda p, s=s: ell(p, (.4, 2.2, 3.35 * s), (.55, .6, .5)), OBS)
    for k in range(4): M.add(f'kn{s}{k}', lambda p, s=s, k=k: ell(p, (.9, 2.55 - k * .22, 3.35 * s), (.12, .1, .16)), GOLD)
    chain(M, f'ch{s}', [(.5, 1.9, 3.4 * s), (.8, .2, 3.9 * s), (.6, -2.0, 4.1 * s), (.3, -4.0, 3.9 * s)], .32)
    chain(M, f'cu{s}', [(.4, 2.75, 3.4 * s), (.1, 4.2, 4.1 * s)], .26)
# the head: a skull with a grin of gold teeth, gold eyes, a spiked crown, violet fire streaming back
M.add('head', lambda p: ell(p, (.2, 3.3, 0), (.55, .62, .5)), BONE)
M.add('jaw', lambda p: ell(p, (.42, 2.88, 0), (.38, .26, .4)), BONE)
for s in (1, -1): M.add(f'eye{s}', lambda p, s=s: ell(p, (.72, 3.38, .19 * s), (.06, .08, .12)), EMBER)
for i in range(9): M.add(f'tt{i}', lambda p, i=i: box(p, (.78, 2.95, (i - 4) * .07), (.04, .13 - .012 * abs(i - 4), .025), .01), EMBER)
M.add('crown', lambda p: ring(p, (.15, 3.8, 0), 'y', .5, .1, .07), GOLD)
for i in range(10):
    a = i / 10 * 2 * np.pi; c = (.15 + np.cos(a) * .5, 3.85, np.sin(a) * .5)
    M.add(f'cs{i}', lambda p, c=c, a=a, i=i: spike(p, c, (c[0] + np.cos(a) * .1, c[1] + (.8 if i % 2 == 0 else .45), c[2] + np.sin(a) * .1), .09), GOLDP)
for i in range(13):
    a = (i / 12 - .5) * 2.6; b = (-.3, 3.7, np.sin(a) * .45)
    M.add(f'fl{i}', lambda p, b=b, a=a: blade_d(p, b, (-.5, 1, np.sin(a) * .7), 1.0 + .4 * np.cos(a * 1.3), .12, .04, (1, 0, 0), .25), FLAME)
# the glyph circle behind the head, and the glyphs on the ground
glyph_ring(M, 'h1', (-1.0, 3.3, 0), 'x', 2.1, .07, 40)
glyph_ring(M, 'h2', (-1.1, 3.3, 0), 'x', 1.3, .05, 24)
for i in range(8):
    a = i / 8 * 2 * np.pi; M.add(f'hsp{i}', lambda p, a=a: cap(p, (-1.05, 3.3 + np.sin(a) * 1.3, np.cos(a) * 1.3), (-1.05, 3.3 + np.sin(a) * 2.1, np.cos(a) * 2.1), .025), GOLDP)
glyph_ring(M, 'g', (.3, -4.05, 0), 'y', 2.6, .04, 48)
M.bake(sys.argv[1], apaint(M))
