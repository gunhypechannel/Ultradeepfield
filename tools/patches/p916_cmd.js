/* ---------- v916 the Commander Chamber: the Wardrobe remastered around the eight commanders, full body. Content comes from CM_CFG
   (tools/patches/p916_cfg.json). Your look lives in S.cm: own (outfits, auras, companions and chambers you hold, kept for good once
   earned), eq (commander, outfit, pose, aura, companion, chamber), lo (six loadouts), fav, seen, pf (your profile portrait follows
   the Chamber look), calm (calm motion). The other cosmetics (banners, frames, trails...) keep their Wardrobe, one tab away. ---------- */
const CM_OUT = CM_CFG.out.map(([id, c, n, d, r, col, art, get]) => ({ id, c, n, d, r, col, art: !!art, get: get || null }));
const CM_OBY = Object.fromEntries(CM_OUT.map(o => [o.id, o]));
const CM_AU = CM_CFG.au.map(([id, n, cc, st, r, get]) => ({ id, n, c1: cc[0], c2: cc[1], st, r, get }));
const CM_CP = CM_CFG.cp.map(([id, n, c, st, r, get]) => ({ id, n, c, st, r, get }));
const CM_BG = CM_CFG.bg.map(([id, n, pl, cc, r, get]) => ({ id, n, pl, c0: cc[0], c1: cc[1], c2: cc[2], r, get }));
const CM_PORT = CM_OUT.filter(o => o.art).map(o => "o_" + o.id); /* outfit portraits: valid avatars (avNorm, drawAvatar, the published look) */
const CM_CMD = Object.fromEntries(CM_CFG.cmd.map(([id, tag, acc, p2]) => [id, { id, tag, acc, p2 }]));
const CM_LO = ["Everyday", "Combat", "Alliance", "Ceremonial", "Seasonal", "Custom"];
const CM_TABS = [["cmd", "Commander", "◉"], ["out", "Outfits", "◈"], ["pose", "Poses", "⟟"], ["au", "Auras", "◍"], ["cp", "Companions", "✦"], ["bg", "Chambers", "◐"], ["lo", "Loadouts", "▤"], ["col", "Collections", "❖"], ["old", "Banners & more", "⚑"]];
const cmRar = r => CM_CFG.rar[r] || CM_CFG.rar.common;
function cmOf() { if (!S) return { own: {}, eq: {}, lo: [], fav: {}, seen: {} }; const M = S.cm = S.cm || {}; M.own = M.own || {}; M.fav = M.fav || {}; M.seen = M.seen || {};
  if (!M.eq) { const a = S.avatar, base = AV_IDS.includes(a) ? a : /^o_/.test(a || "") && CM_OBY[a.slice(2)] ? CM_OBY[a.slice(2)].c : defAv(G.me); M.eq = { c: base, o: "", p: 0, au: "", cp: "", bg: "deck" }; M.pf = !a || AV_IDS.includes(a) ? 1 : 0; }
  if (!Array.isArray(M.lo) || M.lo.length !== CM_LO.length) M.lo = CM_LO.map((n, i) => (M.lo || [])[i] || { n, l: null });
  return M; }
/* how an item is earned, and whether you have it. Earned items stay yours (own), even after the season that earned them is over */
const cmSeaHave = si => { try { return Object.keys(cosOf().own).some(id => { const d = cosDef(id); return d && d.si === si; }); } catch (e) { return false; } };
function cmGetOk(get) { if (!get) return false; if (get.free) return true; if (get.sea) return get.sea.some(cmSeaHave); if (get.lv) return myCmdLv() >= get.lv; return false; }
function cmHas(kind, id) { if (!id) return true; const M = cmOf(); if (kind === "c") return AV_IDS.includes(id); if (kind === "p") return true; if (M.own[kind + ":" + id]) return true;
  const it = kind === "o" ? CM_OBY[id] : (kind === "au" ? CM_AU : kind === "cp" ? CM_CP : CM_BG).find(x => x.id === id); if (!it || (kind === "o" && !it.art)) return false;
  if (cmGetOk(it.get)) { M.own[kind + ":" + id] = 1; dirty(); return true; } return false; }
function cmHow(kind, it) { if (kind === "o" && !it.art) return "In the studio: the painting is being made"; const g = it.get || {};
  if (g.free) return "Free for every commander"; if (g.vt) return `${VT}${g.vt} Void Tokens, here in the Chamber`; if (g.lv) return `Reach commander level ${g.lv} (you are ${myCmdLv()})`;
  if (g.sea) return `Own any cosmetic from the ${g.sea.map(si => COS_SEA[si]).join(" or ")} season`; return "Not obtainable yet"; }
const cmItem = (kind, id) => kind === "o" ? CM_OBY[id] : kind === "au" ? CM_AU.find(x => x.id === id) : kind === "cp" ? CM_CP.find(x => x.id === id) : kind === "bg" ? CM_BG.find(x => x.id === id) : null;
/* the figure for a look: an outfit's painting, else the commander in the chosen pose */
const cmFig = L => L.o && CM_OBY[L.o] && CM_OBY[L.o].art ? `avatars/full/o_${L.o}.webp` : `avatars/full/${L.c}${L.p ? "_p2" : ""}.webp`;
const cmThumb = (c, o, p) => o && CM_OBY[o] && CM_OBY[o].art ? `avatars/full/t/o_${o}.webp` : `avatars/full/t/${c}${p ? "_p2" : ""}.webp`;
const cmCmdName = c => (AV_LIST.find(x => x[0] === c) || [0, "Commander"])[1];
function cmLook() { const M = cmOf(), tr = (sheet && sheet.type === "chamber" && sheet.tr) || {}, L = {}; for (const k of ["c", "o", "p", "au", "cp", "bg"]) L[k] = tr[k] !== undefined ? tr[k] : M.eq[k]; if (L.o && (!CM_OBY[L.o] || CM_OBY[L.o].c !== L.c)) L.o = ""; return L; }
const cmPub = () => { const e = cmOf().eq; return { c: e.c, o: e.o || "", p: e.p ? 1 : 0, au: e.au || "", cp: e.cp || "", bg: e.bg || "deck" }; };
function cmClean(v) { if (!v || typeof v !== "object") return null; const c = AV_IDS.includes(v.c) ? v.c : null; if (!c) return null; const o = CM_OBY[v.o] && CM_OBY[v.o].c === c && CM_OBY[v.o].art ? v.o : "";
  return { c, o, p: v.p ? 1 : 0, au: CM_AU.some(a => a.id === v.au) ? v.au : "", cp: CM_CP.some(a => a.id === v.cp) ? v.cp : "", bg: CM_BG.some(a => a.id === v.bg) ? v.bg : "deck" }; }
