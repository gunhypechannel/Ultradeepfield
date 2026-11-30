# Thalassor, the Worldforger (v897, remastered), after the owner's painting (tools/art_src/pn/tha.webp): a silver worldforming machine
# hanging over an ocean: a tall beaked body, two great crescent wings of plate arching over it, halo arrays above, blue-white cores on its
# shoulders, long jointed arms arching down to the sea with emitters at their feet pouring light.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.9, -3.95, -3.9), (3.9, 3.9, 3.9), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
SILV = mat((.34, .37, .42), .25, .95, v=(.5, .85, 1), a=(.4, .025)); DARK = mat((.06, .07, .09), .3, .8); CORE = mat((.5, .8, 1), .2, 0, e=(.3, .6, 1.1)); BEAM = mat((.4, .7, .9), .3, 0, e=(.12, .35, .6))
M.add('body', lambda p: rcone(p, (0, 1.6, 0), (0, -2.4, 0), .75, .03), SILV)
M.add('chest', lambda p: ell(p, (0, .9, 0), (.85, 1.0, .85)), SILV)
M.add('core', lambda p: sphere(p, (.72, .95, 0), .36), CORE)
M.add('head', lambda p: rcone(p, (.1, 1.9, 0), (.9, 1.5, 0), .38, .04), SILV)
M.add('eye', lambda p: ell(p, (.45, 1.85, 0), (.05, .05, .25)), CORE)
for s in (1, -1):
    for j in range(3):  # the crescent wings
        M.add(f'wg{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.2, 1.9 - j * .2, .6 * s), (-.2, .9 - j * .3, s), 3.2 - j * .5, .45 - j * .08, .08, (1, 0, 0), .8), SILV if j != 1 else DARK)
    M.add(f'pod{s}', lambda p, s=s: sphere(p, (.2, 1.35, 1.0 * s), .3), CORE); M.add(f'podr{s}', lambda p, s=s: ring(p, (.2, 1.35, 1.0 * s), 'z', .34, .06, .06), SILV)
for k in range(2): M.add(f'halo{k}', lambda p, k=k: ring(p, (0, 3.0 + k * .3, 0), 'y', .9 + k * .5, .03, .05), CORE if k else SILV)
for i in range(6):  # the arms, arching out and down, each ending in an emitter
    a = i / 6 * 2 * np.pi + .26; d = np.array([np.cos(a), 0, np.sin(a)])
    pts = [tuple(np.array([0, .6, 0]) + d * .7)]; p0 = np.array(pts[0])
    for t in range(6):
        p0 = p0 + d * (.6 - t * .05) + np.array([0, .3 - t * .3, 0]); pts.append(tuple(p0))
    tube(M, f'ar{i}', pts, .2, .12, SILV)
    for j in (1, 3): M.add(f'fn{i}{j}', lambda p, c=pts[j], d=tuple(d): blade_d(p, c, (d[0] * .3, 1, d[2] * .3), .7, .14, .05, (d[0], 0, d[2]), .2), SILV)
    for j in (2, 4): M.add(f'jt{i}{j}', lambda p, c=pts[j]: sphere(p, c, .2), DARK)
    foot = np.array(pts[-1])
    M.add(f'em{i}', lambda p, c=tuple(foot), e=tuple(foot + np.array([0, -.55, 0])): rcone(p, c, e, .24, .1), DARK)
    M.add(f'eg{i}', lambda p, c=tuple(foot + np.array([0, -.3, 0])): ring(p, c, 'y', .2, .04, .04), CORE)
    M.add(f'bm{i}', lambda p, c=tuple(foot + np.array([0, -.5, 0])): rcone(p, c, tuple(np.array(c) + np.array([0, -1.2, 0])), .1, .3), BEAM)
M.bake(sys.argv[1], paint(M))
