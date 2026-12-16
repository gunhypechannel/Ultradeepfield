"""PARKED, NOT RELEASED (2026-12-16): Noto Emoji also holds the digits 0-9, so whenever the game fonts are missing (offline, still loading) numbers draw in it, spaced apart ("1 , 5 0 0"). The real colour emoji on the main pages are few (scroll, pointing hand, lock), so the gain did not justify it. A future try needs a self-hosted @font-face with a unicode-range that leaves out digits, # and *.
v1217 ONE SET OF ICONS ON EVERY DEVICE (owner review before release).
The game shows about 1,600 emoji and symbol characters (189 kinds) as icons. Each device drew them in its own cartoon style (Apple on
iPhone, Google on the Fold, Microsoft on PC), so the same screen looked different everywhere and like a chat app rather than a ship's
console. Google's monochrome Noto Emoji is added to the page fonts, after the game's own faces: every icon is now one clean line glyph in
the colour of the text around it, the same on every device. Canvas text (map labels, battle) is untouched. GAME_V 1217."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1217;", s); assert k == 1
rep('family=Barlow+Semi+Condensed:wght@400;500;600&display=swap">', 'family=Barlow+Semi+Condensed:wght@400;500;600&family=Noto+Emoji:wght@500;700&display=swap">')
rep('--f-body:"Barlow Semi Condensed","Arial Narrow","Roboto Condensed",sans-serif', '--f-body:"Barlow Semi Condensed","Arial Narrow","Roboto Condensed","Noto Emoji",sans-serif')
rep('--f-display:"Oxanium","Segoe UI","Roboto",sans-serif', '--f-display:"Oxanium","Segoe UI","Roboto","Noto Emoji",sans-serif')
open(p, "w").write(s); print("p1217 ok")
