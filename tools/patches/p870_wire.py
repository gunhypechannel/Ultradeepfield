"""v870: Atlantis in the Archives (see p870_atl.js)."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
D = __file__.rsplit('/', 1)[0]
rep("const GAME_V = 869;", "const GAME_V = 870;")
rep('ARCH_ORD.push("q_abyss", "q_empire", "q_kraken", "q_admirals", "q_guard", "q_korvax", "q_crown", "q_answer");',
    'ARCH_ORD.push("q_abyss", "q_empire", "q_kraken", "q_admirals", "q_guard", "q_atlantis", "q_korvax", "q_lastgen", "q_crown", "q_answer"); /* v870 Atlantis */')
rep("/* the tide's records open as it unfolds (one at a time, so each gets its moment) */", open(D + "/p870_atl.js", encoding="utf-8").read() + "/* the tide's records open as it unfolds (one at a time, so each gets its moment) */")
rep('["q_korvax", w >= 4 && w <= 5, dead("ca4")],', '["q_atlantis", ["cg0", "cg1", "cg2"].some(dead), !!(C && C.dead)], /* v870 */ ["q_korvax", w >= 4 && w <= 5, dead("ca4")], ["q_lastgen", w >= 4 && w <= 5, !!M.fin || legionOn(T)], /* v870 */')
open(p, "w", encoding="utf-8").write(s); print("ok")
