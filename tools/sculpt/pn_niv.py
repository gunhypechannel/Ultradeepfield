# Nivalor, the Frozen Eternal (v1004), after the owner's painting (tools/art_src/pn/new/nivalor.webp): a colossal king of ice, upright and
# broad: shoulders of layered crystal plates, jagged crystals rising from his back and shoulders, a crown of ice spikes, an icicle beard,
# burning blue eyes, a core of blue-white light in his chest, one hand raised before him cupping a sphere of energy, the other a fist at his
# side; a long robe of ice shards to the ground and a cloak of crystal behind. Nothing in him is metal: ice, crystal and light.
# argv[3]: 'd' the Dormant form (sealed to the chest in a block of ancient glacial ice, his light dim, the crown frosted and small),
# 'a' the Awakened (the crown grown, everything lit, great crystals rising round his feet).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
import niv_body as B
TAU = 2 * np.pi
AW = not (len(sys.argv) > 3 and sys.argv[3] == 'd')
M = Model((-3.6, -5.9, -4.9), (4.0, 7.6, 4.9), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
k = 1.0 if AW else .28   # how much of his light shows
ICE = mat((.2, .34, .52), .12, .15, e=(.006 * k, .025 * k, .06 * k), v=(.2 * k, .45 * k, .7 * k))       # the pale crystal of his armour
DEEP = mat((.045, .085, .18), .2, .3, e=(.004, .01, .03), v=(.15 * k, .4 * k, .75 * k))                  # the dark blue ice beneath
FROST = mat((.45, .55, .66), .45, .05)                                                                      # rime, the beard, the frost
GLOW = mat((.7, .9, 1), .2, 0, e=(.55 * k, 1.0 * k, 1.5 * k))
CORE = mat((.85, .95, 1), .15, 0, e=(.9 * k, 1.3 * k, 1.8 * k) if AW else (.3, .6, .95))   # dim in his sleep, never out
for s in (1, -1):  # legs: thick columns of ice, mostly under the robe
    Hp, Kn, An = B.leg(s)
    tube(M, f'lg{s}', [tuple(Hp), tuple(Kn), tuple(An)], .62, .45, DEEP)
    M.add(f'kn{s}', lambda p, Kn=tuple(Kn): spike(p, Kn, (Kn[0] + .75, Kn[1] + .25, Kn[2]), .2), ICE)
    M.add(f'ft{s}', lambda p, An=tuple(An): ell(p, (An[0] + .3, An[1] - .3, An[2]), (.8, .3, .5)), DEEP)
for i in range(11):  # the robe: long shards of ice from the waist to the ground, front and sides
    a = (i - 5) / 5 * 1.75; b = (np.cos(a) * .85, -.6, np.sin(a) * 1.25)
    M.add(f'rb{i}', lambda p, b=b, a=a: blade_d(p, b, (np.cos(a) * .25, -1, np.sin(a) * .32), 4.9, .55, .1, (np.cos(a), .15, np.sin(a)), -.04), ICE if i % 2 else DEEP)
M.add('hips', lambda p: ell(p, (0, -.6, 0), (.85, .6, 1.15)), DEEP)
# the torso: a deep, upright chest and a broad back
M.add('torso', lambda p: smin(ell(p, (0, 1.3, 0), (1.05, 1.55, 1.45)), ell(p, (.25, .2, 0), (.85, .9, 1.1)), .4), DEEP)
M.add('chest', lambda p: smin(ell(p, (.65, 1.75, .55), (.55, .6, .6)), ell(p, (.65, 1.75, -.55), (.55, .6, .6)), .2), ICE)
for j in range(4):   # ribs of crystal plate down his flanks
    for s in (1, -1): M.add(f'rbs{s}{j}', lambda p, s=s, j=j: blade_d(p, (.8, 1.1 - j * .32, .45 * s), (-.25, -.25, s), 1.25, .15, .06, (0, 1, 0), .3), ICE)
M.add('core', lambda p: sphere(p, (1.05, 1.65, 0), .36), CORE); M.add('coreR', lambda p: ring(p, (1.05, 1.65, 0), 'x', .46, .08, .08), ICE)
for q in range(8): M.add(f'cs{q}', lambda p, q=q: spike(p, (1.08, 1.65 + np.sin(q * .785) * .46, np.cos(q * .785) * .46), (1.3, 1.65 + np.sin(q * .785) * .8, np.cos(q * .785) * .8), .06), GLOW)
for s in (1, -1):
    for j in range(5):   # the shoulders: layered crystal plates arching out and down
        M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.2 + j * .15, 3.0 - j * .24, (1.0 + j * .2) * s), (.05, .25 - j * .1, s), 2.0 - j * .12, .72 - j * .07, .13, (0, 1, .3 * s), .6), ICE if j % 2 == 0 else DEEP)
    M.add(f'pm{s}', lambda p, s=s: ell(p, (-.05, 2.55, 1.85 * s), (.72, .65, .72)), DEEP)
    for j in range(4):   # crystals rising from the shoulders
        M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.3 + j * .2, 3.0 - j * .15, (1.3 + j * .25) * s), (-.55 + j * .28, 4.3 - j * .3 + (j == 1) * .6, (1.8 + j * .4) * s), .19), ICE)
    S, E, W = B.arm(s)
    M.add(f'ar{s}0', lambda p, S=tuple(S), E=tuple(E): smin(rcone(p, S, E, .58, .47), ell(p, tuple((np.array(S) + E) / 2), (.42, .55, .42)), .15), DEEP)
    M.add(f'ar{s}1', lambda p, E=tuple(E), W=tuple(W): rcone(p, E, W, .5, .34), DEEP)
    M.add(f'af{s}0', lambda p, E=tuple(E), W=tuple(W): blade_d(p, tuple(np.array(E) + (np.array(W) - E) * .1 + np.array((0, .25, 0))), tuple(np.array(W) - E), 1.2, .3, .07, (0, 1, 0), .1), ICE)   # the vambrace
    M.add(f'af{s}1', lambda p, E=tuple(E), S=tuple(S): blade_d(p, tuple(np.array(S) + (np.array(E) - S) * .35 + np.array((-.2, 0, 0))), (-.2, -1, 0), 1.0, .28, .06, (-1, 0, 0), .1), ICE)
    M.add(f'el{s}', lambda p, E=tuple(E): spike(p, E, (E[0] - .7, E[1] - .1, E[2] + .2 * np.sign(E[2])), .2), ICE)
    W0, f, sd, u = B.hand_frame(s)
    M.add(f'hd{s}', lambda p, W0=tuple(W0), f=f: smin(rcone(p, W0, tuple(np.array(W0) + f * .45), .3, .34), sphere(p, W0, .33), .1), DEEP)
    for j, F in enumerate(B.fingers(s)):
        R = [.12, .11, .1, .085]
        for q in range(3): M.add(f'cl{s}{j}{q}', lambda p, a=tuple(F[q]), b2=tuple(F[q + 1]), r0=R[q], r1=R[q + 1]: rcone(p, a, b2, r0, r1), ICE if q == 2 else DEEP)
        M.add(f'cl{s}{j}9', lambda p, F3=tuple(F[3]), F2=tuple(F[2]): spike(p, F3, tuple(np.array(F3) + (np.array(F3) - F2) * .7), .07), ICE)   # an icicle claw
    T = B.thumb(s); M.add(f'hdt{s}', lambda p, T=[tuple(t) for t in T]: tube_d(p, T, .13, .06), DEEP)
