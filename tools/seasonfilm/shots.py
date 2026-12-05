# shot builders for the season films
import numpy as np, cv2, math, os, glob
from PIL import Image
from sf import *
from fx import *

ART = '/home/claude/ultradeepfield/docs/art/'

def plate(path, dur, c0=(.5, .5), c1=(.5, .5), z0=1.05, z1=1.18, par=.06, sway=(1, .3), rot=(0, 0), depth=None, look=None, parts=(), texts=None,
          over_fn=None, lines=(), tin=.8, kind='x', name='', lead=.6, flash=None, shake=None, mood='build', fog=None, focus=None, rays=None):
    """a painting as a slow camera move with depth parallax. c = window centre in art coords, z = zoom, par = parallax amount"""
    a = load_art(ART + path if not path.startswith('/') else path)
    d = load_depth(ART + path if not path.startswith('/') else path, a.shape, (ART + depth) if depth else None)
    look = look or {}
    def fn(t, sh):
        u = eio(t / max(.01, sh.dur)); cx = lerp(c0[0], c1[0], u); cy = lerp(c0[1], c1[1], u); z = lerp(z0, z1, u)
        ox, oy = sway[0] * (u - .5), sway[1] * (u - .5); r = lerp(rot[0], rot[1], u)
        if shake:
            k = shake(t)
            if k: cx += k * .004 * math.sin(t * 37); cy += k * .004 * math.cos(t * 29)
        img, dd = plate_frame(a, d, cx, cy, z, par, ox, oy, r, want_depth=True)
        if focus: img = dof(img, dd, lerp(focus[0], focus[1], u), focus[2] if len(focus) > 2 else 1.)
        if fog: img = fog.apply(img, t, dd)
        if rays: img = shafts(img, rays[:2], rays[2] if len(rays) > 2 else .5)
        for P in parts:
            p, amt = (P if isinstance(P, tuple) else (P, 1.)); am = amt(t) if callable(amt) else amt
            img = p.draw(img, t, am) if hasattr(p, 'draw') else img + p.layer(t, am)
        if over_fn: img = over_fn(img, t, sh)
        img = grade(img, **look)
        if flash:
            f = flash(t)
            if f: img = img * (1 - f)  # house rule: impacts darken, never white-out
        if texts:
            L = texts(t, sh)
            if L is not None: img = over(img, L)
        return grain(img, t)
    sh = Shot(dur, fn, tin=tin, kind=kind, lines=lines, lead=lead, name=name or path); sh.mood = mood; return sh

class Frames:
    """a captured clip: a folder of numbered jpgs (1080x1920 @30)"""
    def __init__(s, d): s.d = d; s.n = len(glob.glob(d + '/*.jpg')); s.cache = {}
    def get(s, i):
        i = int(min(max(0, i), s.n - 1))
        if i not in s.cache:
            if len(s.cache) > 8: s.cache.clear()
            s.cache[i] = cv2.cvtColor(cv2.imread(f'{s.d}/{i:05d}.jpg'), cv2.COLOR_BGR2RGB).astype(np.float32) / 255.
        return s.cache[i]

def clip(fr, f0, dur, speed=1., z0=1., z1=1.08, c0=(.5, .5), c1=(.5, .5), look=None, parts=(), texts=None, over_fn=None, lines=(), tin=.6, kind='x', name='', lead=.5, flash=None, mood='build'):
    look = look or {}
    def fn(t, sh):
        u = eio(t / max(.01, sh.dur)); z = lerp(z0, z1, u); cx = lerp(c0[0], c1[0], u); cy = lerp(c0[1], c1[1], u)
        img = fr.get(f0 + t * FPS * speed)
        if z != 1 or cx != .5 or cy != .5:
            M = np.float32([[z, 0, W / 2 - z * cx * W], [0, z, H / 2 - z * cy * H]]); img = cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        for P in parts:
            p, amt = (P if isinstance(P, tuple) else (P, 1.)); am = amt(t) if callable(amt) else amt
            img = p.draw(img, t, am) if hasattr(p, 'draw') else img + p.layer(t, am)
        if over_fn: img = over_fn(img, t, sh)
        img = grade(img, **look)
        if flash:
            f = flash(t)
            if f: img = img * (1 - f)
        if texts:
            L = texts(t, sh)
            if L is not None: img = over(img, L)
        return grain(img, t)
    sh = Shot(dur, fn, tin=tin, kind=kind, lines=lines, lead=lead, name=name or os.path.basename(fr.d)); sh.mood = mood; return sh

