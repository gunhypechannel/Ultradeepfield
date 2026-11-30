# v901: Anima's four forms for battle and the sheets. The owner's picture holds two Animas: left awakened, right sealed, and each has two
# halves, the judge above and the beast below. The awakened halves were cut in v898 (anima_upper_manifestation, anima_infernal_
# manifestation); this cuts the sealed pair from the right-hand painting.
from PIL import Image
src = Image.open("tools/art_src/an/anima_sealed.webp").convert("RGB")
for name, box in (("anima_sealed_upper", (123, 0, 660, 481)), ("anima_sealed_lower", (0, 481, 553, 993))):
    im = src.crop(box); w = 640; im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(f"docs/art/an/{name}.webp", quality=84, method=6); print(name, im.size)
