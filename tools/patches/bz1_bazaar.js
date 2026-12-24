/* v1297 THE EXCHANGE SCREEN REMASTERED (owner: "How do we remaster this even more to be more visually engaging and addictive ... This
   games shop and loot system needs to be dynamic and unique and be worth grinding for", approved plan "Exchange and loot remaster",
   section 2, "Build it all").
   Showroom = the Bazaar floor: a hero strip with the five rarest lots on the floor, one at a time, turning slowly on a pedestal (the
   preview's own 3D stage for auras, skins, trails, lasers and banners, the Armory's live flagship stage for thrusters, firing effects,
   colours and arrivals, the gear card for flagship gear), "Fresh drops" (the newest Mythic and above, each tile playing its effect),
   "Ending soon" (auctions under an hour, each with a slow countdown ring), and the galaxy's trades as small cards; when the market is
   quiet it shows the best sales of all time instead of "0 trades".
   Browse is art first: picture tiles for the categories, rarity as gem chips (Common to Celestial), sort and set as two chips, "More
   filters" as a slim sheet, results that update as you tap (no Search button), a grid of art tiles with real previews and a price-trend
   arrow against the 14-day average, and saved searches, the wishlist and watched pieces behind a ☆ on the filter row. Tapping a tile
   opens the lot: the full listing card with Buy, Record, Prices, Inspect and the preview, as before. */
const BZ = { hero: 0, heroAt: 0, top: [], myth: [], end: [], allTop: null, aAt: 0, busy: 0, at: 0, tr: {}, trBusy: 0, trSrc: 14, snap: {}, snapQ: [], snapBusy: 0, ov: null, lot: null, hold: 0, ped: "", names: null, tq: 0 };
const BZ_CAT = [["all", "Everything", { cat: "", slot: "" }, [], "✦"],
  ["thr", "Thrusters", { cat: "cos", slot: "thruster" }, [], "ia:th_firstborn"],
  ["wpn", "Weapons", { cat: "cos", slot: "wpn" }, [["wpn", "Firing effects"], ["wcol", "Weapon colours"], ["lk_laser", "Laser colours"]], "ia:wf_horizon"],
  ["hull", "Hulls", { cat: "gear:armor", slot: "" }, [["gear:armor", "Armor Plating"], ["gear:shield", "Shield Generator"]], "g:armor"],
  ["arr", "Arrivals", { cat: "cos", slot: "warp" }, [["warp", "Arrivals"], ["lk_trail", "Warp trails"]], "ia:wa_chain"],
  ["cmd", "Commander", { cat: "cos", slot: "" }, [["", "All cosmetics"], ["lk_banner", "Banners"], ["lk_frame", "Portrait frames"], ["lk_clip", "Clip frames"], ["lk_adv", "Advisor outfits"], ["lk_aura", "Homeworld auras"], ["lk_skinx", "Planet skins"], ["lk_wheel", "Wheel themes"]], "lk:banner10"],
  ["gear", "Gear", { cat: "gear", slot: "" }, null, "g:weapon"],
  ["mat", "Materials", { cat: "mat", slot: "" }, [], "m:◈"],
  ["sh", "Shards", { cat: "sh", slot: "" }, [], "m:◆"]];
const BZ_SORT = [["price_asc", "Lowest price"], ["price_desc", "Highest price"], ["unit", "Best price per unit"], ["rar", "Rarest first"], ["new", "Newest"], ["ending", "Ending soon"], ["lv", "Highest refinement"]];
const bzF = () => { XC.f = XC.f || { cat: "", rar: 0, q: "", sort: "price_asc", set: "" }; return XC.f; };
function bzCatOf(f) { f = f || bzF(); const c = f.cat || "", sl = f.slot || "";
  if (c === "cos") { for (const C of BZ_CAT) if (C[2].cat === "cos" && (C[2].slot === sl || (C[3] || []).some(s => s[0] === sl))) return C; return BZ_CAT[5]; }
  if (c.startsWith("gear:")) return c === "gear:armor" || c === "gear:shield" ? BZ_CAT[3] : BZ_CAT[6]; return BZ_CAT.find(C => C[2].cat === c) || BZ_CAT[0]; }
function bzSubs(C) { return C[3] === null ? [["gear", "All gear"], ...FS_SLOTS.map(x => ["gear:" + x[0], x[1]])] : C[3]; }
/* ---------- art: the real thing wherever the game can draw it ---------- */
const bzLk = def => { try { return typeof lkIs === "function" && lkIs(def) ? cosDef(lkIdOf(def)) : null; } catch (e) { return null; } };
const bz3k = d => d && /^(aura|skinx|trail|laser|banner)$/.test(d.k);
function bzPed() { if (BZ.ped) return BZ.ped; try { const c = document.createElement("canvas"); c.width = 512; c.height = 150; const x = c.getContext("2d"), r = rnd(1297);
    const side = x.createLinearGradient(0, 40, 0, 150); side.addColorStop(0, "#2a3442"); side.addColorStop(.45, "#141b25"); side.addColorStop(1, "#06090e");
    x.fillStyle = side; x.beginPath(); x.moveTo(40, 46); x.lineTo(472, 46); x.lineTo(440, 140); x.lineTo(72, 140); x.closePath(); x.fill();
    for (let i = 0; i < 1400; i++) { x.globalAlpha = .05 + r() * .1; x.fillStyle = r() < .5 ? "#000" : "#9fb4c8"; x.fillRect(60 + r() * 392, 50 + r() * 88, 1 + r() * 2.5, 1 + r() * 1.5); }
    x.globalAlpha = .5; x.strokeStyle = "#5a6b80"; x.lineWidth = 1.5; for (const yy of [70, 104]) { x.beginPath(); x.moveTo(52 + (yy - 46) * .32, yy); x.lineTo(460 - (yy - 46) * .32, yy); x.stroke(); }
    x.globalAlpha = 1; const top = x.createRadialGradient(256, 40, 10, 256, 40, 230); top.addColorStop(0, "#56677c"); top.addColorStop(.6, "#2c3848"); top.addColorStop(1, "#18202b");
    x.fillStyle = top; x.beginPath(); x.ellipse(256, 44, 218, 30, 0, 0, TAU); x.fill();
    for (let i = 0; i < 900; i++) { const a = r() * TAU, q = Math.sqrt(r()); x.globalAlpha = .06 + r() * .12; x.fillStyle = r() < .5 ? "#05080c" : "#c8d8e8"; x.fillRect(256 + Math.cos(a) * q * 210, 44 + Math.sin(a) * q * 27, 1.5, 1); }
    x.globalAlpha = .55; x.strokeStyle = "#8aa0b8"; x.lineWidth = 1.2; x.beginPath(); x.ellipse(256, 44, 160, 21, 0, 0, TAU); x.stroke(); x.setLineDash([3, 7]); x.beginPath(); x.ellipse(256, 44, 186, 25, 0, 0, TAU); x.stroke();
    BZ.ped = c.toDataURL("image/png"); } catch (e) { BZ.ped = ""; } return BZ.ped; }
/* a still frame of the Armory's live stage, made once per piece off screen, for grids where many live canvases would be too heavy */
function bzSnap(def) { const v = BZ.snap[def]; if (v) return v === "-" ? "" : v; if (!BZ.snapQ.includes(def)) { BZ.snapQ.push(def); setTimeout(bzSnapRun, 60); } return ""; }
async function bzSnapRun() { if (BZ.snapBusy || typeof iaStage !== "function") return; BZ.snapBusy = 1;
  try { while (BZ.snapQ.length) { const def = BZ.snapQ.shift(); if (BZ.snap[def]) continue; const box = document.createElement("div"); box.style.cssText = "position:fixed;left:-3000px;top:0;width:240px;height:150px;pointer-events:none;opacity:0"; const cv = document.createElement("canvas"); cv.style.cssText = "width:240px;height:150px;display:block"; box.appendChild(cv); document.body.appendChild(box);
      try { iaStage(cv, def, {}); } catch (e) {} await new Promise(r => setTimeout(r, 1300)); try { BZ.snap[def] = cv.toDataURL("image/jpeg", .82); } catch (e) { BZ.snap[def] = "-"; } box.remove();
      if (BZ.snap[def] !== "-") document.querySelectorAll(`img[data-snap="${def}"]`).forEach(i => { i.src = BZ.snap[def]; i.classList.add("on"); }); } } finally { BZ.snapBusy = 0; } }
