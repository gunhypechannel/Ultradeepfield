/* v1280 the Transfer screen rebuilt to fit one screen (owner: "The whole thing needs to be fixed and simplified, way too much scrolling up
   and scrolling down, it's so complicated and not innovative"). Your worlds are one sideways strip instead of a tall list; the move is
   a route (From ⇄ To), three resource tiles in one row, the ships as a tile grid, and ONE editor bar for whichever tile you tap
   (slider, exact number, 0 / ¼ / ½ / All). The summary and Send stay pinned at the bottom. Same rules and same sending as before. */
const TR_SEL = () => (logiSt().lgSel || null);
function trShipName(k) { try { return unitName(k); } catch (e) { return SH[k] ? SH[k].n : k; } }
logiBody = function (mine, fromRow) {
  const st = logiSt(); if (!st.lf && typeof sub !== "undefined" && sub.base) st.lf = sub.base; /* v1281 start from the world you are looking at */
  const L = logiPlan(mine, st), ids = mine.map(p => [p.kind === "home" ? "home" : p.id, p]);
  const opt = (sel, skip) => ids.filter(([id]) => id !== skip).map(([id, p]) => `<option value="${esc(id)}"${id === sel ? " selected" : ""}>${esc(p.name)}${p.kind === "home" ? " ⌂" : ""}</option>`).join("");
  const route = fromRow != null ? `<div class="trroute">${fromRow}</div>` : `<div class="trroute"><label><small>From</small><select class="minput" data-trsel="from">${opt(L.from)}</select></label><button class="trswap" data-act="logiSwap" aria-label="Swap from and to">⇄</button><label><small>To</small><select class="minput" data-trsel="to">${opt(L.to)}</select></label></div>`;
  let sel = st.lgSel; if (!sel || (sel.t === "s" && !(L.avail[sel.k] > 0))) sel = st.lgSel = { t: "r", k: "m" };
  const res = ["m", "c", "g"].map(r => { const on = sel.t === "r" && sel.k === r, p = L.src[r] ? Math.round(L.want[r] / L.src[r] * 100) : 0; return `<button class="trtile trres r-${r}${on ? " on" : ""}${L.want[r] ? " has" : ""}" data-act="trFocus" data-t="r" data-k="${r}" style="--f:${p}%"><span class="tric">${RI[r]}</span><b>${fmt(L.want[r])}</b><small>of ${fmt(L.src[r])}</small></button>`; }).join("");
  const modes = [["cargo", "Cargo ships", "fly back"], ["pick", "Choose ships", "they stay"], ["all", "All ships", "they stay"]].map(([v, t, s]) => `<button class="${L.mode === v ? "on" : ""}" data-act="logiMode" data-v="${v}"><b>${t}</b><small>${s}</small></button>`).join("");
  const ks = Object.keys(L.avail).filter(k => L.avail[k] > 0);
  const ships = ks.map(k => { const n = (L.n || {})[k] || 0, on = sel.t === "s" && sel.k === k; return `<button class="trtile trship${on ? " on" : ""}${n ? " has" : ""}" data-act="trFocus" data-t="s" data-k="${k}" style="--f:${Math.round(n / L.avail[k] * 100)}%"><canvas data-u="${k}"></canvas><b>${fmt(n)}<small>/${fmt(L.avail[k])}</small></b><span>${esc(trShipName(k))}</span></button>`; }).join("");
  /* the one editor: whatever tile is chosen */
  let ed = ""; { const isR = sel.t === "r", k = sel.k, max = isR ? Math.floor(L.src[k] || 0) : (L.avail[k] || 0), val = isR ? (L.want[k] || 0) : ((L.n || {})[k] || 0), nm = isR ? RES_N[k] : trShipName(k);
    const lockShip = !isR && L.mode !== "pick";
    ed = `<div class="tred"><div class="tredh"><span>${isR ? RI[k] : ""}<b>${esc(nm)}</b></span><small>${lockShip ? (L.mode === "cargo" ? "Picked for the cargo · tap a quick amount to choose ships yourself" : "Every ship goes") : `${fmt(val)} of ${fmt(max)}`}</small></div>
      <div class="tredr"><input class="pkrange" type="range" min="0" max="${max}" step="1" value="${val}" data-lg="${sel.t}:${k}" style="--p:${max ? Math.round(val / max * 100) : 0}%" aria-label="${esc(nm)} amount" ${max ? "" : "disabled"}><input class="minput lgnum" type="number" inputmode="numeric" min="0" max="${max}" value="${val}" data-lgn="${sel.t}:${k}" aria-label="Exact amount"></div>
      <div class="tredq">${[[0, "None"], [25, "¼"], [50, "½"], [100, "All"]].map(([p, t]) => `<button data-act="trQ" data-p="${p}">${t}</button>`).join("")}</div></div>`; }
  const pre = typeof lgPreHTML === "function" ? lgPreHTML(L.avail) : "";
  const why = L.msg ? `<p class="trmsg">${esc(L.msg)}</p>` : L.capped ? `<p class="trmsg">Limited to the cargo space of the ships at ${esc(L.fp.name)}.</p>` : "";
  return `<div class="trbox">${route}<div class="trres3">${res}</div><div class="segc trmode">${modes}</div>${ks.length ? `<div class="trships">${ships}</div>` : '<p class="note">No ships at this world.</p>'}${pre}${why}
    <div class="trgo">${ed}<div class="trgo2"><div class="trsum"><span>📦 ${fmt(total(L.want))}<small>/${fmt(L.cap)}</small></span><span>⏱ ${L.tt ? ftime(L.tt) : "–"}</span><span>⛽ ${fmt(L.fuel)}</span></div><button class="btn amber" data-act="logiSend" ${L.ok && canPlay() ? "" : "disabled"}>Send ➜ ${esc(L.tp.name)}</button></div></div></div>`; };
