# v905: the Celestial Forge's art from the owner's two Anima paintings: two portraits (sealed, awakened) and the Prison of Eternity world.
import sys; sys.path.insert(0, "tools/art")
from PIL import Image, ImageFilter
import importlib.util
spec = importlib.util.spec_from_file_location("ss", "tools/art/season_sets_v902.py")
src = open("tools/art/season_sets_v902.py").read().split("SETS = [")[0]; ns = {}; exec(src, ns)
def av(f, box, out):
    im = Image.open(f).convert("RGB"); W, H = im.size; im = im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H))).resize((512, 512), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 50, 2))
    im.save(f"docs/avatars/{out}.webp", quality=86, method=6)
av("tools/art_src/an/anima_sealed.webp", (.33, 0, .73, .3), "animasealed")
av("tools/art_src/an/anima_awakened.webp", (.3, 0, .7, .3), "animaawake")
ns["skin"]("prisoneternity", ns["crop"]("tools/art_src/an/anima_sealed.webp", (.62, .22, 1, .62)), "#e8c26a")
print("ok")
