# The Hollow Choir's sculpted hulls (v886), after the owner's paintings (docs/art/hc, tools/art_src/hc): black obsidian marbled with
# chrome, scythe blades with knife edges and gold-lit rims, a gold reactor eye at the heart of every ship.
# The gold fractures that pulse through the black are drawn live by the game's shader (they move); the bake carries the marble and the
# gold. Frame: head toward +x, up +y, as buildChoir.
import numpy as np
from sdf import *
OBS = {'c': (.018, .018, .024), 'r': .1, 'm': .92}; CHROME = {'c': (.5, .5, .55), 'r': .16, 'm': 1}; BONE = {'c': (.62, .58, .5), 'r': .3, 'm': .25}
GOLD = {'c': (.62, .44, .16), 'r': .22, 'm': 1, 'e': (.6, .4, .14)}; CORE = {'c': (1, .9, .6), 'r': .3, 'm': 0, 'e': (1, .86, .55)}
VIO = {'c': (.1, .06, .2), 'r': .2, 'm': .3, 'e': (.42, .26, .9)}; DARK = {'c': (.006, .006, .008), 'r': .6, 'm': .2}
def basis(n, up=(0, 1, 0)):
    n = np.array(n, f32); n /= np.linalg.norm(n); u = np.array(up, f32) - n * np.dot(up, n)
    if np.linalg.norm(u) < 1e-4: u = np.cross(n, (1, 0, 0)).astype(f32)
    u /= np.linalg.norm(u); v = np.cross(n, u); return np.stack([u, v, n], 1).astype(f32)  # columns: plane u, plane v, normal
def blade(c, R, w, a0, a1, t, B, hook=0.0, teeth=0):
    """a scythe blade in the plane of basis B (u, v; normal = third column), centred c: an arc of radius R from angle a0 to a1 (radians),
    w its greatest width, t its greatest half-thickness. Width and thickness taper to points at both ends (the tip at a1 sweeps a little
    further round by hook), the section is a lens: knife edges on both rims. teeth: notches along the inner curve."""
    c = V(*c)
    def f(p):
        q = (p - c) @ B; u, v, n = q[..., 0], q[..., 1], q[..., 2]; r = np.sqrt(u * u + v * v) + 1e-6; a = np.arctan2(v, u)
        sg = 1 if a1 >= a0 else -1; arc = abs(a1 - a0); dd = np.mod(sg * (a - a0), 2 * np.pi); s = np.clip(dd / arc, 0, 1); inside = np.maximum(np.sin(np.pi * s), 0) ** .65
        ww = w * inside; mid = R + w * .15 * np.sin(np.pi * np.clip(s, 0, 1)) - hook * w * s * s
        if teeth: ww = ww * (1 - .28 * np.clip(np.sin(s * teeth * np.pi * 2) * 1.6 - .6, 0, 1) * (r < mid))
        d_rad = np.abs(r - mid) - ww * .5
        d_ang = np.where(dd <= arc, -np.minimum(dd, arc - dd), np.minimum(dd - arc, 2 * np.pi - dd)) * np.maximum(r, R * .5)
        d2 = np.maximum(d_rad, d_ang)
        th = t * np.clip(-d2 / max(w * .5, 1e-3), 0, 1) ** .6 + .004
        return np.maximum(d2, np.abs(n) - th) * .7
    return f
def eye(M, n, c, axis, R, glow=CORE):
    # the reactor eye: a chrome rim, gold rings within, a white-gold core
    i = 'xyz'.index(axis)
    M.add(n + 'R', lambda p: ring(p, c, axis, R, R * .22, R * .16), CHROME)
    M.add(n + 'G', lambda p: ring(p, c, axis, R * .72, R * .14, R * .06), GOLD)
    M.add(n + 'C', lambda p: sphere(p, c, R * .5), glow)
def spines(M, n, base, tip, r, mat=OBS):
    M.add(n, lambda p: spike(p, base, tip, r), mat)
def marble(P, N, A, E, idx):
    # black obsidian veined with chrome, like the paintings' hulls; the lit gold parts left alone
    dark = (A[:, 0] < .05) & (E[:, 0] < .05)
    n = noise3(P * np.array([1, 1.6, 1], f32), 2.2, 3); m = np.clip(1 - np.abs(n) * 6, 0, 1) ** 2 * (noise3(P, .9, 9) > -.05)
    A[dark, :3] = A[dark, :3] * (1 - m[dark, None]) + np.array([.34, .34, .38], f32) * m[dark, None]; A[dark, 3] = .1 + .05 * m[dark]
    top = np.clip(N[:, 1], 0, 1); A[:, :3] *= (1 + .15 * top)[:, None]
# every lit gold part (and the cores) also baked grown, to <path>_g, which the game draws additively: the gold blooms like the paintings'
_hc_bake = Model.bake
def _hc_bake_g(self, path, paint=None):
    _hc_bake(self, path, paint)
    if path.endswith('_g'): return
    G = Model(self.lo, self.hi, max(self.vox * 1.4, .035)); GG = {'c': (0, 0, 0), 'r': .2, 'm': 0, 'e': (.3, .2, .07)}
    for (n, f, m, k) in self.parts:
        e = m.get('e')
        if e and e[0] > .5: G.add(n, lambda p, f=f: f(p) - .035, GG)
    if G.parts: _hc_bake(G, path + '_g', None)
Model.bake = _hc_bake_g
def rim(c, R, a0, a1, rr, B, hook=0.0, w=0.0):
    # a glowing gold tube following a blade's outer edge (same arc, radius R, a little in from the tips), tapering to points
    c = V(*c)
    def f(p):
        q = (p - c) @ B; u, v, n = q[..., 0], q[..., 1], q[..., 2]; r = np.sqrt(u * u + v * v) + 1e-6; a = np.arctan2(v, u)
        sg = 1 if a1 >= a0 else -1; arc = abs(a1 - a0); dd = np.mod(sg * (a - a0), 2 * np.pi); s = np.clip(dd / arc, 0, 1)
        mid = R - hook * w * s * s; tp = np.maximum(np.sin(np.pi * s), 0) ** .5
        d_ang = np.where(dd <= arc, -np.minimum(dd, arc - dd), np.minimum(dd - arc, 2 * np.pi - dd)) * np.maximum(r, R * .5)
        return np.maximum(np.sqrt((r - mid) ** 2 + n * n) - rr * (.25 + .75 * tp), d_ang)
    return f
def scythe(M, nm, c, R, w, a0, a1, t, B, hook=.3, teeth=0, mat=None, gold=True):
    # a blade with its gold-lit outer rim
    M.add(nm, blade(c, R, w, a0, a1, t, B, hook, teeth), mat or OBS)
    if gold:
        da = .06 * (1 if a1 >= a0 else -1); M.add(nm + 'G', rim(c, R + w * .5 + w * .1, a0 + da, a1 - da, max(.025, t * .35), B, hook, w), GOLD)
