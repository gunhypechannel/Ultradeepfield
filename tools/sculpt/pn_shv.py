# Shivara, the Celestial Arbiter / the Eclipse Arbiter (v897, remastered; the owner: the Arbiter starts on four legs and rises onto two), after the owner's two paintings (tools/art_src/pn/shv_r.webp,
# shv_f.webp): one god in two forms. A colossal elephant-headed guardian on fluted pillar legs, a skirt of blade plates, layered spiked
# pauldrons, four arms, a great domed head with fan ears, a long trunk, immense tusks, a spired crown, thorned halo rings.
# Radiant: ivory, gold, blue light in every seam. Fallen (argv[3] == 'f'): obsidian and dark bronze split with red-orange fire and
# violet, a trident in the raised hand and a curved blade in the lower one.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-3.0, -5.7, -4.95), (3.4, 9.3, 4.95), float(sys.argv[2]) if len(sys.argv) > 2 else .04) if F else Model((-2.8, -5.25, -4.2), (4.0, 5.2, 4.2), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F:
    BODY = mat((.045, .035, .04), .25, .7, v=(1, .3, .08), a=(.42, .03)); GOLD = mat((.28, .15, .08), .28, .9, v=(1, .25, .4)); GLOW = mat((1, .35, .2), .2, 0, e=(1.2, .3, .12))
    VIO = mat((.6, .2, 1), .2, 0, e=(.7, .15, 1.0)); TUSK = mat((.16, .1, .06), .3, .6, v=(1, .3, .1)); EYE = mat((1, .25, .05), .2, 0, e=(2.4, .35, .04))
else:
    BODY = mat((.29, .27, .235), .38, .22, v=(.45, .8, 1), a=(.38, .025)); GOLD = mat((.6, .44, .18), .25, 1); GLOW = mat((.55, .85, 1), .2, 0, e=(.35, .75, 1.2))
    VIO = GLOW; TUSK = mat((.42, .39, .33), .32, .1); EYE = mat((.6, .9, 1), .2, 0, e=(.4, .85, 1.3))
def flute(c, r0, r1, y0, y1):
    def f(p):
        q = p - V(*c); th = np.arctan2(q[..., 2], q[..., 0]); t = np.clip((q[..., 1] - y0) / (y1 - y0), 0, 1)
        r = r0 + (r1 - r0) * t - .035 * np.cos(th * 12); return np.maximum(np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2) - r, np.maximum(y0 - q[..., 1], q[..., 1] - y1)) * .85
    return f

