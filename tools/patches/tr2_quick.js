/* v1286 one-tap transfers (owner: "i want to be able to deploy cargos to each planet easily and then be able to send them all back to
   home planet easily ... lots of scrolling up and down, i want simple"). Your planets is now one compact row per world with "➜ Home"
   and "Supply" on each colony, and two buttons over the list: "Send all home" and "Supply colonies". Each opens a short summary of
   what goes, which ships carry it and what stays behind, then sends one fleet per colony through the same planner and launch as the
   Send button (logiPlan + sendFleet: real cargo space, fuel, fleet slots). Tapping a row opens the v1280 editor for that world, so
   every exact move (any From/To, amounts, sliders, ¼/½/All, chosen ships, formations) is still there. */
const trMine = () => myPlanets().slice().sort((a, b) => (a.kind === "home" ? -1 : 0) - (b.kind === "home" ? -1 : 0));
const trIdOf = p => p.kind === "home" ? "home" : p.id;
const trStockOf = p => p.kind === "home" ? S.res : colStock(p);
const trShipsOf = p => p.kind === "home" ? homeShipsAvail() : cleanShips(p.garrison || {});
const trNum = o => Object.values(o || {}).reduce((a, b) => a + (b || 0), 0);
/* cargo already flying to a world (so "top up" does not send it twice) */
function trInbound(p) { const o = { m: 0, c: 0, g: 0, n: 0 }; for (const f of S.fleets || []) if (f.mission === "transfer" && f.pid === p.id && f.phase === "out" && f.cargo) { o.n++; for (const r of ["m", "c", "g"]) o[r] += f.cargo[r] || 0; } return o; }
function trShipsTxt(n) { const e = Object.entries(n || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]); if (!e.length) return "no ships"; return e.slice(0, 2).map(([k, v]) => `${fmt(v)} ${trShipName(k)}`).join(" · ") + (e.length > 2 ? ` +${e.length - 2} more` : ""); }
/* one plan through the game's own planner; mode: cargo (cargo ships fly back), stay (cargo ships stay there), all (every ship moves) */
function trPlanOne(mine, from, to, mode, amt) {
  const st = { lf: from, lt: to, lmode: mode === "all" ? "all" : "cargo", lr: { m: 0, c: 0, g: 0 }, ls: {}, lsn: {}, lrn: { m: amt.m || 0, c: amt.c || 0, g: amt.g || 0 } };
  let L = logiPlan(mine, st);
  if (mode === "stay" && L.ships) { const st2 = { lf: from, lt: to, lmode: "pick", lr: { m: 0, c: 0, g: 0 }, ls: {}, lsn: Object.assign({}, L.n), lrn: Object.assign({}, L.want) }; L = logiPlan(mine, st2); }
  return L;
}
function trWhy(L) { if (!L) return "No free fleet slot"; if (!L.ships) return total(L.want) || L.mode !== "cargo" ? (trNum(L.avail) ? `No cargo ships at ${L.fp.name}` : `No ships at ${L.fp.name}`) : "Nothing to carry"; if (L.src.g < L.fuel) return `Needs ${fmt(L.fuel)} gas for fuel`; return L.msg || "Nothing to send"; }
/* runs the jobs in order. dry: works out exactly what each send would take (home ships and resources are used up as it goes, then put
   back); live: launches each one the way logiSend does */
