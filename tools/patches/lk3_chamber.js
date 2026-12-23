/* ---------- v1296 THE LOCKER ABSORBS THE COMMANDER CHAMBER (owner: "I want the locker to absorb and replace the commander chamber, how
   can we do it elegantly", then "Do it"). One door: every way into the Chamber (the profile card's buttons, menus, the New inbox, links)
   opens the Locker on the right slot. The Locker's Commander preview is the Chamber: your backdrop behind your commander, your arrival
   playing as the Locker opens (slower, a soft glow instead of the old bright reveal, nothing grows), and the Chamber's four tools on the
   preview: inspect up close, compare with your look while trying something on, replay the arrival, calm motion. The Chamber's own
   features move in: the companion bond card, evolving progress, favourites, filters and search on long lists, six loadouts (three in the
   slot row, three more behind "+3", with the alliance uniform), Collections and Craft as pages inside the Locker. The Display slot that
   was called "Chamber" is now "Backdrop". ---------- */
const LK3_TAB = { cmd: ["cm", "c"], out: ["cm", "o"], pose: ["cm", "p"], au: ["cm", "au"], cp: ["cm", "cp"], ev: ["cm", "ev"], bg: ["cm", "bg"], en: ["cm", "en"], pal: ["cm", "pal"], fin: ["cm", "fin"] };
try { const b = lk2Slot("disp", "bg"); if (b) { b[1] = "Backdrop"; b[2][0].n = "Backdrop"; } const a = lk2Slot("ship", "arr"); if (a) a[2].forEach(p => { if (p.src === "cm" && p.k === "en") p.n = "Commander"; }); } catch (e) {}
/* every Chamber tab has a home in the Locker */
function lk3Go(tab, sel) { tab = tab || "out"; try { lk2St().hp = ""; } catch (e) {}
  if (tab === "col" || tab === "craft") { lk2Open({ tab: "hold" }); lk2St().hp = tab; lk2R(); return; }
  if (tab === "lo") { lk2Open({ view: "cmd" }); lk2St().lo = 99; lk2R(); return; }
  if (tab === "old") { lk2Open({ view: "disp" }); return; }
  const m = LK3_TAB[tab], f = m && lk2Find(m[0], m[1]); lk2Open(f ? { view: f[0], slot: f[1], part: f[2], sel: sel != null ? String(sel) : null } : { view: "cmd" }); }
{ const o0 = openSheet; openSheet = function (s0) { if (s0 && s0.type === "chamber") { lk3Go(s0.tab); return; } return o0.apply(this, arguments); }; }
{ const g0 = lk2GoType; lk2GoType = function (t, pr) { if (t === "chamber") return lk3Go((pr || {}).tab, (pr || {}).sel); return g0.apply(this, arguments); }; try { lkGoType = lk2GoType; } catch (e) {} }
{ const s0 = cmShowcase; cmShowcase = function () { return String(s0.apply(this, arguments)).split("◈ Commander Chamber").join("◈ Locker"); }; }
/* the arrival plays as the Locker opens on your commander */
function lk3PlayArr(force) { G.lk3play = performance.now(); G.lk3in = 0; G.lk3force = !!force; clearTimeout(G.lk3pt); lk3Stop(6000); }
function lk3Stop(ms) { clearTimeout(G.lk3pt); G.lk3pt = setTimeout(() => { G.lk3play = 0; G.lk3force = 0; G.lk3in = 0; lk2R(); }, ms); }
function lk3In() { if (G.lk3in) return; G.lk3in = 1; lk3Stop(2900); }
{ const o0 = lk2Open; lk2Open = function (o) { const fresh = !(sheet && sheet.type === "lk2"), r = o0.apply(this, arguments); try { const st = lk2St(); if (fresh && st.view === "cmd" && st.tab === "style" && !st.slot) lk3PlayArr(); } catch (e) {} return r; }; }
/* favourites: the Chamber's own for commander pieces, a Locker list for the rest */
const lk3FavK = (p, id) => p.src === "cm" ? p.k + ":" + id : p.src + ":" + p.k + ":" + id;
const lk3IsFav = (p, id) => !!id && !!(p.src === "cm" ? cmOf().fav : (S.lk3fav || {}))[lk3FavK(p, id)];
function lk3FavTog(p, id) { const o = p.src === "cm" ? cmOf().fav : (S.lk3fav = S.lk3fav || {}), k = lk3FavK(p, id); if (o[k]) delete o[k]; else o[k] = 1; dirty(); }
/* ---------- the Commander stage is the Chamber ---------- */
function lk3Cm(L, mat, tried) { const st = lk2St(), M = cmOf(), calm = reduced || !!M.calm, e = M.eq;
  let h = cmStage(L, { calm, mat: mat ? 1 : 0, zoom: !!st.zoom }); if (mat && G.lk3in) h = h.replace('class="cmst', 'class="cmst in');
  const now = tried && st.cmp !== 0 ? `<div class="lk3now"><img src="${cmThumb(e.c, e.o, e.p)}" alt=""><small>Now</small></div>` : "";
  const tools = `<div class="lk3tools"><button class="${st.zoom ? "on" : ""}" data-act="lk3Zoom" aria-label="${st.zoom ? "Zoom out" : "Inspect up close"}">${st.zoom ? "⊖" : "⊕"}</button>${tried ? `<button class="${st.cmp !== 0 ? "on" : ""}" data-act="lk3Cmp" aria-label="Compare with your look">⇄</button>` : ""}<button data-act="lk3Play" aria-label="Play the arrival again">▶</button><button class="${calm ? "on" : ""}" data-act="lk3Calm" aria-label="Calm motion"${reduced ? " disabled" : ""}>☾</button></div>`;
  return `<div class="lk2cm${mat ? " mat" : ""}${calm ? " calm" : ""}">${h}${now}${tools}</div>`; }
{ const s0 = lk2Stage; lk2Stage = function () { const st = lk2St(), M = cmOf(), calm = reduced || !!M.calm, tn = performance.now();
    const cm = (L, tried, enKey) => { if (enKey !== undefined && enKey !== G.lk3en) { G.lk3en = enKey; lk3PlayArr(true); } const mat = !!G.lk3play && (!calm || G.lk3force); return { html: lk3Cm(L, mat, tried), mode: "cm" }; };
    if (st.lo >= 0) { const x = M.lo[st.lo], l = x && x.l; return cm(lk2CmL(l ? Object.fromEntries(CM_K.filter(k => l[k] !== undefined).map(k => [k, l[k]])) : {}), !!l); }
    const c = lk2Cur(), p = c.p, x = c.x;
    if (p && p.src === "cm") { const id = x ? x.id : ""; if (p.k === "en") return cm(lk2CmL({ en: id || M.eq.en }), !!x && !x.on, "en:" + id); return cm(lk2CmL(lk2CmTry(p.k, id)), !!x && !x.on); }
    if (!p && st.view === "cmd") { const L = lk2CmL(); try { const U = M.uw && cmUni(); if (U) { if (U.pal) L.pal = U.pal; if (U.bg) L.bg = U.bg; if (U.au) L.au = U.au; L.al = "std"; } } catch (e) {} return cm(L, false); }
    return s0.apply(this, arguments); }; }
{ const a0 = lk2After; lk2After = function () { const r = a0.apply(this, arguments); try { const st = document.querySelector("#sheetwrap .lk2cm.mat .cmst.mat"); if (st) { if (st.classList.contains("in")) lk3In(); else { const f = st.querySelector(".cmfig"); if (f) { f.addEventListener("load", () => setTimeout(lk3In, 0), { once: true }); new MutationObserver((m, o) => { if (st.classList.contains("in")) { o.disconnect(); lk3In(); } }).observe(st, { attributes: true, attributeFilter: ["class"] }); } } } } catch (e) {} return r; }; }
/* ---------- the drawers: filters and search on long lists, favourites, evolving progress, the portrait toggle ---------- */
{ const c0 = lk2Cur; lk2Cur = function () { const r = c0.apply(this, arguments), st = lk2St(); if (!r.p || !r.L) return r; const f = st.f || "all", q = (st.q || "").trim().toLowerCase(); if (f === "all" && !q) return r;
    const L = r.L.filter(y => (f === "own" ? y.own : f === "lock" ? !y.own : f === "fav" ? lk3IsFav(r.p, y.id) : true) && (!q || String(y.n).toLowerCase().includes(q))); return Object.assign({}, r, { L }); }; }
{ const t0 = lk2Tile; lk2Tile = function (x) { let h = t0.apply(this, arguments); h = h.replace('<button class="lk2t', `<button data-n="${esc(String(x.n).toLowerCase())}" class="lk2t`); if (G.lk3p && !x.none && lk3IsFav(G.lk3p, x.id)) h = h.replace('<span class="lk2ta">', '<span class="lk2ta"><em class="lk3star">★</em>'); return h; }; }
{ const f0 = lk2Foot; lk2Foot = function (p, x) { let h = f0.apply(this, arguments); const fv = x && !x.none && lk3IsFav(p, x.id), star = x && !x.none ? `<button class="btn ghost sm lk2more lk3fav${fv ? " on" : ""}" data-act="lk3Fav" aria-label="${fv ? "Remove from favourites" : "Add to favourites"}">${fv ? "★" : "☆"}</button>` : "";
    const rx = /<button class="btn ghost sm lk2more" data-act="lk2More"[^>]*>⋯<\/button>/; return p.src === "cm" ? h.replace(rx, star) : h.replace(rx, m => m + star); }; }
