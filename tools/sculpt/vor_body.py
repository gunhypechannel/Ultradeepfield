# v1004 Vorakh's skeleton, shared by pn_vor.py and its rig (pup_rigs.py). Front +x, up +y, about the Firstborn's 7 units (he floats: no legs).
import numpy as np
A = lambda *v: np.array(v, float)
HEAD = A(.75, 3.5, 0)
def arm(s):   # shoulder joint, elbow, wrist, the fist's centre: the arms hang straight down beside the chest and cages
    return A(0, 2.05, 2.95 * s), A(.05, -.25, 3.05 * s), A(.1, -2.85, 3.1 * s), A(.15, -3.65, 3.1 * s)
