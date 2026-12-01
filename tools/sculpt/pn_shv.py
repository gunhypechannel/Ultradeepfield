# Shivara, the Celestial Arbiter / the Eclipse Arbiter (v897, remastered; the owner: the Arbiter starts on four legs and rises onto two), after the owner's two paintings (tools/art_src/pn/shv_r.webp,
# shv_f.webp): one god in two forms. A colossal elephant-headed guardian on fluted pillar legs, a skirt of blade plates, layered spiked
# pauldrons, four arms, a great domed head with fan ears, a long trunk, immense tusks, a spired crown, thorned halo rings.
# Radiant: ivory, gold, blue light in every seam. Fallen (argv[3] == 'f'): obsidian and dark bronze split with red-orange fire and
# violet, a trident in the raised hand and a curved blade in the lower one.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-2.6, -3.95, -3.2), (2.9, 3.95, 3.2), float(sys.argv[2]) if len(sys.argv) > 2 else .04) if F else Model((-3.0, -3.95, -2.6), (4.4, 4.1, 2.6), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F:
    BODY = mat((.045, .035, .04), .25, .7, v=(1, .3, .08), a=(.42, .03)); GOLD = mat((.28, .15, .08), .28, .9, v=(1, .25, .4)); GLOW = mat((1, .35, .2), .2, 0, e=(1.2, .3, .12))
    VIO = mat((.6, .2, 1), .2, 0, e=(.7, .15, 1.0)); TUSK = mat((.22, .17, .15), .3, .3, v=(1, .3, .1)); EYE = mat((1, .3, .1), .2, 0, e=(1.3, .25, .05))
else:
    BODY = mat((.36, .34, .29), .4, .25, v=(.45, .8, 1), a=(.42, .03)); GOLD = mat((.6, .44, .18), .25, 1); GLOW = mat((.55, .85, 1), .2, 0, e=(.35, .75, 1.2))
    VIO = GLOW; TUSK = mat((.78, .74, .64), .3, .1); EYE = mat((.6, .9, 1), .2, 0, e=(.4, .85, 1.3))
def flute(c, r0, r1, y0, y1):
    def f(p):
        q = p - V(*c); th = np.arctan2(q[..., 2], q[..., 0]); t = np.clip((q[..., 1] - y0) / (y1 - y0), 0, 1)
        r = r0 + (r1 - r0) * t - .035 * np.cos(th * 12); return np.maximum(np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2) - r, np.maximum(y0 - q[..., 1], q[..., 1] - y1)) * .85
    return f

