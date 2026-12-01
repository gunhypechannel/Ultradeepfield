# Anima's places (v929), after the owner's paintings (tools/art_src/an/anport.webp, anobs.webp, ananc.webp, andcor.webp):
#   portal   the Dimensional Portal: a great gold-and-black ring gate set on a floating island of gothic spires, a violet vortex in it,
#            chained to towers on either side, a stair running down to it, falls of blue light pouring off the island's edges
#   obs      the Ancient Observatory: a floating gothic citadel of tiered gold balconies and blue crystal colonnades, two great towers,
#            an armillary of gold rings round a violet sphere above its heart, light pouring from beneath it
#   anchor   the Celestial Anchor: a colossal gold-and-silver anchor, a crystal orb in rings at its crown, chains running from it
#   core     the Dimensional Core: a vast eye of violet and blue with a black pupil and a star at its heart, lids of blue-violet feathered
#            plates edged in gold, a crest above and a spine below, gold glyph rings and chains around it
# Front toward +x, up +y.   python3 an_places.py <out> <vox> <portal|obs|anchor|core>
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
K = sys.argv[3] if len(sys.argv) > 3 else 'portal'
vox = float(sys.argv[2]) if len(sys.argv) > 2 else .045
CRYS = mat((.008, .015, .06), .12, .3, e=(.008, .025, .12), v=(.2, .45, 1.0)); FALL = mat((.2, .4, .9), .2, 0, e=(.1, .3, .85))
DARK = mat((.06, .045, .08), .3, .85, v=(1, .7, .3)); SILV = mat((.16, .17, .24), .25, .95, v=(.45, .8, 1.5), a=(.35, .02))
def tower(M, nm, x, z, y0, h, r, roofh=.9):
    M.add(nm, lambda p: cyl(p, (x, y0 + h / 2, z), 'y', r, h / 2), CRYS)
    for k in range(int(h / .45)): M.add(f'{nm}b{k}', lambda p, k=k: ring(p, (x, y0 + .2 + k * .45, z), 'y', r * 1.02, .025, .03), GOLD)
    M.add(f'{nm}r', lambda p: spike(p, (x, y0 + h, z), (x, y0 + h + roofh, z), r * 1.15), DARK)
    M.add(f'{nm}t', lambda p: spike(p, (x, y0 + h + roofh * .7, z), (x, y0 + h + roofh * 1.5, z), r * .25), GOLDP)
    for i in range(4):
        a = i / 4 * 2 * np.pi + .4; M.add(f'{nm}p{i}', lambda p, a=a: spike(p, (x + np.cos(a) * r, y0 + h - .1, z + np.sin(a) * r), (x + np.cos(a) * r * 1.3, y0 + h + roofh * .6, z + np.sin(a) * r * 1.3), r * .2), GOLDP)
def island(M, nm, R, y, th):
    # a floating slab of dark stone with gold trim, crystal spikes hanging under it, falls of light from its rim
    M.add(nm, lambda p: np.maximum(cyl(p, (0, y - th / 2, 0), 'y', R, th / 2, .05), (L(p[..., [0, 2]]) - R) * .9 + (y - p[..., 1]) * .35 - .02), DARK)
    M.add(nm + 'rim', lambda p: ring(p, (0, y - .05, 0), 'y', R, .07, .06), GOLD)
    for i in range(16):
        a = i / 16 * 2 * np.pi; r = R * (.3 + .5 * ((i * 7) % 5) / 4)
        M.add(f'{nm}ic{i}', lambda p, a=a, r=r: spike(p, (np.cos(a) * r, y - th, np.sin(a) * r), (np.cos(a) * r, y - th - .6 - .5 * (i % 3), np.sin(a) * r), .14), CRYS)
    for i in range(6):
        a = i / 6 * 2 * np.pi + .3; M.add(f'{nm}fa{i}', lambda p, a=a: rcone(p, (np.cos(a) * R * .97, y - .1, np.sin(a) * R * .97), (np.cos(a) * R * .97, y - th - 1.6, np.sin(a) * R * .97), .12, .03), FALL)
