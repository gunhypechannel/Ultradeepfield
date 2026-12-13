"""v1137 THE MARKET, part one (owner: "evolve and expand the visual and customization of the market to be the best feature of the game",
"Build it all").
* The Auction House: a new Auctions tab. Legendary pieces and rarer can be auctioned from the Sell tab (2, 12 or 24 hours, a starting bid).
  Bids are held by the Exchange; an outbid commander gets the credits back at once (with a note); each bid must beat the last by 5%
  (at least 10); a bid in the last two minutes adds two minutes, so nobody can snipe. The server closes auctions on the minute: the
  winner gets the piece (its record shows the auction), the seller the price minus the usual fee; with no bids the piece comes back.
* Try it on: the showcase (tap any piece) shows what equipping it would change in your totals, against the piece you wear in that slot,
  and a button to see its set's look on your flagship.
* Deals: a listing more than 25% under the going price of three or more like it on the page gets a "Deal -X%" badge.
* Storefronts: every merchant's page has a banner in their colour, up to three Featured listings and a Museum of up to six trophies.
  Your own storefront (Merchants tab) has a Customize panel: banner colour, featured listings, museum pieces. The museum only shows
  pieces; they stay in your hold.
All of it runs on the server (xc_v6: xc_auc, xc_auc_post/bid/list, a per-minute sweep, xc_shop, xc_shop_set, xc_museum_set).
GAME_V 1137."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1137;", s); assert k == 1
# the tab
rep('[["market", "Market"], ["orders", "Orders"]', '[["market", "Market"], ["auc", "Auctions"], ["orders", "Orders"]')
rep('else if (tab === "orders") body = xcOrdHTML(b);', 'else if (tab === "auc") body = xcAucHTML(b);\n  else if (tab === "orders") body = xcOrdHTML(b);')
# Sell: fixed price or auction
rep('body = `${S0 ? `<div class="xcsell">', 'body = XC.smode === "auc" && S0 && S0[0] === "g" ? xcAucSellHTML(S0, b) : `${S0 ? `<div class="xcsell">${xcModeHTML(S0)}')
# deals
rep('Seller: ${esc(r.seller)} · ends in', '${xcDealHTML(r)}Seller: ${esc(r.seller)} · ends in')
# the inbox
rep('if (r.reason === "sold") toast(', 'if (r.reason === "outbid") { if (!quiet) toast(`Outbid on ${it.name || "an auction"}: your ₵${fmt(r.cr || 0)} is back in your wallet.`, "warn"); } else if (r.reason === "auction") toast(`Auction closed: ${it.name || "your piece"} sold for ₵${fmt(it.price || 0)} (₵${fmt(r.cr || 0)} after the fee).`, "win"); else if (r.reason === "sold") toast(')
rep('r.reason === "trade-back" ? `${it.name} is back from the trade window.`', 'r.reason === "won" ? `You won the auction: ${it.name} is in your Flagship hold.` : r.reason === "auction-ended" ? `No bids: ${it.name} is back from the Auction House.` : r.reason === "trade-back" ? `${it.name} is back from the trade window.`')
rep('else if (it.kind === "gear") { f.inv.push(lootKeep(', 'else if (it.kind === "gear") { if (r.reason === "won" && !quiet) try { setTimeout(() => xcVaultFx(it, it.t), 400); } catch (e) {} f.inv.push(lootKeep(')
# your own storefront
rep('${xcMerchCard(XC.mme, true)}<h2 class="sec">Top merchants this month</h2>', '${xcMerchCard(XC.mme, true)}<button class="btn ghost wide sm xcmyst" data-act="xcStore" data-u="${G.me}">🏪 Your storefront and museum</button><h2 class="sec">Top merchants this month</h2>')
JS = r'''
/* ---------- v1137 the market: auctions, try-on, deals, storefronts, the museum ---------- */
Object.assign(XC_ERR, { rare: "auctions take Legendary pieces and rarer", low: "someone has bid more; look again", leading: "you're already the top bidder", banner: "that colour can't be used" });
const aucMin = r => r.bid == null ? r.start : Math.max(r.bid + 10, Math.ceil(r.bid * 1.05));
async function xcAucLoad(quiet) { if (!xcOn()) return; try { const [b, L] = await Promise.all([window.udfXc.bal(), window.udfXc.aucList()]); if (b) XC.bal = b; XC.auc = Array.isArray(L) ? L : []; XC.aerr = 0; } catch (e) { XC.auc = XC.auc || []; XC.aerr = 1; }
  if (sheet && sheet.type === "xc" && sheet.tab === "auc" && !(quiet && XC.aconf)) renderSheet(); }
function xcAucHTML(b) { const L = XC.auc;
  const intro = `<div class="xcauh"><b>⚖ The Auction House</b><small>Legendary pieces and rarer, to the highest bidder. Your bid is held by the Exchange; if someone bids more, it comes straight back. A bid in the last two minutes adds two minutes.</small></div>`;
  if (!L) return intro + `<p class="note">Loading…</p>`;
  if (XC.aerr && !L.length) return intro + `<p class="note">The Auction House can't be reached right now.</p>`;
  if (!L.length) return intro + `<p class="note">No auctions running. Start one from the Sell tab: pick a Legendary or rarer piece and choose Auction.</p>`;
  return intro + `<div class="xclist">${L.map(r => { const mn = aucMin(r), end = new Date(r.ends).getTime(), soon = end - now() < 5 * 60e3;
    const extra = `<small>${r.bids ? `${r.bids} bid${r.bids > 1 ? "s" : ""} · top bid by ${esc(r.bidder_name || "a commander")}` : `No bids yet · opens at ₵${fmt(r.start)}`} · Seller: ${esc(r.seller_name || "")}</small><small class="xcaend${soon ? " soon" : ""}">Ends in <b data-end="${end}">${ftime(end - now())}</b></small>`;
    const act = r.mine ? `<small>Your auction</small>` : r.lead ? `<small class="xclead">★ You lead</small>` : XC.aconf === r.id ? `<input class="minput xcabid" id="xcabid" type="number" min="${mn}" value="${mn}" aria-label="Your bid"><button class="btn amber sm" data-act="xcBid" data-id="${r.id}">Confirm bid</button><button class="btn ghost sm" data-act="xcBidC" data-id="">Cancel</button>`
      : `<button class="btn sm" data-act="xcBidC" data-id="${r.id}" ${b && b.cr >= mn ? "" : "disabled"}>Bid ₵${fmt(mn)}</button>`;
    return xcCard(r.item, extra, r.rar) + `<div class="xcbuy xcab"><b>₵ ${fmt(r.bid == null ? r.start : r.bid)}</b>${act}</div>`; }).join("")}</div>`; }
const xcAucOK = () => !(invOn() && INV.ready); /* auctions take pieces from the device hold; the server-inventory test keeps fixed prices for now */
function xcModeHTML(S0) { try { if (!S0 || S0[0] !== "g" || !xcAucOK()) return ""; const it = fsOf().inv.find(x => x.id === S0.slice(2)); if (!it || it.t < 5) return "";
    return `<div class="segc xcsm"><button class="${XC.smode === "auc" ? "" : "on"}" data-act="xcSMode" data-v="">Fixed price</button><button class="${XC.smode === "auc" ? "on" : ""}" data-act="xcSMode" data-v="auc">⚖ Auction</button></div>`; } catch (e) { return ""; } }
function xcAucSellHTML(S0, b) { const f = fsOf(), it = f.inv.find(x => x.id === S0.slice(2)); if (!it) { XC.smode = ""; return ""; } const fee = b ? b.fee : 5, st = +(XC.astart || 0), h = XC.ahours || 12;
  return `<div class="xcsell">${xcModeHTML(S0)}${xcCard(xcItemOf(it))}<small class="note">Recent sales of this kind:</small>${xcPhHTML("gear:" + it.s, it.t, it.set || "")}<label>Starting bid (₵) <input class="minput" id="xcastart" type="number" min="10" value="${st || ""}" placeholder="e.g. 1000"></label>
    <div class="xcdur">${[[2, "2 hours"], [12, "12 hours"], [24, "24 hours"]].map(([v, n]) => `<button class="${h === v ? "on" : ""}" data-act="xcAHours" data-v="${v}">${n}</button>`).join("")}</div>
    <p class="note">Up to three auctions at a time. The Exchange holds the piece until the end. You receive the winning bid minus the ${fee}% fee; with no bids, the piece comes back to your hold.</p>
    <button class="btn amber wide" data-act="xcAucPost">Start the auction</button><button class="btn ghost wide" data-act="xcPick" data-v="">Choose something else</button></div>`; }
async function xcAOutSync() { if (!xcOn() || !S || !Array.isArray(S.xcAOut) || !S.xcAOut.length) return; for (const o of S.xcAOut.slice()) { try { const r = await window.udfXc.aucPost(o.item, o.start, o.hours, o.key);
      if (r && (r.ok || r.err === "dupe")) S.xcAOut = S.xcAOut.filter(x => x !== o); else if (r && r.err) { xcReturn(o.item, 0); S.xcAOut = S.xcAOut.filter(x => x !== o); toast(`Auction refused (${xcErr(r.err)}). The piece is back in your hold.`, "warn"); } dirty(); flush(); } catch (e) { break; } } }
setInterval(() => { try { if (S && G.ready && xcOn()) xcAOutSync(); } catch (e) {} }, 120000);
setTimeout(() => { try { if (S && G.ready && xcOn()) xcAOutSync(); } catch (e) {} }, 16000);
setInterval(() => { try { if (sheet && sheet.type === "xc" && sheet.tab === "auc" && !document.hidden && xcOn()) xcAucLoad(true); } catch (e) {} }, 20000);
setInterval(() => { try { const T = now(); document.querySelectorAll(".xcaend [data-end], .gonebar [data-end]").forEach(el => { el.textContent = ftime(Math.max(0, +el.dataset.end - T)); }); } catch (e) {} }, 1000);
/* deals: well under the going price of like pieces on the page */
function xcDealPct(r) { try { const it = r.item; if (!it || r.mine) return 0; const unit = x => x.item.kind === "mat" ? x.price / Math.max(1, x.qty || x.item.n || 1) : x.price;
    const like = x => x !== r && x.item && x.item.kind === it.kind && (it.kind === "mat" ? x.item.k === it.k : x.rar === r.rar && (x.item.set || "") === (it.set || ""));
    const P = (XC.rows || []).filter(like).map(unit).sort((a, b) => a - b); if (P.length < 3) return 0; const m = P.length >> 1, med = P.length % 2 ? P[m] : (P[m - 1] + P[m]) / 2, u = unit(r);
    return med > 0 && u < med * .75 ? Math.round((1 - u / med) * 100) : 0; } catch (e) { return 0; } }
const xcDealHTML = r => { const d = xcDealPct(r); return d ? `<i class="xcdeal">Deal −${d}%</i> ` : ""; };
/* try it on */
{ const e0 = xcShowEnc; xcShowEnc = function (it, t) { try { return esc(btoa(unescape(encodeURIComponent(JSON.stringify({ n: it.name || it.n || "", s: it.s, t: t || it.t, set: it.set || "", lv: it.lv || 0, f: it.f || "", q: it.q || 0, an: it.an ? 1 : 0, ax: it.ax || "", pr: it.pr ? 1 : 0, hol: it.hol || "", sm: it.sm != null ? it.sm : undefined, aw: it.aw ? 1 : 0 }))))); } catch (e) { return e0(it, t); } }; }
function xcTryHTML(o) { try { if (!S || !fsBuilt() || !FS_SLOT[o.s]) return ""; const f = fsOf(), cur = fsEquipped(f), fake = { id: "_try", s: o.s, t: clamp(o.t | 0, 1, 8), lv: o.lv || 0, set: o.set || undefined, f: o.f, q: o.q || 100, an: o.an ? 1 : 0, ax: o.ax || "", pr: o.pr ? 1 : 0, aw: o.aw ? 1 : 0 };
    const A = fsTotals(f).cap, B = fsTotals(f, cur.filter(x => x.s !== o.s).concat([fake])).cap, rows = Object.keys(FS_STAT).map(k => [k, +((B[k] || 0) - (A[k] || 0)).toFixed(1)]).filter(x => x[1]), old = cur.find(x => x.s === o.s);
    return `<div class="xstry"><small>If you equipped it${old ? ` instead of your ${esc(fsItemName(old))}` : ""}</small><div>${rows.length ? rows.map(([k, v]) => `<span class="${v > 0 ? "up" : "dn"}">${v > 0 ? "▲ +" : "▼ "}${v}% ${esc(FS_STAT[k])}</span>`).join("") : "<span>No change to your totals</span>"}</div>${o.set && FS_LOOK[o.set] ? `<button class="btn ghost sm" data-xstry="${esc(o.set)}">✦ See the ${esc(xcSetName(o.set))} look on your flagship</button>` : ""}</div>`; } catch (e) { return ""; } }
{ const o0 = xcShowOpen; xcShowOpen = function (o) { o0.apply(this, arguments); try { const el = document.getElementById("xcshow"), x = el && el.querySelector(".xsinfo [data-xsx]"); if (x && o) x.insertAdjacentHTML("beforebegin", xcTryHTML(o)); } catch (e) {} }; }
document.addEventListener("click", e => { const b = e.target && e.target.closest && e.target.closest("[data-xstry]"); if (!b) return; const k = b.dataset.xstry; e.stopPropagation(); const el = document.getElementById("xcshow"); if (el) el.remove(); try { ACT.bsPrev({ k, v: "3" }); } catch (er) {} }, true);
/* storefronts: banner, featured listings, the museum */
const XC_BANNERS = ["#5ff0ff", "#ffd36a", "#ff6b8a", "#b48cff", "#5dff9a", "#ff9a3c", "#7fb2ff", "#f2f2f2"];
const xcMusOK = it => it && FS_SLOT[it.s] && (it.t >= 6 || it.pr || it.hol || it.an || it.aw || it.sm != null || lootQn(it) >= 108);
function xcMusPool() { const f = fsOf(); let V = []; try { V = xcVault().items || []; } catch (e) {} return (f.inv || []).concat(V).filter(xcMusOK).sort((a, b) => (b.t - a.t) || (lootQn(b) - lootQn(a))).slice(0, 40); }
function xcShopEditHTML(sv, col, show) { const M = sv.M || {}; if (!XC.sedit || XC.sedit.u !== sv.u) XC.sedit = { u: sv.u, col, show: new Set(show), mus: (S.xcMus || []).filter(id => xcMusPool().some(x => x.id === id)).slice(0, 6), open: XC.sedit && XC.sedit.open };
  const E = XC.sedit, mine = (sv.rows || []).filter(r => r.mine), pool = xcMusPool();
  return `<details class="xcsed"${E.open ? " open" : ""}><summary data-act="xcSedT">✎ Customize your storefront</summary>
    <h3>Banner colour</h3><div class="xcsw">${XC_BANNERS.map(c => `<button style="--c:${c}" class="${E.col === c ? "on" : ""}" data-act="xcBanner" data-c="${c}" aria-label="Banner colour ${c}"></button>`).join("")}</div>
    <h3>Featured listings <small>(up to 3)</small></h3>${mine.length ? `<div class="xcsel">${mine.map(r => `<button class="${E.show.has(r.id) ? "on" : ""}" data-act="xcFeat" data-id="${r.id}"><b>${E.show.has(r.id) ? "★" : "☆"}</b> ${esc(r.item.name || "")} · ₵${fmt(r.price)}</button>`).join("")}</div>` : `<p class="note">List something first; your open listings appear here.</p>`}
    <h3>Museum <small>(up to 6, shown only: they stay in your hold)</small></h3>${pool.length ? `<div class="xcsel">${pool.map(it => `<button class="${E.mus.includes(it.id) ? "on" : ""}" data-act="xcMus" data-id="${it.id}" style="--rc:${xcTier(it.t)[1]}"><b>${E.mus.includes(it.id) ? "◆" : "◇"}</b> ${esc(fsItemName(it))}</button>`).join("")}</div>` : `<p class="note">Mythic pieces and rarer, Prismatic, holiday, Anomaly, Awakened, star-marked and near-perfect pieces can go in your museum.</p>`}
    <button class="btn amber wide" data-act="xcShopSave">Save the storefront</button></details>`; }
{ const st0 = xcStoreHTML; xcStoreHTML = function (sv) { const base = st0(sv); try { const M = sv.M || {}, me = sv.u === G.me, col = /^#[0-9a-f]{6}$/i.test(M.banner || "") ? M.banner : "#5ff0ff";
      const show = (M.show || []).map(Number), feat = (sv.rows || []).filter(r => show.includes(r.id));
      const band = `<div class="xcshopb" style="--bc:${me && XC.sedit && XC.sedit.u === sv.u ? XC.sedit.col : col}"><small>Storefront</small><b>${esc(M.name || "Commander")}</b>${M.auc ? `<i>⚖ ${fmt(M.auc)} auction${M.auc > 1 ? "s" : ""} won by bidders</i>` : ""}</div>`;
      const featH = feat.length ? `<h2 class="sec">Featured</h2><div class="xcfeat">${feat.map(r => { const g = r.item.kind === "gear"; return `<div class="xcft" style="--rc:${xcTier(r.rar)[1]}"><span class="xci"${g ? ` data-show="${xcShowEnc(r.item, r.rar)}" role="button" aria-label="Show ${esc(r.item.name || "")}"` : ""}>${g ? `<span class="fsimg ${fsGearCls(r.item)}"></span>` : "<b>◇</b>"}</span><b style="color:${xcTier(r.rar)[1]}">${esc(r.item.name || "")}</b><small>₵ ${fmt(r.price)}</small></div>`; }).join("")}</div>` : "";
      const mus = (M.museum || []).filter(o => o && FS_SLOT[o.s]);
      const musH = mus.length ? `<h2 class="sec">Museum</h2><div class="xcmus">${mus.map(o => `<span class="xci xcmi" style="--rc:${xcTier(o.t)[1]}" data-show="${xcShowEnc(Object.assign({ name: o.n }, o), o.t)}" role="button" aria-label="${esc(o.n)}"><span class="fsimg ${fsGearCls(o)}"></span><small>${esc(o.n)}</small></span>`).join("")}</div><p class="note xcmusn">Shown by the commander. Tap a trophy to look closer.</p>` : "";
      const edit = me ? xcShopEditHTML(sv, col, show) : "";
      return base.replace('<button class="btn ghost sm" data-act="xcStoreX">← Merchants</button>', '<button class="btn ghost sm" data-act="xcStoreX">← Merchants</button>' + band).replace('<h2 class="sec">Storefront</h2>', featH + musH + edit + '<h2 class="sec">Storefront</h2>'); } catch (e) { return base; } }; }
setTimeout(() => { try {
  const t0 = ACT.xcTab; ACT.xcTab = function (d) { const r = t0.apply(this, arguments); if (d && d.v === "auc") { XC.aconf = null; xcAucLoad(); } return r; };
  const p0 = ACT.xcPick; ACT.xcPick = function (d) { XC.smode = ""; return p0.apply(this, arguments); };
  Object.assign(ACT, {
    xcSMode: d => { const pr = document.getElementById("xcprice"), st = document.getElementById("xcastart"); if (pr) XC.price = pr.value; if (st) XC.astart = st.value; XC.smode = d.v || ""; renderSheet(); },
    xcAHours: d => { const st = document.getElementById("xcastart"); if (st) XC.astart = st.value; XC.ahours = +d.v; renderSheet(); },
    xcAucPost: async () => { const f = fsOf(), P0 = XC.pick; if (!P0 || P0[0] !== "g" || XC.apbusy || !xcAucOK()) return; const st = Math.round(+((document.getElementById("xcastart") || {}).value || 0)); if (!(st >= 10)) return toast("Set a starting bid of at least ₵10.", "warn");
      const it = f.inv.find(x => x.id === P0.slice(2)); if (!it || xcEquipped(it) || it.lk || it.bind || it.t < 5) return; const item = xcItemOf(it); f.inv = f.inv.filter(x => x !== it);
      const o = { key: xcKey(), item, start: st, hours: XC.ahours || 12 }; S.xcAOut = (S.xcAOut || []).concat(o); dirty(); flush(); XC.pick = null; XC.apbusy = 1; /* out of the save first, like a listing */
      try { const r = await window.udfXc.aucPost(o.item, o.start, o.hours, o.key); if (r && (r.ok || r.err === "dupe")) { S.xcAOut = S.xcAOut.filter(x => x !== o); toast(`Auction started: opens at ₵${fmt(st)}, ends in ${o.hours} hours.`, "win"); } else { S.xcAOut = S.xcAOut.filter(x => x !== o); xcReturn(item, 0); toast(`Couldn't start it: ${r && r.err === "slots" ? "three auctions are already running" : r && r.err === "rate" ? "ten auctions a day is the most" : xcErr(r && r.err)}. It's back in your hold.`, "warn"); } }
      catch (e) { toast("No answer from the Exchange. The auction will be retried automatically.", "warn"); } finally { XC.apbusy = 0; }
      dirty(); flush(); XC.smode = ""; XC.astart = ""; sheet.tab = "auc"; XC.auc = null; renderSheet(); xcAucLoad(); },
    xcBidC: d => { XC.aconf = d.id ? +d.id : null; renderSheet(); if (XC.aconf) setTimeout(() => { const i = document.getElementById("xcabid"); if (i) i.focus(); }, 60); },
    xcBid: async d => { const id = +d.id, r = (XC.auc || []).find(x => x.id === id); if (!r || XC.abusy) return; const amt = Math.round(+((document.getElementById("xcabid") || {}).value || 0)), mn = aucMin(r);
      if (!(amt >= mn)) return toast(`The lowest bid now is ₵${fmt(mn)}.`, "warn"); if (XC.bal && XC.bal.cr < amt) return toast(`You have ₵${fmt(XC.bal.cr)}: not enough for that bid.`, "warn");
      XC.abusy = 1; const key = XC.abk && XC.abk.id === id && XC.abk.amt === amt ? XC.abk.key : (XC.abk = { id, amt, key: xcKey() }).key;
      try { const res = await window.udfXc.aucBid(id, amt, key); if (res && res.ok) { XC.abk = null; XC.aconf = null; if (XC.bal && res.cr != null) XC.bal.cr = res.cr; toast(`You lead at ₵${fmt(amt)}. If someone bids more, your credits come back.`, "win"); try { SFX.research && SFX.research(); } catch (e) {} }
        else { if (res && res.err !== "funds") XC.aconf = null; toast(`Bid not placed: ${xcErr(res && res.err)}${res && res.min ? ` (lowest now ₵${fmt(res.min)})` : ""}.`, "warn"); } }
      catch (e) { toast("No answer from the Exchange. Tap Confirm again: a bid is only ever placed once.", "warn"); return; } finally { XC.abusy = 0; } xcAucLoad(); },
    xcSedT: () => { if (XC.sedit) XC.sedit.open = !XC.sedit.open; },
    xcBanner: d => { if (!XC.sedit) return; XC.sedit.col = d.c; XC.sedit.open = 1; renderSheet(); },
    xcFeat: d => { const E = XC.sedit; if (!E) return; const id = +d.id; if (E.show.has(id)) E.show.delete(id); else { if (E.show.size >= 3) return toast("Three featured listings at most.", "info"); E.show.add(id); } E.open = 1; renderSheet(); },
    xcMus: d => { const E = XC.sedit; if (!E) return; const i = E.mus.indexOf(d.id); if (i >= 0) E.mus.splice(i, 1); else { if (E.mus.length >= 6) return toast("Six museum pieces at most.", "info"); E.mus.push(d.id); } E.open = 1; renderSheet(); },
    xcShopSave: async () => { const E = XC.sedit; if (!E || XC.ssbusy) return; XC.ssbusy = 1; const pool = xcMusPool();
      const list = E.mus.map(id => pool.find(x => x.id === id)).filter(Boolean).map(it => ({ n: fsItemName(it), s: it.s, t: it.t, set: it.set || "", lv: it.lv || 0, f: it.f || "", q: lootQn(it), an: it.an ? 1 : 0, pr: it.pr ? 1 : 0, hol: it.hol || "", sm: it.sm != null ? it.sm : 0, aw: it.aw ? 1 : 0 }));
      try { const [a, b] = await Promise.all([window.udfXc.shopSet(E.col, [...E.show]), window.udfXc.museumSet(list)]); if (a && a.ok && b && b.ok) { S.xcMus = E.mus.slice(); dirty(); E.open = 0; toast("Storefront saved. Every commander who visits sees it.", "win"); } else toast(`Couldn't save it: ${xcErr((a && a.err) || (b && b.err))}.`, "warn"); }
      catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } finally { XC.ssbusy = 0; } xcStoreLoad(G.me); } });
} catch (e) {} }, 80);
document.head.insertAdjacentHTML("beforeend", `<style>
[data-act="xcStoreX"],.xcauh,.xcshopb,.xcfeat,.xcmus,.xcsed,.xcmyst,.xcsm,.xcmusn{flex-shrink:0}.xctabs{overflow-x:auto;scrollbar-width:none}.xctabs button{flex:none}
.xcauh{display:flex;flex-direction:column;gap:4px;padding:12px 14px;margin:6px 0 10px;border-radius:14px;background:radial-gradient(80% 140% at 0% 0%,rgba(255,211,106,.16),transparent 60%),linear-gradient(120deg,rgba(18,14,30,.95),rgba(10,18,30,.95));border:1px solid rgba(255,211,106,.35)}
.xcauh b{font:700 15px var(--f-display,system-ui);color:#ffd36a;letter-spacing:.04em}.xcauh small{opacity:.82;line-height:1.4}
.xcaend b{font-variant-numeric:tabular-nums;color:#e8f4ff}.xcaend.soon b{color:#ff8a6a}
.xcab{flex-wrap:wrap;gap:8px}.xcab .xcabid{width:110px}.xclead{color:#5dff9a;font-weight:700}
.xcsm{margin-bottom:8px}.xcdeal{display:inline-block;font-style:normal;font-weight:800;font-size:11px;padding:1px 7px;margin-right:4px;border-radius:999px;color:#06140a;background:linear-gradient(90deg,#5dff9a,#c8ff6a);letter-spacing:.02em}
#xcshow .xstry{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(10,16,28,.72);border:1px solid color-mix(in srgb,var(--rc) 35%,transparent);max-width:min(92vw,460px)}
#xcshow .xstry>small{font:600 11px system-ui;letter-spacing:.08em;text-transform:uppercase;opacity:.75}#xcshow .xstry>div{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px}
#xcshow .xstry span{font-size:13px}#xcshow .xstry span.up{color:#5dff9a}#xcshow .xstry span.dn{color:#ff8a8a}
.xcshopb{position:relative;display:flex;flex-direction:column;gap:2px;margin:10px 0;padding:18px 16px 14px;border-radius:16px;overflow:hidden;background:linear-gradient(115deg,color-mix(in srgb,var(--bc) 34%,#0a0f1c),#0a0f1c 70%);border:1px solid color-mix(in srgb,var(--bc) 60%,transparent);box-shadow:inset 0 0 40px color-mix(in srgb,var(--bc) 14%,transparent)}
.xcshopb::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(135deg,transparent 0 22px,color-mix(in srgb,var(--bc) 7%,transparent) 22px 23px);pointer-events:none}
.xcshopb small{font:700 10px system-ui;letter-spacing:.2em;text-transform:uppercase;color:var(--bc)}.xcshopb b{font:700 20px var(--f-display,system-ui)}.xcshopb i{font-style:normal;font-size:12px;opacity:.85}
.xcfeat{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.xcft{display:flex;flex-direction:column;gap:3px;padding:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);min-width:0}
.xcft .xci{width:100%!important;height:70px!important;flex:none!important}.xcft .fsimg{width:100%}.xcft b{font-size:12.5px;line-height:1.25}.xcft small{color:#ffd36a;font-weight:700}
.xcmus{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.xcmi{display:flex!important;flex-direction:column;align-items:center;gap:4px;width:auto!important;height:auto!important;padding:10px 6px!important;border-radius:14px!important;background:radial-gradient(70% 60% at 50% 35%,color-mix(in srgb,var(--rc) 22%,transparent),rgba(255,255,255,.03))!important;border:1px solid color-mix(in srgb,var(--rc) 55%,transparent)!important}
.xcmi .fsimg{width:100%;height:56px}.xcmi small{font-size:11px;text-align:center;line-height:1.2;color:color-mix(in srgb,var(--rc) 60%,#e8f4ff)}.xcmusn{margin-top:4px}
.xcsed{margin:12px 0;padding:10px 12px;border-radius:14px;border:1px dashed rgba(95,240,255,.35);background:rgba(8,14,24,.6)}.xcsed summary{cursor:pointer;font-weight:700;color:#5ff0ff}.xcsed h3{font-size:13px;margin:12px 0 6px}.xcsed h3 small{opacity:.65;font-weight:500}
.xcsw{display:flex;flex-wrap:wrap;gap:8px}.xcsw button{width:34px;height:34px;border-radius:50%;background:var(--c);border:2px solid rgba(255,255,255,.15)}.xcsw button.on{outline:2px solid #fff;outline-offset:2px}
.xcsel{display:flex;flex-direction:column;gap:6px}.xcsel button{text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font:inherit}.xcsel button.on{border-color:var(--rc,#ffd36a);background:color-mix(in srgb,var(--rc,#ffd36a) 12%,transparent)}.xcsel button b{color:var(--rc,#ffd36a)}
.xcmyst{margin:8px 0 4px}.xcsed .btn.wide{display:block;width:100%;box-sizing:border-box;margin:12px 0 2px}
@media (prefers-reduced-motion:reduce){.xcshopb::after{display:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1137 ok")