function trBatch(jobs, dry) {
  const mine = trMine(); let free = maxFleets() - fleetsUsed(); const out = [];
  const keep = dry ? { res: Object.assign({}, S.res), ships: Object.assign({}, S.ships) } : null;
  try {
    for (const j of jobs) {
      if (free <= 0) { out.push({ j, L: null, why: "No free fleet slot" }); continue; }
      const L = trPlanOne(mine, j.from, j.to, j.mode, j.amt);
      if (!L.ok) { out.push({ j, L, why: trWhy(L) }); continue; }
      if (dry) { if (L.fp.kind === "home") { for (const k in L.n) S.ships[k] -= L.n[k]; S.res.g -= L.fuel; for (const r of ["m", "c", "g"]) S.res[r] = Math.max(0, S.res[r] - L.want[r]); } free--; out.push({ j, L }); continue; }
      const sh0 = sheet; if (!sheet) sheet = { type: "_logi" }; const kf = sheet.from; sheet.from = L.from; let f;
      try { f = sendFleet(L.tp, L.n, "transfer", { stay: j.mode !== "cargo" }); } finally { if (sheet) sheet.from = kf; if (!sh0) sheet = null; }
      if (!f) { out.push({ j, L, why: "Couldn't launch" }); continue; }
      const src = L.fp.kind === "home" ? S.res : (settle(L.fp), L.fp.st); for (const k of ["m", "c", "g"]) src[k] = Math.max(0, src[k] - L.want[k]); f.cargo = L.want; if (L.fp.kind !== "home") putPlanet(L.fp);
      free--; out.push({ j, L, f });
    }
  } finally { if (keep) { Object.assign(S.res, keep.res); Object.assign(S.ships, keep.ships); } }
  return out;
}
const trRS = o => o || { m: 1, c: 1, g: 1 };
/* the jobs behind each confirm screen */
function trHomeJobs(sh) { const o = sh.trh, rs = trRS(o.rs), x = sh.trx || [], mine = trMine();
  return mine.filter(p => p.kind !== "home" && (!o.ids || o.ids.includes(p.id))).map(p => { const s = colStock(p), amt = {}; for (const r of ["m", "c", "g"]) amt[r] = rs[r] ? Math.floor(s[r] * o.take / 100) : 0; return { from: p.id, to: "home", mode: o.mode, amt, p, off: x.includes(p.id) }; }); }
function trSupJobs(sh) { const o = sh.trs, rs = trRS(o.rs), x = sh.trx || [], mine = trMine(), cols = mine.filter(p => p.kind !== "home" && (!o.ids || o.ids.includes(p.id))), on = cols.filter(p => !x.includes(p.id));
  return cols.map(p => { const amt = {}, s = colStock(p), inb = trInbound(p);
    for (const r of ["m", "c", "g"]) amt[r] = !rs[r] ? 0 : o.kind === "top" ? Math.max(0, Math.floor(o.top - s[r] - inb[r])) : Math.floor(S.res[r] * o.share / 100 / Math.max(1, on.length));
    return { from: "home", to: p.id, mode: o.mode, amt, p, off: x.includes(p.id) }; }); }
/* supply fairly: when the homeworld's cargo ships can't carry the whole plan, every colony's share shrinks by the same factor (instead
   of the first colonies taking every ship and the rest getting nothing) */
function trFair(go) { let r = trBatch(go, true), k = 1; if (!Object.keys(homeShipsAvail()).some(x => SH[x].cargo >= 1000 && x !== "ark")) return { go, r, k };
  const base = go.map(j => j.amt);
  for (let i = 0; i < 12; i++) { const short = r.some(x => x.L && (x.L.capped || (!x.L.ships && total(x.L.want) > 0))); if (!short) break;
    const need = go.reduce((a, j) => a + total(j.amt), 0), got = r.reduce((a, x) => a + (x.why ? 0 : total(x.L.want)), 0); k *= Math.max(.05, Math.min(.95, need ? got / need : 0));
    go = go.map((j, ix) => Object.assign({}, j, { amt: { m: Math.floor(base[ix].m * k), c: Math.floor(base[ix].c * k), g: Math.floor(base[ix].g * k) } })); r = trBatch(go, true); }
  return { go, r, k }; }
function trRun(jobs, dry, fair) { let go = jobs.filter(j => !j.off), r, k = 1;
  if (fair) { const o = trFair(go); go = o.go; k = o.k; r = dry ? o.r : trBatch(go, false); } else r = trBatch(go, dry);
  const by = new Map(r.map(x => [x.j.p.id, x])), out = jobs.map(j => j.off ? { j, off: true } : by.get(j.p.id)); out.k = k; return out; }
