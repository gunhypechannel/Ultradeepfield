"""v1145 THE MARKET, part two (owner: "build it all").
* Commissions: a new Commissions tab. Ask the galaxy's crafters for a piece ("a Legendary Guardian Main Weapon") and put up a reward;
  the Exchange holds the credits. Any commander who has (or forges) a matching piece delivers it and is paid at once; the piece reaches
  you stamped "⚒ Forged by <their name>", and its record shows the commission. Unfilled after 3 days, the credits come back.
* Daily contracts (same tab): three a day. Hand in the materials asked for and earn Galactic Credits (within the day's earning limit).
* Set bundles: sell two to eight pieces of the same set as one listing ("Guardian set bundle · 4 pieces"); the buyer receives every piece.
* Holiday recipes: the Frostfall set can be forged only while Frostfall runs, and pieces forged then carry the "❄ Frostfall 2026" stamp.
All server-side (xc_v7: xc_post_bundle, xc_com_post/list/fill/cancel, a sweep every 5 minutes).
GAME_V 1145."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1145;", s); assert k == 1
rep('[["market", "Market"], ["auc", "Auctions"], ["orders", "Orders"]', '[["market", "Market"], ["auc", "Auctions"], ["com", "Commissions"], ["orders", "Orders"]')
rep('else if (tab === "auc") body = xcAucHTML(b);', 'else if (tab === "auc") body = xcAucHTML(b);\n  else if (tab === "com") body = xcComHTML(b);')
rep(' else if (r.reason === "sold") toast(', ' else if (r.reason === "com-paid") toast(`Commission delivered: ₵${fmt(r.cr || 0)} paid for ${it.name || "your piece"} (after the fee).`, "win"); else if (r.reason === "com-expired") { if (!quiet) toast(`A commission found no crafter in 3 days: your ₵${fmt(r.cr || 0)} is back.`, "info"); } else if (r.reason === "sold") toast(')
rep('else if (it.kind === "gear") { if (r.reason === "won"', 'else if (it.kind === "bundle" && Array.isArray(it.items)) { let nB = 0; for (const g of it.items.slice(0, 8)) if (g && g.kind === "gear" && FS_SLOT[g.s]) { f.inv.push(lootKeep({ id: "x" + (f.seq++), s: g.s, t: clamp(g.t | 0, 1, 8), set: g.set || undefined, f: g.f, lv: g.lv || 0, pv: Array.isArray(g.pv) ? g.pv.slice(-12) : [] }, g)); nB++; } if (!quiet) toast(r.reason === "bought" ? `${it.name}: ${nB} pieces are in your Flagship hold.` : `${it.name} came back from the Exchange (${r.reason}).`, r.reason === "bought" ? "win" : "info"); }\n    else if (it.kind === "gear") { if (r.reason === "commission" && !quiet) setTimeout(() => toast(`Commission filled: ${it.name} is in your Flagship hold${it.fb ? `, forged by ${it.fb}` : ""}.`, "win"), 300); if (r.reason === "won"')
rep('const sets = `<p class="fgseth">Set · which set bonus this piece counts toward</p><div class="fgsets">${Object.entries(FS_SETS).filter(([k]) => !SBG[k] && !BSET[k])',
    'const sets = `<p class="fgseth">Set · which set bonus this piece counts toward</p><div class="fgsets">${Object.entries(FS_SETS).filter(([k]) => !SBG[k] && !BSET[k] && (k !== "frost" || (typeof ffOn === "function" && ffOn())))')
JS = r'''
/* ---------- v1145 the market, part two: commissions, contracts, set bundles, holiday recipes ---------- */
Object.assign(XC_ERR, { match: "that piece doesn't match the commission", coms: "you already have three commissions open", set: "every piece in a bundle must be from the same set" });
{ const b0 = lootBadge; lootBadge = function (it) { const r = b0.apply(this, arguments) || ""; try { if (it && it.fb) return r + `<i class="lb-fb">⚒ Forged by ${esc(String(it.fb).slice(0, 24))}</i>`; } catch (e) {} return r; }; }
{ const k0 = lootKeep; lootKeep = function (dst, src) { const r = k0(dst, src); try { if (src && src.fb) dst.fb = String(src.fb).slice(0, 24); } catch (e) {} return r; }; }
{ const x0 = xcItemOf; xcItemOf = function (it) { const r = x0.apply(this, arguments); try { if (it && it.fb) r.fb = it.fb; } catch (e) {} return r; }; }
/* holiday recipes: a Frostfall piece forged during Frostfall carries its stamp */
{ const t0 = fsTick; fsTick = function () { if (!S || !S.fs || fgSrv()) return t0.apply(this, arguments); const f = fsOf(), before = new Set(f.inv.map(x => x.id)); const r = t0.apply(this, arguments);
    try { if (typeof ffOn === "function" && ffOn()) for (const it of f.inv.filter(x => !before.has(x.id) && x.job && x.set === "frost" && !x.hol)) { it.hol = FF_TAG; dirty(); } } catch (e) {} return r; }; }
/* bundles on the market */
{ const c0 = xcCard; xcCard = function (item, extra, rar) { if (!item || item.kind !== "bundle") return c0.apply(this, arguments); const L = (Array.isArray(item.items) ? item.items : []).slice(0, 8), t = rar || item.t || 4, T = xcTier(t);
    return `<div class="xcard xcbun r${t}" style="--rc:${T[1]}"><span class="xci xcbuni">${L.slice(0, 4).map(g => `<span class="fsimg ${fsGearCls(g)}"></span>`).join("")}</span><div class="xcm"><b style="color:${T[1]}">${esc(item.name || "Set bundle")}</b><small>${L.map(g => esc((FS_TIER[clamp(g.t | 0, 1, 8)] || [""])[0] + " " + (FS_SLOT[g.s] ? FS_SLOT[g.s][1] : ""))).join(" · ")}</small>${extra || ""}</div></div>`; }; }
const xcBunPool = () => { const f = fsOf(), by = {}; for (const it of f.inv || []) { if (xcEquipped(it) || it.lk || it.bind || !it.set || !FS_SETS[it.set]) continue; (by[it.set] = by[it.set] || []).push(it); } return Object.entries(by).filter(([, a]) => a.length >= 2); };
function xcBunHTML(b) { const P = xcBunPool(), B = XC.bun || (XC.bun = { set: null, ids: [] }), fee = b ? b.fee : 5;
  if (!P.length) return `<div class="xcsell"><p class="note">A set bundle needs two or more unequipped pieces of the same set.</p><button class="btn ghost wide" data-act="xcBunX">Back</button></div>`;
  if (!B.set || !P.some(([k]) => k === B.set)) B.set = P[0][0]; const pieces = P.find(([k]) => k === B.set)[1]; B.ids = B.ids.filter(id => pieces.some(x => x.id === id));
  return `<div class="xcsell"><h2 class="sec">Sell a set bundle</h2><div class="xcbset">${P.map(([k, a]) => `<button class="${B.set === k ? "on" : ""}" data-act="xcBunSet" data-k="${k}"><i class="fsseti fsset-${k}"></i>${esc(FS_SETS[k][0])} <small>${a.length}</small></button>`).join("")}</div>
    <div class="xclist">${pieces.map(it => `<button class="xcpick${B.ids.includes(it.id) ? " on" : ""}" data-act="xcBunT" data-id="${it.id}">${xcCard(xcItemOf(it), B.ids.includes(it.id) ? "<small>✓ In the bundle</small>" : "")}</button>`).join("")}</div>
    <label>Price for all ${B.ids.length} (₵) <input class="minput" id="xcbprice" type="number" min="10" value="${XC.bprice || ""}"></label><div class="xcdur">${[[24, "24 hours"], [72, "3 days"], [168, "7 days"]].map(([h, n]) => `<button class="${(XC.hours || 72) === h ? "on" : ""}" data-act="xcHours" data-v="${h}">${n}</button>`).join("")}</div>
    <p class="note">The buyer receives every piece. Fee ${fee}% if it sells.</p><button class="btn amber wide" data-act="xcBunPost" ${B.ids.length >= 2 ? "" : "disabled"}>List the bundle (${B.ids.length} pieces)</button><button class="btn ghost wide" data-act="xcBunX">Back</button></div>`; }
/* commissions and daily contracts */
async function xcComLoad() { if (!xcOn()) return; try { const L = await window.udfXc.comList(); XC.coms = Array.isArray(L) ? L : []; } catch (e) { XC.coms = XC.coms || []; } if (sheet && sheet.type === "xc" && sheet.tab === "com") renderSheet(); }
const xcComMatch = c => { const f = fsOf(); return (f.inv || []).filter(it => !xcEquipped(it) && !it.lk && !it.bind && it.s === c.s && it.set === c.set && it.t >= c.t).sort((a, b) => a.t - b.t || lootQn(a) - lootQn(b)); };
function xcContracts() { const d = utcDay(), r = rnd(hash("ct" + d + (G.me || ""))), keys = Object.keys(FS_MATS), out = []; for (let i = 0; i < 3; i++) { const m = keys[Math.floor(r() * keys.length)], t = 1 + Math.floor(r() * 4), n = 5 + Math.floor(r() * 4) * 5; out.push({ i, k: m + t, n, cr: Math.round(n * t * t * 12 + 150) }); } return out; }
function xcComHTML(b) { const L = XC.coms, done = (S.xcCt && S.xcCt.d === utcDay()) ? S.xcCt.done || [] : [], f = fsOf();
  const ct = `<h2 class="sec">Daily contracts</h2><p class="note">Three a day: hand in the materials and earn Galactic Credits (within today's earning limit).</p><div class="xclist">${xcContracts().map(c => { const have = f.mats[c.k] || 0, ok = have >= c.n, dn = done.includes(c.i); return `<div class="xcct${dn ? " dn" : ""}"><img src="art/mat/${c.k.slice(0, -1)}-${c.k.slice(-1)}.webp" alt=""><div><b>${c.n} × ${esc(xcMatName(c.k, c.n))}</b><small>${dn ? "Delivered" : `You hold ${fmt(have)}`}</small></div><button class="btn ${ok && !dn ? "amber" : "ghost"} sm" data-act="xcCtGo" data-i="${c.i}" ${ok && !dn ? "" : "disabled"}>${dn ? "✓" : `₵${fmt(c.cr)}`}</button></div>`; }).join("")}</div>`;
  const form = XC.cform ? (() => { const F = XC.cform; return `<div class="xcsell"><h2 class="sec">Post a commission</h2><div class="fgslots">${FS_SLOTS.map(([k, n]) => `<button class="${F.s === k ? "on" : ""}" data-act="xcCf" data-f="s" data-v="${k}" aria-label="${n}"><span class="fsimg s-${k}"></span></button>`).join("")}</div>
      <div class="segc">${[3, 4, 5, 6].map(t => `<button class="${F.t === t ? "on" : ""}" data-act="xcCf" data-f="t" data-v="${t}" style="color:${FS_TIER[t][1]}">${FS_TIER[t][0]}</button>`).join("")}</div>
      <div class="fgsets">${Object.entries(FS_SETS).filter(([k]) => !SBG[k] && !BSET[k] && k !== "frost").map(([k, v]) => `<button class="${F.set === k ? "on" : ""}" data-act="xcCf" data-f="set" data-v="${k}"><i class="fsseti fsset-${k}"></i><small>${esc(v[0])}</small></button>`).join("")}</div>
      <p class="note">Wanted: <b>${esc(FS_TIER[F.t][0])} ${esc(FS_SETS[F.set][0])} ${esc(FS_SLOT[F.s][1])}</b> (or rarer).</p><label>Reward (₵) <input class="minput" id="xccrew" type="number" min="10" value="${F.cr || ""}"></label><p class="note">The Exchange holds the reward until a crafter delivers, for up to 3 days; then it comes back.</p>
      <button class="btn amber wide" data-act="xcCfPost">Post the commission</button><button class="btn ghost wide" data-act="xcCfX">Cancel</button></div>`; })() : `<button class="btn amber wide xccnew" data-act="xcCfNew">⚒ Post a commission</button>`;
  const list = !L ? `<p class="note">Loading…</p>` : L.length ? `<div class="xclist">${L.map(c => { const it = { kind: "gear", s: c.s, t: c.t, set: c.set, f: facOf(), name: `${FS_TIER[c.t][0]} ${(FS_SETS[c.set] || [c.set])[0]} ${FS_SLOT[c.s] ? FS_SLOT[c.s][1] : ""}` }, m = c.mine ? [] : xcComMatch(c);
      return xcCard(it, `<small>Wanted by ${esc(c.buyer_name || "a commander")} · ends in ${ftime(new Date(c.exp).getTime() - now())}</small>`, c.t) + `<div class="xcbuy"><b>₵ ${fmt(c.reward)}</b>${c.mine ? `<button class="btn ghost sm" data-act="xcCfCancel" data-id="${c.id}">Cancel</button>` : m.length ? (XC.cconf === c.id ? `<button class="btn amber sm" data-act="xcCfFill" data-id="${c.id}">Deliver ${esc(fsItemName(m[0]))}</button><button class="btn ghost sm" data-act="xcCfConf" data-id="">Cancel</button>` : `<button class="btn sm" data-act="xcCfConf" data-id="${c.id}">Deliver</button>`) : `<button class="btn ghost sm" data-act="xcCfForge" data-s="${c.s}" data-t="${c.t}" data-set="${c.set}">Forge one ›</button>`}</div>`; }).join("")}</div>` : `<p class="note">No open commissions. Be the first: post one and let the galaxy's crafters compete for it.</p>`;
  return `<div class="xcauh"><b>⚒ Commissions</b><small>Ask for exactly the piece you need, or craft for others and get paid. Delivered pieces carry the crafter's name.</small></div>${form}<h2 class="sec">Open commissions</h2>${list}${ct}`; }
setTimeout(() => { try {
  const t0 = ACT.xcTab; ACT.xcTab = function (d) { const r = t0.apply(this, arguments); if (d && d.v === "com") { XC.cconf = null; xcComLoad(); } return r; };
  const p0 = ACT.xcPick; ACT.xcPick = function (d) { XC.bunOn = 0; return p0.apply(this, arguments); };
  Object.assign(ACT, {
    xcBunOn: () => { XC.bunOn = 1; XC.bun = { set: null, ids: [] }; renderSheet(); }, xcBunX: () => { XC.bunOn = 0; renderSheet(); },
    xcBunSet: d => { const pr = document.getElementById("xcbprice"); if (pr) XC.bprice = pr.value; XC.bun = { set: d.k, ids: [] }; renderSheet(); },
    xcBunT: d => { const pr = document.getElementById("xcbprice"); if (pr) XC.bprice = pr.value; const B = XC.bun; const i = B.ids.indexOf(d.id); if (i >= 0) B.ids.splice(i, 1); else if (B.ids.length < 8) B.ids.push(d.id); renderSheet(); },
    xcBunPost: async () => { const f = fsOf(), B = XC.bun, pr = Math.round(+((document.getElementById("xcbprice") || {}).value || 0)); if (!B || B.ids.length < 2) return; if (!(pr >= 10)) return toast("Set a price of at least ₵10.", "warn"); if (XC.bbusy) return;
      const its = B.ids.map(id => f.inv.find(x => x.id === id)).filter(it => it && !xcEquipped(it) && !it.lk && !it.bind); if (its.length < 2) return; const items = its.map(it => Object.assign(xcItemOf(it), { setn: FS_SETS[it.set][0] }));
      f.inv = f.inv.filter(x => !its.includes(x)); const o = { key: xcKey(), items, price: pr, hours: XC.hours || 72 }; S.xcBOut = (S.xcBOut || []).concat(o); dirty(); flush(); XC.bbusy = 1;
      try { const r = await window.udfXc.postBundle(items, pr, o.hours, o.key); S.xcBOut = S.xcBOut.filter(x => x !== o); if (r && (r.ok || r.err === "dupe")) toast(`Bundle listed for ₵${fmt(pr)}.`, "win"); else { for (const g of items) xcReturn(g, 0); toast(`Couldn't list it: ${xcErr(r && r.err)}. The pieces are back.`, "warn"); } }
      catch (e) { toast("No answer from the Exchange. It will be retried automatically.", "warn"); } finally { XC.bbusy = 0; } XC.bunOn = 0; XC.bprice = ""; dirty(); flush(); sheet.tab = "list"; xcLoad("list"); },
    xcCfNew: () => { XC.cform = { s: "weapon", t: 5, set: (() => { try { const b = fsBestSet(); return FS_SETS[b] && !BSET[b] && !SBG[b] ? b : "conq"; } catch (e) { return "conq"; } })(), cr: "" }; renderSheet(); },
    xcCfX: () => { XC.cform = null; renderSheet(); },
    xcCf: d => { const c = document.getElementById("xccrew"); if (c) XC.cform.cr = c.value; XC.cform[d.f] = d.f === "t" ? +d.v : d.v; renderSheet(); },
    xcCfPost: async () => { const F = XC.cform, cr = Math.round(+((document.getElementById("xccrew") || {}).value || 0)); if (!F || XC.cbusy) return; if (!(cr >= 10)) return toast("Set a reward of at least ₵10.", "warn"); if (XC.bal && XC.bal.cr < cr) return toast(`You have ₵${fmt(XC.bal.cr)}.`, "warn");
      XC.cbusy = 1; const key = F.key || (F.key = xcKey()); try { const r = await window.udfXc.comPost(F.s, F.t, F.set, cr, key); if (r && r.ok) { XC.cform = null; if (XC.bal && r.cr != null) XC.bal.cr = r.cr; toast(`Commission posted: ₵${fmt(cr)} held until a crafter delivers.`, "win"); } else toast(`Couldn't post it: ${xcErr(r && r.err)}.`, "warn"); }
      catch (e) { toast("No answer from the Exchange. Tap Post again: it can only be posted once.", "warn"); } finally { XC.cbusy = 0; } xcComLoad(); },
    xcCfConf: d => { XC.cconf = d.id ? +d.id : null; renderSheet(); },
    xcCfFill: async d => { const id = +d.id, c = (XC.coms || []).find(x => x.id === id); if (!c || XC.cbusy) return; const f = fsOf(), it = xcComMatch(c)[0]; if (!it) return toast("You no longer hold a matching piece.", "warn");
      const item = xcItemOf(it); f.inv = f.inv.filter(x => x !== it); dirty(); flush(); XC.cbusy = 1; const key = xcKey();
      try { const r = await window.udfXc.comFill(id, item, key); if (r && r.ok) { XC.cconf = null; if (XC.bal && r.cr != null) XC.bal.cr = r.cr; toast(`Delivered! ₵${fmt(r.paid)} paid after the fee.`, "win"); try { xcVaultFx({ kind: "gear", s: item.s, f: item.f, t: item.t, name: `₵${fmt(r.paid)} earned` }, item.t); } catch (e) {} } else { xcReturn(item, 0); toast(`Not delivered: ${xcErr(r && r.err)}. The piece is back in your hold.`, "warn"); } }
      catch (e) { xcReturn(item, 0); toast("No answer from the Exchange. The piece is back in your hold; try again.", "warn"); } finally { XC.cbusy = 0; dirty(); flush(); } xcComLoad(); },
    xcCfCancel: async d => { try { const r = await window.udfXc.comCancel(+d.id); if (r && r.ok) { if (XC.bal && r.cr != null) XC.bal.cr = r.cr; toast("Commission cancelled: the reward is back.", "info"); } else toast(`Couldn't cancel: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } xcComLoad(); },
    xcCfForge: d => { openSheet({ type: "flagship", tab: "forge", noIntro: 1 }); setTimeout(() => { try { ACT.fgLoad({ s: d.s, t: d.t, set: d.set }); } catch (e) {} }, 80); },
    xcCtGo: async d => { const c = xcContracts()[+d.i], f = fsOf(); if (!c) return; const D = S.xcCt && S.xcCt.d === utcDay() ? S.xcCt : (S.xcCt = { d: utcDay(), done: [] }); if (D.done.includes(c.i) || (f.mats[c.k] || 0) < c.n || XC.ctbusy) return;
      XC.ctbusy = 1; f.mats[c.k] -= c.n; if (f.mats[c.k] <= 0) delete f.mats[c.k]; D.done.push(c.i); dirty(); flush();
      try { const r = await window.udfXc.earn(c.cr, "contract"); if (r && r.got > 0) { toast(`Contract complete: +₵${fmt(r.got)}.`, "win"); if (XC.bal) XC.bal.cr = r.cr; } else toast("Contract complete. Today's Galactic Credit limit is already reached, so no credits this time.", "info"); }
      catch (e) { S.xcPend = (S.xcPend || 0) + c.cr; toast("Contract complete. The credits will arrive when the Exchange answers.", "info"); } finally { XC.ctbusy = 0; } renderSheet(); } });
} catch (e) {} }, 100);
async function xcBOutSync() { if (!xcOn() || !S || !Array.isArray(S.xcBOut) || !S.xcBOut.length) return; for (const o of S.xcBOut.slice()) { try { const r = await window.udfXc.postBundle(o.items, o.price, o.hours, o.key); if (r && (r.ok || r.err === "dupe")) S.xcBOut = S.xcBOut.filter(x => x !== o); else if (r && r.err) { for (const g of o.items) xcReturn(g, 0); S.xcBOut = S.xcBOut.filter(x => x !== o); toast(`Bundle refused (${xcErr(r.err)}). The pieces are back.`, "warn"); } dirty(); flush(); } catch (e) { break; } } }
setInterval(() => { try { if (S && G.ready && xcOn()) xcBOutSync(); } catch (e) {} }, 120000); setTimeout(() => { try { if (S && G.ready && xcOn()) xcBOutSync(); } catch (e) {} }, 17000);
document.head.insertAdjacentHTML("beforeend", `<style>
.lb-fb{font-style:normal;font-weight:700;font-size:11px;padding:1px 7px;border-radius:99px;color:#ffd9a8;border:1px solid rgba(255,190,120,.45);background:rgba(255,160,80,.1);margin-left:4px}
.xcbuni{display:grid!important;grid-template-columns:1fr 1fr;gap:2px;padding:3px!important}.xcbuni .fsimg{width:100%;height:100%}
.xcbset{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.xcbset button{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);color:inherit;font:inherit;font-size:13px}.xcbset button.on{border-color:#ffd36a;background:rgba(255,211,106,.12)}.xcbset .fsseti{width:20px;height:20px}
.xcpick.on .xcard{outline:2px solid #ffd36a;outline-offset:-2px}.xccnew{margin:6px 0 4px}
.xcct{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}.xcct img{width:40px;height:40px;object-fit:contain}.xcct>div{flex:1;min-width:0;display:flex;flex-direction:column}.xcct small{opacity:.7}.xcct.dn{opacity:.55}
.xcbunbtn{margin:4px 0 10px}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
# the Sell tab: bundle mode and its button
rep('else if (tab === "sell") { const f = fsOf(), gear =', 'else if (tab === "sell" && XC.bunOn) body = xcBunHTML(b);\n  else if (tab === "sell") { const f = fsOf(), gear =')
rep(': `<h2 class="sec">Flagship gear</h2><div class="xclist">${gear.map(', ': `${xcBunPool().length && !(invOn() && INV.ready) ? `<button class="btn ghost wide xcbunbtn" data-act="xcBunOn">▣ Sell a set bundle</button>` : ""}<h2 class="sec">Flagship gear</h2><div class="xclist">${gear.map(')
open(p, "w", encoding="utf-8").write(s)
print("p1145 ok")
