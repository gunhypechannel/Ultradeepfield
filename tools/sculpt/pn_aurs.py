# Aurelion Ascendant (v897), after the owner's painting (tools/art_src/pn/aur_s.webp): the Bastion stood up. A giant of cracked ivory stone
# and weathered gold, legs like towers, a cathedral for a chest with the Eternal Core burning blue in it, crescent walls for shoulders,
# a spired crest for a head, halo rings above and floating stones round it.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-2.4, -3.9, -3.4), (2.4, 3.9, 3.4), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
IVORY = mat((.5, .47, .4), .45, .2, v=(.45, .75, 1), a=(.44, .03)); GOLD = mat((.6, .45, .2), .25, 1); BLUE = mat((.6, .85, 1), .2, 0, e=(.3, .65, 1.1))
for s in (1, -1):
    M.add(f'leg{s}', lambda p, s=s: hull(p, [(.5, 0), (.4, .45), (-.4, .45), (-.5, 0)], -.9, -3.5, .12, c=(0, 0, .85 * s)), IVORY)
    M.add(f'knee{s}', lambda p, s=s: sphere(p, (.3, -2.0, .85 * s), .42), GOLD)
    M.add(f'ft{s}', lambda p, s=s: box(p, (.2, -3.7, .9 * s), (.75, .2, .5), .06), IVORY)
M.add('chest', lambda p: hull(p, [(.8, 0), (.6, 1.1), (-.6, 1.1), (-.8, 0)], 1.4, -1.0, .2), IVORY)
M.add('core', lambda p: sphere(p, (.75, .3, 0), .4), BLUE); M.add('rose', lambda p: ring(p, (.85, .3, 0), 'x', .52, .06, .08), GOLD)
for i in range(5): M.add(f'sp{i}', lambda p, i=i: rcone(p, (-.2, 1.3, (i - 2) * .35), (-.25, 2.2 + (2 - abs(i - 2)) * .5, (i - 2) * .38), .12, .01), IVORY if i % 2 else GOLD)
for s in (1, -1):  # crescent shoulders and the arms
    for j in range(3): M.add(f'cs{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.1 + j * .15, 1.35 - j * .25, (1.0 + j * .1) * s), (-.2, .9 - j * .4, s * .8), 2.0 - j * .4, .38, .1, (1, 0, 0), .6), IVORY if j != 1 else GOLD)
    tube(M, f'ar{s}', [(0, .9, 1.45 * s), (.2, -.3, 1.8 * s), (.6, -1.4, 1.7 * s)], .36, .26, IVORY)
    M.add(f'hd{s}', lambda p, s=s: sphere(p, (.65, -1.6, 1.7 * s), .33), GOLD)
M.add('head', lambda p: hull(p, [(.35, 0), (.25, .3), (-.25, .3), (-.35, 0)], 2.4, 1.5, .1), IVORY)
M.add('visor', lambda p: box(p, (.36, 2.05, 0), (.03, .06, .22), .02), BLUE)
M.add('crest', lambda p: rcone(p, (-.05, 2.3, 0), (-.25, 3.4, 0), .2, .01), GOLD)
for k in range(3): M.add(f'halo{k}', lambda p, k=k: ring(p, (0, 3.1 + k * .22, 0), 'y', .7 + k * .38, .03, .04), GOLD)
for i in range(6):
    a = i / 6 * 2 * np.pi; c = (np.cos(a) * 2.2 - .3, -.5 + (i % 3) * 1.1, np.sin(a) * 2.9)
    M.add(f'st{i}', lambda p, c=c: box(p, c, (.22, .3, .18), .06) - noise3(p, 6, i) * .04, IVORY)
M.bake(sys.argv[1], paint(M))
