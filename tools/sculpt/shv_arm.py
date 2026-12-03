# v980 Shivara, the Eclipse Arbiter: the four arms and hands as the painting holds them, shared by pn_shv.py and its rig (pup_rigs.py)
# so every joint pivots exactly where the sculpt bends.
#   ur (his right, upper): raised high, the fist round the great flaming trident
#   ul (his left, upper): raised high and out, the open hand under a ring of gold holding a violet singularity
#   lr (his right, lower): reaching straight at you, palm open, fingers spread, a ball of fire in the palm
#   ll (his left, lower): low across his body, the fist on the hilt of the great burning scimitar
# Frame: front +x (toward the fleet), up +y, his right side +z.
import numpy as np
HS = 1.25   # the hands, grown about the wrist
def nrm(v): v = np.asarray(v, float); return v / np.linalg.norm(v)
ARMS = {
    #       shoulder              elbow                 wrist                 fingers point   palm faces       curl  spread thumb side
    'ur': ((-.15, 2.2, 1.85), (-.4, 3.3, 3.05), (-.05, 4.5, 3.15), (.55, .8, -.1), (-.15, 0, -1), 1.35, .05, 1),
    'ul': ((-.15, 2.2, -1.85), (-.2, 3.15, -3.2), (.15, 4.2, -3.5), (.1, 1, .15), (.35, .6, .1), .3, .28, -1),
    'lr': ((.15, 1.0, 1.55), (.75, .2, 2.4), (2.0, .95, 1.45), (.15, 1, -.05), (1, -.1, 0), .32, .26, -1),
    'll': ((.15, 1.0, -1.55), (.45, -.15, -2.45), (1.4, -.85, -2.2), (1, -.25, .35), (-.1, -.5, 1), 1.4, .04, -1),
}
# v980 the battle draws a Titan's puppet mirrored (pnStaDraw), so the arms are built mirrored here: in the fight the trident and the fire
# stand on your left and the singularity and the scimitar on your right, as in the painting
M3 = lambda v: (v[0], v[1], -v[2])
ARMS = {a: (M3(S), M3(E), M3(W), M3(f), M3(n), c, sp, -th) for a, (S, E, W, f, n, c, sp, th) in ARMS.items()}
def frame(a):
    S, E, W, f, n, curl, spr, th = ARMS[a]; S, E, W = map(np.array, (S, E, W)); f = nrm(f); n = nrm(np.asarray(n) - f * np.dot(n, f)); sd = np.cross(f, n)
    return S, E, W, f, n, sd, curl, spr, th
def grow(W, p): return W + (np.asarray(p) - W) * HS
def rot_to(v, toward, ang):   # turn v toward 'toward' (both unit, roughly orthogonal) by ang
    return v * np.cos(ang) + toward * np.sin(ang)
def fingers(a):
    # four fingers, three bones each: [knuckle, middle joint, last joint, tip]
    S, E, W, f, n, sd, curl, spr, th = frame(a); out = []
    for j in range(4):
        o = j - 1.5; d = nrm(f + sd * o * spr); k = W + f * .42 + sd * o * .17
        p = k.copy(); pts = [k.copy()]; L = (.3, .22, .2)
        for b in range(3):
            d = nrm(rot_to(d, n, curl * (.55 if b == 0 else .75))); p = p + d * L[b] * (1 - abs(o) * .07); pts.append(p.copy())
        out.append([grow(W, q) for q in pts])
    return out
def thumb(a):
    S, E, W, f, n, sd, curl, spr, th = frame(a); b = W + f * .12 + sd * th * .22; d = nrm(f * .6 + sd * th * .7 + n * .2); pts = [b.copy()]; p = b.copy()
    for k in range(3): d = nrm(rot_to(d, n, curl * .35 + .1)); p = p + d * .2; pts.append(p.copy())
    return [grow(W, q) for q in pts]
def grip(a):   # the centre of a closed fist
    S, E, W, f, n, sd, *_ = frame(a); return grow(W, W + f * .42 + n * .2)
# the weapons, in the hand's place
def trident():   # shaft through the fist, standing upright, the head of three flaming prongs high above him
    C = grip('ur'); return C + np.array((.05, -6.2, 0)), C + np.array((0, 2.4, 0))
def vortex():    # the ring and the singularity above the open hand
    S, E, W, *_ = frame('ul'); return grow(W, W) + np.array((.25, 1.5, .1))
def fireorb():   # the ball of fire cupped in the open palm
    S, E, W, f, n, *_ = frame('lr'); return grow(W, W + f * .5 + n * .35)
def scimitar():  # hilt through the fist; the blade sweeping out across his front, down toward his right
    C = grip('ll'); return C, nrm((.35, -.5, -1.0))
# the legs: hip, knee, ankle
def leg(s): return [np.array(v) for v in ((0, -1.05, .72 * s), (.3, -3.1, .88 * s), (.05, -5.0, .95 * s))]
