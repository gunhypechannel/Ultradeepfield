# Vaelthar, the Celestial Ruin (super boss "vae", BOSS3D.vaelthar): the head and jaw re-sculpted after the owner's painting
# docs/art/boss/vaelthar.webp (v1021): a dragon's head of dark violet scale armoured in gold-edged plates, roaring: a long skull and
# snout, heavy gold brow plates over slanted violet-white eyes, a ridge of armour plates down the snout, two pairs of long gold horns
# swept back with a row of dark spikes between them, gold cheek blades, rows of long fangs, violet light burning in the throat, the
# scales veined with violet energy. Built in the game's own frames (hd: the head group, scaled 1.75, looking down +z; jaw: its hinge at
# hd (0, -.15, -.9)), so the rig, the roar, the eyes' glow and the beam from the mouth are untouched.
#   python3 wb_vae_sculpt.py head|jaw <outdir> [voxel] -> <outdir>/vae_<part>
import sys, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *

SCALE = mat((.07, .035, .11), .32, .75, v=(.75, .35, 1.1)); SCALEF = mat((.07, .035, .11), .3, .75); DARK = mat((.02, .012, .03), .4, .5)
GOLD = mat((.9, .64, .2), .2, 1); GOLD2 = mat((.7, .48, .14), .3, 1); TOOTH = mat((.85, .8, .9), .35, .1)
EYE = mat((.8, .65, 1), .1, 0, e=(1.6, 1.0, 2.4)); FIRE = mat((.6, .3, 1), .2, 0, e=(1.3, .5, 2.3))

def flat(f, ky):   # a field squashed vertically by ky about y = 0 (a flatter skull)
    return lambda p: f(np.stack([p[..., 0], p[..., 1] * ky, p[..., 2]], -1)) / ky

def head(M):
    M.add('cr', lambda p: ell(p, (0, .55, -.35), (1.25, .85, 1.65)), SCALE)                            # the cranium
    M.add('sn', flat(lambda p: rcone(p, (0, .6, .7), (0, .42, 3.95), .9, .4), 1.35), SCALE, .35)       # the long snout
    M.add('pa', lambda p: ell(p, (0, .05, 1.9), (.62, .22, 1.7)), FIRE, .05)                           # the throat's light, under the palate
    for j in range(6):   # armour plates down the ridge of the snout
        M.add(f'sp{j}', lambda p, j=j: ell(p, (0, .92 - .06 * j, .6 + .58 * j), (.55 - .055 * j, .11, .34)), GOLD if j % 2 == 0 else GOLD2, .03)
    for s in (1, -1):
        M.add(f'bw{s}', lambda p, s=s: rcone(p, (s * .3, .98, 1.4), (s * 1.0, 1.12, -.2), .1, .18), GOLD, .06)   # the heavy gold brow
        M.add(f'ey{s}', lambda p, s=s: ell(p, (s * .79, .72, 1.02), (.32, .1, .2)), EYE)                  # slanted violet-white eyes
        M.add(f'eb{s}', lambda p, s=s: ell(p, (s * .76, .7, .78), (.38, .17, .27)), DARK, .03)          # their dark sockets
        M.add(f'ns{s}', lambda p, s=s: ell(p, (s * .26, .62, 3.86), (.1, .07, .12)), DARK)             # nostrils
        M.add(f'ck{s}', lambda p, s=s: rcone(p, (s * 1.05, .3, .3), (s * 1.95, .55, -1.35), .22, .03), GOLD2)   # gold cheek blades
        M.add(f'ck2{s}', lambda p, s=s: rcone(p, (s * 1.0, -.05, -.1), (s * 1.75, -.35, -1.55), .18, .03), GOLD)
        horn(M, f'hA{s}', (s * .7, 1.1, -.55), (s * .3, .45, -.65), (s * .2, .12, -.8), .17, GOLD, 9)          # the great horns, swept back
        horn(M, f'hB{s}', (s * 1.0, .55, -.95), (s * .38, .05, -.58), (s * .16, -.12, -.72), .12, GOLD2, 8)         # a lower pair
        for j in range(7):   # upper fangs along the jaw's edge, the front pair longest
            z = .55 + j * .5; L = .22 + .05 * j + (.22 if j == 6 else 0)
            M.add(f'ft{s}{j}', lambda p, s=s, z=z, L=L: spike(p, (s * (.68 - j * .06), .02, z), (s * (.66 - j * .06), .02 - L, z + .04), .07 + L * .1), TOOTH)
    for j in range(6):   # dark spikes down the back of the skull between the horns
        M.add(f'ds{j}', lambda p, j=j: spike(p, (0, 1.15 - j * .08, -.55 - j * .42), (0, 1.75 - j * .12, -1.1 - j * .5), .16 - j * .015), DARK)

