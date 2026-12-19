"""v1252 THE OPENING, REMASTERED, PART 2 (p1252_open2.js): a cold open on the colonists' arks before the history; two lore lines tightened
(the Architects, the Houses); the whisper under the pods choice; the galaxy reveal on a new commander's first look at the Galaxy map; Founder's
Week (seven daily supply drops for new commanders). New lines voiced (batch 21, UDF Advisor v4)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1252;", s); assert k == 1
rep('const OPN_L = {\n', 'const OPN_L = {\n  k0: "Four hundred colonists, asleep in the arks, crossing the Rim in search of a home.",\n')
rep('a1: "Millions of years ago, the Architects found something older than the stars. They called it the Unmade. They could not destroy it. So they built a prison around it.",',
    'a1: "Millions of years ago, the Architects found something older than the stars: the Unmade. They could not destroy it, so they built it a prison.",')
rep('c1: "The Houses rebuilt. They swore a new Concord, and they called the old stories myths.",', 'c1: "The Houses rebuilt, swore a new Concord, and called the old stories myths.",')
rep('    { id: 1, min: 5200, fx: [[0, "pulse"]],',
    '    { id: 0, min: 7600, lines: ["k0"], bl: .3, cam: u => { const k = opnE(u); return { p: opnLerp(at(H, 372, 40, 18), at(H, 318, 24, 9), k), l: opnLerp(at(H, 262, 0, 4), at(H, 250, -2, 6), k), fov: 40 }; } }, /* v1252 the cold open: the arks */\n    { id: 1, min: 5200, fx: [[0, "pulse"]],')
rep('  if (s.id === 12) { opnExpBuild(W);', '  if (s.id === 0) { opnExpBuild(W); O.exp0 = 1; } /* v1252 the arks of the cold open; rebuilt in your House\'s colours at 12 */\n  if (s.id === 12) { if (O.exp0 && O.expF) { try { O.expF.grp.parent.remove(O.expF.grp); O.fleets.splice(O.fleets.indexOf(O.expF), 1); } catch (e) {} O.expF = null; O.exp0 = 0; } opnExpBuild(W);')
rep('O.expF.grp.visible = id >= 12;', 'O.expF.grp.visible = id >= 12 || id === 0;')
rep("function pnFight(x, f) {", open(D + "/p1252_open2.js").read() + open(D + "/p1252_crumbs.js").read() + "\nfunction pnFight(x, f) {")
open(p, "w").write(s); print("p1252 ok")
