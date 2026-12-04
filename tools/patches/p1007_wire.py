"""v1007: Shivara's trident on a diagonal (pn_shv.py TRI_A; the trident tip that Eclipse Judgment gathers at follows it), Quetzalcoatl's
coil rounder (pn_qtz.py / pup_rigs.py: the bends loop out in depth, 1.5 for .7). Sculpts, map bins and puppets rebuilt."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1006;", "const GAME_V = 1007;")
rep('tip: ["wur", [.256, 4.227, .301]]', 'tip: ["wur", [.256, 3.829, -1.439]]')   # v1007 the trident tilted .45 rad out about his fist
open(p, "w", encoding="utf-8").write(s); print("ok")