def quad():
    # v961 the Celestial Arbiter as the painting stands, face on (CRC_FACE): a colossus of crackled ivory on four towering banded pillar
    # legs, the front pair wide apart, the hind pair between them; a great twin-domed head under a gold crown of spires, fan ears spread
    # wide either side, immense tusks sweeping down, out and up, a lesser pair inside them, the long ringed trunk hanging to the ground;
    # a blue mandala on its chest, ivory banners hanging behind the trunk, blue light running down every leg; tilted halos of gold spires
    # above, and floating spire-rings beside it.
    for sx in (1, -1):
        for sz in (1, -1):
            c = (1.25, 0, 1.45 * sz) if sx > 0 else (-1.35, 0, 1.0 * sz); r0 = .62 if sx > 0 else .55
            M.add(f'lg{sx}{sz}', flute(c, r0, r0 * .82, -4.85, -.3), BODY)
            M.add(f'ft{sx}{sz}', lambda p, c=c, r0=r0: cyl(p, (c[0], -5.0, c[2]), 'y', r0 + .16, .18, .05), GOLD)
            for j in range(6): M.add(f'lb{sx}{sz}{j}', lambda p, c=c, j=j, r0=r0: ring(p, (c[0], -.75 - j * .78, c[2]), 'y', r0 * (.94 - j * .025), .09 if j % 2 else .14, .08), GOLD)
            M.add(f'lb{sx}{sz}8', lambda p, c=c, r0=r0: np.minimum(torus(p, (c[0] + r0 * .93, -2.45, c[2]), 'x', .2, .05), torus(p, (c[0] + r0 * .9, -3.95, c[2]), 'x', .17, .045)), GOLD)          # a medallion on the knee
            M.add(f'lb{sx}{sz}9', lambda p, c=c, r0=r0: np.minimum(np.minimum(sphere(p, (c[0] + r0 * .93, -2.45, c[2]), .12), sphere(p, (c[0] + r0 * .9, -3.95, c[2]), .1)), cap(p, (c[0] + r0 * .9, -.4, c[2]), (c[0] + r0 * .82, -4.7, c[2]), .028)), GLOW)
    M.add('body', lambda p: smin(ell(p, (0, .55, 0), (2.1, 1.45, 1.75)), ell(p, (1.2, .9, 0), (1.0, 1.35, 1.55)), .3), BODY)
    for k in range(3): M.add(f'band{k}', lambda p, k=k: ring(p, (-1.0 + k * .9, .55, 0), 'x', 1.72 - abs(k - 1) * .1, .12, .07), GOLD)
    for k, (R, w) in enumerate(((.42, .05), (.72, .04), (.98, .05))):  # the blue mandala on its chest
        M.add(f'mand{k}', lambda p, R=R, w=w, k=k: torus(p, (2.12 - k * .1, .45, 0), 'x', R, w), GLOW if k != 1 else GOLD)
    M.add('mandC', lambda p: sphere(p, (2.1, .45, 0), .22), GLOW)
    for sz in (1, -1):
        for i in range(7):  # ivory banners and gold blades hanging down across its chest, behind the trunk and tusks
            z = sz * (.3 + i * .2); x = 1.95 - (i * .2) ** 2 * .5
            M.add(f'cp{sz}{i}', lambda p, x=x, z=z, i=i: blade_d(p, (x, .1, z), (.08, -1, 0), 2.1 - i * .12, .13, .035, (1, 0, 0), -.04), GOLD if i % 3 == 1 else BODY)
    for i in range(5):  # spires on its back, rising behind the head
        z = (i - 2) * .55; h = 1.2 + (2 - abs(i - 2)) * .5
        M.add(f'sh{i}', lambda p, z=z, h=h: spike(p, (-.6, 1.7, z), (-.7, 1.7 + h, z * 1.1), .16), GOLD)
    M.add('head', lambda p: smin(smin(ell(p, (2.15, 1.85, 0), (1.0, 1.15, 1.05)), ell(p, (2.45, 2.55, .42), (.6, .55, .55)), .25), ell(p, (2.45, 2.55, -.42), (.6, .55, .55)), .25), BODY)
    M.add('fore', lambda p: blade_d(p, (3.0, 1.4, 0), (.08, 1, 0), 1.45, .3, .06, (1, 0, 0), .12), GOLD)
    M.add('gem', lambda p: sphere(p, (3.1, 2.55, 0), .17), GLOW); M.add('circ', lambda p: np.minimum(torus(p, (3.06, 2.55, 0), 'x', .28, .05), torus(p, (2.0, 3.05, 0), 'y', .85, .08)), GOLD)
    for sz in (1, -1):
        M.add(f'ear{sz}', lambda p, sz=sz: np.maximum(ell(p, (1.6, 1.75, 2.05 * sz), (.09, 1.35, 1.3)), -ell(p, (1.6, .2, 2.6 * sz), (.5, .55, .5))), BODY)   # a fan, its lower edge scalloped
        M.add(f'eg{sz}', lambda p, sz=sz: np.maximum(np.maximum(ell(p, (1.58, 1.75, 2.05 * sz), (.065, 1.42, 1.37)), -ell(p, (1.58, 1.75, 2.05 * sz), (.3, 1.28, 1.23))), -ell(p, (1.6, .2, 2.6 * sz), (.5, .55, .5))), GOLD)
        for j in range(5): a = -.9 + j * .55; M.add(f'er{sz}{j}', lambda p, sz=sz, a=a: cap(p, (1.68, 1.85, 1.05 * sz), (1.68, 1.85 + np.sin(a) * 1.15, (1.05 + np.cos(a) * 1.9) * sz), .025), GLOW)
        horn(M, f'tk{sz}', (2.75, 1.0, .6 * sz), (.15, -1.05, .2 * sz), (-.1, .75, .42 * sz), .28, TUSK, 8)        # the great tusks
        horn(M, f'tq{sz}', (2.85, .95, .32 * sz), (.15, -.5, .12 * sz), (0, .38, .18 * sz), .15, TUSK, 6)          # and the lesser pair inside them
        M.add(f'eye{sz}', lambda p, sz=sz: ell(p, (2.98, 1.9, .55 * sz), (.08, .06, .12)), EYE)
        M.add(f'brow{sz}', lambda p, sz=sz: blade_d(p, (2.95, 2.1, .1 * sz), (.0, -.05, sz), .7, .14, .05, (.3, 1, 0), 0), GOLD)
    tube(M, 'trunk', [(2.85, 1.35, 0), (3.08, .55, 0), (3.12, -.45, 0), (3.08, -1.45, 0), (3.12, -2.35, 0), (3.42, -2.8, 0), (3.68, -2.5, 0)], .5, .1, BODY)
    for j in range(6): M.add(f'tr{j}', lambda p, j=j: ring(p, (3.12, .95 - j * .55, 0), 'y', .45 - j * .045, .05, .045), GOLD)
    for i in range(11):  # the crown: gold spires in an arc over the domes
        a = (i - 5) * .2
        M.add(f'cr{i}', lambda p, a=a: spike(p, (2.0 + np.cos(a * 2) * .15, 2.95, np.sin(a) * .85), (1.95 + np.cos(a * 2) * .1, 3.5 + np.cos(a * 1.6) * .75, np.sin(a) * 1.05), .09), GOLD if i % 2 else GLOW)
    for k, (R, y, tl) in enumerate(((2.3, 4.0, .1), (3.0, 4.3, -.08), (3.55, 4.05, .14))):
        M.add(f'halo{k}', lambda p, R=R, y=y, tl=tl: torus(p @ rot('z', tl).astype(f32), (.6, y, 0), 'y', R, .045), GLOW if k == 1 else GOLD)
    for j in range(10):
        a = j / 10 * 2 * np.pi; c = (.6 + np.cos(a) * 3.0, 4.3, np.sin(a) * 3.0)
        M.add(f'ht{j}', lambda p, c=c: np.minimum(spike(p, (c[0], c[1] - .2, c[2]), (c[0], c[1] + .75, c[2]), .07), sphere(p, (c[0], c[1] - .05, c[2]), .1)), GOLD)
    def orbs(p):
        d = None
        for sz in (1, -1):
            c = (.4, 2.4, 3.7 * sz)
            e = np.minimum(np.minimum(torus(p, c, 'y', .55, .04), spike(p, (c[0], c[1] - .9, c[2]), (c[0], c[1] + 1.1, c[2]), .1)), sphere(p, c, .16))
            d = e if d is None else np.minimum(d, e)
        return d
    M.add('orb', orbs, GOLD)
    M.add('tail', lambda p: tube_d(p, [(-2.2, .6, 0), (-2.6, -.2, 0), (-2.7, -1.1, 0)], .12, .03), BODY)
