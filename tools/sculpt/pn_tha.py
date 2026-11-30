# Thalassor, the Worldforger (v897), after the owner's painting (tools/art_src/pn/tha.webp): a silver worldforming machine hanging over an
# ocean: a great curved crown of horns, a hub with a blue-white core, long articulated arms arching down to the sea, emitters at their
# feet pouring light, atmospheric arrays on its shoulders.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.8, -3.9, -3.8), (3.8, 3.6, 3.8), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
SILV = mat((.42, .45, .5), .25, .95, v=(.5, .85, 1), a=(.4, .025)); DARK = mat((.08, .09, .11), .3, .8); CORE = mat((.5, .8, 1), .2, 0, e=(.25, .55, .95)); BEAM = mat((.4, .7, .9), .3, 0, e=(.12, .35, .6))
M.add('hub', lambda p: ell(p, (0, .9, 0), (1.0, 1.25, 1.0)), SILV)
M.add('core', lambda p: sphere(p, (.75, .9, 0), .45), CORE)
M.add('beak', lambda p: rcone(p, (0, .1, 0), (0, -2.0, 0), .55, .02), SILV)
M.add('dark', lambda p: ell(p, (0, .9, 0), (1.05, .25, 1.05)), DARK)
for s in (1, -1):  # the crown: two great horns sweeping up and out, curling in
    horn(M, f'cr{s}', (0, 1.8, .5 * s), (0, .55, .45 * s), (0, .15, -.45 * s), .3, SILV, 7)
    horn(M, f'c2{s}', (-.3, 1.6, .7 * s), (-.35, .4, .6 * s), (.1, .2, -.2 * s), .18, SILV, 6)
for i in range(6):  # the arms, arching out and down, each ending in an emitter
    a = i / 6 * 2 * np.pi + .26; d = np.array([np.cos(a), 0, np.sin(a)])
    pts = [tuple(np.array([0, .6, 0]) + d * .8)]; p0 = np.array(pts[0])
    for t in range(6):
        p0 = p0 + d * (.62 - t * .06) + np.array([0, .35 - t * .32, 0]); pts.append(tuple(p0))
    tube(M, f'ar{i}', pts, .2, .1, SILV)
    for j in (2, 4): M.add(f'jt{i}{j}', lambda p, c=pts[j]: sphere(p, c, .2), DARK)
    foot = np.array(pts[-1])
    M.add(f'em{i}', lambda p, c=tuple(foot), e=tuple(foot + np.array([0, -.55, 0])): rcone(p, c, e, .22, .1), DARK)
    M.add(f'bm{i}', lambda p, c=tuple(foot + np.array([0, -.5, 0])): rcone(p, c, tuple(np.array(c) + np.array([0, -1.2, 0])), .1, .3), BEAM)
for s in (1, -1):  # arrays on its shoulders
    M.add(f'arr{s}', lambda p, s=s: box(p, (-.2, 1.5, 1.05 * s), (.5, .08, .35), .03), SILV)
    for j in range(4): M.add(f'fin{s}{j}', lambda p, s=s, j=j: box(p, (-.55 + j * .25, 1.75, 1.05 * s), (.04, .22, .3), .02), DARK)
M.bake(sys.argv[1], paint(M))
