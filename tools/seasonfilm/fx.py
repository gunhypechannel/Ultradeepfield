# fx.py: textured particles, fog, light shafts, depth of field. Nothing is a flat disc: every mote is a sprite with structure.
import numpy as np, cv2, math
from sf import W, H, FPS

def fbm(n, octaves=5, seed=0, tile=True):
    """tileable fractal noise in [0,1], n x n"""
    rng = np.random.default_rng(seed); out = np.zeros((n, n), np.float32); amp = 1.; tot = 0.
    for o in range(octaves):
        g = 4 * 2 ** o; base = rng.random((g, g)).astype(np.float32)
        if tile: base = np.pad(base, ((0, 1), (0, 1)), mode='wrap')
        up = cv2.resize(base, (n + (n // g if tile else 0), n + (n // g if tile else 0)), interpolation=cv2.INTER_CUBIC)[:n, :n]
        out += up * amp; tot += amp; amp *= .5
    out /= tot; return (out - out.min()) / (np.ptp(out) + 1e-6)

# ---------------- sprites ----------------
def _sprite(kind, s, rng):
    """an RGBA float sprite of side s for a particle kind, with internal texture"""
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32); cx = cy = (s - 1) / 2; r = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / (s / 2); th = np.arctan2(yy - cy, xx - cx)
    nz = cv2.resize(rng.random((max(2, s // 4), max(2, s // 4))).astype(np.float32), (s, s), interpolation=cv2.INTER_CUBIC)
    if kind == 'spore':      # a living spore sac: lumpy outline, lit like a sphere, speckled membrane, darker nucleus
        e = cv2.resize(rng.random((7, 7)).astype(np.float32), (s, s), interpolation=cv2.INTER_CUBIC)
        edge = .72 + .16 * (e - .5); body = np.clip((edge - r) * 9, 0, 1)
        lx, ly = (xx - cx) / (s / 2), (yy - cy) / (s / 2); nzz = np.sqrt(np.clip(1 - (r / edge) ** 2, 0, 1))
        shade = np.clip(.35 + .65 * (-.5 * lx - .6 * ly + .62 * nzz), 0, 1)
        speck = cv2.GaussianBlur((cv2.resize(rng.random((s // 3, s // 3)).astype(np.float32), (s, s), interpolation=cv2.INTER_NEAREST) > .85).astype(np.float32), (0, 0), 1.6)
        fine = cv2.GaussianBlur(rng.random((s, s)).astype(np.float32), (0, 0), 1.2)
        nuc = np.exp(-(((xx - cx - s * .08) ** 2 + (yy - cy + s * .05) ** 2) / (s * .14) ** 2))
        rim = np.clip(1 - np.abs(r / edge - .93) / .08, 0, 1)
        lum = (shade * (.7 + .5 * fine) + .35 * speck + .6 * rim) * (1 - .45 * nuc)
        return np.dstack([lum, lum, lum, np.clip(body * (.55 + .35 * fine) + rim * .4, 0, 1)])
    if kind == 'ember':      # a burning fleck: hot core, ragged cooling edge
        edge = .55 + .35 * cv2.resize(rng.random((6, 6)).astype(np.float32), (s, s), interpolation=cv2.INTER_CUBIC)
        a = np.clip((edge - r) * 4, 0, 1) * (.6 + .4 * nz); core = np.clip(1 - r / (edge * .55), 0, 1) ** 1.5
        return np.dstack([np.ones_like(a), .35 + .65 * core, .1 + .7 * core ** 2, a])
    if kind == 'ash':        # a jagged flake: torn polygon, fibrous texture, lighter burnt edge
        n = rng.integers(5, 9); ang = np.sort(rng.random(n) * 6.283); rad = .45 + .5 * rng.random(n)
        pts = np.stack([cx + np.cos(ang) * rad * s / 2, cy + np.sin(ang) * rad * s / 2], 1).astype(np.int32)
        m = np.zeros((s, s), np.uint8); cv2.fillPoly(m, [pts], 255); m = m.astype(np.float32) / 255
        ed = m - cv2.erode(m, np.ones((3, 3), np.uint8)); fib = .5 + .5 * np.sin((xx * .9 + nz * 9))
        lum = .22 + .3 * nz + .12 * fib + .8 * ed
        return np.dstack([lum, lum * .96, lum * .92, m * (.9 + .1 * nz)])
    if kind == 'shard':      # a crystal splinter: triangular facets fanned from an inner point, each lit differently, with grain and a bright edge
        n = int(rng.integers(4, 7)); ang = np.sort(rng.random(n) * 6.283); rad = .5 + .5 * rng.random(n)
        el = .35 + .3 * rng.random(); rot = rng.random() * 6.283; c, sn = math.cos(rot), math.sin(rot)
        pts = np.stack([np.cos(ang) * rad, np.sin(ang) * rad * el], 1) @ np.array([[c, sn], [-sn, c]]) * s / 2 + [cx, cy]
        ctr = np.array([cx, cy]) + (rng.random(2) - .5) * s * .15; img = np.zeros((s, s), np.float32); m = np.zeros((s, s), np.uint8)
        for k in range(n):
            tri = np.array([ctr, pts[k], pts[(k + 1) % n]]).astype(np.int32); cv2.fillPoly(img, [tri], float(.3 + .7 * rng.random())); cv2.fillPoly(m, [tri], 255)
        m = m.astype(np.float32) / 255; ed = np.clip(m - cv2.erode(m, np.ones((3, 3), np.uint8)), 0, 1)
        for k in range(n): cv2.line(ed, tuple(ctr.astype(int)), tuple(pts[k].astype(int)), .6, 1, cv2.LINE_AA)
        grain = cv2.GaussianBlur(rng.random((s, s)).astype(np.float32), (0, 0), .8)
        lum = np.clip(img * (.8 + .4 * grain) + ed * 1.1, 0, 1.6)
        return np.dstack([lum, lum, lum, np.clip(m * .8 + ed * .4, 0, 1)])
    if kind == 'grit':       # stone dust: irregular grains with pitted texture
        edge = .5 + .4 * cv2.resize(rng.random((5, 5)).astype(np.float32), (s, s), interpolation=cv2.INTER_CUBIC)
        a = np.clip((edge - r) * 5, 0, 1); lum = .45 + .35 * nz + .2 * (np.clip(-(xx - cx) - (yy - cy), -s, s) / s)
        return np.dstack([lum, lum * .98, lum * .95, a])
    if kind == 'mote':       # a glowing data/light mote: a core with diffraction spikes and noise halo
        core = np.exp(-(r / .18) ** 2); halo = np.exp(-(r / .55) ** 2) * (.4 + .6 * nz) * .5
        spikes = (np.exp(-np.abs(xx - cx) / 1.2) + np.exp(-np.abs(yy - cy) / 1.2)) * np.exp(-r * 2.5) * .5
        a = np.clip(core + halo + spikes, 0, 1); return np.dstack([a * 0 + 1, a * 0 + 1, a * 0 + 1, a])
    raise ValueError(kind)

class Motes:
    """textured particles in depth: each has a sprite variant, size and blur by depth (near = big and soft), drift, spin, flicker.
    mode 'add' glows (embers, spores, motes); 'over' occludes (ash, grit, shards)."""
    def __init__(s, n, col, kind='spore', seed=1, size=(10, 46), vel=(0, -.02), spread=.015, flicker=.35, mode=None, glow=1., spin=.4, streak=0.):
        r = np.random.default_rng(seed); s.n = n; s.p = r.random((n, 2)).astype(np.float32); s.z = r.random(n).astype(np.float32) ** 1.6
        s.ph = r.random(n) * 6.28; s.rot = r.random(n) * 360; s.spin = (r.random(n) - .5) * 60 * spin; s.col = np.array(col, np.float32)
        s.size = size; s.vel = np.array(vel, np.float32); s.spread = spread; s.fl = flicker; s.glow = glow; s.streak = streak
        s.mode = mode or ('add' if kind in ('spore', 'ember', 'mote') else 'over'); s.kind = kind
        rs = np.random.default_rng(seed + 99); s.spr = [_sprite(kind, 128, rs) for _ in range(10)]; s.var = r.integers(0, 10, n)
    def draw(s, img, t, amt=1., push=(0, 0)):
        if amt <= 0: return img
        h2, w2 = H, W; L = np.zeros((h2, w2, 4), np.float32)
        k = .35 + s.z * 1.3
        x = (s.p[:, 0] + (s.vel[0] * t + push[0]) * k + np.sin(t * .4 + s.ph) * s.spread) % 1.08 - .04
        y = (s.p[:, 1] + (s.vel[1] * t + push[1]) * k + np.cos(t * .33 + s.ph) * s.spread) % 1.08 - .04
        order = np.argsort(s.z)
        for i in order:
            sz = int(s.size[0] + (s.size[1] - s.size[0]) * s.z[i])
            if sz < 3: continue
            b = amt * (1 - s.fl + s.fl * (.5 + .5 * math.sin(t * 2.3 + s.ph[i])))
            sp = s.spr[s.var[i]]; M = cv2.getRotationMatrix2D((64, 64), s.rot[i] + s.spin[i] * t, sz / 128)
            M[0, 2] += sz / 2 - 64; M[1, 2] += sz / 2 - 64
            if s.streak:
                M[0, 0] *= 1 + s.streak; M[0, 1] *= 1 + s.streak
            q = cv2.warpAffine(sp, M, (sz, sz), flags=cv2.INTER_AREA if sz < 128 else cv2.INTER_CUBIC)
            if s.z[i] > .9: q = cv2.GaussianBlur(q, (0, 0), (s.z[i] - .9) * 30 + .1)  # only the very nearest go soft
            x0, y0 = int(x[i] * w2 - sz / 2), int(y[i] * h2 - sz / 2); xa, ya = max(0, x0), max(0, y0); xb, yb = min(w2, x0 + sz), min(h2, y0 + sz)
            if xb <= xa or yb <= ya: continue
            qq = q[ya - y0:yb - y0, xa - x0:xb - x0]; a = qq[..., 3:4] * b * (.55 + .45 * s.z[i])
            L[ya:yb, xa:xb, :3] = L[ya:yb, xa:xb, :3] * (1 - a) + qq[..., :3] * s.col * a; L[ya:yb, xa:xb, 3:4] = 1 - (1 - L[ya:yb, xa:xb, 3:4]) * (1 - a)
        if s.mode == 'add':
            g = cv2.GaussianBlur(cv2.resize(L[..., :3] * L[..., 3:4], (W // 4, H // 4)), (0, 0), 3)
            return img * (1 - L[..., 3:4] * .35) + L[..., :3] * L[..., 3:4] * 1.15 + cv2.resize(g, (W, H)) * .35 * s.glow
        return img * (1 - L[..., 3:4]) + L[..., :3] * L[..., 3:4]
    def layer(s, t, amt=1.):  # compatibility with the old additive interface
        return s.draw(np.zeros((H, W, 3), np.float32), t, amt)

# ---------------- atmosphere ----------------
_NZ = {}
def noise_tex(seed, n=768, oct=6):
    if (seed, n) not in _NZ: _NZ[(seed, n)] = fbm(n, oct, seed)
    return _NZ[(seed, n)]
class Fog:
    """drifting volumetric haze: two noise layers at different scales/speeds, thicker where the scene is far (depth), tinted"""
    def __init__(s, col, density=.35, seed=21, speed=(.012, .004), scale=1.0, depth_bias=.7):
        s.col = np.array(col, np.float32); s.d = density; s.a = noise_tex(seed); s.b = noise_tex(seed + 1, 512, 5); s.sp = speed; s.sc = scale; s.db = depth_bias
    def field(s, t):
        n = s.a.shape[0]; sx = int(t * s.sp[0] * n) % n; sy = int(t * s.sp[1] * n) % n
        A = np.roll(np.roll(s.a, sx, 1), sy, 0); m = s.b.shape[0]; B = np.roll(np.roll(s.b, -int(t * s.sp[0] * 1.7 * m) % m, 1), int(t * s.sp[1] * .6 * m) % m, 0)
        A = cv2.resize(A, (int(W / 2 * s.sc), int(H / 2 * s.sc)))[:H // 2, :W // 2] if s.sc > 1 else cv2.resize(A, (W // 2, H // 2))
        B = cv2.resize(B, (W // 2, H // 2))
        f = np.clip((A * .65 + B * .35 - .38) * 2.2, 0, 1); return cv2.resize(f, (W, H))
    def apply(s, img, t, depth=None, amt=1.):
        f = s.field(t) * s.d * amt
        if depth is not None: f = f * (1 - s.db + s.db * (1 - depth))
        f = f[..., None]; return img * (1 - f * .7) + s.col * f
def shafts(img, src, strength=.5, decay=.93, n=10):
    """light shafts: a radial blur of the bright parts toward a source point (x,y in 0..1), at quarter size"""
    q = cv2.resize(img, (W // 4, H // 4)); b = np.clip(q - .6, 0, 4); acc = b.copy(); cx, cy = src[0] * W / 4, src[1] * H / 4; w = 1.
    for i in range(1, n):
        sc = 1 - .035 * i; M = np.float32([[sc, 0, cx * (1 - sc)], [0, sc, cy * (1 - sc)]]); w *= decay
        acc += cv2.warpAffine(b, M, (W // 4, H // 4), flags=cv2.INTER_LINEAR) * w
    return img + cv2.resize(acc / n, (W, H)) * strength
def dof(img, depth, focus, amount=1.):
    """depth of field from the depth map: pixels away from the focus depth blend toward a blurred copy"""
    if amount <= 0: return img
    bl = cv2.resize(cv2.GaussianBlur(cv2.resize(img, (W // 3, H // 3)), (0, 0), 3.5), (W, H))
    m = np.clip(np.abs(depth - focus) * 3.2 * amount - .15, 0, 1)[..., None]; return img * (1 - m) + bl * m
