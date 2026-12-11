# v1100 premium hull finishes: seamless 1024 patterns for the three event finishes (they were 512 crops of event art, which smeared into
# mud under the triplanar hull mapping). The hull shader glows the brightest texels (g = t * luma^3 * gl), so veins, circuits and gilded
# seams are drawn bright and everything else dark.  usage: python3 hull_premium.py <out dir>
import sys, numpy as np
from PIL import Image, ImageFilter
N = 1024; OUT = sys.argv[1] if len(sys.argv) > 1 else 'docs/art/hull'
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32) / N
def pnoise(seed, oct_=5, f0=3):   # tileable noise: a sum of sinusoids at integer frequencies
    r = np.random.default_rng(seed); out = np.zeros((N, N), np.float32); a = 1.0
    for o in range(oct_):
        f = f0 * 2 ** o
        for _ in range(6):
            kx, ky = r.integers(-f, f + 1, 2); ph = r.uniform(0, 6.283); out += a * np.sin(6.283 * (kx * xx + ky * yy) + ph) / 6
        a *= .55
    return (out - out.min()) / (out.max() - out.min() + 1e-6)
def voronoi(seed, n):   # tileable Voronoi: F1, F2 distances and the cell id, points repeated over the 3x3 neighbours
    r = np.random.default_rng(seed); P = r.uniform(0, 1, (n, 2)).astype(np.float32)
    T = np.concatenate([P + np.array([dx, dy], np.float32) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]); ids = np.tile(np.arange(n), 9)
    f1 = np.full((N, N), 9, np.float32); f2 = f1.copy(); cid = np.zeros((N, N), np.int32)
    for (px, py), i in zip(T, ids):
        d = np.sqrt((xx - px) ** 2 + (yy - py) ** 2); m = d < f1; f2 = np.where(m, f1, np.minimum(f2, d)); cid = np.where(m, i, cid); f1 = np.where(m, d, f1)
    return f1, f2, cid
def save(name, rgb):
    im = Image.fromarray(np.clip(rgb * 255, 0, 255).astype(np.uint8)); im.save(f'{OUT}/{name}.webp', quality=92, method=6); print(name)
sm = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
# ---- Mimic Bioweave: organic woven cells of black-blue living plate, cyan neural veins along every seam, brighter nodes where they meet
f1, f2, cid = voronoi(11, 46); edge = f2 - f1; n1 = pnoise(3, 5, 4); n2 = pnoise(5, 4, 9)
cellv = np.random.default_rng(2).uniform(.75, 1.15, 46)[cid]
dome = 1 - sm(0, .09, f1) * .55                                         # each cell swells a little at its centre
fiber = .5 + .5 * np.sin((xx * np.cos(cid * 1.7) + yy * np.sin(cid * 1.7)) * 6.283 * 38 + n2 * 4)   # a woven grain, its own angle per cell
base = np.stack([.035, .07, .11], -1) * (dome * cellv * (.7 + .3 * fiber) * (.75 + .5 * n1))[..., None]
groove = sm(.0, .012, edge); vein = (1 - sm(.0, .0045, edge)) * (.55 + .45 * n2)          # dark groove, a thin bright vein inside it
node = np.exp(-((edge / .02) ** 2)) * np.exp(-((f2 - .0) * 0)) * 0                        # (placeholder kept off)
f1b, f2b, _ = voronoi(11, 46); jn = np.clip(1 - (f2b - f1b) / .03, 0, 1) * (f1b > .045)      # junctions: where three cells meet the seam widens
rgb = base * (.35 + .65 * groove[..., None]) + np.array([.25, .85, 1.0], np.float32) * (vein[..., None] * .95) + np.array([.5, .95, 1.0], np.float32) * (vein * jn)[..., None] * .4
save('mimic', rgb)
# ---- Continuum Black Chrome: mirror-black machine panels of mixed sizes, chamfered, red circuit traces running along some seams, rivets
r = np.random.default_rng(21); G = 16; own = -np.ones((G, G), np.int32); rects = []
for gy in range(G):
    for gx in range(G):
        if own[gy, gx] >= 0: continue
        w = int(r.choice([1, 2, 2, 3, 4])); h = int(r.choice([1, 1, 2, 3]))
        cells = [((gy + j) % G, (gx + i) % G) for j in range(h) for i in range(w)]
        if any(own[c] >= 0 for c in cells): w = h = 1; cells = [(gy, gx)]
        for c in cells: own[c] = len(rects)
        rects.append((gx, gy, w, h))
