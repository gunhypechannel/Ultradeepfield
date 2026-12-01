# Solarion, the Chained Star (v897; the cage rebuilt in v940 after the owner's painting tools/art_src/pn/sol.webp and his "gold and
# vibranium" brief): a star pressing against a cage of megastructure rings. Five wide flat bands hug the star at different tilts and a
# sixth, larger and broken, rides outside them. Each band is dark vibranium (violet-silver, violet energy in its plates) with polished
# gold trim on both edges, panel seams, rows of glowing windows, and round emitter nodes with burning cores and gold collars; antenna
# spires rise off the outer ring. In the game the star itself is the map's burning star (gsBody) and the polar beam, the lightning and
# the debris are drawn live; the plain core here only stands in until the puppet loads.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-3.9, -3.95, -3.9), (3.9, 3.95, 3.9), float(sys.argv[2]) if len(sys.argv) > 2 else .045)
CORE = mat((1, .8, .45), .3, 0, e=(1.15, .72, .3))
VIB = mat((.46, .27, .05), .2, 1, v=(1, .55, .12))                     # v940 antique gold plate, light running through it (was vibranium)                       # vibranium plate
GOLD = mat((.78, .5, .1), .08, 1)                                      # polished gold trim                                      # polished gold trim
WIN = mat((1, .5, .1), .3, 0, e=(.75, .26, .03))                        # windows and seams of light
NODE = mat((1, .55, .15), .2, 0, e=(1.3, .55, .1))                      # emitter cores
M.add('core', lambda p: sphere(p, (0, 0, 0), 1.95), CORE)
TILT = ((.18, 0, 2.2), (1.15, .45, 2.42), (.62, -1.05, 2.64), (1.4, -.35, 2.86), (.95, 1.25, 3.08))  # (rot x, rot z, radius) for the five bands
def band_fns(k, R, Rm, w, t, gaps=()):
    def frame(p): return p @ Rm.T
    def cut(q):
        if not gaps: return None
        a = np.arctan2(q[..., 2], q[..., 0]); c = None
        for g0, g1 in gaps:
            m = (g0 + g1) / 2; h = (g1 - g0) / 2; e = h - np.abs(np.mod(a - m + np.pi, 2 * np.pi) - np.pi)  # >0 inside the gap
            c = e if c is None else np.maximum(c, e)
        return c * R
    def withgap(d, q):
        c = cut(q); return d if c is None else np.maximum(d, c)
    def bd(p):  # the band: a wide flat ring, rectangular in section, panel seams cut across it every 15 degrees
        q = frame(p); rho = np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2); a = np.arctan2(q[..., 2], q[..., 0])
        d = np.maximum(np.abs(rho - R) - t / 2, np.abs(q[..., 1]) - w / 2) - .01
        s = np.abs(np.mod(a * 24 / (2 * np.pi), 1) - .5); d = d + .03 * np.clip(1 - (.5 - s) * R * 2 * np.pi / 24 / .03, 0, 1)  # v941 deeper, so the seams read
        return withgap(d, q)
    def trim(sg):  # gold rims along both edges, standing a little proud
        def f(p):
            q = frame(p); rho = np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2); return withgap(np.sqrt((rho - R) ** 2 * .35 + (q[..., 1] - sg * w / 2) ** 2) - .045, q)
        return f
    def win(p):  # two rows of lit windows on the outer face
        q = frame(p); rho = np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2); a = np.arctan2(q[..., 2], q[..., 0]); n = int(R * 8)
        s = (np.mod(a * n / (2 * np.pi), 1) - .5) * (2 * np.pi * R / n); y = np.abs(q[..., 1])  # one row along the middle
        return withgap(np.maximum(np.maximum(np.abs(rho - R - t / 2) - .02, np.abs(s) - .05), y - .035), q)
    def rivets(p):  # v941 a row of polished rivets inside each rim, on the outer face
        q = frame(p); rho = np.sqrt(q[..., 0] ** 2 + q[..., 2] ** 2); a = np.arctan2(q[..., 2], q[..., 0]); n = int(R * 26)
        s = (np.mod(a * n / (2 * np.pi), 1) - .5) * (2 * np.pi * R / n); y = np.abs(q[..., 1]) - (w / 2 - .075)
        return withgap(np.sqrt(s * s + y * y + (rho - R - t / 2) ** 2) - .035, q)
    band_fns.rv = rivets
    return bd, trim, win
