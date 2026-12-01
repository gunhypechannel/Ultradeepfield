# The Condemned fleet (v929), after the owner's paintings (tools/art_src/an/anccrui.webp, ancdest.webp, anccarr.webp): ghost ships of
# a dead civilisation, translucent blue crystal hulls with light (and the ghosts of their crews) inside, black-and-gold armour in
# hooked blades, spikes and claws, golden chains wrapped round them, spiked gold rings over the hull. Front toward +x, up +y.
#   python3 an_ships.py <out> <vox> <cruiser|destroyer|carrier>
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
K = sys.argv[3] if len(sys.argv) > 3 else 'cruiser'
vox = float(sys.argv[2]) if len(sys.argv) > 2 else .04
CRYS = mat((.004, .01, .05), .1, .3, e=(.006, .025, .14), v=(.5, .85, 1.8))  # v933 blue crystal lit from within, light running through it
GOLDB = mat((.78, .54, .18), .14, 1, e=(.22, .13, .03))  # v933 brilliant gold: polished, warm even in shadow
TRIM = mat((.13, .12, .2), .22, .92, v=(1, .72, .3), a=(.3, .015))           # dark armour edged in gold light
ENG = mat((.4, .65, 1), .2, 0, e=(.3, .6, 1.3))
SPIN = K.endswith('_w'); KB = K[:-2] if SPIN else K
WHEELS = []
def wheel(M, nm, c, R, n_sp, w=.07, spin=False):
    if spin and not SPIN: WHEELS.append(c); return
    if SPIN and not spin: return
    # a spiked gold wheel standing round the hull (axis x)
    M.add(nm, lambda p: ring(p, c, 'x', R, w, w * .8), GOLD)
    for i in range(n_sp):
        a = i / n_sp * 2 * np.pi; o = (c[0], c[1] + np.sin(a) * R, c[2] + np.cos(a) * R)
        M.add(f'{nm}s{i}', lambda p, o=o, a=a: spike(p, o, (o[0], o[1] + np.sin(a) * R * .45, o[2] + np.cos(a) * R * .45), w * 1.1), GOLDB)
        if i % 2 == 0: M.add(f'{nm}k{i}', lambda p, a=a: cap(p, c, (c[0], c[1] + np.sin(a) * R, c[2] + np.cos(a) * R), w * .35), GOLDP)
def claws(M, nm, x0, y0, n, L_, r, z0=.35, up=1):
    # hooked gold blades sweeping back along the hull
    for i in range(n):
        for s in (1, -1):
            b = (x0 - i * L_ * .55, y0 + .05 * i, z0 * s); horn(M, f'{nm}{i}{s}', b, (-.25 * L_, up * .08 * L_, .14 * L_ * s), (-.3 * L_, -up * .05 * L_, .02 * s), r, GOLDB, 5)
def plates(M, nm, x0, x1, R, n, rows=(.55, -.35), L_=1.1):
    # hooked armour blades lapping back along the hull on both sides, each edged in gold; the crystal shows between them
    for j, ang in enumerate(rows):
        for i in range(n):
            x = x0 - (x0 - x1) * i / max(n - 1, 1)
            for s in (1, -1):
                b = (x, np.sin(ang) * R, np.cos(ang) * R * s); dd = (-1, np.sin(ang) * .25, .3 * s * np.cos(ang)); up = (0, np.cos(ang) * -s * 0 + np.cos(ang), -np.sin(ang) * s)
                M.add(f'{nm}{j}{i}{s}', lambda p, b=b, dd=dd, nn=(0, np.sin(ang), np.cos(ang) * s): blade_d(p, b, dd, L_ * 1.25, .42, .045, nn, -.22), TRIM)
                horn(M, f'{nm}h{j}{i}{s}', (b[0] - L_ * .9, b[1] * 1.15, b[2] * 1.15), (-.12, np.sin(ang) * .1, .1 * s * np.cos(ang)), (-.1, np.sin(ang) * .08, .08 * s), .05, GOLDP, 4)
                M.add(f'{nm}e{j}{i}{s}', lambda p, b=b, dd=dd: tube_d(p, [b, (b[0] - L_ * .55, b[1] + dd[1] * .5, b[2] + dd[2] * .6), (b[0] - L_ * .95, b[1] + dd[1], b[2] + dd[2] * 1.1)], .035, .01), GOLDP)
