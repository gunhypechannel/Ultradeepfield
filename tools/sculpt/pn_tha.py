# Thalassor, the Worldforger (v897; re-sculpted in v954 after the owner's painting tools/art_src/pn/tha.webp, as it stands there): a
# silver worldforming machine hanging over an ocean. A wide frame across its shoulders with a great plated crescent horn rising and
# curling in at each end and blue turbine domes beneath; at its centre a great blue glass dome under a crown of spikes; a long body
# tapering to a glowing stinger; a double halo overhead pouring light down like waterfalls; six long segmented arms arching out and
# down, each ending in a flared nozzle that pours a stream of glowing water toward the sea. Front +x, up +y, sideways z.
# Smooth surfaces only (no armour seams: they shimmered into grain); its light is drawn per pixel by the engine (p950).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.0, -5.6, -5.0), (3.0, 4.7, 5.0), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
SILV = mat((.42, .44, .48), .16, .98)                                  # polished silver
DARK = mat((.07, .08, .1), .28, .85)                                   # dark steel inlays and joints
GLASS = mat((.15, .45, .9), .08, .2, e=(.1, .42, 1.0))                  # blue glass, lit from within
CORE = mat((.6, .85, 1), .15, 0, e=(.45, .8, 1.4))
BEAM = mat((.25, .55, .85), .3, 0, e=(.05, .26, .55)); MID = mat((.24, .25, .29), .18, .95)                     # falling water and light
def ribbon(p, P, W, t, nrm):  # one smooth curved blade along the points P, width W[i], thickness t, flat face toward nrm
    n = np.array(nrm, f32); n /= np.linalg.norm(n); best = None
    for i in range(len(P) - 1):
        a = np.array(P[i], f32); b = np.array(P[i + 1], f32); ab = b - a; h = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); q = p - (a + h[..., None] * ab)
        th = np.abs(q @ n); wd = np.linalg.norm(q - (q @ n)[..., None] * n, axis=-1); w = W[i] + (W[i + 1] - W[i]) * h
        d = np.maximum(wd - w, th - t); best = d if best is None else np.minimum(best, d)
    return best * .8
def ring_y(p, c, R, w, h): q = p - np.array(c); return np.maximum(np.abs(np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2) - R) - w, np.abs(q[..., 1]) - h)
# --- the body: a keel tapering down into a long glowing stinger, ribbed, with blue light in its seams
def body(p):
    d = rcone(p, (0, 1.2, 0), (0, -4.6, 0), .72, .02); y = p[..., 1]
    rib = np.abs(np.sin(y * 7)) ; return d + .03 * np.clip(1 - rib / .25, 0, 1) * (y < .6) * (y > -3)
M.add('body', body, SILV)
M.add('seam', lambda p: rcone(p, (.05, .7, 0), (.05, -4.4, 0), .62, .015) , GLASS)          # light showing through the ribs
for s in (1, -1):  # fins down the keel
    M.add(f'kf{"%d" % s}', lambda p, s=s: blade_d(p, (0, -.4, .35 * s), (0, -1, .45 * s), 2.2, .3, .05, (1, 0, 0), .2), SILV)
# --- the frame across the shoulders, sweeping out to the turbines
for s in (1, -1):
    S = '%d' % s
    M.add(f'wg{S}2', lambda p, s=s: smin(cap(p, (0, 1.25, .4 * s), (-.1, 1.55, 2.3 * s), .32), ell(p, (-.05, 1.45, 1.3 * s), (.42, .26, 1.0)), .12), SILV)
    M.add(f'wd{S}', lambda p, s=s: cap(p, (.25, 1.15, .5 * s), (.2, 1.3, 2.1 * s), .07), DARK)              # a dark inlay along it
    # the turbines: a silver housing round a blue glass dome, a nozzle pointing down
    T = np.array((.15, 1.05, 2.35 * s))
    M.add(f'wg{S}1', lambda p, T=tuple(T): smin(rcone(p, T, tuple(np.array(T) + np.array((0, -.75, 0))), .46, .26), torus(p, T, 'y', .46, .07), .05), SILV)
    M.add(f'td{S}', lambda p, T=tuple(T): sphere(p, tuple(np.array(T) + np.array((0, .08, 0))), .38), GLASS)
    M.add(f'tr{S}', lambda p, T=tuple(T): torus(p, tuple(np.array(T) + np.array((0, -.75, 0))), 'y', .26, .05), CORE)
    # the great crescent horn, plated, rising off the frame's end and curling in over it
    P = []; W = []
    for k in range(14):
        u = k / 13; an = -.2 + 2.3 * u; P.append((-.15 - .25 * u, 1.6 + 2.2 * np.sin(an) + .3 * u, (2.6 + .45 - 1.6 * (1 - np.cos(an)) * .8) * s)); W.append(.85 * (1 - u) ** .7 + .02)
    M.add(f'wg{S}0', lambda p, P=P, W=W: ribbon(p, P, W, .14, (1, 0, 0)), SILV)
    for k in range(1, 12, 2):  # plate ridges across it
        M.add(f'wp{S}{k}', lambda p, a=P[k], w=W[k], b=P[k + 1]: np.maximum(ribbon(p, [a, b], [w + .02, w + .02], .17, (1, 0, 0)), -ribbon(p, [a, b], [w - .06, w - .06], .3, (1, 0, 0))) , MID)
