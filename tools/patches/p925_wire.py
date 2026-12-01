"""v925: Starlanes (quicker, cheaper flights to the Great Stars) and the alliance page's Great Star cards (p925_gs.js); the Titan and
Anima remaster follows in p926."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 924;", "const GAME_V = 925;")
# the alliance page: cards for every star it holds
rep('function gsAllyHTML(aid) {', 'function gsAllyHTML(aid) { try { return gsAllyCards(aid); } catch (e) {}')
# the star page: the lane, under the flight time
rep('<dd>${ftime(travelMs(h, O, { fighter: 1 }))}</dd>` : ""}<dt>Solar storms</dt>', '<dd>${ftime(travelMs(h, O, { fighter: 1 }))}</dd>` : ""}<dt>Starlane</dt><dd>${gsLaneTxt(i)}</dd><dt>Solar storms</dt>')
# your own alliance page (it only showed on other alliances' sheets): the held stars, first on the overview
rep('  else body = alOverview(a);', '  else body = (() => { try { return gsOn() ? `<div class="mcard gsalm">${gsAllyCards(a.id)}</div>` : ""; } catch (e) { return ""; } })() + alOverview(a);')
A = "/* the Battle Lab: the owner's preview, the record and the guardians' strength */"
rep(A, R("p925_gs.js").rstrip("\n") + "\n" + A)
open(p, "w", encoding="utf-8").write(s); print("ok")