function bzMatArt(it) { const m = (it.k || "").replace(/\d$/, ""), g = (FS_MATS[m] || ["", "◇"])[1]; return `<span class="bzgl">${esc(g)}</span>`; }
/* art for a listing; live: canvases that play (rows of a few), otherwise stills */
function bzArt(r, live) { const it = (r && r.item) || {};
  if (it.kind === "cos") { const d = bzLk(it.def); if (d) return `<span class="bzcp">${cosPreview(d, 0)}</span>`; if (IA_TH[it.def]) { if (live) return `<canvas class="bzia" data-ia="${esc(it.def)}"></canvas>`; const s = bzSnap(it.def); return `<img class="bzsn${s ? " on" : ""}" data-snap="${esc(it.def)}" alt="" src="${s || "data:image/gif;base64,R0lGODlhAQABAAAAACw="}">${s ? "" : iaSwatch(it.def)}`; } return `<span class="bzgl">◇</span>`; }
  if (it.kind === "gear") return `<span class="fsimg ${fsGearCls(it)}"></span>`;
  if (it.kind === "sh") return `<span class="bzgl bzsh">◆</span>`;
  return bzMatArt(it); }
function bzArtOf(spec) { const [k, v] = spec.includes(":") ? [spec.slice(0, spec.indexOf(":")), spec.slice(spec.indexOf(":") + 1)] : ["", spec];
  if (k === "ia") { const s = bzSnap(v); return `<img class="bzsn${s ? " on" : ""}" data-snap="${v}" alt="" src="${s || "data:image/gif;base64,R0lGODlhAQABAAAAACw="}">`; }
  if (k === "lk") { const d = cosDef(v); return d ? `<span class="bzcp">${cosPreview(d, 0)}</span>` : ""; }
  if (k === "g") return `<span class="fsimg ${fsGearCls({ s: v, f: (S && FS_FAC[S.faction]) ? S.faction : "terran" })}"></span>`;
  if (k === "m") return `<span class="bzgl${v === "◆" ? " bzsh" : ""}">${v}</span>`; return `<span class="bzgl">${v}</span>`; }
/* ---------- price trend against the 14-day average (the server's xc_trend; the 30-day xc_prices where that isn't there yet) ---------- */
function bzTKey(r) { const it = r.item || {}; return [r.cat || "", r.rar || 0, r.set || it.set || "", it.kind === "cos" ? it.def || "" : "", it.kind === "mat" ? it.k || "" : ""].join("|"); }
const bzUnit = r => r.item && r.item.kind === "mat" ? r.price / Math.max(1, r.qty || r.item.n || 1) : r.price;
async function bzTrendLoad(rows) { if (!xcOn() || BZ.trBusy) return; const need = []; for (const r of rows || []) { if (!r || !r.item) continue; const k = bzTKey(r), c = BZ.tr[k]; if ((!c || now() - c.at > 600000) && !need.some(x => x.id === k)) need.push({ id: k, cat: r.cat, rar: r.rar || 0, set: r.set || r.item.set || "", def: r.item.kind === "cos" ? r.item.def : "", mkey: r.item.kind === "mat" ? r.item.k : "", p: bzUnit(r) }); }
  if (!need.length) return; BZ.trBusy = 1; let R = null;
  try { if (window.udfXc.trend) { R = await window.udfXc.trend(need.slice(0, 40)); if (R && typeof R === "object" && !R.err) BZ.trSrc = 14; else R = null; } } catch (e) { R = null; }
  if (!R) try { R = await window.udfXc.prices(need.slice(0, 40).map(k => ({ id: k.id, cat: k.cat, rar: k.rar, set: k.set }))); BZ.trSrc = 30; } catch (e) { R = null; }
  for (const k of need) BZ.tr[k.id] = Object.assign({ at: now() }, (R && R[k.id]) || {}); BZ.trBusy = 0;
  if (sheet && sheet.type === "xc") document.querySelectorAll(".bztr[data-k]").forEach(el => { const r = { _k: el.dataset.k, _p: +el.dataset.p }; el.outerHTML = bzTrendHTML(null, r); }); }
function bzTrendHTML(r, raw) { const k = raw ? raw._k : bzTKey(r), p = raw ? raw._p : bzUnit(r), c = BZ.tr[k];
  if (!c || !(c.av > 0) || !(c.n >= 2)) return `<i class="bztr" data-k="${esc(k)}" data-p="${p}"></i>`; const d = Math.round((p / c.av - 1) * 100);
  if (Math.abs(d) < 5) return `<i class="bztr flat" title="About the ${BZ.trSrc}-day average">≈</i>`;
  return `<i class="bztr ${d > 0 ? "up" : "dn"}" title="${Math.abs(d)}% ${d > 0 ? "above" : "below"} the ${BZ.trSrc}-day average of ₵${fmt(Math.round(c.av))}">${d > 0 ? "▲" : "▼"}${Math.min(999, Math.abs(d))}%</i>`; }
/* ---------- data for the Bazaar floor ---------- */
async function bzLoad(force) { if (!xcOn() || BZ.busy || (!force && now() - BZ.at < 30000)) return; BZ.busy = 1;
  try { const S0 = window.udfXc.search, q = (o) => S0(o).catch(() => null);
    const [a, b, c] = await Promise.all([q({ sort: "rar", lim: 12 }), q({ sort: "new", rmin: 6, lim: 12 }), q({ sort: "ending", lim: 12 })]);
    BZ.top = ((a && a.rows) || []).filter(r => !r.mine).sort((x, y) => (y.rar - x.rar) || (y.price - x.price)).slice(0, 5); BZ.myth = (b && b.rows) || []; BZ.end = (c && c.rows) || []; BZ.at = now();
    if (BZ.hero >= BZ.top.length) BZ.hero = 0; bzTrendLoad(BZ.top.concat(BZ.myth, BZ.end));
    if (window.udfXc.topAll && now() - BZ.aAt > 300000) { BZ.aAt = now(); window.udfXc.topAll().then(t => { BZ.allTop = t && Array.isArray(t.top) ? t.top : null; }).catch(() => {}); } } catch (e) {} finally { BZ.busy = 0; }
  if (sheet && sheet.type === "xc" && (sheet.tab || "show") === "show") renderSheet(); }
