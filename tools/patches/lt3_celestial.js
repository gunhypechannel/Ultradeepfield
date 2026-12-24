/* v1300 CELESTIAL LEGENDS (plan doc "Exchange and loot remaster", section "Mythic, Exotic and Celestial made unique"; server rules in
   tools/sql/cl_v1.sql, calls in window.udfLt; the game works without them).
   - Every Celestial piece found gets a number (Celestial No. 1, 2, 3 ... in the order found) and its first finder's name, engraved for
     good ("Found by <name>, Season <n>"); the server keeps a log of every owner, and the number and engraving travel with the piece
     through the Exchange (listings carry them).
   - The galaxy gets a news story when one is found (the server writes it into the feed the banners and Galactic News read; the game's
     own find announcement is then skipped for Celestials so the story is not told twice).
   - Wearing a Celestial piece adds a faint star-chart halo round the flagship (drawn with the Ascension layers, on the hero, in battle
     and on the galaxy map; other commanders see it with the published look).
   - The Celestial Hall (ACT.clHall, sheet "clhall"): every Celestial ever found (number, piece, finder, season, current owner), and the
     chart of every set's 8 slots with dark slots for those never found. Its way in: a tile on the Exchange's Showroom tab (or wherever the
     Exchange puts an element with data-lt-hall), the Celestial reveal card and the inspect card. */
const CL = { m: {}, ok: false, at: 0, busy: 0, hall: null, hallAt: 0, det: {} };
const clSea = ms => { try { return vpSeason(ms) + 1; } catch (e) { return 0; } };
const clEngr = x => x && x.fby ? `Found by ${esc(x.fby)}${x.fat && clSea(x.fat) ? `, Season ${clSea(x.fat)}` : ""}` : "";
function clApply() { try { if (!S || !fsBuilt()) return; const all = fsOf().inv.concat((() => { try { return xcVault().items || []; } catch (e) { return []; } })());
    for (const it of all) { if (!it || it.t !== 8 || it.sid == null) continue; const d = CL.m[it.sid]; if (d) { it.sn = d.sn; it.fby = d.fby; it.fat = d.fat; } } } catch (e) {} }
async function clLoad(force) { if (!window.udfLt || !S || CL.busy) return; if (!force && now() - CL.at < 240e3) return; if (typeof invOn === "function" && !(invOn() && INV.ready)) return;
  CL.busy = 1; try { const r = await window.udfLt.clMine(); if (r && r.ok) { CL.ok = true; LT.clOk = true; CL.m = {}; for (const x of r.items || []) CL.m[x.id] = x; CL.at = now(); clApply(); try { fsBump(); } catch (e) {} } } catch (e) {} finally { CL.busy = 0; } }
{ const m0 = invMirror; invMirror = function () { const r = m0.apply(this, arguments); clApply(); setTimeout(() => clLoad(), 1800); return r; }; }
setInterval(() => { try { if (S && G.ready) clLoad(); } catch (e) {} }, 300e3);
/* the game's own announcement is skipped for a Celestial once the server tells the story itself */
(function clAnnWrap(n) { try { const X = window.udfXc; if (X && X.announce && !X.announce.__cl) { const a0 = X.announce; X.announce = function (name, src, rar) { if ((rar | 0) === 8 && LT.clOk) return Promise.resolve({ ok: true, told: "server" }); return a0.apply(this, arguments); }; X.announce.__cl = 1; return; } } catch (e) {} if (n < 30) setTimeout(() => clAnnWrap(n + 1), 2000); })(0);

