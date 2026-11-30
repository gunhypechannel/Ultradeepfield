# Xerathis, the Reality Bloom (v897), after the owner's painting (tools/art_src/pn/xer.webp): a flower of violet crystal facing outward,
# great outer petals curling back, an inner crown of upright petals, a dimensional singularity at the heart ringed in light, crystal
# shards hanging beneath it on threads, long tendrils drooping.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-2.2, -3.8, -3.8), (2.6, 3.8, 3.8), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
CRY = mat((.17, .06, .32), .12, .3, e=(.18, .05, .42), v=(.95, .6, 1)); CRY2 = mat((.42, .32, .56), .1, .5, e=(.14, .08, .3), v=(1, .8, 1))
SING = mat((.0, .0, .0), .5, 0); HALO = mat((1, .8, 1), .2, 0, e=(1.0, .55, 1.3)); SILV = mat((.4, .38, .46), .25, .9, v=(.9, .6, 1))
def petal(nm, n, ang, R, L, w, t, back, mat_):
    # a crystal petal in the y-z plane (the flower faces +x), from the heart out along angle ang, curling back toward -x
    d = np.array([0, np.cos(ang), np.sin(ang)])
    def f(p):
        r = p[..., 1] * d[1] + p[..., 2] * d[2]; s = -p[..., 1] * d[2] + p[..., 2] * d[1]; x = p[..., 0]
        u = np.clip((r - R) / L, 0, 1); cx = -back * u * u; half = w * np.sin(np.pi * np.clip(u * .95 + .05, 0, 1)) ** .7 * (1 - u * .35)
        th = t * (1 - u * .7) * (1 - .5 * np.clip(np.abs(s) / max(w, 1e-3), 0, 1))
        dd = np.maximum(np.maximum(np.abs(s) - half, np.abs(x - cx) - th), np.maximum(R - r, r - R - L))
        return dd * .5
    M.add(nm, f, mat_)
for i in range(8):
    petal(f'po{i}', 8, i / 8 * 2 * np.pi, .8, 3.0, .7, .2, 1.4, CRY)
for i in range(8):
    petal(f'pi{i}', 8, (i + .5) / 8 * 2 * np.pi, .5, 1.6, .38, .16, -.5, CRY2)
M.add('sing', lambda p: sphere(p, (.5, 0, 0), .55), SING)
M.add('halo', lambda p: ring(p, (.45, 0, 0), 'x', .7, .05, .08), HALO); M.add('halo2', lambda p: ring(p, (.3, 0, 0), 'x', 1.05, .03, .04), HALO)
M.add('stem', lambda p: rcone(p, (-.3, 0, 0), (-2.0, 0, 0), .45, .15), SILV)
for i in range(6):  # shards hanging beneath on threads
    z = (i - 2.5) * .55; y0 = -1.8 - (i % 3) * .45
    M.add(f'th{i}', lambda p, z=z, y0=y0: cap(p, (0, -1.0, z * .6), (0, y0, z), .015), SILV)
    M.add(f'sh{i}', lambda p, z=z, y0=y0: rcone(p, (0, y0, z), (0, y0 - .9 - (i % 2) * .4, z), .16, .01), CRY)
for s in (1, -1):
    horn(M, f'tn{s}', (-.4, -.5, .5 * s), (.1, -.5, .2 * s), (.05, -.3, .5 * s), .07, SILV, 7)
M.bake(sys.argv[1], paint(M))
