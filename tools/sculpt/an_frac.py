# The Fractured Beast (v929), after the owner's painting (tools/art_src/an/anfrac.webp): a crouching lion-beast of cracked black stone,
# violet lightning running in every crack; a white mane, gold horns curving forward, a roaring jaw of gold fangs, glowing blue eyes;
# heavy engraved gold shackles round its neck, shoulders and limbs with chains trailing; gold-clawed paws; its flank torn open on a
# swirling violet void; shards of its back broken loose and floating up off its spine; a long segmented tail curling up behind.
# Front toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
M = Model((-5.2, -2.6, -2.6), (4.2, 3.4, 2.6), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
ROCK = mat((.035, .028, .045), .55, .35, v=(.8, .35, 1.4), a=(.75, .03)); MAW = mat((.15, .01, .05), .5, 0, e=(.2, .01, .06))
# the body: a long crouched torso, chest low and forward, haunches up
M.add('chest', lambda p: ell(p, (1.2, .2, 0), (1.3, 1.05, 1.05)), ROCK, .25)
M.add('belly', lambda p: ell(p, (-.4, .25, 0), (1.5, .85, .9)), ROCK, .25)
M.add('hips', lambda p: ell(p, (-1.9, .55, 0), (1.0, .95, .9)), ROCK, .25)
M.add('void', lambda p: ell(p, (-.4, .3, .8), (.55, .5, .12)), mat((.02, .01, .06), .2, 0, e=(.06, .02, .18)))
for k in range(9):  # the swirl of the void in its flank
    a = k / 9 * 2 * np.pi; M.add(f'vs{k}', lambda p, a=a: tube_d(p, [(-.4 + np.cos(a + q * 1.2) * (.08 + q * .17), .3 + np.sin(a + q * 1.2) * (.08 + q * .15), .9) for q in np.linspace(0, 2.6, 5)], .045, .015), VIOLET)
M.add('vcore', lambda p: sphere(p, (-.4, .3, .88), .09), EMBER)
glyph_ring(M, 'vr', (-.4, .3, .82), 'z', .62, .04, 14, VIOLET)
# legs: forelegs splayed forward, hind legs crouched, gold-clawed paws
for s in (1, -1):
    tube(M, f'fl{s}', [(1.6, -.1, .8 * s), (2.1, -1.0, 1.25 * s), (2.5, -1.9, 1.4 * s)], .58, .42, ROCK)
    tube(M, f'hl{s}', [(-1.9, .2, .75 * s), (-1.3, -.9, 1.05 * s), (-2.0, -1.9, 1.15 * s)], .5, .32, ROCK)
    for (nm, c) in (('fp', (2.7, -2.05, 1.35 * s)), ('hp', (-1.8, -2.05, 1.2 * s))):
        M.add(f'{nm}{s}', lambda p, c=c: ell(p, c, (.5, .25, .42)), ROCK)
        for k in range(4):
            b = (c[0] + .35, c[1] + .05, c[2] + (k - 1.5) * .24); M.add(f'{nm}c{s}{k}', lambda p, b=b: tube_d(p, [b, (b[0] + .35, b[1] + .05, b[2]), (b[0] + .7, b[1] - .3, b[2])], .1, .01), GOLDP)
    for (nm, c, ax) in (('sf', (2.1, -1.0, 1.15 * s), 'y'), ('sh', (-1.3, -.9, 1.05 * s), 'y')):
        M.add(f'{nm}{s}', lambda p, c=c: ring(p, c, 'y', .42, .14, .08), GOLD)
    M.add(f'shd{s}', lambda p, s=s: ring(p, (1.0, .6, .0), 'x', 1.08, .22, .09), GOLD)
    chain(M, f'lc{s}', [(2.1, -1.0, 1.5 * s), (1.5, -2.1, 2.1 * s)], .14)
# the neck shackle and chains
M.add('collar', lambda p: ring(p, (2.0, .85, 0), 'x', .85, .18, .1), GOLD)
M.add('collarg', lambda p: ring(p, (2.0, .85, 0), 'x', .9, .05, .05), EMBER)
chain(M, 'cc1', [(2.1, .2, -.7), (2.4, -.8, -2.2), (2.0, -2.2, -2.4)], .15)
chain(M, 'cc2', [(2.1, 1.5, .4), (1.2, 2.6, 1.6)], .14)
# the head: a lion's skull of stone, white mane, gold horns forward, roaring jaws
M.add('head', lambda p: ell(p, (2.75, 1.3, 0), (.9, .72, .72)), ROCK)
M.add('muzzle', lambda p: ell(p, (3.55, 1.15, 0), (.62, .32, .45)), ROCK)
M.add('jaw', lambda p: rcone(p, (2.8, .6, 0), (3.7, -.15, 0), .36, .22), ROCK)
M.add('mouth', lambda p: ell(p, (3.35, .6, 0), (.4, .22, .26)), MAW)
for k in range(5):
    for s in (1, -1):
        b = (3.2 + k * .16, .88, .3 * s - k * .04 * s); M.add(f'ft{k}{s}', lambda p, b=b, k=k: spike(p, b, (b[0] + .04, b[1] - .45 + .05 * k, b[2]), .07), GOLDP)
        b2 = (3.1 + k * .14, .2 - k * .07, .26 * s - k * .03 * s); M.add(f'fb{k}{s}', lambda p, b2=b2: spike(p, b2, (b2[0], b2[1] + .36, b2[2]), .06), GOLDP)
for s in (1, -1):
    M.add(f'eye{s}', lambda p, s=s: ell(p, (3.3, 1.55, .36 * s), (.1, .06, .08)), SPIRIT)
    horn(M, f'hn{s}', (2.9, 1.85, .45 * s), (-.15, .32, .12 * s), (-.35, .05, .08 * s), .19, GOLDP, 6)
    horn(M, f'hc{s}', (2.95, 1.0, .5 * s), (.1, -.05, .28 * s), (.2, .1, .1 * s), .12, GOLDP, 4)
for j in range(2):
    for i in range(22):  # the white mane, flowing back
        a = i / 22 * 2 * np.pi + j * .14; c = (2.3 - j * .45, 1.1 + np.sin(a) * (.8 + j * .1), np.cos(a) * (.8 + j * .1))
        M.add(f'mn{j}{i}', lambda p, c=c, a=a, j=j: blade_d(p, c, (-1, np.sin(a) * .7 + .4, np.cos(a) * .7), 1.3 + .3 * j, .26, .06, (np.sin(a) * .3, 1, 0), .25), MANE)
# shards of its back broken loose and rising off the spine
for i in range(9):
    x = 1.5 - i * .45; y = 1.35 + .15 * np.sin(i * 1.7) + (.5 if i % 2 else 0)
    horn(M, f'sh{i}', (x, y, .15 * np.sin(i * 2.3)), (-.05, .28, .05 * np.cos(i)), (-.3, .05, 0), .2, ROCK, 5)
    M.add(f'shg{i}', lambda p, x=x, y=y: ell(p, (x, y - .08, 0), (.12, .05, .12)), VIOLET)
# the long segmented tail, curling up behind
TP = [(-2.7, .9, 0)]
for i in range(12):
    t = i / 11; TP.append((-2.7 - 1.5 * np.sin(t * 2.2), .9 + 2.2 * t * t, .8 * np.sin(t * 3)))
for i in range(len(TP) - 1):
    r = .3 * (1 - i / 13) + .06; M.add(f'tl{i}', lambda p, a=TP[i], b=TP[i + 1], r=r: ell(p, tuple((np.array(a) + np.array(b)) / 2), (r * 1.3, r * 1.1, r * 1.1)), ROCK)
    if i % 3 == 1: M.add(f'tb{i}', lambda p, c=TP[i], r=r: sphere(p, c, r * 1.2), GOLD)
M.add('tailspike', lambda p: spike(p, TP[-1], (TP[-1][0] + .3, TP[-1][1] + .8, TP[-1][2]), .14), GOLDP)
M.bake(sys.argv[1], apaint(M))
