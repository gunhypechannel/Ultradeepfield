"""v960: Quetzalcoatl (both forms) rebuilt after its paintings: a front-facing S-curve serpent-dragon with crystal wings and fringes (pn_qtz.py, rig qtz, qtz_r.pup / qtz_f.pup)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 959;", "const GAME_V = 960;")
# the v937 serpent motion turns each of 31 spine joints a little; along the new S-curved body those turns added up and straightened it:
# the spine's sway is damped to a third so it ripples and keeps its curves (the head, jaw, crest and wings move as before)
rep("function bShDraw(", "{ const q0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, k) => { q0(J, s, a, k); for (let i = 0; i <= 30; i++) { const j = J[\"s\" + i]; if (j) j.rotation.set(j.rotation.x * .33, j.rotation.y * .33, j.rotation.z * .33); } }; PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz; } /* v960 */\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
