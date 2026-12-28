# Vorakh, the Iron Sovereign: v1036 remaster after the owner's painting (tools/art_src/pn/new/vorakh.webp) and "sharper, more metallic,
# popping details, HDR". A floating biomechanical war machine, square and symmetrical: a stern human face under an orange visor band set in a
# black machine frame with antennae and ear assemblies; two great domed energy-canister towers on the shoulders lit with deep vertical slits;
# under them the shoulder blocks with their missile pods (Doomsday Barrage fires from these and the back racks) and red indicator lamps; a
# barrel chest round a reactor drum ringed with sixteen radial armour blades and lit chevrons; caged drums either side, real bars with a
# lit core; arms in proportion (a ball shoulder, a piston-driven upper arm, a geared elbow, the yellow armoured forearm canister with lit
# tubes and a perforated plate, the fist a block of knuckle plates and finger segments); a ribbed keel tapering to a point; two exhaust stacks
# behind the head; hoses and bolts. Edges crisp (small bevels), plate seams cut, gunmetal and chrome near mirror, worn hazard yellow.
# Part names: a group prefix, R/L for the side, then a number: the rig (pup_rigs.py vor) picks the pieces by prefix.
# argv[3]: 'd' the Dormant form (his light all but out), 'a' the Awakened.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
import vor_body as B
AW = not (len(sys.argv) > 3 and sys.argv[3] == 'd')
M = Model((-2.6, -5.9, -5.0), (2.7, 6.4, 5.0), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
k = 1.0 if AW else .16
GUN = mat((.3, .3, .32), .22, .95, a=(.5, .011))        # gunmetal plates, near mirror
GUD = mat((.12, .12, .13), .28, .92, a=(.36, .009))         # dark gunmetal
BLK = mat((.03, .03, .035), .36, .78)                       # black machinery
YEL = mat((.8, .56, .05), .33, .5, a=(.45, .01))            # hazard yellow armour (worn at the edges: paint below)
CHR = mat((.66, .66, .68), .09, 1.0)                        # bare steel: pistons, rings, bolts
BRS = mat((.6, .42, .16), .18, 1.0)                         # brass fittings
LIT = mat((.5, .24, 0) if AW else (.16, .12, .05), .3, 0, e=(.8 * k, .36 * k, 0))      # the yellow light (the game drives it past 1 for him: p1036 vorMat)
LIH = mat((.6, .45, .15) if AW else (.2, .16, .08), .3, 0, e=(1.0 * k, .72 * k, .2 * k))     # white-hot cores
VIS = mat((.8, .22, .02), .25, .1, e=(.52 * max(k, .6), .12 * max(k, .6), .01))   # under the glow layer's threshold: lit orange, not washed to cream   # v1093 a deep orange, as painted            # the visor never quite goes out
SKIN = mat((.5, .26, .16), .55, 0)
SKD = mat((.14, .06, .035), .65, 0)                            # the deep lines in his face
RED = mat((.7, .05, .03), .25, .2, e=(1.0 * max(k, .3), .05, 0))
def nm(g, s, q=''): return f'{g}{"R" if s > 0 else "L" if s < 0 else ""}{q}'
SIDES = (1, -1); TAU = 2 * np.pi
# ---------------- the hull: a ribbed keel tapering to a point below the chest ----------------
M.add('hu0', lambda p: smin(rcone(p, (.12, -.45, 0), (.42, -5.5, 0), 1.2, .05), box(p, (0, -.35, 0), (.95, .5, 1.3), .05), .25), GUD)   # v1093 armoured, not a black void
for j in range(9):                       # vertical ribs down the front, shortening toward the point
    z = (j - 4) * .2; L_ = 3.9 - abs(j - 4) * .45
    M.add(nm('hu', 0, 10 + j), lambda p, z=z, L_=L_: box(p, (1.0 - abs(z) * .35, -.55 - L_ / 2, z), (.07, L_ / 2, .05), .015), GUD)
for j in range(6):
    for s in SIDES: M.add(nm('hu', s, 30 + j), lambda p, s=s, j=j: blade_d(p, (.6 + j * .03, -.6 - j * .75, (1.05 - j * .17) * s), (.05, -1, -s * .2), 1.0, .32 - j * .04, .05, (1, 0, s * .4), 0), GUN)
for j in range(5): M.add(nm('hu', 0, 50 + j), lambda p, j=j: box(p, (1.04 - j * .07, -1.0 - j * .78, 0), (.04, .2, .035), .012), LIT)
M.add('hu60', lambda p: blade_d(p, (1.12, .1, 0), (.06, -1, 0), 2.4, .34, .08, (1, 0, 0), 0), GUN)     # the front plate
M.add('hu61', lambda p: spike(p, (.75, -4.6, 0), (.5, -5.8, 0), .18), CHR)
for j in range(7):   # v1093 brass trim bands round the keel, and a lit seam each side
    y = -.9 - j * .62; r = 1.1 * (1 - (j + 1) / 9.5)
    M.add(nm('hu', 0, 70 + j), lambda p, y=y, r=r, x0=.25 + j * .04: np.maximum(ring(p, (x0, y, 0), 'y', r + .04, .035, .03), -(p[..., 0] - .1)), BRS)
for s_ in SIDES: M.add(nm('hu', s_, 80), lambda p, s_=s_: cap(p, (.95, -.7, .5 * s_), (.6, -4.6, .12 * s_), .03), LIT)                                 # the tip
# ---------------- the chest: a barrel of armour round the reactor ----------------
M.add('to0', lambda p: box(p, (0, 1.25, 0), (1.0, 1.35, 1.25), .05), GUD)
M.add('to1', lambda p: box(p, (-.7, 1.6, 0), (.55, 1.3, 1.0), .04), BLK)
M.add('to2', lambda p: box(p, (.55, 2.55, 0), (.55, .12, 1.15), .03), GUD)                                 # the collar
for q in range(7): M.add(nm('to', 0, 10 + q), lambda p, q=q: sphere(p, (1.03, 2.55, (q - 3) * .32), .045), CHR)   # bolts along it
for s in SIDES:
    M.add(nm('cp', s, 30), lambda p, s=s: box(p, (.75, -.1, .82 * s), (.32, .55, .4), .025, rot('x', -.45 * s)), GUN)
    M.add(nm('cp', s, 0), lambda p, s=s: box(p, (1.12, 1.3, .66 * s), (.12, .95, .52), .025, rot('y', -.18 * s)), GUN)   # the chest plates (they open)
    for q in range(4): M.add(nm('cp', s, 10 + q), lambda p, s=s, q=q: sphere(p, (1.25, .55 + q * .5, (.66 + .44) * s), .04), CHR)
# the reactor: a drum ringed by sixteen radial armour blades, a chrome ring, a white-hot core in a red ring
RC = (1.22, 1.3, 0)
M.add('rx0', lambda p: cyl(p, RC, 'x', 1.0, .18, .02), BLK)
M.add('rx4', lambda p: ring(p, (RC[0] + .06, RC[1], RC[2]), 'x', .98, .14, .06), GUN)
for q in range(16):
    a = q * TAU / 16
    M.add(f'rx{10 + q}', lambda p, a=a: box(p, (RC[0] + .16 + .04 * (q % 2), RC[1] + np.sin(a) * .66, RC[2] + np.cos(a) * .66), (.07, .25, .1), .012, rot('x', -a)), GUN if q % 2 else GUD)
for q in range(4):
    a = q * TAU / 4 + TAU / 8   # the four lit wedges round the disc
    M.add(f'rx{50 + q}', lambda p, a=a: blade_d(p, (RC[0] + .14, RC[1] + np.sin(a) * .98, RC[2] + np.cos(a) * .98), (0, np.sin(a), np.cos(a)), .42, .2, .05, (1, 0, 0), 0), LIT)
M.add('rx1', lambda p: ring(p, (RC[0] + .24, RC[1], RC[2]), 'x', .4, .08, .07), CHR)
for q in range(8): M.add(f'rx{30 + q}', lambda p, q=q: box(p, (RC[0] + .27, RC[1] + np.sin(q * .785) * .31, np.cos(q * .785) * .31), (.03, .04, .09), .01, rot('x', q * .785)), BRS)
M.add('rx2', lambda p: sphere(p, (RC[0] + .2, RC[1], 0), .2), LIH)
M.add('rx3', lambda p: ring(p, (RC[0] + .3, RC[1], 0), 'x', .26, .035, .03), LIT)
# ---------------- the side cages: drums of real bars with a lit core ----------------
for s in SIDES:
    c = (.35, .8, 1.75 * s)
    M.add(nm('cg', s, 0), lambda p, c=c: cyl(p, (c[0], c[1] + .82, c[2]), 'y', .66, .07, .02), GUN)   # top and bottom caps
    M.add(nm('cg', s, 1), lambda p, c=c: cyl(p, (c[0], c[1] - .82, c[2]), 'y', .66, .07, .02), GUN)
    for q in range(14):
        a = q * TAU / 14
        M.add(nm('cg', s, 10 + q), lambda p, c=c, a=a: cyl(p, (c[0] + np.cos(a) * .6, c[1], c[2] + np.sin(a) * .6), 'y', .035, .78), CHR)
    for j in range(3): M.add(nm('cg', s, 30 + j), lambda p, c=c, j=j: ring(p, (c[0], c[1] - .5 + j * .5, c[2]), 'y', .63, .025, .04), GUD)
    M.add(nm('cg', s, 40), lambda p, c=c: cyl(p, c, 'y', .3, .72), LIT)
    M.add(nm('cg', s, 41), lambda p, c=c: cyl(p, c, 'y', .13, .74), LIH)
# ---------------- the shoulders: yellow blocks with missile pods and red lamps; on them the canister towers ----------------
for s in SIDES:
    M.add(nm('sh', s, 0), lambda p, s=s: box(p, (0, 2.45, 2.1 * s), (.75, .55, .75), .035), YEL)
    M.add(nm('sh', s, 1), lambda p, s=s: box(p, (0, 2.98, 2.1 * s), (.62, .07, .62), .02), BLK)
    M.add(nm('sh', s, 2), lambda p, s=s: box(p, (.78, 2.45, 2.1 * s), (.04, .4, .5), .012), GUD)        # the front panel
    M.add(nm('sh', s, 3), lambda p, s=s: sphere(p, (.82, 2.3, 2.1 * s), .1), RED)
    M.add(nm('sh', s, 4), lambda p, s=s: ring(p, (.8, 2.3, 2.1 * s), 'x', .13, .03, .03), CHR)
    # the missile pod on the outside of each shoulder: a box with a 3x3 grid of tubes, their mouths lit inside
    pc = (.1, 2.55, 2.95 * s)
    TB = [(pc[0] + .56, pc[1] - .26 + j * .26, pc[2] - .13 + i * .26) for i in range(2) for j in range(3)]
    def pod(p, pc=pc, TB=TB):
        d = box(p, pc, (.55, .42, .2), .02)
        for tc in TB: d = np.maximum(d, -cyl(p, tc, 'x', .075, .14))
        return d
    M.add(nm('sh', s, 10), pod, GUD)
    for i, tc in enumerate(TB): M.add(nm('sh', s, 20 + i), lambda p, tc=tc: sphere(p, (tc[0] - .14, tc[1], tc[2]), .06), LIT)
    M.add(nm('sh', s, 30), lambda p, pc=pc: box(p, (pc[0], pc[1] + .45, pc[2]), (.58, .04, .23), .01), YEL)   # the pod's hazard band
    # the canister tower: a domed drum lit by nine deep slits, a chrome base ring, a lit cap, antennae
    tc = (0, 3.75, 2.15 * s)
    M.add(nm('tw', s, 0), lambda p, tc=tc: cyl(p, tc, 'y', .74, .72, .03), BLK)
    for q in range(11):
        a = (q - 5) * .27
        M.add(nm('tw', s, 10 + q), lambda p, tc=tc, a=a: box(p, (tc[0] + np.cos(a) * .74, tc[1], tc[2] + np.sin(a) * .74), (.04, .56, .034), .01, rot('y', -a)), LIT)
        M.add(nm('tw', s, 60 + q), lambda p, tc=tc, a=a: box(p, (tc[0] + np.cos(a + .135) * .76, tc[1], tc[2] + np.sin(a + .135) * .76), (.06, .58, .05), .008, rot('y', -a - .135)), GUD)
    for j in range(2): M.add(nm('tw', s, 30 + j), lambda p, tc=tc, j=j: ring(p, (tc[0], tc[1] - .76 + j * 1.52, tc[2]), 'y', .77, .05, .05), CHR)
    M.add(nm('tw', s, 32), lambda p, tc=tc: smin(cyl(p, (tc[0], tc[1] + .82, tc[2]), 'y', .7, .1, .02), ell(p, (tc[0], tc[1] + .92, tc[2]), (.55, .32, .55)), .06), GUN)
    for q in range(10): M.add(nm('tw', s, 40 + q), lambda p, tc=tc, q=q: sphere(p, (tc[0] + np.cos(q * .628) * .66, tc[1] + .84, tc[2] + np.sin(q * .628) * .66), .035), CHR)
    M.add(nm('tw', s, 33), lambda p, tc=tc: sphere(p, (tc[0] + .18, tc[1] + 1.14, tc[2]), .15), LIH)
    M.add(nm('tw', s, 34), lambda p, tc=tc, s=s: spike(p, (tc[0], tc[1] + .9, tc[2] + .45 * s), (tc[0] - .2, tc[1] + 2.0, tc[2] + .9 * s), .06), CHR)
    M.add(nm('tw', s, 35), lambda p, tc=tc, s=s: spike(p, (tc[0] + .3, tc[1] + .6, tc[2] - .55 * s), (tc[0] + .45, tc[1] + 1.4, tc[2] - .95 * s), .045), CHR)
    M.add(nm('tw', s, 36), lambda p, tc=tc, s=s: box(p, (tc[0] + .5, tc[1] + .25, tc[2] + .62 * s), (.22, .08, .05), .01, rot('x', .5 * s)), GUD)   # the bracket arm
# ---------------- the back: two exhaust stacks behind the head, and the back missile racks ----------------
for s in SIDES:
    ec = (-.85, 3.0, .62 * s)
    M.add(nm('ex', s, 0), lambda p, ec=ec: cyl(p, ec, 'y', .22, .75, .02), GUD)
    M.add(nm('ex', s, 1), lambda p, ec=ec: np.maximum(rcone(p, (ec[0], ec[1] + .65, ec[2]), (ec[0], ec[1] + 1.05, ec[2]), .22, .3), -cyl(p, (ec[0], ec[1] + 1.05, ec[2]), 'y', .2, .3)), GUN)
    M.add(nm('ex', s, 2), lambda p, ec=ec: cyl(p, (ec[0], ec[1] + .85, ec[2]), 'y', .17, .02), LIH)       # the hot glow down the throat
    for j in range(3): M.add(nm('ex', s, 10 + j), lambda p, ec=ec, j=j: ring(p, (ec[0], ec[1] - .5 + j * .45, ec[2]), 'y', .24, .03, .03), CHR)
    rc = (-1.2, 2.2, 1.3 * s)
    M.add(nm('br', s, 0), lambda p, rc=rc: np.maximum(box(p, rc, (.2, .5, .32), .02), -np.minimum(cyl(p, (rc[0], rc[1] + .5, rc[2] - .16), 'y', .08, .15), cyl(p, (rc[0], rc[1] + .5, rc[2] + .16), 'y', .08, .15))), GUD)
# ---------------- hoses: from the chest to each arm ----------------
for s in SIDES:
    S, E, W, Fc = B.arm(s)
    for j in range(2):
        a = (.75, 1.9 - j * .5, 1.15 * s); b = (.5, 1.2 - j * .4, 2.35 * s); c = (S[0] + .3, S[1] - .9 - j * .3, S[2] - .3 * s)
        M.add(nm('to', s, 40 + j), lambda p, a=a, b=b, c=c: tube_d(p, [a, b, c], .07, .07), BLK)
# ---------------- the arms ----------------
for s in SIDES:
    S, E, W, Fc = B.arm(s)
    M.add(nm('ua', s, 0), lambda p, S=tuple(S), E=tuple(E): box(p, tuple((np.array(S) + E) / 2), (.48, (S[1] - E[1]) / 2 - .05, .48), .03), GUN)
    M.add(nm('ua', s, 1), lambda p, S=tuple(S): sphere(p, S, .58), GUD)                                                    # the ball of the shoulder
    M.add(nm('ua', s, 2), lambda p, S=tuple(S): ring(p, S, 'z', .52, .1, .08), CHR)
    for j in (1, -1): M.add(nm('ua', s, 3 + (j > 0)), lambda p, S=tuple(S), E=tuple(E), s=s, j=j: cap(p, (S[0] + .52, S[1] - .5, S[2] + .28 * j), (E[0] + .52, E[1] + .35, E[2] + .28 * j), .08), CHR)   # two pistons
    for j in (1, -1): M.add(nm('ua', s, 5 + (j > 0)), lambda p, S=tuple(S), E=tuple(E), s=s, j=j: cap(p, (S[0] + .52, S[1] - .5, S[2] + .28 * j), (S[0] + .52, (S[1] + E[1]) / 2, S[2] + .28 * j), .12), GUD)   # their sleeves
    for q in range(4): M.add(nm('ua', s, 10 + q), lambda p, S=tuple(S), E=tuple(E), q=q: box(p, (S[0] - .5, S[1] - .6 - q * .45, S[2]), (.03, .16, .4), .01), GUD)   # back plates
    M.add(nm('fa', s, 0), lambda p, E=tuple(E): cyl(p, E, 'z', .45, .6, .02), BLK)                                                 # the elbow
    M.add(nm('fa', s, 1), lambda p, E=tuple(E): ring(p, E, 'z', .44, .62, .05), CHR)
    for q in range(12): M.add(nm('fa', s, 60 + q), lambda p, E=tuple(E), q=q: box(p, (E[0] + np.cos(q * .5236) * .5, E[1] + np.sin(q * .5236) * .5, E[2]), (.05, .05, .55), .01, rot('z', q * .5236)), GUD)   # gear teeth
    def fcan(p, E=tuple(E), W=tuple(W), s=s):   # the forearm canister, its outer side plate perforated
        d = box(p, tuple((np.array(E) + W) / 2), (.62, (E[1] - W[1]) / 2 - .12, .6), .03)
        x0, y0 = E[0] - .25, E[1] - .55; ix = np.clip(np.round((p[..., 0] - x0) / .17), 0, 3); iy = np.clip(np.round((y0 - p[..., 1]) / .3), 0, 5)
        hx = x0 + ix * .17; hy = y0 - iy * .3; hole = np.sqrt((p[..., 0] - hx) ** 2 + (p[..., 1] - hy) ** 2) - .045
        return np.maximum(d, -np.maximum(hole, np.abs(p[..., 2] - (E[2] + .62 * s)) - .08))
    M.add(nm('fa', s, 2), fcan, YEL)
    for q in range(5): M.add(nm('fa', s, 10 + q), lambda p, E=tuple(E), W=tuple(W), q=q: box(p, (E[0] + .67, (E[1] + W[1]) / 2, E[2] + (q - 2) * .2), (.045, (E[1] - W[1]) / 2 - .32, .032), .01), LIT)
    M.add(nm('fa', s, 3), lambda p, E=tuple(E), W=tuple(W): box(p, (E[0] + .63, (E[1] + W[1]) / 2, E[2]), (.03, (E[1] - W[1]) / 2 - .26, .5), .01), BLK)   # the window the tubes sit in
    M.add(nm('fa', s, 20), lambda p, E=tuple(E), W=tuple(W), s=s: cyl(p, (E[0] - .3, (E[1] + W[1]) / 2, E[2] - .6 * s), 'y', .26, .75, .02), BLK)   # the hydraulic drum
    for j in range(4): M.add(nm('fa', s, 30 + j), lambda p, E=tuple(E), W=tuple(W), s=s, j=j: ring(p, (E[0] - .3, (E[1] + W[1]) / 2 - .6 + j * .4, E[2] - .6 * s), 'y', .27, .03, .03), CHR)
    for q in range(4): M.add(nm('fa', s, 40 + q), lambda p, E=tuple(E), W=tuple(W), q=q, s=s: sphere(p, (E[0] + .64, E[1] - .2, E[2] + (q - 1.5) * .36), .04), CHR)
    M.add(nm('fa', s, 50), lambda p, E=tuple(E), W=tuple(W), s=s: sphere(p, (E[0] + .64, W[1] + .25, E[2] + .45 * s), .07), RED)
    M.add(nm('fi', s, 0), lambda p, W=tuple(W): cyl(p, W, 'y', .5, .16, .02), CHR)                                                   # the wrist
    M.add(nm('fi', s, 1), lambda p, Fc=tuple(Fc): box(p, Fc, (.6, .6, .62), .04), BLK)                                                 # the fist
    for q in range(4):
        z = Fc[2] + (q - 1.5) * .3
        M.add(nm('fi', s, 10 + q), lambda p, Fc=tuple(Fc), z=z: box(p, (Fc[0] + .58, Fc[1] - .05, z), (.12, .2, .13), .02), GUN)           # knuckle plates
        M.add(nm('fi', s, 20 + q), lambda p, Fc=tuple(Fc), z=z: box(p, (Fc[0] + .45, Fc[1] - .55, z), (.2, .12, .13), .02), GUD)           # finger segments curled under
        M.add(nm('fi', s, 30 + q), lambda p, Fc=tuple(Fc), z=z: cyl(p, (Fc[0] + .6, Fc[1] - .35, z), 'z', .07, .12, .01), CHR)
    M.add(nm('fi', s, 40), lambda p, Fc=tuple(Fc), s=s: box(p, (Fc[0] - .05, Fc[1] + .22, Fc[2] + .64 * s), (.42, .26, .04), .01), YEL)
    M.add(nm('fi', s, 41), lambda p, Fc=tuple(Fc), s=s: sphere(p, (Fc[0] + .48, Fc[1] + .35, Fc[2] + .5 * s), .07), RED)
    M.add(nm('fi', s, 42), lambda p, Fc=tuple(Fc), s=s: box(p, (Fc[0] - .1, Fc[1] - .1, Fc[2] - .66 * s), (.38, .35, .05), .015), GUN)
# ---------------- the head: a stern human face in a black machine frame, the orange visor band across the brow ----------------
HD = B.HEAD
HEAD0 = len(M.parts)
M.add('hd0', lambda p: np.maximum(box(p, (HD[0] - .25, HD[1] + .05, 0), (.45, .75, .78), .03), -box(p, (HD[0] + .4, HD[1] - .05, 0), (.5, .6, .52))), BLK)   # the frame
M.add('hd1', lambda p: smin(smin(ell(p, tuple(HD), (.42, .56, .42)), ell(p, (HD[0] + .1, HD[1] - .4, 0), (.31, .2, .29)), .1), box(p, (HD[0] + .05, HD[1] - .42, 0), (.22, .1, .27), .08), .08), SKIN)   # skull, the square jaw
M.add('hd2', lambda p: smin(rcone(p, (HD[0] + .39, HD[1] + .08, 0), (HD[0] + .48, HD[1] - .13, 0), .04, .06), sphere(p, (HD[0] + .46, HD[1] - .15, 0), .055), .03), SKIN)   # the nose
M.add('hd3', lambda p: ell(p, (HD[0] + .37, HD[1] + .15, 0), (.08, .06, .3)), SKIN)                                          # the heavy brow
M.add('hd4', lambda p: ell(p, (HD[0] + .42, HD[1] + .02, 0), (.025, .02, .04)), SKD)                                         # the frown between the brows
for s in SIDES:
    M.add(nm('hd', s, 10), lambda p, s=s: ell(p, (HD[0] + .34, HD[1] + .05, .16 * s), (.04, .035, .08)), SKD)                  # deep-set sockets
    M.add(nm('hd', s, 11), lambda p, s=s: ell(p, (HD[0] + .36, HD[1] + .05, .16 * s), (.028, .028, .06)), mat((1, .82, .35), .2, 0, e=(1.0 * max(k, .3), .75 * max(k, .3), .2)))
    M.add(nm('hd', s, 12), lambda p, s=s: ell(p, (HD[0] + .27, HD[1] - .08, .25 * s), (.07, .06, .07)), SKIN)                    # cheekbones
    M.add(nm('hd', s, 13), lambda p, s=s: cap(p, (HD[0] + .43, HD[1] - .12, .11 * s), (HD[0] + .38, HD[1] - .32, .2 * s), .012), SKD)   # the lines beside the mouth
    M.add(nm('hd', s, 14), lambda p, s=s: cyl(p, (HD[0] - .05, HD[1] + .05, .5 * s), 'z', .24, .1, .015), GUN)                  # the ear assemblies
    M.add(nm('hd', s, 15), lambda p, s=s: ring(p, (HD[0] - .05, HD[1] + .05, .58 * s), 'z', .17, .03, .04), CHR)
    M.add(nm('hd', s, 16), lambda p, s=s: sphere(p, (HD[0] - .05, HD[1] + .05, .6 * s), .07), LIT)
    M.add(nm('hd', s, 17), lambda p, s=s: spike(p, (HD[0] - .3, HD[1] + .6, .6 * s), (HD[0] - .45, HD[1] + 1.7, .8 * s), .07), CHR)   # antennae
    M.add(nm('hd', s, 18), lambda p, s=s: cap(p, (HD[0] - .3, HD[1] - .5, .62 * s), (HD[0] - .3, HD[1] + .7, .62 * s), .07), GUN)
    M.add(nm('hd', s, 19), lambda p, s=s: tube_d(p, [(HD[0] - .1, HD[1] - .2, .45 * s), (HD[0] - .35, HD[1] - .55, .55 * s), (HD[0] - .45, HD[1] - .9, .35 * s)], .04, .04), BLK)   # cables
M.add('hd5', lambda p: ell(p, (HD[0] + .42, HD[1] - .33, 0), (.02, .014, .13)), SKD)                                        # the hard mouth
HAIR = mat((.10, .068, .052), .5, .05)   # v1346 dark brown-grey: near-black read as a hole in his head once the visor came down
M.add('hd6', lambda p: np.maximum(ell(p, (HD[0] - .03, HD[1] + .10, 0), (.455, .56, .455)) + .013 * np.sin((p[..., 2] - .25 * (p[..., 0] - HD[0])) * 46), HD[1] + .2 + .10 * (p[..., 0] - HD[0]) - p[..., 1]), HAIR)   # the hair, swept back from a hairline above the visor
VY = .075   # v1346 (owner: "fix Vorakh's yellow visor his head to be over his eyes"): it sat on the forehead (.34); his eyes are at .05
M.add('hd7', lambda p: np.maximum(ell(p, (HD[0] + .05, HD[1] + VY, 0), (.47, .56, .48)), np.abs(p[..., 1] - HD[1] - VY) - .12), VIS)   # the visor band
M.add('hd8', lambda p: np.maximum(ell(p, (HD[0] + .05, HD[1] + VY, 0), (.485, .56, .495)), np.abs(np.abs(p[..., 1] - HD[1] - VY) - .12) - .012), CHR)   # its chrome rims
M.add('hd9', lambda p: cyl(p, (HD[0] - .25, HD[1] - .78, 0), 'y', .36, .3, .02), CHR)                                       # the neck
for q in range(6): M.add(f'hd{30 + q}', lambda p, q=q: ring(p, (HD[0] - .25, HD[1] - .98 + q * .08, 0), 'y', .38, .015, .03), GUD)
HC = np.array((HD[0] - .25, HD[1] - 1.0, 0), f32); HK = 1.55   # the head grown about the neck: the face is his identity
for i in range(HEAD0, len(M.parts)):
    n_, fn, mt, kk = M.parts[i]; M.parts[i] = (n_, (lambda fn: lambda p: fn(HC + (p - HC) / HK) * HK)(fn), mt, kk)
# ---------------- the paint: worn yellow edges showing steel, grime in the seams, a little brushed variation in the metal ----------------
def make_paint(Mo):
  base = paint(Mo); mats = [m for (_, _, m, _) in Mo.parts]
  def paint2(P, N, A, E, idx):
      base(P, N, A, E, np.where(idx >= 100000, 0, idx))
      isY = np.array([mats[i] is YEL if i < len(mats) else False for i in range(max(len(mats), 1))])[np.clip(idx, 0, len(mats) - 1)] & (idx < 100000)
      n = noise3(P * 3.1, 1.0, 41); wear = (n > .32) & isY
      A[wear, :3] = A[wear, :3] * .25 + np.array([.42, .42, .44], f32) * .75; A[wear, 3] = .22; E[wear, 3] = 1.0      # chipped to bare steel
      grime = np.clip(noise3(P * 1.7, 1.0, 43) * .5 + .5, 0, 1) ** 2 * .25; A[:, :3] *= (1 - grime)[:, None]
      met = np.array([mats[i].get('m', 0) > .8 if i < len(mats) else False for i in range(max(len(mats), 1))])[np.clip(idx, 0, len(mats) - 1)] & (idx < 100000)
      A[met, 3] = np.clip(A[met, 3] + noise3(P[met] * 6, 1.0, 45) * .06, .05, .6)                           # brushed variation in the roughness
  return paint2
import pn_lib as _pl
_pl.PAINT_FN = getattr(_pl, 'PAINT_FN', {}); _pl.PAINT_FN['vor'] = make_paint
M.bake(sys.argv[1], make_paint(M))