def wings(M, nm, x, y, R, L_, n=2):
    # great hooked blades sweeping back and out from the hull, dark plate edged in gold, as in every Condemned painting
    for j in range(n):
        for s in (1, -1):
            b = (x - j * L_ * .7, y - j * .15, R * s); d1 = (-.28 * L_, (.12 - .14 * j) * L_, .2 * L_ * s); d2 = (-.32 * L_, -.05 * L_, .05 * L_ * s)
            horn(M, f'{nm}{j}{s}', b, d1, d2, .16 - .03 * j, TRIM, 6)
            horn(M, f'{nm}g{j}{s}', (b[0], b[1] + .06, b[2] + .04 * s), d1, d2, .05, GOLDB, 6)
def rails(M, nm, x0, x1, R, angs=(.9, -.9, 2.3, -2.3), r=.03):
    # gold rails running the length of the hull, so it reads as drawn in gold lines like the paintings
    for j, a in enumerate(angs): M.add(f'{nm}{j}', lambda p, a=a: cap(p, (x0, np.sin(a) * R, np.cos(a) * R), (x1, np.sin(a) * R * .9, np.cos(a) * R * .9), r), GOLDB)
    for k in range(int(abs(x1 - x0) / .35)):  # studs
        x = x0 + (x1 - x0) * (k + .5) / int(abs(x1 - x0) / .35); a = angs[k % len(angs)]; M.add(f'{nm}st{k}', lambda p, x=x, a=a: sphere(p, (x, np.sin(a) * R * 1.02, np.cos(a) * R * 1.02), r * 1.6), GOLDB)
def wrap_chain(M, nm, x0, x1, R, turns, r):
    pts = [(x0 + (x1 - x0) * t, np.sin(t * turns * 2 * np.pi) * R, np.cos(t * turns * 2 * np.pi) * R) for t in np.linspace(0, 1, int(turns * 14) + 2)]
    chain(M, nm, pts, r)
if KB == 'cruiser':  # the spear: a long harpoon hull, a gold-ringed eye at the bow, hooked blades under it, an arch over its back
    M = Model((-4.4, -1.6, -1.3), (4.6, 2.1, 1.3), vox)
    M.add('hull', lambda p: rcone(p, (-3.0, 0, 0), (2.4, 0, 0), .55, .32), CRYS)
    M.add('ram', lambda p: rcone(p, (2.3, 0, 0), (4.4, -.1, 0), .32, .02), TRIM)
    for s in (1, -1): M.add(f'mand{s}', lambda p, s=s: tube_d(p, [(2.2, -.2, .25 * s), (3.4, -.45, .32 * s), (4.2, -.95, .15 * s)], .1, .015), GOLDP)
    M.add('spine', lambda p: blade_d(p, (-2.6, .45, 0), (1, .08, 0), 4.8, .22, .12, (0, 0, 1), 0), TRIM)
    M.add('eye', lambda p: ell(p, (2.15, .2, .3), (.14, .1, .06)), EMBER); M.add('eye2', lambda p: ell(p, (2.15, .2, -.3), (.14, .1, .06)), EMBER)
    M.add('eyer', lambda p: ring(p, (2.1, .2, .32), 'z', .2, .03, .03), GOLD); M.add('eyer2', lambda p: ring(p, (2.1, .2, -.32), 'z', .2, .03, .03), GOLD)
    for k in range(4):
        x = 1.2 - k * 1.1; M.add(f'arm{k}', lambda p, x=x: ring(p, (x, 0, 0), 'x', .62 - k * .02, .1, .06), GOLD)
    claws(M, 'cl', 1.8, -.35, 5, .9, .09, .3, -1)
    plates(M, 'pl', 1.9, -2.4, .55, 6)
    for i in range(6): M.add(f'fin{i}', lambda p, i=i: blade_d(p, (1.3 - i * .7, -.4, 0), (-.5, -1, 0), .9 - i * .06, .14, .05, (0, 0, 1), -.3), GOLDP)
    for i in range(7): M.add(f'tw{i}', lambda p, i=i: spike(p, (1.2 - i * .6, .6, 0), (1.0 - i * .6, 1.3 + .3 * (i % 2), 0), .07), GOLDP)
    M.add('arch', lambda p: tube_d(p, arc_pts((-.3, .3, 0), 1.6, .15, np.pi - .15, 12), .07, .07), GOLD)
    wrap_chain(M, 'wc', 1.6, -2.6, .62, 1.4, .1)
    M.add('stern', lambda p: cyl(p, (-3.05, 0, 0), 'x', .58, .12), TRIM)
    for k in range(3): M.add(f'eng{k}', lambda p, k=k: ell(p, (-3.25, (k - 1) * .3, 0), (.12, .14, .3)), ENG)
