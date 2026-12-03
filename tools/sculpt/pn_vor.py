# Vorakh, the Iron Sovereign (v1004), after the owner's painting (tools/art_src/pn/new/vorakh.webp): a floating biomechanical war machine,
# square and symmetrical: a stern human face under an orange visor band, set in a black frame with antennae; two great energy-canister
# towers on the shoulders, lit with vertical yellow slits; a round reactor in the chest behind two armour plates (they open for his
# overdrive); caged assemblies either side of the chest; arms hanging straight down, the forearms armoured yellow with lit canisters, the
# fists huge blocks of machinery; below the chest no legs, a long pointed hull. Black, gunmetal and industrial yellow. No ice anywhere.
# argv[3]: 'd' the Dormant form (his light all but out), 'a' the Awakened.
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
import vor_body as B
AW = not (len(sys.argv) > 3 and sys.argv[3] == 'd')
M = Model((-2.4, -5.9, -4.9), (2.6, 6.2, 4.9), float(sys.argv[2]) if len(sys.argv) > 2 else .04)
k = 1.0 if AW else .18
GUN = mat((.1, .1, .11), .35, .85, a=(.5, .03))        # gunmetal, in plates
BLK = mat((.035, .035, .04), .45, .7)                    # black machinery
YEL = mat((.55, .4, .05), .4, .55, a=(.45, .025))        # industrial yellow armour
CHR = mat((.35, .35, .36), .2, .95)                      # bare steel: pistons, rings
LIT = mat((1, .78, .2) if AW else (.16, .12, .05), .2, 0, e=(1.15 * k, .75 * k, .14 * k))     # the yellow light
VIS = mat((1, .45, .1), .25, .1, e=(1.5 * max(k, .42), .5 * max(k, .42), .06))   # the visor never quite goes out
SKIN = mat((.5, .34, .27), .6, 0)
RED = mat((.6, .05, .03), .3, .2, e=(.5 * k, .02, 0))
# the hull: a long pointed keel below the chest
M.add('hull', lambda p: smin(rcone(p, (.15, -.4, 0), (.45, -5.4, 0), 1.25, .06), box(p, (0, -.3, 0), (.95, .5, 1.35), .15), .3), BLK)
for j in range(6):
    for s in (1, -1): M.add(f'hp{s}{j}', lambda p, s=s, j=j: blade_d(p, (.6 + j * .03, -.6 - j * .75, (1.05 - j * .17) * s), (.05, -1, -s * .2), 1.0, .32 - j * .04, .07, (1, 0, s * .4), 0), GUN)
for j in range(5): M.add(f'hl{j}', lambda p, j=j: box(p, (1.05 - j * .08 + j * .02, -1.0 - j * .78, 0), (.06, .22, .05), .02), LIT)
# the torso: a square armoured chest
M.add('torso', lambda p: box(p, (0, 1.25, 0), (1.0, 1.35, 1.25), .2), GUN)
M.add('back', lambda p: box(p, (-.7, 1.6, 0), (.55, 1.3, 1.0), .15), BLK)
for s in (1, -1):
    M.add(f'cp{s}', lambda p, s=s: box(p, (1.12, 1.3, .62 * s), (.14, .95, .55), .06, rot('y', -.18 * s)), GUN)      # the chest plates (they open)
    M.add(f'cy{s}', lambda p, s=s: blade_d(p, (1.15, 2.1, .55 * s), (0, -.3, s * .2), .7, .18, .05, (1, 0, 0), 0), LIT)   # the lit chevrons above the reactor
    M.add(f'cy{s}b', lambda p, s=s: blade_d(p, (1.15, .55, .55 * s), (0, .25, s * .3), .55, .14, .05, (1, 0, 0), 0), LIT)
M.add('rx', lambda p: cyl(p, (1.2, 1.3, 0), 'x', .62, .14, .05), BLK)            # the reactor
M.add('rxr', lambda p: ring(p, (1.32, 1.3, 0), 'x', .55, .07, .07), CHR)
for q in range(8): M.add(f'rxs{q}', lambda p, q=q: box(p, (1.34, 1.3 + np.sin(q * .785) * .38, np.cos(q * .785) * .38), (.04, .05, .14), .02, rot('x', q * .785)), CHR)
M.add('rxc', lambda p: sphere(p, (1.33, 1.3, 0), .2), LIT)
M.add('rxk', lambda p: ring(p, (1.36, 1.3, 0), 'x', .27, .04, .03), RED)
M.add('keel', lambda p: blade_d(p, (1.15, .2, 0), (.05, -1, 0), 2.2, .3, .1, (1, 0, 0), 0), GUN)   # the plate down the front of the hull
# the side cages either side of the chest: ribbed drums with light inside
for s in (1, -1):
    c = (.35, .75, 1.75 * s)
    M.add(f'cg{s}', lambda p, c=c: np.maximum(cyl(p, c, 'y', .62, .75, .05), -cyl(p, c, 'y', .5, .8)), BLK)
    for j in range(6): M.add(f'cgr{s}{j}', lambda p, c=c, j=j: ring(p, (c[0], c[1] - .6 + j * .24, c[2]), 'y', .64, .03, .05), CHR)
    M.add(f'cgl{s}', lambda p, c=c: cyl(p, c, 'y', .3, .65), LIT)