def black(dur, texts=None, tin=.5, lines=(), name='black', lead=.4, bg=None, mood='meaning'):
    def fn(t, sh):
        img = np.zeros((H, W, 3), np.float32) if bg is None else bg(t, sh)
        if texts:
            L = texts(t, sh)
            if L is not None: img = over(img, L)
        return grain(img, t, .02)
    sh = Shot(dur, fn, tin=tin, lines=lines, name=name, lead=lead); sh.mood = mood; return sh

# ---- text helpers (all return a cached RGBA layer for an alpha that changes slowly) ----
def fade_in_out(t, a, b, fi=.6, fo=.6):
    if t < a or t > b: return 0.
    return round(min(1, (t - a) / fi, (b - t) / fo), 2)
def T_title(kicker, title, sub, col, t0=.5, t1=None, y=760):
    def f(t, sh):
        al = fade_in_out(t, t0, (t1 or sh.dur - .4), .9, .7)
        if al <= 0: return None
        return text_cached(('ttl', kicker, title, sub, al), [dict(t='', scrim=(y - 260, y + 420 + (136 if len(title) > 14 else 0)), alpha=al),
            dict(t=kicker.upper(), kind='ui', size=36, y=y - 80, col=col, alpha=al, spacing=9),
            dict(t=title, kind='title', size=124, y=y, col=(250, 244, 228), alpha=al, wrap=W - 100, lh=136),
            dict(t=sub, kind='title5', size=50, y=y + 170 + (136 if len(title) > 14 else 0), col=(236, 230, 214), alpha=al)])
    return f
def T_banner(word, name, col, t0=.4, t1=None, y=820):
    """the RISE banner: big spaced word and the name"""
    def f(t, sh):
        al = fade_in_out(t, t0, (t1 or sh.dur - .3), .35, .6)
        if al <= 0: return None
        return text_cached(('rise', word, name, al), [dict(t='', scrim=(y - 300, y + 330), alpha=al), dict(t=word, kind='ui8', size=64, y=y - 90, col=col, alpha=al, spacing=26),
                                                      dict(t=name.upper(), kind='title', size=96, y=y, col=(255, 250, 238), alpha=al, wrap=W - 80, lh=108)])
    return f
def T_label(s, col=(200, 230, 255), t0=.3, t1=None, y=170, size=32):
    def f(t, sh):
        al = fade_in_out(t, t0, (t1 or sh.dur - .3), .5, .5)
        if al <= 0: return None
        return text_cached(('lbl', s, al, y), [dict(t=s.upper(), kind='ui', size=size, y=y, col=col, alpha=al, spacing=6, pill=True)])
    return f
class Multi:
    def __init__(s, L): s.L = L
def T_many(*fs):
    def f(t, sh):
        L = [x(t, sh) for x in fs]; L = [x for x in L if x is not None]
        return Multi(L) if L else None
    return f

_ADV = {}
def adv_img(pose):
    if pose not in _ADV:
        im = Image.open(ART + f'adv/{pose}.webp').convert('RGBA'); h = int(H * .74); w = int(im.size[0] * h / im.size[1])
        a = np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255.; _ADV[pose] = a
    return _ADV[pose]
