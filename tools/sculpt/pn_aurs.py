# Aurelion Ascendant (v897; re-sculpted in v956 after the owner's painting tools/art_src/pn/aur_s.webp, as it stands there): the Bastion
# has stood up, a colossus of cracked ivory plate, gold and blue light, face on. Two great arched legs striding wide and two more behind;
# a tall body with a circular eye-core of gold rings and blue light at its chest, rising into a spire head between swept crest blades
# under its halos; huge cracked crescent plates floating over its shoulders; long blade-arms; blue light running in every seam; spire-
# orbs and rocks orbiting it. Built front +x, sideways z; turned to face the camera (CRC_FACE).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-2.6, -5.2, -4.8), (2.6, 5.4, 4.8), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
IVORY = mat((.36, .33, .28), .42, .2)
GOLD = mat((.62, .46, .2), .22, 1)
IRON = mat((.07, .075, .09), .35, .85)
GLASS = mat((.25, .55, 1), .08, .1, e=(.22, .55, 1.25))
CORE = mat((.7, .9, 1), .1, 0, e=(.6, .85, 1.6))
rng = np.random.default_rng(13)
def ribbon(p, P, W, T, nrm):
    n = np.array(nrm, f32); n /= np.linalg.norm(n); best = None
    for i in range(len(P) - 1):
        a = np.array(P[i], f32); b = np.array(P[i + 1], f32); ab = b - a; h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); q = p - (a + h[..., None] * ab)
        th = np.abs(q @ n); wd = np.linalg.norm(q - (q @ n)[..., None] * n, axis=-1); w = W[i] + (W[i + 1] - W[i]) * h; t = T[i] + (T[i + 1] - T[i]) * h
        d = np.maximum(wd - w, th - t); best = d if best is None else np.minimum(best, d)
    return best * .8
def cracked(f, seed):  # hairline cracks of blue light are drawn per pixel; here the ivory is split with fine dark grooves
    return lambda p: (lambda d: np.maximum(d, -np.maximum(np.abs(noise3(p, 2.6, seed) - .5) - .012, np.abs(d) - .025)))(f(p))
def limb(p, a, b, r0, r1):  # a plated limb: a tapered capsule with a flat front
    return np.maximum(rcone(p, a, b, r0, r1), p[..., 0] - max(r0, r1) * .55)
# --- the body: pelvis, a tall tapering chest, the spire rising from it
M.add('torso', cracked(lambda p: smin(smin(ell(p, (0, -.8, 0), (.7, .55, .95)), rcone(p, (0, -.6, 0), (0, 2.0, 0), .75, 1.05), .2), rcone(p, (0, 1.8, 0), (0, 3.3, 0), .8, .25), .2), 3), IVORY)
M.add('trib', lambda p: rcone(p, (.45, -.6, 0), (.6, 2.1, 0), .16, .2), IRON)                 # an iron keel down its front
for s in (1, -1):  # blue light in the seams of the chest
    M.add(f'tse{s}', lambda p, s=s: rcone(p, (.62, -.4, .5 * s), (.78, 2.6, .25 * s), .04, .03), GLASS)
# the eye-core: concentric gold rings round a blazing blue heart on its chest
M.add('tcore', lambda p: sphere(p, (.95, 1.1, 0), .38), CORE)
for k, (R, w) in enumerate(((.5, .06), (.72, .05), (.95, .07))):
    M.add(f'tring{k}', lambda p, R=R, w=w, k=k: torus(p, (.92 - k * .06, 1.1, 0), 'x', R, w), GOLD)
for k in range(8):
    a = k / 8 * 2 * np.pi; M.add(f'tspk{k}', lambda p, a=a: spike(p, (.9, 1.1 + np.cos(a) * .95, np.sin(a) * .95), (.85, 1.1 + np.cos(a) * 1.35, np.sin(a) * 1.35), .07), GOLD)
# two rear legs, pillars behind
for s in (1, -1):
    M.add(f'rl{s}', cracked(lambda p, s=s: limb(p, (-1.0, -1.0, .5 * s), (-1.3, -4.9, 1.2 * s), .45, .6), 20 + s), IVORY)
# --- the head: the spire between swept crest blades, a blue visor
M.add('head', cracked(lambda p: rcone(p, (0, 3.2, 0), (0, 5.2, 0), .32, .02), 4), IVORY)
M.add('visor', lambda p: rcone(p, (.22, 3.3, 0), (.18, 4.4, 0), .1, .03), GLASS)
for s in (1, -1):
    M.add(f'head{s}', lambda p, s=s: blade_d(p, (0, 3.3, .2 * s), (-.1, 1, .5 * s), 1.6, .3, .06, (1, 0, 0), 0), GOLD)