elif KB == 'destroyer':  # the lance: a long crystal cylinder, a spiked gold wheel at its waist, gold claws at the bow and stern
    M = Model((-4.5, -1.9, -1.9), (4.6, 1.9, 1.9), vox)
    M.add('hull', lambda p: rcone(p, (-3.2, 0, 0), (2.0, 0, 0), .62, .48), CRYS)
    M.add('nose', lambda p: rcone(p, (2.0, 0, 0), (3.6, 0, 0), .48, .05), CRYS)
    for k in range(5): M.add(f'seg{k}', lambda p, k=k: ring(p, (1.6 - k * 1.0, 0, 0), 'x', .6, .04, .04), GOLD)
    for s in (1, -1):
        M.add(f'bclaw{s}', lambda p, s=s: tube_d(p, [(1.6, .3 * s, .4 * s), (3.0, .5 * s, .45 * s), (4.4, .15 * s, .15 * s)], .12, .02), GOLDP)
        M.add(f'bclaw2{s}', lambda p, s=s: tube_d(p, [(1.4, -.2 * s, .5 * s), (2.6, -.6 * s, .6 * s), (3.6, -.4 * s, .3 * s)], .09, .02), GOLDP)
        for j in range(3): horn(M, f'sc{s}{j}', (-1.8 - j * .5, .35 * s, .5 * s), (.35, .2 * s, .15 * s), (.3, .05 * s, 0), .08, GOLDP, 4)
    wheel(M, 'wh', (-.2, 0, 0), 1.35, 12, spin=True)
    plates(M, 'pl', 1.7, -2.6, .62, 6, (.75, 0, -.75), 1.0)
    glyph_ring(M, 'gw', (-.15, 0, 0), 'x', 1.05, .03, 20)
    wrap_chain(M, 'wc', 1.4, -2.8, .66, 2.2, .1)
    for i in range(8): M.add(f'sp{i}', lambda p, i=i: spike(p, (-2.6 + i * .6, .55, 0), (-2.7 + i * .6, 1.0 + .2 * (i % 2), 0), .06), GOLDP)
    M.add('stern', lambda p: cyl(p, (-3.25, 0, 0), 'x', .66, .14), TRIM)
    for k in range(4): a = k / 4 * 2 * np.pi; M.add(f'eng{k}', lambda p, a=a: ell(p, (-3.45, np.sin(a) * .32, np.cos(a) * .32), (.14, .13, .13)), ENG)
