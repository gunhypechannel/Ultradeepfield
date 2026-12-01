# The Neverending Punishment's units sculpted after the owner's paintings (v929, tools/art_src/an/<key>.webp): shared materials and
# shapes. Frame: front toward +x, up +y. The look of the season: black-violet obsidian armour, gold trim with veins of light, blue-white
# spirit fire, violet lightning, golden chains, and gold glyph rings with glowing runes.
import numpy as np
from pn_lib import *
GOLD = mat((.62, .42, .14), .2, 1, v=(1, .72, .3), a=(.32, .02))      # engraved gold trim, light running through it
GOLDP = mat((.66, .46, .16), .18, 1)                                    # plain polished gold (chain links, spikes)
OBS = mat((.04, .03, .06), .28, .8, v=(.28, .16, .55), a=(.4, .025))     # black-violet armour with violet veins
VOID = mat((.05, .025, .11), .3, .3, e=(.035, .015, .09)); VOID['g'] = 1    # star-cloth (cloaks, the field inside things)
SPIRIT = mat((.55, .75, 1), .15, 0, e=(.35, .6, 1.25))                  # blue-white spirit fire
VIOLET = mat((.35, .15, .8), .2, 0, e=(.32, .12, .85))                     # violet lightning light
EMBER = mat((1, .75, .35), .2, 0, e=(1.2, .75, .3))                     # gold light (eyes, cores, rune glow)
CRIM = mat((.35, .03, .06), .3, .4, e=(.16, .0, .03), v=(1, .3, .25))  # crimson feathers
GHOST = mat((.35, .5, .85), .15, .2, e=(.12, .25, .55), v=(.5, .8, 1)) # translucent ghost-hull blue, light running through it
STONE = mat((.12, .1, .14), .7, .2, v=(.6, .3, 1))                      # cracked dark stone with violet light
MANE = mat((.78, .76, .82), .6, .05)
def chain(M, nm, pts, r, mat_=GOLDP, every=1.0):
    # golden chain links along a polyline: tori of major radius r alternating 90 degrees; 'every' spaces them (1 = touching)
    pts = [np.array(p, f32) for p in pts]; L_ = 2.2 * r * every; k = 0
    for a, b in zip(pts[:-1], pts[1:]):
        d = b - a; ln = float(np.linalg.norm(d)); d = d / ln; n = max(1, int(ln / L_))
        up = np.array((0, 1, 0), f32) if abs(d[1]) < .9 else np.array((1, 0, 0), f32)
        u = np.cross(d, up); u /= np.linalg.norm(u); w = np.cross(d, u)
        for i in range(n):
            c = a + d * (ln * (i + .5) / n); nrm = u if k % 2 else w  # the link's axis (normal of its plane)
            M.add(f'{nm}{k}', lambda p, c=tuple(c), d=tuple(d), nrm=tuple(nrm): link(p, c, d, nrm, r), mat_); k += 1
def link(p, c, d, nrm, r):
    # one stretched chain link: a torus in the plane spanned by d (its long axis) and nrm x d, of major radius r, tube r * .3
    d = np.array(d, f32); n = np.array(nrm, f32); v = np.cross(n, d); q = p - V(*c); x = q @ d; y = q @ v; z = q @ n
    xs = np.maximum(np.abs(x) - r * .45, 0) * np.sign(x); rr = np.sqrt(xs * xs + y * y) - r
    return np.sqrt(rr * rr + z * z) - r * .3
def glyph_ring(M, nm, c, axis, R, w=.05, n=24, run=EMBER, gold=GOLDP, R2=None):
    # a glyph circle: a gold band with a thin inner band, and runes (small glowing bars and ticks) set between them
    M.add(nm + 'o', lambda p: ring(p, c, axis, R, w, w * .7), gold)
    R2 = R2 or R * .86; M.add(nm + 'i', lambda p: ring(p, c, axis, R2, w * .6, w * .4), gold)
    i_ = 'xyz'.index(axis); ax = [a for a in range(3) if a != i_]
    for k in range(n):
        a = k / n * 2 * np.pi; rm = (R + R2) / 2; pos = [c[0], c[1], c[2]]; pos[ax[0]] += np.cos(a) * rm; pos[ax[1]] += np.sin(a) * rm
        rad = [0, 0, 0]; rad[ax[0]] = np.cos(a); rad[ax[1]] = np.sin(a); h = (R - R2) * (.22 if k % 3 else .36)
        M.add(f'{nm}r{k}', lambda p, pos=tuple(pos), rad=tuple(rad), h=h: cap(p, tuple(np.array(pos) - np.array(rad) * h), tuple(np.array(pos) + np.array(rad) * h), w * .35), run)
def spikes(M, nm, base, d, n, L0, r, spread, mat_=GOLDP, up=(0, 1, 0)):
    # a fan of spikes from a base point around direction d
    d = np.array(d, f32); d /= np.linalg.norm(d); u = np.cross(d, np.array(up, f32)); u /= max(np.linalg.norm(u), 1e-6)
    for i in range(n):
        t = (i / max(n - 1, 1) - .5) * 2; dd = d + u * t * spread; dd /= np.linalg.norm(dd); L_ = L0 * (1 - .3 * abs(t))
        M.add(f'{nm}{i}', lambda p, b=tuple(base), e=tuple(np.array(base) + dd * L_): spike(p, b, e, r), mat_)
def apaint(M):
    # pn_lib's veins and panels, plus the star-cloth: little stars in anything marked 'g'
    f0 = paint(M); mats = [m for (_, _, m, _) in M.parts]
    def f(P, N, A, E, idx):
        f0(P, N, A, E, idx)
        gm = np.array([bool(m.get('g')) for m in mats]); ok = idx < len(mats); G = np.zeros(len(idx), bool); G[ok] = gm[idx[ok]]
        if G.any():
            s = (np.abs(np.sin(P[:, 0] * 91.3 + P[:, 1] * 47.1) * np.sin(P[:, 2] * 77.7 + P[:, 1] * 13.3)) > .985) * G
            neb = np.clip(noise3(P, 1.4, 31) * .9 + .2, 0, 1) * G
            E[:, :3] += np.array([.35, .15, .9], f32) * neb[:, None] * .22 + s[:, None] * np.array([1, .95, 1.2], f32) * 1.2
    return f
