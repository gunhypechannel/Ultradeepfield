# v902: the five event seasons get their own cosmetics sets (20-24) and final-reward planet skins, cut from the owner's paintings.
# Sets 20-21: The Neverending Punishment (Anima), 22-24: The Firstborn Pantheon. The Advisor outfits are placeholders (a re-tint of her
# first outfit, like set 19's) until the owner's own outfit art arrives.
import numpy as np, os
from PIL import Image, ImageFilter, ImageEnhance, ImageOps
R = "/home/claude/ultradeepfield/"; SK = R + "docs/skins/"; SE = R + "docs/art/season/"
def crop(f, box):
    im = Image.open(R + f).convert("RGB"); W, H = im.size; return im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)))
def skin(key, tex, glow):
    # the map: the painting crop, mirrored so the seam meets itself; the disc: that map on a lit sphere with a rim of the season's glow
    tex = tex.resize((512, 512), Image.LANCZOS); m = Image.new("RGB", (1024, 512)); m.paste(tex, (0, 0)); m.paste(ImageOps.mirror(tex), (512, 0))
    m = m.filter(ImageFilter.UnsharpMask(2, 60, 2)); m.save(SK + key + "-map.webp", quality=86, method=6)
    M = np.asarray(m).astype(np.float32) / 255; N = 1024; yy, xx = np.mgrid[0:N, 0:N]; X = (xx - 512) / 348; Y = (yy - 512) / 348; r2 = X * X + Y * Y; ins = r2 <= 1
    Z = np.sqrt(np.clip(1 - r2, 0, 1)); lat = np.arcsin(np.clip(-Y, -1, 1)); lon = np.arctan2(X, Z) + .4
    u = ((lon / (2 * np.pi)) % 1 * 1023).astype(int); v = ((.5 - lat / np.pi) * 511).astype(int); col = M[np.clip(v, 0, 511), np.clip(u, 0, 1023)]
    L = np.clip(.25 + .9 * np.clip(-.45 * X - .55 * Y + .7 * Z, 0, 1), 0, 1.15); col = col * L[..., None]
    g = np.array([int(glow[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; r = np.sqrt(r2) * 348
    rim = np.clip(1 - np.abs(r - 348) / 26, 0, 1) ** 2; col = np.where(ins[..., None], col + g * rim[..., None] * .6, g)
    halo = np.clip(1 - (r - 348) / 120, 0, 1) ** 2.2 * (~ins); A = np.where(ins, np.clip((349 - r) / 2.5, 0, 1), halo * .85)
    Image.fromarray((np.dstack([np.clip(col, 0, 1), A]) * 255).round().astype(np.uint8), "RGBA").save(SK + key + ".webp", quality=90, method=6)
    return Image.open(SK + key + ".webp")
def tint(im, col, k=.55):
    g = ImageOps.grayscale(im.convert("RGB")); c = ImageOps.colorize(g, "#05040a", col, mid=None); return Image.blend(im.convert("RGB"), c, k)
def frame(col, n):
    f = Image.open(SE + "s20-frame.webp").convert("RGBA"); a = f.split()[3]; t = tint(f.convert("RGB"), col, .7).convert("RGBA"); t.putalpha(a); t.save(SE + f"s{n}-frame.webp", quality=90, method=6)
def token(disc, n):
    t = disc.resize((150, 150), Image.LANCZOS); o = Image.new("RGBA", (160, 160)); o.paste(t, (5, 5), t)
    ring = Image.open(SE + f"s{n}-frame.webp").convert("RGBA").resize((160, 160), Image.LANCZOS); o.alpha_composite(ring); o.save(SE + f"s{n}-token.webp", quality=90, method=6)
def banner(im, n):
    W, H = im.size; t = 1600 / 533; im = im.crop((int((W - H * t) / 2), 0, int((W + H * t) / 2), H)) if W / H > t else im.crop((0, int((H - W / t) / 2), W, int((H + W / t) / 2)))
    im.resize((1600, 533), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 50, 2)).save(SE + f"s{n}-banner.webp", quality=84, method=6)
def adv(col, n): tint(Image.open(SE + "s1-adv.webp"), col, .5).save(SE + f"s{n}-adv.webp", quality=84, method=6)
SETS = [  # n (file number = set + 1), skin key, glow, skin crop, banner crop   (v903: the Pantheon as five seasons)
  (21, "chainworld", "#e8c26a", ("tools/art_src/an/anima_sealed.webp", (.38, .28, .98, .62)), ("docs/art/an/season_anima_banner.webp", (0, 0, 1, 1))),
  (22, "eternity", "#ff7a3a", ("tools/art_src/an/anima_awakened.webp", (.15, .62, .85, .98)), ("tools/art_src/an/anima_awakened.webp", (0, .02, 1, .5))),
  (23, "solarion", "#ffb04a", ("tools/art_src/pn/sol.webp", (.25, .2, .75, .55)), ("tools/art_src/pn/sol.webp", (0, .1, 1, .55))),
  (24, "aurelion", "#9fd4ff", ("tools/art_src/pn/aur.webp", (.2, .3, .8, .7)), ("tools/art_src/pn/aur.webp", (0, .1, 1, .5))),
  (25, "shivara", "#cfe6ff", ("tools/art_src/pn/shv_r.webp", (.2, .35, .8, .75)), ("tools/art_src/pn/shv_r.webp", (0, .15, 1, .55))),
  (26, "quetzal", "#6ae8ff", ("tools/art_src/pn/qtz_r.webp", (.2, .3, .8, .7)), ("tools/art_src/pn/qtz_r.webp", (0, .1, 1, .5))),
  (27, "ifryx", "#ff3a2a", ("tools/art_src/pn/ifx_f.webp", (.25, .25, .75, .6)), ("tools/art_src/pn/ifx_f.webp", (0, .1, 1, .55)))]
for n, key, glow, sc, bc in SETS:
    d = skin(key, crop(*sc), glow); frame(glow, n); token(d, n); banner(crop(*bc), n); adv(glow, n); print(n, key)
