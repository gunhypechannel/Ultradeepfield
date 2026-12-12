"""v1131 RELIC KILLS AND STAR MARKS ON THE SERVER INVENTORY (tools/sql/inv_v3.sql, migration inv_v3_relic_marks; udfInv.mark):
* With the server inventory on, a boss kill counts on the worn pieces of that boss's set on the server too (inv_mark 'relic'), so kill
  counts and Awakening survive the hold being refreshed from the server; the server caps it (one kill per piece per call, 30 calls a
  day, 25 kills, its own idempotent key).
* A piece the server made in a star's waking week gets that star's mark on the server (inv_mark 'mark', only on pieces made in the last
  day that have none; cosmetic).
* With the switch off nothing changes.
GAME_V 1131."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1131;", s); assert k == 1
JS = r'''
/* ---------- v1131 relic kills and star marks on the server inventory ---------- */
function invMarkQ(ops) { try { if (!invOn() || !INV.ready || !window.udfInv.mark) return; window.udfInv.mark(ops, xcKey()).then(r => { if (r && r.ok && r.v && !(S.invQ || []).length) invMirror(r.v); if (r && r.ok) for (const x of r.res || []) if (x.aw) { const it = fsOf().inv.find(y => y.sid === x.id); if (it) toast(`${fsItemName(it)} has Awakened. It remembers every kill: +5% to its stats.`, "win"); } }).catch(() => {}); } catch (e) {} }
setTimeout(() => { try { const d0 = bsDrop; bsDrop = function (rep) { try { if (invOn() && INV.ready && rep && !rep.test && S && fsBuilt()) { let key = null, kill = false; if (rep.wb && rep.wbSeg) { key = rep.wb; kill = rep.wbSeg[1] === 0 && rep.wbSeg[0] > 0; } else if (rep.omega && rep.omSeg) { key = "omega"; kill = rep.omSeg[1] === 0 && rep.omSeg[0] > 0; }
      const set = key && BSRC[key]; if (set && kill) { const ids = fsEquipped(fsOf()).filter(x => x.set === set && x.sid && !x.aw).map(x => x.sid); if (ids.length) invMarkQ([{ op: "relic", set, ids }]); } } } catch (e) {} return d0.apply(this, arguments); };
  const m0 = invMirror; invMirror = function (v) { const r = m0.apply(this, arguments); try { const w = lsStar(); if (w >= 0 && invOn()) { S.invSm = Array.isArray(S.invSm) ? S.invSm : []; const ops = []; for (const it of fsOf().inv) if (it.sid && it.sm == null && !S.invSm.includes(it.sid) && ops.length < 10) { S.invSm.push(it.sid); ops.push({ op: "mark", id: it.sid, sm: w }); } if (S.invSm.length > 400) S.invSm = S.invSm.slice(-300); if (ops.length) invMarkQ(ops); } } catch (e) {} return r; }; } catch (e) {} }, 120);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1131")
