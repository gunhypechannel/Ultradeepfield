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
ICE = mat((.11, .25, .56), .1, .2, e=(.012 * k, .05 * k, .13 * k), v=(.3 * k, .65 * k, 1.0 * k))   # v1093 the painting's deep saturated blue; ICE['x'] = (.07, 2.4, 3)       # the pale crystal of his armour
DEEP = mat((.02, .05, .15), .18, .3, e=(.006, .02, .06), v=(.22 * k, .55 * k, 1.0 * k)); DEEP['x'] = (.06, 2.0, 5)                  # the dark blue ice beneath
FROST = mat((.55, .66, .78), .4, .05); FROST['x'] = (.03, 4.0, 9)                                                                      # rime, the beard, the frost
GLOW = mat((.7, .9, 1), .2, 0, e=(.55 * k, 1.0 * k, 1.5 * k))
def shard(p, base, tip, r):   # a crystal: a six-sided prism rising to a point
    base = np.array(base, f32); tip = np.array(tip, f32); d = tip - base; Lh = np.linalg.norm(d); d /= Lh
    u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(d, u)
    q = p - base; x = q @ d; a = q @ u; b = q @ v; rr = r * np.clip((Lh - x) / (Lh * .35), 0, 1)
    hx = np.maximum(np.abs(a), np.abs(a) * .5 + np.abs(b) * .866)
    return np.maximum(np.maximum(hx - rr, -x), x - Lh) * .8
_add0 = M.add
def nz3(P, s, seed):   # three octaves only: broad facets and cracks, no fine grain (it would not survive simplifying, and costs the phone)
    rng = np.random.default_rng(seed); out = 0
    for o in range(3):
        dv = rng.normal(size=3); dv /= np.linalg.norm(dv); ph = rng.uniform(0, 6.28); out = out + np.sin((P @ dv.astype(f32)) * s * (1.9 ** o) + ph) / (1.7 ** o)
    return out * .45
def _xadd(name, f, mat_, k=0):   # v1025 the remaster: every ice surface is cracked into facets and plates, like the painting's crystal
    x = mat_.get('x')
    if x:
        amp, sc, sd = x; f = (lambda f, amp=amp, sc=sc, sd=sd: lambda p: f(p) - amp * np.abs(nz3(p, sc, sd)))(f)
    return _add0(name, f, mat_, k)
M.add = _xadd
CORE = mat((.85, .95, 1), .15, 0, e=(.9 * k, 1.3 * k, 1.8 * k) if AW else (.3, .6, .95))   # dim in his sleep, never out
for s in (1, -1):  # legs: thick columns of ice, mostly under the robe
    Hp, Kn, An = B.leg(s)
    tube(M, f'lg{s}', [tuple(Hp), tuple(Kn), tuple(An)], .62, .45, DEEP)
    M.add(f'kn{s}', lambda p, Kn=tuple(Kn): spike(p, Kn, (Kn[0] + .75, Kn[1] + .25, Kn[2]), .2), ICE)
    M.add(f'ft{s}', lambda p, An=tuple(An): ell(p, (An[0] + .3, An[1] - .3, An[2]), (.8, .3, .5)), DEEP)
for i in range(11):  # the robe: long shards of ice from the waist to the ground, front and sides
    a = (i - 5) / 5 * 1.75; b = (np.cos(a) * .85, -.6, np.sin(a) * 1.25)
    M.add(f'rb{i}', lambda p, b=b, a=a: blade_d(p, b, (np.cos(a) * .25, -1, np.sin(a) * .32), 4.9, .55, .1, (np.cos(a), .15, np.sin(a)), -.04), ICE if i % 2 else DEEP)
