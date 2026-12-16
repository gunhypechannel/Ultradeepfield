"""v1212 commander art made modest + Chamber clean-up (owner: "Build it all" after the Play Store policy scare).
Art (tools/art/commander/proc.py, 35 images, ElevenLabs gpt-image-2.5-sunburst on flow 84dc7V9Nx2AeZrQq7DuU): the android commander
(portrait, base, p2 and 14 poses) and its six outfits now wear a broad armoured chassis with a command tabard; the Mystic's Anima,
Convergence and Horizon outfits are long high-collared robes. Code: the Chamber's outfit tab already has its own search box, so the
generic Locker slot tools no longer add a second one there (sort and the compare hint stay). GAME_V 1212."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1212;", s); assert k == 1
rep('T.innerHTML = `<label class="lkq"><span>⌕</span><input type="search" placeholder="Search this slot" aria-label="Search this slot"></label><button',
    'T.innerHTML = `${sc.querySelector("#cmq, .cmq") ? (G.lkQ = "", `<i class="lkq" hidden><input type="search" aria-hidden="true" tabindex="-1"></i>`) : `<label class="lkq"><span>⌕</span><input type="search" placeholder="Search this slot" aria-label="Search this slot"></label>`}<button')
open(p, "w").write(s); print("p1212 ok")
