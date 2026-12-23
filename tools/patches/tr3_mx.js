/* v1293 Transfer and Deploy on Your planets (owner: "there should be a deploy or transfer button, the transfer auto brings ships back
   and you pick ships and resources and speed and then the deploy they just stay and again you pick the ships resources and how fast
   they fly, it should be clean and it should be elegant" / "add a max button for each ship and resources to simplify it").
   Every world in the list gets ⇄ Transfer and ⬇ Deploy. Each opens one clean screen for that world: Transfer (ships deliver and fly
   back) or Deploy (ships and cargo stay), From any of your other worlds, every resource and every ship with its own MAX, Max all /
   Clear, speed 100–10 % with its flight time and gas, and one pinned Send. It runs on the game's Fleet orders planner (foPlan / foSend:
   real cargo space, fuel, fleet slots, return or stay), so nothing about sending changes. MAX on a resource takes all of it and adds
   cargo ships to carry it (or trims to what the world's ships can carry). Send all home, Supply colonies, Skin and the detailed editor
   (tap a world's name) stay as they were. */
const mxSt = () => sub.fo || (sub.fo = { mode: "dep", ships: {}, res: {} });
const mxNm = p => (p && (p.name || (p.kind === "home" ? S.homeName : ""))) || "–";
function mxOpen(to, mode) { if (!sheet) return; const st = mxSt(), mine = trMine(), cur = sub.base || "home", cols = mine.filter(p => p.kind !== "home");
  let from = to === "home" ? (cur !== "home" ? cur : (cols[0] && cols[0].id)) : (cur !== to ? cur : "home");
  if (!mine.some(p => trIdOf(p) === from) || from === to) from = to === "home" ? (cols[0] && cols[0].id) : "home";
  if (st.to !== to || st.from !== from) { st.ships = {}; st.res = {}; } st.from = from; st.to = to; st.mode = mode === "xfer" ? "xfer" : "dep";
  sheet.trv = "mx"; renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; }
/* MAX on a resource: everything there (gas less the fuel), then cargo ships are added to carry it, or the load is trimmed to fit */
function mxFitAuto() { const P = foPlan(); if (P && P.load > P.cap) ACT.foFit(); }
function mxMaxRes(r) { const P = foPlan(); if (!P) return; P.st.res[r] = Math.floor(P.src[r] || 0); mxFitAuto(); }
function mxSumHTML(P) { const T = now(), x = P.st.mode === "xfer", over = P.ships && P.load > P.cap, canFit = over && P.cargoK.some(k => (P.avail[k] || 0) > (P.n[k] || 0));
  const msg = P.msg && P.tp ? `<p class="mxmsg">${esc(P.msg)}${over ? ` <button class="mxfit" data-act="mxFit">${canFit ? "＋ Add cargo ships" : "Trim to fit"}</button>` : ""}</p>` : "";
  return `${msg}<div class="mxsum"><span><i>📦</i><b>${fmt(P.load)}</b><small>/ ${fmt(P.cap)}</small></span><span><i>🚀</i><b>${fmt(P.ships)}</b></span><span><i>⏱</i><b>${P.tt ? ftime(P.tt) : "–"}</b>${P.tt ? `<small>${x ? "each way" : "arrives " + atClock(T + P.tt)}</small>` : ""}</span><span><i>⛽</i><b>${fmt(P.fuel)}</b></span></div>`; }
