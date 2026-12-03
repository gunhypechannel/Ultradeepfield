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