/* ---------- badges, the reveal card, inspect ---------- */
function clBadge(it) { if (!it || (it.t | 0) !== 8 || !it.sn) return ""; return `<span class="lvbs"><i class="lvb clb" title="${clEngr(it)}"><b>✶</b>No. ${it.sn}${it.fby ? ` · ${clEngr(it)}` : ""}</i></span>`; }
{ const b0 = lootBadge; lootBadge = function (it) { const h = b0.apply(this, arguments); try { return h + clBadge(it); } catch (e) { return h; } }; }
LT.card.push((it, kind) => { if (!it || it.t !== 8) return ""; const me = (G.names && G.names[G.me]) || G.myName || S.cname || "you";
  if (!it.sn) setTimeout(async () => { try { await clLoad(true); const e = document.querySelector("#ltcer .clcard"); if (e && it.sn) e.innerHTML = clCardTxt(it); } catch (er) {} }, 600);
  return `<p class="clcard">${it.sn ? clCardTxt(it) : `Engraved: Found by ${esc(me)}${clSea(now()) ? `, Season ${clSea(now())}` : ""}`}</p><button class="btn ghost sm clhb" data-act="clHall">Celestial Hall</button>`; });
const clCardTxt = it => `<b>Celestial No. ${it.sn}</b> · ${clEngr(it) || "engraved with your name"}`;
/* the reveal card's buttons belong to the ceremony; the Hall button closes it first */
document.addEventListener("click", e => { const b = e.target.closest("#ltcer .clhb"); if (!b) return; e.stopPropagation(); const ok = document.querySelector("#ltcer [data-lt=ok]"); if (ok) ok.click(); setTimeout(() => { try { ACT.clHall(); } catch (er) {} }, 800); }, true);
{ const i0 = bsInspect; bsInspect = function (set, slot, id, tier) { const r = i0.apply(this, arguments); try { const el = document.getElementById("bsins"); if (!el || !el.dataset.id) return r; const it = fsOf().inv.concat(xcVault().items).find(x => x.id === el.dataset.id);
      if (!it || it.t !== 8 || (tier && tier !== 8)) return r; const hd = el.querySelector(".bsihd");
      if (hd) hd.insertAdjacentHTML("afterend", `<div class="lvins clins"><small>Celestial legend</small>${it.sn ? `<div class="clno"><b>No. ${it.sn}</b><span>${clEngr(it)}</span></div>` : `<p>Its number is given by the server when your hold syncs.</p>`}<button class="btn ghost sm" data-clsn="${it.sn || ""}">${it.sn ? "Its page in the Celestial Hall" : "Celestial Hall"}</button></div>`);
      const b = el.querySelector(".clins [data-clsn]"); if (b) b.addEventListener("click", ev => { ev.stopPropagation(); bsInsClose(); ACT.clHall({ sn: b.dataset.clsn }); }); } catch (e) {} return r; }; }

/* ---------- the star-chart halo while a Celestial piece is worn ---------- */
{ const l0 = fsLookOf; fsLookOf = function (f) { const r = l0.apply(this, arguments); try { if (!f || !f.inv || !S) return r; const c = fsEquipped(f).find(it => it.t === 8 && FS_LOOK[it.set]); if (!c) return r;
    const fl = (r && r.fl) || "", i = fl.indexOf("~"), pre = i < 0 ? fl : fl.slice(0, i), P = i < 0 ? ["", "", "", "", "0"] : fl.slice(i + 1).split("."); while (P.length < 5) P.push(""); P[5] = "h";
    const o = r ? Object.assign({}, r) : { s: c.set, n: 0, t: 1 }; o.fl = pre + "~" + P.join("."); return o; } catch (e) { return r; } }; }
{ const a0 = ascAttach; ascAttach = function (o, x) { const r = a0.apply(this, arguments); try { if (x != null && String(x).split(".")[5] === "h") o.A = o.A ? Object.assign({}, o.A, { cl: 1, key: o.A.key + "h" }) : { e: null, r: null, rr: 0, key: "-.-.0h", cl: 1 }; } catch (e) {} return r; }; }
const CL_LINK = [[0, 1], [1, 2], [2, 3], [5, 6], [6, 7], [8, 9], [9, 10]];
{ const g0 = ascGen; ascGen = function (A, s, B, q) { g0.apply(this, arguments); try { if (!A || !A.cl) return; const n = 12, P = [], sp = s * .018;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + sp + (ascR(i, 3, 777) - .5) * .25, rr = 1.12 + (ascR(i, 4, 777) - .5) * .12, x = Math.cos(a) * rr * 1.18, y = .12 + Math.sin(a) * rr * .46, z = Math.sin(a) * .32;
        P.push([x, y, z]); ascPt(B, x, y, z, i % 4 ? .075 : .11, (.3 + .18 * Math.sin(s * .45 + i * 1.9)) * (q < .6 ? .8 : 1), 2, i % 3 ? "#ffe9a8" : "#cfe0ff"); }
      for (const [a, b] of CL_LINK) { const L = ascLine(B, .004, .16, "#ffe9a8"); ascLp(L, P[a][0], P[a][1], P[a][2]); ascLp(L, P[b][0], P[b][1], P[b][2]); } } catch (e) {} }; }