elif KB == 'dreadnought':  # the flagship (tools/art_src/an/ancdrea.webp): a long layered battleship of deep blue crystal decks with rows
    # of lit windows, a three-pronged prow of great gold blades, a colossal spiked gold wheel standing round its middle with a glowing
    # violet core in its hub, a second smaller wheel over the stern, gold-crowned towers and spires along its back, crystal icicles
    # hanging under it, chains looped all along
    M = Model((-4.7, -2.3, -2.3), (4.9, 2.8, 2.3), vox)
    WIN = mat((.01, .025, .1), .12, .3, e=(.02, .06, .26), v=(.3, .65, 1.4))
    for j, (y, r0, r1, x0, x1) in enumerate(((-.35, .62, .5, -4.1, 1.7), (.3, .55, .42, -3.9, 1.3), (.85, .4, .3, -3.4, .5))):  # three stacked decks
        M.add(f'dk{j}', lambda p, y=y, r0=r0, r1=r1, x0=x0, x1=x1: rcone(p, (x0, y, 0), (x1, y, 0), r0, r1), CRYS)
        M.add(f'dkg{j}', lambda p, y=y, r0=r0, x0=x0, x1=x1: tube_d(p, [(x0, y + r0 * .8, 0), (x1, y + r0 * .65, 0)], .04, .03), GOLD)
        for i in range(int((x1 - x0) / .3)):
            x = x0 + .2 + i * .3
            for s in (1, -1): M.add(f'w{j}{i}{s}', lambda p, x=x, y=y, r0=r0, s=s: ell(p, (x, y, r0 * .93 * s), (.07, .07, .04)), EMBER if (i + j) % 4 == 0 else SPIRIT)
    plates(M, 'pl', 1.4, -3.8, .62, 9, (-.5,), 1.1)
    for k, (dy, L_, w) in enumerate(((.25, 3.2, .5), (-.55, 2.8, .45), (-1.1, 2.0, .3))):  # the three prongs of the prow
        M.add(f'prong{k}', lambda p, dy=dy, L_=L_, w=w: blade_d(p, (1.4, dy, 0), (1, -.08 * (k - .5), 0), L_, w, .14, (0, 1, 0), .05 * (k - 1)), GOLDP)
        M.add(f'prongd{k}', lambda p, dy=dy, L_=L_, w=w: blade_d(p, (1.3, dy, 0), (1, -.08 * (k - .5), 0), L_ * .8, w * .7, .2, (0, 1, 0), 0), TRIM)
    claws(M, 'cl', 2.4, .2, 3, .9, .09, .55, 1)
    wheel(M, 'wh', (-.6, .25, 0), 1.5, 16, spin=True)
    glyph_ring(M, 'gw', (-.55, .25, 0), 'x', 1.15, .04, 24)
    for i in range(12):  # the spokes, and the core in the hub
        a = i / 12 * 2 * np.pi; M.add(f'spk{i}', lambda p, a=a: cap(p, (-.6, .25 + np.sin(a) * .5, np.cos(a) * .5), (-.6, .25 + np.sin(a) * 1.45, np.cos(a) * 1.45), .03), GOLDP)
    M.add('core', lambda p: ring(p, (-.4, .25, 0), 'x', .45, .08, .2), mat((.04, .01, .12), .1, .2, e=(.12, .03, .4)))
    M.add('corec', lambda p: sphere(p, (-.4, .25, 0), .22), EMBER)
    wheel(M, 'wh2', (-3.0, 1.4, 0), .7, 10, .05)
    for i in range(14):  # towers and spires along the back
        x = 1.1 - i * .36; h = .5 + .7 * ((i * 5) % 4) / 3
        if abs(x + .6) < .35: continue
        M.add(f'tw{i}', lambda p, x=x: cyl(p, (x, 1.25, 0), 'y', .1, .15), TRIM)
        M.add(f'sp{i}', lambda p, x=x, h=h: spike(p, (x, 1.35, 0), (x, 1.35 + h, 0), .09), GOLDP)
        if i % 3 == 0: M.add(f'dish{i}', lambda p, x=x: blade_d(p, (x, 1.45, -.5), (0, 0, 1), 1.0, .2, .03, (0, 1, 0), 0), GOLDP)
    for i in range(10): M.add(f'ici{i}', lambda p, i=i: spike(p, (1.0 - i * .45, -.9, .25 * np.sin(i * 2)), (.95 - i * .45, -1.6 - .5 * (i % 3 == 0), .25 * np.sin(i * 2)), .1), CRYS)
    for i in range(3): M.add(f'kl{i}', lambda p, i=i: spike(p, (-.2 - i * .9, -.8, 0), (-.4 - i * .9, -2.1 + i * .3, 0), .14), GOLDP)
    wrap_chain(M, 'wc', 1.4, -3.0, .72, 1.5, .1)
    chain(M, 'hang', [(-1.6, -.6, .4), (-2.0, -1.6, .8), (-2.6, -1.9, .4)], .1)
    M.add('stern', lambda p: cyl(p, (-4.2, -.05, 0), 'x', .7, .14), TRIM)
    for k in range(4): a = k / 4 * 2 * np.pi; M.add(f'eng{k}', lambda p, a=a: ell(p, (-4.4, -.05 + np.sin(a) * .35, np.cos(a) * .35), (.12, .15, .15)), ENG)
