# Nexaris, the Worldroot (v897; re-sculpted in v951 after the owner's painting tools/art_src/pn/nex.webp, as it stands there): a great
# grey world split by burning green cracks, strangled by dozens of dark living-metal roots; a thick braided trunk rising off it; the green
# heart caught in curling metal claws where the trunk opens into branches; a vast umbrella of branches under masses of glowing green
# foliage; teardrop lantern pods hanging on threads; teal mushrooms growing on the roots; two ring-loops of branch at the sides.
# Front +x, up +y. Smooth surfaces only: its light (cracks, foliage, pods, veins) is drawn per pixel at runtime (p950 ttDetail).
import sys
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from pn_lib import *
M = Model((-5.0, -4.8, -5.0), (5.0, 4.9, 5.0), float(sys.argv[2]) if len(sys.argv) > 2 else .05)
ROOT = mat((.09, .075, .05), .32, .75)                                  # dark living metal, bronze-brown in the painting
ROCK = mat((.11, .11, .1), .85, .05)                               # the world's grey stone
CRACK = mat((.1, .6, .15), .3, 0, e=(.1, .85, .16))                  # the green fire under its crust
HEART = mat((.3, 1, .25), .2, 0, e=(.3, 1.3, .2))
LEAF = mat((.015, .09, .025), .55, .1, e=(.02, .2, .04))                 # foliage glowing from within
POD = mat((.2, .9, .25), .15, 0, e=(.14, .85, .18))
MUSH = mat((.05, .3, .3), .4, 0, e=(.02, .2, .18))
rng = np.random.default_rng(5)
PC, PR = np.array((0, -2.35, 0)), 2.25
# --- the world: stone with a web of cracks cut through it to the green fire inside
def rock(p):
    d = sphere(p, tuple(PC), PR) - noise3(p, 1.3, 4) * .09 - noise3(p, 4, 7) * .03
    q = p - PC; u = q / np.maximum(np.linalg.norm(q, axis=-1, keepdims=True), 1e-6)
    cr = np.abs(noise3(u * 2.2, 1.0, 11) - .5) - .045 * (.6 + .8 * noise3(u * 5, 1.0, 3))   # crack lines on the surface
    return np.maximum(d, -np.maximum(cr * 1.2, -(sphere(p, tuple(PC), PR - .14))))
M.add('planet', rock, ROCK)
M.add('core', lambda p: sphere(p, tuple(PC), PR - .1), CRACK)
# --- the roots: from the trunk's foot, spiralling down round the world and gripping it
def on_world(u, lift): return tuple(PC + u / np.linalg.norm(u) * (PR + lift))
for i in range(22):
    a0 = i / 22 * 2 * np.pi + rng.uniform(-.1, .1); tw = rng.uniform(.9, 2.2) * (1 if i % 2 else -1); el1 = rng.uniform(-1.3, .2); pts = [(np.cos(a0) * .3, .05, np.sin(a0) * .3)]
    for t in np.linspace(0, 1, 10)[1:]:
        el = 1.35 + (el1 - 1.35) * t; a = a0 + tw * t; u = np.array((np.cos(a) * np.cos(el), np.sin(el), np.sin(a) * np.cos(el))); pts.append(on_world(u, .1 - .04 * t))
    tube(M, f'rt{i}_', pts, .2 - .05 * (i % 3), .035, ROOT)
for i in range(16):  # finer roots threading between them
    a0 = rng.uniform(0, 2 * np.pi); el0 = rng.uniform(-.4, 1.1); tw = rng.uniform(-1.4, 1.4); pts = []
    for t in np.linspace(0, 1, 7):
        el = el0 - t * rng.uniform(.6, 1.2); a = a0 + tw * t; pts.append(on_world(np.array((np.cos(a) * np.cos(el), np.sin(el), np.sin(a) * np.cos(el))), .05))
    tube(M, f'rf{i}_', pts, .07, .02, ROOT)
for i in range(7):  # teal mushrooms growing out of the roots at the world's crown
    a = i / 7 * 2 * np.pi + .4; u = np.array((np.cos(a) * .55, 1, np.sin(a) * .55)); b = np.array(on_world(u, .12)); n = u / np.linalg.norm(u); top = b + n * (.35 + .1 * (i % 3))
    M.add(f'ms{i}', lambda p, b=tuple(b), t=tuple(top): cap(p, b, t, .05), MUSH)
    M.add(f'mc{i}', lambda p, t=tuple(top), n=tuple(n), r=.26 + .06 * (i % 3): np.maximum(ell(p, t, (r, .09, r)), -(ell(p, tuple(np.array(t) - np.array(n) * .07), (r * .9, .06, r * .9)))), MUSH)
