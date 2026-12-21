/* v1276 more screens remastered (owner chose: Exchange My Trades + Sell, Depot / Inventory, Premium & VIP, Archives, Mastery &
   Achievements, Rankings & Profile, Quests). Where a screen was already built from pictures (Depot, Bag, Profile, Rankings podium,
   Mastery) it keeps its look; the screens that were rows of text become cards, tracks and timelines:
   - the Exchange's working tabs (Listings, Earnings, Vault, History, Sell, Orders, Trade, Auctions...) drop the trading-floor banner and
     ticker so the content starts at once; Listings and Sell are card grids; History is a timeline with a 14-day sales chart;
   - Premium tiers are a track of gems joined by a line;
   - the Archives open on the record cards: Seal Strain is a slim banner (tap to read it) and the Galactic Record and films follow the cards;
   - Achievements are a trophy wall of medal cards;
   - the first-day goals in Quests are tiles that light up when done. */
/* ---------- the Exchange's working tabs ---------- */
setTimeout(() => { const h0 = shXc; shXc = function () { let h = h0.apply(this, arguments); try { const t = sheet.tab || "show"; h = `<i class="xrtab" data-t="${esc(t)}" hidden></i>` + h;
      if (t === "hist" && XC.mine && Array.isArray(XC.mine.hist)) { const a = h.indexOf('<div class="xchist">'); if (a >= 0) h = h.slice(0, a) + rmHistHTML(XC.mine.hist) + h.slice(rmHistEnd(h, a)); } } catch (e) {} return h; }; }, 0);