def quad():
    # the Celestial Arbiter on four legs: a colossal armoured elephant, a shrine of gold spires on its back, halos above
    for sx in (1, -1):
        for sz in (1, -1):
            c = (1.35 * sx, 0, .78 * sz)
            M.add(f'lg{sx}{sz}', flute(c, .5, .44, -3.55, -.4), BODY)
            M.add(f'ft{sx}{sz}', lambda p, c=c: cyl(p, (c[0], -3.72, c[2]), 'y', .62, .14, .05), GOLD)
            for j in range(3): M.add(f'lb{sx}{sz}{j}', lambda p, c=c, j=j: ring(p, (c[0], -1.2 - j * .8, c[2]), 'y', .48, .07, .07), GOLD)
    M.add('body', lambda p: ell(p, (0, .45, 0), (2.25, 1.3, 1.25)), BODY)
    for k in range(3): M.add(f'band{k}', lambda p, k=k: ring(p, (-1.1 + k * 1.1, .45, 0), 'x', 1.22 - abs(k - 1) * .12, .12, .07), GOLD)
    for sz in (1, -1):
        for i in range(7):  # the caparison: blade plates hanging down its flanks
            x = -1.7 + i * .55
            M.add(f'cp{sz}{i}', lambda p, x=x, sz=sz: blade_d(p, (x, .2, 1.05 * sz), (0, -1, .25 * sz), 1.35, .3, .06, (0, .2, sz), -.05), GOLD if i % 2 else BODY)
    for i in range(5):  # the shrine on its back
        z = (i - 2) * .32; h = 1.0 + (2 - abs(i - 2)) * .45
        M.add(f'sh{i}', lambda p, z=z, h=h: blade_d(p, (-.2, 1.6, z), (0, 1, z * .3), h, .16, .06, (1, 0, 0), 0), GOLD if i % 2 == 0 else GLOW)
    M.add('dais', lambda p: cyl(p, (-.2, 1.68, 0), 'y', .75, .12, .04), GOLD)
    M.add('neck', lambda p: ell(p, (1.9, .95, 0), (.8, .85, .8)), BODY)
    M.add('head', lambda p: smin(ell(p, (2.55, 1.35, 0), (.8, .85, .72)), ell(p, (2.9, 1.7, 0), (.4, .35, .55)), .2), BODY)
    M.add('fore', lambda p: blade_d(p, (3.15, 1.2, 0), (.2, 1, 0), 1.0, .24, .06, (1, 0, 0), .15), GOLD)
    M.add('gem', lambda p: sphere(p, (3.32, 1.75, 0), .16), GLOW)
    for sz in (1, -1):
        M.add(f'ear{sz}', lambda p, sz=sz: ell(p, (2.15, 1.35, 1.05 * sz), (.75, .95, .1)), BODY)
        M.add(f'eg{sz}', lambda p, sz=sz: np.maximum(ell(p, (2.12, 1.35, 1.08 * sz), (.8, 1.0, .06)), -ell(p, (2.12, 1.35, 1.08 * sz), (.68, .88, .2))), GOLD)
        for j in range(4): M.add(f'er{sz}{j}', lambda p, sz=sz, j=j: cap(p, (2.4, 1.35, 1.12 * sz), (2.4 - np.sin(j * .7 + .3) * .75, 1.35 + np.cos(j * .7 + .3) * .8, 1.12 * sz), .03), GLOW)
        horn(M, f'tk{sz}', (3.1, .95, .36 * sz), (.5, -.45, .2 * sz), (.35, .55, .08 * sz), .2, TUSK, 7)
        M.add(f'eye{sz}', lambda p, sz=sz: ell(p, (3.15, 1.6, .42 * sz), (.1, .04, .05)), EYE)
        M.add(f'brow{sz}', lambda p, sz=sz: blade_d(p, (3.05, 1.82, .05 * sz), (.05, -.05, sz), .6, .14, .05, (0, 1, 0), 0), GOLD)
    tube(M, 'trunk', [(3.3, 1.3, 0), (3.5, .6, 0), (3.55, -.4, 0), (3.45, -1.5, 0), (3.6, -2.4, 0), (3.95, -2.55, 0), (4.05, -2.2, 0)], .36, .08, BODY)
    for j in range(6): M.add(f'tr{j}', lambda p, j=j: ring(p, (3.52, .9 - j * .5, 0), 'y', .33 - j * .03, .04, .04), GOLD)
    for i in range(9):  # the crown
        a = (i - 4) * .26
        M.add(f'cr{i}', lambda p, a=a: blade_d(p, (2.5, 2.05, np.sin(a) * .45), (-.2 - abs(a) * .3, 1, np.sin(a) * .7), .9 + np.cos(a * 1.5) * .4, .1, .04, (1, 0, 0), 0), GOLD if i % 2 else GLOW)
    M.add('circ', lambda p: ring(p, (2.5, 2.08, 0), 'y', .55, .08, .07), GOLD)
    for k in range(3):
        R = 1.0 + k * .5; M.add(f'halo{k}', lambda p, k=k, R=R: ring(p, (.3, 3.3 + k * .2, 0), 'y', R, .035, .05), GLOW if k == 1 else GOLD)
    for j in range(10): M.add(f'ht{j}', lambda p, j=j: spike(p, (.3 + np.cos(j * .628) * 2.0, 3.7, np.sin(j * .628) * 2.0), (.3 + np.cos(j * .628) * 2.45, 3.75, np.sin(j * .628) * 2.45), .06), GOLD)
    M.add('tail', lambda p: tube_d(p, [(-2.2, .6, 0), (-2.6, -.2, 0), (-2.7, -1.1, 0)], .12, .03), BODY)
    M.add('orb', lambda p: sphere(p, (.3, 3.3, 0), .3), GLOW)
