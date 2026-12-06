"""v1035: the Cube panel made simple, with one-tap recall of your ships (p1035_cube.js); Aexion's fight line names his ship form."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1034;", "const GAME_V = 1035;")
# Chapter 7: Aexion arrives as a warship (he only becomes the war-mech mid-fight, a surprise): the Advisor's fight line says so (voice eiy592)
rep("Aexion! The Aeon's war-mech is here. Everything we have, Commander!", "Aexion! The Aeon's warship is here. Everything we have, Commander!", 2)
# Shipyard (owner: "in the shipyard i want it to show exactly how many units you have not 11.2k"): every ship and defense card, colony
# cards included, and the Owned line on a unit's page show the exact count with separators (11,234), smaller type when it runs long
rep('const right = `<b class="bncnt">${fmt(have)}</b>`', 'const right = `<b class="bncnt${String(Math.floor(have)).length > 6 ? " l" : ""}">${Math.floor(have).toLocaleString("en-US")}</b>`')
rep('right: `<b class="bncnt">${fmt(have)}</b>`', 'right: `<b class="bncnt${String(Math.floor(have)).length > 6 ? " l" : ""}">${Math.floor(have).toLocaleString("en-US")}</b>`')
rep('"Owned"}: <b>${fmt(owned)}</b>', '"Owned"}: <b>${Math.floor(owned).toLocaleString("en-US")}</b>')
rep(".bncnt{font-family:var(--f-display);font-size:17px;color:#fff}", ".bncnt{font-family:var(--f-display);font-size:17px;color:#fff}.bncnt.l{font-size:13px;letter-spacing:-.02em}")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1035_cube.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
