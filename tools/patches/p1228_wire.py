"""v1228 THE FOUNDER'S LEGACY READS THE NEW EMPIRE ORIGINS REALM (EO v146-v155).
EO v155's EO2 code adds x: {tf, ts, cx, lg, bs, sr} (titans fought, titan killing blows, Catacomb Codex relics of 12,
legendary forge pieces, beasts raised in the Sanctuary, best Season Road tier of 40). Old codes have no x: nothing changes.
eoParse reads x (clamped), eoTake keeps the best values per EO empire, and the Legacy gets six new rewards, once per EO empire
like the others (same three-empire limit): a titan fought, a killing blow (title "Titanslayer"), 4 relics, all 12 relics
(title "Keeper of the Codex"), a legendary, three beasts, a finished Season Road. About 18k metal-equivalent in all, in line
with the v1224 rewards. The Legacy header also lists them. EO's age index for World War empires was 0 before EO v155
(R.e keeps the best value, so it corrects itself on the next code). GAME_V 1228."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1228;", s); assert k == 1
# parse x
rep('''e: eoInt(o.e, 0, 9), l: eoB36(o.l), vs: eoInt(o.vs, 0, 1e7), vn: eoInt(o.vn, 0, 1e5), k: eoInt(o.k, 0, 1e6), r: eoInt(o.r, 0, 1e4), t: eoB36(o.t) };''',
    '''e: eoInt(o.e, 0, 9), l: eoB36(o.l), vs: eoInt(o.vs, 0, 1e7), vn: eoInt(o.vn, 0, 1e5), k: eoInt(o.k, 0, 1e6), r: eoInt(o.r, 0, 1e4), t: eoB36(o.t), x: eoX(o.x) };''')
rep('''function eoParse(code) {''', '''/* v1228: what EO's Realm systems did (EO v155+) */
function eoX(x) { x = x && typeof x === "object" ? x : {}; return { tf: eoInt(x.tf, 0, 1e4), ts: eoInt(x.ts, 0, 1e4), cx: eoInt(x.cx, 0, 12), lg: eoInt(x.lg, 0, 1e3), bs: eoInt(x.bs, 0, 8), sr: eoInt(x.sr, 0, 40) }; }
function eoParse(code) {''')
# merge best values
rep('''for (const k of ["vs", "vn", "k", "r"]) R[k] = Math.max(R[k] || 0, o[k] || 0); R.seen = now();''',
    '''for (const k of ["vs", "vn", "k", "r"]) R[k] = Math.max(R[k] || 0, o[k] || 0); R.x = R.x || {}; for (const k in (o.x || {})) R.x[k] = Math.max(R.x[k] || 0, o.x[k] || 0); R.seen = now();''')
# rewards
rep('''  for (const [n, k] of [[1, "r1"], [3, "r3"], [10, "r10"]]) out.push([k, `${n} raid giant${n > 1 ? "s" : ""} fought`, R.r >= n, { m: n === 10 ? 6000 : 1500 * n, c: n === 10 ? 3600 : 900 * n, g: n === 10 ? 1800 : 450 * n }]);
  return out; }''',
'''  for (const [n, k] of [[1, "r1"], [3, "r3"], [10, "r10"]]) out.push([k, `${n} raid giant${n > 1 ? "s" : ""} fought`, R.r >= n, { m: n === 10 ? 6000 : 1500 * n, c: n === 10 ? 3600 : 900 * n, g: n === 10 ? 1800 : 450 * n }]);
  const X = R.x || {};
  out.push(["tf1", "Fought a titan to its fall", X.tf >= 1, { m: 1200, c: 800, g: 400 }]);
  out.push(["ts1", "Landed a titan's killing blow", X.ts >= 1, { m: 3000, c: 2000, g: 1000, ttl: "Titanslayer" }]);
  out.push(["cx4", "4 Catacomb relics in the Codex", X.cx >= 4, { m: 1500, c: 900, g: 450 }]);
  out.push(["cx12", "All 12 Catacomb relics", X.cx >= 12, { m: 4000, c: 2500, g: 1200, ttl: "Keeper of the Codex" }]);
  out.push(["lg1", "Forged a legendary", X.lg >= 1, { m: 2000, c: 1200, g: 600 }]);
  out.push(["bs3", "Raised three beasts", X.bs >= 3, { m: 1500, c: 900, g: 450 }]);
  out.push(["sr40", "Walked a whole Season Road", X.sr >= 40, { m: 3000, c: 2000, g: 1000 }]);
  return out; }''')
# header summary
rep('''${R.k ? ` · ${fmt(R.k)} invaders beaten` : ""}</small></div>''',
    '''${R.k ? ` · ${fmt(R.k)} invaders beaten` : ""}${eoXTxt(R)}</small></div>''')
rep('''function eoCardHTML() {''', '''function eoXTxt(R) { const X = R.x || {}, a = []; if (X.tf) a.push(`${fmt(X.tf)} titan${X.tf > 1 ? "s" : ""} fought`); if (X.ts) a.push(`${fmt(X.ts)} killing blow${X.ts > 1 ? "s" : ""}`); if (X.cx) a.push(`${X.cx} of 12 relics`); if (X.lg) a.push(`${fmt(X.lg)} legendar${X.lg > 1 ? "ies" : "y"}`); if (X.bs) a.push(`${X.bs} beast${X.bs > 1 ? "s" : ""} raised`); if (X.sr) a.push(`Season Road tier ${X.sr}`); return a.length ? " · " + a.join(" · ") : ""; }
function eoCardHTML() {''')
open(p, "w").write(s); print("p1228 ok")
