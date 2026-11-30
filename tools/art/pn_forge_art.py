# v906: the Pantheon Forge's art from the owner's twelve Titan paintings: six more planet skins (twelve in all with v902-v903's) and a
# portrait of each Titan.
from PIL import Image, ImageFilter
src = open("tools/art/season_sets_v902.py").read().split("SETS = [")[0]; ns = {}; exec(src, ns)
A = "tools/art_src/pn/"
for key, f, box, glow in [("vespera", "ves", (.3, .3, .7, .7), "#b88cff"), ("nexaris", "nex", (.25, .35, .75, .75), "#6aff8a"), ("xerathis", "xer", (.25, .3, .75, .7), "#d58cff"),
                          ("aurs", "aur_s", (.2, .3, .8, .7), "#fff2c8"), ("shvf", "shv_f", (.2, .3, .8, .7), "#ff5a8a"), ("qtzf", "qtz_f", (.2, .3, .8, .7), "#ff5ad0")]:
    ns["skin"](key, ns["crop"](A + f + ".webp", box), glow)
for k in ["sol", "ves", "nex", "xer", "aur", "shv_r", "qtz_r", "tha", "ifx_f"]:
    im = Image.open(A + k + ".webp").convert("RGB"); W, H = im.size; s = min(W, H) * .5
    box = (int(W * .5 - s / 2), int(H * .12), int(W * .5 + s / 2), int(H * .12 + s)) if H > W else (int(W * .5 - s / 2), int(H * .1), int(W * .5 + s / 2), int(H * .1 + s))
    im.crop(box).resize((512, 512), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 50, 2)).save(f"docs/avatars/pn_{k.split('_')[0]}.webp", quality=86, method=6)
print("ok")