M.add('hips', lambda p: ell(p, (0, -.6, 0), (.95, .7, 1.3)), DEEP)
M.add('robe', lambda p: rcone(p, (0, -.4, 0), (.15, -5.5, 0), 1.15, 2.0), DEEP)   # the robe's body, so the shards hang over ice, not air
# the torso: a deep, upright chest and a broad back
M.add('torso', lambda p: smin(smin(ell(p, (0, 1.35, 0), (1.25, 1.7, 1.75)), ell(p, (.25, .2, 0), (.95, .95, 1.25)), .4), ell(p, (-.35, 2.4, 0), (.9, .8, 2.0)), .5), DEEP)
M.add('chest', lambda p: smin(box(p, (.78, 1.9, .6), (.32, .62, .62), .12, rot('y', -.38).astype(f32)), box(p, (.78, 1.9, -.6), (.32, .62, .62), .12, rot('y', .38).astype(f32)), .12), ICE)
for j in range(4):   # ribs of crystal plate down his flanks
    for s in (1, -1): M.add(f'rbs{s}{j}', lambda p, s=s, j=j: blade_d(p, (.8, 1.1 - j * .32, .45 * s), (-.25, -.25, s), 1.25, .15, .06, (0, 1, 0), .3), ICE)
M.add('core', lambda p: shard(p, (1.08, 1.38, 0), (1.16, 2.05, 0), .27), CORE)
M.add('coreH', lambda p: ring(p, (1.05, 1.7, 0), 'x', .42, .05, .06), GLOW)   # its halo
for r_ in range(3):   # the stomach: rows of plated ice, narrowing to the waist
    for z_ in (1, -1): M.add(f'ab{r_}{z_}', lambda p, r_=r_, z_=z_: box(p, (1.0 - r_ * .06, .98 - r_ * .36, .26 * z_), (.14, .15, .23 - r_ * .02), .06, rot('y', -.25 * z_).astype(f32)), ICE)