def biped():
    for s in (1, -1):
        M.add(f'leg{s}', flute((0, 0, .62 * s), .52, .42, -3.55, -.9), BODY)
        M.add(f'foot{s}', lambda p, s=s: cyl(p, (.05, -3.75, .62 * s), 'y', .7, .16, .05), GOLD)
        for j in range(3): M.add(f'lb{s}{j}', lambda p, s=s, j=j: ring(p, (0, -1.3 - j * .85, .62 * s), 'y', .5 - j * .02, .07, .07), GOLD)
    for i in range(11):  # the skirt of blade plates
        a = (i - 5) / 5 * 1.5; d = np.array([np.cos(a) * .3, -1, np.sin(a) * .45]); b = (np.cos(a) * .72, -.6, np.sin(a) * 1.0)
        M.add(f'sk{i}', lambda p, b=b, d=tuple(d), a=a: blade_d(p, b, d, 1.6 - abs(a) * .15, .3, .06, (np.cos(a), 0, np.sin(a)), -.06), BODY if i % 2 else GOLD)
    M.add('pelvis', lambda p: ell(p, (0, -.55, 0), (.7, .45, .95)), BODY)
    M.add('torso', lambda p: hull(p, [(.85, 0), (.55, 1.15), (-.55, 1.15), (-.8, 0)], 1.35, -.6, .3), BODY)
    M.add('chest', lambda p: hull(p, [(.95, 0), (.7, .75), (.55, 0)], 1.15, .2, .2), GOLD)
    M.add('gem', lambda p: sphere(p, (.95, .55, 0), .2), GLOW); M.add('gemR', lambda p: ring(p, (.93, .55, 0), 'x', .3, .05, .06), GOLD)
    M.add('belt', lambda p: ring(p, (0, -.4, 0), 'y', .88, .14, .08), GOLD)
    for s in (1, -1):
        for j in range(3):  # layered pauldrons, each a blade plate curling out and down, spiked
            M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.1 + j * .12, 1.55 - j * .22, (.75 + j * .1) * s), (.1, -.35, s), 1.0 + j * .15, .5 - j * .08, .1, (0, 1, 0), .25), GOLD if j == 1 else BODY)
            M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.15 + j * .25, 1.55, 1.0 * s), (-.3 + j * .3, 2.3 - j * .15, 1.35 * s), .1), GOLD)
        tube(M, f'al{s}', [(0, 1.0, 1.25 * s), (.35, -.1, 1.6 * s), (.9, -.75, 1.4 * s)], .28, .2, BODY)
        M.add(f'brl{s}', lambda p, s=s: ring(p, (.62, -.45, 1.5 * s), 'x', .23, .15, .05), GOLD)
        M.add(f'hl{s}', lambda p, s=s: ell(p, (1.0, -.85, 1.35 * s), (.22, .18, .2)), BODY)
        tube(M, f'au{s}', [(-.1, 1.3, 1.05 * s), (-.2, 2.05, 1.95 * s), (.15, 2.8, 2.15 * s)], .25, .18, BODY)
        M.add(f'bru{s}', lambda p, s=s: ring(p, (-.05, 2.45, 2.05 * s), 'y', .21, .14, .05), GOLD)
        M.add(f'hu{s}', lambda p, s=s: ell(p, (.2, 2.9, 2.15 * s), (.2, .2, .18)), BODY)
        # ears: great fans, gold-rimmed, ribbed
        M.add(f'ear{s}', lambda p, s=s: ell(p, (-.15, 1.85, 1.2 * s), (.1, 1.0, .9)), BODY)
        M.add(f'eg{s}', lambda p, s=s: np.maximum(ell(p, (-.18, 1.85, 1.2 * s), (.07, 1.05, .95)), -ell(p, (-.18, 1.85, 1.2 * s), (.2, .9, .8))), GOLD)
        for j in range(4): M.add(f'er{s}{j}', lambda p, s=s, j=j: cap(p, (-.08, 1.85, .5 * s), (-.08, 1.85 + np.cos(j * .7 - 1) * .85, (.5 + np.sin(j * .7 - 1 + 1.6) * .8) * s), .03), GLOW)
        horn(M, f'tk{s}', (1.0, 1.42, .33 * s), (.5, -.5, .2 * s), (.3, .55, .1 * s), .19, TUSK, 7)            # the tusks: down, out, curling up
        M.add(f'eye{s}', lambda p, s=s: ell(p, (1.05, 2.12, .32 * s), (.05, .04, .12)), EYE)
        M.add(f'brow{s}', lambda p, s=s: blade_d(p, (.95, 2.3, .05 * s), (.05, -.1, s), .55, .14, .05, (0, 1, 0), 0), GOLD)
    if F:
        M.add('trident', lambda p: cap(p, (.15, -1.2, 2.15), (.15, 3.7, 2.15), .055), GOLD)
        for j in range(3): M.add(f'tp{j}', lambda p, j=j: blade_d(p, (.15, 3.35, 2.15 + (j - 1) * .12), (0, 1, (j - 1) * .35), .7 - abs(j - 1) * .15, .12, .04, (1, 0, 0), 0), GLOW)
        # v936 the cosmic dark-matter dagger of the painting: a great curved blade of void with a molten edge and a violet core
        VOIDB = mat((.02, .0, .04), .2, .4, e=(.06, .01, .16), v=(.7, .25, 1))
        M.add('scimE', lambda p: blade_d(p, (1.05, -.9, -1.35), (.6, -.9, -.15), 2.45, .36, .026, (0, 0, 1), -.45), GLOW)
        M.add('scim', lambda p: blade_d(p, (1.05, -.9, -1.35), (.6, -.9, -.15), 2.4, .32, .06, (0, 0, 1), -.45), VOIDB)
        M.add('scimC', lambda p: blade_d(p, (1.05, -.9, -1.35), (.6, -.9, -.15), 2.2, .07, .07, (0, 0, 1), -.45), VIO)
        # and the crimson cape that falls from its shoulders, burning at the hem
        CAPE = mat((.2, .01, .025), .6, .1, e=(.03, 0, .005), v=(1, .32, .05))
        def cape(p):
            x, y, z = p[..., 0], p[..., 1], p[..., 2]; t = np.clip((1.55 - y) / 4.3, 0, 1); xc = -1.0 - .55 * t + .07 * np.sin(z * 6 + t * 3); hw = 1.05 + .55 * t
            return np.maximum(np.maximum(np.abs(x - xc) - .045, np.abs(z) - hw), np.maximum(y - 1.6, -2.75 - y)) * .7
        M.add('cape', cape, CAPE)
        M.add('vorb', lambda p: sphere(p, (.3, 3.2, -2.15), .32), VIO); M.add('vorbR', lambda p: ring(p, (.3, 3.2, -2.15), 'x', .46, .04, .06), GOLD)
    else:
        M.add('orb', lambda p: sphere(p, (.3, 3.2, -2.15), .28), GLOW)
        M.add('chak', lambda p: ring(p, (.15, 3.15, 2.15), 'x', .42, .04, .07), GOLD); M.add('chakG', lambda p: ring(p, (.15, 3.15, 2.15), 'x', .3, .03, .03), GLOW)
    M.add('head', lambda p: smin(ell(p, (.4, 2.05, 0), (.72, .78, .66)), ell(p, (.75, 2.35, 0), (.35, .3, .5)), .2), BODY)
    M.add('fore', lambda p: blade_d(p, (.95, 1.95, 0), (.1, 1, 0), .9, .22, .06, (1, 0, 0), .15), GOLD)
    tube(M, 'trunk', [(1.05, 1.75, 0), (1.3, 1.1, 0), (1.35, .35, 0), (1.2, -.4, 0), (1.35, -1.0, 0), (1.75, -1.05, 0), (1.85, -.75, 0)], .33, .08, BODY)
    for j in range(5): M.add(f'tr{j}', lambda p, j=j: ring(p, (1.3, 1.25 - j * .38, 0), 'y', .3 - j * .025, .04, .04), GOLD)
    for i in range(9):  # the crown: tall blades
        a = (i - 4) * .26
        M.add(f'cr{i}', lambda p, a=a: blade_d(p, (.3, 2.62, np.sin(a) * .45), (-.15 - abs(a) * .3, 1, np.sin(a) * .7), 1.0 + np.cos(a * 1.5) * .45, .1, .04, (1, 0, 0), 0), GOLD if i % 2 else GLOW)
    M.add('circ', lambda p: ring(p, (.35, 2.65, 0), 'y', .55, .08, .07), GOLD)
    for k in range(3):
        R = 1.3 + k * .45; M.add(f'halo{k}', lambda p, k=k, R=R: ring(p, (-.7 - k * .1, 2.25, 0), 'x', R, .035, .05), GLOW if k == 1 else GOLD)
        for j in range(12 if k == 2 else 0): M.add(f'ht{k}{j}', lambda p, R=R, j=j: spike(p, (-.9, 2.25 + np.sin(j / 12 * 6.283) * R, np.cos(j / 12 * 6.283) * R), (-.9, 2.25 + np.sin(j / 12 * 6.283) * (R + .35), np.cos(j / 12 * 6.283) * (R + .35)), .06), GOLD)
(biped if F else quad)()
M.bake(sys.argv[1], paint(M))
