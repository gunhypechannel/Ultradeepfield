# Ifryx, the Celestial Flame / the Infernal Sovereign (v897, remastered), after the owner's painting (tools/art_src/pn/ifx_f.webp):
# a colossal horned god hunched forward: plated chest and ribs, shoulders of layered blade armour bristling with spikes, heavy arms
# finned with blades, hands of long hooked claws, a fanged skull under a brow ridge, two vast horns curling out and forward, a crown of
# thorns, a ring of thorns behind, a burning core in its chest, a skirt of jagged plates.
# Infernal (argv[3] == 'f'): obsidian split with molten red-orange. Celestial: ivory-gold split with white-gold, the core a small sun.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
F = len(sys.argv) > 3 and sys.argv[3] == 'f'
M = Model((-2.9, -4.3, -4.4), (4.0, 7.0, 4.4), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
if F:
    BODY = mat((.03, .022, .02), .3, .6, e=(.05, .008, .002)); PLATE = mat((.05, .035, .03), .25, .7, e=(.04, .006, .001)); HORN = mat((.05, .035, .03), .3, .55)   # v958 obsidian, its lava drawn per pixel
    CORE = mat((1, .35, .1), .2, 0, e=(1.4, .3, .05)); GLOW = mat((1, .25, .05), .2, 0, e=(1.3, .18, .03))
else:
    BODY = mat((.17, .13, .08), .35, .55, e=(.04, .03, .01)); PLATE = mat((.3, .23, .11), .25, .85, e=(.03, .022, .008)); HORN = mat((.26, .2, .1), .3, .75)   # v958 ivory-gold, its fire drawn per pixel
    CORE = mat((1, .95, .8), .2, 0, e=(1.2, 1.0, .6)); GLOW = mat((1, .88, .5), .2, 0, e=(1.1, .85, .4))
# v966 as the painting stands: a hunched colossus, its shoulders a mountain of layered crescent plates higher than its head; the head low
# and thrust forward under a crown of great curving horns; the arms reaching for the viewer, the hands armoured, each with four huge hooked
# scythe talons; a burning orb set off-centre in its chest; ribs and plates everywhere; the ring of thorns behind
for s in (1, -1):  # legs: thick, plated, spiked at the knee
    tube(M, f'lg{s}', [(0, -.9, .8 * s), (.5, -2.0, 1.05 * s), (.1, -3.3, 1.15 * s)], .66, .44, BODY)
    M.add(f'kn{s}', lambda p, s=s: spike(p, (.65, -1.95, 1.05 * s), (1.45, -1.7, 1.2 * s), .24), HORN)
    M.add(f'ft{s}', lambda p, s=s: ell(p, (.4, -3.65, 1.15 * s), (.78, .27, .48)), BODY)
    for j in range(3): horn(M, f'tc{s}{j}', (1.0, -3.6, (.92 + j * .22) * s), (.28, -.04, 0), (0, -.25, 0), .1, HORN, 3)
for i in range(9):  # the skirt of jagged plates
    a = (i - 4) / 4 * 1.6; b = (np.cos(a) * .8 - .1, -.75, np.sin(a) * 1.25)
    M.add(f'sk{i}', lambda p, b=b, a=a: blade_d(p, b, (np.cos(a) * .35, -1, np.sin(a) * .5), 1.45, .34, .07, (np.cos(a), .2, np.sin(a)), -.1), PLATE)
M.add('hips', lambda p: ell(p, (0, -.75, 0), (.85, .55, 1.25)), BODY)
# the torso hunched: a deep chest leaning forward under a great hump of back and shoulder
M.add('torso', lambda p: smin(smin(hull(p, [(1.05, 0), (.75, 1.35), (-.75, 1.35), (-1.0, 0)], 1.5, -.6, .35), ell(p, (-.35, 1.55, 0), (1.05, 1.0, 1.65)), .35), ell(p, (.55, .9, 0), (.75, .8, 1.2)), .3), BODY)
# v969 the chest puffed out, as painted: two great pectoral masses thrust forward over a sternum ridge
M.add('chest', lambda p: smin(smin(ell(p, (1.0, 1.05, .52), (.62, .62, .6)), ell(p, (1.0, 1.05, -.52), (.62, .62, .6)), .2), blade_d(p, (1.5, .3, 0), (0, 1, 0), 1.3, .16, .14, (1, 0, 0), 0), .1), PLATE)
for j in range(5):  # ribs: crescent plates curving round its flanks
    for s in (1, -1): M.add(f'rb{s}{j}', lambda p, s=s, j=j: blade_d(p, (1.05, .35 - j * .22, .2 * s), (-.2, -.3, s), 1.35, .12, .05, (0, 1, 0), .4), PLATE)
M.add('core', lambda p: sphere(p, (1.55, .95, -.28), .4), CORE); M.add('coreR', lambda p: ring(p, (1.55, .95, -.28), 'x', .5, .09, .1), HORN)
for k in range(8): M.add(f'cs{k}', lambda p, k=k: spike(p, (1.58, .95 + np.sin(k * .785) * .5, -.28 + np.cos(k * .785) * .5), (1.85, .95 + np.sin(k * .785) * .82, -.28 + np.cos(k * .785) * .82), .07), GLOW)
for s in (1, -1):
    for j in range(5):  # the shoulders: a mountain of layered crescent plates, each arching out and down, higher than the head
        M.add(f'pd{s}{j}', lambda p, s=s, j=j: blade_d(p, (-.25 + j * .16, 2.95 - j * .3, (.85 + j * .22) * s), (.08, .3 - j * .1, s), 2.3 - j * .15, .8 - j * .08, .14, (0, 1, .3 * s), .75), PLATE if j % 2 else BODY)
    M.add(f'pm{s}', lambda p, s=s: ell(p, (-.1, 2.3, 1.6 * s), (.95, .8, .9)), BODY)   # the shoulder's mass, towering over the head
    M.add(f'tp{s}', lambda p, s=s: rcone(p, (.1, 1.75, .35 * s), (-.1, 2.45, 1.25 * s), .45, .6), BODY)   # v969 the trapezius: the head sinks between these
    for j in range(4):
        M.add(f'ps{s}{j}', lambda p, s=s, j=j: spike(p, (-.3 + j * .22, 2.9 - j * .22, (1.25 + j * .22) * s), (-.85 + j * .2, 4.1 - j * .28, (1.9 + j * .38) * s), .2), HORN)
    # v969 the arms, with anatomy (ifx_arm.py): shoulder joint under the plates, the upper arm down and a little forward with biceps and triceps,
    # a bent, spiked elbow, the forearm heavy at the elbow narrowing to the wrist as it reaches for the fleet, armour plates down its outside
    import ifx_arm as A
    Sh, El, Wr, fw, sd, uu = A.arm(s)
    M.add(f'ar{s}0', lambda p, Sh=tuple(Sh), El=tuple(El), sd=sd, Sv=Sh, Ev=El: smin(smin(rcone(p, Sh, El, .6, .45), ell(p, tuple(Sv + (Ev - Sv) * .42 + np.array((.32, 0, 0))), (.32, .5, .34)), .15), ell(p, tuple(Sv + (Ev - Sv) * .45 - np.array((.3, 0, 0))), (.3, .55, .33)), .15), BODY)
    M.add(f'ar{s}1', lambda p, El=tuple(El), Wr=tuple(Wr), Ev=El, fw=fw: smin(rcone(p, El, Wr, .52, .34), ell(p, tuple(Ev + fw * .45), (.42, .38, .4)), .2), BODY)
    M.add(f'af{s}0', lambda p, El=tuple(El), fw=fw: spike(p, El, tuple(El - fw * .9 + np.array((0, .25, 0))), .22), HORN)          # the elbow spike, behind
    for j in range(1, 3):
        a0 = Sh + (El - Sh) * (.2 + j * .3)
        M.add(f'af{s}{j}', lambda p, a0=tuple(a0 + sd * .45), d=tuple((El - Sh) / np.linalg.norm(El - Sh) + sd * .25), sd=tuple(sd): blade_d(p, a0, d, .95, .32, .07, sd, .15), PLATE)   # plates down the outer arm
    # the hand: an armoured gauntlet, knuckle plates, four thick jointed fingers curled to grasp, each with a great hooked talon, a thumb;
    # fire showing in every joint
    Fg = A.fingers(s); Wv = Wr
    M.add(f'hd{s}', lambda p, Wv=Wv, fw=fw: smin(rcone(p, tuple(Wv), tuple(A.grow(Wv, Wv + fw * .45)), .27 * A.HS, .31 * A.HS), sphere(p, tuple(Wv), .34), .12), BODY)
    M.add(f'hdk{s}', lambda p, Fg=Fg, fw=fw, uu=uu: np.minimum.reduce([blade_d(p, tuple(F[0] - fw * .4 + uu * .15), tuple(fw), .45, .12, .06, tuple(uu), 0) for F in Fg]), PLATE)
    for j, F in enumerate(Fg):
        R = [.13, .12, .105, .09]
        for k in range(3): M.add(f'cl{s}{j}{k}', lambda p, a=tuple(F[k]), b2=tuple(F[k + 1]), r0=R[k] * A.HS, r1=R[k + 1] * A.HS: rcone(p, a, b2, r0, r1), BODY)
        T = A.talon(s, F[3]); M.add(f'cl{s}{j}3', lambda p, T=[tuple(t) for t in T]: tube_d(p, T, .095 * A.HS, .008), HORN)
        M.add(f'cl{s}{j}9', lambda p, J=[tuple(F[1]), tuple(F[2]), tuple(F[3])]: np.minimum.reduce([sphere(p, c, .075 * A.HS) for c in J]), GLOW)   # fire in the joints
    M.add(f'hdt{s}', lambda p, T=[tuple(t) for t in A.thumb(s)]: tube_d(p, T, .15 * A.HS, .015), HORN)
rng = np.random.default_rng(17)
def studs(nm, pts, r, n, L=.18, mat_=None):
    P = np.array(pts, float)
    for i in range(n):
        t = rng.uniform(0, len(P) - 1.001); j = int(t); c = P[j] + (P[j + 1] - P[j]) * (t - j); a = rng.uniform(0, 2 * np.pi); d = np.array((np.cos(a) * .6 + .2, np.sin(a) * .8 + .3, np.sin(a * 1.7)))
        d /= np.linalg.norm(d); M.add(f'{nm}{i}', lambda p, b=tuple(c + d * r * .8), t2=tuple(c + d * (r + L)): spike(p, b, t2, .06), mat_ or HORN)
for s in (1, -1):
    import ifx_arm as A; _S, _E, _W = A.arm(s)[:3]; studs(f'ar{s}9', [tuple(_S), tuple(_E), tuple(_W)], .5, 9)
    studs(f'lg{s}9', [(0, -.9, .8 * s), (.5, -2.0, 1.05 * s), (.1, -3.3, 1.15 * s)], .6, 7)
studs('bk', [(-.9, 2.2, 0), (-1.1, .8, 0), (-.7, -.6, 0)], .7, 16, .35)
# v969 the head, as painted: a long demon skull sunk between the shoulders, a heavy brow over slanted burning eyes, a long muzzle, jaws
# open on fangs with fire inside; the great horns sweeping out and up and curving in at the tips, a crown of curved horns between them,
# a second pair sweeping back from the temples
HEAD0 = len(M.parts)
M.add('neck', lambda p: rcone(p, (0, 1.3, 0), (.75, 1.25, 0), .6, .45), BODY)
M.add('head', lambda p: smin(smin(ell(p, (1.0, 1.35, 0), (.6, .5, .48)), ell(p, (1.5, 1.12, 0), (.42, .3, .32)), .15), np.minimum(ell(p, (1.2, 1.2, .38), (.3, .2, .16)), ell(p, (1.2, 1.2, -.38), (.3, .2, .16))), .1), BODY)   # skull, muzzle, cheekbones
M.add('jaw', lambda p: smin(ell(p, (1.42, .82, 0), (.45, .17, .3)), ell(p, (1.05, .92, 0), (.3, .2, .34)), .1), BODY)
M.add('mo', lambda p: ell(p, (1.48, .98, 0), (.36, .08, .2)), GLOW)                    # fire in its mouth
for j in range(5):
    for s in (1, -1):
        M.add(f'fg{s}{j}', lambda p, s=s, j=j: spike(p, (1.42 + j * .09, 1.0, (.24 - j * .04) * s), (1.45 + j * .09, .8, (.24 - j * .04) * s), .045), HORN)      # upper fangs
        M.add(f'fg{s}{j + 5}', lambda p, s=s, j=j: spike(p, (1.42 + j * .09, .88, (.22 - j * .04) * s), (1.44 + j * .09, 1.03, (.22 - j * .04) * s), .04), HORN)  # lower fangs
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: blade_d(p, (1.48, 1.52, .04 * s), (-.25, .25, s), .7, .18, .09, (.3, 1, 0), -.15), HORN)     # the heavy brow, swept up and back
    M.add(f'ey{s}', lambda p, s=s: blade_d(p, (1.5, 1.38, .1 * s), (-.3, .14, s), .32, .055, .04, (1, 0, 0), 0), GLOW)            # slanted burning eyes
    horn(M, f'hn{s}', (.85, 1.7, .42 * s), (-.08, .28, .5 * s), (.06, .45, -.25 * s), .3, HORN, 9)     # the great horns: out, up, curving in
    horn(M, f'h2{s}', (.8, 1.45, .48 * s), (-.38, .06, .25 * s), (-.3, -.22, .05 * s), .16, HORN, 6)   # back from the temples
