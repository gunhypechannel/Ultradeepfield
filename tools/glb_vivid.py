#!/usr/bin/env python3
"""Make a Meshy GLB's colours sing (v914, the Pentarch: five element colours on a chrome body read pale and washed out).
The base colour texture gets its colours deepened (saturation up, the grey chrome a little darker so the colours stand against it);
a glow texture is added that holds only the coloured parts (each pixel's own colour, weighted by how saturated it is), so the crystals
glow in their element's colour while the bare metal does not glow white; the chrome is made less mirror-like (metallic factor).
usage: glb_vivid.py in.glb out.glb [sat=1.6] [metal=.55] [glow_q=82]"""
import io, sys
import numpy as np
from PIL import Image
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from glb_pack import read, write

src, dst = sys.argv[1], sys.argv[2]
SAT = float(sys.argv[3]) if len(sys.argv) > 3 else 1.6
MET = float(sys.argv[4]) if len(sys.argv) > 4 else .55
GQ = int(sys.argv[5]) if len(sys.argv) > 5 else 82
j, b = read(src); m = j['materials'][0]; pb = m['pbrMetallicRoughness']
bi = j['textures'][pb['baseColorTexture']['index']]['source']; vi = j['images'][bi]['bufferView']
out = bytearray(); views = []; glow = None
for k, bv in enumerate(j['bufferViews']):
    o = bv.get('byteOffset', 0); ch = b[o:o + bv['byteLength']]
    if k == vi:
        im = Image.open(io.BytesIO(ch)).convert('RGB'); a = np.asarray(im, np.float32) / 255
        mx, mn = a.max(2, keepdims=True), a.min(2, keepdims=True); L = (mx + mn) / 2; s = (mx - mn) / np.maximum(mx, 1e-4)
        grey = a.mean(2, keepdims=True)
        v = grey + (a - grey) * SAT  # deeper colours
        w = np.clip((s - .18) / .3, 0, 1)  # how coloured the pixel is
        v = v * (1 - (1 - w) * .18)  # bare chrome a touch darker, so the colours stand out against it
        v = np.clip(v, 0, 1)
        bio = io.BytesIO(); Image.fromarray((v * 255).astype(np.uint8)).save(bio, 'JPEG', quality=88); ch = bio.getvalue()
        g = np.clip(v * w * 1.25, 0, 1)  # the glow: only the coloured parts, in their own colour
        gi = Image.fromarray((g * 255).astype(np.uint8)); gi = gi.resize((gi.width // 2, gi.height // 2), Image.LANCZOS)
        gb = io.BytesIO(); gi.save(gb, 'JPEG', quality=GQ); glow = gb.getvalue()
    while len(out) % 4: out.append(0)
    nb = dict(bv); nb['byteOffset'] = len(out); nb['byteLength'] = len(ch); out += ch; views.append(nb)
while len(out) % 4: out.append(0)
views.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(glow)}); out += glow
j['bufferViews'] = views; j['buffers'][0]['byteLength'] = len(out)
j['images'].append({'bufferView': len(views) - 1, 'mimeType': 'image/jpeg'})
smp = j['textures'][pb['baseColorTexture']['index']].get('sampler')
t = {'source': len(j['images']) - 1}
if smp is not None: t['sampler'] = smp
j['textures'].append(t)
m['emissiveTexture'] = {'index': len(j['textures']) - 1, 'texCoord': 0}; m['emissiveFactor'] = [1, 1, 1]
pb['metallicFactor'] = MET
write(dst, j, bytes(out)); print(dst, len(out))