elif KB == 'frigate':  # the harpoon (tools/art_src/an/ancfrig.webp): a long dark hull, an arrowhead prow with gold mandibles, a row of
    # great hooked gold fins rising along its back, violet crystal blades hanging under it, a band of lit ghost-windows along its flank,
    # chains looped round it, two gold rings over the stern
    M = Model((-4.6, -1.9, -1.3), (4.6, 2.4, 1.3), vox)
    VBL = mat((.12, .05, .3), .15, .2, e=(.08, .03, .25), v=(.5, .35, 1.2))
    M.add('hull', lambda p: rcone(p, (-3.4, .05, 0), (-2.6, .04, 0), .5, .5), TRIM); M.add('hullf', lambda p: rcone(p, (1.3, 0, 0), (2.0, 0, 0), .47, .44), TRIM)
    M.add('keel', lambda p: rcone(p, (-2.7, -.32, 0), (1.5, -.3, 0), .2, .18), TRIM)
    M.add('win', lambda p: rcone(p, (-2.7, .03, 0), (1.4, 0, 0), .5, .44), mat((.01, .025, .1), .12, .3, e=(.02, .06, .26), v=(.3, .65, 1.4)))
    for i in range(10):  # the ribs of dark plate over the windows
        x = 1.3 - i * .42; M.add(f'rib{i}', lambda p, x=x: ring(p, (x, .02, 0), 'x', .5, .025, .05), GOLD)
    M.add('prow', lambda p: rcone(p, (1.9, 0, 0), (4.4, -.05, 0), .44, .02), TRIM)
    M.add('prowg', lambda p: tube_d(p, [(1.9, .3, 0), (3.2, .18, 0), (4.4, -.03, 0)], .05, .01), GOLDP)
    for s in (1, -1):
        M.add(f'mand{s}', lambda p, s=s: tube_d(p, [(2.0, -.15, .32 * s), (3.0, -.3, .42 * s), (3.9, -.55, .2 * s), (4.3, -.85, .05 * s)], .09, .01), GOLDP)
        M.add(f'eye{s}', lambda p, s=s: ell(p, (2.3, .12, .34 * s), (.12, .07, .05)), EMBER)
        M.add(f'eyer{s}', lambda p, s=s: ring(p, (2.3, .12, .37 * s), 'z', .16, .025, .025), GOLD)
    for i in range(7):  # the hooked fins along the back, tallest midships
        x = 1.7 - i * .62; h = .7 + 1.1 * np.sin((i + .5) / 7 * np.pi) ** 2
        horn(M, f'fin{i}', (x, .38, 0), (-.12 * h, .18 * h, 0), (-.25 * h, .0, 0), .15, GOLDP, 6)
        M.add(f'finb{i}', lambda p, x=x: blade_d(p, (x + .1, .35, 0), (-.5, .5, 0), .7, .16, .04, (0, 0, 1), -.2), TRIM)
    for i in range(6):  # violet crystal blades under it
        x = 1.2 - i * .7; horn(M, f'vb{i}', (x, -.4, 0), (-.06, -.24, 0), (-.25, 0, 0), .14, VBL, 6)
    for s in (1, -1):
        for j in range(4): horn(M, f'sb{s}{j}', (1.2 - j * 1.1, -.1, .45 * s), (-.25, -.05, .2 * s), (-.3, .1, .08 * s), .07, GOLDP, 4)
    for k in range(2): M.add(f'sr{k}', lambda p, k=k: ring(p, (-2.4 - k * .6, .4, 0), 'x', .85 - k * .1, .06, .05), GOLD)
    wrap_chain(M, 'wc', 1.5, -2.2, .56, 1.6, .1)
    M.add('stern', lambda p: cyl(p, (-3.45, .05, 0), 'x', .52, .12), TRIM)
    for k in range(3): M.add(f'eng{k}', lambda p, k=k: ell(p, (-3.62, (k - 1) * .28 + .05, 0), (.1, .12, .26)), ENG)
