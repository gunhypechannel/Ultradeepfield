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
# The Super Cube back to its code-built hull (owner: "the super cube looks pretty see through all over, can we fix that or put it back to
# the old one?"): since v912 the Omega Cube's Meshy model was laid over the Super Cube too (the master cube, seed 4242), and it shows
# holes and gaps all over; the map's Cube and the Battle for the Cube boss are the solid plated cube again (the Omega Cube keeps its model)
rep('borgCube = (S0, detail, seed, red) => { const g = b(S0, detail, seed, red); if (seed !== 4242 || red) return g; const w = new TH.Group(); w.add(g); skinLater({ grp: w }, "omega"); return w; };',
    'borgCube = (S0, detail, seed, red) => b(S0, detail, seed, red); /* v1035 the Super Cube keeps its own solid hull */')
# Vaelthar's live event blacked out the screen (owner: "vaelthar live event makes the screen go completely black multiple times"): his
# Divine Annihilation lays a plasma sheet over the whole galaxy, and its wavefront was written pow(x, 2.) with x below zero inside the
# wave; phone GPUs return NaN for that, which paints every covered pixel black. Squared by hand here, and in the other shaders that did
# the same (a boss hit ripple, the black hole's photon ring, two glow rings)
for a in ["(d - uHit.z * 6.) / .8", "(dd - R.z * 7.5) / (.3 + R.z * .5)", "(d - uR) / 30.", "(rho - 1.03) / .014", "(r - .42) * 9.", "(hd - t1 * 4.) * 1.5", "(hd - t2 * 4.) * 1.5"]:
    rep("exp(-pow(" + a + ", 2.))", "exp(-((" + a + ") * (" + a + ")))")
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1035_cube.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
