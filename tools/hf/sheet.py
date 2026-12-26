# sheet.py name url grid tile -> out/<name>.webp + prev/<name>.jpg
# Turns a Higgsfield VFX clip (element on black) into a seamless-loop RGBA sprite sheet (frames in reading order).
# Run it INSIDE the Higgsfield sandbox (mcp__Higgsfield__sandbox_exec): the cloud workspace and the owner's PC cannot reach the
# Higgsfield CDN (d8j0ntlcm91z4.cloudfront.net / d2ol7oe51mr4n9.cloudfront.net are not on the network allowlist).
# Used for docs/art/fx2 (v1323): 15 s clips grid 6 tile 224, 8 s clips grid 5 tile 208. Always run with </dev/null in a while-read loop.
import sys, subprocess, numpy as np, os
from PIL import Image
name, url, G, T = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
os.makedirs('src', exist_ok=True); os.makedirs('out', exist_ok=True); os.makedirs('prev', exist_ok=True)
f = f'src/{name}.mp4'
if not os.path.exists(f): subprocess.run(['curl', '-sf', '-o', f, url], check=True)
W = 540  # decode at half res for speed
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{W}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, W, W, 3).astype(np.float32)
n = len(fr); N = G * G
mx = fr.max(axis=3)
bp = min(40.0, float(np.percentile(mx[::8].ravel(), 8)) + 10)  # black point from the darkest pixels (content may touch the borders)
on = (mx.max(axis=0) > bp + 20)
ys, xs = np.where(on)
if len(ys) == 0: ys, xs = np.array([0, W - 1]), np.array([0, W - 1])
cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2; s = max(xs.max() - xs.min(), ys.max() - ys.min()) * 1.08 + 8
s = min(s, W); x0 = int(max(0, min(W - s, cx - s / 2))); y0 = int(max(0, min(W - s, cy - s / 2))); s = int(s)
X = max(2, int(n * 0.12)); body = n - X  # loop: the tail is crossfaded into the head so last -> first is seamless
idx = np.linspace(0, body - 1, N)
tiles = []
for t in idx:
    i = int(t); im = fr[i].copy()
    if i < X:
        a = i / X; im = im * a + fr[body + i] * (1 - a)
    im = im[y0:y0 + s, x0:x0 + s]
    im = np.array(Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).resize((T, T), Image.LANCZOS)).astype(np.float32)
    al = np.clip((im.max(axis=2) - bp) / (255 - bp), 0, 1) ** 1.1  # straight alpha = max channel
    col = np.where(al[..., None] > 0.002, np.clip(im / np.maximum(al[..., None], 1e-3), 0, 255), 0)
    tiles.append(np.dstack([col, al * 255]).astype(np.uint8))
A = Image.new('RGBA', (T * G, T * G), (0, 0, 0, 0))
for k, tl in enumerate(tiles): A.paste(Image.fromarray(tl, 'RGBA'), ((k % G) * T, (k // G) * T))
A.save(f'out/{name}.webp', 'WEBP', quality=82, alpha_quality=80, method=4)
P = Image.new('RGB', A.size, (16, 18, 28)); P.paste(A, (0, 0), A); P.resize((A.size[0] // 4, A.size[1] // 4)).save(f'prev/{name}.jpg', quality=70)
print(name, n, 'bp', round(bp, 1), 'crop', x0, y0, s, 'size', os.path.getsize(f'out/{name}.webp'))
