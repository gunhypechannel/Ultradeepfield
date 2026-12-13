"""v1149 THE SERVER IS THE ONLY COPY (owner: "how does game of war do it? or pocket legends? cant we adapt a system?", then
"yes what are you waiting for? i thought ive asked for that several times").
Game of War / Pocket Legends model: the server holds the one real copy of the hold, and the device only asks.
* Once an account's hold is on the server it stays there: no switch can turn it off (invOn is sticky on S.invInit).
* While the server can't be reached (offline, or the first sync after opening hasn't answered yet), gear actions wait: forging, combining,
  converting, salvaging, enhancing, the vault, locks, the Workshop, the daily roll, listing and trading say "Reconnecting..." instead of
  changing the hold on the device. Equipping still works (it's part of your save, not the hold).
* Loot that drops while the server is out of reach waits too, and is asked for when the connection is back (boss-set finds, Frostfall).
* The last two pieces that were only ever made on the device now come from the server: Frostfall pieces and the weekly Rift Vault piece
  (inv_find2, tools/sql/inv_v6.sql: Frostfall only in season, 3 a day; Rift once a week, boss set, tier 3-5).
* Going offline is noticed at once (the browser's offline event, or a failed sync), and coming back online syncs straight away.
GAME_V 1149."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1149;", s); assert k == 1

rep("(!!(G.flags && G.flags.inv) || !!(S.invTest && bsOwner()))", "(!!(G.flags && G.flags.inv) || !!S.invInit || !!(S.invTest && bsOwner()))")
rep("const fgSrv = () => { try { return invOn() && INV.ready;", "const fgSrv = () => { try { return invOn();")
rep("ACT[name] = function (d) { if (!invOn() || !INV.ready) return f0.apply(this, arguments);", "ACT[name] = function (d) { if (!invOn()) return f0.apply(this, arguments); if (!INV.ready) return invWait();")
rep("fsTick = function () { if (!invOn() || !INV.ready || !S || !S.fs) return ft0.apply(this, arguments);", "fsTick = function () { if (!invOn() || !S || !S.fs) return ft0.apply(this, arguments); if (!INV.ready) return;")
rep("bsDrop = function (rep) { if (!invOn() || !INV.ready) return bd0.apply(this, arguments);", "bsDrop = function (rep) { if (!invOn()) return bd0.apply(this, arguments); if (!INV.ready) { invLater(() => bsDrop(rep)); return; }")
rep("bsRoll = function () { if (!invOn() || !INV.ready) return br0.apply(this, arguments);", "bsRoll = function () { if (!invOn()) return br0.apply(this, arguments); if (!INV.ready) return invWait();")
rep("bsWsDo = function () { if (!invOn() || !INV.ready) return ws0.apply(this, arguments);", "bsWsDo = function () { if (!invOn()) return ws0.apply(this, arguments); if (!INV.ready) return invWait();")
rep("xcInbox = async function (quiet) { if (!invOn() || !INV.ready) return xi0.apply(this, arguments);", "xcInbox = async function (quiet) { if (!invOn()) return xi0.apply(this, arguments); if (!INV.ready) return;")
for nm in ["xp0", "tp0", "tm0", "sn0"]:
    rep("{ if (!invOn() || !INV.ready) return %s.apply(this, arguments);" % nm, "{ if (!invOn()) return %s.apply(this, arguments); if (!INV.ready) return invWait();" % nm)
rep("} catch (e) {} finally { INV.busy = 0; } if (INV.ready) invPump(); }", "} catch (e) { INV.ready = 0; clearTimeout(INV.retryT); INV.retryT = setTimeout(() => { try { if (S && G.ready && invOn()) invBoot(); } catch (er) {} }, 8000); } finally { INV.busy = 0; } if (INV.ready) { invPump(); invLaterRun(); } }")
rep('invTest: () => { if (!bsOwner()) return; S.invTest = !S.invTest;', 'invTest: () => { if (!bsOwner()) return; if (S.invInit && S.invTest) { toast("Your hold is kept by the server now. That can no longer be switched off.", "info"); return; } S.invTest = !S.invTest;')

JS = r'''
/* ---------- v1149 the server is the only copy ---------- */
function invWait() { try { if (now() - (INV.waitT || 0) > 4000) { INV.waitT = now(); toast(navigator.onLine === false ? "You're offline. Gear changes wait until you're back online." : "Reconnecting to the server… gear changes wait a moment.", "info"); } invBoot(); } catch (e) {} return false; }
function invLater(fn) { INV.later = (INV.later || []).concat([fn]).slice(-20); if (now() - (INV.laterT || 0) > 6000) { INV.laterT = now(); toast("Loot found while offline is waiting for the server.", "info"); } try { invBoot(); } catch (e) {} }
function invLaterRun() { const L = INV.later || []; INV.later = []; for (const fn of L) try { fn(); } catch (e) {} }
window.addEventListener("offline", () => { try { if (invOn()) INV.ready = 0; } catch (e) {} });
window.addEventListener("online", () => { try { if (S && G.ready && invOn()) invBoot(); } catch (e) {} });
/* Frostfall pieces come from the server */
{ const p0 = ffPiece; ffPiece = function (src) { if (!invOn()) return p0.apply(this, arguments); const key = xcKey(), go = () => { window.udfInv.find2("hol", null, null, null, src, key).then(r => { if (r && r.v) invMirror(r.v); if (!r || !r.ok) return;
      const it = fsOf().inv.find(y => y.sid === r.id); if (it) { (G.bsq = G.bsq || []).push({ it, src }); setTimeout(bsNext, 600); } }).catch(() => invLater(go)); };
    if (!INV.ready) invLater(go); else go(); return null; }; }
setTimeout(() => { try { const rv0 = ACT.rvPick; if (rv0) ACT.rvPick = function (d) { if (!invOn()) return rv0.apply(this, arguments); if (!INV.ready) return invWait(); const R = rvRoll(), i = +d.i, c = R.c && R.c[i]; if (R.pick != null || !c) return;
      if (c.k !== "piece") return rv0.apply(this, arguments); /* materials and Echoes already go to the server */
      R.pick = i; dirty(); renderSheet(); window.udfInv.find2("rift", c.set, c.s, c.t, "the Rift Vault", "rv" + R.w).then(r => { if (r && r.v) invMirror(r.v); if (!r || !r.ok) { if (r && r.err !== "cap") { R.pick = null; dirty(); } toast(r && r.err === "cap" ? "This week's Rift Vault piece is already yours." : "The Rift Vault couldn't open. Try again in a moment.", "warn"); renderSheet(); return; }
        const it = fsOf().inv.find(y => y.sid === r.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: "the Rift Vault" }); setTimeout(bsNext, 500); } renderSheet(); }).catch(() => { R.pick = null; dirty(); invWait(); }); }; } catch (e) {} }, 160);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1149")