/* ---------- the Celestial Hall ---------- */
async function clHallLoad(force) { if (!window.udfLt) { CL.hall = { err: "off" }; return; } if (!force && CL.hall && !CL.hall.err && now() - CL.hallAt < 60e3) return;
  try { const r = await window.udfLt.clHall(); CL.hall = r && r.ok ? r : { err: "off" }; if (r && r.ok) { LT.clOk = true; CL.hallAt = now(); } } catch (e) { CL.hall = { err: "off" }; }
  if (sheet && sheet.type === "clhall") renderSheet(); }
async function clDetLoad(sn) { if (!window.udfLt || !sn) return; try { const r = await window.udfLt.clGet(sn); if (r && r.ok) CL.det[sn] = r; } catch (e) {} if (sheet && sheet.type === "clhall") renderSheet(); }
const clNm = x => { try { return fsItemName({ s: x.s, t: 8, set: x.set, f: x.f || "terran" }); } catch (e) { return "Celestial piece"; } };
const CL_ST = { held: "", market: "On the Exchange", lost: "Lost", away: "Away" };
function clRow(x) { const op = sheet.clSn == x.sn, d = CL.det[x.sn];
  return `<div class="clrow${op ? " on" : ""}${x.mine ? " mine" : ""}" style="--sc:${ltCol(x.set)}"><button class="clrb" data-act="clHall" data-sn="${x.sn}"><b class="clnum">${x.sn}</b><span class="fsimg ${fsGearCls({ s: x.s, f: x.f || "terran" })}"></span>
    <span class="clrt"><b>${esc(clNm(x))}</b><small>${clEngr(x)}${x.src ? ` · ${esc(x.src)}` : ""}</small><small>${x.st === "lost" ? "Lost" : `Held by ${esc(x.own || "a commander")}${x.mine ? " (you)" : ""}`}${CL_ST[x.st] && x.st !== "lost" ? ` · ${CL_ST[x.st]}` : ""}${x.hands > 1 ? ` · ${x.hands} owners` : ""}</small></span></button>
    ${op ? `<div class="clprov">${d ? d.log.map(h => `<i><b>${esc(h.how === "found" ? "Found" : h.how === "bought" ? "Bought" : h.how === "salvaged" ? "Salvaged" : h.how === "used" ? "Used" : h.how)}</b> ${esc(h.name || "a commander")}<em>${h.at ? new Date(h.at).toLocaleDateString() : ""}</em></i>`).join("") : "<small>Loading its history…</small>"}</div>` : ""}</div>`; }
function clChart(found) { const g = sheet.clg || "wb", by = {}; for (const x of found) (by[x.set] = by[x.set] || {})[x.s] = x;
  const keys = Object.keys(BSET).filter(k => msGroupOf(k) === g && !/^[hf]$/.test(MS_KIND[k] || ""));
  return `<div class="msgrp">${MS_GROUPS.filter(([k]) => k !== "mine" && k !== "h" && k !== "f").map(([k, n]) => `<button class="${g === k ? "on" : ""}" data-act="clGrp" data-v="${k}">${esc(n)}</button>`).join("")}</div>
    <div class="clchart">${keys.map(k => `<div class="clset" style="--sc:${ltCol(k)}"><b>${esc(ltSetN(k))}</b><i>${FS_SLOTS.map(([sl, nm]) => { const x = (by[k] || {})[sl];
      return x ? `<button class="lit" data-act="clHall" data-sn="${x.sn}" title="${esc(nm)} · No. ${x.sn}"><span class="fsimg ${fsGearCls({ s: sl, f: x.f || "terran" })}"></span><small>${x.sn}</small></button>` : `<u title="${esc(nm)} · not found yet"><span class="fsimg s-${sl}"></span></u>`; }).join("")}</i></div>`).join("") || `<p class="note">No set here can be Celestial.</p>`}</div>`; }
