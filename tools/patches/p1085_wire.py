"""v1085 (owner: "after the battle ... the fleet fires at the planet, shouldnt the ships turn around?" -> "Short strike, then turn")
When the defenders are wiped out, the attackers stop shooting at the empty target. On a world they get a 2-second orbital strike
first (the plunder); against monsters, Cubes, pirates and pyramids the guns fall silent as the target dies. Then the winning
squadron turns slowly about (about 3 s, eased) to head home. GAME_V 1085."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1085;", s); assert k == 1
rep('c.fa = fa; c.fd = fd; c.ri = ri;',
    'c.fa = fa; c.fd = fd; c.ri = ri; /* v1085 */ if (fd <= 0 && !c.d85) c.d85 = tn; if (fa <= 0 && !c.a85) c.a85 = tn; c.stop85 = !!c.a85 || (!!c.d85 && tn - c.d85 > (c.loc && G.byId[c.loc.id] && !o.boss && !o.bx ? 2000 : 0));')
rep('o.ga.lookAt(o.gd.position); o.gd.lookAt(o.ga.position);',
    'o.ga.lookAt(o.gd.position); o.gd.lookAt(o.ga.position); if (c.stop85 && c.winner === "a" && !c.a85) { c.turn85 = Math.min(1, (c.turn85 || 0) + (reduced ? 1 : .0055)); const u = c.turn85 * c.turn85 * (3 - 2 * c.turn85); o.ga.rotateY(Math.PI * u); } /* v1085 the winners turn for home */')
rep('if (live) for (let s = 0; s < nShots; s++) {', 'if (live && !c.stop85) for (let s = 0; s < nShots; s++) {')
rep('const f = o.f82 || (o.f82 = f82Init(W, c)), V = f82V(), live = k < .86,', 'const f = o.f82 || (o.f82 = f82Init(W, c)), V = f82V(), live = k < .86 && !c.stop85,')
rep("beastFx(W, c, o, q, e, k, tn, fsC, k < .86 && !reduced,", "beastFx(W, c, o, q, e, k, tn, fsC, k < .86 && !reduced && !c.stop85,")
rep("function bossClashFx(W, c, o, BM, e, k, tn, shipsAt) { const live = k < .86 && !reduced;", "function bossClashFx(W, c, o, BM, e, k, tn, shipsAt) { const live = k < .86 && !reduced && !c.stop85;")
open(p, "w", encoding="utf-8").write(s); print("ok v1085")
