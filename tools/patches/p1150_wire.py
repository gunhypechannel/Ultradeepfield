"""v1150 THE FORGE'S EXTRAS ON THE SERVER, AND THE SERVER HOLD FOR EVERY PLAYER (owner: "build all the rest").
* Refine, attune, temper, forge heat, catalysts, mastery, the codex, batch forging and Named Legendaries now work with the server hold
  (they were hidden whenever the server kept it). They run as before; what they change on a piece (quality, attunement, Prismatic, tempering,
  a Named Legendary's name) is sent to the server and checked there (inv_tune, tools/sql/inv_v7.sql), and kept on the piece until the server
  confirms, so nothing flickers back. A Named Legendary's forge job is booked on the server (Mythic recipe materials, one a day).
* Pieces finished in the forge keep what the forge gave them when the server's copy arrives (the job is matched to the server's piece).
* A player (not the owner) whose hold changed while it wasn't synced gets the server's copy, with the device's copy kept as a snapshot,
  instead of their gear being locked until someone steps in.
* version.json gets f.inv: the server keeps every signed-in player's hold.
GAME_V 1150."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1150;", s); assert k == 1

rep("const fgSrv = () => { try { return invOn();", "const fgSrv = () => { try { return false;")
rep('aw: x.aw ? 1 : undefined, id: "v" + x.id', 'aw: x.aw ? 1 : undefined, nm: x.nm || undefined, tp: x.tp ? +x.tp : undefined, id: "v" + x.id')
rep('if (done.length) invQ(done.map(job => ({ op: "forged", job })));', 'if (done.length) invQ(done.map(job => ({ op: "forged", job })), r => { try { for (const x of (r && r.res) || []) if (x && x.job && x.id) INV.jobMap = Object.assign(INV.jobMap || {}, { [x.job]: x.id }); } catch (e) {} });')
rep('if (!bsOwner() || !window.udfInv.resync) { /* players: never pull over local changes without keeping them; the owner sorts it out from the snapshot */ toast("Your flagship hold changed while it wasn\'t synced. It\'s kept as it is on this device for now.", "warn"); return false; }',
    'if (!bsOwner() || !window.udfInv.resync) { /* players: the server\'s copy wins; the device\'s copy is kept in the snapshot above */ S.invOffAt = 0; dirty(); invMirror(v); toast("Your flagship hold was brought back in step with the server. Nothing is lost: the copy from this device is kept.", "info"); return true; }')

JS = r'''
/* ---------- v1150 the forge's extras on the server ---------- */
const invDet = it => ({ q: Math.min(110, Math.max(90, +lootQn(it) || 100)), ax: LOOT_AX[it.ax] ? it.ax : "", pr: it.pr ? 1 : 0, nm: it.nm || "", tp: it.tp ? +it.tp : 0 });
const invDetOps = (sid, a, b) => { const o = []; if (a.q > b.q) o.push({ op: "q", id: sid, q: a.q }); if (a.ax && a.ax !== b.ax) o.push({ op: "ax", id: sid, ax: a.ax }); if (a.pr && !b.pr) o.push({ op: "pr", id: sid }); if (a.tp && !b.tp) o.push({ op: "tp", id: sid, tp: a.tp }); if (a.nm && !b.nm) o.push({ op: "nm", id: sid, nm: a.nm }); return o; };
const invAll = () => fsOf().inv.concat(xcVault().items || []);
/* what the forge changed since the last look goes to the server */
function invDetSync() { if (!S || !invOn() || !INV.det) return; const ops = []; for (const it of invAll()) { const sid = invSidOf(it); if (!sid) continue; const d = invDet(it), l = INV.det[sid]; if (l) ops.push(...invDetOps(sid, d, l)); INV.det[sid] = d; }
  if (ops.length) { S.invTQ = (Array.isArray(S.invTQ) ? S.invTQ : []).concat(ops).slice(-200); dirty(); invTQFlush(); } }
async function invTQFlush() { if (!S || !Array.isArray(S.invTQ) || !S.invTQ.length || INV.tqBusy || !invOn() || !INV.ready || !window.udfInv.tune) return; INV.tqBusy = 1;
  try { while (S.invTQ.length) { const L = S.invTQ.slice(0, 20), key = L.map(o => o.op + o.id + (o.q || o.ax || o.tp || o.nm || "") + (o.job || "")).join("").slice(0, 70); let r; try { r = await window.udfInv.tune(L, key + L.length); } catch (e) { break; }
      if (r && (r.ok || (r.err && r.err !== "rate"))) { S.invTQ = S.invTQ.slice(L.length); dirty(); if (r.ok) for (const x of r.res || []) if (x && x.op === "nmjob" && x.err) nmBack(x); if (r.v && !(S.invQ || []).length && !S.invTQ.length) invMirror(r.v); } else break; } } finally { INV.tqBusy = 0; } }
setInterval(() => { try { invDetSync(); invTQFlush(); } catch (e) {} }, 3000);
/* a refresh from the server keeps what is still on its way there, and what the forge gave a finished piece */
{ const m1 = invMirror; invMirror = function (v) { let pend = null, jobs = null; try { if (INV.det) invDetSync(); pend = (S.invTQ || []).slice(); const jm = INV.jobMap || {}; jobs = fsOf().inv.filter(x => x.job && jm[x.job] && !x.sid).map(x => [jm[x.job], invDet(x)]); } catch (e) {}
    const r = m1.apply(this, arguments);
    try { const all = invAll(), byS = {}; for (const it of all) { const sid = invSidOf(it); if (sid) byS[sid] = it; }
      const carry = []; for (const [sid, d] of jobs || []) { const it = byS[sid]; if (it) carry.push(...invDetOps(sid, d, invDet(it))); }
      if (carry.length) { S.invTQ = (S.invTQ || []).concat(carry); pend = (pend || []).concat(carry); dirty(); }
      for (const o of pend || []) { const it = byS[o.id]; if (!it) continue; if (o.op === "q") it.q = Math.max(+lootQn(it) || 100, o.q); else if (o.op === "ax") it.ax = o.ax; else if (o.op === "pr") it.pr = 1; else if (o.op === "tp") it.tp = o.tp; else if (o.op === "nm") it.nm = o.nm; }
      INV.det = {}; for (const it of all) { const sid = invSidOf(it); if (sid) INV.det[sid] = invDet(it); } if (carry.length) setTimeout(invTQFlush, 300); } catch (e) {}
    return r; }; }
/* a Named Legendary's forge job is booked on the server */
function nmBack(x) { try { const f = fsOf(), j = f.q.find(q => q.id === x.job); if (!j) return; f.q = f.q.filter(q => q !== j); S.bp = S.bp || {}; S.bp[j.nm] = Math.max(5, S.bp[j.nm] || 0); S.fgE = (S.fgE || 0) + 300; if (j.res) for (const k in j.res) S.res[k] = (S.res[k] || 0) + j.res[k]; fsBump(); dirty();
    toast(x.err === "cap" ? "One Named Legendary a day: this one waits until tomorrow. Its fragments and essence are back." : "The server couldn't book that Named Legendary (materials). Its fragments, essence and resources are back.", "warn"); renderSheet(); } catch (e) {} }
setTimeout(() => { try { const n0 = ACT.nmForge; if (n0) ACT.nmForge = function (d) { if (!invOn()) return n0.apply(this, arguments); if (!INV.ready) return invWait(); const f = fsOf(), before = new Set(f.q.map(j => j.id)); const r = n0.apply(this, arguments);
      const j = f.q.find(q => !before.has(q.id) && q.nm); if (j) { S.invTQ = (S.invTQ || []).concat([{ op: "nmjob", job: j.id, s: j.s, set: j.set, f: j.f }]); dirty(); invTQFlush(); } return r; }; } catch (e) {} }, 170);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1150")