if K == 'portal':
    M = Model((-3.6, -3.0, -4.4), (3.6, 4.6, 4.4), vox)
    island(M, 'is', 3.2, -.6, .7)
    C = (0, 1.9, 0)
    M.add('gate', lambda p: ring(p, C, 'x', 2.2, .32, .28), DARK)
    M.add('gate2', lambda p: ring(p, C, 'x', 2.5, .2, .05), GOLD); M.add('gate3', lambda p: ring(p, C, 'x', 1.9, .22, .04), GOLD)
    glyph_ring(M, 'gg', (.32, 1.9, 0), 'x', 2.15, .04, 36)
    M.add('vortex', lambda p: cyl(p, (-.05, 1.9, 0), 'x', 1.9, .04), mat((.02, .005, .06), .2, 0, e=(.06, .015, .2)))
    for k in range(10):  # the spiral arms of the vortex
        a = k / 10 * 2 * np.pi; M.add(f'vs{k}', lambda p, a=a: tube_d(p, [(0, 1.9 + np.sin(a + q) * (.1 + q * .32), np.cos(a + q) * (.1 + q * .32)) for q in np.linspace(0, 5, 8)], .05, .02), VIOLET if k % 2 else mat((.1, .2, .6), .2, 0, e=(.05, .12, .5)))
    M.add('eye', lambda p: sphere(p, (0, 1.9, 0), .16), EMBER)
    for i in range(10):  # spikes round the gate
        a = i / 10 * 2 * np.pi; M.add(f'gs{i}', lambda p, a=a: spike(p, (0, 1.9 + np.sin(a) * 2.45, np.cos(a) * 2.45), (0, 1.9 + np.sin(a) * 3.2, np.cos(a) * 3.2), .14), GOLDP)
    M.add('crest', lambda p: spike(p, (0, 4.2, 0), (0, 4.6, 0), .2), GOLDP)
    for s in (1, -1):
        tower(M, f't{s}', .2, 2.5 * s, -.6, 2.4, .32); tower(M, f'u{s}', -.8, 1.6 * s, -.6, 1.6, .22, .6)
        chain(M, f'ch{s}', [(0, 3.0, 1.6 * s), (.2, 2.6, 2.5 * s)], .12); chain(M, f'cl{s}', [(0, .6, 1.5 * s), (.2, .9, 2.5 * s)], .12)
    for k in range(7): M.add(f'st{k}', lambda p, k=k: box(p, (.6 + k * .3, -.4 - k * .1, 0), (.15, .06, .45), .02), GOLD)
elif K == 'obs':
    M = Model((-4.0, -3.2, -4.0), (4.0, 4.8, 4.0), vox)
    for t, (R, y) in enumerate(((3.4, -.3), (2.6, .5), (1.9, 1.2))):  # the tiers: balconies of gold over crystal colonnades
        M.add(f'tier{t}', lambda p, R=R, y=y: cyl(p, (0, y - .25, 0), 'y', R, .25), CRYS)
        M.add(f'bal{t}', lambda p, R=R, y=y: ring(p, (0, y + .02, 0), 'y', R + .05, .04, .07), GOLD)
        M.add(f'bal2{t}', lambda p, R=R, y=y: ring(p, (0, y - .5, 0), 'y', R + .02, .05, .05), GOLD)
        n = int(R * 7)
        for i in range(n):
            a = i / n * 2 * np.pi; M.add(f'col{t}{i}', lambda p, a=a, R=R, y=y: cap(p, (np.cos(a) * R, y - .48, np.sin(a) * R), (np.cos(a) * R, y, np.sin(a) * R), .035), GOLDP)
            if i % 2 == 0: M.add(f'ar{t}{i}', lambda p, a=a, R=R, y=y: ell(p, (np.cos(a) * (R - .03), y - .25, np.sin(a) * (R - .03)), (.06, .16, .06)), SPIRIT)
    for k in range(4): M.add(f'under{k}', lambda p, k=k: cyl(p, (0, -.75 - k * .3, 0), 'y', 3.1 - k * .6, .15, .04), DARK)
    for i in range(10):
        a = i / 10 * 2 * np.pi; r = 1.2 + .8 * (i % 3) / 2
        M.add(f'ic{i}', lambda p, a=a, r=r: spike(p, (np.cos(a) * r, -1.4, np.sin(a) * r), (np.cos(a) * r, -2.6 - .4 * (i % 2), np.sin(a) * r), .18), CRYS)
    M.add('fall', lambda p: rcone(p, (0, -1.9, 0), (0, -3.1, 0), .55, .1), FALL)
    for s in (1, -1): tower(M, f'tw{s}', .3, 1.9 * s, 1.2, 2.2, .45, 1.0)
    for i in range(8):
        a = i / 8 * 2 * np.pi + .2; tower(M, f'sp{i}', np.cos(a) * 2.9, np.sin(a) * 2.9, -.3, .7, .14, .6)
    C = (0, 3.3, 0)  # the armillary over the heart
    M.add('orb', lambda p: sphere(p, C, .95), mat((.04, .01, .12), .1, .2, e=(.1, .025, .34)))
    for k, (ax, R) in enumerate((('x', 1.25), ('y', 1.45), ('z', 1.35))): glyph_ring(M, f'am{k}', C, ax, R, .045, 24)
    M.add('amt', lambda p: torus(p, C, 'y', 1.9, .03), GOLDP)
    M.add('stem', lambda p: cap(p, (0, 1.2, 0), (0, 2.4, 0), .14), GOLD)
    for s in (1, -1): M.add(f'sat{s}', lambda p, s=s: sphere(p, (0, 3.3, 1.9 * s), .22), SPIRIT)
