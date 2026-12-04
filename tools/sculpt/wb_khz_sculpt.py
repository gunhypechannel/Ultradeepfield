# Khezaroth, the Dark Matter Sphinx (super boss "khz", BOSS3D.khezaroth): the head re-sculpted after the owner's painting
# docs/art/boss/khezaroth.webp (v1021; owner: keep his cat-like face and refine it): a great cat's face of cracked black stone with violet light in the cracks, glowing violet eyes
# deep under a heavy brow, a straight nose, full lips, a braided gold false beard, a gold diadem with the rearing cobra (uraeus) and its
# gem on the brow, and the nemes headcloth in broad gold and obsidian stripes flaring to the shoulders with two striped lappets down the
# chest. Built in the head group's own frame (the face looks down +z, the group is scaled 1.4 in the game), so the rig, the eyes' glow,
# the halo and every move are untouched.   python3 wb_khz_sculpt.py head <outdir> [voxel] -> <outdir>/khz_head
import sys, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *

STONE = mat((.035, .028, .045), .55, .35, v=(.8, .35, 1.1)); STONE2 = mat((.05, .04, .06), .5, .35, v=(.7, .3, 1.0))
OBS = mat((.02, .015, .03), .25, .7); GOLD = mat((.9, .64, .2), .2, 1); GOLD2 = mat((.75, .5, .14), .3, 1)
EYE = mat((.55, .25, .9), .1, 0, e=(.95, .3, 1.9)); STONEF = mat((.035, .028, .045), .5, .35); STONEF2 = mat((.05, .04, .06), .45, .35); LIP = mat((.02, .015, .025), .6, .2); GEM = mat((.7, .4, 1), .1, 0, e=(1.2, .45, 2.0))

def slant(c, r, a):   # an ellipsoid tipped by a about z
    ca, sa = np.cos(a), np.sin(a)
    def f(p):
        q = p - np.array(c, np.float32); x = q[..., 0] * ca + q[..., 1] * sa; y = -q[..., 0] * sa + q[..., 1] * ca
        return ell(np.stack([x, y, q[..., 2]], -1), (0, 0, 0), r)
    return f
def stripes(M, nm, f, y0, y1, h, mats, k=0):
    """the field f cut into horizontal bands of height h, alternating materials"""
    n = int(np.ceil((y1 - y0) / h))
    for i in range(n):
        yc = y0 + (i + .5) * h
        M.add(f'{nm}{i}', lambda p, yc=yc, f=f: np.maximum(f(p), np.abs(p[..., 1] - yc) - h * .5), mats[i % len(mats)], k)

