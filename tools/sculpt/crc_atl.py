# v872 the Drowned City (owner: "build it all", the Atlantis raid site). python3 crc_atl.py <outdir> [voxel] -> <outdir>/catl and <outdir>/catl_g.
# A ruin of Atlantis torn up from the deep: a reef mound crusted with coral, a round plaza of pale stone with a verdigris rim; a great
# ribbed dome on a drum of arched windows, broken open on one side with sea-light pouring out, a spire and a glowing pearl on top; a
# colonnade round it (some columns whole with their lintels, some snapped, two fallen); four towers with conical roofs and lit windows
# (one snapped and leaning); a great arched gate at the front; kelp and coral with lit tips. Same frame as the Breach Nest (y up).
import sys, numpy as np
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from sdf import *
from crc_lib import lerp, spk, norm
from mon2_sculpt import bez3, taper
from mon3_sculpt import crag
def M_(c, r, m, e=None):
    d = {'c': c, 'r': r, 'm': m}
    if e is not None: d['e'] = e
    return d
ROCK = M_((.05, .055, .065), .85, .1); STONE = M_((.2, .23, .23), .82, .05); DSTONE = M_((.1, .12, .13), .85, .05); BRZ = M_((.16, .34, .3), .42, .8)
GOLD = M_((.78, .6, .3), .25, .95); WIN = M_((.15, .7, .68), .2, .1, (.18, 1.2, 1.1)); PEARL = M_((.85, .95, 1.0), .1, .2, (.55, .85, 1.0)); CORE = M_((.1, .5, .55), .2, .1, (.2, 1.1, 1.1))
COR = M_((.55, .06, .08), .7, .05, (.08, 0, 0)); PUR = M_((.3, .06, .4), .7, .05, (.12, .02, .2)); CTIP = M_((.9, .4, .5), .3, .05, (.9, .25, .45)); KELP = M_((.06, .2, .12), .6, .05); KTIP = M_((.2, .9, .7), .3, .05, (.15, .9, .65))
GT = M_((0, 0, 0), .2, 0, (.02, .16, .16)); GP = M_((0, 0, 0), .2, 0, (.1, .03, .06)); GW = M_((0, 0, 0), .2, 0, (.02, .12, .11))
vox = float(sys.argv[2]) if len(sys.argv) > 2 else .03
M = Model((-3.6, -2.6, -3.4), (3.6, 4.3, 3.4), vox); G = Model((-3.6, -2.6, -3.4), (3.6, 4.3, 3.4), vox * 2)
rng = np.random.default_rng(31)
M.add('mound', lambda p: crag(p, (0, -1.7, 0), (3.2, .95, 2.9), 5, .3, 1.2), ROCK)
M.add('plaza', lambda p: cyl(p, (0, -.72, 0), 'y', 2.55, .14, .04), STONE, .05)
M.add('prim', lambda p: ring(p, (0, -.64, 0), 'y', 2.55, .09, .1), BRZ)
M.add('step', lambda p: cyl(p, (0, -.52, 0), 'y', 1.6, .08, .03), DSTONE, .03)
# the dome on its drum, broken open toward +x+z; light pours out of the wound
M.add('drum', lambda p: cyl(p, (0, -.1, 0), 'y', 1.25, .36, .03), STONE)
for i in range(12):
    a = i / 12 * 2 * np.pi; c = (np.cos(a) * 1.25, -.08, np.sin(a) * 1.25)
    M.add(f'dw{i}', lambda p, c=c: ell(p, c, (.14, .24, .14)), WIN); G.add(f'gdw{i}', lambda p, c=c: sphere(p, c, .28), GW)
    M.add(f'dp{i}', lambda p, a=a: box(p, (np.cos(a + .26) * 1.27, -.1, np.sin(a + .26) * 1.27), (.07, .34, .07), .02, rot('y', -a)), DSTONE)
HOLE = (.72, .95, .72)
dome = lambda p: np.maximum(np.abs(ell(p, (0, .25, 0), (1.3, 1.35, 1.3))) - .07, -(p[..., 1] - .26))
M.add('dome', lambda p: np.maximum(dome(p), -sphere(p, HOLE, .62)), STONE)
for i in range(8):  # ribs
    a = i / 8 * 2 * np.pi
    M.add(f'rib{i}', lambda p, a=a: np.maximum(np.maximum(np.abs(ell(p, (0, .25, 0), (1.36, 1.41, 1.36))) - .05, np.abs(np.cos(a) * p[..., 2] - np.sin(a) * p[..., 0]) - .06), np.maximum(-(p[..., 1] - .26), -sphere(p, HOLE, .7))), BRZ)
