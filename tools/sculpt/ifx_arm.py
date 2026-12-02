# v969 Ifryx's arms and hands, shared by pn_ifx.py and its rig (pup_rigs.py) so the joints sit exactly where the sculpt bends.
# Anatomy, as the painting stands: the shoulder joint tucked under the crescent plates, the upper arm hanging down and a little forward
# (biceps in front, triceps behind), the elbow bent and spiked behind, the forearm heavy at the elbow and narrowing to the wrist as it reaches
# forward at the fleet; the hand an armoured gauntlet, four thick jointed fingers curled to grasp, each ending in a great hooked talon, a thumb.
import numpy as np
HS = 1.45   # the hand is built at a natural size, then grown about the wrist: in the painting the hands are huge
def arm(s):
    S = np.array((-.05, 1.95, 1.55 * s)); E = np.array((.25, .45, 2.1 * s)); W = np.array((1.45, -.35, 1.85 * s))
    f = W - E; f /= np.linalg.norm(f); up = np.array((0., 1., 0.)); sd = np.cross(f, up); sd /= np.linalg.norm(sd); sd *= s * np.sign(sd[2] * s or 1) if sd[2] * s < 0 else 1
    if sd[2] * s < 0: sd = -sd
    u = np.cross(sd, f) if s > 0 else np.cross(f, sd); u /= np.linalg.norm(u)
    if u[1] < 0: u = -u
    return S, E, W, f, sd, u
def grow(W, p): return W + (np.asarray(p) - W) * HS
def fingers(s):
    S, E, W, f, sd, u = arm(s); out = []
    for j in range(4):
        k = W + f * .45 + sd * ((j - 1.5) * .2) + u * .04
        p1 = k + f * .4 - u * .04; p2 = p1 + f * .3 - u * .2; p3 = p2 + f * .1 - u * .3   # long fingers, curled to grasp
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