def jaw(M):   # the lower jaw, from its hinge
    M.add('md', flat(lambda p: rcone(p, (0, -.1, .25), (0, -.25, 4.1), .85, .36), 1.6), SCALE, .2)
    M.add('tg', lambda p: ell(p, (0, .02, 2.0), (.42, .12, 1.5)), FIRE, .05)                            # the burning tongue of light
    for s in (1, -1):
        M.add(f'gp{s}', lambda p, s=s: rcone(p, (s * .7, -.15, .4), (s * .36, -.3, 3.7), .2, .12), GOLD, .06)   # gold plates along the jaw
        for j in range(7):
            z = 1.25 + j * .45; L = .2 + .04 * j + (.2 if j == 6 else 0)
            M.add(f'lt{s}{j}', lambda p, s=s, z=z, L=L: spike(p, (s * (.6 - j * .05), .05, z), (s * (.58 - j * .05), .05 + L, z + .03), .07 + L * .1), TOOTH)
    M.add('cs', lambda p: spike(p, (0, -.45, 3.2), (0, -1.05, 3.6), .2), GOLD)                            # the chin spike

def chest(M):   # the torso, in the body's frame (the chest core's rune circle at (0, 4.4, 3.45)): a dragon's chest, broad and armoured;
    # its plates, ribs and rings lie on its surface (each one the torso's skin, offset, cut to a patch)
    TC, TR = (0, 2.7, .1), (3.9, 4.9, 3.1)
    tor = lambda p: ell(p, TC, TR)
    skin = lambda p, o, t: np.abs(ell(p, TC, (TR[0] + o, TR[1] + o, TR[2] + o))) - t          # a shell o off the surface, t thick
    M.add('tr', tor, SCALE)
    for s in (1, -1):
        M.add(f'sh{s}', lambda p, s=s: ell(p, (s * 3.0, 6.0, .7), (1.6, 1.4, 1.5)), SCALE, .6)          # the shoulders
        for j in range(5):   # armour plates over each side of the chest, gold-edged, overlapping down
            cx, cy = s * (1.55 + .12 * j), 6.6 - j * .95
            reg = lambda p, cx=cx, cy=cy, rx=1.2, ry=.55: np.sqrt(((p[..., 0] - cx) / rx) ** 2 + ((p[..., 1] - cy) / ry) ** 2) - 1
            M.add(f'cp{s}{j}', lambda p, reg=reg: np.maximum(np.maximum(skin(p, .12, .12), reg(p) * .5), -p[..., 2]), DARK, .02)
            M.add(f'ce{s}{j}', lambda p, reg=reg: np.maximum(np.maximum(skin(p, .14, .08), np.abs(reg(p) * .5 + .04) - .045), -p[..., 2]), GOLD)
        for j in range(5):   # the ribs: gold bands round the flanks
            y = 3.3 - j * .8
            M.add(f'rb{s}{j}', lambda p, s=s, y=y: np.maximum(np.maximum(skin(p, .06, .09), np.abs(p[..., 1] - y) - .11), -(p[..., 0] * s) + 2.2), GOLD2)
    for j in range(6):   # the belly: broad scutes down the front, gold and dark in turn
        y = 2.4 - j * .72
        reg = lambda p, y=y, j=j: np.sqrt((p[..., 0] / (1.9 - .15 * j)) ** 2 + ((p[..., 1] - y) / .32) ** 2) - 1
        M.add(f'bs{j}', lambda p, reg=reg: np.maximum(np.maximum(skin(p, .1, .1), reg(p) * .4), -p[..., 2]), GOLD if j % 2 == 0 else DARK, .02)
    for r, w in ((1.75, .1), (2.4, .13), (2.95, .08)):   # the rune circle's gold rings round the heart, set into the chest
        M.add(f'rr{r}', lambda p, r=r, w=w: np.maximum(np.maximum(skin(p, .1, .12), np.abs(np.hypot(p[..., 0], p[..., 1] - 4.4) - r) - w), -p[..., 2]), GOLD)
    for j in range(8):   # spikes along the back
        M.add(f'bk{j}', lambda p, j=j: spike(p, (0, 6.5 - j * .9, -2.2 + j * .12), (0, 7.3 - j * .95, -3.5 + j * .08), .3), DARK)