M.add('orb', lambda p: sphere(p, tuple(B.ORB), .42 if AW else .2), GLOW)   # the sphere of energy on his palm
for q in range(6): M.add(f'ob{q}', lambda p, q=q: spike(p, tuple(B.ORB), tuple(B.ORB + np.array((np.cos(q * 1.05) * .2, .55 + .1 * (q % 2), np.sin(q * 1.05) * .2)) * (1 if AW else .5)), .05), GLOW)
# the back: great jagged crystals, and the cloak of crystal falling behind him to the ground
for i in range(7):
    z = (i - 3) * .45; h = 2.9 - abs(i - 3) * .45
    M.add(f'bk{i}', lambda p, z=z, h=h, i=i: spike(p, (-.75, 2.2, z), (-1.65 - abs(z) * .2, 2.2 + h + (i % 2) * .4, z * 1.5), .3 - abs(i - 3) * .03), ICE if i % 2 else DEEP)
for i in range(7):
    z = (i - 3) * .62
    M.add(f'ck{i}', lambda p, z=z: blade_d(p, (-.95, 2.6, z * .55), (-.22, -1, z * .09), 8.0, .5, .08, (-1, 0, z * .2), -.03), DEEP if i % 2 else ICE)
# the head: an ancient face, a heavy brow over burning eyes, a long icicle beard, a crown of ice
H = B.HEAD
M.add('neck', lambda p: rcone(p, tuple(B.NECK - np.array((0, .6, 0))), tuple(B.NECK + np.array((.1, .4, 0))), .52, .4), DEEP)
HEAD0 = len(M.parts)
M.add('head', lambda p: smin(ell(p, tuple(H), (.55, .62, .5)), ell(p, tuple(H + np.array((.28, -.1, 0))), (.38, .42, .38)), .15), ICE)
M.add('nose', lambda p: rcone(p, tuple(H + np.array((.48, .1, 0))), tuple(H + np.array((.68, -.15, 0))), .08, .05), ICE)
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: blade_d(p, tuple(H + np.array((.5, .22, .03 * s))), (-.2, .15, s), .55, .14, .08, (.3, 1, 0), -.1), FROST)
    M.add(f'ey{s}', lambda p, s=s: ell(p, tuple(H + np.array((.52, .1, .19 * s))), (.05, .045, .1)), GLOW)
    M.add(f'cb{s}', lambda p, s=s: ell(p, tuple(H + np.array((.4, -.05, .3 * s))), (.2, .14, .14)), ICE)   # cheekbones
