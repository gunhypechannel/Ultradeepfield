"""v1052: battle scale across the fleet (owner: "Turrets should be smaller, ships should be just a touch bigger, better scaled throughout
the fleet"). Defence batteries were drawn at a fixed share of the screen's width, so on a wide screen a Laser Turret stood as tall as a
battleship. A battery is now about three quarters of that and never more than about a quarter of the field's height (its footprint shrinks with it), and
the fleet fills a little more of the field (about 8% larger ships), sized together so the line from fighters to capital ships stays in step. The Titan-class ships come down to well under half (one Titan hull stands about as large as a squadron of Reapers), the Discovery Class by 40%."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1052;", s); assert k == 1
rep('if (q.role === "turret") return [W * .1 * zs, W * .05 * zs, .4];',
    'if (q.role === "turret") { const tL = bTurL(W, zs); return [tL * .83, tL * .42, .4]; } /* v1052 */')
rep('q.role === "station" ? W * .24 : W * .12) * clamp(zs, .6, 1.25)',
    'q.role === "station" ? W * .24 * clamp(zs, .6, 1.25) : bTurL(W, zs))')
# one scale for both fleets (owner: "why is the fleet bigger on one side than the other, they should all look like the bottom"): a side
# with a Cube Destroyer or a Titan no longer gets its whole fleet drawn bigger; only real bosses (monsters, the Collective) still may
rep('const boss = sd => reps.some(i => Q[i].side === sd && (BOSSK[Q[i].k] || bBig(Q[i].k) || Q[i].k === "sphere" || Q[i].k === "cdrone"))',
    'const boss = sd => reps.some(i => Q[i].side === sd && (BOSSK[Q[i].k] || Q[i].k === "sphere" || Q[i].k === "cdrone"))')
# the Titan-class ships (Armageddon, Sovereign Ark, Eclipse Harbinger; owner: "the titans are too big") and the Discovery Class a step down,
# still the biggest hulls in a player fleet after the Cube Destroyer
rep("const TITAN_LEN = { armageddon: 3.2, sovereign: 3.1, harbinger: 3.0 };", "const TITAN_LEN = { armageddon: 1.25, sovereign: 1.2, harbinger: 1.15 }; /* v1052 */")
rep('k === "eclipse" ? 2.6 /* v531', 'k === "eclipse" ? 1.55 /* v1052 (was 2.6); v531')
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, """/* v1052 a defence battery's drawn half-length: three quarters of its old share of the width, and at most about a quarter of the field's height */
const bTurL = (W, zs) => Math.min(W * .09, (bFitL.H || W) * .27) * clamp(zs, .6, 1.25);
""" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
