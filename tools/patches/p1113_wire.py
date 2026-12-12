"""v1113 THE VOID EXCHANGE, phase 1 in the game (owner's master prompt, "Continue"; choices: new Galactic Credits, keep the 6 rarities and add
Exotic and Celestial above Mythic, code-built art for now).
* Galactic Credits (₵): a trading currency kept on the server (tools/sql/xc_v1.sql), never bought with money and never converted to or from
  Void Shards. Winning PvE battles earns them (monsters, pirates, hives, world and super bosses); the server caps one grant at 4,000 and a day
  at 25,000. Every commander starts with ₵500.
* The Void Exchange (Commander page tile): Market (server-side search, category, rarity and price filters, pages of 20, buy with a confirm
  step), Sell (unequipped flagship gear or material stacks, 24 h / 3 d / 7 d, the 5% fee shown before listing), Listings (cancel), Vault
  and History.
* Escrow: an item leaves the save the moment you list it and is held by the server; a listing interrupted by a lost connection is retried
  with the same key until the server answers, and a refusal puts the item straight back. Sold, cancelled and expired results arrive through an
  inbox the game applies exactly once (the ids are remembered in the save) and then acknowledges.
* Personal Vault: 30 places (more later through play); gear moved there can't be equipped, forged, sold or lost, and any gear can be locked
  against listing.
* Rarities: Exotic and Celestial join the tiers above Mythic; existing items keep theirs. Gear history: a traded item carries its record (who
  first listed it and each sale, by commander name).
GAME_V 1113."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1113;", s); assert k == 1
rep('const FS_TIER = [null, ["Common", "#b8c4cc"], ["Uncommon", "#5dff8a"], ["Rare", "#4fc3ff"], ["Epic", "#c58bff"], ["Legendary", "#ffb347"], ["Mythic", "#ff4f6a"]];',
    'const FS_TIER = [null, ["Common", "#b8c4cc"], ["Uncommon", "#5dff8a"], ["Rare", "#4fc3ff"], ["Epic", "#c58bff"], ["Legendary", "#ffb347"], ["Mythic", "#ff4f6a"], ["Exotic", "#3ff2d6"], ["Celestial", "#ffe9a8"]]; /* v1113 Exotic and Celestial above Mythic */')
rep('${tl("depotOpen", ic(MI.tag), "Trades and contracts")}', '${tl("depotOpen", ic(MI.tag), "Trades and contracts")}<button class="ctile" style="--c:#5ff0ff" data-act="xcOpen"><span class="ctic xcic">₵</span><b>Void Exchange</b><small>${XC.bal ? `₵ ${fmt(XC.bal.cr)}` : "Trade gear and materials"}</small></button>')
rep("events: shEvents,", "events: shEvents, xc: shXc,")
rep("function addReport(rep) { try { lvxRep(rep); } catch (e) {} /* v1106 */", "function addReport(rep) { try { xcRep(rep); } catch (e) {} /* v1113 */ try { lvxRep(rep); } catch (e) {} /* v1106 */")

XC = r'''
/* ---------- v1113 THE VOID EXCHANGE ---------- */
const XC = { bal: null, rows: [], off: 0, more: false, f: { cat: "", rar: 0, q: "", sort: "price_asc" }, mine: null, busy: 0, sel: null, conf: null, err: "" };
const XC_CAT = () => [["", "Everything"], ["gear", "All flagship gear"], ...FS_SLOTS.map(x => ["gear:" + x[0], x[1]]), ["mat", "Crafting materials"]];
const xcOn = () => G.mode === "online" && !!window.udfXc;
const xcKey = () => (G.me || "x").slice(0, 8) + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
const xcTier = t => FS_TIER[clamp(t | 0, 1, 8)] || FS_TIER[1];
function xcItemOf(it) { return { kind: "gear", s: it.s, t: it.t, set: it.set || null, f: it.f, lv: it.lv || 0, name: fsItemName(it), uid: G.me + ":" + it.id, pv: Array.isArray(it.pv) && it.pv.length ? it.pv : [{ k: "orig", at: now(), by: G.myName || "A commander" }] }; }
const xcMatName = (k, n) => { const m = k.replace(/\d$/, ""), t = +k.slice(-1); return `${(FS_MATS[m] || [k])[0]} · ${xcTier(t)[0]}${n ? ` ×${fmt(n)}` : ""}`; };
const xcEquipped = it => { const f = fsOf(); return Object.values(f.eq || {}).includes(it.id); };
const xcVault = () => { S.vault = S.vault && typeof S.vault === "object" ? S.vault : { items: [], cap: 30 }; if (!Array.isArray(S.vault.items)) S.vault.items = []; return S.vault; };
/* credits from PvE wins: gathered, then sent in one call (the server caps each grant and each day) */
function xcRep(rep) { if (!rep || rep.test || rep.winner !== "a" || !xcOn()) return; const pve = rep.alien || rep.pirate || rep.wb || rep.sbk || rep.omega || rep.mon; if (!pve) return;
  const lv = +rep.lvl || 1, boss = rep.wb || rep.sbk || rep.omega ? 1 : 0, seg = rep.wbSeg ? Math.max(0, rep.wbSeg[0] - rep.wbSeg[1]) : rep.sbSeg ? Math.max(0, rep.sbSeg[0] - rep.sbSeg[1]) : rep.omSeg ? Math.max(0, rep.omSeg[0] - rep.omSeg[1]) : 0;
  const cr = Math.round(clamp(40 + lv * 10 + (boss ? 250 + seg * 35 : 0), 20, 4000)); S.xcPend = (S.xcPend || 0) + cr; dirty(); setTimeout(xcFlush, 1500); }
async function xcFlush() { if (!xcOn() || !S || !(S.xcPend > 0) || XC.fl) return; XC.fl = 1; const a = S.xcPend; try { const r = await window.udfXc.earn(a, "battle"); S.xcPend = Math.max(0, (S.xcPend || 0) - a); dirty(); if (r && r.got > 0) { toast(`+₵${fmt(r.got)} Galactic Credits`, "win"); if (XC.bal) XC.bal.cr = r.cr; } else if (r && r.got === 0) toast("Today's Galactic Credit limit is reached. More tomorrow.", "info"); } catch (e) {} finally { XC.fl = 0; } }
/* listings that left the save but have no answer yet: same key, until the server says yes or no */
async function xcOutSync() { if (!xcOn() || !S || !Array.isArray(S.xcOut) || !S.xcOut.length) return; for (const o of S.xcOut.slice()) { try { const r = await window.udfXc.post(o.item, o.price, o.hours, o.key);
      if (r && (r.ok || r.err === "dupe")) S.xcOut = S.xcOut.filter(x => x !== o); else if (r && r.err) { xcReturn(o.item, o.n); S.xcOut = S.xcOut.filter(x => x !== o); toast(`Listing refused (${xcErr(r.err)}). The item is back in your hold.`, "warn"); } dirty(); flush(); } catch (e) { break; } } }
function xcReturn(item, n) { const f = fsOf(); if (item.kind === "mat") { f.mats[item.k] = (f.mats[item.k] || 0) + (n || item.n || 0); return; } f.inv.push({ id: "x" + (f.seq++), s: item.s, t: item.t, set: item.set || undefined, f: item.f, lv: item.lv || 0, pv: item.pv || [] }); }
/* the inbox: applied once (the ids stay in the save), saved, then acknowledged */
async function xcInbox(quiet) { if (!xcOn() || !S) return; let L; try { L = await window.udfXc.inbox(); } catch (e) { return; } if (!Array.isArray(L) || !L.length) return; S.xcGot = Array.isArray(S.xcGot) ? S.xcGot : []; const done = [], f = fsOf();
  for (const r of L) { if (S.xcGot.includes(r.id)) { done.push(r.id); continue; } const it = r.item || {};
    if (r.reason === "sold") toast(`Sold on the Exchange: ${it.name || "an item"} for ₵${fmt(it.price || 0)} (₵${fmt(r.cr)} after the fee).`, "win");
    else if (it.kind === "gear") { f.inv.push({ id: "x" + (f.seq++), s: it.s, t: clamp(it.t | 0, 1, 8), set: it.set || undefined, f: it.f, lv: it.lv || 0, pv: Array.isArray(it.pv) ? it.pv.slice(-12) : [] }); if (!quiet) toast(r.reason === "bought" ? `${it.name} is in your Flagship hold.` : `${it.name} came back from the Exchange (${r.reason}).`, r.reason === "bought" ? "win" : "info"); }
    else if (it.kind === "mat" && /^[a-z]{2,10}[1-8]$/.test(it.k || "")) { f.mats[it.k] = (f.mats[it.k] || 0) + clamp(+it.n || 0, 0, 9999); if (!quiet) toast(`${xcMatName(it.k, it.n)} ${r.reason === "bought" ? "delivered" : "came back from the Exchange"}.`, "info"); }
    S.xcGot.push(r.id); done.push(r.id); }
  S.xcGot = S.xcGot.slice(-300); dirty(); flush(); try { await window.udfXc.ack(done); } catch (e) {} if (sheet && sheet.type === "xc") renderSheet(); }
document.addEventListener("input", e => { const el = e.target; if (!el || (el.id !== "xcprice" && el.id !== "xcqty") || !sheet || sheet.type !== "xc") return; /* typing a price updates the fee and the List button without redrawing the page */
  const pe = document.getElementById("xcprice"), qe = document.getElementById("xcqty"); XC.price = pe ? pe.value : ""; if (qe) XC.qty = qe.value; const pr = Math.round(+XC.price || 0), b = XC.bal, fee = b ? b.fee : 5;
  const n = document.getElementById("xcfee"); if (n) n.innerHTML = `${pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : "Set a price of at least ₵10."} The item is held safely by the Exchange until it sells, you cancel it, or it ends.`;
  const btn = document.querySelector('[data-act="xcPost"]'); if (btn) btn.disabled = !(pr >= 10 && pr <= 50000000 && b && b.open < b.slots); });
setInterval(() => { try { if (S && G.ready && xcOn()) { xcOutSync(); xcInbox(); xcFlush(); } } catch (e) {} }, 120000);
setTimeout(() => { try { if (S && G.ready && xcOn()) { xcOutSync(); xcInbox(true); xcFlush(); } } catch (e) {} }, 15000);
const XC_ERR = { funds: "not enough Galactic Credits", gone: "it has already sold or ended", own: "that's your own listing", slots: "all five listing slots are in use", price: "the price is outside the limits", bound: "this item is bound to your account", item: "that item can't be listed", dupe: "it's already listed", hours: "pick 24 hours, 3 days or 7 days", qty: "the amount isn't valid", auth: "sign in first", key: "please try again" };
const xcErr = e => XC_ERR[e] || "please try again";
async function xcLoad(tab, more) { if (!xcOn()) return; XC.busy = 1; XC.err = ""; try { const [b, r] = await Promise.all([window.udfXc.bal(), tab === "market" ? window.udfXc.browse(Object.assign({ off: more ? XC.off : 0, lim: 20 }, XC.f)) : tab === "list" || tab === "hist" ? window.udfXc.mine() : Promise.resolve(null)]);
    XC.bal = b; if (tab === "market") { const rows = (r && r.rows) || []; XC.rows = more ? XC.rows.concat(rows) : rows; XC.off = (more ? XC.off : 0) + rows.length; XC.more = rows.length === 20; } else if (r) XC.mine = r; } catch (e) { XC.err = "The Exchange can't be reached right now."; } finally { XC.busy = 0; } if (sheet && sheet.type === "xc") renderSheet(); }
function xcCard(item, extra, rar) { const t = rar || item.t || (item.k ? +item.k.slice(-1) : 1), T = xcTier(t), gear = item.kind === "gear";
  return `<div class="xcard r${t}" style="--rc:${T[1]}"><span class="xci">${gear ? `<span class="fsimg ${fsGearCls(item)}"></span>` : `<b>${esc((FS_MATS[(item.k || "").replace(/\d$/, "")] || ["", "◇"])[1])}</b>`}</span><div class="xcm"><b style="color:${T[1]}">${esc(item.name || (gear ? "Gear" : xcMatName(item.k, item.n)))}</b><small>${esc(T[0])}${gear ? ` · ${esc(FS_SLOT[item.s] ? FS_SLOT[item.s][1] : "")}${item.lv ? ` · +${item.lv}` : ""}${item.set && FS_SETS[item.set] ? ` · ${esc(FS_SETS[item.set][0])} set` : ""}` : ""}</small>${extra || ""}</div></div>`; }
function shXc() { const tab = sheet.tab || "market", b = XC.bal, on = xcOn();
  const tabs = `<div class="segc xctabs">${[["market", "Market"], ["sell", "Sell"], ["list", "Listings"], ["vault", "Vault"], ["hist", "History"]].map(([k, n]) => `<button class="${tab === k ? "on" : ""}" data-act="xcTab" data-v="${k}">${n}</button>`).join("")}</div>`;
  const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#5ff0ff">The Void Exchange</div><h2>Galactic Consignment Exchange</h2><p class="note">Trade flagship gear and materials with every commander. Galactic Credits are earned in battle, never bought.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="xcbal"><div><small>Galactic Credits</small><b>₵ ${b ? fmt(b.cr) : "…"}</b></div><div><small>Earned today</small><b>${b ? `${fmt(b.earned)} / ${fmt(b.cap)}` : "…"}</b></div><div><small>Listings</small><b>${b ? `${b.open} / ${b.slots}` : "…"}</b></div></div>`;
  if (!on) return head + `<p class="note">The Exchange opens when you play in the shared galaxy (signed in, online).</p>`;
  let body = "";
  if (tab === "market") { const f = XC.f;
    body = `<div class="xcflt"><input class="minput" id="xcq" placeholder="Search names" value="${esc(f.q)}" maxlength="40"><select class="minput" id="xccat">${XC_CAT().map(([v, n]) => `<option value="${v}"${f.cat === v ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>
      <select class="minput" id="xcrar"><option value="0">Any rarity</option>${FS_TIER.slice(1).map((x, i) => `<option value="${i + 1}"${f.rar === i + 1 ? " selected" : ""}>${esc(x[0])}</option>`).join("")}</select><select class="minput" id="xcsort">${[["price_asc", "Lowest price"], ["price_desc", "Highest price"], ["rar", "Rarest first"], ["new", "Newest"]].map(([v, n]) => `<option value="${v}"${f.sort === v ? " selected" : ""}>${n}</option>`).join("")}</select><button class="btn amber sm" data-act="xcFind">Search</button></div>
      ${XC.err ? `<p class="note">${esc(XC.err)}</p>` : ""}<div class="xclist">${XC.rows.map(r => xcCard(r.item, `<small>${r.qty > 1 && r.item.kind === "mat" ? `×${fmt(r.qty)} · ` : ""}Seller: ${esc(r.seller)} · ends in ${ftime(new Date(r.exp).getTime() - now())}</small>${(r.item.pv || []).length > 1 ? `<button class="xcpv" data-act="xcPv" data-id="${r.id}">History</button>` : ""}${XC.sel === r.id ? `<div class="xcpvl">${(r.item.pv || []).map(h => `<i>${h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` : `${esc(h.from || "?")} → ${esc(h.to || "?")} for ₵${fmt(h.cr || 0)}`} · ${new Date(h.at || 0).toLocaleDateString()}</i>`).join("")}</div>` : ""}`, r.rar)
        + `<div class="xcbuy"><b>₵ ${fmt(r.price)}</b>${r.mine ? "<small>Yours</small>" : XC.conf === r.id ? `<button class="btn amber sm" data-act="xcBuy" data-id="${r.id}">Confirm ₵${fmt(r.price)}</button><button class="btn ghost sm" data-act="xcConf" data-id="">Cancel</button>` : `<button class="btn sm" data-act="xcConf" data-id="${r.id}" ${b && b.cr >= r.price ? "" : "disabled"}>Buy</button>`}</div>`).join("") || `<p class="note">${XC.busy ? "Loading…" : "Nothing listed that matches. Be the first: list something on the Sell tab."}</p>`}</div>${XC.more ? `<button class="btn ghost wide" data-act="xcMore">Show more</button>` : ""}`; }
  else if (tab === "sell") { const f = fsOf(), gear = (f.inv || []).filter(it => !xcEquipped(it) && !it.lk && !it.bind), mats = Object.entries(f.mats || {}).filter(([k, n]) => n > 0 && /^[a-z]{2,10}[1-8]$/.test(k)), S0 = XC.pick;
    const fee = b ? b.fee : 5, pr = +(XC.price || 0), q = S0 && S0[0] === "m" ? clamp(+(XC.qty || 1), 1, (f.mats[S0.slice(2)] || 0)) : 1;
    body = `${S0 ? `<div class="xcsell">${S0[0] === "g" ? (() => { const it = f.inv.find(x => x.id === S0.slice(2)); return it ? xcCard(xcItemOf(it)) : ""; })() : xcCard({ kind: "mat", k: S0.slice(2), name: xcMatName(S0.slice(2), q) })}
        ${S0[0] === "m" ? `<label>Amount <input class="minput" id="xcqty" type="number" min="1" max="${f.mats[S0.slice(2)] || 1}" value="${q}"></label>` : ""}<label>Price (₵) <input class="minput" id="xcprice" type="number" min="10" value="${pr || ""}" placeholder="e.g. 500"></label>
        <div class="xcdur">${[[24, "24 hours"], [72, "3 days"], [168, "7 days"]].map(([h, n]) => `<button class="${(XC.hours || 72) === h ? "on" : ""}" data-act="xcHours" data-v="${h}">${n}</button>`).join("")}</div>
        <p class="note" id="xcfee">${pr >= 10 ? `Fee ${fee}%: you receive <b>₵${fmt(pr - Math.ceil(pr * fee / 100))}</b> if it sells.` : "Set a price of at least ₵10."} The item is held safely by the Exchange until it sells, you cancel it, or it ends.</p>
        <button class="btn amber wide" data-act="xcPost" ${pr >= 10 && b && b.open < b.slots ? "" : "disabled"}>List it</button><button class="btn ghost wide" data-act="xcPick" data-v="">Choose something else</button></div>`
      : `<h2 class="sec">Flagship gear</h2><div class="xclist">${gear.map(it => `<button class="xcpick" data-act="xcPick" data-v="g:${it.id}">${xcCard(xcItemOf(it))}</button>`).join("") || '<p class="note">No unequipped gear to sell. Equipped and locked gear stays out.</p>'}</div>
        <h2 class="sec">Materials</h2><div class="xclist">${mats.map(([k, n]) => `<button class="xcpick" data-act="xcPick" data-v="m:${k}">${xcCard({ kind: "mat", k, name: xcMatName(k, n) })}</button>`).join("") || '<p class="note">No materials yet.</p>'}</div>`}`; }
  else if (tab === "list") { const M = XC.mine; body = !M ? `<p class="note">${XC.busy ? "Loading…" : XC.err || "Loading…"}</p>` : `<div class="xclist">${M.open.map(r => xcCard(r.item, `<small>₵${fmt(r.price)} · ends in ${ftime(new Date(r.exp).getTime() - now())}</small>`, r.rar) + `<div class="xcbuy"><button class="btn ghost sm" data-act="xcCancel" data-id="${r.id}">Cancel</button></div>`).join("") || '<p class="note">Nothing listed. Your five slots are free.</p>'}</div>${(S.xcOut || []).length ? `<p class="note">${S.xcOut.length} listing${S.xcOut.length > 1 ? "s" : ""} waiting for the server; they'll go up (or come back) by themselves.</p>` : ""}`; }
  else if (tab === "hist") { const M = XC.mine; body = !M ? `<p class="note">Loading…</p>` : `<div class="xchist">${M.hist.map(h => `<div><b>${esc(h.name)}</b><span>${h.kind === "bought" ? "Bought" : h.kind === "sold" ? "Sold" : h.kind === "cancelled" ? "Cancelled" : "Ended unsold"}</span><span>${h.kind === "sold" ? `₵${fmt(h.price - (h.fee || 0))} after ₵${fmt(h.fee || 0)} fee` : h.kind === "bought" ? `₵${fmt(h.price)}` : "returned"}</span><small>${new Date(h.at).toLocaleString()}</small></div>`).join("") || '<p class="note">No trades yet.</p>'}</div>`; }
  else if (tab === "vault") { const V = xcVault(), f = fsOf(), inv = (f.inv || []).filter(it => !xcEquipped(it));
    body = `<p class="note">The Vault keeps gear safe: it can't be equipped, forged or listed while it's here. ${V.items.length} / ${V.cap} places used.</p><h2 class="sec">In the Vault</h2><div class="xclist">${V.items.map(it => xcCard(xcItemOf(it)) + `<div class="xcbuy"><button class="btn ghost sm" data-act="xcVout" data-id="${it.id}">To hold</button></div>`).join("") || '<p class="note">Empty.</p>'}</div>
      <h2 class="sec">Flagship hold</h2><div class="xclist">${inv.map(it => xcCard(xcItemOf(it), it.lk ? "<small>🔒 Locked against listing</small>" : "") + `<div class="xcbuy"><button class="btn ghost sm" data-act="xcLock" data-id="${it.id}">${it.lk ? "Unlock" : "Lock"}</button><button class="btn sm" data-act="xcVin" data-id="${it.id}" ${V.items.length < V.cap ? "" : "disabled"}>To Vault</button></div>`).join("") || '<p class="note">No unequipped gear.</p>'}</div>`; }
  return head + tabs + body; }
setTimeout(() => Object.assign(ACT, {
  xcOpen: () => { openSheet({ type: "xc", tab: "market" }); xcLoad("market"); xcInbox(); xcOutSync(); },
  xcTab: d => { sheet.tab = d.v; XC.conf = null; renderSheet(); if (d.v === "market" || d.v === "list" || d.v === "hist") xcLoad(d.v); else xcLoad("none"); },
  xcFind: () => { const g = id => document.getElementById(id); XC.f = { q: (g("xcq") || {}).value || "", cat: (g("xccat") || {}).value || "", rar: +((g("xcrar") || {}).value || 0), sort: (g("xcsort") || {}).value || "price_asc" }; xcLoad("market"); },
  xcMore: () => xcLoad("market", true),
  xcPv: d => { XC.sel = XC.sel === +d.id ? null : +d.id; renderSheet(); },
  xcConf: d => { XC.conf = d.id ? +d.id : null; renderSheet(); },
  xcBuy: async d => { const id = +d.id; if (XC.buying) return; XC.buying = 1; const key = XC.bk && XC.bk.id === id ? XC.bk.key : (XC.bk = { id, key: xcKey() }).key;
    try { const r = await window.udfXc.buy(id, key); if (r && r.ok) { XC.bk = null; toast(`Bought for ₵${fmt(r.paid)}. Delivering…`, "win"); await xcInbox(); } else toast(`Couldn't buy: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Tap Confirm again: you will never be charged twice.", "warn"); return; } finally { XC.buying = 0; }
    XC.conf = null; xcLoad("market"); },
  xcPick: d => { XC.pick = d.v || null; XC.price = ""; XC.qty = 1; renderSheet(); },
  xcHours: d => { const pr = document.getElementById("xcprice"), q = document.getElementById("xcqty"); if (pr) XC.price = pr.value; if (q) XC.qty = q.value; XC.hours = +d.v; renderSheet(); },
  xcPost: async () => { const f = fsOf(), P0 = XC.pick; if (!P0) return; const pr = Math.round(+((document.getElementById("xcprice") || {}).value || 0)); if (!(pr >= 10)) return toast("Set a price of at least ₵10.", "warn");
    let item, n = 0; if (P0[0] === "g") { const it = f.inv.find(x => x.id === P0.slice(2)); if (!it || xcEquipped(it) || it.lk) return; item = xcItemOf(it); f.inv = f.inv.filter(x => x !== it); }
    else { const k = P0.slice(2); n = clamp(Math.round(+((document.getElementById("xcqty") || {}).value || 1)), 1, f.mats[k] || 0); if (!n) return; item = { kind: "mat", k, n, name: xcMatName(k, n) }; f.mats[k] -= n; }
    const o = { key: xcKey(), item, price: pr, hours: XC.hours || 72, n }; S.xcOut = (S.xcOut || []).concat(o); dirty(); flush(); XC.pick = null; /* out of the save first, so a lost connection can never leave it in two places */
    try { const r = await window.udfXc.post(o.item, o.price, o.hours, o.key); if (r && (r.ok || r.err === "dupe")) { S.xcOut = S.xcOut.filter(x => x !== o); toast(`Listed for ₵${fmt(pr)}.`, "win"); } else { S.xcOut = S.xcOut.filter(x => x !== o); xcReturn(item, n); toast(`Couldn't list it: ${xcErr(r && r.err)}. It's back in your hold.`, "warn"); } } catch (e) { toast("No answer from the Exchange. Your listing will be retried automatically.", "warn"); }
    dirty(); flush(); sheet.tab = "list"; xcLoad("list"); },
  xcCancel: async d => { try { const r = await window.udfXc.cancel(+d.id); if (r && r.ok) { toast("Listing cancelled. The item is coming back.", "info"); await xcInbox(); } else toast(`Couldn't cancel: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } xcLoad("list"); },
  xcVin: d => { const f = fsOf(), V = xcVault(), it = f.inv.find(x => x.id === d.id); if (!it || xcEquipped(it) || V.items.length >= V.cap) return; f.inv = f.inv.filter(x => x !== it); V.items.push(it); dirty(); flush(); renderSheet(); },
  xcVout: d => { const f = fsOf(), V = xcVault(), it = V.items.find(x => x.id === d.id); if (!it) return; V.items = V.items.filter(x => x !== it); f.inv.push(it); dirty(); flush(); renderSheet(); },
  xcLock: d => { const it = fsOf().inv.find(x => x.id === d.id); if (!it) return; it.lk = it.lk ? undefined : 1; dirty(); renderSheet(); } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.xcic{font-weight:800;color:#5ff0ff;text-shadow:0 0 10px #5ff0ff}.xcbal{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}.xcbal div{background:linear-gradient(160deg,rgba(95,240,255,.12),rgba(255,255,255,.02));border:1px solid rgba(95,240,255,.3);border-radius:10px;padding:8px;text-align:center}.xcbal small{display:block;font-size:10.5px;color:#8fb6c8}.xcbal b{font-size:15px;color:#e8fbff;text-shadow:0 0 10px rgba(95,240,255,.5)}
.xctabs{display:flex;gap:4px;overflow-x:auto;margin-bottom:8px}.xctabs button{flex:1 0 auto}.xcflt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}.xcflt #xcq{grid-column:1/-1}.xcflt .btn{grid-column:1/-1}
.xclist{display:grid;gap:6px}.xclist>.xcard{margin-top:2px}.xcard{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:linear-gradient(100deg,color-mix(in srgb,var(--rc) 12%,transparent),rgba(8,12,22,.85));border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);text-align:left;width:100%}
.xcard.r5,.xcard.r6{box-shadow:0 0 12px color-mix(in srgb,var(--rc) 30%,transparent)}.xcard.r7{box-shadow:0 0 14px color-mix(in srgb,var(--rc) 45%,transparent);border-width:1.5px}.xcard.r8{box-shadow:0 0 18px color-mix(in srgb,var(--rc) 55%,transparent),inset 0 0 14px color-mix(in srgb,var(--rc) 22%,transparent);border-width:2px;animation:xcCel 4s ease-in-out infinite}@keyframes xcCel{50%{box-shadow:0 0 26px color-mix(in srgb,var(--rc) 70%,transparent),inset 0 0 18px color-mix(in srgb,var(--rc) 30%,transparent)}}
.xci{flex:0 0 44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35);border:1px solid color-mix(in srgb,var(--rc) 40%,transparent)}.xci .fsimg{width:40px;height:40px}.xci b{font-size:22px;color:var(--rc)}.xcm{flex:1;min-width:0}.xcm b{display:block;font-size:13.5px}.xcm small{display:block;font-size:11px;color:#9fb0c8}
.xcbuy{display:flex;gap:6px;align-items:center;justify-content:flex-end;margin:-2px 2px 6px}.xcbuy b{margin-right:auto;font-size:15px;color:#e8fbff}.xcpick{all:unset;display:block;cursor:pointer}.xcpv{all:unset;font-size:11px;color:#5ff0ff;cursor:pointer;margin-top:2px}.xcpvl i{display:block;font-style:normal;font-size:11px;color:#c9d6e8}
.xcsell{display:grid;gap:8px}.xcsell label{display:grid;gap:4px;font-size:12px;color:#9fb0c8}.xcdur{display:flex;gap:6px}.xcdur button{flex:1;padding:8px;border-radius:10px;border:1px solid rgba(95,240,255,.3);background:rgba(255,255,255,.04);color:#dfefff}.xcdur button.on{background:rgba(95,240,255,.18);border-color:#5ff0ff}
.xchist div{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.06);font-size:12.5px}.xchist small{grid-column:1/-1;color:#8899b0}
@media (prefers-reduced-motion:reduce){.xcard.r8{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", XC.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1113")
