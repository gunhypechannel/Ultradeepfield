"""v1148 YOUR HOLD NEVER SLIPS BACK (owner: "I had returned my set to void hunter but on my phone it went back I thought we fixed that?",
then "Fix it all put additional safe guards in place this cant happen again").
What happened: the server-inventory test was off while four pieces were retuned to Void Hunter and a Frostfall engine was found, so none of it
reached the server. When the test came back on, the game pulled the server's older copy over the hold. (The data was repaired on the server.)
Guards:
* Changes made while the server copy isn't being kept are remembered (S.invOffAt). The next time the server copy loads, the game doesn't pull it
  over the hold: it sends this device's hold to the server first (owner-only inv_resync, tools/sql/inv_v5.sql), then shows the result.
* Before any refresh from the server that would change pieces or materials, the hold as it was is kept (the last three, S.invSnaps), and the
  owner is told what changed. Nothing is replaced silently.
* Retunes wait in a saved queue (S.invMQ) until the server confirms them, instead of being sent once and forgotten.
* The Exchange calls added since v1132 (auctions, storefront, museum, bundles, commissions, economy report, freezes, cosmetics) were attached to
  the wrong object and failed in the live game; they are now reachable (docs/udf-supabase.js).
GAME_V 1148."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1148;", s); assert k == 1

# the pull: never over changes the server hasn't seen
rep('else { const r = await window.udfInv.get(); if (r && r.init === false) { S.invInit = 0; dirty(); } else if (r && r.v) { if (!INV.q.length && !(S.invQ || []).length) invMirror(r.v); INV.ready = 1; } }',
    'else { const r = await window.udfInv.get(); if (r && r.init === false) { S.invInit = 0; dirty(); } else if (r && r.v) { if (S.invOffAt) { if (await invResyncUp(r.v)) INV.ready = 1; } else { if (!INV.q.length && !(S.invQ || []).length) invMirror(r.v); INV.ready = 1; } } }')
# retunes: a saved queue
rep('try { if (invOn() && INV.ready && it.sid) invMarkQ([{ op: "retune", id: it.sid, set: d.set }]); } catch (e) {}',
    'try { invRtQ(it, d.set); } catch (e) {}')

JS = r'''
/* ---------- v1148 the hold never slips back ---------- */
const invSidOf = it => it ? (it.sid || (/^v\d+$/.test(String(it.id)) ? +String(it.id).slice(1) : null)) : null;
/* anything that changes the hold while the server copy isn't being kept is remembered */
setInterval(() => { try { if (!S || !S.fs || !G.ready) return; const v = fsOf().v; if (INV.lastV == null || INV.mirroring) { INV.lastV = v; return; } if (v !== INV.lastV) { INV.lastV = v; if (S.invInit && !invOn() && !S.invOffAt) { S.invOffAt = now(); dirty(); } } } catch (e) {} }, 1000);
function invHoldOut() { const f = fsOf(), items = f.inv.map(x => Object.assign({}, x, { place: "hold", sid: invSidOf(x) })).concat(xcVault().items.map(x => Object.assign({}, x, { place: "vault", sid: invSidOf(x) }))), mats = Object.assign({}, f.mats); for (const k in S.bse || {}) if (S.bse[k] > 0) mats["echo:" + k] = S.bse[k]; return { items, mats }; }
function invSig(items, mats) { return JSON.stringify([(items || []).map(x => [x.s, x.t, x.set || "", x.lv || 0, x.place || "hold"]).sort(), Object.entries(mats || {}).filter(e => +e[1] > 0).sort()]); }
/* the hold that was here, kept before anything replaces it */
function invHoldSnap(why) { try { const o = invHoldOut(); S.invSnaps = (Array.isArray(S.invSnaps) ? S.invSnaps : []).concat([{ at: now(), why, items: o.items.map(x => ({ id: x.id, sid: x.sid, s: x.s, t: x.t, set: x.set, f: x.f, lv: x.lv || 0, place: x.place, pv: (x.pv || []).slice(-6), q: x.q, sm: x.sm, hol: x.hol, pr: x.pr })), mats: o.mats }]).slice(-3); dirty(); } catch (e) {} }
async function invResyncUp(v) { const o = invHoldOut(); if (invSig(o.items, o.mats) === invSig((v.items || []).map(x => Object.assign({}, x, { set: x.set || "" })), v.mats)) { S.invOffAt = 0; dirty(); invMirror(v); return true; }
  invHoldSnap("before sending to the server"); if (!bsOwner() || !window.udfInv.resync) { /* players: never pull over local changes without keeping them; the owner sorts it out from the snapshot */ toast("Your flagship hold changed while it wasn't synced. It's kept as it is on this device for now.", "warn"); return false; }
  try { const r = await window.udfInv.resync(o.items, o.mats, xcKey()); if (r && r.ok && r.v) { S.invMap = Object.assign(S.invMap || {}, r.map || {}); S.invOffAt = 0; dirty(); invMirror(r.v); toast(`Your flagship hold is synced: the changes you made while it wasn't (${(r.updated || 0) + (r.added || 0)} pieces, materials) are kept on the server.`, "win"); return true; }
    toast(`Couldn't sync your hold yet (${r && r.err || "no answer"}). It stays as it is on this device; trying again shortly.`, "warn"); } catch (e) {} return false; }
/* every refresh from the server that would change the hold keeps the old one and says so */
{ const m0 = invMirror; invMirror = function (v) { try { if (v && S && Array.isArray(v.items)) { const o = invHoldOut(), a = invSig(o.items, o.mats), b = invSig(v.items.map(x => Object.assign({}, x, { set: x.set || "" })), Object.fromEntries(Object.entries(v.mats || {})));
      if (a !== b && (o.items.length || Object.keys(o.mats).length)) { invHoldSnap("before a refresh from the server"); const sets0 = o.items.filter(x => x.set).map(x => x.sid + ":" + x.set), sets1 = new Set(v.items.map(x => x.id + ":" + (x.set || "")));
        const moved = sets0.filter(k => !sets1.has(k)).length, lost = o.items.filter(x => !x.sid || !v.items.some(y => y.id === x.sid)).length; if ((moved || lost) && bsOwner()) setTimeout(() => toast(`Hold refreshed from the server${moved ? ` · ${moved} piece${moved > 1 ? "s" : ""} changed set` : ""}${lost ? ` · ${lost} piece${lost > 1 ? "s" : ""} not on the server` : ""}. The previous hold is saved.`, "warn"), 400); } } } catch (e) {}
    INV.mirroring = 1; try { return m0.apply(this, arguments); } finally { INV.mirroring = 0; try { INV.lastV = fsOf().v; } catch (e) {} } }; }
/* retunes wait in the save until the server confirms them */
function invRtQ(it, set) { const sid = invSidOf(it); if (!sid || !S) { if (S && S.invInit) { S.invOffAt = S.invOffAt || now(); dirty(); } return; } S.invMQ = (Array.isArray(S.invMQ) ? S.invMQ : []).filter(x => x.id !== sid).concat([{ op: "retune", id: sid, set, key: xcKey() }]).slice(-30); dirty(); invMQFlush(); }
async function invMQFlush() { if (!S || !Array.isArray(S.invMQ) || !S.invMQ.length || INV.mqBusy || !invOn() || !INV.ready || !window.udfInv.mark) return; INV.mqBusy = 1;
  try { const L = S.invMQ.slice(0, 10), r = await window.udfInv.mark(L.map(x => ({ op: x.op, id: x.id, set: x.set })), L[0].key); if (r && r.ok) { S.invMQ = S.invMQ.filter(x => !L.includes(x)); dirty(); if (r.v && !(S.invQ || []).length) invMirror(r.v); }
    else if (r && r.err && r.err !== "rate") { S.invOffAt = S.invOffAt || now(); S.invMQ = S.invMQ.filter(x => !L.includes(x)); dirty(); } } catch (e) {} finally { INV.mqBusy = 0; } }
setInterval(() => { try { invMQFlush(); } catch (e) {} }, 30000);
{ const p0 = invPump; invPump = function () { const r = p0.apply(this, arguments); try { setTimeout(invMQFlush, 500); } catch (e) {} return r; }; }
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1148")