function mxHTML() { const P = foPlan(); if (!P || !P.tp) return `<div class="hd"><div><div class="chapter"><button class="tqback" data-act="trView" data-v="">‹ All worlds</button></div><h2>Your planets</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div><p class="note">${esc((P && P.msg) || "")}</p>`;
  const st = P.st, x = st.mode === "xfer", tn = mxNm(P.tp), fn = mxNm(P.fp), sk = pxOf(P.tp);
  const from = P.worlds.filter(p => P.idOf(p) !== st.to).map(p => { const id = P.idOf(p), on = id === st.from, n = trNum(p.kind === "home" ? homeShipsAvail() : cleanShips(p.garrison || {}));
    return `<button class="mxw${on ? " on" : ""}" data-act="mxFrom" data-id="${esc(id)}"><canvas data-p="${p.id}"></canvas><b>${esc(mxNm(p))}${p.kind === "home" ? " ⌂" : ""}</b><small>🚀 ${fmt(n)}</small></button>`; }).join("");
  const resRow = r => { const max = Math.floor(P.src[r] || 0), v = P.want[r] || 0;
    return `<div class="mxrow r-${r}${v ? " has" : ""}" style="--f:${max ? Math.round(v / max * 100) : 0}%"><span class="mxic">${RI[r]}</span><span class="mxnm"><b>${RES_N[r]}</b><small>${fmt(max)} at ${esc(fn)}</small></span><input class="minput" type="number" inputmode="numeric" min="0" max="${max}" step="1" data-fo="r:${r}" value="${v || ""}" placeholder="0" aria-label="${RES_N[r]} to send"><button class="mxmax" data-act="mxMax" data-k="r:${r}" ${max ? "" : "disabled"}>MAX</button></div>`; };
  const ks = Object.keys(P.avail).filter(k => P.avail[k] > 0 && SH[k]).sort((a, b) => (SH[b].cargo >= 1000) - (SH[a].cargo >= 1000) || P.avail[b] - P.avail[a]);
  const shipRow = k => { const max = P.avail[k], v = P.n[k] || 0, cg = SH[k].cargo >= 1000 && k !== "ark";
    return `<div class="mxrow mxs${v ? " has" : ""}" style="--f:${Math.round(v / max * 100)}%"><canvas class="mxic" data-u="${k}"></canvas><span class="mxnm"><b>${esc(trShipName(k))}</b><small>${fmt(max)} here</small></span><input class="minput" type="number" inputmode="numeric" min="0" max="${max}" step="1" data-fo="s:${k}" value="${v || ""}" placeholder="0" aria-label="${esc(trShipName(k))} to send"><button class="mxmax" data-act="mxMax" data-k="s:${k}">MAX</button></div>`; };
  const speeds = [100, 75, 50, 25, 10].map(v => { const tt = P.ships ? travelMs(P.fp, P.tp, P.n, S.r, v) : 0, fu = P.ships ? fuelFor(P.fp, P.tp, P.n, v) : 0;
    return `<button class="${v === P.spd ? "on" : ""}" data-act="mxSpd" data-v="${v}"><b>${v}%</b><small>${P.ships ? `${ftime(tt)} · ⛽${fmt(fu)}` : "–"}</small></button>`; }).join("");
  return `<div class="hd"><div><div class="chapter"><button class="tqback" data-act="trView" data-v="">‹ All worlds</button>${x ? "Transfer to" : "Deploy to"}</div><h2>${esc(tn)}${P.tp.kind === "home" ? " ⌂" : ""}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="mxwrap"><div class="mxbox" style="--pc:${sk ? sk.glow : "#5fd8ff"}"><div class="mxl">
    <div class="mxa">
      <div class="mxmode"><button class="${x ? "on" : ""}" data-act="mxMode" data-v="xfer"><b>⇄ Transfer</b><small>ships deliver and fly back</small></button><button class="${x ? "" : "on"}" data-act="mxMode" data-v="dep"><b>⬇ Deploy</b><small>ships and cargo stay at ${esc(tn)}</small></button></div>
      <div class="mxsec"><div class="mxh"><b>From</b></div><div class="mxfrom">${from}</div></div>
      <div class="mxsec"><div class="mxh"><b>Resources</b><span><button data-act="mxMaxR">Max all</button><button data-act="mxClearR">Clear</button></span></div>${["m", "c", "g"].map(resRow).join("")}</div>
    </div>
    <div class="mxsec mxsp"><div class="mxh"><b>Speed</b><small>slower burns less gas</small></div><div class="mxspd">${speeds}</div></div></div>
    <div class="mxsec mxb"><div class="mxh"><b>Ships</b><span><button data-act="mxAll" ${ks.length ? "" : "disabled"}>Max all</button><button data-act="mxNone">Clear</button></span></div>${ks.length ? `<div class="mxships">${ks.map(shipRow).join("")}</div>` : `<p class="note">No ships at ${esc(fn)}.</p>`}</div>
    <div class="trgo mxfoot"><div id="mxsum">${mxSumHTML(P)}</div><button class="btn amber" id="mxgo" data-act="mxGo" ${P.ok && canPlay() ? "" : "disabled"}>${x ? "⇄ Transfer" : "⬇ Deploy"} ➜ ${esc(tn)}</button></div>
  </div></div>`; }
{ const s2 = shPlanets; shPlanets = function () { if (sheet && sheet.type === "planets" && sheet.trv === "mx" && trMine().length > 1) return mxHTML(); return s2.apply(this, arguments); }; }
const mxRe = () => { if (sheet && sheet.type === "planets" && sheet.trv === "mx") renderSheet(); };
setTimeout(() => { const A = ACT; Object.assign(ACT, {
  trXfer: d => mxOpen(d.id, "xfer"), trDep: d => mxOpen(d.id, "dep"),
  mxMode: d => { mxSt().mode = d.v === "xfer" ? "xfer" : "dep"; mxRe(); },
  mxFrom: d => { const st = mxSt(); if (st.from !== d.id) { st.ships = {}; st.res = {}; } st.from = d.id; mxRe(); },
  mxMax: d => { foBlur(); const [kd, key] = String(d.k).split(":"); if (kd === "r") mxMaxRes(key); else { const P = foPlan(); if (P) P.st.ships[key] = P.avail[key] || 0; } mxRe(); },
  mxMaxR: () => { foBlur(); const P = foPlan(); if (!P) return; for (const r of ["m", "c", "g"]) P.st.res[r] = Math.floor(P.src[r] || 0); mxFitAuto(); mxRe(); },
  mxClearR: () => { foBlur(); mxSt().res = {}; mxRe(); },
  mxAll: () => { A.foAll(); mxRe(); }, mxNone: () => { A.foNone(); mxRe(); },
  mxSpd: d => { foBlur(); mxSt().spd = +d.v || 100; mxRe(); },
  mxFit: () => { A.foFit(); mxRe(); },
  mxGo: () => { const n0 = (S.fleets || []).length; A.foSend(); if ((S.fleets || []).length > n0 && sheet && sheet.type === "planets") { sheet.trv = ""; renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; } else mxRe(); } }); }, 0);