function clHallHTML() { if (!CL.hall) clHallLoad(); const H = CL.hall, tab = sheet.clt || "found", items = (H && H.items) || [];
  const head = `<div class="hd clhd"><div style="flex:1;min-width:0"><div class="chapter">The Exchange</div><h2>Celestial Hall</h2><p class="note">Every Celestial piece ever found, numbered in the order it was found. The first finder's name stays on it for good, and every owner since is remembered.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  if (!H) return head + `<p class="note clwait">Opening the Hall…</p>`;
  if (H.err) return head + `<div class="clempty"><b>The Hall can't be reached right now.</b><p class="note">It lists the galaxy's Celestials from the server. Try again when you are online.</p><button class="btn sm" data-act="clHallRe">Try again</button></div>`;
  const tabs = `<div class="segc xctabs clt">${[["found", `Found · ${fmt(H.n || 0)}`], ["chart", "The chart"]].map(([k, n]) => `<button class="${tab === k ? "on" : ""}" data-act="clTab" data-v="${k}">${esc(n)}</button>`).join("")}</div>`;
  if (tab === "chart") return head + tabs + clChart(items);
  return head + tabs + (items.length ? `<div class="cllist">${items.map(clRow).join("")}</div>` : `<div class="clempty"><b>No Celestial has been found yet.</b><p class="note">They fall only in world boss fights. The first one found will be No. 1, with its finder's name on it for good.</p></div>`); }
setTimeout(() => Object.assign(ACT, {
  clHall: d => { const sn = d && d.sn ? +d.sn : null; if (sheet && sheet.type === "clhall") { if (sn) { sheet.clSn = sheet.clSn === sn ? null : sn; sheet.clt = "found"; if (sheet.clSn && !CL.det[sn]) clDetLoad(sn); renderSheet(); } return; }
    openSheet({ type: "clhall", clSn: sn || null, clt: "found" }); clHallLoad(true); if (sn) clDetLoad(sn); },
  clTab: d => { sheet.clt = d.v; renderSheet(); }, clGrp: d => { sheet.clg = d.v; renderSheet(); }, clHallRe: () => { CL.hall = null; clHallLoad(true); renderSheet(); } }), 0);
/* the way in from the Exchange: a placeholder the Exchange may hold (data-lt-hall), else a tile at the foot of the Showroom */
function clTileHTML() { const n = CL.hall && CL.hall.n; return `<button class="clhtile" data-act="clHall"><i>✶</i><span><b>Celestial Hall</b><small>${n ? `${fmt(n)} found in the galaxy` : "Every Celestial ever found"}</small></span><em>›</em></button>`; }
{ const x0 = shXc; shXc = function () { let h = x0.apply(this, arguments); try { if (typeof h !== "string") return h; if (/<[a-z]+ [^>]*data-lt-hall[^>]*>\s*<\/[a-z]+>/.test(h)) return h.replace(/(<([a-z]+) [^>]*data-lt-hall[^>]*>)\s*(<\/\2>)/, (m, a, t, c) => a + clTileHTML() + c);
    if ((sheet.tab || "show") === "show") h += clTileHTML(); } catch (e) {} return h; }; }

(() => { const st = document.createElement("style"); st.textContent = `
.clb{color:#fff3cf;background:linear-gradient(90deg,rgba(255,233,168,.18),rgba(255,233,168,.04));border:1px solid rgba(255,233,168,.6);white-space:normal}.clb b{color:#ffe9a8;text-shadow:0 0 6px rgba(255,233,168,.7)}
.clcard{margin:8px 0 0;font-size:12px;color:#f3e6c0}.clcard b{color:#ffe9a8;font:700 12.5px Oxanium,sans-serif}#ltcer .clhb{margin-top:8px}
.clins .clno{display:flex;align-items:baseline;gap:10px;margin-bottom:8px}.clins .clno b{font:700 22px Cinzel,Oxanium,serif;color:#ffe9a8;text-shadow:0 0 12px rgba(255,233,168,.45)}.clins .clno span{font-size:12px;color:#e8dcc0}
.clhtile{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;width:100%;margin:14px 0 4px;padding:12px 14px;border-radius:14px;background:radial-gradient(120% 140% at 0% 50%,rgba(255,233,168,.14),transparent 60%),repeating-radial-gradient(circle at 12% 50%,rgba(255,233,168,.05) 0 1px,transparent 1px 7px),linear-gradient(160deg,#141826,#080a12);border:1px solid rgba(255,233,168,.45)}
.clhtile>i{font-style:normal;width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid rgba(255,233,168,.6);color:#ffe9a8;font-size:18px;text-shadow:0 0 8px rgba(255,233,168,.7)}.clhtile span{flex:1;min-width:0;display:grid}.clhtile b{font:700 14.5px Oxanium,sans-serif;color:#ffe9a8;letter-spacing:.04em}.clhtile small{font-size:11.5px;color:#a9b4c4}.clhtile em{font-style:normal;color:#ffe9a8;font-size:20px}
.clhd .chapter{color:#ffe9a8}.clwait{padding:20px 0}.clempty{margin:14px 0;padding:18px;border-radius:14px;text-align:center;background:repeating-radial-gradient(circle at 50% 0%,rgba(255,233,168,.04) 0 1px,transparent 1px 8px),rgba(255,255,255,.03);border:1px dashed rgba(255,233,168,.3)}.clempty b{color:#ffe9a8;font:700 14px Oxanium,sans-serif}
.cllist{display:grid;gap:8px;margin-top:8px}.clrow{border-radius:14px;border:1px solid rgba(255,233,168,.28);background:linear-gradient(100deg,rgba(255,233,168,.07),rgba(8,10,18,.9) 55%)}.clrow.mine{border-color:rgba(255,233,168,.6)}
.clrb{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px}.clnum{flex:none;min-width:44px;text-align:center;font:700 24px Cinzel,Oxanium,serif;color:#ffe9a8;text-shadow:0 0 12px rgba(255,233,168,.4)}.clrb .fsimg{flex:none;width:48px;height:48px;border-radius:8px;box-shadow:0 0 0 1px rgba(255,233,168,.35)}
.clrt{flex:1;min-width:0;display:grid;gap:1px}.clrt b{font:600 13.5px Oxanium,sans-serif;color:#fff3cf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.clrt small{font-size:11.5px;color:#a9b4c4}
.clprov{display:grid;gap:4px;padding:0 12px 12px 66px}.clprov i{font-style:normal;display:flex;gap:6px;align-items:baseline;font-size:12px;color:#dfe6f0}.clprov i b{color:#ffe9a8;font:600 11.5px Oxanium,sans-serif;min-width:64px}.clprov em{margin-left:auto;font-style:normal;color:#7f95a6;font-size:11px}
.clchart{display:grid;gap:8px;margin-top:6px}.clset{display:grid;grid-template-columns:minmax(90px,150px) 1fr;gap:8px;align-items:center}.clset>b{font:600 12.5px Oxanium,sans-serif;color:var(--sc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.clset>i{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}.clset u,.clset button{all:unset;box-sizing:border-box;position:relative;aspect-ratio:1;border-radius:7px;display:flex;align-items:center;justify-content:center}
.clset u{background:#05070c;border:1px solid rgba(255,255,255,.06)}.clset u .fsimg{width:70%;height:70%;filter:grayscale(1) brightness(.35);opacity:.45}
.clset button{cursor:pointer;border:1px solid #ffe9a8;box-shadow:0 0 8px rgba(255,233,168,.35);background:#0c0e16}.clset button .fsimg{width:100%;height:100%;border-radius:6px}.clset button small{position:absolute;right:2px;bottom:1px;font:700 10px Oxanium,sans-serif;color:#ffe9a8;text-shadow:0 0 3px #000}
@media (max-width:520px){.clset{grid-template-columns:1fr}}`; document.head.appendChild(st); })();
