# sf.py: the season-film compositor. Shots are pure functions of time (random access), so crossfades just evaluate two shots.
# Frames 1080x1920 @30, one encoded file per shot (with its incoming transition), joined with the concat demuxer; audio mixed separately.
import numpy as np, cv2, os, json, subprocess, math, hashlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H, FPS = 1080, 1920, 30
FD = '/tmp/sf/fonts/'
def font(kind, size):
    f = {'title': 'cinzel-latin-700-normal.ttf', 'title5': 'cinzel-latin-500-normal.ttf', 'ui': 'oxanium-latin-600-normal.ttf', 'ui8': 'oxanium-latin-800-normal.ttf',
         'cap': 'barlow-semi-condensed-latin-600-normal.ttf', 'cap5': 'barlow-semi-condensed-latin-500-normal.ttf'}[kind]
    return ImageFont.truetype(FD + f, size)
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def eio(u): u = min(1, max(0, u)); return .5 - .5 * math.cos(math.pi * u)
def lerp(a, b, u): return a + (b - a) * u
def hexrgb(h): h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255.

# ---------------- images ----------------
_IMC = {}
def load_art(path, minh=1920):
    if path in _IMC: return _IMC[path]
    import sys; sys.path.insert(0, '/tmp/sf/lib'); from up import cached
    im = cached(path, minh); a = np.asarray(im, np.float32) / 255.; _IMC[path] = a; return a