M.add('core', lambda p: sphere(p, (0, .5, 0), .62), CORE); G.add('gcore', lambda p: sphere(p, (.3, .7, .3), 1.1), GT)
M.add('lant', lambda p: cyl(p, (0, 1.68, 0), 'y', .22, .14, .02), BRZ)
M.add('spire', lambda p: rcone(p, (0, 1.8, 0), (0, 2.75, 0), .16, .02), GOLD)
M.add('pearl', lambda p: sphere(p, (0, 1.98, 0), .17), PEARL); G.add('gpearl', lambda p: sphere(p, (0, 1.98, 0), .55), GT)
# the colonnade: 16 columns; whole ones keep their capitals and lintels, some are snapped, two have fallen
NC = 16; Rc = 2.05; whole = [0, 1, 2, 3, 6, 7, 8, 11, 12, 13]
for i in range(NC):
    a = i / NC * 2 * np.pi; x, z = np.cos(a) * Rc, np.sin(a) * Rc
    if i in (9, 15):  # fallen
        b = a + .5; M.add(f'fc{i}', lambda p, x=x, z=z, b=b: cap(p, (x, -.5, z), (x + np.cos(b) * 1.0, -.48, z + np.sin(b) * 1.0), .09), STONE); continue
    h = 1.0 if i in whole else .3 + .4 * ((i * 7) % 5) / 5
    M.add(f'col{i}', lambda p, x=x, z=z, h=h: cyl(p, (x, -.58 + h / 2, z), 'y', .085, h / 2, .02), STONE)
    M.add(f'cb{i}', lambda p, x=x, z=z: box(p, (x, -.56, z), (.14, .04, .14), .01), DSTONE)
    if i in whole: M.add(f'cc{i}', lambda p, x=x, z=z, h=h: box(p, (x, -.58 + h + .04, z), (.14, .05, .14), .01), BRZ)
for i in range(NC):  # lintels between whole neighbours
    j = (i + 1) % NC
    if i in whole and j in whole:
        a0, a1 = i / NC * 2 * np.pi, j / NC * 2 * np.pi; A = (np.cos(a0) * Rc, .52, np.sin(a0) * Rc); B = (np.cos(a1) * Rc, .52, np.sin(a1) * Rc)
        M.add(f'li{i}', lambda p, A=A, B=B: cap(p, A, B, .07), DSTONE)
# four towers, one snapped and leaning
for t, (a, hgt, br) in enumerate([(.75, 2.9, 0), (2.35, 2.5, 0), (3.95, 3.2, 0), (5.45, 1.9, 1)]):
    x, z = np.cos(a) * 2.95, np.sin(a) * 2.6
    def tw(p, x=x, z=z, hgt=hgt, br=br):
        q = p if not br else np.einsum('ij,...j->...i', np.array([[np.cos(.28), np.sin(.28), 0], [-np.sin(.28), np.cos(.28), 0], [0, 0, 1]]), p - V(x, -.6, z)) + V(x, -.6, z)
        return np.minimum(cyl(q, (x, -.6 + hgt * .3, z), 'y', .34, hgt * .3, .03), cyl(q, (x, -.6 + hgt * .75, z), 'y', .26, hgt * .16, .03))
    M.add(f'tw{t}', tw, STONE, .04)
    if not br: M.add(f'tb{t}', lambda p, x=x, z=z, hgt=hgt: ring(p, (x, -.6 + hgt * .6, z), 'y', .35, .05, .06), BRZ)
    if not br:
        M.add(f'roof{t}', lambda p, x=x, z=z, hgt=hgt: rcone(p, (x, -.6 + hgt * .9, z), (x, -.6 + hgt * 1.25, z), .32, .02), BRZ)
        M.add(f'tp{t}', lambda p, x=x, z=z, hgt=hgt: sphere(p, (x, -.6 + hgt * 1.25, z), .07), PEARL)
        for k in range(3):
            for m in range(4):
                b2 = m / 4 * 2 * np.pi + a; c = (x + np.cos(b2) * .33, -.6 + hgt * (.2 + .18 * k), z + np.sin(b2) * .33)
                M.add(f'tw{t}{k}{m}', lambda p, c=c: ell(p, c, (.075, .12, .075)), WIN)
        G.add(f'gtw{t}', lambda p, x=x, z=z, hgt=hgt: cap(p, (x, -.6 + hgt * .2, z), (x, -.6 + hgt * .6, z), .5), GW)
    else:
        M.add(f'rub{t}', lambda p, x=x, z=z: crag(p, (x + .5, -.62, z + .2), (.5, .2, .4), 3, .15, 2.0), DSTONE)