function lk3EvoCard(x) { let e = null; const P = x && cmEvParse(x.id); if (P) e = P.e; else { let best = -1; for (const v of CM_EVO) { const a = cmEvoAt(v.id); if (a.st >= 5) continue; const pr = (v.tiers[a.st - 1] || 0), k = (a.v - pr) / Math.max(1, v.tiers[a.st] - pr) + a.st; if (k > best) { best = k; e = v; } } e = e || CM_EVO[0]; } if (!e) return "";
  const a = cmEvoAt(e.id), nx = e.tiers[a.st], pr = e.tiers[a.st - 1] || 0, pct = a.st >= 5 ? 100 : Math.max(0, Math.min(100, (a.v - pr) / Math.max(1, nx - pr) * 100)), R = ["I", "II", "III", "IV", "V"];
  return `<div class="lk3evo" style="--e1:${e.c1};--e2:${e.c2}"><div class="lk3evh"><b>${esc(e.n)}</b><small>Stage ${a.st} of 5</small></div><i><u style="width:${pct.toFixed(0)}%"></u></i><small>${esc(e.what)}: <b>${fmt(a.v)}</b>${a.st < 5 ? ` · stage ${R[a.st]} at ${fmt(nx)}` : " · complete"}${a.st >= 5 && e.title ? ` · title ${esc(e.title)}` : ""}</small></div>`; }
{ const d0 = lk2Drawer; lk2Drawer = function () { const st = lk2St(); if (st.lo === 99) return lk3LoPanel(); if (st.lo >= 0) return d0.apply(this, arguments);
    const c = lk2Cur(); G.lk3p = c.p; let h; try { h = d0.apply(this, arguments); } finally { G.lk3p = null; } if (!c.p) return h; let top = ""; const M = cmOf();
    if (lk2Items(c.p).length > 14) top += `<div class="lk3fr"><div class="lk3fc">${[["all", "All"], ["own", "Yours"], ["lock", "Locked"], ["fav", "★"]].map(([v, t]) => `<button class="${(st.f || "all") === v ? "on" : ""}" data-act="lk3F" data-v="${v}" aria-label="${v === "fav" ? "Favourites" : t}">${t}</button>`).join("")}</div><input class="minput lk3q" type="search" placeholder="Search" value="${esc(st.q || "")}" autocomplete="off" aria-label="Search ${esc(c.p.n)}"></div>`;
    if (c.p.src === "cm" && c.p.k === "ev") top += lk3EvoCard(c.x);
    if (c.p.src === "cm" && c.p.k === "cp") top += lk3BondCard();
    if (c.p.src === "av") top += `<button class="toggle lk3tg${M.pf ? " on" : ""}" data-act="cmPf" aria-pressed="${!!M.pf}"><span>Portrait follows your commander's look</span><span class="sw"></span></button>`;
    if (!c.L.length) h = h.replace('<div class="lk2grid"', '<div class="lk2grid"><p class="lk2note">Nothing here with this filter.</p></div><div hidden class="lk2grid"');
    return top ? h.replace('<div class="lk2grid"', top + '<div class="lk2grid"') : h; }; }