M.add('belt', lambda p: ring(p, (.05, .12, 0), 'y', 1.12, .16, .14), ICE)
for s in (1, -1):
    for j in range(5):   # the shoulders: layered crystal plates arching out and down
        M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.25 + j * .17, 3.15 - j * .26, (1.05 + j * .24) * s), (.05, .25 - j * .1, s), 2.6 - j * .15, .98 - j * .09, .16, (0, 1, .3 * s), .6), ICE if j % 2 == 0 else DEEP)
    M.add(f'pm{s}', lambda p, s=s: ell(p, (-.05, 2.6, 2.0 * s), (.95, .85, .95)), DEEP)
    rs = np.random.default_rng(40 + s)
    for j in range(9):   # crystals rising from the shoulders, a jagged cluster as painted
        b0 = (-.55 + rs.uniform(0, .9), 3.05 + rs.uniform(-.2, .25), (1.35 + rs.uniform(0, 1.1)) * s); L = rs.uniform(1.0, 2.4) * (1.25 if j < 3 else 1)
        dv = np.array((rs.uniform(-.5, .15), 1.0, s * rs.uniform(.15, .8))); dv /= np.linalg.norm(dv); t0 = tuple(np.array(b0) + dv * L)
        M.add(f'ps{s}{j}', lambda p, b0=b0, t0=t0, r=rs.uniform(.16, .3): shard(p, b0, t0, r), ICE if j % 3 else GLOW if AW else ICE)
    S, E, W = B.arm(s)
    fw = np.array((1.0, .15, 0)); out = np.array((0, .2, s * 1.0))   # forward, and out from the body
    M.add(f'ar{s}0', lambda p, S=tuple(S), E=tuple(E): smin(smin(rcone(p, S, E, .74, .56), ell(p, tuple(np.array(S) + out * .35 + np.array((0, .1, 0))), (.82, .66, .78)), .2),   # the deltoid, a great rounded cap
        ell(p, tuple(np.array(S) + (np.array(E) - S) * .45 + fw * .28), (.52, .66, .5)), .18), DEEP)   # the biceps swelling forward
    M.add(f'ar{s}1', lambda p, E=tuple(E), W=tuple(W): smin(rcone(p, E, W, .6, .4), ell(p, tuple(np.array(E) + (np.array(W) - E) * .28), (.56, .5, .56)), .2), DEEP)   # the forearm, heavy below the elbow
    M.add(f'af{s}0', lambda p, E=tuple(E), W=tuple(W): np.minimum(np.minimum(blade_d(p, tuple(np.array(E) + (np.array(W) - E) * .08 + np.array((-.05, .42, 0))), tuple(np.array(W) - E), 1.0, .4, .09, (0, 1, 0), .08), blade_d(p, tuple(np.array(E) + (np.array(W) - E) * .38 + np.array((-.05, .36, 0))), tuple(np.array(W) - E), .9, .36, .08, (0, 1, 0), .08)), blade_d(p, tuple(np.array(E) + (np.array(W) - E) * .66 + np.array((-.05, .3, 0))), tuple(np.array(W) - E), .75, .3, .07, (0, 1, 0), .08)), ICE)   # the vambrace: three overlapping plates of ice
    M.add(f'af{s}1', lambda p, E=tuple(E), S=tuple(S): blade_d(p, tuple(np.array(S) + (np.array(E) - S) * .35 + np.array((-.2, 0, 0))), (-.2, -1, 0), 1.0, .28, .06, (-1, 0, 0), .1), ICE)
    M.add(f'el{s}', lambda p, E=tuple(E): spike(p, E, (E[0] - .9, E[1] - .1, E[2] + .25 * np.sign(E[2])), .26), ICE)
    rf = np.random.default_rng(50 + s)
    for j in range(5):   # shards along the forearm
        t = .2 + j * .15; b0 = np.array(E) + (np.array(W) - E) * t; o = np.array((-.35, .55, .35 * s)) + rf.uniform(-.2, .2, 3); o /= np.linalg.norm(o)
        M.add(f'fs{s}{j}', lambda p, b0=tuple(b0 + o * .3), t0=tuple(b0 + o * rf.uniform(.6, 1.1)): shard(p, b0, t0, .12), ICE)
    W0, f, sd, u = B.hand_frame(s)
    M.add(f'hd{s}', lambda p, W0=tuple(W0), f=f: smin(rcone(p, W0, tuple(np.array(W0) + f * .62), .4, .5), sphere(p, W0, .44), .1), DEEP)
    for j, F in enumerate(B.fingers(s)):
        R = [.15, .14, .12, .1]
        for q in range(3): M.add(f'cl{s}{j}{q}', lambda p, a=tuple(F[q]), b2=tuple(F[q + 1]), r0=R[q], r1=R[q + 1]: rcone(p, a, b2, r0, r1), ICE if q == 2 else DEEP)
        M.add(f'cl{s}{j}9', lambda p, F3=tuple(F[3]), F2=tuple(F[2]): spike(p, F3, tuple(np.array(F3) + (np.array(F3) - F2) * .7), .07), ICE)   # an icicle claw
    T = B.thumb(s); M.add(f'hdt{s}', lambda p, T=[tuple(t) for t in T]: tube_d(p, T, .13, .06), DEEP)
M.add('orb', lambda p: sphere(p, tuple(B.ORB), .62 if AW else .26), GLOW)   # the sphere of energy on his palm
for q in range(6): M.add(f'ob{q}', lambda p, q=q: spike(p, tuple(B.ORB), tuple(B.ORB + np.array((np.cos(q * 1.05) * .5, .75 + .15 * (q % 2), np.sin(q * 1.05) * .5)) * (1 if AW else .5)), .06), GLOW)
# the back: great jagged crystals, and the cloak of crystal falling behind him to the ground
rb = np.random.default_rng(61)
for i in range(13):
    z = (i - 6) * .36; h = 3.6 - abs(i - 6) * .4 + rb.uniform(-.4, .4)
    M.add(f'bk{i}', lambda p, z=z, h=h, i=i: shard(p, (-.85, 2.1, z), (-1.9 - abs(z) * .25, 2.1 + h, z * 1.55), .34 - abs(i - 6) * .02), ICE if i % 2 else DEEP)
for i in range(7):
    z = (i - 3) * .62
    M.add(f'ck{i}', lambda p, z=z: blade_d(p, (-.95, 2.6, z * .55), (-.22, -1, z * .09), 8.0, .5, .08, (-1, 0, z * .2), -.03), DEEP if i % 2 else ICE)