/* the stage: chamber, planet, aura, platform, the commander and their reflection, a companion; motes drawn on one small canvas */
function cmCpHTML(id) { const it = CM_CP.find(x => x.id === id); if (!it) return ""; const st = `--cc:${it.c}`;
  if (it.st === "cube") return `<div class="cmcp cube" style="${st}"><div class="cb">${"<i></i>".repeat(6)}</div></div>`;
  if (it.st === "shards") return `<div class="cmcp shards" style="${st}"><i></i><i></i><i></i></div>`;
  if (it.st === "galaxy") return `<div class="cmcp galaxy" style="${st}"><i></i><b></b></div>`;
  if (it.st === "eye") return `<div class="cmcp eye" style="${st}"><i></i><b></b></div>`;
  return `<div class="cmcp ${it.st}" style="${st}"><i></i></div>`; }
function cmStage(L, opt = {}) { const bg = CM_BG.find(b => b.id === L.bg) || CM_BG[0], au = CM_AU.find(a => a.id === L.au), fig = cmFig(L), A = CM_CMD[L.c] || {};
  const st = `--b0:${bg.c0};--b1:${bg.c1};--b2:${bg.c2};--a1:${au ? au.c1 : bg.c2};--a2:${au ? au.c2 : bg.c1};--acc:${A.acc || "#7af4ff"}`;
  const studio = L.o && CM_OBY[L.o] && !CM_OBY[L.o].art;
  return `<div class="cmst${opt.mini ? " mini" : ""}${opt.zoom ? " zoom" : ""}${opt.calm ? " calm" : ""}${opt.mat ? " mat" : ""}${studio ? " studio" : ""}" style="${st}">
    <div class="cmsky"></div><img class="cmpl" src="skins/${bg.pl}.webp" alt="" decoding="async"><div class="cmarch"></div>${opt.mini ? "" : `<canvas class="cmpx" aria-hidden="true"></canvas>`}
    ${au ? `<div class="cmau ${au.st}"><i></i><b></b></div>` : ""}<div class="cmplat"><i></i><b></b></div>
    <div class="cmfw"><img class="cmrf" src="${fig}" alt="" decoding="async"><img class="cmfig" src="${fig}" alt="${esc(cmCmdName(L.c))}" decoding="async">${opt.mat ? `<i class="cmscan"></i>` : ""}</div>
    ${cmCpHTML(L.cp)}${studio ? `<div class="cmstu"><b>${esc(CM_OBY[L.o].n)}</b><small>In the studio · the painting is being made</small></div>` : ""}${opt.extra || ""}</div>`; }
