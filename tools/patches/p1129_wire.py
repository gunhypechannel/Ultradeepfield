"""v1129 THE LOOT DETAILS ON THE SERVER (tools/sql/inv_v2.sql, migrations inv_v2_loot_details + inv_v2b_quality_out_of_range):
* The server inventory now keeps each piece's quality, Anomaly, trait, star mark, relic kills and Awakened state; pieces it makes
  itself (forged, found, rolled) roll quality, Anomaly and trait on the server; imports and Exchange deliveries keep theirs.
* The game reads them back when the server inventory is on (star marks, relic kills and Awakened were missing from the mirror).
* A quality outside 90-110% counts as 100% (on the server and in the game), instead of being clamped to the nearest end.
GAME_V 1129."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1129;", s); assert k == 1
rep('toL = x => ({ q: lootQn(x), an: x.an ? 1 : 0, ax: LOOT_AX[x.ax] ? x.ax : undefined,', 'toL = x => ({ q: lootQn(x), an: x.an ? 1 : 0, ax: LOOT_AX[x.ax] ? x.ax : undefined, sm: x.sm != null && x.sm >= 0 && x.sm < 12 ? +x.sm : undefined, kc: x.kc ? clamp(x.kc | 0, 0, 25) : undefined, aw: x.aw ? 1 : undefined,')
rep('const lootQn = it => it && it.q != null ? clamp(Math.round(+it.q) || 100, 90, 110) : 100;', 'const lootQn = it => { const q = it && it.q != null ? Math.round(+it.q) : 100; return q >= 90 && q <= 110 ? q : 100; }; /* v1129 out of range counts as 100 */')
open(p, "w", encoding="utf-8").write(s); print("ok v1129")