/* ---------- the hero strip ---------- */
function bzHeroHTML() { const R = BZ.top; if (!R.length) return `<div class="xshero bzhero empty"><p class="note">${BZ.busy || !BZ.at ? "Opening the Bazaar floor…" : "No rare lots on the floor right now. List one and it could headline here."}</p></div>`;
  const i = Math.min(BZ.hero, R.length - 1), r = R[i], it = r.item || {}, T = xcTier(r.rar || it.t || 1), d = it.kind === "cos" ? bzLk(it.def) : null;
  const kind = d && bz3k(d) ? "3d" : it.kind === "cos" && IA_TH[it.def] ? "ia" : "turn", ends = r.exp ? new Date(r.exp).getTime() : 0;
  const stage = kind === "3d" ? `<div class="bz3"><canvas></canvas></div>` : kind === "ia" ? `<canvas class="bzia" data-ia="${esc(it.def)}"></canvas>` : `<div class="bzturn"><div class="bzcard${(r.rar || 0) >= 7 ? " foil" : ""}">${bzArt(r, true)}</div></div>`;
  return `<div class="xshero bzhero" data-key="${r.id}:${kind}" style="--rc:${T[1]}"><div class="bzstage" data-kind="${kind}" data-act="bzLot" data-id="${r.id}">${stage}<img class="bzped" alt="" src="${bzPed()}"><i class="bzrim"></i><span class="xshl">${esc(T[0])}${it.serial ? ` · #${it.serial}${it.minted ? ` of ${it.minted}` : ""}` : ""}</span>${R.length > 1 ? `<button class="bzar l" data-act="bzHero" data-v="-1" aria-label="Previous">‹</button><button class="bzar r" data-act="bzHero" data-v="1" aria-label="Next">›</button>` : ""}</div>
    <div class="bzhm"><small>Rarest on the floor${R.length > 1 ? ` · ${i + 1} of ${R.length}` : ""}</small><b>${esc(r.name || it.name || "")}</b><small>Seller: ${esc(r.seller || "")}${ends ? ` · ends in <em data-cd="${ends}">${ftime(Math.max(0, ends - now()))}</em>` : ""}</small><div class="bzhb"><span>₵ ${fmt(r.price)}</span>${bzTrendHTML(r)}${it.kind === "cos" && (d || IA_TH[it.def]) ? `<button class="btn ghost sm" data-act="bzPrev" data-id="${r.id}">${IA_TH[it.def] ? "Try on" : "Preview"}</button>` : ""}<button class="btn amber sm" data-act="bzLot" data-id="${r.id}">View lot</button></div>
    ${R.length > 1 ? `<div class="bzdots">${R.map((x, j) => `<i class="${j === i ? "on" : ""}" style="--rc:${xcTier(x.rar || 1)[1]}" data-act="bzHeroGo" data-v="${j}"></i>`).join("")}</div>` : ""}</div></div>`; }
function bzMount() { try { const h = document.querySelector(".bzhero .bzstage[data-kind]"); if (!h) return; const k = h.dataset.kind;
    if (k === "ia" || document.querySelector(".bzrow canvas[data-ia]")) { try { iaMount(); } catch (e) {} }
    if (k === "3d" && !document.getElementById("vsp")) { const cv = h.querySelector(".bz3 canvas"); if (cv && !(VS.R && VS.R.rd && VS.R.rd.domElement === cv)) { const id = +h.dataset.id, r = BZ.top.find(x => x.id === id); const d = r && bzLk(r.item.def); if (d) { vs3(cv, d); if (VS.R) VS.R.bz = 1; } } } } catch (e) {} }
/* ---------- rows ---------- */
function bzTile(r, live) { const it = r.item || {}, T = xcTier(r.rar || it.t || 1), dl = typeof xsDeal === "function" ? xsDeal(r) : 0, w = typeof xrWatched === "function" && xrWatched(r), ends = r.exp ? new Date(r.exp).getTime() : 0, soon = ends && ends - now() < 3600e3;
  return `<div class="bztile r${r.rar || 1}" style="--rc:${T[1]}"><button class="bzta" data-act="bzLot" data-id="${r.id}" aria-label="${esc(r.name || it.name || "")}">${bzArt(r, live)}</button>${dl ? `<span class="xsdeal">−${dl}%</span>` : ""}${it.serial ? `<span class="xsser">#${it.serial}${it.minted ? `/${it.minted}` : ""}</span>` : ""}${r.feat ? `<span class="bzfeat">★</span>` : ""}
    ${soon ? `<svg class="bzring" viewBox="0 0 36 36" data-bzend="${ends}" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15" stroke-dasharray="94.25" stroke-dashoffset="${(94.25 * (1 - Math.max(0, ends - now()) / 3600e3)).toFixed(1)}"/></svg>` : ""}
    <b>${esc(r.name || it.name || "")}</b><small>${esc(T[0])}${soon ? ` · <em data-cd="${ends}">${ftime(Math.max(0, ends - now()))}</em>` : ""}${r.mine ? " · yours" : ""}</small><div class="xstb"><span>₵ ${fmt(r.price)}</span>${bzTrendHTML(r)}${typeof xrWatched === "function" ? `<button class="xsstar${w ? " on" : ""}" data-act="xsWatch" data-id="${r.id}" aria-label="Watch">★</button>` : ""}</div></div>`; }
function bzRow(title, sub, rows, empty, live) { return `<div class="xsrow bzrow"><h3>${title}${sub ? ` <small>${sub}</small>` : ""}</h3><div class="xsstrip">${rows.length ? rows.map(r => bzTile(r, live)).join("") : `<p class="note">${empty}</p>`}</div></div>`; }
function bzCatStrip(sel) { return `<div class="bzcats">${BZ_CAT.map(C => `<button class="bzcat${sel === C[0] ? " on" : ""}" data-act="bzCat" data-k="${C[0]}"><span class="bzca">${bzArtOf(C[4])}</span><b>${C[1]}</b></button>`).join("")}</div>`; }
/* ---------- the live feed as cards ---------- */
function bzNames() { if (BZ.names) return BZ.names; const M = {}; try { for (const [k, v] of Object.entries(IA_TH)) if (v && v.n) M[v.n.toLowerCase()] = { ia: k }; for (const k of Object.keys(COS_K)) for (let si = 0; si < 40; si++) for (const m of ["", "S"]) { const d = cosDef(k + m + si); if (d && d.n) M[d.n.toLowerCase()] = { lk: d.id }; } for (const [k, v] of Object.entries(FS_MATS)) M[v[0].toLowerCase()] = { m: v[1] }; } catch (e) {} return (BZ.names = M); }
function bzFeedArt(name, rar) { const n = String(name || "").replace(/ #\d+$/, "").replace(/ ·.*$/, "").replace(/ ×[\d,]+$/, "").trim().toLowerCase(), M = bzNames()[n];
  if (M && M.ia) return bzArtOf("ia:" + M.ia); if (M && M.lk) return bzArtOf("lk:" + M.lk); if (M && M.m) return `<span class="bzgl">${M.m}</span>`;
  const sl = FS_SLOTS.find(x => n.includes(x[1].toLowerCase().split(" ").pop())); if (sl) return bzArtOf("g:" + sl[0]); return `<span class="bzgl">✦</span>`; }
function bzFeedHTML() { const P = XC.pulse; if (!P) return ""; const feed = (P.feed || []).slice(0, 8), quiet = !(P.n > 0) && !feed.length;
  const card = (art, who, what, price, ago, rar) => `<div class="bzfc" style="--rc:${xcTier(rar || 5)[1]}"><span class="bzfa">${art}</span><div><b>${esc(what)}</b><small>${esc(who)}${ago ? ` · ${ago}` : ""}</small></div>${price ? `<em>₵ ${price}</em>` : ""}</div>`;
  const parse = x => { const t = String(x.txt || ""), m = /^(.*?) (bought|found|won the Weekend Vault:) (.*?)(?: for ₵([\d,.]+[KkMm]?)| from the Black Market| · (.*))?$/.exec(t); return m ? { who: m[1], verb: m[2], what: m[3], price: m[4] || "", via: m[2] === "found" ? "found it" + (m[5] ? ` · ${m[5]}` : "") : m[2] === "bought" ? (/ from the Black Market$/.test(t) ? "bought it at the Black Market" : "bought it") : "won the Weekend Vault" } : { who: "", what: t, price: "", via: "" }; };
  const live = feed.map(x => { const p = parse(x); return card(bzFeedArt(p.what, x.rar), `${p.who} ${p.via}`.trim(), p.what, p.price, `${ftime(now() - new Date(x.at).getTime())} ago`, x.rar); }).join("");
  const all = (BZ.allTop || []).slice(0, 5), top = all.length ? all : (P.top || []).slice(0, 5);
  const best = top.map(y => card(bzFeedArt(y.name, y.rar), y.by ? `${y.by}${y.at ? ` · ${new Date(y.at).toLocaleDateString()}` : ""}` : "", y.name, fmt(y.price), "", y.rar)).join("");
  return `<div class="xrfeedc bzfeed"><h3>Galaxy trades <small>${quiet ? "a quiet day: the best sales of all time" : `${fmt(P.n || 0)} in 24 h`}</small></h3><div class="bzfg">${quiet ? best || `<p class="note">No sales yet. The first one starts the record book.</p>` : live}</div>${!quiet && best ? `<h3 class="bzh2">${all.length ? "Best sales of all time" : "Biggest sales today"}</h3><div class="bzfg">${best}</div>` : ""}</div>`; }
/* ---------- the Bazaar floor (the Showroom tab) ---------- */
function bzShowHTML() { setTimeout(bzMount, 40); try { xcShowLoad(); } catch (e) {} bzLoad();
  const T0 = now(), soon = BZ.end.filter(r => r.exp && new Date(r.exp).getTime() - T0 < 3600e3), next = soon.length ? soon : BZ.end.slice(0, 8);
  const fresh = BZ.myth.length >= 3 ? BZ.myth : BZ.myth.concat((XSH.fresh || []).filter(r => !BZ.myth.some(m => m.id === r.id))).slice(0, 10);
  const colRows = (XSH.pool || []).filter(r => !r.mine && typeof xsColOf === "function" && xsColOf(r.item)).slice(0, 10), deals = (XSH.pool || []).filter(r => xsDeal(r) > 0).sort((a, b) => xsDeal(b) - xsDeal(a)).slice(0, 10);
  bzTrendLoad(fresh.concat(next, deals));
  return `${bzHeroHTML()}${bzCatStrip("")}${xsBlack()}${bzRow("Fresh drops", BZ.myth.length ? "Mythic and above, newest first" : "newest on the floor", fresh, "Nothing new on the floor yet.", true)}${bzRow(soon.length ? "Ending soon" : "Ending next", soon.length ? "under an hour left" : "", next, "No lots ending soon.")}${deals.length ? bzRow("Deals", "", deals, "") : ""}${colRows.length ? bzRow("Completes your set", "", colRows, "") : ""}${typeof xsWatchHTML === "function" ? xsWatchHTML() : ""}${bzFeedHTML()}`; }
setTimeout(() => { if (typeof xsShowHTML === "function") xsShowHTML = bzShowHTML; }, 0);
/* ---------- Browse, art first ---------- */
function bzSetName(k) { return k === "*" ? "Boss sets" : k && BSET[k] ? BSET[k].n : k && FS_SETS[k] ? FS_SETS[k][0] : ""; }
function bzOn(f) { return !!(f.pmin || f.pmax || f.lvmin || f.fac || f.seller); }
function bzBrowseHTML(b) { const f = bzF(), C = bzCatOf(f), subs = bzSubs(C), curSub = C[2].cat === "cos" ? (f.slot || "") : f.cat, srt = (BZ_SORT.find(x => x[0] === f.sort) || BZ_SORT[0])[1], setN = bzSetName(f.set);
  const nS = (S.xcSaved || []).length + Object.keys((typeof xrWish === "function" && xrWish()) || {}).length + ((S.xrWatch || []).length || 0);
  const rows = (XC.rows || []).filter(r => !r._bzx); setTimeout(() => bzTrendLoad(rows), 30);
  return `<div class="bzbrowse"><div class="bzsr"><label class="bzq"><i>⌕</i><input id="bzq" type="search" placeholder="Search names" value="${esc(f.q || "")}" maxlength="40" autocomplete="off" enterkeyhint="search"></label><button class="bzstar${nS ? " on" : ""}" data-act="bzStar" aria-label="Saved searches and wishlist">☆${nS ? `<em>${nS}</em>` : ""}</button></div><input type="hidden" id="xcslot" value="${esc(f.slot || "")}">
    ${bzCatStrip(C[0])}${subs.length ? `<div class="bzsubs">${subs.map(([v, n]) => `<button class="${curSub === v ? "on" : ""}" data-act="bzSub" data-v="${esc(v)}">${esc(n)}</button>`).join("")}</div>` : ""}
    <div class="bzgems"><button class="bzgem any${!f.rar ? " on" : ""}" data-act="bzRar" data-v="0"><b>Any rarity</b></button>${FS_TIER.slice(1).map((x, i) => `<button class="bzgem${f.rar === i + 1 ? " on" : ""}" style="--rc:${x[1]}" data-act="bzRar" data-v="${i + 1}"><i></i><b>${esc(x[0])}</b></button>`).join("")}</div>
    <div class="bzchips"><button data-act="bzPick" data-v="sort"><small>Sort</small>${esc(srt)} ▾</button><button data-act="bzPick" data-v="set"${f.set ? ' class="on"' : ""}><small>Set</small>${esc(setN || "Any set")} ▾</button><button data-act="bzMoreF"${bzOn(f) ? ' class="on"' : ""}>More filters${bzOn(f) ? " · on" : ""}</button></div>
    <div class="bzcount"><span>${XC.busy && !rows.length ? "Searching…" : `${rows.length}${XC.more ? "+" : ""} lot${rows.length === 1 ? "" : "s"}`}</span>${f.q || f.cat || f.rar || f.set || bzOn(f) ? `<button data-act="bzClear">Clear all</button>` : ""}</div>
    ${XC.err ? `<p class="note">${esc(XC.err)}</p>` : ""}<div class="bzgrid">${rows.map(r => bzTile(r, false)).join("") || `<p class="note">${XC.busy ? "Loading…" : "Nothing listed that matches. Be the first: list something on the Sell tab."}</p>`}</div>${XC.more ? `<button class="btn ghost wide" data-act="xcMore">Show more</button>` : ""}</div>`; }
/* ---------- the lot: the full listing card, as the old list showed it ---------- */
function bzRowHTML(r, b) { return (r.feat ? '<span class="xcfeat xcfeatm">★ Featured</span>' : "") + xcCard(r.item, `<small>${r.qty > 1 && r.item.kind === "mat" ? `×${fmt(r.qty)} · ` : ""}${xcDealHTML(r)}Seller: ${esc(r.seller)} · ends in ${ftime(new Date(r.exp).getTime() - now())}</small><span class="xcpvr">${(r.item.pv || []).some(h => h.k !== "orig") ? `<button class="xcpv" data-act="xcPv" data-id="${r.id}">Record</button>` : ""}<button class="xcpv" data-act="xcPh" data-id="${r.id}">Prices</button>${r.item.kind === "gear" && BSET[r.item.set] ? `<button class="xcpv" data-act="xcIns" data-id="${r.id}">Inspect</button>` : ""}</span>${XC.phOpen === r.id ? xcPhHTML(r.cat, r.rar, r.set || r.item.set || "") : ""}${XC.sel === r.id ? `<div class="xcpvl">${(r.item.pv || []).map(h => `<i>${h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` : h.k === "find" ? `Found by ${esc(h.by || "a commander")} · ${esc(h.src || "")}` : `${esc(h.from || "?")} → ${esc(h.to || "?")} for ₵${fmt(h.cr || 0)}`} · ${new Date(h.at || 0).toLocaleDateString()}</i>`).join("")}</div>` : ""}`, r.rar)
  + `<div class="xcbuy"><b>₵ ${fmt(r.price)}</b>${r.mine ? "<small>Yours</small>" : XC.conf === r.id ? `<button class="btn amber sm" data-act="xcBuy" data-id="${r.id}">Confirm ₵${fmt(r.price)}</button><button class="btn ghost sm" data-act="xcConf" data-id="">Cancel</button>` : `<button class="btn sm" data-act="xcConf" data-id="${r.id}" ${b && b.cr >= r.price ? "" : "disabled"}>Buy</button>`}</div>`; }
