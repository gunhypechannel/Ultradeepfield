# Real-ESRGAN realesr-general-x4v3 (SRVGGNetCompact) in numpy, weights read from the .pth without torch
import sys, zipfile, pickle, numpy as np
from PIL import Image
def load_pth(p):
    z = zipfile.ZipFile(p); root = z.namelist()[0].split('/')[0]
    class St:
        def __init__(s, key, dt): s.key, s.dt = key, dt
    DT = {'FloatStorage': np.float32, 'HalfStorage': np.float16}
    class U(pickle.Unpickler):
        def find_class(s, mod, name):
            if name == '_rebuild_tensor_v2':
                def f(st, off, size, stride, *a):
                    arr = np.frombuffer(z.read(f'{root}/data/{st.key}'), dtype=st.dt)
                    return np.lib.stride_tricks.as_strided(arr[off:], shape=size, strides=[x * arr.itemsize for x in stride]).copy() if size else arr[off:off+1].copy()
                return f
            if name in DT: return name
            if mod == 'collections' and name == 'OrderedDict':
                import collections; return collections.OrderedDict
            return super().find_class(mod, name)
        def persistent_load(s, pid):
            _, typ, key, loc, n = pid; return St(key, DT.get(typ if isinstance(typ, str) else typ.__name__, np.float32))
    d = U(z.open(f'{root}/data.pkl')).load(); return d.get('params', d.get('params_ema', d))
def conv(x, w, b):   # x (C,H,W) padded by 1, w (O,C,3,3)
    C, H, W = x.shape; xp = np.pad(x, ((0, 0), (1, 1), (1, 1)), mode='edge')
    out = np.zeros((w.shape[0], H, W), np.float32)
    for i in range(3):
        for j in range(3): out += np.tensordot(w[:, :, i, j], xp[:, i:i + H, j:j + W], axes=(1, 0))
    return out + b[:, None, None]
def run(W, x):
    h = x; n = len([k for k in W if k.endswith('.weight') and W[k].ndim == 4])
    keys = sorted({int(k.split('.')[1]) for k in W}); 
    for k in keys:
        w = W[f'body.{k}.weight']
        if w.ndim == 4: h = conv(h, w, W[f'body.{k}.bias'])
        else: a = w.reshape(-1, 1, 1); h = np.where(h >= 0, h, h * a)
    c, H, Wd = h.shape; r = 4; h = h.reshape(3, r, r, H, Wd).transpose(0, 3, 1, 4, 2).reshape(3, H * r, Wd * r)
    return h + np.repeat(np.repeat(x, r, 1), r, 2)
def upscale(W, img, tile=96, pad=12):
    x = np.asarray(img.convert('RGB'), np.float32).transpose(2, 0, 1) / 255.; C, H, Wd = x.shape; out = np.zeros((3, H * 4, Wd * 4), np.float32)
    for y0 in range(0, H, tile):
        for x0 in range(0, Wd, tile):
            ya, yb, xa, xb = max(0, y0 - pad), min(H, y0 + tile + pad), max(0, x0 - pad), min(Wd, x0 + tile + pad)
            o = run(W, x[:, ya:yb, xa:xb]); y1, x1 = min(H, y0 + tile), min(Wd, x0 + tile)
            out[:, y0 * 4:y1 * 4, x0 * 4:x1 * 4] = o[:, (y0 - ya) * 4:(y0 - ya + y1 - y0) * 4, (x0 - xa) * 4:(x0 - xa + x1 - x0) * 4]
        print('row', y0, '/', H, flush=True)
    return Image.fromarray((np.clip(out, 0, 1).transpose(1, 2, 0) * 255 + .5).astype(np.uint8))
if __name__ == '__main__':
    W = load_pth(sys.argv[1]); print(len(W), list(W)[:4])
    upscale(W, Image.open(sys.argv[2])).save(sys.argv[3])