logisticsPanel = function (mine) { return `<div class="card logi trcard"><b class="trttl">Move resources &amp; ships</b>${logiBody(mine)}</div>`; };
/* your worlds: one sideways strip */
{ const s0 = shPlanets; shPlanets = function () { const mine = myPlanets().slice().sort((a, b) => (a.kind === "home" ? -1 : 0) - (b.kind === "home" ? -1 : 0)), cur = sub.base || "home";
    if (mine.length < 2) return s0.apply(this, arguments);
    return `<div class="hd"><div><div class="chapter">Your empire · ${mine.length} / ${worldCap()} worlds</div><h2>Your planets</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="trworlds">${mine.map(p => { const id = p.kind === "home" ? "home" : p.id, hm = p.kind === "home", s = hm ? S.res : colStock(p), sk = pxOf(p), here = cur === id;
      return `<button class="trw${here ? " here" : ""}" data-act="baseSel" data-id="${id}" style="--pc:${sk ? sk.glow : "#5fd8ff"}"><canvas data-p="${p.id}"></canvas><b>${esc(p.name)}${hm ? " ⌂" : ""}</b><small>${fmt(s.m)} · ${fmt(s.c)} · ${fmt(s.g)}</small><i>${here ? "Here" : "Go"}</i></button>`; }).join("")}<button class="trw trskin" data-act="skin" data-id="${cur === "home" ? (homePlanet() || {}).id || "" : cur}"><span>◆</span><b>Skin</b><small>this planet</small></button></div>
    ${logisticsPanel(mine)}`; }; }
setTimeout(() => { const f0 = ACT.logiFrom, w0 = ACT.logiSwap; Object.assign(ACT, {
  logiFrom: d => { const s = logiSt(); if (s.lf !== d.id) { s.lsn = {}; s.lrn = {}; s.lgSel = null; } if (d.id === s.lt) s.lt = s.lf; f0(d); },
  logiSwap: () => { const s = logiSt(); s.lsn = {}; s.lrn = {}; s.lgSel = null; w0(); },
  logiTo: d => { const s = logiSt(); if (d.id === s.lf) { s.lf = s.lt; s.lt = d.id; s.lsn = {}; s.lrn = {}; s.lgSel = null; logiRedraw(); return; } s.lt = d.id; logiRedraw(); }, /* v1281 every world is in To; picking the From world swaps them */
  trFocus: d => { const s = logiSt(); s.lgSel = { t: d.t, k: d.k }; logiRedraw(); },
  trQ: d => { const s = logiSt(), sel = s.lgSel || { t: "r", k: "m" }, p = +d.p || 0; if (sel.t === "r") { ACT.logiPct({ r: sel.k, p }); return; } if (s.lmode !== "pick") { const L = logiPlan(myPlanets(), s); s.lsn = Object.assign({}, L.n || {}); s.ls = {}; s.lmode = "pick"; } ACT.logiShip({ k: sel.k, p }); } }); }, 0);
document.addEventListener("change", e => { const el = e.target; if (!el || !el.dataset || !el.dataset.trsel) return; if (el.dataset.trsel === "from") ACT.logiFrom({ id: el.value }); else ACT.logiTo({ id: el.value }); });
/* typing or sliding a ship count while cargo or all ships are chosen switches to choosing ships, keeping the current line-up */
document.addEventListener("input", e => { const el = e.target; if (!el || !el.dataset) return; const a = el.dataset.lg || el.dataset.lgn; if (!a || a[0] !== "s") return; const s = logiSt(); if (s.lmode !== "pick") { const L = logiPlan(myPlanets(), s); s.lsn = Object.assign({}, L.n || {}, s.lsn || {}); s.ls = {}; s.lmode = "pick"; const k = a.slice(2); s.lsn[k] = Math.max(0, Math.floor(+el.value || 0)); } }, true);
document.addEventListener("input", e => { const el = e.target; if (!el || !el.dataset || !el.dataset.lg) return; const tile = document.querySelector(".trtile.on"); if (tile) { const b = tile.querySelector("b"); const mx = +el.max || 1; tile.style.setProperty("--f", Math.round(+el.value / mx * 100) + "%"); if (b) { const sm = b.querySelector("small"); b.innerHTML = fmt(+el.value) + (sm ? `<small>${sm.textContent}</small>` : ""); } } const h = document.querySelector(".tredh small"); if (h && el.max) h.textContent = `${fmt(+el.value)} of ${fmt(+el.max)}`; });
(() => { const st = document.createElement("style"); st.textContent = `
.trworlds{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin:0 0 6px;scrollbar-width:none;scroll-snap-type:x proximity}.trworlds::-webkit-scrollbar{display:none}
.trw{flex:none;width:104px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 6px;border-radius:14px;border:1px solid color-mix(in srgb,var(--pc) 35%,transparent);background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--pc) 18%,transparent),rgba(8,14,24,.9) 70%);color:#e8f2ff;scroll-snap-align:start;position:relative}
.trw.here{border-color:var(--pc);box-shadow:0 0 12px color-mix(in srgb,var(--pc) 40%,transparent)}.trw canvas{width:54px;height:54px}.trw b{font:700 12px var(--f-display,system-ui);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.trw small{font-size:10px;opacity:.7;white-space:nowrap}
.trw i{position:absolute;top:5px;right:6px;font-style:normal;font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--pc)}.trskin span{width:54px;height:54px;display:grid;place-items:center;font-size:26px;color:#c9a6ff}
.trcard{padding:12px!important}.trttl{display:block;font:700 13px var(--f-display,system-ui);letter-spacing:.1em;text-transform:uppercase;color:#9fe8ff;margin-bottom:8px}
.trbox{display:flex;flex-direction:column;gap:10px}
.trroute{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:end}.trroute label{display:flex;flex-direction:column;gap:3px;min-width:0}.trroute small{font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.65}.trroute select{width:100%;min-width:0;font:600 14px var(--f-display,system-ui)}
.trswap{width:40px;height:40px;border-radius:50%;border:1px solid rgba(95,240,255,.4);background:rgba(10,30,44,.8);color:#5ff0ff;font-size:18px}
.trres3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.trtile{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;border:1px solid rgba(120,170,220,.22);background:rgba(8,14,24,.85);color:#e8f2ff;min-width:0}
.trtile::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:var(--f,0%);background:#5ff0ff;box-shadow:0 0 6px #5ff0ff}
.trtile.on{border-color:#5ff0ff;box-shadow:0 0 0 1px #5ff0ff inset,0 0 12px rgba(95,240,255,.3)}.trtile.has{background:linear-gradient(180deg,rgba(20,60,80,.55),rgba(8,14,24,.9))}
.trres .tric{width:26px;height:26px;display:grid;place-items:center}.trres .tric>*{width:100%;height:100%}.trtile b{font:700 16px var(--f-display,system-ui)}.trtile small{font-size:10px;opacity:.65;font-weight:400}
.trmode{display:grid!important;grid-template-columns:repeat(3,1fr)}.trmode button{display:flex;flex-direction:column;align-items:center;gap:0;padding:6px 4px!important;line-height:1.15}.trmode b{font-size:12px}.trmode small{font-size:10px;opacity:.65}
.trships{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}.trship canvas{width:52px;height:34px}.trship b{font-size:14px}.trship span{font-size:10px;line-height:1.15;opacity:.8;text-align:center;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.tred{padding:10px;border-radius:12px;border:1px solid rgba(95,240,255,.35);background:linear-gradient(180deg,rgba(14,40,58,.75),rgba(8,14,24,.92))}.tredh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.tredh span{display:flex;align-items:center;gap:6px}.tredh span>svg,.tredh span>img{width:18px;height:18px}.tredh small{font-size:12px;color:#9fe8ff;text-align:right}
.tredr{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:10px;align-items:center;margin:4px 0}.tredr .lgnum{width:100%;text-align:right;padding:6px 8px}
.tredq{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.tredq button{padding:6px 0;border-radius:8px;border:1px solid rgba(95,240,255,.3);background:rgba(10,24,36,.8);color:#cfefff;font:600 13px var(--f-display,system-ui)}
.trmsg{margin:0;font-size:12px;color:var(--amber)}.sheet:has(.sbk) .trgo{--trb:calc(46px + env(safe-area-inset-bottom,0px))}
.trgo{position:sticky;bottom:var(--trb,0px);z-index:3;display:flex;flex-direction:column;gap:8px;padding:8px;margin:0 -4px -4px;border-radius:12px;background:rgba(6,12,22,.96);border:1px solid rgba(255,199,106,.3);box-shadow:0 -6px 16px rgba(0,0,0,.4)}
.trgo2{display:flex;align-items:center;gap:10px;justify-content:space-between}.trgo .tred{padding:8px}
.trsum{display:flex;gap:10px;flex-wrap:wrap;font-size:13px}.trsum small{opacity:.6}.trgo .btn{flex:none;max-width:52%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`; document.head.appendChild(st); })();