# the great gate at the front (+z)
GZ = 2.75
for s in (-1, 1): M.add(f'gp{s}', lambda p, s=s: box(p, (s * .62, .05, GZ), (.14, .72, .16), .02), STONE)
M.add('garch', lambda p: np.maximum(torus((p - V(0, .78, GZ)) * V(1, 1, 1), (0, 0, 0), 'z', .62, .13), -(p[..., 1] - .78)), STONE)
M.add('gkey', lambda p: box(p, (0, 1.42, GZ), (.12, .12, .17), .02), GOLD)
M.add('gshell', lambda p: np.maximum(ell(p, (0, 1.12, GZ + .02), (.32, .26, .08)), -(p[..., 1] - .86)), PEARL)
G.add('ggate', lambda p: ell(p, (0, .5, GZ), (.6, .7, .3)), GW)
# kelp, coral, barnacled rocks
for i in range(10):
    a = rng.uniform(0, 2 * np.pi); d = 2.7 + rng.uniform(0, .5); base = (np.cos(a) * d, -.95, np.sin(a) * d * .9); L = 1.0 + rng.uniform(0, 1.2)
    pts = bez3(base, (base[0] + rng.uniform(-.3, .3), base[1] + L * .4, base[2]), (base[0] + rng.uniform(-.4, .4), base[1] + L * .75, base[2] + rng.uniform(-.3, .3)), (base[0] + rng.uniform(-.4, .4), base[1] + L, base[2]))
    taper(M, f'kelp{i}', pts, .06, .015, KELP, .01, .9); M.add(f'kt{i}', lambda p, c=pts[-1]: sphere(p, c, .05), KTIP); G.add(f'gk{i}', lambda p, c=pts[-1]: sphere(p, c, .2), GT)
for i in range(12):
    a = rng.uniform(0, 2 * np.pi); d = 2.6 + rng.uniform(0, .8); base = (np.cos(a) * d, -1.0, np.sin(a) * d * .85); red = i % 3 > 0
    for bb in range(3):
        dd = norm((rng.uniform(-.6, .6), 1, rng.uniform(-.6, .6))); L = rng.uniform(.35, .7); tip = tuple(base[q] + dd[q] * L for q in range(3))
        M.add(f'co{i}{bb}', lambda p, a=base, t=tip: cap(p, a, t, .045), COR if red else PUR); M.add(f'ct{i}{bb}', lambda p, t=tip: sphere(p, t, .06), CTIP)
        if bb == 0: G.add(f'gc{i}', lambda p, t=tip: sphere(p, t, .2), GP)
CI = {}
def apaint(P, N, A, E, idx):
    lit = E[:, :3].sum(1) > .05; v = .5 * panels(P, .3, .22, .3) + .5 * hashf(idx.astype(np.int64), idx.astype(np.int64) * 7 + 1, 3)
    A[~lit, :3] *= (.6 + .8 * v[~lit])[:, None]
    st = np.isin(idx, CI['stone']); m = np.where(st)[0]
    if len(m):  # ashlar joints, sea-growth creeping up from below, pale tops where the light falls
        bl = panels(P[m], .34, .2, .34); A[m[bl < .08], :3] *= .45
        h = np.clip((P[m, 1] + .9) / 2.2, 0, 1); A[m, :3] = A[m, :3] * h[:, None] + A[m, :3] * np.array((.35, .7, .55)) * (1 - h)[:, None]
        A[m, :3] *= (1 + .2 * np.clip(N[m, 1], 0, 1))[:, None]; sp = noise3(P[m], 3.0, 5) * .5 + .5; A[m, :3] *= (.7 + .45 * sp)[:, None]  # mottled, sea-stained
    br = np.isin(idx, CI['brz']); m = np.where(br)[0]
    if len(m): pat = noise3(P[m], 4.0, 3) * .5 + .5; A[m, :3] = A[m, :3] * (1 - pat[:, None] * .5) + np.array((.2, .55, .48)) * pat[:, None] * .5  # verdigris
CI['stone'] = [i for i, (n, f, mt, kk) in enumerate(M.parts) if mt is STONE or mt is DSTONE]; CI['brz'] = [i for i, (n, f, mt, kk) in enumerate(M.parts) if mt is BRZ]
M.bake(sys.argv[1] + '/catl', apaint); G.bake(sys.argv[1] + '/catl_g', None)