else:  # the carrier: a gothic cathedral ship, decks of arched windows with ghosts in them, spires, a claw prow, a spiked wheel
    M = Model((-4.6, -2.2, -1.6), (4.6, 3.6, 1.6), vox)
    ROOF = mat((.07, .05, .09), .3, .85, v=(1, .7, .3), a=(.25, .02))
    M.add('keel', lambda p: rcone(p, (-3.2, -.6, 0), (2.4, -.5, 0), .7, .45), CRYS)
    for d in range(3):  # three decks, stepping back and up
        x0, x1, y0, h, w = -3.0 + d * .4, 2.3 - d * 1.0, -.1 + d * .75, .38, .95 - d * .2
        M.add(f'deck{d}', lambda p, x0=x0, x1=x1, y0=y0, h=h, w=w: hull(p, [(x0, 0), (x0, w), (x1 - .5, w), (x1 + .3, 0)], y0 + h * 2, y0, .06, .02), CRYS)
        M.add(f'cor{d}', lambda p, x0=x0, x1=x1, y0=y0, h=h, w=w: box(p, ((x0 + x1) / 2, y0 + h * 2, 0), ((x1 - x0) / 2 + .05, .05, w + .06), .02), GOLD)
        n = int((x1 - x0) / .38)
        for i in range(n):  # arched windows on both sides with a ghost in each
            x = x0 + (i + .5) * (x1 - x0) / n
            for s in (1, -1):
                M.add(f'win{d}{i}{s}', lambda p, x=x, y0=y0, h=h, w=w, s=s: ring(p, (x, y0 + h * 1.05, (w + .01) * s), 'z', .14, .03, .025), GOLDP)
                M.add(f'gh{d}{i}{s}', lambda p, x=x, y0=y0, h=h, w=w, s=s: ell(p, (x, y0 + h * .95, (w - .02) * s), (.06, .12, .04)), SPIRIT)
    for i in range(11):  # spires
        x = -2.6 + i * .45; y = 2.1 + .5 * np.sin(i * 1.3) * (i % 2) + (.4 if i in (3, 6) else 0)
        M.add(f'spi{i}', lambda p, x=x, y=y: spike(p, (x, 1.5, .4 * np.sin(x * 3)), (x, y + .8, .4 * np.sin(x * 3)), .16), ROOF)
        M.add(f'spg{i}', lambda p, x=x, y=y: spike(p, (x, y + .3, .4 * np.sin(x * 3)), (x, y + 1.2, .4 * np.sin(x * 3)), .04), GOLDP)
    M.add('prow', lambda p: rcone(p, (2.2, -.3, 0), (4.4, -.9, 0), .5, .02), TRIM)
    claws(M, 'cl', 3.2, .2, 4, 1.0, .11, .55, 1)
    claws(M, 'cl2', 3.0, -.8, 3, .9, .09, .4, -1)
    wheel(M, 'wh', (-.6, .6, 0), 1.75, 14)
    plates(M, 'pl', 2.0, -2.6, .75, 7, (-.6,), 1.2)
    for d in range(3): M.add(f'roof{d}', lambda p, d=d: hull(p, [(-3.0 + d * .4, 0), (-3.0 + d * .4, .75 - d * .2), (2.3 - d * 1.0, .75 - d * .2), (2.6 - d * 1.0, 0)], -.1 + d * .75 + .95, -.1 + d * .75 + .78, .12, .01), ROOF)
    wrap_chain(M, 'wc', 1.8, -2.6, 1.05, 1.0, .1)
    for i in range(12): M.add(f'ici{i}', lambda p, i=i: spike(p, (2.0 - i * .45, -.95, .3 * np.sin(i * 2)), (1.95 - i * .45, -1.6 - .45 * (i % 3 == 0), .3 * np.sin(i * 2)), .1), CRYS)
    for k in range(3): M.add(f'eng{k}', lambda p, k=k: ell(p, (-3.35, -.4 + k * .55, 0), (.14, .18, .4)), ENG)
RL = {'cruiser': (2.2, -2.9, .5), 'destroyer': (1.9, -3.1, .57), 'frigate': (1.9, -3.3, .5), 'dreadnought': (1.6, -4.0, .62)}
if KB in RL and not SPIN: rails(M, 'rl', *RL[KB])
WG = {'cruiser': (1.6, .1, .5, 1.6), 'destroyer': (1.2, .1, .58, 1.5), 'frigate': (1.4, .05, .48, 1.3), 'dreadnought': (1.2, -.1, .64, 1.9), 'carrier': (1.6, -.5, .75, 1.7)}
if KB in WG and not SPIN: wings(M, 'wg', *WG[KB])
SPINP = ('wh', 'gw', 'spk')  # the parts that turn with the wheel
if KB in ('destroyer', 'dreadnought'):
    keep = (lambda n: n.startswith(SPINP) and not n.startswith('wh2')) if SPIN else (lambda n: not (n.startswith(SPINP) and not n.startswith('wh2')))
    M.parts = [q for q in M.parts if keep(q[0])]
M.bake(sys.argv[1], apaint(M))