for i in range(9):  # the crown of curved horns between the great ones
    z = (i - 4) * .1; M.add(f'cn{i}', (lambda z, i: (lambda p: tube_d(p, [tuple(q) for q in (lambda b: [b + np.array(v) for v in ((0, 0, 0), (-.04, .3, z * .6), (-.14, .55, z * 1.1), (-.3, .72 - abs(i - 4) * .04, z * 1.4))])(np.array((.9, 1.75, z)))], .085, .01)))(z, i), GLOW if i % 2 else HORN)
HC, HOFF, HK = np.array((.8, 1.3, 0), f32), np.array((.35, .45, 0), f32), 1.35   # the head raised, forward and grown so its face and horns read
for i in range(HEAD0, len(M.parts)):
    nm, fn, mt, kk = M.parts[i]; M.parts[i] = (nm, (lambda fn: lambda p: fn(HC + (p - HC - HOFF) / HK) * HK)(fn), mt, kk)
M.add('ring', lambda p: np.maximum(ring(p, (-1.7, 2.1, 0), 'x', 3.0, .13, .2), -p[..., 1] + .4), HORN)
for i in range(13):
    a = .1 + i * .24; c = (-1.7, 2.1 + np.sin(a) * 3.0, np.cos(a) * 3.0)
    M.add(f'rt{i}', lambda p, c=c, a=a: spike(p, c, (c[0], c[1] + np.sin(a) * 1.1, c[2] + np.cos(a) * 1.1), .15), GLOW if i % 3 == 0 else HORN)
M.bake(sys.argv[1], paint(M))