# the forelimbs, right side (the left mirrors it), each in its own joint's frame inside the shoulder group (scaled 2.05 in the game):
# upper arm in 'up' (shoulder at the origin, elbow at (1.4, -2.6, 1.6)), forearm in 'el' (wrist at (-.4, -1.4, 3.0)), the claw in 'hand'
def band(a, d, t0, t1, R0, R1):   # a flat-ended tapering section of the limb's axis from t0 to t1 (radius R0 -> R1)
    def f(p):
        q = p - a; t = q @ d; rad = np.sqrt(np.maximum(np.sum(q * q, -1) - t * t, 0)); u = np.clip((t - t0) / (t1 - t0), 0, 1)
        return np.maximum(rad - (R0 + (R1 - R0) * u), np.maximum(t0 - t, t - t1))
    return f
def limb(M, nm, a, b, r0, r1, n, side):   # an armoured limb: dark scale, overlapping plates flaring at their gold-edged lower rims, spikes outside
    a = np.array(a, np.float32); b = np.array(b, np.float32); d = b - a; Ln = float(np.linalg.norm(d)); d /= Ln
    M.add(nm + 'c', lambda p: rcone(p, tuple(a), tuple(b), r0, r1), SCALE)
    for j in range(n):
        t0 = Ln * j / n; t1 = Ln * (j + .92) / n; ra = r0 + (r1 - r0) * j / n; rb = r0 + (r1 - r0) * (j + .92) / n
        M.add(f'{nm}p{j}', band(a, d, t0, t1, ra * 1.04, rb * 1.16), DARK, .02)                             # a plate, flaring
        M.add(f'{nm}g{j}', band(a, d, t1 - .07, t1, rb * 1.16, rb * 1.19), GOLD)                            # its gold rim
        sp = a + d * (t0 + t1) / 2; o = np.array(side, np.float32); r = (ra + rb) / 2
        M.add(f'{nm}s{j}', lambda p, sp=tuple(sp + o * r), tip=tuple(sp + o * (r + .55) + d * .35), r=r: spike(p, sp, tip, .12), GOLD2)
def uarm(M):
    limb(M, 'u', (0, 0, 0), (1.4, -2.6, 1.6), .95, .72, 3, (.8, .2, -.55))
    M.add('pd', lambda p: np.maximum(ell(p, (.25, .55, -.1), (1.35, .9, 1.25)), -ell(p, (.25, .2, -.1), (1.15, .85, 1.1))), DARK)   # the great pauldron
    M.add('pr', lambda p: np.maximum(np.maximum(ell(p, (.25, .55, -.1), (1.39, .94, 1.29)), -ell(p, (.25, .2, -.1), (1.15, .85, 1.1))), p[..., 1] - .42), GOLD)   # its gold rim
    for j in range(4):   # its spikes, swept back and up
        M.add(f'pk{j}', lambda p, j=j: spike(p, (.5 + j * .25, 1.0 - j * .12, -.4 - j * .2), (1.1 + j * .45, 2.0 - j * .25, -1.3 - j * .3), .17), DARK)
