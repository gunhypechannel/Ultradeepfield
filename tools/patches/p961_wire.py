"""v961: Shivara (both forms) rebuilt after its paintings, face on: the Celestial Arbiter on four towering pillar legs with fan ears and
sweeping tusks, and the Eclipse Arbiter upright with four arms (pn_shv.py, rigs shv_r / shv_f)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 960;", "const GAME_V = 961;")
# both paintings show the Arbiter face on: turn it to face the camera, as Thalassor and Xerathis are
rep("CRC_FACE.pn_ves = -.42;", "CRC_FACE.pn_ves = -.42; CRC_FACE.pn_shv = CRC_FACE.pn_shvf = -Math.PI / 2; /* v961 face on, as painted */")
# its legs now tower as in the painting (feet at -5): it rears up about its hind feet where they now stand
rep("const hx = -1.35, hy = -3.7, py = .45", "const hx = -1.35, hy = -5.0, py = .45", 2)
# the ivory Arbiter is lit at a lower exposure, so its crackled ivory and gold read instead of a white glare
rep('hot: [1, .85, .55], ex: 1.0 },\n  pn_shvf', 'hot: [1, .85, .55], ex: .72 },\n  pn_shvf')
open(p, "w", encoding="utf-8").write(s); print("ok")