const trRes3 = (w, cls) => `<span class="tqres${cls ? " " + cls : ""}">${["m", "c", "g"].map(r => `<span class="r-${r}"><i>${RI[r]}</i>${fmt(w[r] || 0)}</span>`).join("")}</span>`;
const trSeg = (act, cur, list) => `<div class="tqseg">${list.map(([v, t, s]) => `<button class="${String(cur) === String(v) ? "on" : ""}" data-act="${act}" data-v="${v}"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</button>`).join("")}</div>`;
const trRsChips = rs => `<div class="tqrs">${["m", "c", "g"].map(r => `<button class="r-${r}${rs[r] ? " on" : ""}" data-act="trRs" data-r="${r}" aria-pressed="${rs[r] ? "true" : "false"}"><i>${RI[r]}</i>${RES_N[r]}</button>`).join("")}</div>`;
/* a result row: what goes, on which ships, and what stays behind */
function trRowRes(x, home) { const p = x.j.p, nm = esc(p.name);
  if (x.off) return `<div class="tqr off" data-act="trX" data-id="${p.id}"><span class="tqck"></span><b>${nm}</b><small class="tqsub">Skipped · tap to include</small></div>`;
  const L = x.L, go = !x.why, stayRes = {}, stayShips = {};
  if (L && home) { for (const r of ["m", "c", "g"]) stayRes[r] = Math.max(0, Math.floor(L.src[r] - (go ? L.want[r] : 0))); for (const k in L.avail) { const v = L.avail[k] - (go ? (L.n[k] || 0) : 0); if (v > 0) stayShips[k] = v; } }
  const left = home && L ? [total(stayRes) > 0 ? `${fmt(total(stayRes))} resources` : "", trNum(stayShips) ? `${fmt(trNum(stayShips))} ships` : ""].filter(Boolean).join(" · ") : "";
  const full = !home && !go && !total(x.j.amt), sub = go ? `${trShipsTxt(L.n)} · ⏱ ${ftime(L.tt)}${L.capped ? " · holds full" : ""}` : full ? "Already at this level" : x.why;
  return `<div class="tqr${go ? "" : full ? " full" : " no"}" data-act="trX" data-id="${p.id}"><span class="tqck${go ? " on" : ""}"></span><b>${nm}</b>${go ? trRes3(L.want) : ""}<small class="tqsub${go || full ? "" : " tqwarn"}">${esc(sub)}</small>${left ? `<small class="tqleft">Stays: ${left}</small>` : ""}</div>`; }
