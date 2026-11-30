# The Firstborn Pantheon sculpted after the owner's paintings (v897, tools/art_src/pn): shared materials and shapes.
# Frame: front toward +x, up +y; every Titan built to stand about 7 units tall so they share one scale on the map.
# A part's material may carry 'v': veins of light painted through it (cracks of lava, gold fractures, green channels) in its own colour.
import numpy as np
from sdf import *
def mat(c, r=.35, m=.3, e=None, v=None, a=None):
    d = {'c': c, 'r': r, 'm': m}
    if a: d['a'] = a
    if e: d['e'] = e
    if v: d['v'] = v
    return d
def tube(M, nm, pts, r0, r1, mat_, k=0):
    # a tapering tube through points, as overlapping cones
    n = len(pts) - 1
    for i in range(n):
        a, b = pts[i], pts[i + 1]; ra = r0 + (r1 - r0) * i / n; rb = r0 + (r1 - r0) * (i + 1) / n
        M.add(f'{nm}{i}', lambda p, a=a, b=b, ra=ra, rb=rb: rcone(p, a, b, ra, rb), mat_, k)
def tube_d(p, pts, r0, r1):
    # the field of a tapering tube through points (one part)
    n = len(pts) - 1; d = None
    for i in range(n):
        ra = r0 + (r1 - r0) * i / n; rb = r0 + (r1 - r0) * (i + 1) / n; e = rcone(p, pts[i], pts[i + 1], ra, rb); d = e if d is None else np.minimum(d, e)
    return d
def arc_pts(c, R, a0, a1, n, plane='xy', y=0.0):
    out = []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n; u, v = np.cos(a) * R, np.sin(a) * R
        out.append((c[0] + u, c[1] + v, c[2]) if plane == 'xy' else (c[0] + u, c[1] + y, c[2] + v) if plane == 'xz' else (c[0], c[1] + u, c[2] + v))
    return out
def horn(M, nm, base, d1, d2, r, mat_, n=6):
    # a curving horn: from base along d1, bending toward d2, tapering to a point
    pts = [];  p = np.array(base, f32); d = np.array(d1, f32)
    for i in range(n + 1):
        pts.append(tuple(p)); d = d * .78 + np.array(d2, f32) * .22; p = p + d
    tube(M, nm, pts, r, r * .06, mat_)
def paint(M):
    # the veins of light, and a little panel variation, by each part's material
    mats = [m for (_, _, m, _) in M.parts]
    def f(P, N, A, E, idx):
        V = np.array([mats[i].get('v') is not None for i in range(len(mats))])[idx]
        if V.any():
            col = np.array([mats[i].get('v') or (0, 0, 0) for i in range(len(mats))], f32)[idx]
            n = noise3(P * np.array([1.1, 1.5, 1.1], f32), 2.0, 21)
            vein = np.clip(1 - np.abs(n) * 7, 0, 1) ** 2.2 * (noise3(P, .9, 22) > -.25)
            vein *= V
            A[:, :3] = A[:, :3] * (1 - vein[:, None] * .8) + col * vein[:, None] * .5; E[:, :3] += col * vein[:, None] * 1.1
        pv = panels(P, .5, .5, .5); A[:, :3] *= (.9 + .2 * pv)[:, None]
        top = np.clip(N[:, 1], 0, 1); A[:, :3] *= (1 + .12 * top)[:, None]
    return f
_bake = Model.bake
def _bake_g(self, path, paint_=None):
    _bake(self, path, paint_)
    if path.endswith('_g'): return
    G = Model(self.lo, self.hi, max(self.vox * 1.4, .05)); GG = {'c': (0, 0, 0), 'r': .2, 'm': 0, 'e': (.3, .3, .3)}
    for (n, f, m, k) in self.parts:
        e = m.get('e')
        if e and max(e) > .55: G.add(n, lambda p, f=f: f(p) - .05, dict(GG, e=tuple(x * .35 for x in e)))
    if G.parts: _bake(G, path + '_g', None)
Model.bake = _bake_g

# armour: plate seams cut into a part's surface (a = (plate size, seam depth)), and the plates a little proud of each other
_AR = (rot('y', .5) @ rot('x', .35)).astype(f32)
def armored(f, a):
    sz, dp = a
    def g(p):
        d = f(p); q = (p @ _AR) / sz; q[..., 1] += np.floor(q[..., 0]) * .5; c = np.floor(q); fr = q - c - .5
        m = .5 - np.max(np.abs(fr), -1)  # distance in to the nearest cell wall
        h = (np.sin(c[..., 0] * 12.9898 + c[..., 1] * 78.233 + c[..., 2] * 37.719) * 43758.5453) % 1
        return d + dp * np.clip(1 - m / .045, 0, 1) - dp * .25 * h
    return g
_add = Model.add
def _add_a(self, name, f, mat_, k=0):
    if mat_.get('a'): f = armored(f, mat_['a'])
    return _add(self, name, f, mat_, k)
Model.add = _add_a
def blade_d(p, base, d, L, w, t, up=(0, 1, 0), bend=0.0):
    # a flat leaf-shaped blade (a feather, a plate, a claw) from base along d: length L, greatest width w, thickness t, the flat face
    # turned toward 'up'; bend curls the tip toward -up
    d = np.array(d, f32); d /= np.linalg.norm(d); u = np.array(up, f32) - d * np.dot(up, d); u /= max(np.linalg.norm(u), 1e-6); v = np.cross(d, u)
    q = p - V(*base); x = q @ d; y = q @ u; z = q @ v
    s = np.clip(x / L, 0, 1); y = y + bend * L * s * s
    half = w * np.maximum(np.sin(np.pi * np.clip(s * .9 + .1, 0, 1)), 0) ** .8 * (1 - .4 * s)
    th = t * (1 - .7 * s) * (1 - .6 * np.clip(np.abs(z) / max(w, 1e-3), 0, 1))
    return np.maximum(np.maximum(np.abs(z) - half, np.abs(y) - th), np.maximum(-x, x - L)) * .6
