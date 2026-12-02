"""v966: Ifryx re-sculpted after its painting (both forms): hunched under a mountain of crescent shoulder plates, the head low and forward
under great curving horns, the arms reaching for the viewer with huge hooked talons, a burning orb off-centre in its chest (pn_ifx.py, rig ifx)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 965;", "const GAME_V = 966;")
# the ivory-gold Celestial Flame is lit lower, so its gold and shadow read instead of a pale glare
rep('hot: [1, .8, .4], ex: .95, ck: .7 }', 'hot: [1, .8, .4], ex: .72, ck: .7 }')
open(p, "w", encoding="utf-8").write(s); print("ok")
