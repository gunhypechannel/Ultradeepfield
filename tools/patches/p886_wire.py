"""v886: the Hollow Choir's ships sculpted after the owner's paintings (Seeker, Reaver, Lancer, Harvester, Pale Cantor, Star Eater, Null Spire, Gravity Weaver),
loaded from docs/art/hc/m/, with the live gold fractures and sheen drawn over them."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 885;", "const GAME_V = 886;")
rep("let HC_MC = null;", R("p886_hc.js").rstrip("\n") + "\nlet HC_MC = null;")
rep('function buildChoir(k) { const C = hcMats(), g = new TH.Group(), r = rnd(hash("hc" + k));', 'function buildChoir(k) { if (HC_SC[k]) { hcSculptLoad(k); if (HC_GEO[k]) return hcSculpted(k); } /* v886 */ const C = hcMats(), g = new TH.Group(), r = rnd(hash("hc" + k));')
# the fractures run through the black only, never across gold, bone or chrome
rep("totalEmissiveRadiance += vec3(1., .74, .36) * v * pl * uVein.x + shn * fr * uVein.y; }", "float dk = 1. - smoothstep(.03, .25, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))); totalEmissiveRadiance += vec3(1., .74, .36) * v * pl * uVein.x * dk + shn * fr * uVein.y; }")
open(p, "w", encoding="utf-8").write(s); print("ok")