elif K == 'anchor':
    M = Model((-1.6, -4.2, -4.2), (1.6, 4.6, 4.2), vox)
    M.add('shank', lambda p: cyl(p, (0, .6, 0), 'y', .42, 3.2), SILV)
    for k in range(6): M.add(f'band{k}', lambda p, k=k: ring(p, (0, -1.8 + k * 1.0, 0), 'y', .46, .08, .05), GOLD)
    M.add('ringtop', lambda p: torus(p, (0, 4.05, 0), 'x', .55, .14), GOLD)
    M.add('stock', lambda p: box(p, (0, 3.1, 0), (.3, .25, 1.7), .05), SILV)
    for s in (1, -1): M.add(f'stk{s}', lambda p, s=s: spike(p, (0, 3.1, 1.6 * s), (0, 3.3, 2.3 * s), .2), GOLDP)
    C = (0, 1.0, 0); M.add('orb', lambda p: sphere(p, C, .75), mat((.04, .01, .12), .1, .2, e=(.1, .025, .34)))
    M.add('orbc', lambda p: sphere(p, C, .25), SPIRIT)
    for k, (ax, R) in enumerate((('y', 1.2), ('x', 1.0))): glyph_ring(M, f'or{k}', C, ax, R, .05, 22)
    glyph_ring(M, 'top', (0, 3.6, 0), 'y', 1.6, .05, 30, SPIRIT)
    # the arms: a great crescent from the crown at the foot, flukes curling up into barbed points
    pts = [(0, -3.0 + 2.4 * (1 - np.cos(a)) * .55 - .2, 3.6 * np.sin(a)) for a in np.linspace(-1.25, 1.25, 15)]
    M.add('arms', lambda p: tube_d(p, pts, .38, .38), SILV)
    M.add('armsg', lambda p: tube_d(p, [(.38, y, z) for (_, y, z) in pts], .07, .07), GOLD)
    M.add('crown', lambda p: rcone(p, (0, -2.6, 0), (0, -4.0, 0), .5, .02), SILV)
    for s in (1, -1):
        e = pts[0] if s < 0 else pts[-1]
        M.add(f'fl{s}', lambda p, e=e, s=s: blade_d(p, e, (0, 1, .15 * s), 1.4, .55, .16, (0, 0, s), .1), SILV)
        M.add(f'flg{s}', lambda p, e=e, s=s: spike(p, (e[0], e[1] + 1.2, e[2]), (e[0], e[1] + 1.9, e[2] - .25 * s), .14), GOLDP)
    for i in range(8): M.add(f'ic{i}', lambda p, i=i: spike(p, (0, -2.7, (i - 3.5) * .7), (0, -3.6 - .4 * (i % 2), (i - 3.5) * .75), .1), CRYS)
    for s in (1, -1): chain(M, f'ch{s}', [(0, 3.0, 1.0 * s), (0, 3.9, 2.6 * s), (0, 4.4, 4.0 * s)], .2)
    chain(M, 'cr', [(0, -1.0, 2.3), (0, -2.0, 3.8)], .2); chain(M, 'cl', [(0, -1.0, -2.3), (0, -2.0, -3.8)], .2)
