# the owner's twelve Titan planet skins (2026-12-07): each painting -> skins/<k>.webp (sphere + its bright rings, 1024 RGBA) and <k>-map.webp (texture)
import numpy as np, json, os, sys
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
A = "/home/claude/ultradeepfield/tools/art_src/titans/"; OUT = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ultradeepfield/docs/skins/"
def unwrap(D,cx,cy,R,W=1024,H=512,f=.85):
  u=(np.arange(W)+.5)/W; v=(np.arange(H)+.5)/H; U,V=np.meshgrid(u,v)
  lat=(.5-V)*np.pi; lon=(U*2*np.pi+np.pi)%(2*np.pi)-np.pi
  lon=np.where(np.abs(lon)>np.pi/2, np.sign(lon)*(np.pi-np.abs(lon)), lon)
  x=np.cos(lat)*np.sin(lon)*f; y=np.sin(lat)*f; px=cx+x*R; py=cy-y*R
  x0=np.floor(px).astype(int); y0=np.floor(py).astype(int); fx=(px-x0)[...,None]; fy=(py-y0)[...,None]
  g=lambda yy,xx: D[np.clip(yy,0,D.shape[0]-1),np.clip(xx,0,D.shape[1]-1)]
  return g(y0,x0)*(1-fx)*(1-fy)+g(y0,x0+1)*fx*(1-fy)+g(y0+1,x0)*(1-fx)*fy+g(y0+1,x0+1)*fx*fy
C = json.load(open("/home/claude/ultradeepfield/tools/titan_circ.json"))
for k, (cx, cy, R) in C.items():
  src = Image.open(A + k + ".png").convert("RGB"); D = np.asarray(src).astype(np.float32)
  Image.fromarray(np.clip(unwrap(D, cx, cy, R), 0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(2, 60, 2)).save(OUT + k + "-map.webp", quality=86, method=6)
  sc = 348 / R; H0, W0 = D.shape[:2]; big = src.resize((int(W0 * sc), int(H0 * sc)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2))
  B = np.asarray(big).astype(np.float32) / 255; ox = int(round(512 - cx * sc)); oy = int(round(512 - cy * sc))
  O = np.zeros((1024, 1024, 3), np.float32); x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(1024, ox + B.shape[1]), min(1024, oy + B.shape[0]); O[y0:y1, x0:x1] = B[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
  yy, xx = np.mgrid[0:1024, 0:1024]; r = np.hypot(xx - 512, yy - 512)
  disc = np.clip((349 - r) / 2.5, 0, 1)
  glow = np.clip((O.max(2) - .3) / .45, 0, 1) ** 1.2   # the bright rings, petals and flames round the sphere; the dim nebula drops away
  Aa = np.maximum(disc, glow) * np.clip((500 - r) / 40, 0, 1)
  col = np.where((disc >= glow)[..., None], O, np.clip(O / np.clip(glow, .05, 1)[..., None], 0, 1))
  Image.fromarray((np.dstack([col, Aa]) * 255).round().astype(np.uint8), 'RGBA').save(OUT + k + ".webp", quality=90, method=6)
  print(k, os.path.getsize(OUT + k + ".webp") // 1024, "KB")
