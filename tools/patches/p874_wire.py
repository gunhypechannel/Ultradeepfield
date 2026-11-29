"""v874: painted planet skins fill their globe up close; crab bosses larger on the map; monster movement and placement."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 873;", "const GAME_V = 874;")
# ---- painted skins: up close a sphere looks wider than its radius (the outline is where the camera's sight lines touch it), so the
#      painting sized to the radius looked shrunk with the rotating globe showing around it (owner, on Fallout's Obsidian Gilt) ----
rep("k = u.lr * 1.15, S0 = u.lr / (u.pf || .34);", "k = u.lr * 1.15, S0 = u.lr / (u.pf || .34) * 1.04 * D / Math.sqrt(Math.max(D * D - u.lr * u.lr, u.lr * u.lr * .05)); /* v874 the true outline, a hair over it so the spinning globe never peeks out around the painting */")
# ---- Obsidian Gilt (ps17) took the Obsidian hull's violet rim as its glow, so a gold-and-black world wore a thick lavender halo that
#      read as a second, larger globe around a shrunken painting. Its glow is its own gold now ----
rep("for (const [k, f, n, d, g] of PS_SKINS) { const F = HULL_F[f]; PXS[k] = { n, cost: 0, prem: F.t, img: 1, r: \"all\", b: +(.12 + .012 * F.t).toFixed(3), glow: F.rim,",
    "const PS_GLOW = { ps17: \"#ffb040\" }; /* v874 */\nfor (const [k, f, n, d, g] of PS_SKINS) { const F = HULL_F[f]; PXS[k] = { n, cost: 0, prem: F.t, img: 1, r: \"all\", b: +(.12 + .012 * F.t).toFixed(3), glow: PS_GLOW[k] || F.rim,")
# ---- monsters on the map (owner: "shouldnt some move less than others like they dont all need to be running the same movement on the
#      map", "colide less", "crab nests ETC to be placed most optimally so they are not colideing into things"). Every species had the
#      same figure-eight at the same size. Now each has its own: the Ghost Whale wanders wide and slow, the Comet Ram paces back and
#      forth along a line, the Tortoise barely leaves its spot, the Spider and the Moth stop and go. Each individual differs a little in
#      reach and pace, and all of them slow and linger now and then instead of circling at one steady speed. ----
rep("const hl = findHit(it), down = pirDown(it) > T, sp = MON_SWIM", "const hl = findHit(it), down = pirDown(it) > T, MV = monMv(it), sp = MON_SWIM")
rep("a = t * sp + it.a0 * 9 + ", "a = t * sp * MV.k + MV.L * Math.sin(t * sp * MV.k * .6 + MV.ph) / .6 + it.a0 * 9 + ")
rep("RX = 1.4, RZ = .9, sa", "RX = 1.4 * MV.rx, RZ = .9 * MV.rz, sa")
rep("function monAvoid(W, o, q) {", '''/* v874 each species' way of moving: reach across (rx) and along (rz) its loop, pace (k) and how much it lingers (L, 0 = steady) */
const MON_MV = { swhale: [1.1, 1, 1, .45], ssquid: [.9, .8, 1, .7], vmanta: [1.5, 1.4, .9, .3], ctort: [.4, .35, .7, .5], gspider: [.65, .55, 1, .85],
  smoth: [.8, .9, 1.1, .8], cram: [1.5, .12, .9, .55], gwhale: [1.7, 1.3, .8, .25], cserp: [1.35, .9, 1, .35] };
function monMv(it) { if (it._mv) return it._mv; const P = MON_MV[it.mon] || [1, 1, 1, .4], r = rnd(hash(String(it.id)) + 31), v = .8 + r() * .4;
  return (it._mv = { rx: P[0] * v, rz: P[1] * v, k: P[2] * (.85 + r() * .3), L: P[3] * (.8 + r() * .2), ph: r() * TAU }); }
function monAvoid(W, o, q) {''')
# event sites that stay put (Breach Zones, crab bosses, the Drowned City, Mimic hives) now step aside from planets and monsters drifting by,
# instead of sitting inside them; and everything keeps a little more room
rep("if (evStay) { o.av = null; if (W.obG) obAdd(W.obG, q.x, q.y, q.z, 1.6 * (o.grp.scale.x || 1)); } else monAvoid(W, o, q);", "monAvoid(W, o, q); /* v874 */")
rep("const rM = o.mr0 * gs * .75, x = q.x", "const rM = o.mr0 * gs * .85, x = q.x")
# ---- crab bosses a size larger on the map (owner: "when i look at the crab bosses on the map should they be a tad bigger?") ----
rep("(it.crc ? it.sc : it.om === 1", "(it.crc ? it.sc * 1.3 : it.om === 1")
open(p, "w", encoding="utf-8").write(s); print("ok")