else:  # the eye
    M = Model((-1.6, -4.0, -4.6), (1.4, 4.0, 4.6), vox)
    M.add('ball', lambda p: ell(p, (0, 0, 0), (.9, 1.55, 2.35)), mat((.03, .008, .1), .15, .2, e=(.05, .01, .16)))
    M.add('iris', lambda p: ell(p, (.68, 0, 0), (.3, 1.25, 1.25)), mat((.03, .05, .25), .15, .2, e=(.04, .07, .35)))
    M.add('irisr', lambda p: ring(p, (.9, 0, 0), 'x', .56, .05, .06), EMBER)
    for k in range(14): a = k / 14 * 2 * np.pi; M.add(f'ir{k}', lambda p, a=a: cap(p, (.92, np.sin(a) * .5, np.cos(a) * .5), (.86, np.sin(a) * 1.15, np.cos(a) * 1.15), .04), EMBER if k % 2 else VIOLET)
    M.add('pupil', lambda p: ell(p, (.95, 0, 0), (.08, .45, .45)), mat((0, 0, 0), .2, 0))
    M.add('star', lambda p: sphere(p, (1.0, 0, 0), .1), EMBER)
    M.add('starv', lambda p: cap(p, (1.0, -1.0, 0), (1.0, 1.0, 0), .025), EMBER); M.add('starh', lambda p: cap(p, (1.0, 0, -1.0), (1.0, 0, 1.0), .02), EMBER)
    for s in (1, -1):  # the lids: rows of feathered plates edged in gold
        for j in range(3):
            for i in range(11):
                t = (i - 5) / 5; z = t * 2.5; y = s * (1.5 - .95 * t * t + .3 * j)
                M.add(f'ld{s}{j}{i}', lambda p, z=z, y=y, s=s, j=j, t=t: blade_d(p, (.2 - j * .2, y, z), (-.2, s * 1.0, t * .5), 1.0 - .1 * j, .3, .06, (1, 0, 0), .2 * s), mat((.05, .04, .22), .3, .6, v=(1, .25, .35)) if (i + j) % 2 else GOLD)
        M.add(f'rim{s}', lambda p, s=s: tube_d(p, [(.55, s * (1.45 - .95 * ((z / 2.5) ** 2)), z) for z in np.linspace(-2.5, 2.5, 11)], .08, .08), GOLD)
        M.add(f'tip{s}', lambda p, s=s: spike(p, (.1, 0, 2.35 * s), (-.1, 0, 3.8 * s), .25), GOLD)
        M.add(f'gem{s}', lambda p, s=s: sphere(p, (.25, s * 2.35, 0), .28), mat((.05, .08, .35), .1, .2, e=(.05, .1, .45)))
        M.add(f'gemr{s}', lambda p, s=s: ring(p, (.25, s * 2.35, 0), 'x', .32, .05, .05), GOLD)
    M.add('crest', lambda p: spike(p, (0, 2.55, 0), (0, 3.9, 0), .3), GOLD); M.add('spine', lambda p: spike(p, (0, -2.55, 0), (0, -3.9, 0), .3), GOLD)
    glyph_ring(M, 'g1', (-.6, 0, 0), 'x', 3.3, .05, 44); glyph_ring(M, 'g2', (-.7, 0, 0), 'x', 3.9, .04, 50)
    for s in (1, -1): chain(M, f'ch{s}', [(0, -.8, 3.6 * s), (-.3, -2.6, 4.3 * s)], .14)
M.bake(sys.argv[1], apaint(M))