/* typing a number: the summary, Send and the row's bar follow without a redraw (the box keeps focus) */
document.addEventListener("input", e => { const el = e.target; if (!el || !el.matches || !el.matches(".mxbox [data-fo]")) return; setTimeout(() => { const P = foPlan(); if (!P) return; const s = $("#mxsum"), b = $("#mxgo"); if (s) s.innerHTML = mxSumHTML(P); if (b) b.disabled = !(P.ok && canPlay());
  const row = el.closest(".mxrow"); if (row) { const mx = +el.max || 1; row.style.setProperty("--f", Math.round(Math.min(+el.value || 0, mx) / mx * 100) + "%"); row.classList.toggle("has", +el.value > 0); } }, 0); });
document.addEventListener("change", e => { const el = e.target; if (el && el.matches && el.matches(".mxbox [data-fo]")) setTimeout(mxRe, 0); });
(() => { const st = document.createElement("style"); st.textContent = `
.tqw .tqb.xf{border-color:rgba(95,240,255,.45);background:rgba(10,34,46,.8);color:#aef3ff}.tqw .tqb.dp{border-color:rgba(255,199,106,.45);background:rgba(40,28,10,.75);color:#ffd690}
.mxwrap{container:mxbox/inline-size}.mxbox{display:flex;flex-direction:column;gap:10px}
.mxa{display:flex;flex-direction:column;gap:10px;min-width:0}.mxl{display:contents}.mxa{order:0}.mxb{order:1}.mxsp{order:2}.mxfoot{order:3}
.mxmode{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mxmode button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px;border-radius:14px;border:1px solid rgba(120,170,220,.25);background:rgba(8,14,24,.85);color:#cfe3f5;text-align:left;min-width:0}
.mxmode button b{font:700 15px var(--f-display,system-ui);letter-spacing:.02em}.mxmode button small{font-size:11px;opacity:.7;line-height:1.2}
.mxmode button.on{border-color:#5ff0ff;color:#fff;background:linear-gradient(180deg,rgba(18,64,84,.8),rgba(8,20,32,.92));box-shadow:0 0 0 1px #5ff0ff inset,0 0 14px rgba(95,240,255,.25)}
.mxmode button:nth-child(2).on{border-color:#ffc76a;background:linear-gradient(180deg,rgba(70,48,14,.75),rgba(14,12,10,.92));box-shadow:0 0 0 1px #ffc76a inset,0 0 14px rgba(255,199,106,.22)}
.mxsec{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:14px;border:1px solid rgba(120,170,220,.16);background:rgba(6,11,20,.7)}
.mxh{display:flex;align-items:center;justify-content:space-between;gap:8px}.mxh>b{font:700 12px var(--f-display,system-ui);letter-spacing:.14em;text-transform:uppercase;color:#9fe8ff}.mxh>small{font-size:11px;opacity:.6}
.mxh span{display:flex;gap:6px}.mxh span button{padding:4px 10px;border-radius:8px;border:1px solid rgba(95,240,255,.35);background:rgba(10,24,36,.8);color:#cfefff;font:600 11px var(--f-display,system-ui)}
.mxfrom{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.mxfrom::-webkit-scrollbar{display:none}
.mxw{flex:none;display:grid;grid-template-columns:28px auto;grid-template-rows:auto auto;column-gap:6px;align-items:center;padding:5px 10px 5px 6px;border-radius:12px;border:1px solid rgba(120,170,220,.22);background:rgba(8,14,24,.85);color:#cfe3f5;text-align:left}
.mxw canvas{grid-row:1/3;width:28px;height:28px}.mxw b{font:600 12px var(--f-display,system-ui);white-space:nowrap}.mxw small{font-size:10px;opacity:.65}
.mxw.on{border-color:#5ff0ff;color:#fff;box-shadow:0 0 0 1px #5ff0ff inset}
.mxrow{position:relative;overflow:hidden;display:grid;grid-template-columns:34px minmax(0,1fr) minmax(84px,120px) auto;gap:8px;align-items:center;padding:5px 6px 5px 6px;border-radius:11px;border:1px solid rgba(120,170,220,.16);background:rgba(10,16,28,.85)}
.mxrow::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:var(--f,0%);background:#5ff0ff;box-shadow:0 0 6px #5ff0ff;transition:width .25s}
.mxrow.has{border-color:rgba(95,240,255,.4);background:linear-gradient(90deg,rgba(16,52,70,.55),rgba(10,16,28,.9) 60%)}
.mxic{width:30px;height:30px;display:grid;place-items:center}.mxic>*{width:26px;height:26px}canvas.mxic{width:34px;height:34px}
.mxnm{display:flex;flex-direction:column;min-width:0}.mxnm b{font:600 13px var(--f-display,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mxnm small{font-size:10px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mxrow input{width:100%;min-width:0;text-align:right;padding:6px 8px;font:600 14px var(--f-display,system-ui)}
.mxmax{padding:7px 10px;border-radius:9px;border:1px solid rgba(255,199,106,.55);background:linear-gradient(180deg,rgba(80,56,16,.7),rgba(30,20,8,.9));color:#ffd690;font:700 11px var(--f-display,system-ui);letter-spacing:.08em}.mxmax:disabled{opacity:.35}
.mxships{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:5px}
.mxspd{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.mxspd button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px;border-radius:9px;border:1px solid rgba(120,170,220,.22);background:rgba(8,14,24,.85);color:#cfe3f5;min-width:0}
.mxspd b{font:700 13px var(--f-display,system-ui)}.mxspd small{font-size:9px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.mxspd button.on{border-color:#5ff0ff;color:#fff;box-shadow:0 0 0 1px #5ff0ff inset;background:rgba(14,48,64,.8)}
.mxfoot{flex-direction:column;gap:6px}.mxfoot .btn{max-width:none;width:100%}
.mxsum{display:grid;grid-template-columns:1.3fr .8fr 1.3fr .9fr;gap:6px}.mxsum span{display:flex;align-items:baseline;justify-content:center;gap:4px;line-height:1.15;min-width:0;flex-wrap:wrap}.mxsum i{font-style:normal;font-size:12px}.mxsum b{font:700 13px var(--f-display,system-ui);white-space:nowrap}.mxsum small{font-size:9px;opacity:.6;white-space:nowrap}
.mxmsg{margin:0;font-size:12px;color:var(--amber);display:flex;align-items:center;gap:8px;flex-wrap:wrap}.mxfit{padding:4px 10px;border-radius:8px;border:1px solid rgba(255,199,106,.6);background:rgba(40,28,10,.85);color:#ffd690;font:600 11px var(--f-display,system-ui)}
@container mxbox (min-width:600px){.mxbox{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}.mxl{display:flex;flex-direction:column;gap:inherit;grid-column:1;grid-row:1;min-width:0}.mxb{grid-column:2;grid-row:1}.mxfoot{grid-column:1/-1;grid-row:2;position:sticky;bottom:var(--trb,0px)}.mxships{grid-template-columns:1fr}.mxfoot{flex-direction:row;align-items:center}.mxfoot #mxsum{flex:1;min-width:0}.mxfoot .btn{width:auto;flex:0 0 42%}}
@media (max-height:700px){.mxbox{gap:6px}.mxa{gap:6px}.mxmode button{padding:6px 10px}.mxmode button small{font-size:10px}.mxsec{padding:6px 8px;gap:4px}.mxrow{padding:2px 6px}.mxrow input{padding:3px 8px}.mxmax{padding:4px 9px}.mxic,canvas.mxic{width:26px;height:26px}.mxw{padding:3px 8px 3px 5px}.mxw canvas{width:22px;height:22px}.mxspd button{padding:3px 2px}.mxfoot{padding:5px 8px;gap:4px}}
#app #sheetwrap .sheet:has(.mxbox),#app #sheetwrap .sheet:has(.tqbar),#app #sheetwrap .sheet:has(.tqbox),#app #sheetwrap .sheet:has(.trcard){background:linear-gradient(180deg,#0a1424,#060b16 40%)!important;backdrop-filter:none!important}`; document.head.appendChild(st); })();