for i in range(9):   # the icicle beard
    z = (i - 4) * .09; L = .9 - abs(i - 4) * .1
    M.add(f'bd{i}', lambda p, z=z, L=L: spike(p, tuple(H + np.array((.4, -.3, z))), tuple(H + np.array((.55 - abs(z) * .5, -.3 - L, z * 1.4))), .09), FROST)
nc = 11 if AW else 9; ch = 1.0 if AW else .6
for i in range(nc):   # the crown: spikes of ice fanning up and out
    a = (i - (nc - 1) / 2) / ((nc - 1) / 2) * 1.25; L = (1.5 - abs(a) * .45) * ch
    M.add(f'cn{i}', lambda p, a=a, L=L: spike(p, tuple(H + np.array((.05, .45, np.sin(a) * .35))), tuple(H + np.array((-.1 - abs(a) * .2, .45 + np.cos(a) * L, np.sin(a) * (.35 + L * .75)))), .1), ICE if i % 2 else GLOW if AW else ICE)
M.add('cnb', lambda p: ring(p, tuple(H + np.array((0, .42, 0))), 'y', .42, .08, .08), ICE)
HC = B.NECK.astype(f32); HK = 1.35   # the head grown about the neck: a king's head, as painted
for i in range(HEAD0, len(M.parts)):
    nm, fn, mt, kk = M.parts[i]; M.parts[i] = (nm, (lambda fn: lambda p: fn(HC + (p - HC) / HK) * HK)(fn), mt, kk)
def shard(p, base, tip, r):   # a crystal: a six-sided prism rising to a point
    base = np.array(base, f32); tip = np.array(tip, f32); d = tip - base; Lh = np.linalg.norm(d); d /= Lh
    u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(d, u)
    q = p - base; x = q @ d; a = q @ u; b = q @ v; rr = r * np.clip((Lh - x) / (Lh * .35), 0, 1)
    hx = np.maximum(np.abs(a), np.abs(a) * .5 + np.abs(b) * .866)
    return np.maximum(np.maximum(hx - rr, -x), x - Lh) * .8
if not AW:   # the Dormant form: sealed to the chest in a mound of ancient glacial ice, great crystals leaning out of it
    rng = np.random.default_rng(31)
    M.add('enc', lambda p: ell(p, (.2, -3.4, 0), (2.4, 3.6, 2.6)) + noise3(p, 1.3, 33) * .25, ICE, .4)
    for i in range(16):
        a = i / 16 * TAU + rng.uniform(-.15, .15); r0 = rng.uniform(.6, 1.6); c = (np.cos(a) * r0 + .2, -5.6, np.sin(a) * r0 * 1.1); h = rng.uniform(3.8, 6.0)
        t = (np.cos(a) * (r0 + rng.uniform(.6, 1.4)) + .2, -5.6 + h, np.sin(a) * (r0 + rng.uniform(.6, 1.4)) * 1.1)
        M.add(f'enc{i}', lambda p, c=c, t=t, r=rng.uniform(.45, .8): shard(p, c, t, r), ICE if i % 3 else DEEP, .15)
else:   # the Awakened form: great crystals rising round his feet
    rng = np.random.default_rng(32)
    for i in range(9):
        a = i / 9 * TAU + .5; r = rng.uniform(2.6, 3.4); L = rng.uniform(1.4, 2.8)
        M.add(f'fm{i}', lambda p, a=a, r=r, L=L: shard(p, (np.cos(a) * r, -5.8, np.sin(a) * r), (np.cos(a) * (r + .9), -5.8 + L * 1.3, np.sin(a) * (r + .9)), .38), ICE if i % 3 else GLOW)
M.bake(sys.argv[1], paint(M))