function trConfirm(sh, home) {
  const o = home ? sh.trh : sh.trs, rs = trRS(o.rs), jobs = home ? trHomeJobs(sh) : trSupJobs(sh), res = trRun(jobs, true, !home), go = res.filter(x => x && !x.off && !x.why);
  const sum = { m: 0, c: 0, g: 0 }; let ships = 0, tt = 0; for (const x of go) { for (const r of ["m", "c", "g"]) sum[r] += x.L.want[r]; ships += x.L.ships; tt = Math.max(tt, x.L.tt); }
  const one = o.ids && o.ids.length === 1 ? (G.byId[o.ids[0]] || {}).name : null, hp = homePlanet() || { name: S.homeName };
  const title = home ? (one ? `Send ${esc(one)} home` : "Send all home") : (one ? `Supply ${esc(one)}` : "Supply colonies");
  const free = maxFleets() - fleetsUsed(), want = jobs.filter(j => !j.off).length;
  let opts = "";
  if (home) opts = trSeg("trHomeMode", o.mode, [["all", "Every ship", "moves home"], ["cargo", "Cargo ships", "fly back"]]) + `<div class="tqopt"><small>Take</small>${trSeg("trTake", o.take, [[100, "All"], [75, "¾"], [50, "½"], [25, "¼"]])}</div>`;
  else { opts = trSeg("trSupKind", o.kind, [["even", "Even split", "share home stock"], ["top", "Top up", "each colony to"]]);
    opts += o.kind === "top" ? `<div class="tqopt tqtopw"><small>Up to</small><input class="minput tqtop" type="number" inputmode="numeric" min="0" value="${o.top}" data-trtop="1" aria-label="Top up each resource to"><div class="tqseg tqpre">${[1e5, 5e5, 1e6, 5e6, 2e7].map(v => `<button class="${o.top === v ? "on" : ""}" data-act="trTop" data-v="${v}">${fmt(v)}</button>`).join("")}</div></div>`
      : `<div class="tqopt"><small>Share</small>${trSeg("trShare", o.share, [[25, "¼"], [50, "½"], [75, "¾"], [100, "All"]])}</div>`;
    opts += trSeg("trSupMode", o.mode, [["cargo", "Cargo ships", "fly back"], ["stay", "Cargo ships", "stay there"]]); }
  const cargoHome = home ? 0 : Object.entries(homeShipsAvail()).filter(([k]) => SH[k] && SH[k].cargo >= 1000 && k !== "ark").reduce((a, [, v]) => a + v, 0);
  const plan = jobs.filter(j => !j.off).reduce((a, j) => a + total(j.amt), 0);
  const note = (res.k < .999 ? `<p class="trmsg">${esc(hp.name)}'s cargo ships carry ${fmt(total(sum))} of the ${fmt(plan)} planned${want > 1 ? ": every colony gets an equal share" : ""}.</p>` : "") + (want > free ? `<p class="trmsg">${free > 0 ? `Only ${free} fleet slot${free > 1 ? "s are" : " is"} free: ${want - free} must wait.` : "All fleet slots are busy."}</p>` : "");
  return `<div class="hd"><div><div class="chapter"><button class="tqback" data-act="trView" data-v="">‹ All worlds</button>${home ? `To ${esc(hp.name)} ⌂` : `From ${esc(hp.name)} ⌂`}</div><h2>${title}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="tqbox"><div class="tqopts">${opts}${trRsChips(rs)}</div>${note}
  <div class="tqlist">${res.map(x => trRowRes(x, home)).join("")}</div>
  <div class="trgo tqfoot"><div class="trsum"><span>📦 ${fmt(total(sum))}</span>${trRes3(sum, "sm")}<span>🚀 ${fmt(ships)}${home ? "" : `<small>/${fmt(cargoHome)} cargo</small>`}</span><span>⏱ ${tt ? ftime(tt) : "–"}</span></div>
  <button class="btn amber" data-act="${home ? "trHomeGo" : "trSupGo"}" ${go.length && canPlay() ? "" : "disabled"}>${go.length ? `Send ${go.length} fleet${go.length > 1 ? "s" : ""}` : "Nothing to send"}${home && go.length ? ` ➜ ${esc(hp.name)}` : ""}</button></div></div>`;
}
/* the list: one row per world */
function trList(mine) { const cur = sub.base || "home", cols = mine.filter(p => p.kind !== "home");
  const rows = mine.map(p => { const id = trIdOf(p), hm = p.kind === "home", s = trStockOf(p), sk = pxOf(p), here = cur === id, n = trShipsOf(p), inb = trInbound(p);
    const btns = hm ? `<span class="tqhm">⌂ Homeworld</span>` : `<button class="tqb" data-act="trHomeOpen" data-id="${p.id}" aria-label="Send ${esc(p.name)}'s resources and ships home">➜ Home</button><button class="tqb sup" data-act="trSupOpen" data-id="${p.id}" aria-label="Supply ${esc(p.name)}">📦 Supply</button>`;
    return `<div class="tqw" style="--pc:${sk ? sk.glow : "#5fd8ff"}"><button class="tqgo${here ? " here" : ""}" data-act="baseSel" data-id="${id}" aria-label="${here ? "You are at" : "Go to"} ${esc(p.name)}"><canvas data-p="${p.id}"></canvas><i>${here ? "Here" : "Go"}</i></button>
      <button class="tqmid" data-act="trEdit" data-id="${id}"><b>${esc(p.name)}${hm ? " ⌂" : ""}<small>🚀 ${fmt(trNum(n))}${inb.n ? ` · ↘ ${inb.n}` : ""}</small></b>${trRes3(s)}</button>${btns}</div>`; }).join("");
  return `<div class="tqbar"><button class="tqbig" data-act="trHomeOpen" ${cols.length ? "" : "disabled"}><b>➜ Send all home</b><small>${cols.length} colon${cols.length === 1 ? "y" : "ies"} ➜ ${esc((homePlanet() || { name: S.homeName }).name)}</small></button><button class="tqbig sup" data-act="trSupOpen" ${cols.length ? "" : "disabled"}><b>📦 Supply colonies</b><small>even split or top up</small></button><button class="tqbig sk" data-act="skin" data-id="${cur === "home" ? (homePlanet() || {}).id || "" : cur}" aria-label="Skin this planet"><b>◆</b><small>Skin</small></button></div>
  <div class="tqrc"><div class="tqrows">${rows}</div><p class="tqhint">Tap a world to move exact amounts or choose ships.</p></div>`; }
{ const s1 = shPlanets; shPlanets = function () { const mine = trMine(); if (mine.length < 2 || !sheet || sheet.type !== "planets") return s1.apply(this, arguments);
    if (sheet.trv === undefined) sheet.trv = sheet.lf ? "ed" : ""; /* opened from a world's Transport button: straight to the editor */
    const hd = `<div class="hd"><div><div class="chapter">${sheet.trv === "ed" ? `<button class="tqback" data-act="trView" data-v="">‹ All worlds</button>` : ""}Your empire · ${mine.length} / ${worldCap()} worlds</div><h2>Your planets</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
    if (sheet.trv === "home" && sheet.trh) return trConfirm(sheet, true);
    if (sheet.trv === "sup" && sheet.trs) return trConfirm(sheet, false);
    if (sheet.trv === "ed") return hd + logisticsPanel(mine);
    return hd + trList(mine); }; }
setTimeout(() => Object.assign(ACT, {
  trView: d => { if (!sheet) return; sheet.trv = d.v || ""; sheet.trx = []; renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; },
  trEdit: d => { if (!sheet) return; const mine = trMine(), cols = mine.filter(p => p.kind !== "home"); Object.assign(sheet, { lf: d.id, lt: d.id === "home" ? (cols[0] && cols[0].id) : "home", lr: { m: 0, c: 0, g: 0 }, ls: {}, lsn: {}, lrn: {}, lgSel: null, lmode: "cargo", trv: "ed" }); renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; },
  trHomeOpen: d => { if (!sheet) return; const o = sheet.trh || { mode: "all", take: 100, rs: { m: 1, c: 1, g: 1 } }; o.ids = d.id ? [d.id] : null; sheet.trh = o; sheet.trv = "home"; sheet.trx = []; renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; },
  trSupOpen: d => { if (!sheet) return; const o = sheet.trs || { kind: d.id ? "top" : "even", share: 50, top: 1e6, mode: "cargo", rs: { m: 1, c: 1, g: 1 } }; o.ids = d.id ? [d.id] : null; if (d.id) o.kind = "top"; sheet.trs = o; sheet.trv = "sup"; sheet.trx = []; renderSheet(); const s = $(".sheet"); if (s) s.scrollTop = 0; },
  trHomeMode: d => { sheet.trh.mode = d.v === "cargo" ? "cargo" : "all"; renderSheet(); },
  trTake: d => { sheet.trh.take = +d.v || 100; renderSheet(); },
  trSupKind: d => { sheet.trs.kind = d.v === "top" ? "top" : "even"; renderSheet(); },
  trShare: d => { sheet.trs.share = +d.v || 50; renderSheet(); },
  trTop: d => { sheet.trs.top = Math.max(0, +d.v || 0); renderSheet(); },
  trSupMode: d => { sheet.trs.mode = d.v === "stay" ? "stay" : "cargo"; renderSheet(); },
  trRs: d => { const o = sheet.trv === "home" ? sheet.trh : sheet.trs; if (!o) return; o.rs = Object.assign({}, trRS(o.rs)); o.rs[d.r] = o.rs[d.r] ? 0 : 1; renderSheet(); },
  trX: d => { if (!sheet) return; const x = sheet.trx || (sheet.trx = []), i = x.indexOf(d.id); if (i >= 0) x.splice(i, 1); else x.push(d.id); renderSheet(); },
  trHomeGo: () => trGo(true), trSupGo: () => trGo(false) }), 0);
function trGo(home) { if (!sheet || !canPlay()) return; let r = []; if (!home) trTopRead();
  act(() => { advance(now()); r = trRun(home ? trHomeJobs(sheet) : trSupJobs(sheet), false, !home); });
  const ok = r.filter(x => x && x.f), sent = ok.reduce((a, x) => a + total(x.L.want), 0), ships = ok.reduce((a, x) => a + x.L.ships, 0), miss = r.filter(x => x && !x.off && !x.f).length;
  if (!ok.length) return toast("Nothing could be sent.", "warn");
  if (sheet) { sheet.trv = ""; sheet.trx = []; renderSheet(); }
  toast(`${ok.length} fleet${ok.length > 1 ? "s" : ""} launched: ${fmt(ships)} ships with ${fmt(sent)} resources${home ? ` to ${(homePlanet() || { name: S.homeName }).name}` : ""}.${miss ? ` ${miss} stayed (see the list).` : ""}`, "win"); }
/* the screen is patched in place and the patcher never touches what is inside a <select>, so after ⇄, a swap or a new world the
   From / To boxes kept showing the old worlds while Send went elsewhere: set them to the real route after every redraw */
{ const r0 = renderSheet; renderSheet = function () { const r = r0.apply(this, arguments); try { if (sheet && sheet.type === "planets") document.querySelectorAll(".sheet select[data-trsel]").forEach(el => { const v = el.dataset.trsel === "from" ? sheet.lf : sheet.lt; if (v && el.value !== v && [...el.options].some(o => o.value === v)) el.value = v; }); } catch (e) {} return r; }; }
/* the typed level is read when it changes and again when anything is tapped; the redraw waits a tick so it never runs inside the blur */
const trTopRead = () => { const el = document.querySelector(".tqtop"); if (el && sheet && sheet.trs && el.value !== "") sheet.trs.top = Math.max(0, Math.floor(+el.value || 0)); };
document.addEventListener("change", e => { const el = e.target; if (!el || !el.dataset || !el.dataset.trtop || !sheet || !sheet.trs) return; trTopRead(); setTimeout(() => { if (sheet && sheet.trv === "sup") renderSheet(); }, 0); });
(() => { const st = document.createElement("style"); st.textContent = `
.tqbar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 52px;gap:8px;margin:0 0 8px}
.tqbig{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:9px 10px;border-radius:12px;border:1px solid rgba(255,199,106,.45);background:linear-gradient(180deg,rgba(60,42,14,.65),rgba(10,12,20,.92));color:#ffe2a8;min-width:0;text-align:left}
.tqbig b{font:700 13px var(--f-display,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tqbig small{font-size:10px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tqbig.sup{border-color:rgba(95,240,255,.45);background:linear-gradient(180deg,rgba(14,48,64,.7),rgba(8,14,24,.92));color:#bff6ff}.tqbig.sk{align-items:center;border-color:rgba(201,166,255,.4);background:rgba(20,14,34,.85);color:#d9c2ff;padding:6px 2px}.tqbig.sk b{font-size:17px}
.tqbig:disabled{opacity:.45}
.tqrows{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:6px}
.tqw{display:grid;grid-template-columns:44px minmax(0,1fr) auto auto;gap:6px;align-items:center;padding:4px 6px 4px 4px;border-radius:12px;border:1px solid color-mix(in srgb,var(--pc) 30%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--pc) 14%,rgba(8,14,24,.9)),rgba(8,14,24,.9) 45%)}
.tqgo{position:relative;width:44px;height:44px;padding:0;border:0;background:none;display:grid;place-items:center}.tqgo canvas{width:40px;height:40px}.tqgo i{position:absolute;left:0;right:0;bottom:-2px;font-style:normal;font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:var(--pc);text-shadow:0 0 3px #000}
.tqgo.here canvas{filter:drop-shadow(0 0 5px var(--pc))}
.tqmid{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:2px 0;border:0;background:none;color:#e8f2ff;text-align:left}
.tqmid>b{display:flex;gap:6px;align-items:baseline;max-width:100%;font:700 13px var(--f-display,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tqmid>b small{font:400 10px system-ui;opacity:.65}
.tqres{display:flex;gap:7px;font-size:11px;white-space:nowrap;color:#cfe3f5}.tqres>span{display:inline-flex;align-items:center;gap:2px}.tqres i{width:12px;height:12px;display:inline-grid}.tqres i>*{width:100%;height:100%}
.tqb{padding:7px 7px;border-radius:9px;border:1px solid rgba(255,199,106,.45);background:rgba(40,28,10,.75);color:#ffd690;font:600 11px var(--f-display,system-ui);white-space:nowrap}.tqb.sup{border-color:rgba(95,240,255,.45);background:rgba(10,34,46,.8);color:#aef3ff}
.tqhm{grid-column:span 2;font-size:10px;letter-spacing:.1em;text-transform:uppercase;opacity:.55;padding-right:6px}
.tqhint{margin:8px 0 0;font-size:11px;opacity:.55;text-align:center}
.tqrc{container:tqrc/inline-size}.tqmid{overflow:hidden}
@container tqrc (min-width:680px){.tqw{grid-template-columns:44px minmax(0,1fr) auto}.tqw{row-gap:4px}.tqw .tqb{grid-column:3;padding:3px 9px;font-size:10px;line-height:1.25}.tqw .tqb:not(.sup){grid-row:1;align-self:end}.tqw .tqb.sup{grid-row:2;align-self:start}.tqw .tqgo,.tqw .tqmid{grid-row:1/3}.tqw .tqhm{grid-column:3;grid-row:1/3}.tqhint{display:none}}
.tqback{margin:0 8px 0 0;padding:3px 9px;border-radius:8px;border:1px solid rgba(95,240,255,.4);background:rgba(10,24,36,.85);color:#9fe8ff;font:600 11px var(--f-display,system-ui);letter-spacing:.02em;text-transform:none;vertical-align:middle}
.tqbox{display:flex;flex-direction:column;gap:6px}
.tqseg{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}.tqseg button{display:flex;flex-direction:column;align-items:center;padding:6px 4px;border-radius:9px;border:1px solid rgba(120,170,220,.25);background:rgba(8,14,24,.85);color:#cfe3f5;line-height:1.15;min-width:0}
.tqseg button.on{border-color:#5ff0ff;background:rgba(14,48,64,.8);color:#fff;box-shadow:0 0 0 1px #5ff0ff inset}.tqseg b{font:600 12px var(--f-display,system-ui)}.tqseg small{font-size:10px;opacity:.65}
.tqopt{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.tqopt>small{font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.65;flex:none}.tqopt .tqseg{flex:1;min-width:0}
.tqbox .tqtop{width:150px;flex:0 0 150px;text-align:right;padding:6px 8px}.tqpre{flex:1 1 100%}.tqpre button{padding:5px 2px;font-size:11px}
.tqrs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.tqrs button{display:flex;align-items:center;justify-content:center;gap:5px;padding:5px 4px;border-radius:9px;border:1px solid rgba(120,170,220,.2);background:rgba(8,14,24,.6);color:#8a9bb0;font:600 12px var(--f-display,system-ui);opacity:.6}
.tqrs button.on{opacity:1;color:#e8f2ff;border-color:rgba(95,240,255,.5);background:rgba(14,40,56,.8)}.tqrs i{width:16px;height:16px;display:inline-grid}.tqrs i>*{width:100%;height:100%}
.tqlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:5px}.tqopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:8px;align-items:center}
.tqr{display:grid;grid-template-columns:18px minmax(0,1fr) auto;grid-template-areas:"ck nm rs" "ck sb sb" "ck lf lf";column-gap:8px;row-gap:1px;align-items:center;padding:4px 8px;border-radius:10px;border:1px solid rgba(120,170,220,.2);background:rgba(8,14,24,.85);cursor:pointer}
.tqr.no{border-color:rgba(255,199,106,.25)}.tqr.full{opacity:.6}.tqr.off{opacity:.5}.tqr .tqres{grid-area:rs;gap:6px;font-size:11px}.tqr .tqck{grid-area:ck}.tqr>b{grid-area:nm;min-width:0;font:700 13px var(--f-display,system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tqr .tqsub{grid-area:sb;font-size:10px;opacity:.75;line-height:1.25}.tqr .tqleft{grid-area:lf;font-size:10px;line-height:1.25;color:#9fb3c8;opacity:.75}.tqr .tqwarn{color:var(--amber);opacity:1}
.tqck{width:16px;height:16px;border-radius:5px;border:1px solid rgba(160,200,240,.5)}.tqck.on{background:#5ff0ff;border-color:#5ff0ff;box-shadow:0 0 6px rgba(95,240,255,.6)}.tqr.no .tqck{border-color:rgba(255,199,106,.6)}

.tqfoot .trsum{align-items:center}.tqfoot .tqres.sm{font-size:11px;opacity:.85}.tqfoot .btn{max-width:none;flex:1 1 200px}
.tqfoot{padding:6px 8px;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between}
.tqbox{container:tqbox/inline-size}
/* the detailed editor on a wide sheet: choices on the left, the editor bar and Send beside them (nothing hides under the pinned bar on short screens) */
.trcard{container:trcard/inline-size}
@container trcard (min-width:640px){.trbox{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,36%);column-gap:12px;row-gap:8px;align-items:start}.trbox>*{grid-column:1}.trbox>.trgo{grid-column:2;grid-row:1/span 12;position:sticky;top:0;bottom:auto;margin:0}.trgo2{flex-wrap:wrap}.trgo2 .trsum{flex:1 1 100%}.trgo .btn{max-width:none;flex:1 1 100%}}
@container tqbox (min-width:640px){.tqopts{grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 8px}.tqr{grid-template-columns:18px minmax(0,1fr) auto;grid-template-areas:"ck nm rs" "ck sb lf";padding:2px 8px}.tqlist{gap:4px}.tqopt.tqtopw{grid-column:span 2;flex-wrap:nowrap}.tqtopw .tqpre{flex:1 1 0;min-width:0}.tqbox{gap:6px}.tqr .tqleft{text-align:right;white-space:nowrap}.tqr .tqsub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tqseg button{padding:4px 4px}}`; document.head.appendChild(st); })();