document.addEventListener("input", e => { const el = e.target; if (!el || !sheet || sheet.type !== "lk2") return;
  if (el.classList.contains("lk3q")) { const st = lk2St(); st.q = el.value; const q = el.value.trim().toLowerCase(); document.querySelectorAll("#sheetwrap .lk2grid .lk2t").forEach(t => { t.hidden = !!q && !(t.dataset.n || "").includes(q); }); }
  if (el.classList.contains("lk3lon")) { const M = cmOf(), i = +el.dataset.lo; if (M.lo[i]) { M.lo[i].n = el.value.replace(/[\u0000-\u001f<>]/g, "").slice(0, 18) || CM_LO[i]; dirty(); } } });
/* the companion bond in one line: level, progress, the next reward; the full card is one tap away */
function lk3BondCard() { const M = cmOf(), id = M.eq && M.eq.cp, it = id && CM_CP.find(x => x.id === id); if (!it) return `<div class="lk3evo lk3bond" style="--e1:#c9a6ff;--e2:#7af4ff"><div class="lk3evh"><b>Companion bond</b><small>none worn</small></div><small>Wear a companion and every battle builds your bond, up to level 10.</small></div>`;
  const b = cpBond(id), nx = CPB_P.find(([l]) => l > b.lv);
  return `<div class="lk3evo lk3bond" style="--e1:${it.c || "#c9a6ff"};--e2:#c9a6ff"><div class="lk3evh"><b>${esc(it.n)} · bond level ${b.lv}</b><button class="lk3cc" data-act="cpCard" data-id="${esc(id)}">Card ›</button></div><i><u style="width:${(b.p * 100).toFixed(0)}%"></u></i><small>${nx ? `Next at level ${nx[0]}: ${esc(nx[1])}` : "Fully bonded"}${b.nx ? ` · ${b.xp - CPB_T[b.lv - 1]} of ${b.nx - CPB_T[b.lv - 1]} · a won battle +3` : ""}</small></div>`; }
