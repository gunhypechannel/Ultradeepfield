"""v897 the Firstborn Pantheon's card art, from the owner's twelve paintings (tools/art_src/pn): a portrait (640 wide), a wide crop for the
sheet header (960x480, _w) and a thumbnail (_t) for each form; Ifryx's Celestial Flame (no painting yet) is the Infernal painting carried
into ivory and white-gold. python3 tools/art/pn_art.py [attachments dir]"""
import sys, os
from PIL import Image
import numpy as np
A = sys.argv[1] if len(sys.argv) > 1 else None
M = {'sol': 'a96bb7a5', 'nex': '08583e5e', 'ves': 'b6ee2990', 'xer': 'a29d0fa8', 'qtz_r': '4a424df3', 'shv_r': '262ca2e8', 'aur': '8d438aeb', 'qtz_f': '9298eb95', 'tha': 'f1f4534d', 'aur_s': '338fc6e7', 'shv_f': '02923b7b', 'ifx_f': 'fbb34e9c'}
YC = {'sol': .4, 'nex': .35, 'ves': .45, 'xer': .35, 'qtz_r': .3, 'shv_r': .35, 'aur': .38, 'qtz_f': .35, 'tha': .3, 'aur_s': .38, 'shv_f': .33, 'ifx_f': .32, 'ifx_r': .32}
def out(k, im):
    im.save(f'tools/art_src/pn/{k}.webp', quality=90); W, H = im.size
    if W > H:
        p = im.resize((960, int(960 * H / W)), Image.LANCZOS); y0 = max(0, (p.height - 480) // 2); w = p.crop((0, y0, 960, y0 + 480))
    else:
        p = im.resize((640, int(640 * H / W)), Image.LANCZOS); w0 = im.resize((960, int(960 * H / W)), Image.LANCZOS); yc = int(w0.height * YC[k]); y0 = max(0, min(w0.height - 480, yc - 240)); w = w0.crop((0, y0, 960, y0 + 480))
    p.save(f'docs/art/pn/{k}.webp', quality=80); w.save(f'docs/art/pn/{k}_w.webp', quality=80); im.resize((200, int(200 * H / W)), Image.LANCZOS).save(f'docs/art/pn/{k}_t.webp', quality=78)
src = lambda k: Image.open(os.path.join(A, M[k] + '-image.png')).convert('RGB') if A else Image.open(f'tools/art_src/pn/{k}.webp').convert('RGB')
for k in M: out(k, src(k))
im = np.asarray(src('ifx_f')).astype(np.float32) / 255; R, G, B = im[..., 0], im[..., 1], im[..., 2]; lum = im @ np.array([.3, .59, .11], np.float32)
heat = (np.clip((R - np.maximum(G, B)) * 2.4, 0, 1) * np.clip(lum * 3, 0, 1))[..., None]; br = np.clip((lum - .3) / .45, 0, 1)[..., None]
gold = np.array([1.0, .8, .4], np.float32); white = np.array([1, .97, .9], np.float32); ivory = np.array([.9, .85, .74], np.float32)
arm = ivory * np.clip(.2 + lum[..., None] * 1.9, 0, 1); fl = (gold * (1 - br) + white * br) * (.55 + lum[..., None] * 1.1)
o = arm * (1 - heat) + fl * heat; vio = np.clip((B - G) * 2.5, 0, 1)[..., None] * (1 - heat); o = o * (1 - vio) + np.stack([R * .55, G * .75, B * 1.05], -1) * vio
out('ifx_r', Image.fromarray((np.clip(o, 0, 1) * 255).astype(np.uint8)))
