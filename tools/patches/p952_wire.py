"""v952: Nexaris refined further after its painting (honeycomb fire, braided thorned roots and limbs, web-rings of emeralds, leaf fringes, crown, asteroids) and rising motes of light round every Titan (p952_spores.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 951;", "const GAME_V = 952;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p952_spores.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