/* ---------- six loadouts: three in the row, three more behind +3, the alliance uniform with them ---------- */
{ const b0 = lk2LoBtns; lk2LoBtns = function () { const st = lk2St(), M = cmOf(), n = [3, 4, 5].filter(i => M.lo[i] && M.lo[i].l).length;
    return b0.apply(this, arguments) + `<button class="lk2slot lk2lo lk3more${st.lo === 99 || (st.lo >= 3 && st.lo < 6) ? " on" : ""}" data-act="lk3Los" aria-label="All six loadouts"><span class="lk2sa"><i class="lk2plus">+3</i>${n ? `<em class="lk2lon">${n}</em>` : ""}</span><b>More looks</b></button>`; }; }
function lk3LoPanel() { const M = cmOf(), n = M.lo.filter(x => x && x.l).length; let uni = ""; try { uni = cmUniHTML(M); } catch (e) {}
  const row = (x, i) => { const l = x && x.l, O = l && l.o && CM_OBY[l.o], sub = l ? [O ? O.n : cmCmdName(l.c), (CM_AU.find(a => a.id === l.au) || {}).n].filter(Boolean).join(" · ") : "Empty";
    return `<div class="lk3lo${l ? "" : " lk3loe"}"><button class="lk3lot" data-act="lk3LoPick" data-i="${i}" aria-label="Preview loadout ${i + 1}">${l ? `<img src="${cmThumb(l.c, l.o, l.p)}" alt="">` : `<i>${i + 1}</i>`}</button><div class="lk3loi"><input class="minput lk3lon" data-lo="${i}" maxlength="18" value="${esc(x ? x.n : "")}" aria-label="Loadout name"><small>${esc(sub)}</small></div><div class="lk3lob">${l ? `<button class="btn amber sm" data-act="lk3LoW" data-i="${i}">Wear</button>` : ""}<button class="btn ghost sm" data-act="lk3LoS" data-i="${i}">${l ? "Replace" : "Save"}</button></div></div>`; };
  return `<div class="lk2dr lk3all"><div class="lk2drh"><span><small>Loadouts</small><b>Six looks <em>${n} of 6 saved</em></b></span><button class="lk2drx" data-act="lk2Shut" aria-label="Close the drawer">✕</button></div>
    <div class="lk3los">${M.lo.slice(0, 6).map(row).join("")}${uni ? `<div class="lk3uni">${uni}</div>` : ""}<p class="lk2lop">Each loadout keeps your whole look: commander, outfit, pose, aura, companion, backdrop, colours, portrait, banner, frame, trails, lasers, Armory pieces, battle effects, emote and title.</p></div></div>`; }
