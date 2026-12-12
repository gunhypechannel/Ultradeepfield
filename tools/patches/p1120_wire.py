"""v1120 THE SERVER INVENTORY, in the game (owner: "build it all now"; server: tools/sql/inv_v1.sql). Behind a switch: on for everyone when
version.json carries f.inv = 1, or for the owner's account with the owner test switch in the Exchange. Off, nothing changes.
* On: the first time, the commander's current gear, Vault, materials and Echoes are copied to the server once (inv_init); from then on the
  hold, the Vault, materials and Echoes are a mirror of the server's copy.
* Every change is sent to the server as an operation it checks (materials earned, spent, forged, finished, cancelled, dismantled, salvaged,
  enhanced, combined, converted, locked, stored); the game still reacts at once, and when the queue settles the hold is replaced by the
  server's copy, so anything the server refuses is undone.
* The server decides: boss-set finds (chance, daily cap, hot set, resonance, rarity), the daily Workshop roll, Ascend, Attune and Salvage
  results; the find reveal waits for its answer.
* The Exchange and trades take pieces and materials straight from the server inventory, and deliveries go straight into it (inv_claim).
* Operations the server never answered stay queued in the save and are retried with the same key (never applied twice).
GAME_V 1120."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1120;", s); assert k == 1

rep('if (rw.fs) { const f = fsOf(); for (const [k, n] of Object.entries(rw.fs)) f.mats[k] = (f.mats[k] || 0) + n; fsBump();', 'if (rw.fs) { const f = fsOf(); for (const [k, n] of Object.entries(rw.fs)) f.mats[k] = (f.mats[k] || 0) + n; fsBump(); try { if (invOn()) invGain(rw.fs, "reward"); } catch (e) {}')
rep('const f = fsOf(); for (const [m, t, n] of rec) { const mk = fsMatKey(m, t); f.mats[mk] = Math.max(0, (f.mats[mk] || 0) - n); }', 'const f = fsOf(); const spend1120 = {}; for (const [m, t, n] of rec) { const mk = fsMatKey(m, t); spend1120[mk] = (spend1120[mk] || 0) + n; f.mats[mk] = Math.max(0, (f.mats[mk] || 0) - n); } try { if (invOn()) invQ([{ op: "spend", m: spend1120 }]); } catch (e) {}')
rep('<div class="xchd2"><button class="btn ghost sm" data-act="bsBook">✦ Set Book</button></div>', '<div class="xchd2"><button class="btn ghost sm" data-act="bsBook">✦ Set Book</button>${invBadge()}</div>')

INV = r'''
/* ---------- v1120 THE SERVER INVENTORY ---------- */
const invOn = () => { try { return xcOn() && !!S && !!window.udfInv && (!!(G.flags && G.flags.inv) || !!(S.invTest && bsOwner())); } catch (e) { return false; } };
const INV = { q: [], busy: 0, ready: 0, at: 0 };
/* the mirror: the server's copy becomes the hold, the Vault, materials and Echoes; equipped pieces and loadouts follow their new ids */
function invMirror(v) { if (!v || !S) return; const f = fsOf(), map = S.invMap || {}, toL = x => ({ id: "v" + x.id, sid: x.id, s: x.s, t: x.t, set: x.set || undefined, f: x.f, lv: x.lv || 0, pv: Array.isArray(x.pv) ? x.pv : [], lk: x.lk ? 1 : undefined });
  const items = (v.items || []).map(toL), ids = new Set(items.map(x => x.id)), fix = id => ids.has(id) ? id : map[id] != null && ids.has("v" + map[id]) ? "v" + map[id] : null;
  for (const sl in f.eq) { const n = fix(f.eq[sl]); if (n) f.eq[sl] = n; else delete f.eq[sl]; } for (const l of f.loads || []) if (l && l.eq) for (const sl in l.eq) { const n = fix(l.eq[sl]); if (n) l.eq[sl] = n; else delete l.eq[sl]; }
  f.inv = items.filter((x, i) => (v.items[i].place || "hold") === "hold"); const V = xcVault(); V.items = items.filter((x, i) => v.items[i].place === "vault");
  const mats = {}, bse = {}; for (const k in v.mats || {}) { if (k.startsWith("echo:")) bse[k.slice(5)] = +v.mats[k]; else mats[k] = +v.mats[k]; } f.mats = mats; S.bse = bse;
  if (v.bn != null) S.bsd = { d: utcDay(), n: v.bn }; if (v.res) S.bsp = Object.assign({}, v.res); S.bsr = v.roll ? utcDay() : (S.bsr === utcDay() ? null : S.bsr);
  INV.ver = v.ver; INV.at = now(); fsBump(); dirty(); if (sheet && (sheet.type === "flagship" || sheet.type === "xc" || sheet.type === "sets")) renderSheet(); }
/* the one-time move, then a pull every couple of minutes */
async function invBoot() { if (!invOn() || INV.busy || !G.ready) return; INV.busy = 1;
  try { if (!S.invInit) { const f = fsOf(), items = f.inv.map(x => Object.assign({}, x, { place: "hold" })).concat(xcVault().items.map(x => Object.assign({}, x, { place: "vault" }))), mats = Object.assign({}, f.mats); for (const k in S.bse || {}) if (S.bse[k] > 0) mats["echo:" + k] = S.bse[k];
      const r = await window.udfInv.init(items, mats); if (r && r.ok) { S.invMap = r.map || {}; S.invInit = 1; dirty(); invMirror(r.v); INV.ready = 1; if (!r.already) toast("Your flagship hold is now kept safe by the server.", "win"); } }
    else { const r = await window.udfInv.get(); if (r && r.init === false) { S.invInit = 0; dirty(); } else if (r && r.v) { if (!INV.q.length && !(S.invQ || []).length) invMirror(r.v); INV.ready = 1; } }
  } catch (e) {} finally { INV.busy = 0; } if (INV.ready) invPump(); }
setInterval(() => { try { if (S && G.ready && invOn()) invBoot(); } catch (e) {} }, 120000);
setTimeout(() => { try { if (S && G.ready && invOn()) invBoot(); } catch (e) {} }, 8000);
document.addEventListener("visibilitychange", () => { try { if (!document.hidden && S && G.ready && invOn() && now() - INV.at > 30000) invBoot(); } catch (e) {} });
/* the queue: one batch at a time, each with its own key, kept in the save until the server answers */
function invQ(ops, cb) { if (!ops || !ops.length || !S) return; S.invQ = Array.isArray(S.invQ) ? S.invQ : []; const e = { key: xcKey(), ops: ops.slice(0, 20) }; S.invQ.push(e); if (cb) INV.cb = Object.assign(INV.cb || {}, { [e.key]: cb }); dirty(); invPump(); }
async function invPump() { if (INV.pumping || !INV.ready || !invOn()) return; INV.pumping = 1;
  try { while ((S.invQ || []).length) { const e = S.invQ[0]; let r; try { r = await window.udfInv.ops(e.ops, e.key); } catch (er) { break; }
      S.invQ.shift(); dirty(); const cb = INV.cb && INV.cb[e.key]; if (cb) delete INV.cb[e.key];
      if (r && r.ok) { if (cb) try { cb(r); } catch (er) {} if (!S.invQ.length && r.v) invMirror(r.v); }
      else if (r && r.err === "op") { if (cb) try { cb(r); } catch (er) {} if (r.v) invMirror(r.v); if (r.why && !/not ready/.test(r.why)) toast(`The server didn't accept that (${r.why}). Your hold is back in step with it.`, "warn"); }
      else if (r && r.err === "init") { S.invInit = 0; dirty(); invBoot(); break; } else { if (cb) try { cb(r || { err: "net" }); } catch (er) {} } }
  } finally { INV.pumping = 0; } }
const invGain = (m, src) => { const c = {}; for (const k in m) if (/^[a-z]{2,10}[1-6]$/.test(k) && m[k] > 0) c[k] = m[k] | 0; if (Object.keys(c).length) invQ([{ op: "gain", src, m: c }]); };
function invBadge() { if (!xcOn()) return ""; const own = bsOwner(), on = invOn(); return on ? `<span class="invok">${INV.ready ? "🛡 Hold kept by the server" : "🛡 Syncing your hold…"}</span>${own && !(G.flags && G.flags.inv) ? `<button class="btn ghost sm" data-act="invTest">Test off</button>` : ""}` : own ? `<button class="btn ghost sm" data-act="invTest">Server inventory test</button>` : ""; }
/* what changed in the forge, worked out from a before-and-after look: new jobs, combines, conversions */
const invSnap = () => { const f = fsOf(); return { mats: Object.assign({}, f.mats), q: f.q.map(j => j.id), inv: f.inv.map(x => x.id), lv: Object.fromEntries(f.inv.map(x => [x.id, x.lv || 0])) }; };
function invDiffOps(pre) { const f = fsOf(), ops = [], use = {};
  for (const j of f.q) if (!pre.q.includes(j.id)) { const sb = SBG[j.set]; ops.push({ op: "forge", job: j.id, s: j.s, t: j.t, set: j.set, f: j.f || facOf(), m: sb ? {} : undefined }); if (!sb) for (const [k, n] of Object.entries(fsRecipe(j.s, j.t).mats)) use[k] = (use[k] || 0) + n; }
  for (const m in FS_MATS) { let c = 0; const cs = []; for (let t = 1; t <= 6; t++) { const k = fsMatKey(m, t), d = (f.mats[k] || 0) - (pre.mats[k] || 0) + (use[k] || 0) - c; if (t === 6) { if (d !== 0) return null; break; } if (d > 0 || (-d) % 5) return null; c = -d / 5; if (c) cs.push({ op: "comb", k, n: c }); }
    ops.push(...cs); }
  return ops; }
function invWrap(name, after) { const f0 = ACT[name]; if (typeof f0 !== "function") return; ACT[name] = function (d) { if (!invOn() || !INV.ready) return f0.apply(this, arguments); const pre = invSnap(); const out = f0.apply(this, arguments);
    const fin = () => { try { const ops = after(pre, d); if (ops === null) { toast("Your hold is being checked with the server.", "info"); invBoot(); } else if (ops && ops.length) invQ(ops); } catch (e) {} }; if (out && typeof out.then === "function") out.then(fin, fin); else fin(); return out; }; }
setTimeout(() => {
  for (const n of ["fsComb", "fsCombAll", "fsAutoComb", "fsAuto", "fsCraft", "sbForge"]) invWrap(n, pre => invDiffOps(pre));
  invWrap("fsConvert", pre => { const f = fsOf(); let from = null, to = null; for (const k of new Set(Object.keys(pre.mats).concat(Object.keys(f.mats)))) { const d = (f.mats[k] || 0) - (pre.mats[k] || 0); if (d === -3) from = k; else if (d === 1) to = k; } return from && to ? [{ op: "conv", k: from, to: to.slice(0, -1) }] : []; });
  invWrap("fsDis", (pre, d) => { const f = fsOf(); if (f.inv.some(x => x.id === d.id) || !pre.inv.includes(d.id)) return []; const sid = /^v\d+$/.test(d.id) ? +d.id.slice(1) : null; return sid ? [{ op: "break", id: sid, why: "dis" }] : null; });
  invWrap("fsEnh", (pre, d) => { const it = fsOf().inv.find(x => x.id === d.id); if (!it || (it.lv || 0) <= (pre.lv[d.id] || 0)) return []; return it.sid ? [{ op: "lv", id: it.sid }] : null; });
  invWrap("fsCancel", pre => { const f = fsOf(), gone = pre.q.filter(id => !f.q.some(j => j.id === id)); return gone.map(job => ({ op: "unforge", job })); });
  invWrap("xcVin", (pre, d) => { const it = xcVault().items.find(x => x.id === d.id); return it && it.sid ? [{ op: "place", id: it.sid, to: "vault" }] : []; });
  invWrap("xcVout", (pre, d) => { const it = fsOf().inv.find(x => x.id === d.id); return it && it.sid ? [{ op: "place", id: it.sid, to: "hold" }] : []; });
  invWrap("xcLock", (pre, d) => { const it = fsOf().inv.find(x => x.id === d.id); return it && it.sid ? [{ op: "lock", id: it.sid, on: !!it.lk }] : []; });
  /* finished forge jobs: the server makes the piece */
  const ft0 = fsTick; fsTick = function () { if (!invOn() || !INV.ready || !S || !S.fs) return ft0.apply(this, arguments); const f = fsOf(), q0 = f.q.map(j => j.id); const r = ft0.apply(this, arguments);
    const done = q0.filter(id => !f.q.some(j => j.id === id) && f.inv.some(x => x.job === id)); if (done.length) invQ(done.map(job => ({ op: "forged", job }))); return r; };
  /* materials earned anywhere */
  const fd0 = fsDrop; fsDrop = function (list, why, opt) { const c = fd0.apply(this, arguments); try { if (invOn() && c && Object.keys(c).length) invGain(c, /pack|box/i.test(String(why || "")) ? "pack" : opt && opt.nocap ? "boss" : "loot"); } catch (e) {} return c; };
  /* boss-set finds: rolled by the server */
  const bd0 = bsDrop; bsDrop = function (rep) { if (!invOn() || !INV.ready) return bd0.apply(this, arguments); if (!rep || rep.test || !S || !fsOn() || !fsBuilt()) return;
    let key = null, seg = 0, kill = false; if (rep.wb && rep.wbSeg) { key = rep.wb; seg = Math.max(0, rep.wbSeg[0] - rep.wbSeg[1]); kill = rep.wbSeg[1] === 0 && seg > 0; } else if (rep.omega && rep.omSeg) { key = "omega"; seg = Math.max(0, rep.omSeg[0] - rep.omSeg[1]); kill = rep.omSeg[1] === 0 && seg > 0; }
    if (!key || !BSRC[key] || !(seg > 0)) return; let fin = false; try { const fk = key === "epx" ? "conv" : key; fin = !!(FIN_EV[fk] && finCur(fk, now())); } catch (e) {}
    invQ([{ op: "find", wb: key, seg, kill, fin, f: FS_FAC[S.faction] ? S.faction : "terran", src: bsSrcName(key) }], r => { const x = r && r.ok && r.res && r.res[0]; if (!x || !x.got) return; if (r.v) invMirror(r.v);
      const it = fsOf().inv.find(y => y.sid === x.id); if (!it) return; S.log.unshift({ t: S.t, msg: `${fsItemName(it)} found in the fight with ${bsSrcName(key)}.`, kind: "win" }); if (S.log.length > 30) S.log.length = 30; changed = true;
      if (it.t >= 7 && xcOn()) window.udfXc.announce(fsItemName(it), bsSrcName(key), it.t).catch(() => {}); (G.bsq = G.bsq || []).push({ it, src: bsSrcName(key) }); bsNext(); }); };
  /* the daily roll: rolled by the server */
  const br0 = bsRoll; bsRoll = function () { if (!invOn() || !INV.ready) return br0.apply(this, arguments); if (S.bsr === utcDay()) return; S.bsr = utcDay(); renderSheet();
    invQ([{ op: "roll", f: FS_FAC[S.faction] ? S.faction : "terran" }], r => { const x = r && r.ok && r.res && r.res[0]; if (!x) return; if (r.v) invMirror(r.v);
      if (x.kind === "piece") { const it = fsOf().inv.find(y => y.sid === x.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: "the daily roll" }); bsNext(); } }
      else if (x.kind === "mats") toast(`Daily roll: ${xcMatName(x.k, x.n)}.`, "win"); else if (x.kind === "echo") toast(`Daily roll: ${x.n} ${(BSET[x.set] || { n: "set" }).n} Echoes.`, "win"); }); };
  /* the Workshop: the server works out what comes back */
  const ws0 = bsWsDo; bsWsDo = function () { if (!invOn() || !INV.ready) return ws0.apply(this, arguments); const f = fsOf(), C = sheet.wc; if (!C) return; sheet.wc = null;
    const done = (r, msg) => { if (r && r.v) invMirror(r.v); if (r && r.ok) { const x = r.res && r.res[0]; if (x && x.id) { const it = fsOf().inv.find(y => y.sid === x.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: "the Workshop" }); setTimeout(bsNext, 300); } } else if (msg) toast(msg(x), "win"); } renderSheet(); };
    if (C.kind === "salv") { const it = bsFree(f).find(x => x.id === C.id); if (!it || !it.sid) return; invQ([{ op: "break", id: it.sid, why: "salv" }], r => done(r, x => `Salvaged: ${Object.entries((x && x.got) || {}).map(([k, n]) => k.startsWith("echo:") ? `${n} ${(BSET[k.slice(5)] || { n: "" }).n} Echoes` : xcMatName(k, n)).join(", ")}.`)); }
    else if (C.kind === "asc") { const keep = bsFree(f).find(x => x.id === C.id); if (!keep || !keep.sid || !BSET[keep.set] || keep.t > 6) return; const others = bsFree(f).filter(x => x !== keep && x.set === keep.set && x.t === keep.t && x.sid).slice(0, 2); if (others.length < 2) return;
      if (!pay(bsAscCost(keep.t))) return toast("Not enough resources to ascend.", "warn"); invQ([{ op: "asc", keep: keep.sid, a: others[0].sid, b: others[1].sid }], r => done(r)); }
    else if (C.kind === "att") { const [k, sl, t0] = String(C.id).split(":"); invQ([{ op: "att", set: k, s: sl, t: +t0, f: FS_FAC[S.faction] ? S.faction : "terran" }], r => done(r)); }
    renderSheet(); };
  /* deliveries straight into the server inventory */
  const xi0 = xcInbox; xcInbox = async function (quiet) { if (!invOn() || !INV.ready) return xi0.apply(this, arguments); let r; try { r = await window.udfInv.claim(); } catch (e) { return; } if (!r || !r.ok) return;
    for (const g of r.got || []) { if (quiet) continue; if (g.kind === "note") { if (g.reason === "sold") toast(`Sold on the Exchange: ${g.name || "an item"} for ₵${fmt(+g.price || 0)} (₵${fmt(+g.cr || 0)} after the fee).`, "win"); }
      else { const nm = g.kind === "mat" ? xcMatName(g.k, g.n) : g.name || "A piece"; toast(g.reason === "bought" ? `${nm} is in your Flagship hold.` : g.reason === "order" ? `Buy order filled: ${nm} is in your Flagship hold.` : g.reason === "trade" ? `Trade complete: ${nm} is in your Flagship hold.` : g.reason === "trade-back" ? `${nm} is back from the trade window.` : `${nm} came back from the Exchange (${g.reason}).`, g.reason === "bought" || g.reason === "order" || g.reason === "trade" ? "win" : "info"); } }
    if (!(S.invQ || []).length) invMirror(r.v); if (sheet && sheet.type === "xc") renderSheet(); };
  /* listing, trading and selling into orders from the server inventory */
  const xp0 = ACT.xcPost; ACT.xcPost = async function () { if (!invOn() || !INV.ready) return xp0.apply(this, arguments); const f = fsOf(), P0 = XC.pick; if (!P0) return; const pr = Math.round(+((document.getElementById("xcprice") || {}).value || 0)); if (!(pr >= 10)) return toast("Set a price of at least ₵10.", "warn");
    let sid = null, mk = null, n = null, name; if (P0[0] === "g") { const it = f.inv.find(x => x.id === P0.slice(2)); if (!it || xcEquipped(it) || it.lk) return; if (!it.sid) { invBoot(); return toast("Your hold is syncing with the server. Try again in a moment.", "info"); } sid = it.sid; name = fsItemName(it); }
    else { mk = P0.slice(2); n = clamp(Math.round(+((document.getElementById("xcqty") || {}).value || 1)), 1, f.mats[mk] || 0); if (!n) return; name = xcMatName(mk, n); }
    const key = XC.pk && XC.pk.p === P0 ? XC.pk.key : (XC.pk = { p: P0, key: xcKey() }).key;
    try { const r = await window.udfXc.postInv(sid, mk, n, name, pr, XC.hours || 72, key); if (r && r.ok) { XC.pk = null; XC.pick = null; if (r.v) invMirror(r.v); toast(r.sold ? `Sold at once to a waiting buy order for ₵${fmt(pr)}.` : `Listed for ₵${fmt(pr)}.`, "win"); sheet.tab = "list"; xcLoad("list"); } else { XC.pk = null; toast(`Couldn't list it: ${xcErr(r && (r.why ? "item" : r.err))}${r && r.why ? ` (${r.why})` : ""}.`, "warn"); } }
    catch (e) { toast("No answer from the Exchange. Tap List it again: it can only be listed once.", "warn"); } };
  const tp0 = ACT.xcTrPut; ACT.xcTrPut = async function (d) { if (!invOn() || !INV.ready) return tp0.apply(this, arguments); const T0 = XC.tr, it = fsOf().inv.find(x => "g:" + x.id === d.v); if (!T0 || T0.status !== "open" || !it || xcEquipped(it) || it.lk) return; if (!it.sid) return invBoot();
    try { const r = await window.udfXc.trPutInv(T0.id, it.sid, null, null, fsItemName(it), xcKey()); if (r && r.ok) { if (r.t) { XC.tr = r.t; XC.trAt = now(); } if (r.v) invMirror(r.v); } else toast(`Couldn't add it: ${xcErr(r && (r.why ? "item" : r.err))}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } xcTrRefresh(); };
  const tm0 = ACT.xcTrPutM; ACT.xcTrPutM = async function () { if (!invOn() || !INV.ready) return tm0.apply(this, arguments); const T0 = XC.tr, f = fsOf(), k = (document.getElementById("xctrmk") || {}).value, n = clamp(Math.round(+((document.getElementById("xctrmn") || {}).value || 0)), 0, (f.mats || {})[k] || 0); if (!T0 || !k || !n) return toast("Choose a material and how many.", "warn");
    try { const r = await window.udfXc.trPutInv(T0.id, null, k, n, xcMatName(k, n), xcKey()); if (r && r.ok) { if (r.t) { XC.tr = r.t; XC.trAt = now(); } if (r.v) invMirror(r.v); } else toast(`Couldn't add it: ${xcErr(r && (r.why ? "item" : r.err))}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } xcTrRefresh(); };
  const sn0 = ACT.xcSellNow; ACT.xcSellNow = async function (d) { if (!invOn() || !INV.ready) return sn0.apply(this, arguments); const f = fsOf(), k = d.k, n = clamp(Math.round(+((document.getElementById("xcsn") || {}).value || 0)), 0, f.mats[k] || 0); if (!n || XC.snbusy) return; XC.snbusy = 1;
    try { const r = await window.udfXc.ordSellInv(+d.id, n, xcKey()); if (r && r.ok) { toast(`Sold ${fmt(n)} for ₵${fmt(r.paid)} after the ₵${fmt(r.fee)} fee.`, "win"); if (XC.bal && r.cr != null) XC.bal.cr = r.cr; if (r.v) invMirror(r.v); } else toast(`Couldn't sell: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } finally { XC.snbusy = 0; } XC.pick = null; delete (XC.bk2 || {})[k]; renderSheet(); };
  Object.assign(ACT, { invTest: () => { if (!bsOwner()) return; S.invTest = !S.invTest; dirty(); toast(S.invTest ? "Server inventory test on for your account." : "Server inventory test off.", "info"); if (S.invTest) invBoot(); renderSheet(); } });
}, 60);
document.head.insertAdjacentHTML("beforeend", `<style>.invok{font-size:11px;color:#6aff8a;align-self:center;margin-left:6px}</style>`);
'''
rep("function shEvents(inline) {", INV.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1120")
