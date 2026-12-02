# v969 Ifryx's arms and hands, shared by pn_ifx.py and its rig (pup_rigs.py) so the joints sit exactly where the sculpt bends.
# Anatomy, as the painting stands: the shoulder joint tucked under the crescent plates, the upper arm hanging down and a little forward
# (biceps in front, triceps behind), the elbow bent and spiked behind, the forearm heavy at the elbow and narrowing to the wrist as it reaches
# forward at the fleet; the hand an armoured gauntlet, four thick jointed fingers curled to grasp, each ending in a great hooked talon, a thumb.
import numpy as np
HS = 1.15   # the hand is built at a natural size, then grown about the wrist (v972: big, no longer the troll's shovels)
# v972 remastered proportions (owner: "he still looks funny like a troll"): a demon lord, not a troll. Long legs under a narrow waist, a
# tall V of a torso, the head carried high on a neck above the shoulders instead of sunk between them, arms hanging at his sides to
# mid-thigh. The sculpt and its rig both take these from here.
def leg(s): return [np.array(v) for v in ((0, -1.0, .75 * s), (.38, -3.1, 1.05 * s), (.1, -5.05, 1.3 * s))]
TY = 1.3   # the torso stretched upward from the waist
HC, HOFF, HK = np.array((.8, 1.3, 0.)), np.array((.25, 1.55, 0.)), 1.5   # the head raised onto the neck, above the shoulders
def head_w(p): return HC + HOFF + (np.asarray(p, float) - HC) * HK   # a point of the head as built, where it stands
RING = (-2.4, 2.9, 0)   # the ring of thorns well behind him, so the horns read against the dark
def arm(s):
    S = np.array((-.05, 2.05, 1.75 * s)); E = np.array((.15, .95, 3.0 * s)); W = np.array((1.55, .8, 3.3 * s))   # v972 arms thrown out wide and forward, as a beast's
    f = W - E; f /= np.linalg.norm(f); up = np.array((0., 1., 0.)); sd = np.cross(f, up); sd /= np.linalg.norm(sd); sd *= s * np.sign(sd[2] * s or 1) if sd[2] * s < 0 else 1
    if sd[2] * s < 0: sd = -sd
    u = np.cross(sd, f) if s > 0 else np.cross(f, sd); u /= np.linalg.norm(u)
    if u[1] < 0: u = -u
    return S, E, W, f, sd, u
def grow(W, p): return W + (np.asarray(p) - W) * HS
def fingers(s):
    S, E, W, f, sd, u = arm(s); out = []
    for j in range(4):
        k = W + f * .45 + sd * ((j - 1.5) * .24) + u * .04
        p1 = k + f * .36 - u * .1; p2 = p1 + f * .2 - u * .3; p3 = p2 - f * .06 - u * .28   # v972 clutching: curled hard, about to seize
        out.append([grow(W, q) for q in (k, p1, p2, p3)])
    return out
def talon(s, P3):
    S, E, W, f, sd, u = arm(s); dn = np.array((0., -1., 0.)); d = (f * .16 + dn * .26) * HS; pt = np.array(P3); T = [pt.copy()]   # down and on, then hooking back
    for k in range(6): d = d * .8 + (-f * .14 + dn * .14) * HS * .2; pt = pt + d; T.append(pt.copy())
    return T
def thumb(s):
    S, E, W, f, sd, u = arm(s); b = W + f * .22 - sd * .36 - u * .08; d = f * .18 - sd * .04 - u * .2; pt = b.copy(); T = [grow(W, pt)]
    for k in range(5): d = d * .8 + (f * .2 + sd * .05 - u * .05) * .2; pt = pt + d; T.append(grow(W, pt))
    return T
