# painting -> art/pn/<name>.webp (640x960), _t (200x300), _w (960x480, cropped round the focal height)
import sys
from PIL import Image, ImageEnhance, ImageFilter
def portrait(im):
    w, h = im.size
    if abs(w / h - 2 / 3) < .02: return im.resize((640, 960), Image.LANCZOS)
    # a square painting: set on a 2:3 canvas, the extra height filled with its own blurred, darkened edges
    W = int(h * 2 / 3) if w / h < 2 / 3 else w; H = int(W * 1.5); c = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(40)); c = ImageEnhance.Brightness(c).enhance(.45)
    c.paste(im, (0, (H - h) // 2)); return c.resize((640, 960), Image.LANCZOS)
def out(im, name, fy):
    p = portrait(im.convert('RGB')); p.save(f'docs/art/pn/{name}.webp', quality=86)
    p.resize((200, 300), Image.LANCZOS).save(f'docs/art/pn/{name}_t.webp', quality=82)
    y = int(max(0, min(960 - 320, fy * 960 - 160))); p.crop((0, y, 640, y + 320)).resize((960, 480), Image.LANCZOS).save(f'docs/art/pn/{name}_w.webp', quality=84)
src, name, fy = sys.argv[1], sys.argv[2], float(sys.argv[3]); im = Image.open(src)
if len(sys.argv) > 4 and sys.argv[4] == 'dim': im = ImageEnhance.Brightness(ImageEnhance.Color(im.convert('RGB')).enhance(.55)).enhance(.55)
out(im, name, fy); print(name)
