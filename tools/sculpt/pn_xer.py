# Xerathis, the Reality Bloom (v897; re-sculpted in v953 after the owner's painting tools/art_src/pn/xer.webp, as it stands there): a
# bloom of violet crystal facing outward. At its heart a dark orb holding a swirl of space, a faceted gem blazing at its centre in a
# bronze bezel; a crown of jagged crystal blades towering over it; great crescent scythes sweeping out and down on both sides, broad lotus
# petals curling up behind them; an armoured lattice body beneath, ending in a cluster of hanging crystal stalactites; broken bronze
# bands orbiting below; shards floating free. Front +x, up +y, sideways z. Smooth surfaces only: its light is drawn per pixel (p950).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-2.4, -4.6, -4.8), (2.6, 4.6, 4.8), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
CRY = mat((.34, .26, .5), .08, .35, e=(.12, .03, .32))                   # pale violet crystal, lit from within
CRYD = mat((.14, .04, .3), .08, .3, e=(.2, .04, .48))                 # deep violet crystal
ORB = mat((.05, .01, .14), .15, .2, e=(.12, .02, .34))                 # the orb: dark space swirling
GEMM = mat((1, .8, 1), .1, 0, e=(1.1, .6, 1.5))
TRIM = mat((.45, .3, .16), .25, .95)                                  # bronze-gold trim and bands
SILV = mat((.36, .34, .42), .2, .95)
rng = np.random.default_rng(7)
OC = np.array((0, .7, 0))
def gem(p, c, rx_, ry, rz=None):  # a faceted crystal: an elongated octahedron
    rz = rz or rx_; q = np.abs(p - np.array(c)); return (q[..., 0] / rx_ + q[..., 1] / ry + q[..., 2] / rz - 1) * min(rx_, ry, rz) * .55
def shard(p, a, b, w):  # a faceted crystal spike from a to b: a four-sided bipyramid, widest a third of the way
    a = np.array(a, f32); b = np.array(b, f32); d = b - a; L = np.linalg.norm(d); d /= L; u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(d, u)
    q = p - a; t = q @ d; x = np.abs(q @ u); y = np.abs(q @ v); tt = np.where(t < L * .3, t / (L * .3), (L - t) / (L * .7)); half = w * np.clip(tt, 0, 1)
    return np.maximum((x + y - half) * .7, np.maximum(-t, t - L))
def ribbon(p, P, W, t, nrm):  # one smooth curved blade along the points P: width W[i] tapering to a point, thickness t, flat face toward nrm
    n = np.array(nrm, f32); n /= np.linalg.norm(n); best = None
    for i in range(len(P) - 1):
        a = np.array(P[i], f32); b = np.array(P[i + 1], f32); ab = b - a; h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); q = p - (a + h[..., None] * ab)
        th = np.abs(q @ n); wd = np.linalg.norm(q - (q @ n)[..., None] * n, axis=-1); w = W[i] + (W[i + 1] - W[i]) * h
        d = np.maximum(wd - w, th - t * (.4 + .6 * w / max(W[0], 1e-3))); best = d if best is None else np.minimum(best, d)
    return best * .8
def crescent(nm, base, d0, d1, L, w, t, mat_, n=12):  # a curved crescent blade turning from d0 to d1, widest a quarter of the way, needle-tipped
    b = np.array(base, float); P = [tuple(b)]; W = []
    for k in range(n):
        u = k / (n - 1); d = np.array(d0) * (1 - u) + np.array(d1) * u; d = d / np.linalg.norm(d); b = b + d * L / n; P.append(tuple(b))
    W = [w * (min(1, (k + 1) / (n * .25)) * (1 - k / (n + .5)) ** .8) for k in range(n + 1)]; W[-1] = .005
    dm = np.array(d0) + np.array(d1); nrm = np.cross(np.array(d0), np.array(d1)); nrm = nrm if np.linalg.norm(nrm) > 1e-3 else np.array((1, 0, 0))
    M.add(f'{nm}0', lambda p, P=P, W=W, nrm=tuple(nrm): ribbon(p, P, W, t, nrm), mat_)
# --- the orb, its gem and bezel
M.add('core', lambda p: sphere(p, tuple(OC), 1.0) - noise3(p, 3, 2) * .02, ORB)
M.add('halo', lambda p: gem(p, (1.05, .7, 0), .32, .42, .32), GEMM)
M.add('halo2', lambda p: torus(p, (.82, .7, 0), 'x', .62, .06), TRIM)
for k in range(8):  # bezel prongs
    a = k / 8 * 2 * np.pi; c = np.array((.85, .7 + np.cos(a) * .62, np.sin(a) * .62)); M.add(f'hz{k}', lambda p, c=tuple(c), a=a: shard(p, c, (1.2, .7 + np.cos(a) * .32, np.sin(a) * .32), .07), TRIM)
