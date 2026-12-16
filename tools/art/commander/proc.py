"""Build the modest android / mystic commander art from ElevenLabs previews (blobs.txt) into docs/avatars.
full/*: painted on chroma green, keyed by colour distance from the sampled background (so green glows and leaves inside the
figure survive), cropped to the figure, scaled to the original 1400 px height; full/t/* thumbnails are the same at 260 px.
Portraits (avatars/*.webp, 512x512 RGB) keep their painted backgrounds and are resized."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
R = "/home/claude/ultradeepfield/docs/avatars/"
OUT = sys.argv[1] if len(sys.argv) > 1 else R
B = dict(l.split() for l in open("/home/claude/ultradeepfield/tools/art/commander/blobs.txt"))
def key(im, unmix=True):
    a = np.asarray(im.convert("RGB")).astype(np.float32); h, w, _ = a.shape
    edge = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    bg = np.median(edge, 0); d = np.sqrt(((a - bg) ** 2).sum(-1))
    al = np.clip((d - 38) / 40, 0, 1)                          # <38 background, >78 figure
    # background must be connected to the border (a green leaf or glow inside the figure stays), plus enclosed pockets that match closely
    bgm = d < 52; lab, n = ndimage.label(bgm); ed = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgc = np.isin(lab, list(ed)); pocket = (d < 30) & ~bgc
    big = ndimage.binary_opening(pocket, iterations=3)           # only sizeable flat-green pockets (between arm and body)
    near = ndimage.binary_dilation(bgc | big, iterations=2)
    al = np.where(near, al, 1.0); al = np.where(bgc | big, 0, al); al = ndimage.gaussian_filter(al, .7)
    if unmix:  # translucent effects (swirls, shields) painted over the green: take the green back out of them
        bgE = bg[1] - max(bg[0], bg[2]); e = a[..., 1] - np.maximum(a[..., 0], a[..., 2])
        mix = np.clip(1 - (e - 12) / max(bgE - 12, 1), 0, 1)           # 1: no green in it, 0: pure background
        mix = np.where(e > 12, mix, 1.0); mf = np.maximum(mix, .02)[..., None]
        a = np.where((mix < 1)[..., None], np.clip((a - (1 - mf) * bg) / mf, 0, 255), a); al = al * mix
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.maximum(r, b)
    spill = np.clip(1 - al, 0, 1) * 1.0 + .25                      # despill strongest on the soft edge
    g2 = np.where((g > m) & (al < .98), m + (g - m) * np.clip(1 - spill, 0, 1), g)
    return Image.fromarray(np.dstack([r, g2, b, al * 255]).clip(0, 255).astype(np.uint8), "RGBA")
def save(im, path, q=88):
    im.save(OUT + path, "WEBP", quality=q, method=6)
done = []
for k, p in B.items():
    if k.startswith("full/"):
        nm = k[5:]; o = Image.open(R + "full/" + nm + ".webp"); ob = o.getchannel("A").getbbox(); top = ob[1]
        im = key(Image.open(p), nm not in ("o_android_omega", "o_mystic_convergence")); bb = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox(); fig = im.crop(bb)
        H = o.height - top; s = H / fig.height; fig = fig.resize((max(1, round(fig.width * s)), H), Image.LANCZOS)
        W = fig.width + 2 * max(ob[0], 8); c = Image.new("RGBA", (W, o.height), (0, 0, 0, 0)); c.alpha_composite(fig, ((W - fig.width) // 2, top))
        save(c, "full/" + nm + ".webp"); save(c.resize((max(1, round(W * 260 / o.height)), 260), Image.LANCZOS), "full/t/" + nm + ".webp"); done.append(k)
    else:
        o = Image.open(R + k + ".webp"); im = Image.open(p).convert("RGB")
        g = np.asarray(im.convert("L")).astype(np.float32); col = g.std(0); x0 = 0
        while x0 < 120 and col[x0] < 3 and g[:, x0].mean() < 30: x0 += 1   # the painter left a flat black strip on the left of two of them
        if x0: x0 += 4; im = im.crop((x0, 0, im.width, im.height - x0))
        save(im.resize(o.size, Image.LANCZOS), k + ".webp"); done.append(k)
print(len(done), "written")