def load_depth(path, shape, dpath=None):
    h, w = shape[:2]
    if dpath and os.path.exists(dpath):
        d = np.asarray(Image.open(dpath).convert('L').resize((w, h), Image.BICUBIC), np.float32) / 255.
    else:  # synthetic: lower = nearer, bright/saturated = nearer, smoothed
        a = load_art(path); g = cv2.cvtColor((a * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32) / 255.
        v = cv2.GaussianBlur(g[..., 2] * .6 + g[..., 1] * .4, (0, 0), w / 40); yy = np.linspace(0, 1, h)[:, None] * np.ones((1, w))
        d = .55 * yy + .45 * (v - v.min()) / (np.ptp(v) + 1e-6)
    return cv2.GaussianBlur(d, (0, 0), max(2, w / 300))

def plate_frame(a, d, cx, cy, zoom, par, ox, oy, rot=0., want_depth=False):
    """the art a (h,w,3) seen through a W x H window centred at (cx,cy) in [0,1] art coords, zoom = window covers art height/zoom...
    parallax: near pixels (d->1) shift by par*(ox,oy) more than far ones"""
    h, w = a.shape[:2]
    s = max(W / w, H / h) * zoom  # art px -> out px
    xs = (np.arange(W, dtype=np.float32) - W / 2) / s; ys = (np.arange(H, dtype=np.float32) - H / 2) / s
    X, Y = np.meshgrid(xs, ys)
    if rot:
        c, sn = math.cos(rot), math.sin(rot); X, Y = X * c - Y * sn, X * sn + Y * c
    X = X + cx * w; Y = Y + cy * h
    dd = None
    if par or want_depth:
        dd = cv2.remap(d.astype(np.float32), X.astype(np.float32), Y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        if par: X = X - par * (dd - .5) * ox * w; Y = Y - par * (dd - .5) * oy * h
    out = cv2.remap(a, X.astype(np.float32), Y.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    return (out, dd) if want_depth else out

# ---------------- looks ----------------
def grade(img, tint=(1, 1, 1), lift=(0, 0, 0), sat=1., con=1., exp=1., bloom=0., vig=.35):
    x = img * exp
    if bloom:
        hi = np.clip(x - .55, 0, 1); b = cv2.resize(hi, (W // 4, H // 4)); b = cv2.GaussianBlur(b, (0, 0), 9); x = x + bloom * cv2.resize(b, (W, H))
    x = x * np.array(tint, np.float32) + np.array(lift, np.float32)
    if sat != 1: l = x.mean(2, keepdims=True); x = l + (x - l) * sat
    if con != 1: x = (x - .5) * con + .5
    if vig: x = x * VIG(vig)
    return x
_VG = {}
def VIG(k):
    if k not in _VG:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); r = np.sqrt(((xx - W / 2) / (W * .62)) ** 2 + ((yy - H / 2) / (H * .62)) ** 2)
        _VG[k] = (1 - k * np.clip(r - .35, 0, 1) ** 1.6)[..., None]
    return _VG[k]
_GR = []
def grain(img, t, amt=.012):
    if not _GR:
        rng = np.random.default_rng(3)
        for i in range(24): _GR.append(cv2.resize(rng.standard_normal((H // 2, W // 2)).astype(np.float32), (W, H))[..., None])
    return img + amt * _GR[int(t * FPS) % 24]

class Particles:
    """drifting glowing motes (spores, embers, ash, dust): positions are a pure function of t"""
    def __init__(s, n, col, seed=1, size=(2, 9), vel=(0, -.02), spread=.015, glow=1.2, depth=True, flicker=.4):
        r = np.random.default_rng(seed); s.p = r.random((n, 2)).astype(np.float32); s.z = r.random(n).astype(np.float32)
        s.ph = r.random(n) * 6.28; s.col = np.array(col, np.float32); s.size = size; s.vel = np.array(vel, np.float32); s.spread = spread; s.glow = glow; s.fl = flicker
    def layer(s, t, amt=1., push=(0, 0)):
        L = np.zeros((H // 2, W // 2, 3), np.float32); k = .5 + s.z * .9
        x = (s.p[:, 0] + (s.vel[0] * t + push[0]) * k + np.sin(t * .4 + s.ph) * s.spread) % 1
        y = (s.p[:, 1] + (s.vel[1] * t + push[1]) * k + np.cos(t * .33 + s.ph) * s.spread) % 1
        rr = np.maximum(1, ((s.size[0] + (s.size[1] - s.size[0]) * s.z) / 2).astype(int)); b = amt * (1 - s.fl + s.fl * (.5 + .5 * np.sin(t * 2.1 + s.ph)))
        xi = (x * W / 2).astype(int); yi = (y * H / 2).astype(int)
        for i in range(len(x)): cv2.circle(L, (xi[i], yi[i]), int(rr[i]), (s.col * b[i]).tolist(), -1, cv2.LINE_8)
        g = cv2.GaussianBlur(L, (0, 0), 3) * s.glow + L * .6
        return cv2.resize(g, (W, H), interpolation=cv2.INTER_LINEAR)

# ---------------- text ----------------
def text_layer(items):
    """items: list of dict(t=text, kind, size, y, col, alpha, spacing, x=None centre, shadow, wrap) -> RGBA float layer"""
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    for it in items:
        a = it.get('alpha', 1.)
        if a <= .003: continue
        if it.get('scrim'):
            y0, y1 = it['scrim']; sc = Image.new('RGBA', (W // 4, H // 4), (0, 0, 0, 0)); sd = ImageDraw.Draw(sc)
            sd.ellipse((-W // 16, y0 // 4, W // 4 + W // 16, y1 // 4), fill=(0, 0, 0, int(190 * a))); sc = sc.filter(ImageFilter.GaussianBlur(14)).resize((W, H), Image.BILINEAR)
            im.alpha_composite(sc); continue
        f = font(it.get('kind', 'cap'), it.get('size', 44)); col = it.get('col', (255, 255, 255)); sp = it.get('spacing', 0)
        lines = wrap(it['t'], f, it.get('wrap', W - 140), sp)
        y = it['y']; lh = it.get('lh', int(f.size * 1.28))
        if it.get('pill'):
            tw = max(twidth(ln, f, sp) for ln in lines); px = (W - tw) / 2
            pl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); pd = ImageDraw.Draw(pl)
            pd.rounded_rectangle((px - 26, y - 14, px + tw + 26, y + lh * len(lines) + 4), radius=10, fill=(4, 8, 12, int(170 * a)), outline=tuple(int(c) for c in col) + (int(110 * a),), width=2)
            im.alpha_composite(pl)
        for ln in lines:
            tw = twidth(ln, f, sp); x = it.get('x', (W - tw) / 2)
            if it.get('shadow', True):
                sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh); drawsp(sd, x, y + 3, ln, f, (0, 0, 0, int(220 * a)), sp)
                im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
            drawsp(dr, x, y, ln, f, tuple(int(c) for c in col) + (int(255 * a),), sp); y += lh
    return np.asarray(im, np.float32) / 255.
def twidth(s, f, sp): return sum(f.getlength(ch) + sp for ch in s) - sp if sp else f.getlength(s)
def drawsp(dr, x, y, s, f, col, sp):
    if not sp: dr.text((x, y), s, font=f, fill=col); return
    for ch in s: dr.text((x, y), ch, font=f, fill=col); x += f.getlength(ch) + sp
def wrap(s, f, maxw, sp=0):
    out, cur = [], ''
    for wd in s.split(' '):
        tr = (cur + ' ' + wd).strip()
        if twidth(tr, f, sp) > maxw and cur: out.append(cur); cur = wd
        else: cur = tr
    if cur: out.append(cur)
    return out
class Lyr:
    """an RGBA text layer cropped to its bounding box"""
    def __init__(s, rgba):
        a = rgba[..., 3]; ys, xs = np.nonzero(a > .002)
        if len(ys) == 0: s.box = None; return
        s.box = (ys.min(), ys.max() + 1, xs.min(), xs.max() + 1); y0, y1, x0, x1 = s.box; s.d = rgba[y0:y1, x0:x1].copy()
def over(img, L, al=1.):
    if type(L).__name__ == 'Multi':
        for x in L.L: img = over(img, x, al)
        return img
    if isinstance(L, Faded): al = al * L.al; L = L.L
    if isinstance(L, np.ndarray): L = Lyr(L)
    if L.box is None or al <= 0: return img
    y0, y1, x0, x1 = L.box; a = L.d[..., 3:4] * al; img = img.copy() if not img.flags.writeable else img
    img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - a) + L.d[..., :3] * a; return img
_TXC = {}
class Faded:
    def __init__(s, L, al): s.L, s.al = L, al
def text_cached(key, items):
    """cache the layer at full opacity; the items' common alpha becomes a fade applied at composite time"""
    al = max([it.get('alpha', 1.) for it in items] + [0])
    k2 = tuple(x for x in (key if isinstance(key, tuple) else (key,)) if not isinstance(x, float))
    if k2 not in _TXC:
        if len(_TXC) > 80: _TXC.clear()
        its = [dict(it, alpha=(it.get('alpha', 1.) / al if al > 0 else 1.)) for it in items]
        _TXC[k2] = Lyr(text_layer(its))
    return Faded(_TXC[k2], al)

# ---------------- audio ----------------
VO = '/home/claude/udf-media/voice/'  # v1067 the clips live in the media repo
def vkey(s):
    h = 2166136261
    for ch in s: h ^= ord(ch); h = (h * 16777619) & 0xffffffff
    return np.base_repr(h, 36).lower()
_DUR = {}
def vdur(line):
    k = vkey(line)
    if k not in _DUR:
        p = VO + k + '.mp3'
        _DUR[k] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout or 0) if os.path.exists(p) else 0
    return _DUR[k]

_CB = []
def CAPBAND():
    if not _CB:
        y = np.arange(H, dtype=np.float32); k = np.clip((y - (H - 520)) / 260, 0, 1); _CB.append((1 - .55 * k * np.clip((H - 60 - y) / 200 + 1, 0, 1))[:, None, None])
    return _CB[0]
# ---------------- the film ----------------
class Shot:
    def __init__(s, dur, fn, tin=.6, kind='x', lines=(), lead=.5, name=''):
        s.dur, s.fn, s.tin, s.kind, s.lines, s.lead, s.name = dur, fn, tin, kind, list(lines), lead, name
class Film:
    def __init__(s, name, out_dir):
        s.name = name; s.dir = out_dir; os.makedirs(out_dir, exist_ok=True); s.shots = []; s.sfx = []; s.music = []; s.caps = []
    def add(s, shot): s.shots.append(shot); return shot
    def layout(s):
        """shot start times; a shot with lines lasts at least lead + its lines + gaps; lines are placed on the timeline"""
        t = 0.; s.vo = []
        for i, sh in enumerate(s.shots):
            st = t - (sh.tin if i else 0); sh.t0 = max(0., st); tl = sh.t0 + sh.lead
            for ln in sh.lines:
                if isinstance(ln, tuple): ln, gap = ln
                else: gap = .45
                d = vdur(ln)
                if d <= 0: print('NO VOICE:', ln[:60]); continue
                s.vo.append((tl, ln, d, getattr(sh, 'radio', False))); tl += d + gap
            need = tl - sh.t0 + .3 if sh.lines else 0; sh.dur = max(sh.dur, need); t = sh.t0 + sh.dur
        s.T = t; return t
    def frame(s, t):
        act = [sh for sh in s.shots if sh.t0 <= t < sh.t0 + sh.dur]
        if not act: return np.zeros((H, W, 3), np.float32)
        out = None
        for sh in act:
            img = sh.fn(t - sh.t0, sh)
            if out is None: out = img; continue
            u = (t - sh.t0) / max(1e-3, sh.tin)
            if sh.kind == 'dip':  # through black
                out = out * max(0, 1 - 2 * u) if u < .5 else img * (2 * u - 1)
            else: out = out * (1 - ease(u)) + img * ease(u)
        return out
    def caption_layer(s, t):
        cur = [v for v in s.vo if v[0] - .1 <= t < v[0] + v[2] + .25]
        if not cur: return None
        t0, ln, d = cur[0][:3]; a = min(1, (t - t0 + .1) / .25, (t0 + d + .25 - t) / .25)
        return text_cached(('cap', ln, round(a, 2)), [dict(t=ln, kind='cap', size=48, y=H - 340, col=(244, 240, 232), alpha=a, wrap=W - 160, lh=60)])
    def render(s, only=None, caps=True):
        s.layout(); files = []
        for i, sh in enumerate(s.shots):
            a = sh.t0; b = s.shots[i + 1].t0 if i + 1 < len(s.shots) else s.T
            f = f'{s.dir}/shot{i:02d}.mp4'; files.append(f)
            if only is not None and i not in only and os.path.exists(f): continue
            p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', f + '.tmp.mp4'], stdin=subprocess.PIPE)
            n0, n1 = int(round(a * FPS)), int(round(b * FPS))
            for n in range(n0, n1):
                t = n / FPS; img = s.frame(t)
                if caps:
                    cl = s.caption_layer(t)
                    if cl is not None: img = img * CAPBAND(); img = over(img, cl)
                p.stdin.write((np.clip(img, 0, 1) * 255 + .5).astype(np.uint8).tobytes())
            p.stdin.close(); p.wait(); os.replace(f + '.tmp.mp4', f); print('shot', i, sh.name, round(a, 2), round(b, 2), flush=True)
        open(f'{s.dir}/list.txt', 'w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in files))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{s.dir}/list.txt', '-c', 'copy', f'{s.dir}/video.mp4'], check=True)
    def still(s, t, path):
        s.layout(); img = s.frame(t); cl = s.caption_layer(t)
        if cl is not None: img = img * CAPBAND(); img = over(img, cl)
        Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(path, quality=88)
    # ----- audio -----
    def sections(s):
        s.layout(); out = []
        for i, sh in enumerate(s.shots):
            b = s.shots[i + 1].t0 if i + 1 < len(s.shots) else s.T
            m = getattr(sh, 'mood', 'build')
            if out and out[-1][2] == m: out[-1] = (out[-1][0], b, m)
            else: out.append((sh.t0, b, m))
        return out
    def mix(s, out):
        """voice + music beds (with fades) + sfx; music ducks under the voice; loudness -15 LUFS"""
        s.layout(); T = s.T + .5; ins = []; fl = []; k = 0
        def add(path, t, gain=1., fi=0., fo=0., dur=None, ss=0., loop=False, rate=None, radio=False):
            nonlocal k
            ins.extend((['-stream_loop', '-1'] if loop else []) + ['-i', path]); ch = f'[{k}:a]aresample=44100,aformat=channel_layouts=stereo'
            if radio: ch += ',highpass=f=320,lowpass=f=3600,acompressor=threshold=-22dB:ratio=4:attack=5:release=80:makeup=2.2,aecho=0.6:0.3:18:0.18'
            if ss or dur: ch += f',atrim={ss}:{ss + (dur or 9999)},asetpts=PTS-STARTPTS'
            if fi: ch += f',afade=t=in:d={fi}'
            if fo and dur: ch += f',afade=t=out:st={max(0, dur - fo)}:d={fo}'
            ch += f',volume={gain},adelay={int(t * 1000)}|{int(t * 1000)},apad'; fl.append(ch + f'[i{k}]'); k += 1; return f'[i{k - 1}]'
        vo = [add(VO + vkey(v[1]) + '.mp3', v[0], 1.0, radio=v[3]) for v in s.vo]
        amb = []
        for i, sh in enumerate(s.shots):
            b_ = s.shots[i + 1].t0 + (s.shots[i + 1].tin if i + 1 < len(s.shots) else 0) if i + 1 < len(s.shots) else s.T
            for nm, g in getattr(sh, 'amb', []):
                dd = max(.5, b_ - sh.t0); amb.append(dict(path=f'/tmp/sf/sfx/{nm}.wav', t=sh.t0, gain=g, dur=dd, fi=min(1., dd / 3), fo=min(1.2, dd / 3), loop=True))
            if getattr(sh, 'radio', False):
                for v in s.vo:
                    if sh.t0 <= v[0] < b_: amb.append(dict(path='/tmp/sf/sfx/static.wav', t=max(0, v[0] - .25), gain=.18, dur=v[2] + .5, fi=.15, fo=.3, loop=True))
        s.sfx = list(s.sfx) + amb
        mu = [add(m['path'], m['t'], m.get('gain', .5), m.get('fi', 1.5), m.get('fo', 2.5), m['dur'], m.get('ss', 0), m.get('loop', False)) for m in s.music]
        fx = [add(x['path'], x['t'], x.get('gain', .8), x.get('fi', 0), x.get('fo', 0), x.get('dur'), x.get('ss', 0), x.get('loop', False)) for x in s.sfx]
        def bus(L, name):
            if not L: fl.append(f'anullsrc=r=44100:cl=stereo,atrim=0:{T}[{name}]'); return
            fl.append(''.join(L) + f'amix=inputs={len(L)}:normalize=0:duration=longest,atrim=0:{T}[{name}]')
        bus(vo, 'v'); bus(mu, 'm'); bus(fx, 'x')
        fl.append('[v]asplit=2[v1][vk]'); fl.append('[m][vk]sidechaincompress=threshold=0.015:ratio=10:attack=60:release=700[md]')
        fl.append('[md][x][v1]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.9[a]')
        open(f'{s.dir}/mix.txt', 'w').write(';'.join(fl))
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y'] + ins + ['-filter_complex_script', f'{s.dir}/mix.txt', '-map', '[a]', '-ar', '44100', f'{s.dir}/mix.wav'], check=True)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{s.dir}/mix.wav', '-af', 'loudnorm=I=-15:TP=-1.2:LRA=12', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', f'{s.dir}/mix.m4a'], check=True)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{s.dir}/video.mp4', '-i', f'{s.dir}/mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', out + '.tmp.mp4'], check=True)
        os.replace(out + '.tmp.mp4', out)
        print('film', out, round(s.T, 1))
