# The Celestial Executioner (v929), after the owner's painting (tools/art_src/an/anexec.webp): a towering crowned judge with a gaunt
# blue-grey face and white-blue spirit fire for hair, a gold spiked crown; great mantles of red and blue feathers rising from his
# shoulders like wings; a chest of gold-traced scale armour with a blue gem; arms flung wide, each fist closed round a massive gold
# chain that falls to the ground; a long robe of layered red/blue/violet feathers to the floor, a column of gold light at its foot;
# behind him two spiked glyph halos. Front toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
M = Model((-2.4, -4.3, -4.4), (2.2, 5.6, 4.4), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
BLUEF = mat((.05, .07, .22), .3, .6, v=(.4, .6, 1)); CRIMD = mat((.42, .02, .05), .3, .5, v=(1, .35, .25)); SKIN = mat((.22, .26, .4), .55, .2); FLAME = mat((.1, .2, .6), .25, 0, e=(.04, .14, .55))
# the robe: a long bell of layered feathers to the ground
M.add('robe', lambda p: rcone(p, (0, 1.0, 0), (0, -3.6, 0), .75, 1.45), mat((.03, .03, .1), .3, .4, e=(.02, .02, .07)))
for j in range(5):
    y0 = .6 - j * .9
    for i in range(14):
        a = i / 14 * 2 * np.pi + j * .22; r0 = .8 + j * .2; d = (np.cos(a), -1.4, np.sin(a))
        M.add(f'rf{j}{i}', lambda p, a=a, r0=r0, y0=y0, d=d: blade_d(p, (np.cos(a) * r0, y0, np.sin(a) * r0), d, 1.2, .26, .06, (np.cos(a), .3, np.sin(a)), .15), CRIMD if (i + j) % 3 == 0 else BLUEF)
M.add('belt', lambda p: ring(p, (0, .85, 0), 'y', .78, .12, .08), GOLD)
M.add('tasset', lambda p: blade_d(p, (.7, .8, 0), (.25, -1, 0), 2.4, .3, .08, (1, 0, 0), 0), GOLD)
# the chest: scale armour, gold traces, the blue gem
M.add('chest', lambda p: ell(p, (0, 1.75, 0), (.7, .95, .95)), OBS)
for j in range(4):
    for s in (1, -1): M.add(f'sc{s}{j}', lambda p, s=s, j=j: blade_d(p, (.55, 2.3 - j * .3, .1 * s), (-.15, -.6, s), .75 - j * .08, .14, .04, (1, 0, 0), .2), GOLD)
for j in range(5): M.add(f'rib{j}', lambda p, j=j: ring(p, (.05, 2.35 - j * .3, 0), 'y', .68 - abs(j - 1.5) * .05, .025, .03), GOLD)
M.add('sternum', lambda p: cap(p, (.68, 2.45, 0), (.62, 1.1, 0), .05), GOLD)
M.add('gem', lambda p: ell(p, (.7, 1.95, 0), (.06, .18, .12)), SPIRIT)
M.add('neckg', lambda p: ring(p, (0, 2.6, 0), 'y', .32, .08, .07), GOLD)
# the head: gaunt, skull-like, blue spirit fire for hair, a spiked gold crown
M.add('head', lambda p: ell(p, (.12, 3.0, 0), (.3, .38, .28)), SKIN)
M.add('jaw', lambda p: ell(p, (.25, 2.78, 0), (.18, .14, .2)), SKIN)
for s in (1, -1): M.add(f'eye{s}', lambda p, s=s: ell(p, (.39, 3.04, .1 * s), (.03, .03, .055)), SPIRIT)
M.add('teeth', lambda p: box(p, (.4, 2.82, 0), (.02, .03, .1), .01), mat((.85, .8, .6), .4, .2))
M.add('crown', lambda p: ring(p, (.08, 3.25, 0), 'y', .27, .06, .05), GOLD)
for i in range(9):
    a = i / 9 * 2 * np.pi; c = (.08 + np.cos(a) * .27, 3.28, np.sin(a) * .27)
    M.add(f'cs{i}', lambda p, c=c, a=a: spike(p, c, (c[0] + np.cos(a) * .08, c[1] + (.42 if i % 2 == 0 else .25), c[2] + np.sin(a) * .08), .055), GOLDP)
for i in range(15):  # the spirit fire: tongues rising and streaming back from the head
    a = (i / 14 - .5) * 2.6; b = (-.05 - .1 * abs(a), 3.15, np.sin(a) * .32)
    M.add(f'fl{i}', lambda p, b=b, a=a: blade_d(p, b, (-.35, 1, np.sin(a) * .6), .95 + .35 * np.cos(a * 1.3), .1, .035, (1, 0, 0), .25), FLAME)
# the shoulders: feather mantles rising like wings, red over blue
for s in (1, -1):
    M.add(f'pd{s}', lambda p, s=s: ell(p, (0, 2.3, .95 * s), (.55, .45, .5)), GOLD)
    for j in range(4):
        for i in range(9):
            t = i / 8; d = (-.15 - .25 * j, .1 + 1.1 * t, s * (1 - .6 * t)); b = (.15 - .22 * j, 2.3 + .12 * j, (1.0 + .12 * j) * s)
            M.add(f'wf{s}{j}{i}', lambda p, b=b, d=d, j=j, i=i: blade_d(p, b, d, 2.3 - .35 * j + .25 * np.sin(i * 1.7), .26, .05, (1, .2, 0), -.12), CRIMD if (i + j) % 2 else BLUEF)
    # the arms flung wide, fists up, each closing round a chain
    tube(M, f'ar{s}', [(0, 2.2, 1.05 * s), (.1, 2.0, 1.8 * s), (.25, 1.95, 2.55 * s)], .4, .34, OBS)
    M.add(f'cuf{s}', lambda p, s=s: ring(p, (.22, 1.97, 2.35 * s), 'z', .3, .12, .07), GOLD)
    M.add(f'fist{s}', lambda p, s=s: ell(p, (.3, 2.15, 2.9 * s), (.46, .52, .42)), OBS)
    for k in range(4): M.add(f'kn{s}{k}', lambda p, s=s, k=k: ell(p, (.72, 2.45 - k * .17, 2.9 * s), (.1, .08, .14)), GOLD)
    chain(M, f'ch{s}', [(.4, 1.8, 2.9 * s), (.6, .2, 3.3 * s), (.4, -1.8, 3.5 * s), (.1, -3.8, 3.3 * s)], .3)
    chain(M, f'cu{s}', [(.3, 2.6, 2.9 * s), (-.2, 3.9, 3.7 * s)], .26)
# the glyph halos behind him, spiked
glyph_ring(M, 'h1', (-.8, 2.9, 0), 'x', 1.3, .05, 28)
glyph_ring(M, 'h2', (-1.1, 2.4, 0), 'x', 2.9, .08, 44)
for i in range(8):
    a = i / 8 * 2 * np.pi + .39; c = (-1.1, 2.4 + np.sin(a) * 2.9, np.cos(a) * 2.9)
    M.add(f'hs{i}', lambda p, c=c, a=a: spike(p, c, (c[0], c[1] + np.sin(a) * 1.3, c[2] + np.cos(a) * 1.3), .11), GOLDP)
# the column of gold light at his feet
M.add('beam', lambda p: rcone(p, (.3, -3.7, 0), (.3, -1.2, 0), .35, .05), EMBER)
M.bake(sys.argv[1], apaint(M))