def advisor(pose, bg, dur, lines=(), col=(120, 200, 255), label='The Advisor', look=None, tin=.7, kind='x', name='advisor', lead=.6, mood='lore', side=.62):
    """the Advisor on the comms: a holographic figure over the season's art, blurred and darkened behind her"""
    a = load_art(ART + bg); d = load_depth(ART + bg, a.shape); P = adv_img(pose); ph, pw = P.shape[:2]; c = np.array(col, np.float32) / 255.
    tint = P[..., :3] * .72 + c * .28 * P[..., :3].mean(2, keepdims=True) * 2.2; gl = cv2.GaussianBlur(P[..., 3], (0, 0), 18)[..., None]
    PH = np.concatenate([tint, P[..., 3:4], gl], 2).astype(np.float32)
    yy = np.arange(ph, dtype=np.float32)[:, None, None]; look = look or {}
    def fn(t, sh):
        u = eio(t / max(.01, sh.dur))
        bgi = plate_frame(a, d, .5, .5, 1.25 + .08 * u, .05, u - .5, 0)
        bgi = cv2.GaussianBlur(cv2.resize(bgi, (W // 4, H // 4)), (0, 0), 6); bgi = cv2.resize(bgi, (W, H)) * .42
        # her figure: a holo tint, scanlines drifting up, a soft flicker, a slow push in
        sc = 1 + .05 * u; fh, fw = int(ph * sc), int(pw * sc); fig = cv2.resize(PH, (fw, fh), interpolation=cv2.INTER_LINEAR)
        rgb, al, glow = fig[..., :3], fig[..., 3:4], fig[..., 4:5]
        scan = (.88 + .12 * np.sin((np.arange(fh, dtype=np.float32)[:, None, None] - t * 60) * .9)) * (.95 + .05 * math.sin(t * 13))
        x0 = int(W * side - fw / 2); y0 = H - fh - 120; img = bgi
        xa, xb = max(0, x0), min(W, x0 + fw); ya, yb = max(0, y0), min(H, y0 + fh)
        A = al[ya - y0:yb - y0, xa - x0:xb - x0] * .93; R = rgb[ya - y0:yb - y0, xa - x0:xb - x0] * scan[ya - y0:yb - y0]
        img[ya:yb, xa:xb] = img[ya:yb, xa:xb] * (1 - A) + R * A + glow[ya - y0:yb - y0, xa - x0:xb - x0] * c * .35 * (1 - A)
        img = grade(img, **dict(dict(sat=1.0, con=1.05, bloom=.25, vig=.5), **look))
        L = text_cached(('advl', label), [dict(t=label.upper(), kind='ui', size=32, y=170, col=tuple(int(x) for x in col), alpha=1, spacing=6, pill=True)])
        return grain(over(img, L, min(1, t / .5)), t)
    sh = Shot(dur, fn, tin=tin, kind=kind, lines=lines, lead=lead, name=name); sh.mood = mood; return sh

_SCAN = []
def scanlines():
    if not _SCAN:
        y = np.arange(H, dtype=np.float32); s = .92 + .08 * np.sin(y * 1.9); _SCAN.append(s[:, None, None].astype(np.float32))
    return _SCAN[0]
def comms(portrait, dur, lines=(), who='', where='', col=(255, 210, 150), c0=(.5, .42), c1=(.5, .4), z0=1.15, z1=1.25, look=None, parts=(), tin=.5, name='comms', mood='build', fog=None):
    """a field log as a transmission: the speaker's portrait, slow push, scanlines and a faint flicker, their name and post"""
    look = look or dict(sat=.92, con=1.08, bloom=.25, vig=.55)
    def ov(img, t, sh):
        fl = .96 + .04 * math.sin(t * 23) * math.sin(t * 7.3)
        img = img * scanlines() * fl
        if int(t * 30) % 97 == 3: img = np.roll(img, 6, 1)  # a rare horizontal glitch
        return img
    def tx(t, sh):
        al = fade_in_out(t, .25, sh.dur - .3, .4, .4)
        if al <= 0: return None
        return text_cached(('comms', who, where), [dict(t='', scrim=(60, 330), alpha=al), dict(t=where.upper(), kind='ui', size=28, y=140, col=col, alpha=al, spacing=6),
                                                    dict(t=who, kind='title', size=58, y=190, col=(250, 244, 230), alpha=al)])
    sh = plate(portrait, dur, c0=c0, c1=c1, z0=z0, z1=z1, par=.05, look=look, parts=parts, texts=tx, over_fn=ov, lines=lines, tin=tin, name=name, mood=mood, fog=fog)
    sh.radio = True; sh.amb = [('static', .12)]; return sh