# the head: an ancient face, a heavy brow over burning eyes, a long icicle beard, a crown of ice
H = B.HEAD
M.add('neck', lambda p: rcone(p, tuple(B.NECK - np.array((0, .6, 0))), tuple(B.NECK + np.array((.1, .4, 0))), .52, .4), DEEP)
HEAD0 = len(M.parts)
M.add('head', lambda p: smin(smin(smin(ell(p, tuple(H), (.55, .62, .52)), ell(p, tuple(H + np.array((.3, -.12, 0))), (.4, .44, .42)), .15), box(p, tuple(H + np.array((.34, -.3, 0))), (.14, .26, .27), .08), .1), ell(p, tuple(H + np.array((.42, -.62, 0))), (.22, .42, .36)), .15), ICE)
M.add('nose', lambda p: smin(rcone(p, tuple(H + np.array((.55, .14, 0))), tuple(H + np.array((.8, -.2, 0))), .1, .07), ell(p, tuple(H + np.array((.7, -.22, 0))), (.1, .08, .13)), .05), ICE)
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: blade_d(p, tuple(H + np.array((.68, .22, .02 * s))), (-.25, .55, s), .8, .22, .13, (.4, 1, 0), -.15), ICE)
    M.add(f'ey{s}', lambda p, s=s: ell(p, tuple(H + np.array((.56, .07, .2 * s))), (.07, .05, .12)), GLOW)
    M.add(f'cb{s}', lambda p, s=s: shard(p, tuple(H + np.array((.74, -.24, .05 * s))), tuple(H + np.array((.62, -.62, .38 * s))), .075), FROST)   # the moustache
    M.add(f'cb{s}', lambda p, s=s: blade_d(p, tuple(H + np.array((.55, -.08, .12 * s))), (-.35, .1, s), .5, .16, .1, (.6, .2, 0), 0), ICE)   # cheekbones, sharp as ice
for i in range(10):   # the icicle beard
    z = (i - 4.5) * .085; L = 1.2 - abs(i - 4.5) * .11
    M.add(f'bd{i}', lambda p, z=z, L=L: shard(p, tuple(H + np.array((.45, -.45, z * 1.3))), tuple(H + np.array((.58 - abs(z) * .5, -.45 - L, z * 1.6))), .1), FROST)
nc = 15 if AW else 11; ch = 1.0 if AW else .6; rcn = np.random.default_rng(71)
for i in range(nc):   # the crown: jagged shards of ice fanning up and out, uneven as painted
    a = (i - (nc - 1) / 2) / ((nc - 1) / 2) * 1.35; L = (1.7 - abs(a) * .5) * ch * rcn.uniform(.7, 1.15)
    M.add(f'cn{i}', lambda p, a=a, L=L: shard(p, tuple(H + np.array((.05, .4, np.sin(a) * .35))), tuple(H + np.array((-.15 - abs(a) * .25, .4 + np.cos(a) * L, np.sin(a) * (.35 + L * .75)))), .13), ICE if i % 3 else GLOW if AW else ICE)
for i in range(9):   # the mane: shards sweeping back from the crown over the nape
    a = (i - 4) / 4 * .9; L = (1.3 - abs(a) * .3) * ch * rcn.uniform(.8, 1.1)
    M.add(f'cn{nc + i}', lambda p, a=a, L=L: shard(p, tuple(H + np.array((-.3, .15 - abs(a) * .1, np.sin(a) * .35))), tuple(H + np.array((-.4 - L * .85, .15 + L * .55, np.sin(a) * (.4 + L * .5)))), .14), ICE if i % 2 else DEEP)
M.add('cnb', lambda p: ring(p, tuple(H + np.array((0, .42, 0))), 'y', .42, .08, .08), ICE)
HC = B.NECK.astype(f32); HK = 1.35   # the head grown about the neck: a king's head, as painted
for i in range(HEAD0, len(M.parts)):
    nm, fn, mt, kk = M.parts[i]; M.parts[i] = (nm, (lambda fn: lambda p: fn(HC + (p - HC) / HK) * HK)(fn), mt, kk)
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
M.bake(sys.argv[1], B.paint_niv(M))