function cmAfter() { cmMotes(); { const st = document.querySelector(".sheet .cmst.mat"), f = st && st.querySelector(".cmfig"); if (f) { const go = () => st.classList.add("in"); if (f.complete) go(); else { f.addEventListener("load", go, { once: true }); f.addEventListener("error", go, { once: true }); } } } const q = (sheet && sheet.q || "").trim().toLowerCase(); if (q) document.querySelectorAll(".sheet .cmbody .cmcard").forEach(b => { b.hidden = !(b.dataset.n || "").includes(q); }); }
function shChamber() { setTimeout(cmAfter, 40); const M = cmOf(), tab = CM_TABS.some(t => t[0] === sheet.tab) ? sheet.tab : "out", L = cmLook(), tr = sheet.tr = sheet.tr || {};
  const calm = reduced || !!M.calm, fig = cmFig(L), mat = !calm && G.cmFig !== fig; G.cmFig = fig;
  const diff = ["c", "o", "p", "au", "cp", "bg"].filter(k => tr[k] !== undefined && tr[k] !== M.eq[k]), locked = diff.filter(k => !cmHas(k, tr[k]));
  const now = M.eq, nowL = { ...now }; if (nowL.o && (!CM_OBY[nowL.o] || CM_OBY[nowL.o].c !== nowL.c)) nowL.o = "";
  const cmpOn = diff.length && sheet.cmp !== 0;
  const tools = `<div class="cmtools"><button data-act="cmZoom" aria-label="${sheet.zoom ? "Zoom out" : "Inspect up close"}" class="${sheet.zoom ? "on" : ""}">${sheet.zoom ? "⊖" : "⊕"}</button>${diff.length ? `<button data-act="cmCmp" class="${cmpOn ? "on" : ""}" aria-label="Compare with your look">⇄</button>` : ""}<button data-act="cmCalm" class="${calm ? "on" : ""}" aria-label="Calm motion" ${reduced ? "disabled" : ""}>☾</button></div>`;
  const cmp = cmpOn ? `<div class="cmcmpv"><img src="${cmThumb(nowL.c, nowL.o, nowL.p)}" alt=""><small>Now</small></div>` : "";
  const O = L.o && CM_OBY[L.o], rr = cmRar(O ? O.r : "common");
  const title = O ? O.n : `${cmCmdName(L.c)}${L.p ? ` · ${CM_CMD[L.c].p2}` : ""}`, sub = O ? `${CM_CFG.col[O.col][0]} · <b style="color:${rr[1]}">${rr[0]}</b>` : esc(CM_CMD[L.c] ? CM_CMD[L.c].tag : "");
  const head = `<div class="hd cmhd"><div style="flex:1;min-width:0"><div class="chapter">Commander${diff.length ? " · trying on" : ""}</div><h2>Commander Chamber</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const bar = diff.length ? `<div class="cwbar cmbar"><span>${locked.length ? `Trying ${diff.length} · ${locked.length} not yours yet won't save` : `Trying ${diff.length} change${diff.length > 1 ? "s" : ""}`}</span><button class="btn ghost sm" data-act="cmRevert">Reset</button><button class="btn amber sm" data-act="cmSave"${diff.length > locked.length ? "" : " disabled"}>Save look</button></div>` : "";
  const stage = cmStage(L, { zoom: sheet.zoom, calm, mat, extra: tools + cmp });
  const info = `<div class="cminfo" style="--rc:${rr[1]}"><div style="min-width:0"><b>${esc(title)}</b><small>${sub}</small></div></div>`;
  const tabs = `<div class="cmtabs" role="tablist">${CM_TABS.map(([k, n, ic]) => `<button role="tab" aria-selected="${k === tab}" class="${k === tab ? "on" : ""}" data-act="${k === "old" ? "cmOld" : "cmTab"}" data-v="${k}"><i>${ic}</i><span>${n}</span></button>`).join("")}</div>`;
  return head + `<div class="cmwrap">${stage}${info}${bar}</div>` + tabs + `<div class="cmbody">${cmTabHTML(tab, L, M)}</div>`; }
function cmCard(kind, id, L, M, { n, img, sub, r, cls = "", art = 1 }) { const it = cmItem(kind, id), on = (kind === "c" ? M.eq.c : kind === "p" ? M.eq.p : M.eq[kind] || "") === id, have = cmHas(kind, id), sel = (kind === "c" ? L.c : kind === "p" ? L.p : L[kind] || "") === id, rr = cmRar(r || (it && it.r) || "common");
  const nu = have && id && kind !== "c" && kind !== "p" && !M.seen[kind + ":" + id], fav = M.fav[kind + ":" + id];
  return `<button class="cmcard ${cls}${have ? "" : " lock"}${on ? " on" : ""}${sel ? " sel" : ""}${art ? "" : " stu"}" style="--rc:${rr[1]}" data-act="cmTry" data-k="${kind}" data-id="${id}" data-n="${esc(String(n).toLowerCase())}">${nu ? `<em class="cwnew">NEW</em>` : ""}${fav ? `<em class="cmfav">★</em>` : ""}<span class="cmci">${img}</span><b>${esc(n)}</b><small>${on ? "✓ In use" : have ? sub || "Yours" : art ? "🔒 " + esc(sub || "Locked") : "🎨 In the studio"}</small><i class="cmrar">${rr[0]}</i></button>`; }
function cmTabHTML(tab, L, M) { const fl = sheet.f || "all", pass = (kind, id, art = 1) => fl === "all" || (fl === "own" ? cmHas(kind, id) : fl === "lock" ? !cmHas(kind, id) : fl === "fav" ? !!M.fav[kind + ":" + id] : true);
  const filt = ks => `<div class="cwfilt">${ks.map(([v, t]) => `<button class="${fl === v ? "on" : ""}" data-act="cmFilt" data-v="${v}">${t}</button>`).join("")}</div>`;
  const sel = (() => { /* the selected item's own panel: how to get it, buy, favourite */ const k = sheet.sk, id = sheet.sid; if (!k || id == null || !["o", "au", "cp", "bg"].includes(k)) return ""; const it = cmItem(k, id); if (!it) return "";
    const have = cmHas(k, id), g = it.get || {}, arm = sheet.arm === k + ":" + id, can = (S.vtok || 0) >= (g.vt || 0), fav = M.fav[k + ":" + id];
    return `<div class="cmsel" style="--rc:${cmRar(it.r)[1]}"><div><b>${esc(it.n)}</b><small>${k === "o" ? esc(it.d) + "<br>" : ""}${have ? "Yours" : esc(cmHow(k, it))}</small></div><div class="cmsb">
      ${!have && g.vt && (k !== "o" || it.art) ? `<button class="btn ${arm ? "amber" : "ghost"} sm" data-act="cmBuy" data-k="${k}" data-id="${id}" ${can ? "" : "disabled"}>${arm ? `Confirm ${VT}${g.vt}` : `${VT}${g.vt}`}</button>` : ""}
      ${!have && g.sea ? `<button class="btn ghost sm" data-act="vpOpen">Void Pass</button>` : ""}<button class="btn ghost sm" data-act="cmFav" data-k="${k}" data-id="${id}" aria-label="Favourite">${fav ? "★" : "☆"}</button></div></div>`; })();
  if (tab === "cmd") return `<p class="cmdesc">Your commander. Every outfit, pose and portrait belongs to one of the eight.</p><div class="cmgrid c4">${AV_LIST.map(([id, n]) => cmCard("c", id, L, M, { n: n.replace(/^The /, ""), img: `<img src="avatars/full/t/${id}.webp" alt="" loading="lazy">`, sub: "Commander", r: "common" })).join("")}</div>`;
  if (tab === "pose") { const c = L.c, O = L.o && CM_OBY[L.o];
    if (O && O.art) return `<p class="cmdesc">${esc(O.n)} is painted in one pose. Poses change the commander's own outfit; more poses for every outfit are in the studio.</p>`;
    return `<p class="cmdesc">How ${esc(cmCmdName(c))} stands in the Chamber and on your profile.</p><div class="cmgrid c3">${[[0, "Commanding Presence"], [1, CM_CMD[c].p2]].map(([p, n]) => cmCard("p", p, L, M, { n, img: `<img src="avatars/full/t/${c}${p ? "_p2" : ""}.webp" alt="" loading="lazy">`, sub: "Pose", r: "common" })).join("")}</div>`; }
  if (tab === "out") { const c = L.c, list = CM_OUT.filter(o => o.c === c || sheet.oall).filter(o => pass("o", o.id));
    const base = cmCard("o", "", L, M, { n: "Standard issue", img: `<img src="avatars/full/t/${c}.webp" alt="" loading="lazy">`, sub: "Yours", r: "common" });
    return `<p class="cmdesc">${sheet.oall ? "Every commander's outfits. Trying one on switches commander." : `${esc(cmCmdName(c))}'s outfits.`} Tap to try anything on, yours or not.</p>
      <div class="cmrow"><input class="minput cmq" id="cmq" placeholder="Search outfits" autocomplete="off" value="${esc(sheet.q || "")}"><button class="btn ghost sm${sheet.oall ? " on" : ""}" data-act="cmAll">${sheet.oall ? "This commander" : "All 48"}</button></div>
      ${filt([["all", "All"], ["own", "Yours"], ["lock", "Locked"], ["fav", "★"]])}${sel}<div class="cmgrid">${sheet.oall || fl !== "all" ? "" : base}${list.map(o => cmCard("o", o.id, L, M, { n: o.n, img: `<img src="${cmThumb(o.c, o.art ? o.id : "", 0)}" alt="" loading="lazy" style="${o.art ? "" : `filter:brightness(.3) saturate(0) drop-shadow(0 0 7px ${CM_CFG.col[o.col][2]})`}">`, sub: CM_CFG.col[o.col][0], art: o.art })).join("")}</div>`; }
  if (tab === "au" || tab === "cp" || tab === "bg") { const LIST = tab === "au" ? CM_AU : tab === "cp" ? CM_CP : CM_BG, word = { au: "Auras glow behind your commander.", cp: "A companion floats at your commander's shoulder.", bg: "The chamber your commander stands in." }[tab];
    const ic = it => tab === "au" ? `<i class="cmsw au" style="--a1:${it.c1};--a2:${it.c2}"></i>` : tab === "cp" ? `<span class="cmsw cpw">${cmCpHTML(it.id)}</span>` : `<i class="cmsw bgw" style="--b0:${it.c0};--b1:${it.c1};--b2:${it.c2}"><img src="skins/${it.pl}.webp" alt="" loading="lazy"></i>`;
    const none = tab === "bg" ? "" : cmCard(tab, "", L, M, { n: "None", img: `<i class="cmsw none">∅</i>`, sub: "Yours", r: "common" });
    return `<p class="cmdesc">${word}</p>${filt([["all", "All"], ["own", "Yours"], ["lock", "Locked"], ["fav", "★"]])}${sel}<div class="cmgrid c3">${fl === "all" ? none : ""}${LIST.filter(it => pass(tab, it.id)).map(it => cmCard(tab, it.id, L, M, { n: it.n, img: ic(it), sub: cmHas(tab, it.id) ? "Yours" : esc(cmHow(tab, it).replace(/^Own any cosmetic from the /, "").replace(/ season$/, " season")) })).join("")}</div>`; }
  if (tab === "lo") return `<p class="cmdesc">Save whole looks and switch between them. A loadout keeps the commander, outfit, pose, aura, companion and chamber, plus your banner and portrait frame.</p><div class="cmlos">${M.lo.map((x, i) => { const l = x.l;
      return `<div class="cmlo${l ? "" : " empty"}">${l ? `<img src="${cmThumb(l.c, l.o, l.p)}" alt="" loading="lazy">` : `<i>▤</i>`}<div class="cmlot"><input class="minput" data-lo="${i}" maxlength="18" value="${esc(x.n)}" aria-label="Loadout name"><small>${l ? esc((l.o && CM_OBY[l.o] ? CM_OBY[l.o].n : cmCmdName(l.c)) + (l.au ? " · " + ((CM_AU.find(a => a.id === l.au) || {}).n || "") : "")) : "Empty"}</small></div><div class="cmlob">
        ${l ? `<button class="btn amber sm" data-act="cmLoUse" data-i="${i}">Wear</button>` : ""}<button class="btn ghost sm" data-act="cmLoSave" data-i="${i}">${l ? "Replace" : "Save current"}</button>${l ? `<button class="btn ghost sm" data-act="cmLoDup" data-i="${i}" aria-label="Duplicate">⧉</button><button class="btn ghost sm" data-act="cmLoDel" data-i="${i}" aria-label="Clear">✕</button>` : ""}</div></div>`; }).join("")}</div>`;
  if (tab === "col") return `<p class="cmdesc">Every outfit belongs to a collection. Collections tied to a season open their auras and chambers as you play that season.</p>${Object.entries(CM_CFG.col).map(([k, [n, d, c]]) => { const os = CM_OUT.filter(o => o.col === k), ex = [...CM_AU.filter(a => a.id === k), ...CM_BG.filter(b => b.id === k)];
      const tot = os.length + ex.length, got = os.filter(o => cmHas("o", o.id)).length + ex.filter(x => cmHas(CM_AU.includes(x) ? "au" : "bg", x.id)).length, ready = os.filter(o => o.art).length;
      return `<div class="cmcol" style="--cc:${c}"><div class="cmcoh"><b>${esc(n)}</b><small>${got}/${tot}</small></div><div class="cmbarp"><i style="width:${tot ? got / tot * 100 : 0}%"></i></div><small class="note">${esc(d)}${ready < os.length ? ` · ${os.length - ready} of its ${os.length} outfits are still in the studio` : ""}</small>
        <div class="cmcos">${os.map(o => `<button class="cmco${cmHas("o", o.id) ? " own" : ""}" data-act="cmTry" data-k="o" data-id="${o.id}" aria-label="${esc(o.n)}"><img src="${cmThumb(o.c, o.art ? o.id : "", 0)}" alt="" loading="lazy" style="${o.art ? "" : "filter:brightness(.4) saturate(.3)"}"></button>`).join("")}</div></div>`; }).join("")}
      <h2 class="sec">Profile portrait</h2><button class="toggle${cmOf().pf ? " on" : ""}" data-act="cmPf" aria-pressed="${!!cmOf().pf}"><span>Your portrait follows your Chamber look</span><i></i></button><p class="note">Off: keep the portrait you chose in Change avatar (your photo, a forged portrait). On: your portrait everywhere (leaderboards, chat, alliance rosters) is your commander in the outfit you wear.</p>`;
  return ""; }
/* motes drifting up through the chamber, in the aura's colour: one canvas, a few dozen dots, stopped whenever the Chamber is closed or hidden */
function cmMotes() { if (G.cmRaf) return; let last = 0, P = []; const step = t => { G.cmRaf = 0; const cv = sheet && sheet.type === "chamber" ? document.querySelector("#sheetwrap .sheet .cmpx") : null; if (!cv || document.hidden) return; G.cmRaf = requestAnimationFrame(step);
    if (t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000 || .033); last = t; const st = cv.parentElement, W = st.clientWidth, H = st.clientHeight, d = Math.min(2, DPR());
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    const x = cv.getContext("2d"), cs = getComputedStyle(st), c1 = cs.getPropertyValue("--a1").trim() || "#7af4ff", calm = st.classList.contains("calm"), N = calm ? 0 : MOBILE ? 18 : 30;
    while (P.length < N) P.push({ x: .2 + Math.random() * .6, y: Math.random(), v: .012 + Math.random() * .025, r: .6 + Math.random() * 1.6, ph: Math.random() * 6.28 });
    P.length = Math.min(P.length, N); x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = c1; x.globalCompositeOperation = "lighter";
    for (const p of P) { p.y -= p.v * dt; p.ph += dt * .6; if (p.y < .05) { p.y = .95; p.x = .2 + Math.random() * .6; } const a = Math.sin(Math.min(1, (.95 - p.y) * 4) * 1.57) * Math.min(1, p.y * 3) * .55;
      x.globalAlpha = a; x.beginPath(); x.arc((p.x + Math.sin(p.ph) * .012) * cv.width, p.y * cv.height, p.r * d, 0, TAU); x.fill(); } x.globalAlpha = 1; };
  G.cmRaf = requestAnimationFrame(step); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && sheet && sheet.type === "chamber") cmMotes(); });
/* search and loadout names: typed in place (a redraw would drop the keyboard) */
document.addEventListener("input", e => { const el = e.target; if (!el || !sheet || sheet.type !== "chamber") return;
  if (el.id === "cmq") { sheet.q = el.value; const q = el.value.trim().toLowerCase(); document.querySelectorAll(".sheet .cmbody .cmcard").forEach(b => { b.hidden = !!q && !(b.dataset.n || "").includes(q); }); }
  if (el.dataset && el.dataset.lo != null) { const M = cmOf(), i = +el.dataset.lo; if (M.lo[i]) { M.lo[i].n = el.value.replace(/[\u0000-\u001f<>]/g, "").slice(0, 18) || CM_LO[i]; dirty(); } } });
function cmApplyAvatar() { const M = cmOf(); if (!M.pf) return; const e = M.eq, o = e.o && CM_OBY[e.o]; const av = o && o.art && cmHas("o", e.o) ? "o_" + e.o : e.c; if (S.avatar !== av) { S.avatar = av; store.lastPlayer = ""; try { hud.last = ""; } catch (x) {} return true; } return false; }
function cmCommit(after) { const ch = cmApplyAvatar(); dirty(); if (ch) try { render(true); } catch (e) {} try { syncPlayer(); } catch (e) {} try { if (navigator.vibrate && !reduced) navigator.vibrate(8); } catch (e) {} renderSheet(); if (after) toast(after, "win"); }
const CM_ACT = {
  chamber: d => { openSheet({ type: "chamber", tab: d && d.v || "out" }); },
  cmTab: d => { if (!sheet || sheet.type !== "chamber") return; sheet.tab = d.v; sheet.f = "all"; sheet.sk = sheet.sid = null; sheet.arm = null; renderSheet(); },
  cmFilt: d => { if (sheet) { sheet.f = d.v; renderSheet(); } },
  cmAll: () => { if (sheet) { sheet.oall = !sheet.oall; renderSheet(); } },
  cmOld: () => { openSheet({ type: "wardrobe", k: "banner" }); },
  cmZoom: () => { if (sheet) { sheet.zoom = !sheet.zoom; renderSheet(); } },
  cmCmp: () => { if (sheet) { sheet.cmp = sheet.cmp === 0 ? 1 : 0; renderSheet(); } },
  cmCalm: () => { const M = cmOf(); M.calm = M.calm ? 0 : 1; dirty(); renderSheet(); },
  cmPf: () => { const M = cmOf(); M.pf = M.pf ? 0 : 1; if (M.pf) cmApplyAvatar(); cmCommit(M.pf ? "Your portrait now follows your Chamber look." : "Your portrait stays as you chose it."); },
  cmTry: d => { if (!sheet || sheet.type !== "chamber") return; const M = cmOf(), k = d.k, id = k === "p" ? +d.id : d.id, tr = sheet.tr = sheet.tr || {};
    if (k === "o" && id) { const o = CM_OBY[id]; if (!o) return; if (o.c !== cmLook().c) { tr.c = o.c; tr.p = 0; } if (sheet.tab !== "out" && sheet.tab !== "col") sheet.tab = "out"; }
    if (k === "c") { if (id !== cmLook().c) { tr.o = ""; tr.p = 0; } }
    tr[k] = id; for (const kk of Object.keys(tr)) if (tr[kk] === M.eq[kk]) delete tr[kk];
    if (["o", "au", "cp", "bg"].includes(k) && id) { M.seen[k + ":" + id] = 1; sheet.sk = k; sheet.sid = id; } else { sheet.sk = sheet.sid = null; } sheet.arm = null; renderSheet(); },
  cmRevert: () => { if (sheet) { sheet.tr = {}; sheet.sk = sheet.sid = null; renderSheet(); } },
  cmSave: () => { if (!sheet || !sheet.tr) return; const M = cmOf(), tr = sheet.tr; let n = 0, skip = 0;
    for (const k of ["c", "p", "o", "au", "cp", "bg"]) { if (tr[k] === undefined) continue; if (cmHas(k, tr[k])) { M.eq[k] = tr[k]; n++; } else skip++; }
    if (M.eq.o && CM_OBY[M.eq.o] && CM_OBY[M.eq.o].c !== M.eq.c) M.eq.o = ""; sheet.tr = {}; cmCommit(n ? `Look saved${skip ? ` · ${skip} item${skip > 1 ? "s" : ""} you don't own yet left out` : ""}.` : ""); },
  cmBuy: d => { const it = cmItem(d.k, d.id); if (!it || !it.get || !it.get.vt || cmHas(d.k, d.id) || (d.k === "o" && !it.art)) return; const key = d.k + ":" + d.id;
    if (sheet.arm !== key) { sheet.arm = key; renderSheet(); return; } sheet.arm = null; if ((S.vtok || 0) < it.get.vt) { toast("Not enough Void Tokens.", "bad"); renderSheet(); return; }
    S.vtok -= it.get.vt; cmOf().own[key] = 1; try { SFX.fanfare(true); } catch (e) {} cmCommit(`${it.n} is yours. Save the look to wear it.`); },
  cmFav: d => { const M = cmOf(), key = d.k + ":" + d.id; if (M.fav[key]) delete M.fav[key]; else M.fav[key] = 1; dirty(); renderSheet(); },
  cmLoSave: d => { const M = cmOf(), i = +d.i; if (!M.lo[i]) return; const e = M.eq, C = cosOf(); M.lo[i].l = { c: e.c, o: e.o || "", p: e.p || 0, au: e.au || "", cp: e.cp || "", bg: e.bg || "deck", banner: C.eq.banner || null, frame: C.eq.frame || null }; cmCommit(`Saved to ${M.lo[i].n}.`); },
  cmLoUse: d => { const M = cmOf(), x = M.lo[+d.i]; if (!x || !x.l) return; const l = x.l, C = cosOf(); let skip = 0;
    for (const k of ["c", "p", "o", "au", "cp", "bg"]) { if (l[k] === undefined) continue; if (cmHas(k, l[k])) M.eq[k] = l[k]; else skip++; }
    for (const k of ["banner", "frame"]) { if (l[k] === null) delete C.eq[k]; else if (l[k] && C.own[l[k]]) C.eq[k] = l[k]; }
    if (sheet) sheet.tr = {}; cmCommit(`Wearing ${x.n}${skip ? ` · ${skip} item${skip > 1 ? "s" : ""} no longer available left out` : ""}.`); },
  cmLoDup: d => { const M = cmOf(), i = +d.i, j = M.lo.findIndex(x => !x.l); if (!M.lo[i] || !M.lo[i].l) return; if (j < 0) { toast("Every loadout slot is in use. Clear one first.", "bad"); return; } M.lo[j].l = { ...M.lo[i].l }; cmCommit(`Copied to ${M.lo[j].n}.`); },
  cmLoDel: d => { const M = cmOf(), i = +d.i; if (!M.lo[i]) return; if (sheet.arm !== "lo" + i) { sheet.arm = "lo" + i; toast("Tap ✕ again to clear this loadout.", ""); return; } sheet.arm = null; M.lo[i] = { n: CM_LO[i], l: null }; cmCommit(""); },
};
/* your commander on a profile: full body, in their chamber */
function cmShowcase(uid, me) { const P = me ? null : (G.players || {})[uid], L = me ? cmPub() : P && P.cm; if (!L) return me ? `<button class="btn amber wide" data-act="chamber">◈ Commander Chamber</button>` : "";
  const O = L.o && CM_OBY[L.o]; return `<div class="cmshow">${cmStage(L, { mini: 1, calm: 1 })}<div class="cmshowt"><b>${esc(O ? O.n : cmCmdName(L.c))}</b><small>${O ? esc(cmCmdName(L.c)) + " · " + cmRar(O.r)[0] : esc(CM_CMD[L.c] ? CM_CMD[L.c].tag : "")}</small>${me ? `<button class="btn amber sm" data-act="chamber">◈ Commander Chamber</button>` : ""}</div></div>`; }
Object.assign(ACT, CM_ACT, { wardrobe: CM_ACT.chamber });
/* the Chamber's look */
{ const css = `
.cmhd{padding-bottom:6px}
.cmwrap{position:relative;margin:0 -4px}
.cmst{position:relative;height:min(52vh,520px);min-height:320px;border-radius:16px;overflow:hidden;isolation:isolate;background:radial-gradient(120% 80% at 50% 20%,var(--b1),var(--b0) 70%);border:1px solid color-mix(in srgb,var(--b2) 30%,transparent);box-shadow:inset 0 0 60px rgba(0,0,0,.6)}
.cmst.mini{height:300px;min-height:0;border-radius:14px}
.cmsky{position:absolute;inset:0;background:radial-gradient(1px 1px at 12% 18%,#fff8,transparent),radial-gradient(1px 1px at 72% 12%,#fff9,transparent),radial-gradient(1.4px 1.4px at 86% 36%,#fffa,transparent),radial-gradient(1px 1px at 30% 40%,#fff6,transparent),radial-gradient(1px 1px at 58% 28%,#fff7,transparent),radial-gradient(1.2px 1.2px at 8% 52%,#fff8,transparent),radial-gradient(1px 1px at 92% 60%,#fff6,transparent),radial-gradient(60% 40% at 50% 100%,color-mix(in srgb,var(--b2) 22%,transparent),transparent)}
.cmpl{position:absolute;width:118%;max-width:none;left:-9%;top:-30%;opacity:.5;filter:saturate(1.1) blur(.5px);animation:cmspin 600s linear infinite;pointer-events:none;-webkit-mask-image:radial-gradient(closest-side,#000 70%,transparent);mask-image:radial-gradient(closest-side,#000 70%,transparent)}
.cmarch{position:absolute;left:-12%;right:-12%;top:4%;height:150%;border-radius:50%;border:2px solid color-mix(in srgb,var(--b2) 35%,transparent);box-shadow:0 0 24px color-mix(in srgb,var(--b2) 25%,transparent),inset 0 0 40px rgba(0,0,0,.5);pointer-events:none}
.cmarch::after{content:"";position:absolute;inset:14px;border-radius:50%;border:1px dashed color-mix(in srgb,var(--b2) 25%,transparent)}
.cmpx{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.cmau{position:absolute;left:50%;bottom:14%;width:72%;aspect-ratio:1;transform:translate(-50%,8%);z-index:1;pointer-events:none}
.cmau i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--a1) 55%,transparent),color-mix(in srgb,var(--a2) 22%,transparent) 55%,transparent 72%);animation:cmbreath 7s ease-in-out infinite}
.cmau b{position:absolute;inset:6%;border-radius:50%;border:2px solid color-mix(in srgb,var(--a1) 60%,transparent);box-shadow:0 0 18px var(--a1);opacity:.55;animation:cmspin 70s linear infinite}
.cmau.grid b{border-radius:6%;inset:20%;border-width:1px;box-shadow:0 0 6px var(--a1);opacity:.5;animation:cmspin 120s linear infinite}
.cmau.grid b::after{content:"";position:absolute;inset:12%;border:1px solid color-mix(in srgb,var(--a1) 70%,transparent);border-radius:6%;transform:rotate(45deg)}
.cmau.rays i{background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--a1) 40%,transparent) 0 4deg,transparent 4deg 18deg);-webkit-mask-image:radial-gradient(closest-side,#000 25%,transparent 72%);mask-image:radial-gradient(closest-side,#000 25%,transparent 72%);animation:cmspin 120s linear infinite}
.cmau.pulse b{animation:cmpulse 5s ease-in-out infinite}
.cmau.wave b{border-style:dashed;animation:cmspin 60s linear infinite reverse}
.cmau.ember i{background:radial-gradient(closest-side,color-mix(in srgb,var(--a1) 60%,transparent),color-mix(in srgb,var(--a2) 35%,transparent) 50%,transparent 72%)}
.cmau.iris b{border:3px solid transparent;background:conic-gradient(var(--a1),var(--a2),#fff6,var(--a1)) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:cmspin 50s linear infinite}
.cmau.ring i{background:radial-gradient(closest-side,transparent 52%,color-mix(in srgb,var(--a1) 70%,transparent) 60%,transparent 68%)}
.cmau.ring b{border-color:var(--a2);box-shadow:0 0 30px var(--a1)}
.cmplat{position:absolute;left:50%;bottom:7%;width:68%;height:11%;transform:translateX(-50%);z-index:2;pointer-events:none}
.cmplat i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--b2) 40%,transparent),color-mix(in srgb,var(--b2) 10%,transparent) 70%,transparent);border:1px solid color-mix(in srgb,var(--b2) 55%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--b2) 45%,transparent),inset 0 0 14px color-mix(in srgb,var(--b2) 35%,transparent)}
.cmplat b{position:absolute;inset:18% 10%;border-radius:50%;border:1px dashed color-mix(in srgb,var(--b2) 60%,transparent);animation:cmspin 80s linear infinite}
.cmst::after{content:"";position:absolute;left:0;right:0;bottom:0;height:13%;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(2,4,10,.55));z-index:2;pointer-events:none}
.cmfw{position:absolute;left:0;right:0;top:4%;bottom:12%;z-index:4;display:flex;justify-content:center;align-items:flex-end;pointer-events:none;transition:transform .7s cubic-bezier(.2,.7,.2,1);transform-origin:50% 6%}
.cmst.zoom .cmfw{transform:scale(2.1)}
.cmfig{height:100%;width:auto;max-width:96%;object-fit:contain;object-position:bottom;position:relative;filter:drop-shadow(0 0 14px color-mix(in srgb,var(--a1) 30%,transparent)) drop-shadow(0 8px 10px rgba(0,0,0,.5));animation:cmidle 8s ease-in-out infinite;transform-origin:50% 100%}
.cmrf{position:absolute;bottom:0;height:100%;width:auto;max-width:96%;object-fit:contain;transform:scaleY(-1) translateY(-100%);transform-origin:50% 100%;opacity:.2;-webkit-mask-image:linear-gradient(0deg,transparent 78%,#000 100%);mask-image:linear-gradient(0deg,transparent 78%,#000 100%);filter:blur(1px)}
.cmst.studio .cmfig,.cmst.studio .cmrf{filter:brightness(.18) saturate(0) drop-shadow(0 0 1px var(--a1))}
.cmstu{position:absolute;left:12px;right:12px;top:42%;z-index:6;text-align:center;display:flex;flex-direction:column;gap:3px;text-shadow:0 2px 8px #000}
.cmstu b{font-size:18px}.cmstu small{opacity:.8}
.cmst.mat:not(.in) .cmfw{opacity:0}
.cmst.mat.in .cmfig{animation:cmmat 1.25s cubic-bezier(.3,.6,.2,1) both,cmidle 8s ease-in-out 1.25s infinite}
.cmscan{position:absolute;left:8%;right:8%;height:2px;bottom:0;opacity:0;background:linear-gradient(90deg,transparent,var(--a1),#fff,var(--a1),transparent);box-shadow:0 0 14px var(--a1);z-index:5}
.cmst.in .cmscan{animation:cmscan 1.25s cubic-bezier(.3,.6,.2,1) both}
.cmcp{position:absolute;right:12%;top:20%;width:46px;height:46px;z-index:5;pointer-events:none;animation:cmbob 7s ease-in-out infinite}
.cmst.zoom .cmcp{opacity:0}
.cmcp.orb i{position:absolute;inset:8px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,var(--cc) 40%,color-mix(in srgb,var(--cc) 30%,#000) 75%);box-shadow:0 0 16px var(--cc),0 0 40px color-mix(in srgb,var(--cc) 50%,transparent)}
.cmcp.dm i{position:absolute;inset:7px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#2a1440,#05020a 70%);box-shadow:0 0 0 2px color-mix(in srgb,var(--cc) 50%,transparent),0 0 20px var(--cc)}
.cmcp.cube{perspective:240px}
.cmcp.cube .cb{position:absolute;left:11px;top:11px;width:24px;height:24px;transform-style:preserve-3d;animation:cmcube 26s linear infinite}
.cmcp.cube .cb i{position:absolute;inset:0;background:rgba(4,20,10,.85);border:1px solid var(--cc);box-shadow:0 0 8px var(--cc),inset 0 0 6px color-mix(in srgb,var(--cc) 50%,transparent)}
.cmcp.cube .cb i:nth-child(1){transform:translateZ(12px)}.cmcp.cube .cb i:nth-child(2){transform:rotateY(180deg) translateZ(12px)}.cmcp.cube .cb i:nth-child(3){transform:rotateY(90deg) translateZ(12px)}.cmcp.cube .cb i:nth-child(4){transform:rotateY(-90deg) translateZ(12px)}.cmcp.cube .cb i:nth-child(5){transform:rotateX(90deg) translateZ(12px)}.cmcp.cube .cb i:nth-child(6){transform:rotateX(-90deg) translateZ(12px)}
.cmcp.shards i{position:absolute;width:10px;height:22px;background:linear-gradient(160deg,#fff,var(--cc) 45%,color-mix(in srgb,var(--cc) 30%,#000));clip-path:polygon(50% 0,100% 40%,50% 100%,0 40%);filter:drop-shadow(0 0 5px var(--cc));animation:cmbob 6s ease-in-out infinite}
.cmcp.shards i:nth-child(1){left:4px;top:10px}.cmcp.shards i:nth-child(2){left:18px;top:0;animation-delay:-2s}.cmcp.shards i:nth-child(3){left:32px;top:14px;animation-delay:-4s}
.cmcp.galaxy i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent,color-mix(in srgb,var(--cc) 70%,transparent),transparent 30%,color-mix(in srgb,var(--cc) 60%,transparent) 50%,transparent 80%);-webkit-mask-image:radial-gradient(closest-side,#000 35%,transparent);mask-image:radial-gradient(closest-side,#000 35%,transparent);transform:rotateX(60deg);animation:cmspin 40s linear infinite}
.cmcp.galaxy b{position:absolute;left:19px;top:19px;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 10px var(--cc)}
.cmcp.eye i{position:absolute;inset:9px 3px;border-radius:50%/50%;background:radial-gradient(circle,#160a00 18%,var(--cc) 22%,color-mix(in srgb,var(--cc) 40%,#000) 45%,#f6ecd8 50%,#d8c8a8 80%);clip-path:ellipse(50% 42% at 50% 50%);box-shadow:0 0 14px var(--cc)}
.cmcp.eye b{position:absolute;inset:0;border-radius:50%;border:1px solid color-mix(in srgb,var(--cc) 70%,transparent);animation:cmspin 30s linear infinite}
.cmtools{position:absolute;right:8px;top:8px;z-index:7;display:flex;flex-direction:column;gap:6px}
.cmtools button{width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(4,8,16,.55);color:#e8f4ff;font-size:17px;backdrop-filter:blur(6px)}
.cmtools button.on{border-color:var(--acc);color:var(--acc)}
.cmcmpv{position:absolute;left:8px;top:8px;z-index:7;width:64px;padding:4px;border-radius:10px;background:rgba(4,8,16,.6);border:1px solid rgba(255,255,255,.18);text-align:center}
.cmcmpv img{height:110px;width:auto;display:block;margin:0 auto}.cmcmpv small{font-size:10px;opacity:.8}
.cminfo{display:flex;align-items:center;gap:10px;padding:10px 4px 4px}
.cminfo>div>b{display:block;font-size:17px;letter-spacing:.2px}.cminfo small{display:block;opacity:.8;font-size:12px}
.cmbar{margin-top:6px}
.cmtabs{display:flex;gap:6px;overflow-x:auto;padding:10px 0 6px;scrollbar-width:none;position:sticky;top:0;z-index:3;background:var(--sheetbg,rgba(8,12,22,.96))}
.cmtabs::-webkit-scrollbar{display:none}
.cmtabs button{flex:none;display:flex;align-items:center;gap:5px;padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font-size:13px;white-space:nowrap}
.cmtabs button.on{border-color:#7af4ff;background:rgba(122,244,255,.12);color:#bff7ff}
.cmtabs i{font-style:normal;opacity:.85}
.cmbody{padding-top:4px}
.cmdesc{opacity:.8;font-size:13px;margin:6px 0 10px}
.cmrow{display:flex;gap:8px;align-items:center;margin-bottom:8px}.cmrow .minput{flex:1;min-width:0}
.cmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px}
.cmgrid.c3{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}
.cmcard{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 6px 18px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 35%,rgba(255,255,255,.08));background:linear-gradient(180deg,color-mix(in srgb,var(--rc) 10%,rgba(10,16,28,.9)),rgba(6,10,18,.95));color:inherit;min-width:0;text-align:center}
.cmcard.sel{border-color:var(--rc);box-shadow:0 0 0 1px var(--rc),0 0 16px color-mix(in srgb,var(--rc) 40%,transparent)}
.cmcard.on::before{content:"";position:absolute;inset:3px;border-radius:9px;border:1px solid rgba(122,255,170,.5);pointer-events:none}
.cmcard .cmci{height:120px;display:flex;align-items:flex-end;justify-content:center}
.cmcard .cmci img{height:120px;width:auto;max-width:100%;object-fit:contain}
.cmcard b{font-size:12px;line-height:1.2;overflow-wrap:anywhere}
.cmcard small{font-size:10.5px;opacity:.75;line-height:1.2}
.cmcard.lock .cmci{opacity:.75}
.cmcard .cmrar{position:absolute;left:0;right:0;bottom:4px;font-style:normal;font-size:9px;letter-spacing:1.2px;text-transform:uppercase;color:var(--rc);opacity:.9}
.cmcard .cmfav{position:absolute;right:6px;top:4px;font-style:normal;color:#ffd36b;font-size:12px}
.cmsw{display:block;width:84px;height:84px;border-radius:50%;margin:10px auto 0;position:relative;overflow:hidden}
.cmsw.au{background:radial-gradient(closest-side,var(--a1),color-mix(in srgb,var(--a2) 60%,transparent) 60%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--a1) 50%,transparent)}
.cmsw.bgw{border-radius:12px;width:92px;background:radial-gradient(120% 80% at 50% 20%,var(--b1),var(--b0) 70%);border:1px solid color-mix(in srgb,var(--b2) 40%,transparent)}
.cmsw.bgw img{position:absolute;width:140%;max-width:none;left:-20%;top:-35%;opacity:.7}
.cmsw.none{display:grid;place-items:center;font-style:normal;font-size:28px;opacity:.5;border:1px dashed rgba(255,255,255,.2)}
.cmsw.cpw{overflow:visible;background:radial-gradient(closest-side,rgba(255,255,255,.06),transparent)}.cmsw.cpw .cmcp{left:19px;top:19px;right:auto}
.cmsel{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px;margin:0 0 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 40%,transparent);background:color-mix(in srgb,var(--rc) 8%,rgba(6,10,18,.9))}
.cmsel>div:first-child{min-width:0}.cmsel b{display:block}.cmsel small{display:block;opacity:.8;font-size:12px;line-height:1.35}
.cmsb{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:none}
.cmlos{display:flex;flex-direction:column;gap:8px}
.cmlo{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}
.cmlo img{height:64px;width:40px;object-fit:contain;flex:none}.cmlo>i{width:40px;text-align:center;font-style:normal;opacity:.4;font-size:22px;flex:none}
.cmlot{flex:1;min-width:0}.cmlot .minput{width:100%;padding:5px 8px;font-size:14px}.cmlot small{display:block;opacity:.7;font-size:11px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cmlob{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;max-width:46%}
.cmcol{padding:10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--cc) 30%,transparent);background:color-mix(in srgb,var(--cc) 6%,rgba(6,10,18,.9));margin-bottom:8px}
.cmcoh{display:flex;justify-content:space-between;align-items:baseline}.cmcoh b{color:var(--cc)}
.cmbarp{height:4px;border-radius:4px;background:rgba(255,255,255,.08);margin:6px 0}.cmbarp i{display:block;height:100%;border-radius:4px;background:var(--cc)}
.cmcos{display:flex;gap:6px;overflow-x:auto;margin-top:8px;scrollbar-width:thin}
.cmco{flex:none;width:44px;height:70px;border-radius:8px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.3);padding:2px}.cmco.own{border-color:var(--cc)}
.cmco img{height:100%;width:100%;object-fit:contain}
.cmshow{position:relative;margin:10px 0}
.cmshowt{position:absolute;left:10px;right:10px;bottom:10px;z-index:8;display:flex;flex-wrap:wrap;align-items:flex-end;gap:2px 10px;text-shadow:0 2px 6px #000}
.cmshowt b{flex-basis:100%;font-size:15px}.cmshowt small{flex:1;min-width:0;opacity:.85}
.cmst.calm .cmfig,.cmst.calm .cmau i,.cmst.calm .cmau b,.cmst.calm .cmpl,.cmst.calm .cmplat b,.cmst.calm .cmcp,.cmst.calm .cmcp *{animation:none!important}
@keyframes cmspin{to{transform:rotate(360deg)}}
@keyframes cmidle{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-.35%) scale(1.004,1.007)}}
@keyframes cmbreath{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.035)}}
@keyframes cmpulse{0%,100%{opacity:.35;transform:scale(.97)}50%{opacity:.8;transform:scale(1.03)}}
@keyframes cmbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes cmcube{from{transform:rotateX(-24deg) rotateY(0)}to{transform:rotateX(-24deg) rotateY(360deg)}}
@keyframes cmmat{0%{clip-path:inset(100% 0 0 0);filter:brightness(2.2) saturate(.2)}70%{clip-path:inset(0 0 0 0);filter:brightness(1.4)}100%{clip-path:inset(0 0 0 0)}}
@keyframes cmscan{0%{bottom:0;opacity:1}80%{bottom:100%;opacity:1}100%{bottom:100%;opacity:0}}
@media (prefers-reduced-motion:reduce){.cmst *{animation:none!important;transition:none!important}}`;
  const el = document.createElement("style"); el.id = "cmcss"; el.textContent = css; document.head.appendChild(el); }
