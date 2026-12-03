"""v996: every Anima fight holds its clock while he is chained, then he breaks free and the fight begins (p996_open.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 995;", "const GAME_V = 996;")
rep("else b.intro -= real; } else b.simT = Math.min(", "else b.intro -= real; } else if (b.anHold > 0) b.anHold -= real; /* v996 he breaks his chains before the clock starts */ else b.simT = Math.min(")
rep("const ta = an ? clamp((u - .58) / .12, 0, 1) : 1;", "const ta = 1;")
rep("sag = L * (.05 + .03 * (1 - AN_CH.strain))", "sag = AN_CH.sag != null ? L * AN_CH.sag : L * (.05 + .03 * (1 - AN_CH.strain))")  # v996 the opening chains hang
rep("open = clamp(1 - (T - .9) / 1.6, 0, 1)", "open = anFightOf(b) && b.anBS ? clamp(1 - (t - b.anBS - 150) / 700, 0, 1) : clamp(1 - (T - .9) / 1.6, 0, 1)")  # v996 the dark lifts as he is shown in chains
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p996_open.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