# --- the head: a great blue glass dome in a silver collar under a crown of spikes
M.add('head', lambda p: smin(ell(p, (.15, 1.55, 0), (.75, .55, .8)), cap(p, (.1, 1.6, 0), (.9, 1.2, 0), .25), .15), SILV)
M.add('eye', lambda p: sphere(p, (.55, 1.5, 0), .55), GLASS)
M.add('eye2', lambda p: torus(p, (.62, 1.5, 0), 'x', .56, .07), SILV)
M.add('eye3', lambda p: sphere(p, (.95, 1.5, 0), .16), CORE)
for k in range(7):
    o = (k - 3) / 3; b = (.1 - .1 * abs(o), 1.95, o * .55); t = (-.2 - .2 * abs(o), 3.0 - .6 * abs(o) + .25 * (k % 2), o * 1.0)
    M.add(f'eyes{k}', lambda p, b=b, t=t: spike(p, b, t, .1 - .03 * abs(o)), SILV)
M.add('eyeb', lambda p: rcone(p, (.9, 1.25, 0), (1.45, .7, 0), .18, .02), SILV)                                # the beak below the dome
# --- the double halo pouring light like waterfalls
M.add('halo0', lambda p: ring_y(p, (0, 3.35, 0), 1.55, .08, .06), SILV)
M.add('halo1', lambda p: ring_y(p, (0, 3.05, 0), .9, .05, .05), CORE)
for k in range(10):
    a = k / 10 * 2 * np.pi + .2; c = np.array((np.cos(a) * 1.55, 3.3, np.sin(a) * 1.55))
    M.add(f'halo2{k}', lambda p, c=tuple(c), L=1.1 + .5 * (k % 3): rcone(p, c, tuple(np.array(c) + np.array((0, -L, 0))), .035, .005), BEAM)
# --- six long arms in three joints, collared at every joint, each ending in a flared nozzle pouring a stream down
ARM = [.85, 1.57, 2.29, -.85, -1.57, -2.29]   # v954 fanned out to the sides as painted (the model is turned to face the camera, z across the screen)
for i in range(6):
    a = ARM[i]; d = np.array([np.cos(a) * .8, 0, np.sin(a)])
    pts = [tuple(np.array([0, .9, 0]) + d * .9)]; p0 = np.array(pts[0])
    for t in range(6):
        p0 = p0 + d * (.62 - t * .04) + np.array([0, .28 - t * .3, 0]); pts.append(tuple(p0))
    tube(M, f'ar{i}', pts, .24, .14, SILV)
    for j in range(1, 6):
        c = np.array(pts[j]); M.add(f'co{i}{j}', lambda p, c=tuple(c), r=.27 - j * .02: sphere(p, c, r), DARK if j % 2 else SILV)
    for j in (1, 3): M.add(f'fn{i}{j}', lambda p, c=pts[j], d=tuple(d): blade_d(p, c, (d[0] * .3, 1, d[2] * .3), .75, .14, .05, (d[0], 0, d[2]), .25), SILV)
    for j in (2, 4): M.add(f'jt{i}{j}', lambda p, c=pts[j]: torus(p, c, 'y', .26, .05), CORE)
    foot = np.array(pts[-1]); f2 = foot + np.array([0, -.75, 0])
    M.add(f'em{i}', lambda p, c=tuple(foot), e=tuple(f2): np.maximum(rcone(p, c, e, .2, .38), -rcone(p, tuple(np.array(c) + np.array((0, -.2, 0))), tuple(np.array(e) + np.array((0, -.05, 0))), .12, .3)), SILV)   # the flared nozzle
    M.add(f'eg{i}', lambda p, c=tuple(foot + np.array([0, -.35, 0])): torus(p, c, 'y', .29, .05), CORE)
    M.add(f'bm{i}', lambda p, c=tuple(f2 + np.array([0, .1, 0])): rcone(p, c, tuple(np.array(c) + np.array([0, -2.6, 0])), .14, .32) - noise3(p, 3, 40 + i) * .04, BEAM)   # the stream
M.bake(sys.argv[1], paint(M))