# the shoulders: yellow blocks, and on them the canister towers lit with slits
for s in (1, -1):
    M.add(f'sh{s}', lambda p, s=s: box(p, (0, 2.45, 2.1 * s), (.75, .55, .75), .12), YEL)
    M.add(f'shb{s}', lambda p, s=s: box(p, (0, 2.95, 2.1 * s), (.6, .1, .6), .05), BLK)
    tc = (0, 3.75, 2.15 * s)
    M.add(f'tw{s}', lambda p, tc=tc: cyl(p, tc, 'y', .72, .72, .1), BLK)
    for q in range(9):
        a = (q - 4) * .3
        M.add(f'tws{s}{q}', lambda p, tc=tc, a=a: box(p, (tc[0] + np.cos(a) * .7, tc[1], tc[2] + np.sin(a) * .7), (.05, .55, .07), .02, rot('y', -a)), LIT)
    M.add(f'twc{s}', lambda p, tc=tc: smin(cyl(p, (tc[0], tc[1] + .82, tc[2]), 'y', .7, .12, .05), ell(p, (tc[0], tc[1] + .9, tc[2]), (.5, .3, .5)), .1), GUN)
    M.add(f'twl{s}', lambda p, tc=tc: sphere(p, (tc[0] + .15, tc[1] + 1.12, tc[2]), .16), LIT)
    M.add(f'twr{s}', lambda p, tc=tc: ring(p, (tc[0], tc[1] - .78, tc[2]), 'y', .74, .06, .06), CHR)
    M.add(f'twa{s}', lambda p, tc=tc, s=s: spike(p, (tc[0], tc[1] + .9, tc[2] + .45 * s), (tc[0] - .2, tc[1] + 1.9, tc[2] + .9 * s), .07), CHR)
    M.add(f'twp{s}', lambda p, tc=tc, s=s: spike(p, (tc[0] + .3, tc[1] + .6, tc[2] - .55 * s), (tc[0] + .4, tc[1] + 1.35, tc[2] - .9 * s), .05), CHR)
    M.add(f'tlr{s}', lambda p, s=s: sphere(p, (.62, 2.25, 2.1 * s), .1), RED)
# the arms: shoulder joint, an upper arm of plates and pistons, a geared elbow, the yellow forearm with its lit canister, the fist
for s in (1, -1):
    S, E, W, Fc = B.arm(s)
    M.add(f'ua{s}', lambda p, S=tuple(S), E=tuple(E): box(p, tuple((np.array(S) + E) / 2), (.5, (S[1] - E[1]) / 2, .5), .1), GUN)
    M.add(f'up{s}', lambda p, S=tuple(S), E=tuple(E), s=s: cap(p, (S[0] + .45, S[1] - .3, S[2] - .35 * s), (E[0] + .45, E[1] + .3, E[2] - .35 * s), .09), CHR)   # the piston
    M.add(f'sj{s}', lambda p, S=tuple(S): cyl(p, S, 'z', .48, .5, .08), BLK)
    M.add(f'el{s}', lambda p, E=tuple(E): cyl(p, E, 'z', .45, .58, .08), BLK)
    M.add(f'elg{s}', lambda p, E=tuple(E): ring(p, E, 'z', .42, .5, .06), CHR)
    M.add(f'fa{s}', lambda p, E=tuple(E), W=tuple(W): box(p, tuple((np.array(E) + W) / 2), (.62, (E[1] - W[1]) / 2 - .1, .6), .1), YEL)
    for q in range(5): M.add(f'fl{s}{q}', lambda p, E=tuple(E), W=tuple(W), q=q: box(p, (E[0] + .64, (E[1] + W[1]) / 2, E[2] + (q - 2) * .2), (.04, (E[1] - W[1]) / 2 - .3, .055), .02), LIT)
    M.add(f'fb{s}', lambda p, E=tuple(E), W=tuple(W), s=s: box(p, ((E[0] + W[0]) / 2, (E[1] + W[1]) / 2, E[2] + .66 * s), (.5, (E[1] - W[1]) / 2 - .2, .08), .03), BLK)
    M.add(f'fs{s}', lambda p, E=tuple(E), W=tuple(W), s=s: cyl(p, (E[0] - .2, (E[1] + W[1]) / 2, E[2] + .55 * s), 'y', .28, .7, .05), BLK)   # the hydraulic drum
    M.add(f'wr{s}', lambda p, W=tuple(W): cyl(p, W, 'y', .5, .18, .05), CHR)
    M.add(f'fi{s}', lambda p, Fc=tuple(Fc): box(p, Fc, (.62, .62, .62), .14), BLK)
    for q in range(4): M.add(f'kn{s}{q}', lambda p, Fc=tuple(Fc), q=q: cyl(p, (Fc[0] + .55, Fc[1] - .35, Fc[2] + (q - 1.5) * .3), 'x', .14, .18, .04), GUN)
    for q in range(3): M.add(f'fg{s}{q}', lambda p, Fc=tuple(Fc), q=q: box(p, (Fc[0] + .3, Fc[1] - .62, Fc[2] + (q - 1) * .38), (.28, .12, .15), .04), CHR)
    M.add(f'fy{s}', lambda p, Fc=tuple(Fc), s=s: box(p, (Fc[0], Fc[1] + .2, Fc[2] + .64 * s), (.42, .3, .05), .02), YEL)
    M.add(f'fr{s}', lambda p, Fc=tuple(Fc), s=s: sphere(p, (Fc[0] + .5, Fc[1] + .32, Fc[2] + .5 * s), .07), RED)
