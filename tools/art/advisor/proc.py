"""Build the Advisor's modest art from ElevenLabs previews (blobs.txt) into docs/art.
p_/n_/s_ were painted on chroma green and are keyed to alpha; h_, seasons and emb keep their painted backgrounds.
n_* / s_* mouth+blink frames keep the original face pixels above the collar so lip sync stays aligned."""
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
R = "/home/claude/ultradeepfield/docs/art/"
OUT = sys.argv[1] if len(sys.argv) > 1 else R
B = dict(l.split() for l in open("/home/claude/ultradeepfield/tools/art/advisor/blobs.txt"))
def key(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    gr = g - np.maximum(r, b)                     # greenness
    al = np.clip((70 - gr) / 50, 0, 1)            # >70 fully bg, <20 fully fg
    # only pixels connected to the border-green region count as background (keeps green glints inside)
    bgm = gr > 45; lab, n = ndimage.label(bgm); edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgc = np.isin(lab, list(edge)); near = ndimage.binary_dilation(bgc, iterations=3)
    al = np.where(near | (gr > 30), al, 1.0); al = np.where(bgc | (gr > 60), 0, al)  # enclosed green pockets (between arm and body) are background too
    al = ndimage.gaussian_filter(al, .6)
    # despill green
    m = np.maximum(r, b); g2 = np.where(g > m, m + (g - m) * .15, g)
    rgb = np.dstack([r, g2, b])
    return Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype(np.uint8), "RGBA")
def save(im, path, q=88):
    im.save(OUT + path, "WEBP", quality=q, method=6)
def cover(im, w, h):
    s = max(w / im.width, h / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2; return im.crop((x, y, x + w, y + h))
def unbar(im):
    a = np.asarray(im.convert("L")).astype(np.float32); h = a.shape[0]; wt = a > 228; col = np.maximum(wt[:int(h * .4)].mean(0), wt[int(h * .6):].mean(0)); ok = np.where(col < .6)[0]  # bar columns are near-white over most of the top or bottom
    runs = np.split(ok, np.where(np.diff(ok) > 1)[0] + 1); run = max(runs, key=len)  # the longest stretch of picture columns
    return im.crop((run[0] + 8, 0, run[-1] - 7, im.height))  # the painter letterboxed the narrow originals with white bars
done = []
for nm in ["p_alarm", "p_closed", "p_command", "p_cube", "p_defeated", "p_explain", "p_point", "p_ready", "p_salute", "p_talk", "p_victory", "p_welcome"]:
    o = Image.open(R + "adv/" + nm + ".webp"); k = key(Image.open(B[nm]))
    save(k.resize(o.size, Image.LANCZOS), "adv/" + nm + ".webp"); done.append(nm)
for nm in ["h_closed", "h_laugh", "h_laugh3", "h_laughc", "h_open"]:
    o = Image.open(R + "adv/" + nm + ".webp"); save(cover(Image.open(B[nm]).convert("RGB"), *o.size), "adv/" + nm + ".webp"); done.append(nm)
# talking heads: new collar below, original face above
for fam, frames, seam in [("n", ["n_0", "n_1", "n_b"], 318), ("s", ["s_0", "s_q", "s_b"], 272)]:
    o0 = Image.open(R + "adv/" + frames[0] + ".webp").convert("RGBA"); W, H = o0.size
    nw = key(Image.open(B[frames[0]])).resize((W, H), Image.LANCZOS)
    # align the new painting to the original on the face (luma, face box)
    A = np.asarray(o0.convert("L")).astype(np.float32)[40:seam, 60:W - 60]; Bm = np.asarray(nw.convert("L")).astype(np.float32)[40:seam, 60:W - 60]
    F = np.fft.fft2(A - A.mean()) * np.conj(np.fft.fft2(Bm - Bm.mean())); c = np.fft.ifft2(F / (np.abs(F) + 1e-6)).real
    dy, dx = np.unravel_index(np.argmax(c), c.shape); dy = dy - c.shape[0] if dy > c.shape[0] // 2 else dy; dx = dx - c.shape[1] if dx > c.shape[1] // 2 else dx
    dy, dx = int(np.clip(dy, -20, 20)), int(np.clip(dx, -20, 20)); print(fam, "shift", dx, dy)
    nwa = np.asarray(nw).astype(np.float32); nwa = np.roll(nwa, (dy, dx), (0, 1))
    yy = np.arange(H)[:, None]; m = np.clip((seam + 12 - yy) / 24, 0, 1)[..., None]  # 1 above seam, 0 below
    for f in frames:
        of = np.asarray(Image.open(R + "adv/" + f + ".webp").convert("RGBA")).astype(np.float32)
        out = of * m + nwa * (1 - m)
        save(Image.fromarray(out.clip(0, 255).astype(np.uint8), "RGBA"), "adv/" + f + ".webp"); done.append(f)
for nm in ["s%d-adv" % i for i in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27)] + ["s9-adv-alt"]:
    o = Image.open(R + "season/" + nm + ".webp"); save(cover(unbar(Image.open(B[nm]).convert("RGB")), *o.size), "season/" + nm + ".webp"); done.append(nm)
o = Image.open(R + "emb/b853a9eedf2b2e79.webp"); save(cover(unbar(Image.open(B["emb_b853"]).convert("RGB")), *o.size), "emb/b853a9eedf2b2e79.webp"); done.append("emb_b853")
o = Image.open(R + "emb/12ecf6f7a80f2dc7.webp"); save(cover(Image.open(B["emb_12ec"]).convert("RGB"), *o.size), "emb/12ecf6f7a80f2dc7.webp"); done.append("emb_12ec")
print(len(done), "written")