def farm(M):
    limb(M, 'f', (0, 0, 0), (-.4, -1.4, 3.0), .75, .55, 3, (.85, -.1, -.2))
    M.add('vb', lambda p: rcone(p, (-.06, -.25, .55), (-.33, -1.15, 2.6), .82, .66), GOLD2, .05)            # the gold vambrace
    M.add('vf', lambda p: np.maximum(ell(p, (.55, -.5, 1.4), (.12, .5, 1.5)), -ell(p, (.4, -.5, 1.4), (.1, .45, 1.4))), GOLD)   # its blade fin
def hand(M):
    M.add('pm', lambda p: ell(p, (0, 0, .15), (.7, .48, .65)), SCALE)
    M.add('kn', lambda p: ell(p, (0, .15, .35), (.66, .2, .45)), GOLD2, .05)
    for k in range(4):   # four great crescent claws, curving forward and down
        x = (k - 1.5) * .32; pts = [(x, 0, .55)]; dirv = np.array((x * .3, -.1, 1.0), np.float32)
        for i in range(6):
            dirv = dirv * .78 + np.array((0, -.55, -.05), np.float32) * .22; pts.append(tuple(np.array(pts[-1], np.float32) + dirv * .42))
        M.add(f'cl{k}', lambda p, pts=pts: tube_d(p, pts, .17 if k != 3 else .2, .01), GOLD)

def seg(M):   # one ring of the neck and tail chain, in the chain's own frame (along z, about 1.3 long, ~1.1 across; the game stretches
    # it 1.45 along the chain): a six-sided armoured band of dark scale, its plates flaring back to a gold rim, a scute ridge on every facet
    hexr = lambda p: np.maximum(np.abs(p[..., 0]), np.maximum(np.abs(.5 * p[..., 0] + .866 * p[..., 1]), np.abs(.5 * p[..., 0] - .866 * p[..., 1])))
    def hband(z0, z1, R0, R1, rr=.04):
        def f(p):
            z = p[..., 2]; u = np.clip((z - z0) / (z1 - z0), 0, 1); return np.maximum(hexr(p) - (R0 + (R1 - R0) * u), np.maximum(z0 - z, z - z1)) - rr
        return f
    M.add('core', lambda p: rcone(p, (0, 0, -.5), (0, 0, .5), .82, .82), SCALE)
    M.add('pl', hband(-.6, .5, .84, 1.02), DARK, .02)                      # the plate band, flaring toward its trailing edge
    M.add('rim', hband(.44, .58, 1.02, 1.07), GOLD)                         # its gold rim
    for k in range(6):   # a raised scute down the middle of each facet
        a = k * np.pi / 3 + np.pi / 6; d = np.array((np.cos(a), np.sin(a), 0), np.float32)
        M.add(f'sc{k}', lambda p, d=d: rcone(p, tuple(d * .88 + np.array((0, 0, -.45), np.float32)), tuple(d * 1.0 + np.array((0, 0, .45), np.float32)), .07, .1), DARK, .04)

SPEC = {'head': (head, (-3.2, -1.4, -4.6), (3.2, 3.4, 4.6), .022), 'jaw': (jaw, (-1.4, -1.6, -.6), (1.4, 1.0, 4.8), .02), 'chest': (chest, (-6, -3.4, -4.2), (6, 9.2, 4.4), .04),
        'uarm': (uarm, (-1.8, -3.6, -2.4), (3.4, 2.6, 2.8), .02), 'farm': (farm, (-1.6, -2.4, -1.2), (1.4, 1.2, 3.8), .018), 'hand': (hand, (-1.2, -2.8, -1), (1.2, 1, 3.4), .016),
        'seg': (seg, (-1.4, -1.4, -.9), (1.4, 1.4, .9), .018)}
if __name__ == '__main__':
    k = sys.argv[1]; f, lo, hi, vox = SPEC[k]; vox = float(sys.argv[3]) if len(sys.argv) > 3 else vox
    M = Model(lo, hi, vox); f(M); M.bake(sys.argv[2] + '/vae_' + k, paint(M))
