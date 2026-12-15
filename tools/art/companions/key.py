"""Key a companion painted on pure black into a transparent webp.
Background = near-black pixels connected to the border (flood fill), so dark parts inside the silhouette stay solid.
In the background region alpha follows brightness, so glows and sparks fade out softly instead of being cut."""
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
def key(src, dst, size=384, pockets=True):
    im = Image.open(src).convert("RGB"); a = np.asarray(im).astype(np.float32) / 255
    mx = a.max(axis=2)
    dark = mx < 0.13
    lab, n = ndimage.label(dark)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    # enclosed pockets of pure black (gaps between rings and body) are background too; small dark details (pupils) stay
    lab2, n2 = ndimage.label(mx < 0.07); sizes = ndimage.sum(np.ones_like(mx), lab2, range(1, n2 + 1))
    big = [i + 1 for i, v in enumerate(sizes) if v > mx.size * 0.0025]
    if big and pockets: bg |= ndimage.binary_dilation(np.isin(lab2, big), iterations=1) & dark
    # grow the solid region slightly so the rim does not go thin, then make a soft transition band
    solid = ~bg
    solid = ndimage.binary_opening(solid, iterations=1)
    dist = ndimage.distance_transform_edt(~solid)
    lum = np.clip((mx - 0.02) / 0.5, 0, 1) ** 0.9
    alpha = np.where(solid, 1.0, np.clip(np.maximum(lum, 1 - dist / 2.5), 0, 1))
    alpha = np.where(~solid & (dist > 2.5), lum, alpha)
    rgb = np.where(alpha[..., None] > 0.001, np.clip(a / np.maximum(alpha[..., None], 1e-3), 0, 1), 0)
    rgb = np.where(solid[..., None], a, rgb)
    out = np.dstack([rgb, alpha]); o = Image.fromarray((out * 255).round().astype(np.uint8), "RGBA")
    bb = o.getchannel("A").point(lambda v: 255 if v > 10 else 0).getbbox()
    if bb:
        x0, y0, x1, y1 = bb; c = max(x1 - x0, y1 - y0) * 1.08; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        o = o.crop((int(cx - c / 2), int(cy - c / 2), int(cx + c / 2), int(cy + c / 2)))
    o = o.resize((size, size), Image.LANCZOS); o.save(dst, "WEBP", quality=88, method=6)
if __name__ == "__main__":
    key(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 384)
