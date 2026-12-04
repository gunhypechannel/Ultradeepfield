# v1004 Nivalor's skeleton, shared by pn_niv.py and its rig (pup_rigs.py) so the joints sit exactly where the sculpt bends.
# As the owner's painting stands: a colossal king of ice, broad and upright, one hand (s = 1) raised before him holding a sphere of blue
# energy, the other (s = -1) hanging at his side in a fist; a long robe of ice shards to the ground, a cloak of crystal behind, a crown of
# ice spikes, an icicle beard, a burning core in the chest. Front +x, up +y, about 7 units tall like every Firstborn.
import numpy as np
A = lambda *v: np.array(v, float)
def leg(s): return [A(0, -1.0, .72 * s), A(.28, -3.1, .95 * s), A(.05, -5.0, 1.08 * s)]
NECK = A(.05, 3.15, 0); HEAD = A(.32, 3.95, 0)
def arm(s):
    if s > 0: return A(-.05, 2.55, 1.95), A(.65, 1.45, 2.95), A(1.75, 2.15, 3.05)   # raised forward, the orb on the palm
    return A(-.05, 2.55, -1.95), A(.2, .75, -2.7), A(.55, -.75, -2.95)               # hanging, a fist
ORB = A(2.2, 2.85, 3.05)
def hand_frame(s):
    S, E, W = arm(s); f = W - E; f /= np.linalg.norm(f)
    up = A(0, 1, 0) if s > 0 else A(1, 0, 0)
    sd = np.cross(f, up); sd /= np.linalg.norm(sd); u = np.cross(sd, f); u /= np.linalg.norm(u)
    return W, f, sd, u
def fingers(s):
    W, f, sd, u = hand_frame(s); out = []
    for j in range(4):
        k = W + f * .42 + sd * ((j - 1.5) * .2)
        if s > 0: p1 = k + f * .32 + u * .14; p2 = p1 + f * .26 + u * .16; p3 = p2 + f * .18 + u * .14     # open, cupped up round the orb
        else: p1 = k + f * .3 - u * .1; p2 = p1 + f * .05 - u * .3; p3 = p2 - f * .2 - u * .15          # curled into a fist
        out.append([k, p1, p2, p3])
    return out
def thumb(s):
    W, f, sd, u = hand_frame(s); b = W + f * .15 - sd * .35
    return [b, b + f * .22 - sd * .12 + u * (.1 if s > 0 else -.05), b + f * .44 - sd * .1 + u * (.22 if s > 0 else -.12)]
# v1025 the remaster's colouring, used by the sculpt and by its puppet: the painting's ice is never one flat blue. Facets catch light in
# pale bands, the creases between them sink to deep blue-black, the upward faces carry frost, and the edges of the crystals burn white-blue.
def paint_niv(M):
    import pn_lib
    from sdf import noise3, f32
    base = pn_lib.paint(M); mats = [m for (_, _, m, _) in M.parts]
    def f(P, N, A, E, idx):
        base(P, N, A, E, idx)
        ice = np.array([bool(mats[i].get('x')) for i in range(len(mats))])[idx]
        if not ice.any(): return
        n1 = noise3(P, 3.2, 81); n2 = noise3(P * np.array([1, 2.2, 1], f32), 1.6, 82)
        band = np.clip(1 - np.abs(n1) / .12, 0, 1) ** 2          # bright facet edges
        crease = np.clip(1 - np.abs(n2) / .05, 0, 1)                # dark cracks between plates
        frost = np.clip(N[:, 1], 0, 1) ** 3 * (noise3(P, 6.0, 83) > -.1)
        k = ice.astype(f32)[:, None]
        A[:, :3] = A[:, :3] * (1 - .55 * crease[:, None] * k) + np.array([.42, .62, .85], f32) * (band[:, None] * .45 * k) + np.array([.5, .58, .66], f32) * (frost[:, None] * .5 * k)
        E[:, :3] += np.array([.08, .22, .4], f32) * (band[:, None] * .5 * k)
    return f