def head(M):
    # the skull and the face: a great cat's face (the sphinx), refined after the painting: a broad flat brow, slanted almond eyes with
    # slit pupils burning violet, a long broad nose bridge to a dark triangular nose pad, full whisker pads split by the philtrum, a small
    # tucked chin, high cheekbones swept back into a ruff of carved stone fur, fangs showing under the lip
    M.add('sk', lambda p: ell(p, (0, 2.25, -.15), (2.05, 2.5, 2.1)), STONE)
    M.add('fh', lambda p: ell(p, (0, 3.05, 1.0), (1.7, .95, 1.0)), STONEF, .3)                         # the broad flat brow
    M.add('cb', lambda p: np.minimum(ell(p, (1.05, 1.75, 1.35), (.75, .55, .6)), ell(p, (-1.05, 1.75, 1.35), (.75, .55, .6))), STONEF, .35)   # high cheekbones
    M.add('mz', lambda p: ell(p, (0, 1.25, 1.75), (1.05, .8, .9)), STONEF, .35)                       # the muzzle, pushed forward
    M.add('nb', lambda p: box(p, (0, 1.95, 2.25), (.3, .55, .22), .18), STONEF2, .2)                    # the long broad nose bridge
    M.add('np', lambda p: np.maximum(ell(p, (0, 1.42, 2.62), (.36, .2, .18)), p[..., 1] - 1.42 - (np.abs(p[..., 0]) * -.55 + .12)), OBS, .05)   # the dark nose pad, a rounded triangle
    for s in (1, -1):
        M.add(f'wp{s}', lambda p, s=s: ell(p, (s * .4, .98, 2.32), (.47, .36, .34)), STONEF2, .12)      # the whisker pads
        for j in range(3):
            for i in range(3):
                M.add(f'wd{s}{j}{i}', lambda p, s=s, j=j, i=i: sphere(p, (s * (.3 + i * .16), 1.08 - j * .13, 2.62 - i * .05 - j * .02), .03), GEM)   # glowing whisker pores
        M.add(f'so{s}', slant((s * .62, 2.2, 1.78), (.5, .2, .3), s * .28), LIP, .03)                  # the sockets
        M.add(f'ey{s}', slant((s * .63, 2.18, 2.06), (.38, .12, .15), s * .28), EYE)                    # almond eyes, slanting up
        M.add(f'pu{s}', lambda p, s=s: ell(p, (s * .63, 2.18, 2.2), (.04, .11, .03)), LIP)            # slit pupils
        M.add(f'br{s}', lambda p, s=s: rcone(p, (s * .12, 2.42, 2.3), (s * 1.3, 2.62, 1.65), .16, .2), STONEF2, .14)   # the brow, down to the nose
        for j in range(5):   # the ruff: carved stone fur swept back off the cheeks
            M.add(f'rf{s}{j}', lambda p, s=s, j=j: rcone(p, (s * 1.45, 2.0 - j * .35, .9 - j * .1), (s * (2.3 + .1 * j), 1.6 - j * .42, .1 - j * .15), .3 - j * .02, .03), STONE, .12)
        M.add(f'fg{s}', lambda p, s=s: spike(p, (s * .32, .62, 2.25), (s * .3, .28, 2.3), .07), GOLD)  # fangs under the lip
    M.add('ph', lambda p: box(p, (0, 1.02, 2.55), (.03, .2, .08), .02), LIP)                           # the philtrum
    M.add('lp', lambda p: np.minimum(ell(p, (.32, .66, 2.25), (.38, .07, .2)), ell(p, (-.32, .66, 2.25), (.38, .07, .2))), LIP, .04)   # the split upper lip
    M.add('ch', lambda p: ell(p, (0, .38, 1.85), (.55, .32, .5)), STONEF, .2)                           # a small tucked chin
    M.add('nk', lambda p: rcone(p, (0, .6, -.2), (0, -2.4, -.3), 1.35, 1.7), STONE, .3)               # the neck
    # the false beard: braided gold, bands down its length, squared at the tip
    M.add('bd', lambda p: rcone(p, (0, .25, 1.95), (0, -2.1, 2.55), .36, .3), GOLD2)
    for j in range(7):
        t = j / 6; c = (0, .1 - t * 2.15, 1.98 + t * .55)
        M.add(f'bb{j}', lambda p, c=c, t=t: torus(p - V(0, 0, 0), c, 'y', .36 - t * .05, .07), GOLD)
    M.add('bt', lambda p: box(p, (0, -2.25, 2.58), (.36, .14, .3), .04), GOLD)
    # the diadem and the uraeus: a gold band round the brow, the cobra rearing from its front, a violet gem in its hood
    M.add('dd', lambda p: np.maximum(torus(p, (0, 3.05, -.15), 'y', 2.28, .15), -(p[..., 2] + .4)), GOLD)
    M.add('ub', lambda p: rcone(p, (0, 3.1, 2.1), (0, 3.95, 2.35), .16, .14), GOLD)
    M.add('uh', lambda p: ell(p, (0, 4.15, 2.38), (.42, .55, .12)), GOLD)                              # the cobra's hood
    M.add('uk', lambda p: ell(p, (0, 4.75, 2.48), (.17, .14, .22)), GOLD)                              # its head
    M.add('ug', lambda p: ell(p, (0, 4.1, 2.5), (.16, .22, .06)), GEM)
    # the nemes: a hood over the crown, open at the face, flaring down to the shoulders, in gold and obsidian stripes
    hood = lambda p: np.maximum(np.maximum(ell(p, (0, 2.6, -.35), (2.65, 2.95, 2.7)), -ell(p, (0, 2.0, .6), (2.1, 2.6, 2.3))), p[..., 2] - 1.45)
    stripes(M, 'hd', hood, -.6, 5.7, .42, [GOLD, OBS])
    def flare(p):   # from the temples down and out to the shoulders, a shell open at the front
        y = p[..., 1]; t = np.clip((1.6 - y) / 4.6, 0, 1); R = 2.55 + 1.9 * t ** 1.2
        r = np.sqrt(p[..., 0] ** 2 + (p[..., 2] + .35 + .3 * t) ** 2); sh = np.abs(r - R) - .2
        return np.maximum(np.maximum(sh, np.maximum(y - 1.8, -3.0 - y)), np.maximum(p[..., 2] - (1.0 + .3 * t), -(p[..., 2] + 2.9)))
    stripes(M, 'fl', flare, -3.0, 1.8, .42, [OBS, GOLD])
    for s in (1, -1):   # the lappets down the chest
        lap = lambda p, s=s: box(p, (s * 2.75, -2.6, 1.7), (.75, 2.5, .2), .06)
        stripes(M, f'la{s}', lap, -5.1, -.1, .42, [GOLD, OBS])
        M.add(f'le{s}', lambda p, s=s: box(p, (s * 2.75, -5.15, 1.7), (.82, .12, .26), .04), GOLD)

SPEC = {'head': (head, (-5.8, -5.6, -3.6), (5.8, 5.4, 3.4), .035)}
if __name__ == '__main__':
    k = sys.argv[1]; f, lo, hi, vox = SPEC[k]; vox = float(sys.argv[3]) if len(sys.argv) > 3 else vox
    M = Model(lo, hi, vox); f(M); M.bake(sys.argv[2] + '/khz_' + k, paint(M))