# v940 a great gem set in every ring, each its own colour, in a gold bezel on the band's outer face (its glow and aura are drawn live)
GEMS = ['#3a7bff', '#ffd23a', '#ff2a3a', '#a040ff', '#3aff7a', '#ff8a1a']
def gem(k, R, Rm, t):
    a = 3.0 if k == 5 else k * .6 + .628 + 1.2566 * (k % 5); u = np.array([np.cos(a), 0, np.sin(a)]); v = np.array([-np.sin(a), 0, np.cos(a)]); c = u * (R + t / 2 + .13); col = tuple(int(GEMS[k][i:i + 2], 16) / 255 for i in (1, 3, 5))
    G = mat(tuple(x * .6 for x in col), .05, .1, e=tuple(x * 1.5 for x in col))
    def f(p):
        q = (p @ Rm.T) - c; x, y, z = q @ u, q[..., 1], q @ v; return (np.abs(x) / .75 + np.abs(y) + np.abs(z)) * .577 - .24
    M.add(f'gm{k}', f, G); cb = tuple(((u * (R + t / 2 - .02)) @ Rm)); ce = tuple(((u * (R + t / 2 + .1)) @ Rm))
    M.add(f'gb{k}', lambda p, a_=cb, b_=ce: rcone(p, a_, b_, .34, .3), GOLD); M.add(f'gr{k}', lambda p, c_=tuple(c @ Rm), n_=tuple(u @ Rm): ring_n(p, c_, n_, .3, .045), GOLD)
    return tuple(c @ Rm)
def ring_n(p, c, n, R, r):
    q = p - V(*c); n = np.array(n, f32); h = q @ n; rho = np.sqrt(np.maximum((q * q).sum(-1) - h * h, 0)); return np.sqrt((rho - R) ** 2 + h * h) - r
GEMP = []
for k, (tx, tz, R) in enumerate(TILT):
    Rm = rot('x', tx) @ rot('z', tz); bd, trim, win = band_fns(k, R, Rm, .44, .15)
    M.add(f'bd{k}', bd, VIB); M.add(f'tr{k}a', trim(1), GOLD); M.add(f'tr{k}b', trim(-1), GOLD); M.add(f'wn{k}', win, WIN); M.add(f'rv{k}', band_fns.rv, GOLD); GEMP.append(gem(k, R, Rm, .15))
    for j in range(5):  # emitter nodes: a hub standing out of the band, a gold collar, a burning core
        a = j * 1.2566 + k * .6; u = np.array([np.cos(a), 0, np.sin(a)]); c0 = (u * (R + .02)) @ Rm; c1 = (u * (R + .26)) @ Rm; c2 = (u * (R + .3)) @ Rm
        M.add(f'nd{k}{j}', lambda p, a_=tuple(c0), b_=tuple(c1): rcone(p, a_, b_, .2, .16), VIB)
        M.add(f'nr{k}{j}', lambda p, a_=tuple(c1), b_=tuple((u * (R + .3)) @ Rm): rcone(p, a_, b_, .19, .19) , GOLD)
        M.add(f'nc{k}{j}', lambda p, c_=tuple(c2): sphere(p, c_, .11), NODE)
# the broken outer ring: wider, two gaps, antenna spires along it
Rm = rot('x', .5) @ rot('z', -.6); R6 = 3.45; bd, trim, win = band_fns(5, R6, Rm, .52, .17, gaps=((.4, 1.05), (3.3, 3.75)))
GEMP.append(gem(5, R6, Rm, .17)); M.add('rv5', band_fns.rv, GOLD); M.add('bd5', bd, VIB); M.add('tr5a', trim(1), GOLD); M.add('tr5b', trim(-1), GOLD); M.add('wn5', win, WIN)
for j, a in enumerate((1.4, 2.0, 2.7, 4.2, 4.9, 5.6)):
    u = np.array([np.cos(a), 0, np.sin(a)]); up = np.array([0, 1, 0])
    b0 = (u * (R6 + .05) + up * .1) @ Rm; b1 = (u * (R6 + .45 + .3 * (j % 2)) + up * (.2 + .15 * (j % 3))) @ Rm
    M.add(f'sp5{j}', lambda p, a_=tuple(b0), b_=tuple(b1): spike(p, a_, b_, .07), GOLD)
    M.add(f'nd5{j}', lambda p, c_=tuple((u * (R6 + .05)) @ Rm): sphere(p, c_, .16), VIB); M.add(f'nc5{j}', lambda p, c_=tuple((u * (R6 + .18)) @ Rm): sphere(p, c_, .08), NODE)
M.bake(sys.argv[1], paint(M))
