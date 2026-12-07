"""v1044: every Titan fight plays the owner's third remix (owner: "For titan boss battles use the other song I gave"). The owner made three
remixes of the game's song in SampleAll on Dec 6; v1040 used two of them (A for some Titans, B for the others and the Pantheon page).
The third (70 BPM, docs/music_titan_c.mp3, made the same way: a 16-beat loop with its reverb wrapped round, four times over, -14 LUFS)
now plays in every Titan fight, first form and second; the Firstborn Pantheon page keeps B."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1044;", s); assert k == 1
rep('const TTN_SRC = { a: "music_titan_a.mp3?v=1040", b: "music_titan_b.mp3?v=1040" };', 'const TTN_SRC = { a: "music_titan_a.mp3?v=1040", b: "music_titan_b.mp3?v=1040", c: "music_titan_c.mp3?v=1044" };')
rep('return b.ttnTr = (i + (f2 ? 1 : 0)) % 2 ? "b" : "a";', 'return b.ttnTr = "c"; /* v1044 every Titan fight: the owner\'s third remix */')
open(p, "w", encoding="utf-8").write(s); print("ok")
