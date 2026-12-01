/* ---------- v920 the Commander Chamber, complete: all 48 outfits painted; crafting (outfits, auras, companions, chambers and
   finishes made from forge materials of tiers 1 to 3, never the Forge's rarer stock, two taps to confirm); energy colours (32 palettes
   that relight the aura, the chamber and the motes); finishes (16 mineral and luxury layers over the armour, masked to the painting);
   the alliance uniform (the leader sets the alliance's colours, chamber and aura, members choose to wear it); collection titles and a
   recently-unlocked row. Content in CM_CFG (p920_cfg.json). ---------- */
for (const o of CM_OUT) { if (!o.art) { o.art = true; CM_PORT.push("o_" + o.id); } if (!o.get) o.get = { vt: CM_CFG.price[o.r] || 45 }; }
const CM_PAL = CM_CFG.pal.map(([id, n, a1, a2, b2, get]) => ({ id, n, a1, a2, b2, r: get && get.evo ? "mythic" : "common", get: get || { free: 1 } }));
const CM_FIN = CM_CFG.fin.map(([id, n, r, fx, c1, c2]) => ({ id, n, r, fx, c1, c2, get: { vt: CM_CFG.price[r] || 45 } }));
const CM_CRAFT = CM_CFG.craft;
const cmCraftOf = (k, it) => it && it.get && it.get.vt && CM_CRAFT[it.r] ? CM_CRAFT[it.r] : null;
const cmMatHave = (m, t) => { try { return (fsOf().mats || {})[fsMatKey(m, t)] || 0; } catch (e) { return 0; } };
const cmCanCraft = rec => !!rec && rec.every(([m, t, n]) => cmMatHave(m, t) >= n);
function cmOwnMark(key) { const M = cmOf(); if (!M.own[key]) { M.own[key] = 1; (M.ot = M.ot || {})[key] = now(); dirty(); } }
/* the alliance uniform: { pal, bg, au } set by the leader on the alliance (Firestore field uni), worn by members who choose to */
const cmUniClean = u => u && typeof u === "object" ? { pal: CM_PAL.some(p => p.id === u.pal) ? u.pal : "", bg: CM_BG.some(b => b.id === u.bg) ? u.bg : "", au: CM_AU.some(a => a.id === u.au) ? u.au : "" } : null;
const cmUni = () => { try { const a = myAlly(); return a && a.uni && (a.uni.pal || a.uni.bg || a.uni.au) ? a.uni : null; } catch (e) { return null; } };
/* wrap the v916 look: the uniform (when worn) and the palette/finish slots */
{ const L0 = cmLook; cmLook = () => { const L = L0(), M = cmOf(), U = M.uw && cmUni(); if (U) { if (U.pal) L.pal = U.pal; if (U.bg) L.bg = U.bg; if (U.au) L.au = U.au; L.al = "std"; } return L; }; }
{ const S0 = cmStage; cmStage = (L, opt) => { let h = S0(L, opt); const P = CM_PAL.find(p => p.id === L.pal); if (P) h = h.replace(/style="([^"]*)"/, (m, s) => `style="${s};--a1:${P.a1};--a2:${P.a2};--b2:${P.b2}"`); return h; }; }
{ const E0 = cmEvoHTML; cmEvoHTML = (L, fig) => { const r = E0(L, fig), F = CM_FIN.find(f => f.id === L.fin); if (F) r.html = `<i class="cmfin fin-${F.fx}" style="--f1:${F.c1};--f2:${F.c2};-webkit-mask-image:url(${fig});mask-image:url(${fig})"></i>` + r.html; return r; }; }
{ const P0 = cmPub; cmPub = () => { const o = P0(), e = cmOf().eq; o.pal = e.pal || ""; o.fin = e.fin || ""; return o; }; }
{ const C0 = cmClean; cmClean = v => { const o = C0(v); if (o) { o.pal = CM_PAL.some(p => p.id === v.pal) ? v.pal : ""; o.fin = CM_FIN.some(f => f.id === v.fin) ? v.fin : ""; } return o; }; }
CM_K.push("pal", "fin");
function cmPalTab(L, M) { const U = cmUni();
  return `<p class="cmdesc">Energy colours relight your commander's aura, the chamber and the drifting light. ${U && M.uw ? "<b>You are wearing your alliance's uniform, which sets your colours.</b>" : ""}</p><div class="cmgrid c4">${cmCard("pal", "", L, M, { n: "The chamber's own", img: `<i class="cmsw none">∅</i>`, sub: "Yours", r: "common" })}${CM_PAL.map(p => cmCard("pal", p.id, L, M, { n: p.n, img: `<i class="cmsw pal" style="--a1:${p.a1};--a2:${p.a2};--b2:${p.b2}"></i>`, sub: cmHas("pal", p.id) ? "Yours" : esc(cmEnHow({ get: p.get })), r: p.r })).join("")}</div>`; }
function cmFinSel(L) { const F = CM_FIN.find(f => f.id === L.fin); if (!F || cmHas("fin", F.id)) return ""; const arm = sheet.arm === "fin:" + F.id, can = (S.vtok || 0) >= F.get.vt;
  return `<div class="cmsel" style="--rc:${cmRar(F.r)[1]}"><div><b>${esc(F.n)}</b><small>${VT}${F.get.vt} Void Tokens, or craft it in the Craft tab</small></div><div class="cmsb"><button class="btn ${arm ? "amber" : "ghost"} sm" data-act="cmBuy" data-k="fin" data-id="${F.id}" ${can ? "" : "disabled"}>${arm ? `Confirm ${VT}${F.get.vt}` : `${VT}${F.get.vt}`}</button><button class="btn ghost sm" data-act="cmTab" data-v="craft">⚒ Craft</button></div></div>`; }
function cmFinTab(L, M) { return cmFinSel(L) + `<p class="cmdesc">Finishes lay a mineral or luxury surface over the armour, with its own light: gold's warm shine, diamond's sparkle, mercury's flowing sheen. They work on every outfit.</p><div class="cmgrid c4">${cmCard("fin", "", L, M, { n: "Painted finish", img: `<i class="cmsw none">∅</i>`, sub: "Yours", r: "common" })}${CM_FIN.map(f => cmCard("fin", f.id, L, M, { n: f.n, img: `<i class="cmsw fin fin-${f.fx}" style="--f1:${f.c1};--f2:${f.c2}"><i class="cmfin fin-${f.fx}" style="--f1:${f.c1};--f2:${f.c2}"></i></i>`, sub: cmHas("fin", f.id) ? "Yours" : `${VT}${f.get.vt} or craft` })).join("")}</div>`; }
function cmCraftTab(L, M) { const rows = [];
  for (const o of CM_OUT) if (!cmHas("o", o.id)) rows.push(["o", o, o.n, cmCmdName(o.c)]);
  for (const [k, LIST, w] of [["au", CM_AU, "Aura"], ["cp", CM_CP, "Companion"], ["bg", CM_BG, "Chamber"], ["fin", CM_FIN, "Finish"]]) for (const it of LIST) if (!cmHas(k, it.id) && cmCraftOf(k, it)) rows.push([k, it, it.n, w]);
  const list = rows.filter(([k, it]) => cmCraftOf(k, it)).sort((a, b) => (cmCanCraft(cmCraftOf(b[0], b[1])) ? 1 : 0) - (cmCanCraft(cmCraftOf(a[0], a[1])) ? 1 : 0));
  return `<p class="cmdesc">Craft cosmetics from forge materials you collect in play (common to rare only: the Forge's epic and higher stock is never used). Every recipe shows what it takes and what you hold. Tap Craft twice to confirm.</p>
  ${list.length ? list.slice(0, 60).map(([k, it, n, w]) => { const rec = cmCraftOf(k, it), ok = cmCanCraft(rec), key = k + ":" + it.id, arm = sheet.arm === "cr:" + key, rr = cmRar(it.r);
    return `<div class="cmcr${ok ? " ok" : ""}" style="--rc:${rr[1]}"><div class="cmcrh"><b>${esc(n)}</b><small>${esc(w)} · <span style="color:${rr[1]}">${rr[0]}</span></small></div>
      <div class="cmcrm">${rec.map(([m, t, q]) => { const h = cmMatHave(m, t), d = FS_MATS[m] || [m, "•", ""]; return `<span class="${h >= q ? "ok" : ""}" title="${esc(d[2])}"><i style="color:${(FS_TIER[t] || [0, "#ccc"])[1]}">${d[1]}</i> ${esc(FS_TIER[t][0])} ${esc(d[0])} <b>${fmt(h)}/${fmt(q)}</b></span>`; }).join("")}</div>
      <div class="cmcrb"><button class="btn ghost sm" data-act="cmTry" data-k="${k}" data-id="${it.id}">Try on</button><button class="btn ${arm ? "amber" : "ghost"} sm" data-act="cmCraft" data-k="${k}" data-id="${it.id}" ${ok ? "" : "disabled"}>${arm ? "Confirm craft" : "⚒ Craft"}</button></div></div>`; }).join("") : `<p class="note">You own everything that can be crafted.</p>`}
  <p class="note">Where materials come from: ${Object.entries(FS_MATS).map(([m, d]) => `${d[1]} ${esc(d[0])}: ${esc(d[2])}`).join(" · ")}.</p>`; }
function cmUniHTML(M) { const a = (() => { try { return myAlly(); } catch (e) { return null; } })(); if (!a) return "";
  const U = cmUni(), lead = a.leader === G.me, pal = U && CM_PAL.find(p => p.id === U.pal), bg = U && CM_BG.find(b => b.id === U.bg), au = U && CM_AU.find(x => x.id === U.au);
  return `<div class="cmuni"><div class="cmcoh"><b>Alliance uniform · [${esc(a.tag)}]</b><small>${U ? "set" : "not set"}</small></div>
    <p class="note">${U ? `${esc([pal && pal.n, bg && bg.n, au && au.n].filter(Boolean).join(" · "))}, with the alliance standard.` : lead ? "Set your alliance's uniform from your own look: its energy colour, chamber and aura." : "Your leader hasn't set a uniform yet."}</p>
    <div class="cmlob" style="max-width:none;justify-content:flex-start">${U ? `<button class="toggle${M.uw ? " on" : ""}" data-act="cmUw" aria-pressed="${!!M.uw}"><span>Wear the alliance uniform</span><i></i></button>` : ""}${lead ? `<button class="btn ghost sm" data-act="cmUniSet">Set uniform to my look</button>${U ? `<button class="btn ghost sm" data-act="cmUniClear">Clear</button>` : ""}` : ""}</div></div>`; }
function cmRecent(M) { const ot = M.ot || {}, ks = Object.keys(ot).sort((a, b) => ot[b] - ot[a]).slice(0, 8); if (!ks.length) return "";
  return `<h2 class="sec">Recently unlocked</h2><div class="cmcos">${ks.map(key => { const [k, ...r] = key.split(":"), id = r.join(":"), it = cmItem(k, id); if (!it) return ""; const img = k === "o" ? `<img src="${cmThumb(it.c, it.id, 0)}" alt="" loading="lazy">` : `<i class="cmsw none" style="width:34px;height:34px;font-size:14px;margin:12px auto 0">✦</i>`;
    return `<button class="cmco own" data-act="cmTry" data-k="${k}" data-id="${id}" aria-label="${esc(it.n)}" title="${esc(it.n)}">${img}</button>`; }).join("")}</div>`; }
function cmColTitles() { try { for (const [k, [n]] of Object.entries(CM_CFG.col)) { const os = CM_OUT.filter(o => o.col === k); if (os.length && os.every(o => cmHas("o", o.id))) { const t = "Collector · " + n.split(" · ")[0]; S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(t)) { S.vpTitles.push(t); dirty(); toast(`Collection complete: ${n}. New title: ${t}.`, "win"); } } } } catch (e) {} }
setInterval(cmColTitles, 120e3);
{ const H0 = cmHas; cmHas = (kind, id) => { if (!id) return true; if (kind === "pal") { const p = CM_PAL.find(x => x.id === id); if (!p) return false; if (cmOf().own["pal:" + id]) return true; if (cmEnOk({ get: p.get })) { cmOwnMark("pal:" + id); return true; } return false; }
    if (kind === "fin") { return !!cmOf().own["fin:" + id]; } const r = H0(kind, id); if (r && kind !== "c" && kind !== "p") { const M = cmOf(), key = kind + ":" + id; if (M.own[key] && !(M.ot || {})[key]) (M.ot = M.ot || {})[key] = 1; } return r; }; }
{ const I0 = cmItem; cmItem = (kind, id) => kind === "pal" ? CM_PAL.find(p => p.id === id) : kind === "fin" ? CM_FIN.find(f => f.id === id) : I0(kind, id); }
{ const T0 = cmTabHTML; cmTabHTML = (tab, L, M) => tab === "pal" ? cmPalTab(L, M) : tab === "fin" ? cmFinTab(L, M) : tab === "craft" ? cmCraftTab(L, M) : tab === "lo" ? cmUniHTML(M) + T0(tab, L, M) : tab === "col" ? cmRecent(M) + T0(tab, L, M) : T0(tab, L, M); }
CM_TABS.splice(CM_TABS.findIndex(t => t[0] === "bg") + 1, 0, ["pal", "Colours", "◑"], ["fin", "Finishes", "◇"]); CM_TABS.splice(CM_TABS.findIndex(t => t[0] === "lo"), 0, ["craft", "Craft", "⚒"]);
Object.assign(ACT, {
  cmCraft: d => { const it = cmItem(d.k, d.id), rec = cmCraftOf(d.k, it); if (!it || !rec || cmHas(d.k, d.id)) return; const key = "cr:" + d.k + ":" + d.id;
    if (sheet.arm !== key) { sheet.arm = key; renderSheet(); return; } sheet.arm = null; if (!cmCanCraft(rec)) { toast("Not enough materials.", "bad"); renderSheet(); return; }
    const f = fsOf(); for (const [m, t, n] of rec) { const mk = fsMatKey(m, t); f.mats[mk] = Math.max(0, (f.mats[mk] || 0) - n); } cmOwnMark(d.k + ":" + d.id); try { SFX.fanfare(true); } catch (e) {} cmCommit(`Crafted ${it.n}. Save the look to wear it.`); },
  cmUw: () => { const M = cmOf(); M.uw = M.uw ? 0 : 1; cmCommit(M.uw ? "Wearing your alliance's uniform." : "Your own colours again."); },
  cmUniSet: () => { const a = myAlly(); if (!a || a.leader !== G.me) return; const e = cmOf().eq, u = cmUniClean({ pal: e.pal, bg: e.bg, au: e.au }); a.uni = u; dirty();
    if (G.mode === "online" && G.db) G.db.doc("alliances/" + a.id).update({ uni: u }).catch(() => toast("Couldn't reach your alliance.", "warn")); cmCommit("Alliance uniform set from your look."); },
  cmUniClear: () => { const a = myAlly(); if (!a || a.leader !== G.me) return; a.uni = null; if (G.mode === "online" && G.db) G.db.doc("alliances/" + a.id).update({ uni: null }).catch(() => {}); cmCommit("Alliance uniform cleared."); } });
{ const B0 = ACT.cmBuy; ACT.cmBuy = d => { if (d.k === "fin" || d.k === "pal") { const it = cmItem(d.k, d.id); if (!it || !it.get || !it.get.vt || cmHas(d.k, d.id)) return; const key = d.k + ":" + d.id;
      if (sheet.arm !== key) { sheet.arm = key; renderSheet(); return; } sheet.arm = null; if ((S.vtok || 0) < it.get.vt) { toast("Not enough Void Tokens.", "bad"); renderSheet(); return; } S.vtok -= it.get.vt; cmOwnMark(key); cmCommit(`${it.n} is yours. Save the look to wear it.`); return; }
    const had = cmHas(d.k, d.id); B0(d); if (!had && cmOf().own[d.k + ":" + d.id]) cmOwnMark(d.k + ":" + d.id); }; }
{ const el = document.createElement("style"); el.id = "cmcss5"; el.textContent = `
.cmfin{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-position:50% 100%;mask-position:50% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
.cmfin::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.55) 50%,transparent 62%);background-size:300% 100%;mix-blend-mode:overlay;animation:cmfinsh 9s ease-in-out infinite}
.fin-metal{background:linear-gradient(160deg,var(--f1),var(--f2) 55%,var(--f1));mix-blend-mode:color;opacity:.56}
.fin-gem{background:linear-gradient(160deg,var(--f1),var(--f2));mix-blend-mode:color;opacity:.7}
.fin-gem::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(60deg,transparent 0 18px,rgba(255,255,255,.22) 18px 19px),repeating-linear-gradient(-60deg,transparent 0 18px,rgba(255,255,255,.18) 18px 19px);mix-blend-mode:overlay}
.fin-diamond{background:radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 45%,#fff,transparent),radial-gradient(2px 2px at 40% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 75% 20%,#fff,transparent),linear-gradient(160deg,#eaf6ff,#b8d8ff);background-size:60px 60px,70px 70px,80px 80px,50px 50px,100% 100%;mix-blend-mode:screen;opacity:.3}
.fin-diamond::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,#ff8a8a33,#ffd36b33,#8aff9a33,#8ad8ff33,#c08aff33);mix-blend-mode:overlay}
.fin-dark{background:linear-gradient(160deg,var(--f1),var(--f2));mix-blend-mode:multiply;opacity:.7}
.fin-dark::before{content:"";position:absolute;inset:0;background:linear-gradient(160deg,transparent 30%,rgba(255,255,255,.18) 45%,transparent 50%);mix-blend-mode:screen}
.fin-iris{background:conic-gradient(from 0deg at 50% 40%,#ff7ad8,#7ad8ff,#8affc0,#ffe07a,#ff7ad8);mix-blend-mode:color;opacity:.55;animation:cmfiniris 30s linear infinite}
.fin-mercury{background:linear-gradient(170deg,#f4f8fc,#8a96a4 40%,#e8eef4 55%,#5a6470);background-size:100% 300%;mix-blend-mode:color;opacity:.75;animation:cmfinmerc 12s ease-in-out infinite}
.fin-cosmic{background:radial-gradient(1px 1px at 25% 35%,#fff,transparent),radial-gradient(1.5px 1.5px at 65% 55%,#fff,transparent),radial-gradient(1px 1px at 45% 80%,#fff,transparent),linear-gradient(160deg,var(--f1),var(--f2));background-size:40px 40px,55px 55px,35px 35px,100% 100%;mix-blend-mode:screen;opacity:.6}
.cmst.calm .cmfin,.cmst.calm .cmfin::after{animation:none!important}
.cmsw.fin{position:relative;background:linear-gradient(160deg,#6a7480,#2a3038);border:1px solid rgba(255,255,255,.15)}.cmsw.fin .cmfin{-webkit-mask:none;mask:none;border-radius:50%}
.cmsw.pal{background:radial-gradient(closest-side,var(--a1),color-mix(in srgb,var(--a2) 65%,transparent) 60%,transparent),conic-gradient(var(--b2),var(--a2),var(--b2));border:2px solid color-mix(in srgb,var(--b2) 70%,transparent)}
.cmgrid.c4{grid-template-columns:repeat(auto-fill,minmax(88px,1fr))}.cmgrid.c4 .cmcard .cmci{height:96px}
.cmcr{padding:10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 25%,rgba(255,255,255,.08));background:rgba(6,10,18,.85);margin-bottom:8px}.cmcr.ok{border-color:color-mix(in srgb,var(--rc) 60%,transparent)}
.cmcrh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.cmcrh small{opacity:.8}
.cmcrm{display:flex;flex-wrap:wrap;gap:4px 10px;margin:6px 0;font-size:12px;opacity:.85}.cmcrm span{white-space:nowrap}.cmcrm span b{color:#ff8a8a}.cmcrm span.ok b{color:#7dff9a}.cmcrm i{font-style:normal}
.cmcrb{display:flex;gap:6px;justify-content:flex-end}
.cmuni{padding:10px;border-radius:12px;border:1px solid rgba(122,244,255,.25);background:rgba(122,244,255,.05);margin-bottom:10px}
@keyframes cmfinsh{0%,55%{background-position:140% 0}100%{background-position:-140% 0}}
@keyframes cmfiniris{to{filter:hue-rotate(360deg)}}
@keyframes cmfinmerc{0%,100%{background-position:0 0}50%{background-position:0 100%}}`; document.head.appendChild(el); }
