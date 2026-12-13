"""v1154 THE EXCHANGE REMASTERED (owner: "how do we remaster and revise this to be more visually entertaining and awesome? ... i want
addictive", then "build it all").
* Four main tabs instead of eleven: Shop (Showroom, Browse, Merchants), Auctions (Auctions, Commissions), Sell (Sell, Buy orders, Trade),
  My Trades (Listings, Earnings, Vault, History). Opening the Exchange lands on the Showroom.
* The Showroom: the three rarest lots on show (cosmetics play live on your own flagship), the Black Market, rows of Just listed,
  Ending soon, Deals and Completes your set, the galaxy's trade feed with the day's biggest sale, your trader rank, your watchlist,
  and one-tap chips into Browse (Thrusters, Firing effects, Colours, Arrivals, Gear, Materials).
* The Black Market (server: xc_black_get / xc_black_buy, tools/sql/xc_v8.sql): 02:00 to 06:00 UTC daily, three rare cosmetics chosen by
  the date, five of each for the whole galaxy, one each per commander; a countdown when it's closed.
* Trader rank (Peddler, Broker, Magnate, Exchange Lord) from completed trades; each rank takes a point off the sale fee.
* Watchlist: star a listing; you're told when one lists at or under your price.
* "Sold!": a credit burst and sound when one of your listings sells while you play.
* Buying a cosmetic plays its reveal with Equip now. Cards carry serial, deal and collection badges.
* Browse's family filter now applies when you press Search (it was only read by one path before).
GAME_V 1154."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1154;", s); assert k == 1
rep('xcOpen: () => { openSheet({ type: "xc", tab: "market" }); xcLoad("market");', 'xcOpen: () => { openSheet({ type: "xc", tab: "show" }); xcLoad("market");')
rep('function shXc() { const tab = sheet.tab || "market", b = XC.bal, on = xcOn();', 'function shXc() { if (!sheet.tab) sheet.tab = "show"; const tab = sheet.tab, b = XC.bal, on = xcOn();')

JS = r'''
/* ---------- v1154 the Exchange remastered ---------- */
const XC_MAIN = [["shop", "Shop", [["show", "Showroom"], ["market", "Browse"], ["merch", "Merchants"]]], ["aucs", "Auctions", [["auc", "Auctions"], ["com", "Commissions"]]],
  ["sells", "Sell", [["sell", "Sell"], ["orders", "Buy orders"], ["trade", "Trade"]]], ["mine", "My Trades", [["list", "Listings"], ["earn", "Earnings"], ["vault", "Vault"], ["hist", "History"]]]];
const XC_RANK = [["Peddler", "#9fb4c8"], ["Broker", "#5ff0ff"], ["Magnate", "#ffd36a"], ["Exchange Lord", "#ff7ae0"]];
const xcMainOf = t => XC_MAIN.find(m => m[2].some(x => x[0] === t)) || XC_MAIN[0];
function xcTabsHTML(tab) { const M = xcMainOf(tab); return `<div class="xcmain">${XC_MAIN.map(m => `<button class="${m === M ? "on" : ""}" data-act="xcTab" data-v="${m[2][0][0]}">${m[1]}</button>`).join("")}</div>${M[2].length > 1 ? `<div class="xcsub">${M[2].map(([k, n]) => `<button class="${tab === k ? "on" : ""}" data-act="xcTab" data-v="${k}">${n}</button>`).join("")}</div>` : ""}`; }
function xcRankHTML() { const R = XC.bal && XC.bal.rank; if (!R) return ""; const T = XC_RANK[R.rank] || XC_RANK[0], lo = [0, 10, 50, 150][R.rank], k = R.next ? Math.min(1, (R.n - lo) / (R.next - lo)) : 1;
  return `<div class="xcrank" style="--rc:${T[1]}"><div><small>Trader rank</small><b>${T[0]}</b></div><div class="xcrbar"><i style="width:${Math.round(k * 100)}%"></i></div><small>${R.next ? `${fmt(R.n)} / ${fmt(R.next)} trades to ${XC_RANK[R.rank + 1][0]}` : `${fmt(R.n)} trades · top rank`} · sale fee ${XC.bal.fee}%</small></div>`; }
/* the Showroom's data */
const XSH = { at: 0, busy: 0, rare: [], fresh: [], end: [], pool: [], black: null, bAt: 0 };
async function xcShowLoad(force) { if (!xcOn() || XSH.busy || (!force && now() - XSH.at < 30000)) return; XSH.busy = 1;
  try { const S0 = window.udfXc.search, [b, a, c, d, e, bm] = await Promise.all([window.udfXc.bal(), S0({ sort: "rar", lim: 8 }), S0({ sort: "new", lim: 12 }), S0({ sort: "ending", lim: 10 }), S0({ sort: "price_asc", lim: 40 }), window.udfXc.blackGet ? window.udfXc.blackGet().catch(() => null) : null]);
    XC.bal = b || XC.bal; XSH.rare = ((a && a.rows) || []).filter(r => !r.mine).slice(0, 3); XSH.fresh = (c && c.rows) || []; XSH.end = (d && d.rows) || []; XSH.pool = ((e && e.rows) || []).concat(XSH.fresh, XSH.end); XSH.black = bm; XSH.at = now(); try { bsPulse(); } catch (er) {} } catch (er) {} finally { XSH.busy = 0; } if (sheet && sheet.type === "xc" && sheet.tab === "show") renderSheet(); }
function xsDeal(r) { try { const it = r.item; if (!it || r.mine) return 0; const unit = x => x.item.kind === "mat" ? x.price / Math.max(1, x.qty || x.item.n || 1) : x.price, like = x => x !== r && x.id !== r.id && x.item && x.item.kind === it.kind && (it.kind === "mat" ? x.item.k === it.k : it.kind === "cos" ? x.item.def === it.def : x.rar === r.rar && (x.item.set || "") === (it.set || ""));
    const P = XSH.pool.filter(like).map(unit).sort((a, b) => a - b); if (P.length < 2) return 0; const med = P[P.length >> 1], u = unit(r); return med > 0 && u < med * .8 ? Math.round((1 - u / med) * 100) : 0; } catch (e) { return 0; } }
function xsColOf(it) { try { if (!it || it.kind !== "cos") return null; const own = iaOwnedSet(); if (own.has(it.def)) return null; for (const [k, n, L] of IA_COL) if (L.includes(it.def)) { const have = L.filter(x => own.has(x)).length; if (have >= 1) return [n, have + 1, L.length]; } } catch (e) {} return null; }
function xsIcon(it, rar) { if (!it) return ""; if (it.kind === "cos") return iaSwatch(IA_TH[it.def] ? it.def : null); if (it.kind === "gear") return `<span class="fsimg ${fsGearCls(it)}"></span>`; return `<b>${esc((FS_MATS[(it.k || "").replace(/\d$/, "")] || ["", "◇"])[1])}</b>`; }
function xsTile(r) { const it = r.item || {}, T = xcTier(r.rar || it.t || 1), dl = xsDeal(r), col = xsColOf(it), w = xrWatched(r);
  return `<div class="xstile" style="--rc:${T[1]}"><button class="xsti" data-act="xsOpen" data-id="${r.id}" aria-label="${esc(r.name || it.name || "")}">${xsIcon(it, r.rar)}</button>${dl ? `<span class="xsdeal">−${dl}%</span>` : ""}${it.serial ? `<span class="xsser">#${it.serial}${it.minted ? `/${it.minted}` : ""}</span>` : ""}
    <b>${esc(r.name || it.name || "")}</b><small>${esc(T[0])}${r.exp ? ` · ${ftime(Math.max(0, new Date(r.exp).getTime() - now()))}` : ""}</small>${col ? `<em class="xscol">Completes ${esc(col[0])} ${col[1]}/${col[2]}</em>` : ""}<div class="xstb"><span>₵ ${fmt(r.price)}</span><button class="xsstar${w ? " on" : ""}" data-act="xsWatch" data-id="${r.id}" aria-label="Watch">★</button></div></div>`; }
function xsRow(title, rows, empty) { return `<div class="xsrow"><h3>${title}</h3><div class="xsstrip">${rows.length ? rows.map(xsTile).join("") : `<p class="note">${empty}</p>`}</div></div>`; }
function xsHero() { const R = XSH.rare; if (!R.length) return `<div class="xshero empty"><p class="note">${XSH.busy || !XSH.at ? "Opening the showroom…" : "No rare lots on show right now. List one and it could headline here."}</p></div>`;
  return `<div class="xshero">${R.map((r, i) => { const it = r.item || {}, T = xcTier(r.rar || it.t || 1), cos = it.kind === "cos" && IA_TH[it.def];
    return `<div class="xshc${i === 0 ? " big" : ""}" style="--rc:${T[1]}"><div class="xshv">${cos ? `<canvas data-ia="${it.def}"></canvas>` : `<span class="xrhi">${xsIcon(it, r.rar)}</span>`}<span class="xshl">${esc(T[0])}${it.serial ? ` · #${it.serial}` : ""}</span></div><div class="xshm"><b>${esc(r.name || it.name || "")}</b><small>Seller: ${esc(r.seller || "")}</small><div><span>₵ ${fmt(r.price)}</span>${cos ? `<button class="btn ghost sm" data-act="iaPrev" data-def="${it.def}">Try on</button>` : ""}<button class="btn amber sm" data-act="xsOpen" data-id="${r.id}">View</button></div></div></div>`; }).join("")}</div>`; }
function xsBlack() { const B = XSH.black; if (!B) return ""; const T0 = now();
  if (!B.open) { const nx = B.next ? new Date(B.next).getTime() : 0; return `<div class="xsbm closed"><div class="xsbmh"><b>The Black Market</b><small>A dealer with three rare cosmetics appears once a day, 02:00 to 06:00 UTC. Five of each, for the whole galaxy.</small></div><div class="xsbmt"><small>Opens in</small><b data-cd="${nx}">${ftime(Math.max(0, nx - T0))}</b></div></div>`; }
  const cl = B.closes ? new Date(B.closes).getTime() : 0;
  return `<div class="xsbm open"><div class="xsbmh"><b>The Black Market is open</b><small>Closes in <em data-cd="${cl}">${ftime(Math.max(0, cl - T0))}</em> · one of each per commander</small></div><div class="xsbmo">${(B.offers || []).map(o => { const T = xcTier(o.rar), cos = IA_TH[o.def];
    return `<div class="xsbo" style="--rc:${T[1]}">${cos ? `<canvas data-ia="${o.def}"></canvas>` : ""}<b>${esc(o.name)}</b><small>${esc(T[0])} · ${o.left} left</small><div><button class="btn ghost sm" data-act="iaPrev" data-def="${o.def}">Try on</button>${o.mine ? `<span class="xsown">Yours</span>` : `<button class="btn amber sm" data-act="xsBlackBuy" data-s="${o.slot}" ${o.left > 0 && XC.bal && XC.bal.cr >= o.price ? "" : "disabled"}>₵ ${fmt(o.price)}</button>`}</div></div>`; }).join("")}</div></div>`; }
function xrFeed() { const P = XC.pulse; if (!P) return ""; const top = (P.top || [])[0], feed = (P.feed || []).slice(0, 8);
  return `<div class="xrfeedc"><h3>Galaxy trades <small>${fmt(P.n || 0)} in 24 h</small></h3>${top ? `<div class="xstop" style="--rc:${xcTier(top.rar)[1]}"><small>Biggest sale today</small><b>${esc(top.name)}</b><span>₵ ${fmt(top.price)}</span></div>` : ""}${feed.map(x => `<div class="xcfd" style="--rc:${xcTier(x.rar || 7)[1]}">✦ ${esc(x.txt)}<small>${ftime(now() - new Date(x.at).getTime())} ago</small></div>`).join("") || `<p class="note">Quiet so far today.</p>`}</div>`; }
function xsChips() { return `<div class="xschips">${[["thruster", "Thrusters"], ["wpn", "Firing effects"], ["wcol", "Colours"], ["warp", "Arrivals"], ["gear", "Gear"], ["mat", "Materials"]].map(([k, n]) => `<button data-act="xsChip" data-k="${k}">${n}</button>`).join("")}</div>`; }
function xsWatchHTML() { const L = xcWatchL(); if (!L.length) return ""; return `<div class="xswl"><h3>Watching</h3>${L.map((w, i) => `<div><b>${esc(w.n)}</b><small>at or under ₵${fmt(w.max)}${w.hit ? ` · <em>listed for ₵${fmt(w.hit)}</em>` : ""}</small><button class="btn ghost sm" data-act="xsUnwatch" data-i="${i}" aria-label="Stop watching">✕</button></div>`).join("")}</div>`; }
function xsShowHTML() { setTimeout(() => { try { iaMount(); } catch (e) {} }, 40); xcShowLoad(); const own = iaOwnedSet(), colRows = XSH.pool.filter(r => !r.mine && xsColOf(r.item)).slice(0, 10), deals = XSH.pool.filter(r => xsDeal(r) > 0).sort((a, b) => xsDeal(b) - xsDeal(a)).slice(0, 10);
  return `${xsHero()}${xsChips()}${xsBlack()}${xsRow("Just listed", XSH.fresh.slice(0, 12), "Nothing new in the last while.")}${xsRow("Ending soon", XSH.end.slice(0, 10), "No lots ending soon.")}${deals.length ? xsRow("Deals", deals, "") : ""}${colRows.length ? xsRow("Completes your set", colRows, "") : ""}${xsWatchHTML()}${xrFeed()}`; }
/* the frame: rank under the balance, the four tabs, the Showroom */
{ const x0 = shXc; shXc = function () { let h = x0.apply(this, arguments); try { const tab = sheet.tab || "show";
    h = h.replace(/<div class="segc xctabs">[\s\S]*?<\/div>/, xcTabsHTML(tab)).replace('<div class="xchd2">', xcRankHTML() + '<div class="xchd2">');
    if (tab === "show" && xcOn()) { const i = h.indexOf('<div class="xcsub">'), j = i < 0 ? -1 : h.indexOf("</div>", i) + 6; if (j > 5) h = h.slice(0, j) + `<div class="xshow">${xsShowHTML()}</div>` + h.slice(j); } } catch (e) {} return h; }; }
/* watchlist */
function xcWatchL() { return Array.isArray(S && S.xrWatch) ? S.xrWatch : []; }
function xrWatched(r) { const n = (r.name || (r.item || {}).name || "").replace(/ #\d+$/, ""); return xcWatchL().some(w => w.n === n); }
async function xcWatchTick() { try { if (!xcOn() || !xcWatchL().length || document.hidden) return; for (const w of xcWatchL().slice(0, 6)) { const r = await window.udfXc.search({ q: w.n, sort: "price_asc", lim: 1 }); const x = r && r.rows && r.rows[0]; if (!x || x.mine) { w.hit = 0; continue; }
      if (x.price <= w.max) { if (w.seen !== x.id) { w.seen = x.id; w.hit = x.price; toast(`★ ${x.name} just listed for ₵${fmt(x.price)}, at or under your price.`, "win"); try { wsPlay("rare"); } catch (e) {} } } else w.hit = 0; } dirty(); } catch (e) {} }
setInterval(xcWatchTick, 180000); setTimeout(xcWatchTick, 20000);
/* "Sold!" while you play */
function xcSoldFx(cr) { try { if (reduced) return toast(`Sold! +₵${fmt(cr)}`, "win"); const el = document.createElement("div"); el.className = "xcsold"; el.innerHTML = `<b>Sold!</b><span>+₵${fmt(cr)}</span>${Array.from({ length: 14 }, (_, i) => `<i style="--a:${i * 25.7}deg;--d:${(i % 4) * 60}ms"></i>`).join("")}`; document.body.appendChild(el); setTimeout(() => el.remove(), 2600); try { wsLoad && wsLoad(); wsPlay("win"); } catch (e) {} } catch (e) {} }
async function xcSoldTick() { try { if (!xcOn() || document.hidden) return; const b = await window.udfXc.bal(); if (!b) return; const p = XSH.lastBal; XSH.lastBal = { sales: b.sales, cr: b.cr };
    if (p && b.sales > p.sales) xcSoldFx(Math.max(0, b.cr - p.cr) || 0); XC.bal = b; } catch (e) {} }
setInterval(xcSoldTick, 45000); setTimeout(xcSoldTick, 12000);
/* countdowns on the page */
setInterval(() => { try { document.querySelectorAll(".xshow [data-cd]").forEach(e => { const t = +e.dataset.cd; if (t) e.textContent = ftime(Math.max(0, t - now())); }); } catch (e) {} }, 1000);
setTimeout(() => { try { const t0 = ACT.xcTab, f0 = ACT.xcFind, b0 = ACT.xcBuy; Object.assign(ACT, {
  xcTab: d => { const r = t0(d); if (d.v === "show") xcShowLoad(true); return r; },
  xcFind: d => { const r = f0(d); try { const el = document.getElementById("xcslot"); if (el && XC.f.cat === "cos") { XC.f.slot = el.value; xcLoad("market"); } else delete XC.f.slot; } catch (e) {} return r; },
  xcBuy: async d => { const row = (XC.rows || []).concat(XSH.pool, XSH.rare).find(x => String(x.id) === String(d.id)), cr0 = XC.bal && XC.bal.cr; const r = await b0(d);
    try { if (row && row.item && row.item.kind === "cos" && XC.bal && XC.bal.cr < cr0) { await iaSync(true, true); const it = iaState().items.find(x => x.def === row.item.def && x.serial === row.item.serial); if (it) { IA.justGot = it.id; iaReveal(it); } } } catch (e) {} XSH.at = 0; return r; },
  xsOpen: d => { const row = XSH.pool.concat(XSH.rare).find(x => String(x.id) === String(d.id)); if (!row) return; XC.rows = [row].concat((XC.rows || []).filter(x => x.id !== row.id)); XC.conf = row.id; sheet.tab = "market"; renderSheet(); },
  xsChip: d => { const k = d.k; XC.f = Object.assign({}, XC.f, k === "gear" || k === "mat" ? { cat: k, slot: "" } : { cat: "cos", slot: k }, { q: "" }); sheet.tab = "market"; renderSheet(); xcLoad("market"); },
  xsWatch: d => { const row = XSH.pool.concat(XSH.rare, XC.rows || []).find(x => String(x.id) === String(d.id)); if (!row) return; const n = (row.name || (row.item || {}).name || "").replace(/ #\d+$/, ""), L = xcWatchL(); const i = L.findIndex(w => w.n === n);
    if (i >= 0) { L.splice(i, 1); toast(`Stopped watching ${n}.`, "info"); } else { S.xrWatch = L.concat([{ n, max: row.price, seen: row.id }]).slice(-12); toast(`Watching ${n}: you'll hear when one lists at ₵${fmt(row.price)} or less.`, "info"); } dirty(); renderSheet(); },
  xsUnwatch: d => { S.xrWatch = xcWatchL().filter((_, i) => i !== +d.i); dirty(); renderSheet(); },
  xsBlackBuy: async d => { try { const r = await window.udfXc.blackBuy(+d.s, xcKey()); if (r && r.ok) { if (XC.bal) XC.bal.cr = r.cr; await iaSync(true, true); IA.justGot = r.got.id; iaReveal(r.got); XSH.at = 0; xcShowLoad(true); }
      else toast(r && r.err === "gone" ? "Sold out. The dealer's gone through all five." : r && r.err === "closed" ? "The Black Market has closed for today." : r && r.err === "funds" ? "Not enough Galactic Credits." : r && r.err === "mine" ? "You already have this one from today's dealer." : "The dealer turned you away. Try again.", "warn"); } catch (e) { toast("Couldn't reach the Black Market.", "warn"); } } }); } catch (e) {} }, 200);
/* the market's own cards get the badges too */
{ const c0 = xcCard; xcCard = function (item, extra, rar) { let h = c0.apply(this, arguments); try { if (item && item.kind === "cos" && item.serial) { const col = xsColOf(item); h = h.replace('<div class="xcm">', `<div class="xcm"><span class="xrbadges"><span class="xsser">#${item.serial}${item.minted ? ` of ${item.minted}` : ""}</span>${col ? `<em class="xscol">Completes ${esc(col[0])} ${col[1]}/${col[2]}</em>` : ""}</span>`); } } catch (e) {} return h; }; }
document.head.insertAdjacentHTML("beforeend", `<style>
.xcmain{flex-shrink:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0 6px}
.xcmain button{padding:10px 4px;border-radius:12px;border:1px solid rgba(95,240,255,.18);background:rgba(95,240,255,.04);color:#cfe6f2;font:700 13px var(--f-display,system-ui);letter-spacing:.03em}
.xcmain button.on{background:linear-gradient(180deg,rgba(95,240,255,.22),rgba(95,240,255,.06));border-color:rgba(95,240,255,.6);color:#fff;box-shadow:0 0 18px rgba(95,240,255,.2)}
.xcsub{flex-shrink:0;display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.xcsub button{padding:5px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:none;color:#aac0cf;font:inherit;font-size:12px}.xcsub button.on{color:#5ff0ff;border-color:#5ff0ff}
.xcrank{flex-shrink:0;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;margin:6px 0;padding:8px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 35%,transparent);background:color-mix(in srgb,var(--rc) 6%,transparent)}
.xcrank>div:first-child{display:flex;flex-direction:column}.xcrank small{font-size:10.5px;opacity:.75}.xcrank b{color:var(--rc);font:700 14px var(--f-display,system-ui)}.xcrank>small{grid-column:1/-1}
.xcrbar{height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.xcrbar i{display:block;height:100%;background:linear-gradient(90deg,var(--rc),#fff);border-radius:3px}
.xshow{flex-shrink:0;display:flex;flex-direction:column;gap:12px}
.xshero{display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:1fr 1fr;gap:8px}.xshero.empty{display:block}
.xshc{position:relative;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:radial-gradient(120% 80% at 50% 0%,color-mix(in srgb,var(--rc) 16%,transparent),#060a14 70%);box-shadow:0 0 22px color-mix(in srgb,var(--rc) 18%,transparent)}
.xshc.big{grid-row:1/3}.xshv{position:relative;flex:1;min-height:90px}.xshc.big .xshv{min-height:170px}.xshv canvas{position:absolute;inset:0;width:100%;height:100%}
.xrhi{position:absolute;inset:0;display:grid;place-items:center}.xrhi .fsimg{width:72px;height:72px}.xshc.big .xrhi .fsimg{width:120px;height:120px}.xrhi b{font-size:40px;color:var(--rc)}
.xshl{position:absolute;left:8px;top:8px;font:700 9.5px system-ui;letter-spacing:.12em;text-transform:uppercase;color:var(--rc);background:rgba(0,0,0,.55);padding:3px 7px;border-radius:999px}
.xshm{display:flex;flex-direction:column;gap:2px;padding:8px 10px 10px}.xshm b{font-size:13px;line-height:1.2}.xshm small{font-size:11px;opacity:.65}.xshm>div{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px}.xshm>div span{flex:1;font:700 14px var(--f-display,system-ui);color:#ffe9a8}
.xschips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.xschips button{flex-shrink:0;padding:7px 14px;border-radius:999px;border:1px solid rgba(95,240,255,.3);background:rgba(95,240,255,.06);color:#dff6ff;font:inherit;font-size:12.5px}
.xsbm{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;border:1px solid rgba(255,90,170,.35);background:linear-gradient(135deg,rgba(60,8,40,.55),rgba(10,6,20,.8));box-shadow:inset 0 0 40px rgba(255,60,160,.08)}
.xsbm.closed{flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap}.xsbmh{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.xsbmh b{font:700 15px var(--f-display,system-ui);color:#ff9ad8;letter-spacing:.04em}.xsbmh small{font-size:11.5px;opacity:.75}.xsbmh em{font-style:normal;color:#fff}
.xsbmt{display:flex;flex-direction:column;align-items:flex-end}.xsbmt small{font-size:10.5px;opacity:.7}.xsbmt b{font:700 18px var(--f-display,system-ui);color:#ff9ad8;font-variant-numeric:tabular-nums}
.xsbmo{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.xsbo{display:flex;flex-direction:column;gap:3px;padding:8px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 40%,transparent);background:rgba(0,0,0,.35)}
.xsbo canvas{width:100%;height:84px;border-radius:8px}.xsbo b{font-size:12.5px}.xsbo small{font-size:11px;opacity:.7}.xsbo>div{display:flex;gap:6px;flex-wrap:wrap}.xsown{font-size:11px;color:#7dffb0;align-self:center}
.xsrow h3,.xrfeedc h3,.xswl h3{margin:0 0 6px;font:700 13px var(--f-display,system-ui);letter-spacing:.08em;text-transform:uppercase;color:#9fe8ff}.xrfeedc h3 small{opacity:.6;font-weight:400;letter-spacing:0;text-transform:none}
.xsstrip{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
.xstile{position:relative;flex:0 0 132px;display:flex;flex-direction:column;gap:2px;padding:8px;border-radius:14px;border:1px solid color-mix(in srgb,var(--rc) 40%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 10%,transparent),rgba(6,10,20,.85))}
.xsti{height:64px;display:grid;place-items:center;border:0;border-radius:10px;background:rgba(0,0,0,.3);color:inherit}.xsti .fsimg{width:54px;height:54px}.xsti b{font-size:28px;color:var(--rc)}
.xstile>b{font-size:11.5px;line-height:1.25;max-height:2.5em;overflow:hidden}.xstile small{font-size:10.5px;opacity:.65}
.xsdeal{position:absolute;right:6px;top:6px;font:700 10px system-ui;color:#062;background:#7dffb0;padding:2px 6px;border-radius:999px}
.xsser{font:700 9.5px system-ui;letter-spacing:.06em;color:#ffe9a8;opacity:.9}.xstile .xsser{position:absolute;left:8px;top:6px;background:rgba(0,0,0,.6);padding:2px 6px;border-radius:999px}
.xscol{font-style:normal;font-size:10px;color:#ffd77a}.xrbadges{display:flex;gap:8px;flex-wrap:wrap}
.xstb{display:flex;align-items:center;justify-content:space-between;margin-top:2px}.xstb span{font:700 12.5px var(--f-display,system-ui);color:#ffe9a8}
.xsstar{border:0;background:none;color:#556;font-size:15px;padding:0 2px}.xsstar.on{color:#ffd36a;text-shadow:0 0 8px #ffd36a}
.xrfeedc{display:flex;flex-direction:column;gap:4px}.xstop{display:grid;grid-template-columns:1fr auto;padding:8px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:color-mix(in srgb,var(--rc) 8%,transparent)}
.xstop small{grid-column:1/-1;font-size:10.5px;opacity:.7;letter-spacing:.06em;text-transform:uppercase}.xstop b{color:var(--rc)}.xstop span{font:700 14px var(--f-display,system-ui);color:#ffe9a8}
.xswl{display:flex;flex-direction:column;gap:4px}.xswl>div{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.03)}.xswl b{font-size:12.5px}.xswl small{flex:1;font-size:11px;opacity:.75}.xswl em{color:#7dffb0;font-style:normal}
.xcsold{position:fixed;left:50%;top:38%;z-index:9500;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none;animation:xcso 2.6s ease forwards}
.xcsold b{font:800 34px var(--f-display,system-ui);color:#ffe28a;text-shadow:0 0 24px #ffb000,0 2px 0 #7a4b00}.xcsold span{font:700 20px var(--f-display,system-ui);color:#fff;text-shadow:0 0 12px #ffd36a}
.xcsold i{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:radial-gradient(#fff4c0,#ffb300);box-shadow:0 0 8px #ffcc33;animation:xcsc 1.6s ease-out var(--d) forwards;opacity:0}
@keyframes xcso{0%{opacity:0}12%{opacity:1}80%{opacity:1}100%{opacity:0}}
@keyframes xcsc{0%{opacity:1;transform:rotate(var(--a)) translateX(0)}100%{opacity:0;transform:rotate(var(--a)) translateX(150px)}}
@media (min-width:900px){.xshero{grid-template-columns:1.6fr 1fr 1fr;grid-template-rows:1fr}.xshc.big{grid-row:auto}}
</style>`);
'''
rep('function shEvents(inline) {', JS + '\nfunction shEvents(inline) {')
open(p, "w", encoding="utf-8").write(s)
print("ok p1154")
