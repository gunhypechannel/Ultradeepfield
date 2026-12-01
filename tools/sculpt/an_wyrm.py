# The Eternity Wyrm (v929), after the owner's painting (tools/art_src/an/anwyrm.webp): a serpent of gold bone, its open ribcage
# wrapped round a body of blue spirit fire, coiled in a great S; a skull head with long swept horns, a gold glyph-wheel set in its
# cheek, a blue eye and jaws of gold fangs breathing blue fire; heavy engraved gold shackle bands round its body at intervals, chains
# trailing from them; a mane of blue flame along its spine; glyph circles around it. Front (the head) toward +x, up +y.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from an_lib import *
M = Model((-4.6, -2.6, -3.6), (4.6, 3.4, 3.6), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
BONEG = mat((.6, .45, .2), .3, .85, v=(1, .75, .35)); FIRE = mat((.02, .05, .3), .2, .2, e=(.02, .07, .42)); FLAME = mat((.04, .1, .45), .25, 0, e=(.02, .08, .4))
# the spine path: from the head (front, high) back in an S, the tail coiling low round the front
P = []
for i in range(40):
    t = i / 39; a = t * 2.6 * np.pi
    P.append((2.8 - t * 6.0, 1.6 - t * 3.0 + .9 * np.sin(a * .8), 2.3 * np.sin(a * .75) * (1 - .15 * t)))
P = [np.array(p, f32) for p in P]
for i in range(len(P) - 1):
    t = i / (len(P) - 1); r = .75 * (1 - t * .7) + .07
    M.add(f'core{i}', lambda p, a=tuple(P[i]), b=tuple(P[i + 1]), r=r: cap(p, a, b, r * .78), FIRE)
    d = P[i + 1] - P[i]; d /= np.linalg.norm(d)
    if i % 1 == 0 and i > 1:  # a rib hoop round the fire, open at the belly
        up = np.array((0, 1, 0), f32); u = np.cross(d, up); u /= max(np.linalg.norm(u), 1e-6); w = np.cross(u, d)
        for s in (1, -1):
            pts = [tuple(P[i] + (w * np.cos(q) + u * np.sin(q) * s) * r * 1.05) for q in np.linspace(0, 2.4, 5)]
            tube(M, f'rib{i}{s}', pts, r * .12, r * .06, BONEG)
        M.add(f'vert{i}', lambda p, c=tuple(P[i] + w * r * 1.05), dd=tuple(w - d * .4), uu=tuple(u), r=r: blade_d(p, c, dd, r * .7, r * .2, r * .07, uu, 0), BONEG)
    if i % 2 == 0 and i < 34:  # the flame mane along the spine
        up = np.array((0, 1, 0), f32); u = np.cross(d, up); u /= max(np.linalg.norm(u), 1e-6); w = np.cross(u, d)
        M.add(f'mane{i}', lambda p, c=tuple(P[i] + w * r * 1.1), dd=tuple(w - d * .6), r=r: blade_d(p, c, dd, r * 1.6, r * .3, r * .08, (0, 0, 1), .2), FLAME)
    if i in (6, 13, 21, 29, 35):  # engraved shackle bands, chains trailing
        M.add(f'band{i}', lambda p, c=tuple(P[i]), d=tuple(d), r=r: ring_d(p, c, d, r * 1.18, r * .32, r * .12), GOLD)
        M.add(f'bandg{i}', lambda p, c=tuple(P[i]), d=tuple(d), r=r: ring_d(p, c, d, r * 1.24, r * .08, r * .05), EMBER)
        chain(M, f'bch{i}', [tuple(P[i] + np.array((0, -r * 1.2, 0))), tuple(P[i] + np.array((.4, -r * 1.2 - 1.0, .3)))], .11)
# the skull head
H = P[0]; HD = np.array((1, -.15, .25), f32); HD = HD / np.linalg.norm(HD)
M.add('skull', lambda p: ell(p, tuple(H + HD * .35 + (0, .2, 0)), (.95, .6, .62)), BONEG)
for s in (1, -1): M.add(f'brow{s}', lambda p, s=s: rcone(p, tuple(H + HD * .2 + (0, .55, .3 * s)), tuple(H + HD * 1.3 + (0, .3, .2 * s)), .14, .05), BONEG)
M.add('snout', lambda p: rcone(p, tuple(H + HD * .6 + (0, .2, 0)), tuple(H + HD * 1.9 + (0, .15, 0)), .38, .17), BONEG)
M.add('jaw', lambda p: rcone(p, tuple(H + HD * .3 + (0, -.25, 0)), tuple(H + HD * 1.6 + (0, -1.0, 0)), .25, .1), BONEG)
M.add('mouthfire', lambda p: ell(p, tuple(H + HD * 1.1 + (0, -.35, 0)), (.6, .3, .22)), SPIRIT)
for k in range(8):
    for s in (1, -1):
        b = H + HD * (.75 + k * .15) + (0, .02, .2 * s); M.add(f'ft{k}{s}', lambda p, b=tuple(b): spike(p, b, (b[0], b[1] - .36, b[2]), .055), GOLDP)
        b2 = H + HD * (.6 + k * .13) + (0, -.42 - k * .075, .15 * s); M.add(f'fb{k}{s}', lambda p, b2=tuple(b2): spike(p, b2, (b2[0], b2[1] + .3, b2[2]), .05), GOLDP)
for s in (1, -1):
    M.add(f'eye{s}', lambda p, s=s: ell(p, tuple(H + HD * .7 + (0, .4, .3 * s)), (.1, .07, .07)), SPIRIT)
    glyph_ring(M, f'cheek{s}', tuple(H + HD * .2 + (0, .15, .5 * s)), 'z', .3, .03, 10)
    horn(M, f'hn{s}', tuple(H + HD * .05 + (0, .55, .28 * s)), (-.38, .3, .1 * s), (-.5, .05, .05 * s), .17, BONEG, 6)
    horn(M, f'hn2{s}', tuple(H + HD * .25 + (0, .4, .35 * s)), (-.15, .14, .12 * s), (-.25, .05, .08 * s), .09, BONEG, 5)
# glyph circles round it
glyph_ring(M, 'g1', (0, .6, 0), 'z', 3.1, .05, 44)
glyph_ring(M, 'g2', (-.4, .1, 0), 'y', 3.5, .04, 40)
def ring_d(p, c, d, R, w, h):
    d = np.array(d, f32); u = np.cross(d, np.array((0, 1, 0), f32)); u = u / max(np.linalg.norm(u), 1e-6); v = np.cross(d, u); q = p - V(*c)
    a = q @ d; o = np.sqrt((q @ u) ** 2 + (q @ v) ** 2); e = np.stack([np.abs(o - R) - h, np.abs(a) - w], -1)
    return np.minimum(np.max(e, -1), 0) + L(np.maximum(e, 0))
M.bake(sys.argv[1], apaint(M))