# --- the halo
M.add('halo0', lambda p: torus(p, (0, 4.3, 0), 'y', 1.9, .07), GOLD)
M.add('halo1', lambda p: torus(p, (0, 4.05, 0), 'y', 1.25, .05), CORE)
# --- per side: the shoulder plates, the blade-arm, the great arched leg
for s in (1, -1):
    S = '%d' % s
    for k in range(2):  # huge cracked crescent plates floating over the shoulder
        P = []; W = []; T = []
        for j in range(12):
            u = j / 11; an = -.3 + 2.4 * u; P.append((-.1 - .2 * k, 2.3 - .8 * k + 1.0 * np.sin(an), (1.2 + .3 * k + 2.0 * (1 - np.cos(an * .75)) ) * s)); W.append(.05 + (.55 - .1 * k) * np.sin(np.pi * u) ** .6); T.append(.08 + .12 * np.sin(np.pi * u))
        M.add(f'sh{S}{k}', cracked(lambda p, P=P, W=W, T=T: ribbon(p, P, W, T, (1, 0, 0)), 30 + k + s), IVORY)
        M.add(f'sh{S}{k + 2}', lambda p, P=P, W=W, T=T: ribbon(p, [(q[0] - .12, q[1], q[2]) for q in P], [max(.01, w - .05) for w in W], [t * .6 for t in T], (1, 0, 0)), IRON)
    # the blade-arm: an upper arm from the shoulder, a long curved blade below the elbow
    M.add(f'ar{S}u0', cracked(lambda p, s=s: limb(p, (0, 1.7, 1.05 * s), (.1, .3, 3.0 * s), .38, .3), 40 + s), IVORY)
    M.add(f'ar{S}u1', lambda p, s=s: sphere(p, (0, 1.7, 1.05 * s), .45), GOLD)
    P = [(.1, .3, 3.0 * s)]; W = [.36]; T = [.12]
    for j in range(1, 10):
        u = j / 9; P.append((.15 + .2 * u, .3 - 2.6 * u, (3.0 + 1.0 * np.sin(np.pi * u * .9)) * s)); W.append(.32 * (1 - u) ** .6 + .01); T.append(.12 * (1 - u * .6))
    M.add(f'ar{S}f0', cracked(lambda p, P=P, W=W, T=T: ribbon(p, P, W, T, (1, 0, 0)), 50 + s), IVORY)
    M.add(f'ar{S}f1', lambda p, P=P: ribbon(p, P, [.03] * len(P), [.16] * len(P), (1, 0, 0)), GLASS)         # its blue edge
    M.add(f'ar{S}f2', lambda p, s=s: sphere(p, (.1, .3, 3.0 * s), .32), GOLD)
    # the great arched leg: thigh striding out, shin down to a broad foot, gold knee, blue seams
    M.add(f'lg{S}t0', cracked(lambda p, s=s: limb(p, (0, -.9, .6 * s), (.15, -2.5, 2.2 * s), .62, .55), 60 + s), IVORY)
    M.add(f'lg{S}t1', lambda p, s=s: rcone(p, (.42, -1.0, .7 * s), (.52, -2.4, 2.1 * s), .04, .04), GLASS)
    M.add(f'lg{S}s0', cracked(lambda p, s=s: limb(p, (.15, -2.5, 2.2 * s), (.1, -4.7, 2.9 * s), .55, .7), 70 + s), IVORY)
    M.add(f'lg{S}s1', lambda p, s=s: rcone(p, (.5, -2.6, 2.25 * s), (.55, -4.5, 2.85 * s), .04, .05), GLASS)
    M.add(f'lg{S}s2', lambda p, s=s: torus(p, (.25, -2.5, 2.2 * s), 'x', .6, .09), GOLD)
    M.add(f'ft{S}', lambda p, s=s: box(p, (.25, -4.95, 3.0 * s), (.95, .22, .75), .1), IVORY)
def cylseg(p, c, dd, r, h):  # a flat-ended cylinder of radius r and half-length h about c along dd, its edges just softened
    q = p - np.array(c); t = q @ np.array(dd); rad = np.linalg.norm(q - t[..., None] * np.array(dd), axis=-1)
    return np.maximum(rad - r, np.abs(t) - h) - .01
def bands(nm, a, b, r0, r1, n=3):
    a = np.array(a); b = np.array(b)
    for k in range(n):
        t = (k + .6) / (n + .2); c = a + (b - a) * t; dd = (b - a) / np.linalg.norm(b - a); r = (r0 + (r1 - r0) * t) * 1.13
        M.add(f'{nm}{k}', lambda p, c=tuple(c), dd=tuple(dd), r=r: cylseg(p, c, dd, r * .98, .2), IVORY)
        M.add(f'{nm}g{k}', lambda p, c=tuple(c), dd=tuple(dd), r=r: cylseg(p, tuple(np.array(c) - np.array(dd) * .2), dd, r * 1.03, .035), GOLD)
for s in (1, -1):
    S = '%d' % s
    bands(f'lg{S}t7', (0, -.9, .6 * s), (.15, -2.5, 2.2 * s), .62, .55, 2); bands(f'lg{S}s7', (.15, -2.5, 2.2 * s), (.1, -4.7, 2.9 * s), .55, .7, 3)
    bands(f'rl{S}b', (-1.0, -1.0, .5 * s), (-1.3, -4.9, 1.2 * s), .45, .6, 3); bands(f'ar{S}u7', (0, 1.7, 1.05 * s), (.1, .3, 3.0 * s), .38, .3, 2)
# --- spire-orbs and rocks orbiting it
for i in range(14):
    a = i / 14 * 2 * np.pi; c = np.array((np.cos(a) * 1.9, -1.8 + (i * 7 % 9) * .7, np.sin(a) * 4.2))
    if i % 2 == 0:
        M.add(f'pl{i}', lambda p, c=tuple(c): np.minimum(np.minimum(torus(p, c, 'y', .38, .04), spike(p, (c[0], c[1] - .9, c[2]), (c[0], c[1] + 1.0, c[2]), .09)), sphere(p, c, .12)), GOLD)
    else:
        r = rng.uniform(.15, .32); M.add(f'pl{i}', lambda p, c=tuple(c), r=r, i=i: sphere(p, c, r) - noise3(p, 4, 80 + i) * r * .6, IRON)
M.bake(sys.argv[1], paint(M))
