"""v1273 THE EXCHANGE AND THE NEWS REMASTERED: xr1_remaster.js (hero header, icon tiles, Showroom shows the real piece, prestige serials,
wishlist and price alerts, try-on, recent prices in previews, Vanity Caches, salvage claim on a wiped world's debris, the News as a
magazine). Here: the debris claim (u = owner, t = until) survives loading and partial recycling, and recyclers arriving at a claimed
field turn back."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1273;", s); assert k == 1
rep("debris: d.debris && (d.debris.m > 0 || d.debris.c > 0) ? { m: okInt(d.debris.m), c: okInt(d.debris.c) } : null,",
    "debris: d.debris && (d.debris.m > 0 || d.debris.c > 0) ? Object.assign({ m: okInt(d.debris.m), c: okInt(d.debris.c) }, typeof d.debris.u === \"string\" && +d.debris.t > 0 ? { u: d.debris.u, t: +d.debris.t } : {}) : null,")
rep("    const d = p.debris || { m: 0, c: 0 }, cap = cargoOf(recN) + cargoOf(othN) * .5,",
    "    if (p.debris && p.debris.u && p.debris.u !== G.me && +p.debris.t > now()) { note(`Salvage claim at ${p.name}: its owner has first claim on the debris for ${ftime(p.debris.t - now())}. Recyclers returning.`, \"warn\"); return; } /* v1273 */\n    const d = p.debris || { m: 0, c: 0 }, cap = cargoOf(recN) + cargoOf(othN) * .5,")
rep("p.debris = { m: d.m - got.m, c: d.c - got.c }; if (p.debris.m + p.debris.c < 50) p.debris = null;",
    "p.debris = Object.assign({ m: d.m - got.m, c: d.c - got.c }, d.u && +d.t > now() ? { u: d.u, t: d.t } : {}); if (p.debris.m + p.debris.c < 50) p.debris = null;")
rep('function pnFight(x, f) {', open(D + "/xr1_remaster.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1273 ok")