# --- the crown: jagged crystal blades towering over the orb, a spire at the centre
for k in range(11):
    o = (k - 5) / 5; b = OC + np.array((-.2 - .15 * abs(o), .75 - .2 * abs(o), o * .85)); tip = b + np.array((-.3 * abs(o), 2.1 - 1.1 * abs(o) + .3 * (k % 2), o * 1.6))
    M.add(f'cr{k}', lambda p, b=tuple(b), t=tuple(tip), w=.42 - .12 * abs(o): shard(p, b, t, w), CRY if k % 2 else CRYD)
M.add('crs', lambda p: shard(p, tuple(OC + np.array((-.3, .8, 0))), tuple(OC + np.array((-.4, 3.5, 0))), .45), CRY)
# --- the great scythes, four a side, sweeping out and down and curling back; and broad lotus petals curling up behind
for s in (1, -1):
    for k in range(4):
        ang = .45 - k * .35; b = OC + np.array((-.2, .3 - k * .25, .75 * s)); d0 = (-.1, np.sin(ang), np.cos(ang) * 1.3 * s); d1 = (-.3, -1.0, -.15 * s)
        crescent(f'po{"%d" % s}{k}_', tuple(b), d0, d1, 4.8 - k * .45, .55, .07, CRY if k % 2 == 0 else CRYD)
    for k in range(4):
        ang = .9 + k * .28; b = OC + np.array((-.5, .2, .55 * s)); d0 = (-.2, np.sin(ang), np.cos(ang) * s); d1 = (-.4, 1.0, .3 * s)
        crescent(f'pi{"%d" % s}{k}_', tuple(b), d0, d1, 2.6 - k * .25, .75, .06, CRY, 9)
# --- the lattice body beneath, gold-trimmed, ending in a great stalactite and a cluster of hanging crystals
def body(p):
    y = p[..., 1]; d = rcone(p, tuple(OC + np.array((0, -.7, 0))), (0, -1.9, 0), .9, .35)
    lat = np.abs(np.sin(p[..., 1] * 9 + p[..., 2] * 9) * np.sin(p[..., 1] * 9 - p[..., 2] * 9)) - .08    # a diamond lattice of shallow grooves
    return d + .045 * np.clip(1 - lat / .12, 0, 1)   # the grooves cut in
M.add('body', body, SILV)
M.add('belt', lambda p: torus(p, (0, -.35, 0), 'y', .86, .07), TRIM)
M.add('drop', lambda p: shard(p, (0, -1.6, 0), (0, -4.3, 0), .5), CRYD)
for i in range(6):  # crystals hanging in a ring beneath (they swing)
    a = i / 6 * 2 * np.pi + .3; b = np.array((np.cos(a) * .55, -1.5, np.sin(a) * .7)); L = 1.4 + .6 * ((i * 5) % 3) / 2
    M.add(f'th{i}', lambda p, a=tuple(b), b2=tuple(b + np.array((0, -.25, 0))): cap(p, a, b2, .03), TRIM)
    M.add(f'sh{i}', lambda p, a=tuple(b + np.array((0, -.2, 0))), t=tuple(b + np.array((np.cos(a) * .25, -.2 - L, np.sin(a) * .35))): shard(p, a, t, .32), CRY if i % 2 else CRYD)
# --- broken bronze bands orbiting below, carrying crystal fragments (the two "tendril" joints turn them)
def band(c, R, w, tilt, gaps, seed):
    def f(p):
        q = p - np.array(c); ct, st_ = np.cos(tilt), np.sin(tilt); y = q[..., 1] * ct - q[..., 0] * st_; x = q[..., 0] * ct + q[..., 1] * st_; z = q[..., 2]
        r = np.sqrt(x * x + z * z); ang = np.arctan2(z, x); gap = np.sin(ang * gaps + seed) - .55
        return np.maximum(np.maximum(np.abs(r - R) - w, np.abs(y) - .045), -gap * .25)
    return f
for s, (c, R, tilt) in ((1, ((0, -2.2, 0), 2.3, .25)), (-1, ((0, -3.1, 0), 1.7, -.3))):
    M.add(f'tn{"%d" % s}0', band(c, R, .12, tilt, 3, s), TRIM)
    for k in range(5):
        a = k / 5 * 2 * np.pi + s; e = np.array(c) + np.array((np.cos(a) * R, np.sin(tilt) * np.cos(a) * R, np.sin(a) * R))
        M.add(f'tn{"%d" % s}{k + 1}', lambda p, e=tuple(e), k=k: shard(p, tuple(np.array(e) + np.array((0, .15, 0))), tuple(np.array(e) - np.array((0, .5 + .15 * (k % 3), 0))), .16), CRYD)
# --- shards floating free round it
for i in range(8):
    a = i / 8 * 2 * np.pi; c = np.array((rng.uniform(-1, 1), rng.uniform(-2.5, 2.5), 0)) + np.array((np.cos(a) * 3.6, 0, np.sin(a) * 4.1)) * np.array((.4, 1, 1)); L = rng.uniform(.5, 1.1)
    M.add(f'fl{i}', lambda p, c=tuple(c), L=L: shard(p, tuple(np.array(c) + np.array((0, L / 2, 0))), tuple(np.array(c) - np.array((0, L / 2, 0))), L * .25), CRY)
M.bake(sys.argv[1], paint(M))
