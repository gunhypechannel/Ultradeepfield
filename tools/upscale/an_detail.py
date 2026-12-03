import json, numpy as np
from PIL import Image, ImageFilter
C = json.load(open('/home/claude/ultradeepfield/tools/art_src/an/crops/crops.json'))
D = '/home/claude/ultradeepfield/docs/art/an/'
import os; os.makedirs(D + 'd', exist_ok=True)
for k, (f, x0, y0, x1, y1) in C.items():
    src = '/tmp/esr/out/%s.png' % k
    if not os.path.exists(src): print('missing', k); continue
    base = Image.open(D + f + '.webp'); bw, bh = base.size
    tw, th = round((x1 - x0) * bw * 3), round((y1 - y0) * bh * 3)
    im = Image.open(src).convert('RGB').resize((tw, th), Image.LANCZOS)
    # the edges fade over 9% of each side, eased, so the close-up melts into the painting
    yy, xx = np.mgrid[0:th, 0:tw].astype(np.float32); fx = np.minimum(xx, tw - 1 - xx) / (tw * .09); fy = np.minimum(yy, th - 1 - yy) / (th * .09)
    a = np.clip(np.minimum(fx, fy), 0, 1); a = a * a * (3 - 2 * a)
    rgba = np.dstack([np.asarray(im), (a * 255).astype(np.uint8)])
    Image.fromarray(rgba, 'RGBA').save(D + 'd/%s.webp' % k, quality=84, method=6)
    print(k, (tw, th), os.path.getsize(D + 'd/%s.webp' % k))