def biped():
    # v980 the Eclipse Arbiter remastered after the painting (owner: "shivara second form has 4 arms, make sure they are using pose and
    # elements faithfully in his remaster, make him look amazing"): a towering colossus leaning over the fleet, a massive chest and
    # shoulders, long armoured legs; four arms thrown wide, each with its own weapon and its own grip (shv_arm.py): the great flaming
    # trident raised in his right upper fist, the violet singularity in a ring of gold held up on his left upper hand, his right lower hand
    # thrust at you with fire in its palm, the burning scimitar low across his body in his left lower fist. A crimson sash and cape, a
    # glowing eye in his belt, crescent tusks, a crown of spires and a great ring of thorns behind him.
    import shv_arm as A
    TRI_A = -.45   # v1007 the trident's tilt, radians
    TAU = 2 * np.pi
    T = lambda v: tuple(float(x) for x in v)
    CAPE = mat((.2, .01, .025), .6, .1, e=(.03, 0, .005), v=(1, .32, .05)); SASH = mat((.3, .02, .03), .55, .1, e=(.05, 0, .006), v=(1, .35, .08))
    VOIDB = mat((.02, .0, .04), .2, .4, e=(.06, .01, .16), v=(.7, .25, 1)); FIRE = mat((1, .45, .15), .2, 0, e=(2.2, .7, .2)); VCORE = mat((.01, 0, .02), .1, .2, e=(.03, 0, .08))
    for s in (1, -1):   # the legs: thigh, knee, shin, foot, gold greaves
        Hp, Kn, An = A.leg(s)
        M.add(f'lgt{s}', lambda p, Hp=T(Hp), Kn=T(Kn): smin(rcone(p, Hp, Kn, .66, .5), ell(p, T(np.array(Hp) * .45 + np.array(Kn) * .55 + (.12, 0, 0)), (.38, .7, .42)), .2), BODY)
        M.add(f'lgk{s}', lambda p, Kn=T(Kn): sphere(p, Kn, .46), GOLD)
        M.add(f'lgs{s}', lambda p, Kn=T(Kn), An=T(An): smin(rcone(p, Kn, An, .5, .42), ell(p, T(np.array(Kn) * .6 + np.array(An) * .4 - (.1, 0, 0)), (.33, .6, .36)), .2), BODY)
        M.add(f'lgg{s}', lambda p, Kn=T(Kn), An=T(An): blade_d(p, T(np.array(Kn) + (.38, .05, 0)), T(np.array(An) - np.array(Kn)), 1.8, .38, .07, (1, 0, 0), -.05), GOLD)   # the greave
        M.add(f'lgf{s}', lambda p, An=T(An): smin(ell(p, (An[0] + .3, An[1] - .28, An[2]), (.72, .26, .42)), cyl(p, (An[0], An[1] - .1, An[2]), 'y', .45, .2, .05), .1), GOLD)
        for j in range(2): M.add(f'lgr{s}{j}', lambda p, An=T(An), Kn=T(Kn), j=j: ring(p, T(np.array(Kn) + (np.array(An) - np.array(Kn)) * (.45 + .4 * j)), 'y', .46 - .03 * j, .08, .07), GOLD)
    M.add('pelvis', lambda p: ell(p, (0, -.75, 0), (.85, .6, 1.15)), BODY)
    for i in range(13):   # the skirt of long blade plates, open at the front for the sash
        a = (i - 6) / 6 * 1.75; d = (np.cos(a) * .25, -1, np.sin(a) * .35); b = (np.cos(a) * .82, -.55, np.sin(a) * 1.18)
        M.add(f'sk{i}', lambda p, b=b, d=d, a=a: blade_d(p, b, d, 2.2 - abs(a) * .18, .36, .07, (np.cos(a), 0, np.sin(a)), -.08), BODY if i % 2 else GOLD)
    # the torso: a deep chest leaning forward over the fleet, a narrower waist, great shoulders for four arms
    M.add('torso', lambda p: smin(smin(ell(p, (.3, 1.15, 0), (1.05, 1.3, 1.6)), ell(p, (.1, -.05, 0), (.85, .9, 1.2)), .35), np.minimum(ell(p, (-.05, 2.05, 1.5), (.75, .7, .75)), ell(p, (-.05, 2.05, -1.5), (.75, .7, .75))), .3), BODY)
    M.add('abs', lambda p: np.minimum.reduce([ell(p, (.88, .35 - k * .38, z), (.18, .17, .26)) for k in range(3) for z in (.3, -.3)]), BODY)
    M.add('chest', lambda p: np.minimum(blade_d(p, (1.15, 1.75, .55), (.05, -1, .15), 1.15, .6, .09, (1, 0, 0), 0), blade_d(p, (1.15, 1.75, -.55), (.05, -1, -.15), 1.15, .6, .09, (1, 0, 0), 0)), GOLD)   # the breastplates
    M.add('belt', lambda p: ring(p, (.05, -.45, 0), 'y', .98, .17, .1), GOLD)
    M.add('beye', lambda p: sphere(p, (1.05, -.42, 0), .2), EYE); M.add('beyeR', lambda p: np.minimum(ring(p, (1.0, -.42, 0), 'x', .36, .07, .08), ring(p, (.98, -.42, 0), 'x', .5, .04, .06)), GOLD)   # the eye in his belt
    for k in range(8): M.add(f'bes{k}', lambda p, k=k: spike(p, (1.0, -.42 + np.sin(k * .785) * .5, np.cos(k * .785) * .5), (1.05, -.42 + np.sin(k * .785) * .78, np.cos(k * .785) * .78), .06), GOLD)
    # the crimson sash falling from the belt between his legs, gold at the edge, and the cape behind
    M.add('sash', lambda p: np.maximum(blade_d(p, (1.0, -.55, 0), (.18, -1, 0), 3.6, .55, .05, (1, 0, 0), -.06), -p[..., 1] - 4.0), SASH)
    M.add('sashG', lambda p: np.maximum(np.maximum(blade_d(p, (1.02, -.55, 0), (.18, -1, 0), 3.6, .6, .04, (1, 0, 0), -.06), -blade_d(p, (1.0, -.55, 0), (.18, -1, 0), 3.65, .5, .2, (1, 0, 0), -.06)), -p[..., 1] - 4.0), GOLD)
    def cape(p):
        x, y, z = p[..., 0], p[..., 1], p[..., 2]; t = np.clip((2.2 - y) / 6.8, 0, 1); xc = -1.15 - 1.1 * t + .12 * np.sin(z * 4 + t * 4); hw = 1.5 + 1.3 * t
        return np.maximum(np.maximum(np.abs(x - xc) - .05, np.abs(z) - hw), np.maximum(y - 2.25, -4.75 - y)) * .7
    M.add('cape', cape, CAPE)
    for s in (1, -1):   # the pauldrons: layered spiked plates over the upper shoulders, a lesser one over the lower
        for j in range(3):
            M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.25 + j * .15, 2.75 - j * .24, (1.0 + j * .18) * s), (.1, -.3, s), 1.25 + j * .15, .62 - j * .08, .11, (0, 1, .2 * s), .3), GOLD if j == 1 else BODY)
            M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.3 + j * .25, 2.7 - j * .2, (1.35 + j * .2) * s), (-.55 + j * .3, 3.65 - j * .28, (2.05 + j * .25) * s), .17), GOLD)
        M.add(f'pl{s}', lambda p, s=s: blade_d(p, (.2, 1.35, 1.45 * s), (.15, -.5, s), 1.0, .45, .09, (0, 1, .3 * s), .25), GOLD)
    # the arms (shv_arm.py): upper arm with biceps and triceps, a gold bracer, the forearm heavy at the elbow, an elbow spike
    for a in A.ARMS:
        S, E, W, f, n, sd, curl, spr, th = A.frame(a); up = a[0] == 'u'; r0 = .5 if up else .46
        M.add(f'{a}U', lambda p, S=T(S), E=T(E), r0=r0: smin(smin(rcone(p, S, E, r0, r0 * .78), ell(p, T(np.array(S) * .55 + np.array(E) * .45 + (.25, 0, 0)), (.3, .42, .3)), .15), ell(p, T(np.array(S) * .55 + np.array(E) * .45 - (.22, 0, 0)), (.27, .45, .3)), .15), BODY)
        M.add(f'{a}F', lambda p, E=T(E), W=T(W), r0=r0: smin(rcone(p, E, W, r0 * .82, r0 * .58), sphere(p, E, r0 * .8), .15), BODY)
        M.add(f'{a}B', lambda p, E=T(E), W=T(W): rcone(p, T(np.array(E) * .45 + np.array(W) * .55), T(np.array(E) * .1 + np.array(W) * .9), .36, .31), GOLD)
        bk = np.cross(np.array(W) - np.array(E), sd); bk = bk / np.linalg.norm(bk)
        M.add(f'{a}E', lambda p, E=T(E), d=T(-(np.array(W) - np.array(E)) / np.linalg.norm(np.array(W) - np.array(E)) * .7 + np.array((0, .1, 0))): spike(p, E, T(np.array(E) + d), .18), GOLD)
        M.add(f'{a}H', lambda p, W=T(W), f=f, n=n: smin(ell(p, T(A.grow(np.array(W), np.array(W) + f * .22)), (.26 * A.HS, .26 * A.HS, .26 * A.HS)), sphere(p, W, .27), .1), BODY)
        for j, Fp in enumerate(A.fingers(a)):
            R = (.11, .1, .085, .06)
            M.add(f'{a}c{j}', lambda p, Fp=Fp, R=R: rcone(p, T(Fp[0]), T(Fp[1]), R[0] * A.HS, R[1] * A.HS), BODY)
            M.add(f'{a}d{j}', lambda p, Fp=Fp, R=R: np.minimum(rcone(p, T(Fp[1]), T(Fp[2]), R[1] * A.HS, R[2] * A.HS), rcone(p, T(Fp[2]), T(Fp[3]), R[2] * A.HS, R[3] * A.HS * .5)), BODY)
            M.add(f'{a}g{j}', lambda p, Fp=Fp: np.minimum(sphere(p, T(Fp[1]), .07 * A.HS), sphere(p, T(Fp[2]), .06 * A.HS)), GOLD)   # gold rings on the knuckles
        M.add(f'{a}T', lambda p, Tp=[T(q) for q in A.thumb(a)]: tube_d(p, Tp, .12 * A.HS, .05), BODY)
    # the trident: a long gold shaft through his right upper fist, the head a crossguard and three prongs of fire
    b0, b1 = A.trident(); b0 = T(b0); b1 = T(b1)
    M.add('wtrS', lambda p: cap(p, b0, b1, .11), GOLD)
    for k in range(4): M.add(f'wtrR{k}', lambda p, k=k: ring(p, (b0[0], b0[1] + 1.2 + k * 1.5, b0[2]), 'y', .12, .08, .04), GLOW)
    M.add('wtrX', lambda p: np.minimum(cap(p, (b1[0], b1[1], b1[2] - .7), (b1[0], b1[1], b1[2] + .7), .09), sphere(p, b1, .2)), GOLD)
    M.add('wtrP0', lambda p: blade_d(p, b1, (0, 1, 0), 1.6, .2, .06, (1, 0, 0), 0), FIRE)
    for sz in (1, -1):
        M.add(f'wtrP{1 if sz > 0 else 2}', lambda p, sz=sz: tube_d(p, [(b1[0], b1[1], b1[2] + .7 * sz), (b1[0], b1[1] + .4, b1[2] + .85 * sz), (b1[0], b1[1] + .95, b1[2] + .75 * sz), (b1[0], b1[1] + 1.25, b1[2] + .55 * sz)], .1, .015), FIRE)
        M.add(f'wtrB{1 if sz > 0 else 2}', lambda p, sz=sz: spike(p, (b1[0], b1[1] - .05, b1[2] + .55 * sz), (b1[0], b1[1] - .55, b1[2] + .9 * sz), .07), GOLD)
    M.add('wtrE', lambda p: spike(p, b0, (b0[0], b0[1] - .5, b0[2]), .09), GOLD)
    # v1007 (owner: "Shivara trident diagonal"): the whole trident tilted about his fist, the head leaning up and out past his shoulder,
    # the butt crossing down in front of him
    TC = np.array(A.grip('ur'), f32); TR = rot('x', TRI_A).astype(f32)
    for i, (nm, fn, mt, kk) in enumerate(M.parts):
        if nm.startswith('wtr'): M.parts[i] = (nm, (lambda fn: lambda p: fn(TC + (p - TC) @ TR))(fn), mt, kk)
    # the singularity: a gold ring of blades on his left upper hand, a violet orb with a black heart inside
    vc = T(A.vortex())
    M.add('wvxR', lambda p: torus(p, vc, 'x', .82, .07), GOLD)
    for k in range(8): M.add(f'wvxB{k}', lambda p, k=k: spike(p, (vc[0], vc[1] + np.sin(k * .785 + .3) * .85, vc[2] + np.cos(k * .785 + .3) * .85), (vc[0], vc[1] + np.sin(k * .785 + .5) * 1.25, vc[2] + np.cos(k * .785 + .5) * 1.25), .08), GOLD)
    M.add('wvxO', lambda p: sphere(p, vc, .55), mat((.25, .05, .45), .2, 0, e=(.4, .07, .85))); M.add('wvxC', lambda p: sphere(p, (vc[0] + .32, vc[1], vc[2]), .36), VCORE)
    M.add('wvxS', lambda p: torus(p, vc, 'y', .72, .03), VIO)
    # the fire in his right lower palm
    fo = T(A.fireorb()); M.add('wfoO', lambda p: sphere(p, fo, .42), FIRE); M.add('wfoR', lambda p: torus(p, fo, 'x', .55, .025), GLOW)
    # the scimitar: a hilt and guard in his left lower fist, the long curved blade of void edged in fire
    C, dv = A.scimitar(); hb = T(C - dv * .45); bb = T(C + dv * .35)
    M.add('wscH', lambda p: cap(p, hb, bb, .08), GOLD); M.add('wscG', lambda p: ell(p, bb, (.18, .3, .18)), GOLD)
    upv = (0.2, 0.95, -.1)
    M.add('wscE', lambda p: blade_d(p, bb, T(dv), 3.7, .5, .03, upv, -.32), FIRE)
    M.add('wscB', lambda p: blade_d(p, bb, T(dv), 3.6, .44, .07, upv, -.32), VOIDB)
    M.add('wscC', lambda p: blade_d(p, bb, T(dv), 3.1, .09, .085, upv, -.32), VIO)
    # the head: a great domed elephant head, fan ears, crescent tusks, the trunk hanging to the belt, a crown of spires
    hc = (.8, 2.85, 0)
    M.add('head', lambda p: smin(smin(ell(p, hc, (.78, .85, .8)), ell(p, (1.15, 3.25, .38), (.42, .38, .4)), .2), ell(p, (1.15, 3.25, -.38), (.42, .38, .4)), .2), BODY)
    M.add('fore', lambda p: blade_d(p, (1.5, 2.75, 0), (.12, 1, 0), 1.0, .26, .06, (1, 0, 0), .15), GOLD)
    for s in (1, -1):
        M.add(f'ear{s}', lambda p, s=s: ell(p, (.25, 2.7, 1.35 * s), (.12, 1.15, 1.0)), BODY)
        M.add(f'eg{s}', lambda p, s=s: np.maximum(ell(p, (.22, 2.7, 1.35 * s), (.09, 1.2, 1.05)), -ell(p, (.22, 2.7, 1.35 * s), (.25, 1.05, .9))), GOLD)
        for j in range(5): M.add(f'er{s}{j}', lambda p, s=s, j=j: cap(p, (.3, 2.7, .55 * s), (.3, 2.7 + np.cos(j * .6 - 1.2) * .95, (.55 + np.sin(j * .6 - 1.2 + 1.6) * .9) * s), .03), GLOW)
        tube(M, f'tk{s}', [(1.45, 2.25, .38 * s), (1.68, 1.72, .6 * s), (1.88, 1.4, .92 * s), (2.02, 1.42, 1.22 * s), (2.08, 1.72, 1.45 * s), (2.02, 2.12, 1.55 * s), (1.9, 2.5, 1.48 * s)], .22, .03, TUSK)   # crescent tusks: down, out and sweeping up
        M.add(f'tkb{s}', lambda p, s=s: ring(p, (1.55, 2.12, .4 * s), 'x', .25, .1, .06), GOLD)
        horn(M, f'hn{s}', (.55, 3.4, .5 * s), (-.1, .2, .26 * s), (-.25, .2, -.05 * s), .13, TUSK, 5)
        M.add(f'eye{s}', lambda p, s=s: ell(p, (1.5, 2.95, .36 * s), (.09, .06, .16)), EYE)
        M.add(f'brow{s}', lambda p, s=s: blade_d(p, (1.42, 3.12, .06 * s), (.05, -.4, s), .7, .15, .07, (0, 1, 0), 0), GOLD)
    tube(M, 'trunk', [(1.6, 2.6, 0), (1.85, 1.85, 0), (1.95, 1.0, 0), (1.85, .15, 0), (1.95, -.45, 0), (2.25, -.55, .15), (2.35, -.25, .25)], .36, .09, BODY)
    for j in range(6): M.add(f'tr{j}', lambda p, j=j: ring(p, (1.88 + .03 * (j % 2), 2.15 - j * .4, 0), 'y', .33 - j * .03, .04, .04), GOLD)
    for i in range(11):   # the crown: tall blades of gold and fire
        a = (i - 5) * .22
        M.add(f'cr{i}', lambda p, a=a: blade_d(p, (.75, 3.55, np.sin(a) * .55), (-.1 - abs(a) * .3, 1, np.sin(a) * .8), 1.1 + np.cos(a * 1.4) * .55, .11, .045, (1, 0, 0), 0), GOLD if i % 2 else GLOW)
    M.add('circ', lambda p: ring(p, (.8, 3.6, 0), 'y', .62, .09, .07), GOLD)
    # the great ring of thorns behind him, and a smaller one of fire within it
    for k, (R, w) in enumerate(((2.9, .07), (2.35, .045))):
        M.add(f'halo{k}', lambda p, R=R, w=w: torus(p, (-1.4, 3.3, 0), 'x', R, w), GOLD if k == 0 else GLOW)
    for j in range(16):
        a = j / 16 * TAU; M.add(f'ht{j}', lambda p, a=a: spike(p, (-1.4, 3.3 + np.sin(a) * 2.9, np.cos(a) * 2.9), (-1.4, 3.3 + np.sin(a) * (3.55 + .35 * (j % 2)), np.cos(a) * (3.55 + .35 * (j % 2))), .11), GOLD if j % 2 else GLOW)
(biped if F else quad)()
M.bake(sys.argv[1], paint(M))