# --- the trunk: six strands braided round each other, flaring into the roots
def trunk(p):
    y = p[..., 1]; d = None
    for k in range(6):
        a = k * np.pi / 3 + y * .9; r0 = .78 - .18 * np.clip(y / 2.6, 0, 1) + .35 * np.clip(-y + .4, 0, 1) ** 2; cx, cz = np.cos(a) * r0 * .55, np.sin(a) * r0 * .55
        e = np.sqrt((p[..., 0] - cx) ** 2 + (p[..., 2] - cz) ** 2) - (.3 - .05 * np.clip(y / 2.6, 0, 1))
        d = e if d is None else smin(d, e, .06)
    return np.maximum(d, np.maximum(-.25 - y, y - 2.75))
M.add('trunk', trunk, ROOT)
# --- the heart, caught in curling claws where the trunk opens
HC = (.45, 2.0, 0)
M.add('heart', lambda p: sphere(p, HC, .72), HEART)
for k in range(5):
    a = k / 5 * 2 * np.pi; pts = [(.45 + np.cos(a) * .35, 1.15, np.sin(a) * .35)]
    for t in np.linspace(.15, 1, 6): ang = -1.2 + 2.6 * t; aa = a + .5 * t; pts.append((.45 + np.cos(aa) * .82 * np.cos(ang), 2.0 + .84 * np.sin(ang), np.sin(aa) * .82 * np.cos(ang)))
    pts.append((.2 + np.cos(a + .7) * .25, 2.95, np.sin(a + .7) * .25)); tube(M, f'hk{k}_', pts, .09, .03, ROOT)
# --- the branches: ten great limbs arching out into an umbrella, each forking, carrying foliage and pods
BR = []
for i in range(10):
    a = i / 10 * 2 * np.pi + .3; L = 3.5 + .6 * ((i * 7) % 3) / 2; y0 = 2.55 + .15 * (i % 3); pts = [(np.cos(a) * .3, y0, np.sin(a) * .3)]
    for t in np.linspace(.12, 1, 7): r = L * t; pts.append((np.cos(a + .25 * t) * r, y0 + 1.25 * np.sin(np.pi * t * .8) - .35 * t * t, np.sin(a + .25 * t) * r))
    tube(M, f'br{i}_', pts, .2, .05, ROOT); BR.append((a, pts))
    for f in range(2):  # forks
        s0 = np.array(pts[3 + f * 2]); d = np.array((np.cos(a + (.6 if f else -.6)), .35, np.sin(a + (.6 if f else -.6)))) ; q = [tuple(s0), tuple(s0 + d * .8), tuple(s0 + d * 1.5 + np.array((0, -.25, 0)))]
        tube(M, f'bf{i}{f}_', q, .08, .03, ROOT)
    for j in range(4):  # the foliage: lumpy masses along the outer limb, lit from within
        t = .5 + j * .15; c = np.array(pts[min(7, int(t * 7) + 1)]) + np.array((0, .3 + .1 * (j % 2), 0)); r = (.75 - .08 * j, .32, .75 - .08 * j)
        M.add(f'lf{i}_{j}', lambda p, c=tuple(c), r=r, s=i * 10 + j: ell(p, c, r) - noise3(p, 2.4, s) * .16 - noise3(p, 6, s + 1) * .05, LEAF)
# --- lantern pods hanging on threads beneath the limbs, and two ring-loops of branch at the sides
for i in range(10):
    a, pts = BR[i]
    for j in range(2 if i % 2 else 1):
        top = np.array(pts[3 + j * 2]) + np.array((0, -.1, 0)); ln = .5 + .25 * ((i + j) % 3); c = top + np.array((0, -ln - .3, 0))
        M.add(f'pt{i}_{j}', lambda p, a=tuple(top), b=tuple(c + np.array((0, .3, 0))): cap(p, a, b, .018), ROOT)
        M.add(f'pd{i}_{j}', lambda p, c=tuple(c): smin(ell(p, c, (.16, .3, .16)), rcone(p, tuple(np.array(c) - np.array((0, .15, 0))), tuple(np.array(c) - np.array((0, .55, 0))), .1, .01), .05), POD)
        M.add(f'pc{i}_{j}', lambda p, c=tuple(c + np.array((0, .28, 0))): ell(p, c, (.12, .07, .12)), ROOT)
for s in (1, -1):
    c = np.array((0, 1.5, 3.4 * s)); ax = 'x'
    M.add(f'lp{"%d" % s}', lambda p, c=tuple(c): np.maximum(torus(p, c, 'x', 1.05, .07), -(p[..., 1] - 2.3)), ROOT)
M.bake(sys.argv[1], paint(M))