function rmHistEnd(h, a) { let depth = 0; const re = /<div\b|<\/div>/g; re.lastIndex = a; let m; while ((m = re.exec(h))) { if (m[0] === "</div>") { depth--; if (depth === 0) return m.index + 6; } else depth++; } return h.length; }
function rmHistHTML(H) { const T = now(), day = 864e5, bins = Array(14).fill(0); let sold = 0, spent = 0;
  for (const x of H) { const t = new Date(x.at).getTime(); if (x.kind === "sold") { const v = (x.price || 0) - (x.fee || 0); if (T - t < 30 * day) sold += v; const i = Math.floor((T - t) / day); if (i >= 0 && i < 14) bins[13 - i] += v; } else if (x.kind === "bought" && T - t < 30 * day) spent += x.price || 0; }
  const mx = Math.max(1, ...bins), W = 280, Hh = 70, bw = W / 14;
  const chart = `<svg class="rmchart" viewBox="0 0 ${W} ${Hh + 14}" preserveAspectRatio="none" role="img" aria-label="Sales over the last 14 days">${bins.map((v, i) => { const h = Math.round(v / mx * Hh); return `<rect x="${(i * bw + 2).toFixed(1)}" y="${Hh - h}" width="${(bw - 4).toFixed(1)}" height="${Math.max(1, h)}" rx="2" class="${i === 13 ? "now" : ""}"><title>₵${fmt(v)}</title></rect>`; }).join("")}<text x="0" y="${Hh + 12}">14 days ago</text><text x="${W}" y="${Hh + 12}" text-anchor="end">today</text></svg>`;
  const ic = { sold: ["💰", "#5dff8a", "Sold"], bought: ["🛒", "#5ff0ff", "Bought"], cancelled: ["↩", "#9fb4c8", "Cancelled"], expired: ["⌛", "#ffb347", "Ended unsold"] };
  return `<div class="rmhist"><div class="rmsum"><div><small>Earned · 30 days</small><b style="color:#5dff8a">₵ ${fmt(sold)}</b></div><div><small>Spent · 30 days</small><b style="color:#5ff0ff">₵ ${fmt(spent)}</b></div></div>${chart}
    <div class="rmtl">${H.map(x => { const I = ic[x.kind] || ["✦", "#9fb4c8", x.kind]; const amt = x.kind === "sold" ? `+₵${fmt((x.price || 0) - (x.fee || 0))}` : x.kind === "bought" ? `−₵${fmt(x.price || 0)}` : "returned"; return `<div class="rmti" style="--k:${I[1]}"><i>${I[0]}</i><div><b>${esc(x.name || "")}</b><small>${I[2]} · ${new Date(x.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}${x.kind === "sold" && x.fee ? ` · fee ₵${fmt(x.fee)}` : ""}</small></div><span>${amt}</span></div>`; }).join("") || '<p class="note">No trades yet.</p>'}</div></div>`; }
/* ---------- the Archives: Seal Strain opens and closes ---------- */
document.addEventListener("click", e => { const s = e.target && e.target.closest && e.target.closest(".strain"); if (!s || e.target.closest("button,a")) return; s.classList.toggle("rmopen"); });
(() => { const st = document.createElement("style"); st.textContent = `
/* the Exchange's working tabs start with their content */
.sheet:has(.xrtab:not([data-t="show"]):not([data-t="market"]):not([data-t="dock"])) #xcfloor,.sheet:has(.xrtab:not([data-t="show"]):not([data-t="market"]):not([data-t="dock"])) .xctick{display:none!important}
.sheet:has(.xrtab:not([data-t="show"]):not([data-t="market"]):not([data-t="dock"]))>.hd{min-height:0!important}
.sheet:has(.xrtab:not([data-t="show"]):not([data-t="market"]):not([data-t="dock"])) .xcbal{margin-top:0!important}
.sheet:has(.xrtab[data-t="list"]) .xclist,.sheet:has(.xrtab[data-t="sell"]) .xclist{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:8px}
.sheet:has(.xrtab[data-t="sell"]) .xclist .xcpick{display:block;width:100%;padding:0;border:0;background:none;text-align:left}
.sheet:has(.xrtab[data-t="sell"]) .xclist .xcpick .xcard,.sheet:has(.xrtab[data-t="list"]) .xclist .xcard{height:100%;flex-direction:column;align-items:flex-start;gap:8px;padding:12px;border-radius:14px;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--rc) 22%,transparent),rgba(8,14,24,.92) 65%)}
.sheet:has(.xrtab[data-t="sell"]) .xclist .xcard .xci,.sheet:has(.xrtab[data-t="list"]) .xclist .xcard .xci{width:54px;height:54px}
.sheet:has(.xrtab[data-t="list"]) .xclist .xcbuy{display:flex;gap:6px;flex-wrap:wrap;margin:-4px 0 6px}
.rmhist{display:flex;flex-direction:column;gap:10px}.rmsum{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rmsum>div{padding:10px 12px;border-radius:12px;border:1px solid rgba(95,240,255,.18);background:rgba(8,16,28,.8)}.rmsum small{display:block;font-size:11px;opacity:.7;letter-spacing:.06em;text-transform:uppercase}.rmsum b{font:800 20px var(--f-display,system-ui)}
.rmchart{width:100%;height:96px;padding:6px 8px;border-radius:12px;border:1px solid rgba(95,240,255,.14);background:rgba(6,12,22,.8)}.rmchart rect{fill:rgba(93,255,138,.55)}.rmchart rect.now{fill:#5dff8a}.rmchart text{fill:#8fa6bc;font-size:9px}
.rmtl{position:relative;display:flex;flex-direction:column;gap:6px;padding-left:16px}.rmtl::before{content:"";position:absolute;left:5px;top:6px;bottom:6px;width:2px;background:linear-gradient(rgba(95,240,255,.35),rgba(95,240,255,.05))}
.rmti{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--k) 30%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--k) 12%,rgba(8,14,24,.92)),rgba(8,14,24,.92))}
.rmti::before{content:"";position:absolute;left:-15px;top:50%;width:10px;height:10px;margin-top:-5px;border-radius:50%;background:var(--k);box-shadow:0 0 8px var(--k)}.rmti>i{font-style:normal;font-size:20px;text-align:center}.rmti b{display:block;font-size:13px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rmti small{font-size:11px;opacity:.7}.rmti>span{font:700 14px var(--f-display,system-ui);color:var(--k)}
/* Premium and VIP: a track of gems */
.prprog{display:flex!important;gap:0!important;overflow-x:auto;padding:10px 4px 12px!important;scrollbar-width:none}.prprog::-webkit-scrollbar{display:none}
.prprog button{position:relative;flex:none;width:40px;height:40px;aspect-ratio:auto!important;margin-right:14px;border-radius:50%!important;transform:rotate(45deg);border-radius:10px!important}
.prprog button>*,.prprog button{font-size:12px}.prprog button::after{content:"";position:absolute;left:100%;top:50%;width:20px;height:2px;transform:translate(1px,-1px) rotate(-45deg);transform-origin:0 50%;background:color-mix(in srgb,var(--c) 40%,transparent)}
.prprog button:last-child::after{display:none}.prprog button{line-height:40px}.prprog button.on::after{background:var(--c);box-shadow:0 0 6px var(--c)}
.prprog button>span,.prprog button{writing-mode:horizontal-tb}.prprog button{color:transparent!important}.prprog button::before{content:attr(data-n);position:absolute;inset:0;display:grid;place-items:center;transform:rotate(-45deg);color:#cfe0ee;font:700 13px var(--f-display,system-ui)}.prprog button.on::before{color:#fff}
/* the Archives: cards first */
.sheet:has(.strain)>.strain{order:1;margin:6px 0 10px;cursor:pointer;padding:10px 12px}.sheet:has(.strain)>.hd{order:0}.sheet:has(.strain)>.arsum{order:2}
.sheet:has(.strain)>*{order:3}.sheet:has(.strain)>.grab{order:-1}.sheet:has(.strain)>.hd{order:0}
.sheet:has(.strain)>h2.sec:has(+p.note+.ghlist),.sheet:has(.strain)>h2.sec:has(+p.note+.ghlist)+p.note,.sheet:has(.strain)>.ghlist{order:8}
.sheet:has(.strain)>h2.sec:has(+p.note+.fmlib),.sheet:has(.strain)>h2.sec:has(+p.note+.fmlib)+p.note,.sheet:has(.strain)>.fmlib{order:9}
.sheet:has(.strain)>.sbk{order:20}
.strain:not(.rmopen)>:not(.sthd):not(.stbar){display:none!important}.strain:not(.rmopen) .stbar{margin:6px 0 0}.strain .sthd{gap:10px}.strain:not(.rmopen) .sthd::after{content:"Tap to read";font-size:11px;opacity:.55;margin-left:auto;padding-left:8px}
/* Achievements: a trophy wall */
.achl{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px}
.achr{display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 10px!important;border-radius:16px!important;background:radial-gradient(circle at 50% 0%,rgba(85,214,232,.16),rgba(10,20,34,.92) 65%)!important}
.achr .achic{transform:scale(1.25);margin:6px 0 4px}.achr .achtx{width:100%}.achr .achrw{align-items:center!important;max-width:none!important;font-size:11px;opacity:.9;flex-direction:row!important;flex-wrap:wrap;justify-content:center}
.achr.ready{background:radial-gradient(circle at 50% 0%,rgba(255,199,106,.28),rgba(20,14,6,.92) 65%)!important}
/* Quests: first-day goals as tiles */
.card.d1 .vpm{display:inline-flex;flex-direction:column;justify-content:space-between;width:calc(50% - 4px);min-height:70px;margin:0 4px 8px 0;padding:10px;border-radius:12px;border:1px solid rgba(255,199,106,.25);background:linear-gradient(160deg,rgba(40,30,10,.55),rgba(10,14,22,.9));vertical-align:top}
.card.d1 .vpm:nth-of-type(2n){margin-right:0}.card.d1 .vpm b{font-size:13px;line-height:1.25}
.card.d1 .vpm>span{align-self:flex-end;width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,199,106,.45);display:grid;place-items:center;font-size:13px;color:#0a1a0a}
.card.d1 .vpm.done{border-color:rgba(93,255,138,.55);background:linear-gradient(160deg,rgba(20,60,30,.6),rgba(10,14,22,.9))}.card.d1 .vpm.done>span{background:#5dff8a;border-color:#5dff8a}`; document.head.appendChild(st); })();
/* the Premium track needs the number of each tier as data-n (the button's own text is hidden under the gem) */
setInterval(() => { try { document.querySelectorAll(".prprog button:not([data-n])").forEach(b => b.setAttribute("data-n", (b.textContent || "").trim())); } catch (e) {} }, 400);
