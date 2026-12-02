"""v970: the Titans' fights given a voice (openers and turning-point reactions for every form: p970_pnvo.js); Quetzalcoatl's descriptions
brought in line with his remaster; the 29 unvoiced Titan lines and the 52 new ones recorded (docs/voice)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 969;", "const GAME_V = 970;")
# the Advisor reacts as a Titan fight reaches each turning point
rep("if (E.ph < j + 1) { E.ph = j + 1; b.shake", "if (E.ph < j + 1) { E.ph = j + 1; try { if (!an) pnTpSay(b, j); } catch (x) {} b.shake")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p970_pnvo.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
