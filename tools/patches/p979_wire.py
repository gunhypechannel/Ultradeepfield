"""v979: the Anima showdown is voiced (openers, turning points, the end) (p979_anvo.js); his paintings upscaled; voice batches 16 and 17."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 978;", "const GAME_V = 979;")
rep("try { if (!an) pnTpSay(b, j); } catch (x) {}", "try { if (!an) pnTpSay(b, j); else anTpSay(b, j); } catch (x) {}")
rep("if (!E.fin && T > 1 && (dl === 0 || al === 0)) { E.fin = T; E.win = dl === 0;", "if (!E.fin && T > 1 && (dl === 0 || al === 0)) { E.fin = T; E.win = dl === 0; if (an) try { anEndSay(b, E.win); } catch (x) {}")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p979_anvo.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