/* ---------- Collections and Craft: pages inside the Locker ---------- */
{ const h0 = lk2HoldHTML; lk2HoldHTML = function () { const st = lk2St(); if (!st.hp) return h0.apply(this, arguments); let body = ""; try { body = cmTabHTML(st.hp === "craft" ? "craft" : "col", lk2CmL(), cmOf()).replace(/(<button class="toggle[^>]*><span>[^<]*<\/span>)<i><\/i>/g, '$1<span class="sw"></span>').split("Chamber look").join("Locker look"); } catch (e) { console.warn("lk3 hold", e); }
    return `<div class="lk3hp"><div class="lk3hph"><button class="lk3bk" data-act="lk3Hp" data-h="">‹ Hold</button><b>${st.hp === "craft" ? "Craft" : "Collections"}</b></div><div class="lk3hpb">${body}</div></div>`; }; }
setTimeout(() => { const A = Object.assign({}, ACT); Object.assign(ACT, {
  chamber: d => d && d.v ? lk3Go(d.v) : lk2Open({ view: "cmd" }),
  wardrobe: () => lk2Open({ view: "cmd" }),
  cmTab: d => { if (sheet && sheet.type === "lk2") return lk3Go(d.v); if (A.cmTab) return A.cmTab(d); },
  cmTry: d => { if (sheet && sheet.type === "lk2") return lk3Go(Object.keys(LK3_TAB).find(t => LK3_TAB[t][1] === d.k) || "out", d.id); if (A.cmTry) return A.cmTry(d); },
  cmPlay: () => { if (sheet && sheet.type === "lk2") { lk3PlayArr(true); lk2R(); return; } if (A.cmPlay) return A.cmPlay(); },
  lk2Hold: d => { if (d.h === "col" || d.h === "craft") { const st = lk2St(); st.tab = "hold"; st.hp = d.h; lk2R(); try { const b = document.querySelector("#sheetwrap .lk2hb"); if (b) b.scrollTop = 0; } catch (e) {} return; } return A.lk2Hold(d); },
  lk2Tab: d => { lk2St().hp = ""; return A.lk2Tab(d); },
  lk2View: d => { const r = A.lk2View(d); if (d.v === "cmd") { lk3PlayArr(); lk2R(); } return r; },
  lk2Slot: d => { const st = lk2St(); st.f = "all"; st.q = ""; return A.lk2Slot(d); },
  lk2Part: d => { const st = lk2St(); st.f = "all"; st.q = ""; return A.lk2Part(d); },
  lk2Pg: d => { if (d.g === "craft") { const st = lk2St(); st.tab = "hold"; st.hp = "craft"; st.slot = ""; st.lo = -1; lk2R(); return; } return A.lk2Pg(d); },
  lk2More: d => { const c = lk2Cur(); if (c.p && c.p.src === "cm") return; return A.lk2More(d); },
  lk3Hp: d => { const st = lk2St(); st.hp = d.h || ""; lk2R(); },
  lk3Zoom: () => { const st = lk2St(); st.zoom = !st.zoom; lk2R(); },
  lk3Cmp: () => { const st = lk2St(); st.cmp = st.cmp === 0 ? 1 : 0; lk2R(); },
  lk3Play: () => { lk3PlayArr(true); lk2R(); },
  lk3Calm: () => { const M = cmOf(); M.calm = M.calm ? 0 : 1; dirty(); lk2R(); },
  lk3F: d => { const st = lk2St(); st.f = d.v; lk2R(); },
  lk3Fav: () => { const c = lk2Cur(); if (!c.p || !c.x || c.x.none) return; lk3FavTog(c.p, c.x.id); lk2R(); },
  lk3Los: () => { const st = lk2St(); st.lo = st.lo === 99 ? -1 : 99; st.slot = ""; st.sel = null; lk2R(); },
  lk3LoPick: d => { const st = lk2St(); st.lo = +d.i; lk2R(); },
  lk3LoW: d => lk2LoWear(+d.i), lk3LoS: d => lk2LoSave(+d.i) }); }, 450);
document.head.insertAdjacentHTML("beforeend", `<style>
.lk2cm{position:relative}
.lk2cm .cmst.zoom .cmfw,.lk2cm.calm .cmfw{animation:none}
.lk2cm .cmst.mat.in .cmfig,.lk2cm .cmst.mat.in .cmfb>.cmfig{animation:lk3mat 2.4s cubic-bezier(.3,.6,.2,1) both!important}
.lk2cm .cmst.mat.in.en-military .cmfb>.cmfig{animation:lk3drop 2s cubic-bezier(.25,.8,.3,1) both!important}
.lk2cm .cmst.mat.in.en-shadow .cmfb>.cmfig{animation:cmen-shadow 2.6s ease-out both!important}
.lk2cm .cmst.mat.in.en-omega .cmfb>.cmfig{animation:lk3omega 2.4s ease-out both!important}
.lk2cm .cmst.mat.in.en-celestial .cmfb>.cmfig,.lk2cm .cmst.mat.in.en-warform .cmfb>.cmfig,.lk2cm .cmst.mat.in.en-primordial .cmfb>.cmfig{animation:lk3fade 2.6s ease-out both!important}
.lk2cm .cmst.mat.in.en-resur .cmfb>.cmfig{animation:lk3resur 2.4s ease-out both!important}
.lk2cm .cmst.mat.in.en-abyssal .cmfb>.cmfig{animation:cmen-abyss 2.4s cubic-bezier(.2,.7,.2,1) both!important}
.lk2cm .cmst.mat.in .cmenfx{animation:lk3ring 2.6s ease-out both!important}
.lk2cm .cmst.in .cmscan{animation:cmscan 2.4s cubic-bezier(.3,.6,.2,1) both}
@keyframes lk3mat{0%{clip-path:inset(100% 0 0 0);filter:brightness(1.18) drop-shadow(0 0 14px var(--a1,#7af4ff))}70%{clip-path:inset(0 0 0 0);filter:brightness(1.06) drop-shadow(0 0 10px var(--a1,#7af4ff))}100%{clip-path:inset(0 0 0 0);filter:none}}
@keyframes lk3drop{0%{transform:translateY(-22%);opacity:0;filter:drop-shadow(0 0 12px var(--a1,#7af4ff))}50%{opacity:1}100%{transform:none;opacity:1;filter:none}}
@keyframes lk3omega{0%{clip-path:inset(0 0 100% 0);filter:brightness(1.15) hue-rotate(40deg) drop-shadow(0 0 12px #3dff8a)}80%{clip-path:inset(0);filter:hue-rotate(15deg) drop-shadow(0 0 8px #3dff8a)}100%{clip-path:inset(0);filter:none}}
@keyframes lk3fade{0%{opacity:0;filter:brightness(1.2) sepia(.35) drop-shadow(0 0 16px var(--a1,#ffd47a))}55%{opacity:1}100%{opacity:1;filter:none}}
@keyframes lk3resur{0%{opacity:0;transform:translateX(-3%);filter:hue-rotate(-30deg) saturate(1.6) brightness(1.15)}40%{opacity:1;transform:translateX(1.5%)}100%{transform:none;filter:none;opacity:1}}
@keyframes lk3ring{0%{opacity:0;transform:translate(-50%,-50%)}35%{opacity:.55;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(-50%,-50%)}}
.lk3tools{position:absolute;z-index:7;top:10px;right:10px;display:grid;gap:6px}
.lk3tools button{width:34px;height:34px;border-radius:50%;border:1px solid rgba(201,166,255,.3);background:rgba(6,5,14,.72);color:#efe6ff;font:inherit;font-size:15px;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0;transition:background .4s,border-color .4s}
.lk3tools button.on{background:rgba(201,166,255,.28);border-color:#e2d4ff}.lk3tools button:disabled{opacity:.4}
.lk3now{position:absolute;z-index:6;left:10px;bottom:62px;width:62px;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.25);background:#0a0816;box-shadow:0 6px 18px rgba(0,0,0,.5)}
.lk3now img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 10%}.lk3now small{display:block;text-align:center;font-size:.6rem;letter-spacing:.14em;text-transform:uppercase;color:#d9c8ff;padding:2px 0 3px}
@media (max-width:759px),(max-aspect-ratio:1/1) and (min-height:641px){.dr .lk2ar{top:auto;bottom:10px;transform:none;height:44px}.dr .lk3now{left:52px;bottom:10px}}
.lk3fr{flex:none;display:flex;gap:6px;align-items:center;min-width:0}
.lk3fc{flex:none;display:flex;gap:2px;padding:2px;border-radius:999px;background:#0d0b19;border:1px solid rgba(201,166,255,.18)}
.lk3fc button{border:0;background:none;color:#b9add8;font:inherit;font-size:.7rem;padding:5px 9px;border-radius:999px;cursor:pointer}.lk3fc button.on{background:rgba(201,166,255,.22);color:#fff}
.lk3q{flex:1;min-width:0;height:30px;padding:0 10px!important;font-size:.76rem!important;border-radius:999px!important;margin:0!important}
.lk3star{position:absolute;z-index:2;bottom:4px;left:6px;font-style:normal;font-size:.72rem;color:#ffd36b;text-shadow:0 0 6px rgba(255,200,90,.7)}
.lk3fav.on{color:#ffd36b}
.lk3evo{flex:none;display:grid;gap:4px;padding:8px 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--e1) 40%,transparent);background:linear-gradient(90deg,color-mix(in srgb,var(--e1) 14%,#0d0b19),#0d0b19)}
.lk3evh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.lk3evh b{font-size:.82rem;color:#fff}.lk3evh small{font-size:.68rem;color:#b4a9d0}
.lk3evo i{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.lk3evo u{display:block;height:100%;background:linear-gradient(90deg,var(--e1),var(--e2));border-radius:3px}
.lk3evo>small{font-size:.68rem;color:#b4a9d0}.lk3evo>small b{color:#fff}
.lk3tg{flex:none;margin:0!important}.lk2grid>.lk2pre{display:none}.lk3cc{border:1px solid rgba(201,166,255,.3);background:none;color:#d9c8ff;font:inherit;font-size:.66rem;padding:2px 8px;border-radius:999px;cursor:pointer}
.lk3all .lk3los{flex:1;min-height:0;overflow-y:auto;display:grid;gap:8px;align-content:start}
.lk3lo{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:6px;border-radius:14px;border:1px solid rgba(201,166,255,.2);background:#100d1e}
.lk3lot{width:44px;height:56px;padding:0;border-radius:10px;overflow:hidden;border:1px solid rgba(201,166,255,.3);background:#0a0816;cursor:pointer;display:grid;place-items:center}.lk3lot img{width:100%;height:100%;object-fit:cover;object-position:50% 10%}.lk3lot i{font-style:normal;color:#6f6496}
.lk3loi{display:grid;gap:2px;min-width:0}.lk3lon{height:30px;padding:0 8px!important;font-size:.8rem!important;margin:0!important}.lk3loi small{font-size:.66rem;color:#a99ec4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lk3lob{display:flex;gap:6px}.lk3lob .btn{margin:0}.lk3loe{opacity:.85}
.lk3uni .cmuni{margin:0}
.lk3hp{display:grid;gap:10px}.lk3hph{display:flex;align-items:center;gap:10px}.lk3hph b{font-size:1rem;color:#fff}
.lk3bk{border:1px solid rgba(201,166,255,.3);background:#120f22;color:#e6dcff;font:inherit;font-size:.8rem;padding:7px 12px;border-radius:999px;cursor:pointer}
.lk3hpb{display:flex;flex-direction:column;gap:10px;min-width:0;overflow-x:hidden}.lk3hpb>*{max-width:100%;box-sizing:border-box;min-width:0}.lk3hp{min-width:0}.lk2hb{overflow-x:hidden}
.lk3more .lk2plus{font-size:15px;font-weight:700}
@media (min-width:760px) and (max-height:640px){.lk3evo>small{display:none}}
</style>`);
