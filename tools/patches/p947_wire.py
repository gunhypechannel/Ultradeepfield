"""v947: Titan fights keep the Titan framed (the auto-camera no longer zooms off toward ship kills), and the two turning-point banners never overlap."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 946;", "const GAME_V = 947;")
# 1. owner (screenshots of Solarion and Vespera pushed into the bottom-right corner): "Why do they keep going into the corner like this?"
#    With a huge fleet, capital ships die every moment, and the auto camera zoomed 1.3-1.5x toward each kill, shield break and strike,
#    sliding the Titan off into a corner. A Titan carries its own cinematic camera inside its 3D picture, so in a Titan fight the battle
#    camera holds the wide shot, the Titan framed where it was made to be.
rep('const fo = b.focus && t < b.focus.until ? b.focus : null; vw.ts = fo ? fo.s : 1; vw.tx = fo ? fo.x : .5; vw.ty = fo ? fo.y : .5; }',
    'const fo = b.focus && t < b.focus.until ? b.focus : null; vw.ts = fo ? fo.s : 1; vw.tx = fo ? fo.x : .5; vw.ty = fo ? fo.y : .5;'
    ' if (b.pnTF == null) b.pnTF = !!(b.Q || []).some(q => q && q.role === "station" && typeof PN_M !== "undefined" && PN_M[q.k]); if (b.pnTF) { vw.ts = 1; vw.tx = .5; vw.ty = .5; } /* v947 a Titan fight holds the wide shot */ }')
# 2. in a short fight (a huge fleet) the 36% and 68% turning points fell within 2.6 s of each other and both banners were printed at once:
#    the second now waits for the first to finish
rep('[.36, .68].forEach((f, j) => { const t0 = end * f, e = T - t0;',
    '[.36, .68].forEach((f, j) => { const t0 = j ? Math.max(end * f, end * .36 + 2.8) : end * f, e = T - t0; /* v947 never on top of the first */')
open(p, "w", encoding="utf-8").write(s); print("ok")