function bzRowById(id) { id = +id; return (XC.rows || []).concat(BZ.top, BZ.myth, BZ.end, XSH.pool || [], XSH.rare || [], XSH.fresh || [], XSH.end || []).find(x => x && +x.id === id) || (BZ.lot && +BZ.lot.id === id ? BZ.lot : null); }
function bzOv(kind, html) { let el = document.getElementById("bzov"); if (!html) { if (el) el.remove(); BZ.ov = null; return; } if (!el) { el = document.createElement("div"); el.id = "bzov"; el.addEventListener("click", e => { if (e.target === el) bzOv(); }); document.body.appendChild(el); }
  BZ.ov = kind; el.className = "bzov k-" + kind; el.innerHTML = `<div class="bzop"><button class="x" data-act="bzOvX" aria-label="Close">✕</button>${html}</div>`; if (kind === "lot") setTimeout(() => { try { iaMount(); } catch (e) {} }, 30); }
function bzLotHTML(r) { const it = r.item || {}, T = xcTier(r.rar || it.t || 1), d = it.kind === "cos" ? bzLk(it.def) : null, ia = it.kind === "cos" && IA_TH[it.def], C = bzColOf(it);
  return `<div class="bzlot" style="--rc:${T[1]}"><div class="bzlart">${ia ? `<canvas class="bzia" data-ia="${esc(it.def)}"></canvas>` : `<div class="bzturn"><div class="bzcard">${bzArt(r, true)}</div></div>`}<img class="bzped" alt="" src="${bzPed()}"><span class="xshl">${esc(T[0])}${it.serial ? ` · #${it.serial}${it.minted ? ` of ${it.minted}` : ""}` : ""}</span></div>
    <div class="bzlm"><div class="bzlt">${bzTrendHTML(r)}${C ? `<span class="bzown">You own ${C[0]}/${C[1]} of ${esc(C[2])}</span>` : ""}${d || ia ? `<button class="btn ghost sm" data-act="bzPrev" data-id="${r.id}">${ia ? "Preview on my flagship" : "Preview in 3D · try on"}</button>` : ""}</div><div class="xclist">${bzRowHTML(r, XC.bal)}</div></div></div>`; }
/* "you own 3/8 of this set": flagship sets by slot, Locker seasons by the nine kinds, Armory collections */
function bzColOf(it) { try { if (!it) return null;
    if (it.kind === "gear" && it.set && (FS_SETS[it.set] || BSET[it.set])) { const f = fsOf(), have = new Set((f.inv || []).concat(xcVault().items || []).filter(x => x.set === it.set).map(x => x.s)); return [have.size, 8, `the ${bzSetName(it.set)} set`]; }
    if (it.kind === "cos") { const own = iaOwnedSet(), co = (cosOf() || {}).own || {}; const d = bzLk(it.def);
      if (d) { const ks = Object.keys(COS_K), has = k => own.has("lk:" + k + d.si) || !!co[k + d.si]; return [ks.filter(has).length, ks.length, `the ${COS_SEA[d.si] || ""} set`]; }
      for (const [k, n, L] of IA_COL) if (L.includes(it.def)) return [L.filter(x => own.has(x)).length, L.length, n]; } } catch (e) {} return null; }
function bzLotOpen(id) { const r = bzRowById(id); if (!r) return; BZ.lot = r; if (!(XC.rows || []).some(x => +x.id === +r.id)) XC.rows = (XC.rows || []).concat([Object.assign({}, r, { _bzx: 1 })]); bzTrendLoad([r]); bzOv("lot", bzLotHTML(r)); }
function bzLotRefresh() { if (BZ.ov !== "lot" || !BZ.lot) return; const r = bzRowById(BZ.lot.id) || BZ.lot, box = document.querySelector("#bzov .bzlm .xclist"); if (box) box.innerHTML = bzRowHTML(r, XC.bal); }
/* the pickers and sheets */
function bzPickHTML(k) { const f = bzF(); if (k === "sort") return `<h3>Sort by</h3><div class="bzpl">${BZ_SORT.map(([v, n]) => `<button class="${f.sort === v ? "on" : ""}" data-act="bzSet" data-k="sort" data-v="${v}">${n}</button>`).join("")}</div>`;
  return `<h3>Set</h3><div class="bzpl"><button class="${!f.set ? "on" : ""}" data-act="bzSet" data-k="set" data-v="">Any set</button><button class="${f.set === "*" ? "on" : ""}" data-act="bzSet" data-k="set" data-v="*">Any boss set piece</button>${Object.keys(BSET).map(k => `<button class="${f.set === k ? "on" : ""}" data-act="bzSet" data-k="set" data-v="${k}">${esc(BSET[k].n)}</button>`).join("")}${Object.keys(FS_SETS).filter(k => !BSET[k]).map(k => `<button class="${f.set === k ? "on" : ""}" data-act="bzSet" data-k="set" data-v="${k}">${esc(FS_SETS[k][0])}</button>`).join("")}</div>`; }
function bzMoreHTML() { const f = bzF(); return `<h3>More filters</h3><div class="bzmf"><label>Lowest price (₵)<input class="minput" id="bzpmin" type="number" min="0" inputmode="numeric" value="${f.pmin || ""}" placeholder="Any"></label><label>Highest price (₵)<input class="minput" id="bzpmax" type="number" min="0" inputmode="numeric" value="${f.pmax || ""}" placeholder="Any"></label>
    <label>Refinement<select class="minput" id="bzlv"><option value="0">Any refinement</option>${[1, 3, 5, 7, 10].map(v => `<option value="${v}"${+f.lvmin === v ? " selected" : ""}>+${v} or more</option>`).join("")}</select></label><label>Faction make<select class="minput" id="bzfac"><option value="">Any faction make</option>${Object.keys(FS_FAC).map(k => `<option value="${k}"${f.fac === k ? " selected" : ""}>${esc((FACTIONS[k] || { n: k }).n || k)}</option>`).join("")}</select></label>
    ${f.seller ? `<button class="btn ghost wide" data-act="bzNoSeller">Only ${esc(XC.sellerN || "one seller")} · ✕ show everyone</button>` : ""}</div><div class="bzmfb"><button class="btn ghost" data-act="bzMoreReset">Reset</button><button class="btn amber" data-act="bzMoreGo">Show lots</button></div>`; }
function bzStarHTML() { const L = S.xcSaved || [], W = typeof xrWish === "function" ? Object.entries(xrWish()) : [], V = S.xrWatch || [];
  return `<h3>☆ Saved</h3><h4>Searches</h4><div class="bzsv">${L.map((x, i) => `<div><button data-act="bzSavedGo" data-i="${i}">${esc(x.n)}</button><b data-act="bzSavedX" data-i="${i}" role="button" aria-label="Forget">✕</b></div>`).join("") || `<p class="note">None yet.</p>`}${L.length < 5 ? `<button class="btn ghost wide" data-act="bzSave">☆ Save this search</button>` : `<p class="note">Five saved: forget one to save another.</p>`}</div>
    <h4>Wishlist</h4>${W.length ? `<div class="xrwish">${W.map(([def, w]) => `<div class="xrwi"><span class="vsic">${typeof vsIcon === "function" ? vsIcon(def) : ""}</span><div><b>${esc(String(w.n || "").replace(/ #\d+$/, ""))}</b><small>Alert at ₵${fmt(w.max)}${w.low != null ? ` · lowest now ₵${fmt(w.low)}` : ""}</small></div><button class="btn ghost sm" data-act="bzWishFind" data-def="${esc(def)}">Find</button><button class="btn ghost sm" data-act="bzWishDel" data-def="${esc(def)}">✕</button></div>`).join("")}</div>` : `<p class="note">Open a cosmetic's preview and tap ☆ Wishlist to hear when one lists at your price.</p>`}
    <h4>Watching</h4>${V.length ? `<div class="bzsv">${V.map((w, i) => `<div><button data-act="bzWatchFind" data-i="${i}">${esc(w.n)} · ≤ ₵${fmt(w.max)}${w.hit ? ` · listed ₵${fmt(w.hit)}` : ""}</button><b data-act="bzWatchX" data-i="${i}" role="button" aria-label="Stop watching">✕</b></div>`).join("")}</div>` : `<p class="note">Tap ★ on any lot to watch for more like it.</p>`}`; }
function bzName(f) { const C = bzCatOf(f), sub = (bzSubs(C).find(s => s[0] === (C[2].cat === "cos" ? f.slot || "" : f.cat)) || [])[1]; return [f.q ? `"${f.q}"` : "", f.cat || f.slot ? sub && sub !== "All cosmetics" && sub !== "All gear" ? sub : C[1] : "", f.rar ? FS_TIER[f.rar][0] : "", bzSetName(f.set), f.pmax ? `≤₵${fmt(f.pmax)}` : "", f.lvmin ? `+${f.lvmin}` : ""].filter(Boolean).join(" · ") || "Everything"; }
function bzGo() { XC.conf = null; XC.rows = []; XC.more = false; clearTimeout(BZ.tq); renderSheet(); try { const i = document.getElementById("bzq"); if (i) i.value = bzF().q || ""; } catch (e) {} xcLoad("market"); }
/* ---------- wiring ---------- */
setTimeout(() => {
  /* Browse: the market tab's body is the new page; everything above it (header, rank, tabs) is untouched */
  const h0 = shXc; shXc = function () { let h = h0.apply(this, arguments); try { if (xcOn() && (sheet.tab || "show") === "market") { const i = h.indexOf('<div class="xcsub">'), j = i < 0 ? -1 : h.indexOf("</div>", i) + 6; if (j > 5) h = h.slice(0, j) + bzBrowseHTML(XC.bal); } } catch (e) { console.warn("bz", e); } return h; };
  /* keep the hero's 3D stage alive across redraws of the page, and the search box's focus while typing */
  const fr0 = vs3Free; vs3Free = function () { if (BZ.hold && VS.R && VS.R.bz) return; return fr0.apply(this, arguments); };
  const r0 = renderSheet; renderSheet = function () { const ae = document.activeElement, q = ae && ae.id === "bzq" ? [ae.selectionStart, ae.selectionEnd] : null, old = document.querySelector(".bzhero[data-key]"), ok = old && old.dataset.key;
    BZ.hold = 1; let r; try { r = r0.apply(this, arguments); } finally { BZ.hold = 0; }
    try { const nu = document.querySelector(".bzhero[data-key]"); if (old && nu && nu !== old && nu.dataset.key === ok) { const st0 = old.querySelector(".bzstage"), st1 = nu.querySelector(".bzstage"); if (st0 && st1) st1.replaceWith(st0); }
      if (!nu && VS.R && VS.R.bz && !document.getElementById("vsp")) fr0(); else if (nu) setTimeout(bzMount, 30);
      if (q) { const el = document.getElementById("bzq"); if (el) { el.focus(); try { el.setSelectionRange(q[0], q[1]); } catch (e) {} } } bzLotRefresh(); } catch (e) {} return r; };
  const c0 = vsClose; vsClose = function () { const r = c0.apply(this, arguments); setTimeout(bzMount, 60); return r; };
  const b0 = ACT.xcBuy; Object.assign(ACT, {
    xcBuy: async d => { const cr0 = XC.bal && XC.bal.cr; const r = await b0(d); try { if (BZ.ov === "lot" && XC.bal && XC.bal.cr < cr0) bzOv(); BZ.at = 0; } catch (e) {} return r; },
    xsOpen: d => { const r = bzRowById(d.id); if (r) bzLotOpen(r.id); },
    xrView: d => ACT.bzPrev(d),
    xsChip: d => { const C = d.k === "gear" ? BZ_CAT[6] : d.k === "mat" ? BZ_CAT[7] : d.k === "warp" ? BZ_CAT[4] : d.k === "thruster" ? BZ_CAT[1] : BZ_CAT[2]; XC.f = Object.assign({}, bzF(), C[2], d.k === "wcol" ? { slot: "wcol" } : {}, { q: "" }); sheet.tab = "market"; bzGo(); },
    bzHero: d => { const n = BZ.top.length; if (!n) return; BZ.hero = (BZ.hero + (+d.v) + n) % n; BZ.heroAt = now(); renderSheet(); },
    bzHeroGo: d => { BZ.hero = +d.v || 0; BZ.heroAt = now(); renderSheet(); },
    bzLot: d => bzLotOpen(d.id),
    bzOvX: () => bzOv(),
    bzPrev: d => { const r = bzRowById(d.id), it = r && r.item; if (!it) return; if (IA_TH[it.def]) { bzOv(); ACT.iaPrev({ def: it.def }); return; } if (typeof xrVsItem === "function" && bzLk(it.def)) { const x = xrVsItem(r); VS.list = [x]; vsOpen(x.k); } },
    bzCat: d => { const C = BZ_CAT.find(c => c[0] === d.k) || BZ_CAT[0], f = bzF(); XC.f = Object.assign({}, f, { cat: C[2].cat, slot: C[2].slot }); if (sheet.tab !== "market") sheet.tab = "market"; bzGo(); },
    bzSub: d => { const f = bzF(), C = bzCatOf(f); XC.f = Object.assign({}, f, C[2].cat === "cos" ? { cat: "cos", slot: d.v } : { cat: d.v, slot: "" }); bzGo(); },
    bzRar: d => { XC.f = Object.assign({}, bzF(), { rar: +d.v || 0 }); bzGo(); },
    bzPick: d => bzOv("pick", bzPickHTML(d.v)),
    bzSet: d => { XC.f = Object.assign({}, bzF(), { [d.k]: d.v }); bzOv(); bzGo(); },
    bzMoreF: () => bzOv("more", bzMoreHTML()),
    bzMoreGo: () => { const g = id => (document.getElementById(id) || {}).value || ""; XC.f = Object.assign({}, bzF(), { pmin: Math.max(0, Math.round(+g("bzpmin") || 0)), pmax: Math.max(0, Math.round(+g("bzpmax") || 0)), lvmin: +g("bzlv") || 0, fac: g("bzfac") }); bzOv(); bzGo(); },
    bzMoreReset: () => { XC.f = Object.assign({}, bzF(), { pmin: 0, pmax: 0, lvmin: 0, fac: "", seller: "" }); XC.sellerN = ""; bzOv(); bzGo(); },
    bzNoSeller: () => { XC.f = Object.assign({}, bzF(), { seller: "" }); XC.sellerN = ""; bzOv(); bzGo(); },
    bzClear: () => { XC.f = { q: "", cat: "", rar: 0, sort: bzF().sort || "price_asc", set: "", slot: "" }; XC.sellerN = ""; bzGo(); },
    bzStar: () => bzOv("star", bzStarHTML()),
    bzSave: () => { S.xcSaved = Array.isArray(S.xcSaved) ? S.xcSaved : []; if (S.xcSaved.length >= 5) return; S.xcSaved.push({ n: bzName(bzF()).slice(0, 40), f: Object.assign({}, bzF()) }); dirty(); toast("Search saved.", "info"); bzOv("star", bzStarHTML()); renderSheet(); },
    bzSavedGo: d => { const x = (S.xcSaved || [])[+d.i]; if (!x) return; XC.f = Object.assign({ q: "", cat: "", rar: 0, sort: "price_asc", set: "", slot: "" }, x.f); bzOv(); sheet.tab = "market"; bzGo(); },
    bzSavedX: d => { S.xcSaved = (S.xcSaved || []).filter((x, i) => i !== +d.i); dirty(); bzOv("star", bzStarHTML()); renderSheet(); },
    bzWishFind: d => { bzOv(); ACT.xrWishFind(d); },
    bzWishDel: d => { delete xrWish()[d.def]; dirty(); bzOv("star", bzStarHTML()); renderSheet(); },
    bzWatchFind: d => { const w = (S.xrWatch || [])[+d.i]; if (!w) return; XC.f = Object.assign({}, bzF(), { q: w.n, cat: "", slot: "", rar: 0, set: "", sort: "price_asc" }); bzOv(); bzGo(); },
    bzWatchX: d => { S.xrWatch = (S.xrWatch || []).filter((_, i) => i !== +d.i); dirty(); bzOv("star", bzStarHTML()); renderSheet(); } });
  const t0 = ACT.xcTab; ACT.xcTab = d => { bzOv(); const r = t0(d); if (d.v === "show") bzLoad(true); return r; };
  const o0 = ACT.xcOpen; if (o0) ACT.xcOpen = d => { const r = o0(d); bzLoad(true); return r; };
}, 300);
/* one market search at a time: taps and typing while one is on its way run again once it lands, so the grid always matches the filters */
setTimeout(() => { const l0 = xcLoad; xcLoad = async function (tab, more) { if (tab !== "market" || more) return l0.apply(this, arguments); if (BZ.lbusy) { BZ.lpend = 1; return; } BZ.lbusy = 1;
  try { await l0.apply(this, arguments); } finally { BZ.lbusy = 0; } if (BZ.lpend) { BZ.lpend = 0; return xcLoad("market"); } }; }, 310);
/* instant results while typing */
document.addEventListener("input", e => { if (!e.target || e.target.id !== "bzq") return; clearTimeout(BZ.tq); const v = e.target.value; BZ.tq = setTimeout(() => { XC.f = Object.assign({}, bzF(), { q: v.slice(0, 40) }); xcLoad("market"); }, 380); });
document.addEventListener("keydown", e => { if (e.target && e.target.id === "bzq" && e.key === "Enter") { e.preventDefault(); clearTimeout(BZ.tq); XC.f = Object.assign({}, bzF(), { q: e.target.value.slice(0, 40) }); xcLoad("market"); try { e.target.blur(); } catch (er) {} } });
/* swipe the hero; it moves on by itself, slowly, while nobody is touching it */
{ let sx = null; document.addEventListener("pointerdown", e => { const s = e.target.closest && e.target.closest(".bzhero .bzstage"); sx = s ? [e.clientX, e.clientY] : null; }, true);
  document.addEventListener("pointerup", e => { if (!sx) return; const dx = e.clientX - sx[0], dy = e.clientY - sx[1]; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { BZ.swiped = now(); ACT.bzHero({ v: dx < 0 ? 1 : -1 }); } }, true);
  document.addEventListener("click", e => { if (BZ.swiped && now() - BZ.swiped < 400 && e.target.closest && e.target.closest(".bzhero .bzstage")) { e.stopPropagation(); e.preventDefault(); } }, true); }
setInterval(() => { try { const h = document.querySelector(".bzhero[data-key]"); if (!h || document.hidden || BZ.ov || document.getElementById("vsp") || BZ.top.length < 2 || now() - BZ.heroAt < 14000) return; const r = h.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; BZ.heroAt = now(); ACT.bzHero({ v: 1 }); } catch (e) {} }, 2000);
/* countdown rings and timers */
setInterval(() => { try { const T = now(); document.querySelectorAll(".bzring[data-bzend]").forEach(s => { const left = Math.max(0, +s.dataset.bzend - T), v = s.querySelector(".v"); if (v) v.setAttribute("stroke-dashoffset", (94.25 * (1 - Math.min(1, left / 3600e3))).toFixed(1)); });
    document.querySelectorAll(".bzbrowse [data-cd], #bzov [data-cd]").forEach(e => { const t = +e.dataset.cd; if (t) e.textContent = ftime(Math.max(0, t - T)); }); if (VS.R && VS.R.bz && !VS.R.rd.domElement.isConnected && !BZ.hold) vs3Free(); } catch (e) {} }, 1000);
document.head.insertAdjacentHTML("beforeend", `<style>
.xshow{container-type:inline-size}
.xshero.bzhero{display:grid;grid-template-columns:1fr;grid-template-rows:auto;gap:0;border-radius:18px;overflow:hidden;border:1px solid color-mix(in srgb,var(--rc) 50%,transparent);background:radial-gradient(120% 90% at 50% 10%,color-mix(in srgb,var(--rc) 14%,transparent),#04070d 72%);box-shadow:0 0 28px color-mix(in srgb,var(--rc) 16%,transparent)}
.xshero.bzhero.empty{display:block;padding:18px}
.bzstage{position:relative;height:230px;overflow:hidden;cursor:pointer;touch-action:pan-y}
.bzstage>.bz3,.bzstage>canvas.bzia{position:absolute;inset:0 0 34px 0;width:100%;height:calc(100% - 34px)}.bz3 canvas{width:100%;height:100%;display:block}
.bzped{position:absolute;left:50%;bottom:0;width:min(78%,340px);transform:translateX(-50%);pointer-events:none;filter:drop-shadow(0 -2px 12px color-mix(in srgb,var(--rc) 35%,transparent))}
.bzrim{position:absolute;left:50%;bottom:24px;width:min(62%,270px);height:16px;transform:translateX(-50%);border-radius:50%;border:1px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--rc) 45%,transparent);pointer-events:none}
.bzturn{position:absolute;inset:8px 0 40px;display:grid;place-items:center;perspective:700px}
.bzcard{position:relative;width:150px;height:150px;display:grid;place-items:center;border-radius:18px;transform-style:preserve-3d;animation:bzturn 16s ease-in-out infinite alternate}
.bzcard .fsimg{width:140px;height:140px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6)) drop-shadow(0 0 16px color-mix(in srgb,var(--rc) 40%,transparent))}
.bzcard .bzcp{width:180px;height:150px}.bzcard .bzgl{font-size:72px}
.bzcard.foil::after{content:"";position:absolute;inset:-10px;border-radius:22px;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.12) 45%,color-mix(in srgb,var(--rc) 22%,transparent) 52%,transparent 66%);background-size:260% 100%;animation:bzfoil 9s linear infinite;pointer-events:none;mix-blend-mode:screen}
@keyframes bzturn{0%{transform:rotateY(-24deg) rotateX(4deg)}100%{transform:rotateY(24deg) rotateX(-3deg)}}@keyframes bzfoil{0%{background-position:120% 0}100%{background-position:-120% 0}}
.bzar{position:absolute;top:50%;margin-top:-30px;width:34px;height:44px;border:0;border-radius:10px;background:rgba(3,6,12,.55);color:#dff6ff;font:700 22px system-ui;z-index:2}.bzar.l{left:6px}.bzar.r{right:6px}
.bzhm{display:flex;flex-direction:column;gap:3px;padding:10px 14px 12px;background:linear-gradient(180deg,rgba(3,6,12,.2),rgba(3,6,12,.75))}.bzhm>small{font-size:11px;opacity:.7}.bzhm>small em{font-style:normal;color:#fff;font-variant-numeric:tabular-nums}
.bzhm>b{font:700 17px/1.2 var(--f-display,system-ui);color:var(--rc)}.bzhb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px}.bzhb>span{font:700 18px var(--f-display,system-ui);color:#ffe9a8}
.bzdots{display:flex;gap:6px;margin-top:8px}.bzdots i{width:22px;height:4px;border-radius:2px;background:color-mix(in srgb,var(--rc) 30%,rgba(255,255,255,.12));cursor:pointer}.bzdots i.on{background:var(--rc);box-shadow:0 0 8px var(--rc)}
@container (min-width:620px){.xshero.bzhero{grid-template-columns:1.25fr 1fr}.bzstage{height:270px}.bzhm{justify-content:center;padding:16px 18px}}
.bzcats{display:flex;gap:8px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}.bzcats::-webkit-scrollbar{display:none}
.bzcat{flex:0 0 auto;width:84px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px 7px;border-radius:14px;border:1px solid rgba(95,240,255,.2);background:linear-gradient(180deg,rgba(95,240,255,.07),rgba(4,8,14,.9));color:#dff6ff}
.bzcat.on{border-color:#5ff0ff;box-shadow:0 0 14px rgba(95,240,255,.25);background:linear-gradient(180deg,rgba(95,240,255,.2),rgba(4,8,14,.9))}.bzcat b{font:600 11.5px var(--f-display,system-ui);white-space:nowrap}
.bzca{position:relative;width:72px;height:46px;border-radius:10px;overflow:hidden;background:#03060c;display:grid;place-items:center}.bzca img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bzca .fsimg{width:44px;height:44px}
.bzca .bzcp{position:absolute;inset:-6px;transform:scale(.62);transform-origin:50% 50%}.bzca .bzcp>*{width:100%;height:100%}
.bzgl{display:grid;place-items:center;width:100%;height:100%;font-size:26px;color:var(--rc,#9fe8ff);text-shadow:0 0 10px color-mix(in srgb,var(--rc,#9fe8ff) 60%,transparent);background:radial-gradient(circle at 50% 45%,rgba(255,255,255,.06),transparent 60%),repeating-linear-gradient(45deg,rgba(255,255,255,.025) 0 2px,transparent 2px 5px)}.bzsh{color:#b88cff}
.bzsn{opacity:0;transition:opacity .6s}.bzsn.on{opacity:1}
.bzrow .xsstrip{gap:8px}.bztile{position:relative;flex:0 0 140px;display:flex;flex-direction:column;gap:2px;padding:7px;border-radius:14px;border:1px solid color-mix(in srgb,var(--rc) 45%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 12%,transparent),rgba(5,9,16,.92));min-width:0}
.bzta{position:relative;height:86px;display:grid;place-items:center;border:0;border-radius:10px;background:#03060c;color:inherit;overflow:hidden;padding:0}
.bzta>img,.bzta>canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.bzta .fsimg{width:72px;height:72px;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--rc) 40%,transparent))}
.bzta .bzcp{position:absolute;inset:0;display:block}.bzta .bzcp>*{position:absolute;inset:0;width:100%;height:100%}.bzta .iasw{position:absolute;inset:18px}
.bztile>b{font-size:11.5px;line-height:1.25;max-height:2.5em;overflow:hidden;margin-top:3px}.bztile small{font-size:10.5px;opacity:.7}.bztile small em{font-style:normal;color:#ffd9a0;font-variant-numeric:tabular-nums}
.bztile.r6,.bztile.r7,.bztile.r8{box-shadow:0 0 14px color-mix(in srgb,var(--rc) 28%,transparent)}.bzfeat{position:absolute;left:12px;top:74px;font-size:11px;color:#ffd36a;text-shadow:0 0 4px #000}
.bzring{position:absolute;right:10px;top:10px;width:26px;height:26px;transform:rotate(-90deg);z-index:1}.bzring circle{fill:rgba(3,6,12,.7);stroke:rgba(255,255,255,.15);stroke-width:4}.bzring circle.v{fill:none;stroke:var(--rc);stroke-linecap:round;transition:stroke-dashoffset 1s linear}
.bztr{font-style:normal;font:700 10.5px system-ui;padding:1px 5px;border-radius:6px;white-space:nowrap}.bztr:empty{display:none}.bztr.up{color:#ffb08a;background:rgba(255,120,80,.12)}.bztr.dn{color:#7dffb0;background:rgba(80,255,150,.1)}.bztr.flat{color:#9fb4c8}
.bzrow h3 small,.bzfeed h3 small{opacity:.6;font-weight:400;letter-spacing:0;text-transform:none}.bzh2{margin-top:10px!important}
.bzfg{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:6px}.bzfc{display:flex;align-items:center;gap:9px;padding:6px 8px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 35%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--rc) 10%,transparent),rgba(5,9,16,.9));min-width:0}
.bzfa{position:relative;flex:none;width:52px;height:38px;border-radius:8px;overflow:hidden;background:#03060c;display:grid;place-items:center}.bzfa img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bzfa .fsimg{width:34px;height:34px}.bzfa .bzcp{position:absolute;inset:-8px;transform:scale(.5)}.bzfa .bzgl{font-size:18px}
.bzfc>div{flex:1;min-width:0;display:flex;flex-direction:column}.bzfc b{font-size:12px;color:var(--rc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bzfc small{font-size:10.5px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bzfc em{font:700 12px var(--f-display,system-ui);font-style:normal;color:#ffe9a8;white-space:nowrap}
.bzbrowse{flex-shrink:0;display:flex;flex-direction:column;gap:9px;container-type:inline-size}
.bzsr{display:flex;gap:8px}.bzq{flex:1;display:flex;align-items:center;gap:6px;padding:0 12px;border-radius:12px;border:1px solid rgba(95,240,255,.3);background:rgba(3,8,14,.85)}.bzq i{font-style:normal;opacity:.6;font-size:16px}.bzq input{flex:1;min-width:0;height:40px;border:0;background:none;color:#e8f6ff;font:inherit;font-size:14px;outline:none}
.bzstar{position:relative;width:46px;border-radius:12px;border:1px solid rgba(255,211,106,.35);background:rgba(255,211,106,.06);color:#ffd36a;font-size:20px}.bzstar em{position:absolute;right:3px;top:2px;font:700 9.5px system-ui;font-style:normal;background:#ffd36a;color:#221800;border-radius:8px;padding:0 4px}
.bzsubs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.bzsubs::-webkit-scrollbar{display:none}.bzsubs button{flex:none;padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:none;color:#aac0cf;font:inherit;font-size:12px}.bzsubs button.on{color:#5ff0ff;border-color:#5ff0ff}
.bzgems{display:flex;gap:6px;overflow-x:auto;padding:2px 0;scrollbar-width:none}.bzgems::-webkit-scrollbar{display:none}
.bzgem{flex:none;display:flex;align-items:center;gap:6px;padding:5px 10px 5px 7px;border-radius:999px;border:1px solid color-mix(in srgb,var(--rc,#9fb4c8) 35%,transparent);background:rgba(4,8,14,.85);color:#cfdbe6;font:inherit;font-size:12px}
.bzgem i{width:15px;height:15px;clip-path:polygon(50% 0,95% 30%,80% 100%,20% 100%,5% 30%);background:linear-gradient(135deg,#fff 0,var(--rc) 28%,color-mix(in srgb,var(--rc) 55%,#000) 62%,var(--rc) 80%,#fff 100%);filter:saturate(1.2)}
.bzgem.on{color:#fff;border-color:var(--rc,#9fe8ff);background:color-mix(in srgb,var(--rc,#5ff0ff) 16%,rgba(4,8,14,.9));box-shadow:0 0 12px color-mix(in srgb,var(--rc,#5ff0ff) 40%,transparent)}.bzgem.on i{filter:saturate(1.3) drop-shadow(0 0 4px var(--rc))}.bzgem.any{padding-left:11px}
.bzchips{display:flex;gap:6px;flex-wrap:wrap}.bzchips button{display:flex;align-items:baseline;gap:5px;padding:6px 11px;border-radius:10px;border:1px solid rgba(95,240,255,.22);background:rgba(95,240,255,.05);color:#dff6ff;font:inherit;font-size:12.5px}.bzchips button small{font-size:10px;opacity:.6;text-transform:uppercase;letter-spacing:.08em}.bzchips button.on{border-color:#5ff0ff;color:#5ff0ff}
.bzcount{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;opacity:.85}.bzcount button{border:0;background:none;color:#5ff0ff;font:inherit;font-size:11.5px;text-decoration:underline}
.bzgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px}.bzgrid .bztile{flex:none}
@container (min-width:600px){.bzgrid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.bzgrid .bzta{height:104px}}
#bzov{position:fixed;inset:0;z-index:99970;background:#02050a;display:flex;align-items:flex-end;justify-content:center;padding:max(10px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) 0 max(8px,env(safe-area-inset-left));animation:bzin .35s ease}
@keyframes bzin{from{opacity:0}to{opacity:1}}
.bzop{position:relative;container-type:inline-size;width:min(640px,100%);max-height:calc(100% - 4px);overflow-y:auto;padding:16px 14px max(16px,env(safe-area-inset-bottom));border-radius:18px 18px 0 0;border:1px solid rgba(95,240,255,.25);border-bottom:0;background:linear-gradient(180deg,#0c1b2a,#060d16 60%);color:#e6f2fb}
.bzop>.x{position:absolute;right:10px;top:10px;z-index:3}.bzop h3{margin:0 40px 10px 0;font:700 15px var(--f-display,system-ui);letter-spacing:.08em;text-transform:uppercase;color:#9fe8ff}.bzop h4{margin:14px 0 6px;font:600 12px var(--f-display,system-ui);letter-spacing:.1em;text-transform:uppercase;opacity:.75}
.bzpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.bzpl button{padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);color:#dfeaf2;font:inherit;font-size:13px;text-align:left}.bzpl button.on{border-color:#5ff0ff;color:#5ff0ff;background:rgba(95,240,255,.08)}
.bzmf{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bzmf label{display:flex;flex-direction:column;gap:4px;font-size:11.5px;opacity:.9}.bzmf .btn{grid-column:1/-1}.bzmfb{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}
.bzsv>div{display:flex;align-items:center;gap:6px;margin-bottom:5px}.bzsv>div button{flex:1;text-align:left;padding:9px 10px;border-radius:10px;border:1px solid rgba(255,211,106,.25);background:rgba(255,211,106,.05);color:#ffe9a8;font:inherit;font-size:13px}.bzsv>div b{cursor:pointer;opacity:.6;padding:6px}
.bzlot{display:flex;flex-direction:column;gap:10px}.bzlart{position:relative;height:220px;border-radius:14px;overflow:hidden;background:radial-gradient(110% 90% at 50% 20%,color-mix(in srgb,var(--rc) 16%,transparent),#03060c 70%)}.bzlart>canvas.bzia{position:absolute;inset:0 0 30px;width:100%;height:calc(100% - 30px)}
.bzlt{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-right:46px;min-height:30px}.bzown{font-size:11.5px;color:#ffd77a;padding:2px 8px;border-radius:8px;background:rgba(255,215,122,.08);border:1px solid rgba(255,215,122,.25)}
.k-lot .xclist{display:flex;flex-direction:column;gap:6px}
@container (min-width:600px){.bzlot{display:grid;grid-template-columns:1fr 1fr;align-items:start}}
</style>`);