u = xx * G; v = yy * G; gi = np.floor(u).astype(int) % G; gj = np.floor(v).astype(int) % G; pid = own[gj, gi]
R = np.array(rects, np.float32); px0, py0, pw, ph = R[pid, 0], R[pid, 1], R[pid, 2], R[pid, 3]
lu = (u - px0) % G; lv = (v - py0) % G; dx = np.minimum(lu, pw - lu); dy = np.minimum(lv, ph - lv); de = np.minimum(dx, dy)   # distance to the panel's edge (cells)
pv = r.uniform(.6, 1.2, len(rects))[pid]; grad = (.55 + .45 * (1 - lv / ph)) * pv                                        # a chrome sheen down each panel
n3 = pnoise(31, 4, 6); brush = .9 + .1 * np.sin(u * 6.283 * 9 + n3 * 3)
base = np.stack([.05, .052, .06], -1) * (grad * brush)[..., None]
cham = sm(.02, .09, de); rim = (1 - sm(.0, .04, np.abs(de - .09))) * .35                                                    # a bright chamfer line inside each edge
lit = r.uniform(0, 1, len(rects))[pid] < .38                                                                                   # some panels carry a live trace
trace = (1 - sm(0, .03, np.abs(de - .2))) * lit
pulse = .65 + .35 * np.sin((lu + lv) * 3.1)
rv = np.zeros((N, N), np.float32)
for cx, cy in ((.18, .18), (.18, -.18), (-.18, .18), (-.18, -.18)):
    ru = np.where(cx > 0, lu - cx, lu - (pw + cx)); rvv = np.where(cy > 0, lv - cy, lv - (ph + cy)); rv = np.maximum(rv, 1 - sm(.035, .06, np.sqrt(ru ** 2 + rvv ** 2)))
rgb = base * (.25 + .75 * cham[..., None]) + np.array([.55, .58, .66], np.float32) * rim[..., None] * .5 + np.array([.5, .52, .58], np.float32) * rv[..., None] * .55
rgb += np.array([1.0, .14, .2], np.float32) * (trace * pulse)[..., None]
save('continuum', rgb)
# ---- Carcinid Chitin: rows of overlapping black-violet shell plates, each edged in gold, a teal iridescent sheen across the curve
rows, per = 16, 8; U = xx * per; Vv = yy * rows                         # overlapping scales: each row hangs over the next, like a shell
best = np.full((N, N), 1e9, np.float32); bd = np.zeros((N, N), np.float32); bu = np.zeros((N, N), np.float32); bv = np.zeros((N, N), np.float32); bid = np.zeros((N, N), np.float32)
for j in range(rows):
    for i in range(per):
        cx = i + .5 * (j % 2); cy = j; du = (U - cx); du = du - np.round(du / per) * per; dv = (Vv - cy); dv = dv - np.round(dv / rows) * rows
        dist = np.sqrt(du ** 2 + (dv * .5) ** 2); m = dist < .64
        # a scale of a lower row (larger j, nearer the viewer in the stack) wins where scales overlap, so each tucks under the one below
        pri = -(Vv - dv); take = m & (pri < best)
        best = np.where(take, pri, best); bd = np.where(take, dist / .64, bd); bu = np.where(take, du, bu); bv = np.where(take, dv, bv); bid = np.where(take, (j * 31 + i * 7) % 17, bid)
d = np.clip(bd, 0, 1); n4 = pnoise(41, 5, 5); n5 = pnoise(43, 4, 12); curve = 1 - d ** 2
ir = .5 + .5 * np.sin(curve * 6 + n4 * 5 + bid * .7)
plate = np.stack([.06 + .035 * ir, np.full_like(ir, .024), .085 + .035 * ir], -1) * (.45 + .8 * curve)[..., None] * (.85 + .3 * n5)[..., None]
plate += np.array([.0, .2, .22], np.float32) * (np.clip(ir - .72, 0, 1) * 3.5 * curve)[..., None] * .5              # teal sheen
gild = 1 - sm(.0, .05, np.abs(d - .94)); shade = sm(.5, .98, d) * (bv < 0)                                          # gilded rim, the rim shadowed where it tucks under
ridge = (1 - sm(0, .025, np.abs(bu))) * (bv > -.6) * .3
rgb = plate * (1 - .5 * shade[..., None]) + np.array([1.0, .74, .32], np.float32) * gild[..., None] * .8 + np.array([.25, .15, .35], np.float32) * ridge[..., None]
save('carcinid', rgb)