# the head: a human face, stern, set in a black machine frame; the orange visor band across the forehead
HD = B.HEAD
HEAD0 = len(M.parts)
M.add('frame', lambda p: np.maximum(box(p, (HD[0] - .25, HD[1] + .05, 0), (.45, .75, .78), .12), -box(p, (HD[0] + .4, HD[1] - .05, 0), (.5, .6, .52))), BLK)
M.add('face', lambda p: smin(ell(p, tuple(HD), (.42, .56, .43)), ell(p, (HD[0] + .1, HD[1] - .38, 0), (.32, .22, .3)), .12), SKIN)   # skull, jaw
M.add('nose', lambda p: smin(rcone(p, (HD[0] + .38, HD[1] + .08, 0), (HD[0] + .5, HD[1] - .14, 0), .055, .085), sphere(p, (HD[0] + .48, HD[1] - .15, 0), .08), .04), SKIN)
for s in (1, -1):
    M.add(f'brw{s}', lambda p, s=s: ell(p, (HD[0] + .36, HD[1] + .14, .16 * s), (.07, .045, .14)), SKIN)
    M.add(f'ey{s}', lambda p, s=s: ell(p, (HD[0] + .37, HD[1] + .06, .16 * s), (.03, .03, .07)), mat((1, .8, .3), .2, 0, e=(1.2 * max(k, .3), .7 * max(k, .3), .15)))
    M.add(f'ck{s}', lambda p, s=s: ell(p, (HD[0] + .28, HD[1] - .12, .26 * s), (.12, .12, .1)), SKIN)
    M.add(f'ear{s}', lambda p, s=s: cyl(p, (HD[0] - .05, HD[1] + .05, .5 * s), 'z', .22, .1, .03), GUN)   # the ear sockets: machinery
M.add('mouth', lambda p: ell(p, (HD[0] + .41, HD[1] - .32, 0), (.02, .015, .12)), BLK)
M.add('hair', lambda p: np.maximum(ell(p, (HD[0] - .05, HD[1] + .35, 0), (.46, .36, .45)), -(p[..., 0] - HD[0] - .3)), BLK)
M.add('visor', lambda p: np.maximum(ell(p, (HD[0] + .02, HD[1] + .34, 0), (.46, .5, .47)) , np.abs(p[..., 1] - HD[1] - .34) - .13), VIS)
for s in (1, -1):
    M.add(f'ant{s}', lambda p, s=s: spike(p, (HD[0] - .3, HD[1] + .6, .6 * s), (HD[0] - .45, HD[1] + 1.65, .78 * s), .08), CHR)
    M.add(f'hb{s}', lambda p, s=s: cap(p, (HD[0] - .3, HD[1] - .5, .62 * s), (HD[0] - .3, HD[1] + .7, .62 * s), .08), GUN)
M.add('neck', lambda p: cyl(p, (HD[0] - .25, HD[1] - .78, 0), 'y', .36, .3, .05), CHR)
HC = np.array((HD[0] - .25, HD[1] - 1.0, 0), f32); HK = 1.4   # the head grown about the neck: the face is his identity
for i in range(HEAD0, len(M.parts)):
    nm, fn, mt, kk = M.parts[i]; M.parts[i] = (nm, (lambda fn: lambda p: fn(HC + (p - HC) / HK) * HK)(fn), mt, kk)
M.bake(sys.argv[1], paint(M))
