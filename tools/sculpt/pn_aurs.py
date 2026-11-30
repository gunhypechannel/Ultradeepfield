# Aurelion Ascendant (v897, remastered), after the owner's painting (tools/art_src/pn/aur_s.webp): the Bastion stood up. A colossus of
# cracked ivory plates and weathered gold: a tall spired body split down the middle by blue light, the Eternal Core burning in its chest,
# great curved blades for shoulders and arms, two vast curved arches for legs, plates of ivory hanging loose round it, halos above.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-2.6, -3.95, -3.7), (2.6, 3.95, 3.7), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
IVORY = mat((.4, .37, .31), .45, .25, v=(.45, .75, 1), a=(.45, .03)); GOLD = mat((.55, .4, .17), .25, 1); BLUE = mat((.55, .8, 1), .2, 0, e=(.3, .65, 1.2))
M.add('body', lambda p: hull(p, [(.75, 0), (.4, .65), (-.4, .65), (-.75, 0)], 1.6, -1.3, .25), IVORY)
M.add('spire', lambda p: rcone(p, (0, 1.4, 0), (0, 3.6, 0), .55, .02), IVORY)
M.add('seam', lambda p: blade_d(p, (.7, -1.2, 0), (0, 1, 0), 4.6, .07, .06, (1, 0, 0), 0), BLUE)
M.add('core', lambda p: sphere(p, (.7, .35, 0), .38), BLUE); M.add('rose', lambda p: ring(p, (.78, .35, 0), 'x', .5, .06, .08), GOLD)
M.add('pelvis', lambda p: hull(p, [(.6, 0), (.3, .55), (-.3, .55), (-.6, 0)], -1.1, -1.7, .2), GOLD)
for s in (1, -1):
    # legs: great curved arches from the hips to the ground, spread wide
    M.add(f'lg{s}', lambda p, s=s: blade_d(p, (0, -1.4, .45 * s), (.1, -1, .55 * s), 2.9, .5, .16, (1, 0, 0), -.25), IVORY)
    M.add(f'lgg{s}', lambda p, s=s: blade_d(p, (.15, -1.45, .5 * s), (.1, -1, .55 * s), 2.7, .12, .1, (1, 0, 0), -.25), GOLD)
    M.add(f'ft{s}', lambda p, s=s: ell(p, (.3, -3.75, 2.0 * s), (.55, .2, .4)), IVORY)
    # shoulders: three curved blades sweeping up and out
    for j in range(3): M.add(f'sh{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.1 + j * .12, 1.2 - j * .28, .55 * s), (-.15, .85 - j * .45, s), 2.2 - j * .35, .4, .1, (1, .2, 0), .55), GOLD if j == 1 else IVORY)
    # arms: long curved blades hanging down, a blue edge
    M.add(f'ar{s}', lambda p, s=s: blade_d(p, (.1, .6, 1.4 * s), (.2, -1, .3 * s), 2.6, .32, .12, (0, 0, s), .25), IVORY)
    M.add(f'ae{s}', lambda p, s=s: blade_d(p, (.3, .55, 1.45 * s), (.2, -1, .3 * s), 2.4, .06, .05, (0, 0, s), .25), BLUE)
M.add('head', lambda p: hull(p, [(.35, 0), (.2, .3), (-.2, .3), (-.35, 0)], 2.3, 1.55, .12), IVORY)
M.add('visor', lambda p: ell(p, (.33, 2.0, 0), (.04, .05, .22)), BLUE)
for k in range(3): M.add(f'halo{k}', lambda p, k=k: ring(p, (0, 3.0 + k * .25, 0), 'y', .8 + k * .4, .03, .045), BLUE if k == 1 else GOLD)
rng = np.random.default_rng(11)
for i in range(14):  # plates of ivory hanging loose round it
    a = i / 14 * 2 * np.pi; c = (np.cos(a) * (2.0 + rng.uniform(0, .5)) - .2, -1.5 + rng.uniform(0, 4.5), np.sin(a) * (2.6 + rng.uniform(0, .6)))
    d = (rng.normal(), rng.normal() * .5 + .5, rng.normal())
    M.add(f'pl{i}', lambda p, c=c, d=d: blade_d(p, c, d, .7 + rng.uniform(0, .4), .22, .07, (0, 1, 0), .2), IVORY if i % 3 else GOLD)
M.bake(sys.argv[1], paint(M))
