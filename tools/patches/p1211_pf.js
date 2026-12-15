/* ---------- v1211 the commander profile, reorganised ---------- */
/* Owner (with a Fold screenshot of his own profile): "How do we organize and optimize all of this, what can we do to make it
   simple and visually pleasing", then "Build it all". The profile was one long page: a wall of 13 title chips, the editing
   boxes (name, bio) between the showcase and the record, four stacked full-width buttons, and the floating Back button lying
   over the commander's name. It is now four blocks:
     1. the card: banner, portrait, name, title, rank and level, one row of small chips, the bio as a quiet quote;
     2. the commander showcase, its name and the Chamber button on their own strip;
     3. a 2x2 grid: Locker, Achievements, Leaderboards, Faction;
     4. one stats card: the record and standings, with Flagship gear and the Sanctuary in tabs.
   Choosing a title and editing the name and bio moved to their own sheets ("Title ›" and "✎ Edit profile"); Back returns.
   The Back bar now sits on a solid strip, so it never covers what is under it. Built from the sheet the game already renders:
   every button keeps its action. Other players' profiles get the same card, showcase and stats. */
const PF_GROUPS = [["Battle", "⚔", ["Rising Star", "Centurion", "Veteran", "Legend of the Field", "Duelist", "Champion"]],
  ["Hunts", "☠", ["Monster Hunter", "Boss Breaker", "Titan-Breaker", "Titan Bane"]],
  ["Depths", "⛩", ["Depth Walker", "Abyss Diver"]],
  ["Style and companions", "◈", ["Trendsetter", "Icon", "Beast Tamer", "Soulkeeper"]]];
let PF_TAB = 0, PF_UID = null;
function pfTitleHTML() { try { cxSync(1); } catch (e) {} const have = S.vpTitles || [], cur = S.vpTitle || null, deed = new Set(CX_TT.map(t => t[0]));
  const chip = t => { const on = cur === t; return `<button class="pftc${on ? " on" : ""}" data-act="vpTitle" data-v="${esc(t || "")}"><b>${t ? esc(t) : "No title"}</b><small>${on ? "✓ Wearing" : "Wear"}</small></button>`; };
  const lock = ([t, s, n]) => { const p = Math.min(1, cxStat(s) / n); return `<div class="pftc lock"><b>${esc(t)}</b><small>${esc(cxTxt(s, n))}</small><i><u style="width:${Math.round(p * 100)}%"></u></i></div>`; };
  const other = have.filter(t => !deed.has(t));
  let h = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">Commander</div><h2>Title</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="pftnow"><small>Wearing</small><b>${cur ? "🎖 " + esc(cur) : "No title"}</b><span>Shown under your name on your profile and your card.</span></div>
    <div class="pftg"><h3>Your titles <small>${have.length}</small></h3><div class="pftl">${chip(null)}${other.map(chip).join("")}</div></div>`;
  for (const [g, ic, L] of PF_GROUPS) { const D = L.map(t => CX_TT.find(x => x[0] === t)).filter(Boolean); if (!D.length) continue; const n = D.filter(d => have.includes(d[0])).length;
    h += `<div class="pftg"><h3>${ic} ${g} <small>${n} of ${D.length}</small></h3><div class="pftl">${D.map(d => have.includes(d[0]) ? chip(d[0]) : lock(d)).join("")}</div></div>`; }
  const rest = CX_TT.filter(d => !PF_GROUPS.some(g => g[2].includes(d[0])));
  if (rest.length) h += `<div class="pftg"><h3>More <small>${rest.filter(d => have.includes(d[0])).length} of ${rest.length}</small></h3><div class="pftl">${rest.map(d => have.includes(d[0]) ? chip(d[0]) : lock(d)).join("")}</div></div>`;
  return h + `<p class="note">More titles come from the Depths ranks, seasons and achievements.</p>`; }
function pfEditHTML() { return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter">Commander</div><h2>Edit profile</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <button class="pfprow" data-act="avatars">${cosFrame(G.me, avCanvas(G.me, "avc"))}<div><small>Portrait</small><b>Change your portrait</b></div><i>›</i></button>
    ${(S.vpTitles || []).length ? `<button class="pfprow" data-act="pfTitles"><span class="pfpic">🎖</span><div><small>Title</small><b>${S.vpTitle ? esc(S.vpTitle) : "No title"}</b></div><i>›</i></button>` : ""}
    <h2 class="sec">Commander name</h2><div class="cnrow"><input class="minput" id="cnin" maxlength="20" autocomplete="nickname" value="${esc(G.myName || "")}" placeholder="Your commander name"><button class="btn" data-act="nameSave">Save</button></div><p class="note">Every commander in the galaxy sees this name.</p>
    <h2 class="sec">Bio</h2><textarea class="minput" id="bioin" maxlength="160" rows="4" placeholder="Write a short bio other commanders will see on your card">${esc(S.bio || "")}</textarea><button class="btn wide" data-act="bioSave">Save bio</button>`; }
Object.assign(ACT, { pfTitles: () => openSheet({ type: "pftitle" }), pfEdit: () => openSheet({ type: "pfedit" }),
  pfTab: d => { PF_TAB = +d.i || 0; renderSheet(); } });
try { Object.assign(SHEET_NAME, { pftitle: "title", pfedit: "edit profile" }); } catch (e) {}
function pfChips(uid) { const L = lkPubFor(uid), out = []; try { if (bdCrown(uid)) out.push(`<span class="pfchip gold bdcrown">👑 Best Dressed last week</span>`); } catch (e) {}
  if (L) { const e = LKEMO.find(x => x[0] === L.emo); if (e) out.push(`<span class="pfchip">${e[1]} ${esc(e[2])}</span>`);
    if (L.stk >= 3) out.push(`<span class="pfchip">🔥 ${L.stk} wins in a row</span>`);
    if (L.rel) out.push(`<span class="pfchip" title="${esc((L.rl || []).join(", "))}">🏆 ${L.rel} trophy relic${L.rel === 1 ? "" : "s"}</span>`);
    for (const k of LKPUB_K.filter(k => L.fx[k])) { if (k === "es") { out.push(`<span class="pfchip lkfxchip" style="--c:#c9a6ff" title="Flies with">✦ Escort${L.cpb >= 10 ? " · Exalted" : L.cpb >= 5 ? " · Ascended" : ""}</span>`); continue; } const D = LKFX[L.fx[k]]; if (D) out.push(`<span class="pfchip lkfxchip" style="--c:rgb(${D[2]})" title="Flies with">✦ ${esc(D[1])}</span>`); } }
  return out.join(""); }
function pfBuild(sc, uid, me) { const hd = sc.querySelector(".hd"); if (!hd) return;
  const kids = [...sc.children], secOf = t => kids.find(e => e.matches("h2.sec") && e.textContent.trim().toLowerCase() === t);
  hd.classList.add("pfhero"); const h2 = hd.querySelector("h2"), col = h2 && h2.parentElement; if (!col) return;
  /* 1. the card: one row of chips, the bio as a quote */
  const chips = document.createElement("div"); chips.className = "pfchips"; chips.innerHTML = pfChips(uid);
  const rk = sc.querySelector(".lkrank .lkchip"); if (rk) { rk.classList.add("pfchip"); chips.appendChild(rk); } const rkw = sc.querySelector(".lkrank"); if (rkw) rkw.remove();
  const note = col.querySelector(".note"), ttl = col.querySelector(".vpttl");
  if (ttl && h2.nextSibling !== ttl) h2.after(ttl); if (note) (ttl || h2).after(note);
  if (me && ttl) { ttl.setAttribute("role", "button"); ttl.dataset.act = "pfTitles"; ttl.insertAdjacentHTML("beforeend", ' <i class="pfchg">›</i>'); }
  let bio = me ? esc(S.bio || "") : ""; const bs = secOf("bio"); if (bs) { const nx = bs.nextElementSibling; if (!me && nx && nx.matches("p.bio")) { if (!nx.querySelector(".note")) bio = nx.innerHTML; nx.remove(); } bs.remove(); }
  if (chips.children.length) col.appendChild(chips);
  if (bio) col.insertAdjacentHTML("beforeend", `<p class="pfbio">“${bio}”</p>`);
  if (me) col.insertAdjacentHTML("beforeend", `<button class="pfeditb" data-act="pfEdit">✎ Edit profile</button>`);
  /* me: the title wall and the editing boxes leave the page */
  const ts = secOf("title"); if (ts) { const nx = ts.nextElementSibling; if (nx && nx.matches(".vptsel")) nx.remove(); ts.remove(); }
  const ns = secOf("commander name"); if (ns && me) { let e = ns.nextElementSibling; ns.remove(); while (e && (e.matches(".cnrow") || e.matches("p.note"))) { const n = e.nextElementSibling; e.remove(); if (e.matches("p.note")) break; e = n; } }
  if (me) { const bi = sc.querySelector("#bioin"), bb = sc.querySelector('[data-act="bioSave"]'); if (bi) bi.remove(); if (bb) bb.remove(); }
  /* 3. the 2x2 grid */
  if (me) { const lk = sc.querySelector(".lkbtn"), ac = sc.querySelector('[data-act="achOpen"]'), r2 = [...sc.querySelectorAll(".row2")].find(r => r.querySelector('[data-act="ranks"]'));
    const lkS = lk && lk.querySelector("small") ? lk.querySelector("small").textContent : "", ap = ac ? (ac.textContent.match(/([\d,.]+[KMB]?)\s*AP/) || [])[1] : "";
    const P = myPub(), rkN = boardRows("players").findIndex(r => r.id === uid) + 1, F = FACTIONS[(P && P.fac) || "terran"] || FACTIONS.terran;
    const tile = (a, ic, n, s, c) => `<button class="pftile" data-act="${a}" style="--c:${c}"><span>${ic}</span><b>${n}</b><small>${esc(s || "")}</small></button>`;
    const g = document.createElement("div"); g.className = "pfgrid";
    g.innerHTML = tile("lkOpen", "◈", "Locker", lkS, "#c9a6ff") + tile("achOpen", "✦", "Achievements", ap ? ap + " AP" : "", "#ffd66a") + tile("ranks", "🏆", "Leaderboards", rkN ? "#" + fmt(rkN) + " by score" : "", "#7fe8f3") + tile("faction", "⚑", "Faction", F.n, F.acc || "#9fd8ff");
    const anchor = lk || ac; if (anchor) anchor.before(g); else (sc.querySelector(".cmshow") || hd).after(g);
    [lk, ac, r2].forEach(e => e && e.remove()); }
  /* 4. one stats card, with tabs */
  const rs = secOf("record"); if (rs) { const card = document.createElement("div"); card.className = "pfcard"; rs.before(card);
    const panes = [["Record", []]]; let e = rs.nextElementSibling; rs.remove();
    while (e && !e.matches(".row2, .plinks, .sbk, details.pmod, .pfgrid")) { const n = e.nextElementSibling;
      if (e.matches("h2.sec")) { const t = e.textContent.trim(); panes.push([/flagship/i.test(t) ? "Flagship" : /sanctuary/i.test(t) ? "Sanctuary" : t, []]); e.remove(); }
      else (e.matches(".lvxhon, .pglory") ? panes[0] : panes[panes.length - 1])[1].push(e); e = n; }
    if (PF_TAB >= panes.length) PF_TAB = 0;
    card.innerHTML = (panes.length > 1 ? `<div class="pftabs" role="tablist">${panes.map(([t], i) => `<button role="tab" aria-selected="${i === PF_TAB}" class="${i === PF_TAB ? "on" : ""}" data-act="pfTab" data-i="${i}">${esc(t)}</button>`).join("")}</div>` : `<h3 class="pfh">Record</h3>`)
      + panes.map((p, i) => `<div class="pfpane"${i === PF_TAB ? "" : " hidden"}></div>`).join("");
    const P = card.querySelectorAll(".pfpane"); panes.forEach(([, L], i) => L.forEach(x => P[i].appendChild(x))); }
  col.insertAdjacentHTML("beforeend", '<i class="lkpubrow" hidden></i>'); }
{ const p0 = shProfile; shProfile = function () { const html = p0.apply(this, arguments); try { const uid = sheet.u || G.me, d = document.createElement("div"); if (PF_UID !== uid) { PF_UID = uid; PF_TAB = 0; } d.innerHTML = html; pfBuild(d, uid, uid === G.me); return d.innerHTML; } catch (e) { try { console.warn("pfBuild", e); } catch (x) {} return html; } }; }
{ const css = `
.pfhero{align-items:flex-start}
.pfhero h2{margin:0;line-height:1.1}
.pfhero .vpttl{margin:4px 0 0;cursor:default}
.pfhero .vpttl[data-act]{cursor:pointer}
.pfhero .vpttl .pfchg{font-style:normal;opacity:.7;margin-left:2px}
.pfhero .note{margin:4px 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;font-size:13px}
.pfchips{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0 0}
.pfchip{display:inline-flex!important;align-items:center;gap:4px;margin:0!important;padding:3px 9px!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.18)!important;background:rgba(6,14,24,.6)!important;color:#eef4fa!important;font-size:11.5px!important;font-weight:700;line-height:1.3;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.pfchip.lkfxchip{border-color:color-mix(in srgb,var(--c) 55%,transparent)!important;background:color-mix(in srgb,var(--c) 14%,rgba(6,14,24,.7))!important}
.pfchip.gold{border-color:rgba(255,207,90,.5)!important;color:#ffdf8a!important}
.pfchip.lkchip{border-color:color-mix(in srgb,var(--c) 55%,transparent)!important;color:var(--c)!important}
.pfbio{margin:8px 0 0;font-style:italic;color:#c9d8e4;font-size:13px;line-height:1.4;text-shadow:0 1px 6px rgba(0,0,0,.8);overflow-wrap:anywhere}
.pfeditb{margin-top:10px;padding:6px 12px;border-radius:9px;border:1px solid rgba(127,230,243,.45);background:rgba(6,22,36,.7);color:#bff2ff;font:600 12.5px var(--f-display,inherit);letter-spacing:.04em;cursor:pointer}
.pfeditb:active{transform:scale(.97)}
.pfgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 4px}
.pftile{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;min-height:62px;padding:10px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c) 40%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--c) 16%,rgba(8,18,30,.9)),rgba(6,14,24,.92));color:#f2f6fa;cursor:pointer;min-width:0}
.pftile span{grid-row:1/3;font-size:22px;color:var(--c);width:28px;text-align:center}
.pftile b{font:700 14px var(--f-display,inherit);letter-spacing:.03em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pftile small{font-size:11px;color:#a9bccb;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pftile:active{transform:scale(.98)}
.pfcard{margin:12px 0 8px;padding:12px;border-radius:14px;border:1px solid rgba(127,230,243,.18);background:rgba(6,14,24,.55)}
.pfcard .pfh{margin:0 0 8px;font:700 12px var(--f-display,inherit);letter-spacing:.2em;text-transform:uppercase;color:#8fb0c4}
.pftabs{display:flex;gap:6px;margin:0 0 10px;overflow-x:auto;scrollbar-width:none}
.pftabs::-webkit-scrollbar{display:none}
.pftabs button{flex:none;padding:6px 12px;border-radius:999px;border:1px solid rgba(127,230,243,.25);background:rgba(4,12,22,.6);color:#a9c4d4;font:600 12.5px var(--f-display,inherit);letter-spacing:.04em;cursor:pointer}
.pftabs button.on{border-color:#7fe8f3;color:#e8fbff;background:rgba(40,120,150,.35)}
.pfpane .kv{margin:10px 0 0}
.pfpane>:first-child{margin-top:0}
.pfpane .lvxhon{margin-top:10px}
.cmshow{border-radius:14px;overflow:hidden}
.cmshow .cmshowt{left:0;right:0;bottom:0;padding:26px 12px 10px;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:10px;row-gap:1px;align-items:center;background:linear-gradient(0deg,rgba(4,8,14,.94) 0%,rgba(4,8,14,.86) 60%,rgba(4,8,14,0));text-shadow:none}
.cmshow .cmshowt b{grid-column:1;display:block;font-size:15px;line-height:1.2;min-width:0}
.cmshow .cmshowt small{grid-column:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:11.5px;line-height:1.35;opacity:.8;min-width:0}
.cmshow .cmshowt .btn{grid-column:2;grid-row:1/3;margin:0;white-space:nowrap;align-self:center}
.pftnow{margin:10px 0 4px;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,207,90,.35);background:linear-gradient(90deg,rgba(255,207,90,.14),rgba(255,207,90,.03))}
.pftnow small{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#c9b27a}
.pftnow b{display:block;margin:2px 0;font:700 18px var(--f-display,inherit);color:#ffd36b}
.pftnow span{font-size:12px;color:#a9bccb}
.pftg{margin:14px 0 0}
.pftg h3{margin:0 0 8px;font:700 12px var(--f-display,inherit);letter-spacing:.14em;text-transform:uppercase;color:#a9c4d4}
.pftg h3 small{margin-left:6px;color:#6f8ea2;letter-spacing:.04em}
.pftl{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px}
.pftc{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(6,14,24,.6);color:#eef4fa;text-align:left;cursor:pointer;min-width:0;overflow:hidden}
.pftc b{font-size:13px;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pftc small{font-size:11px;color:#8fa8b8}
.pftc.on{border-color:#ffcf5a;background:rgba(255,207,90,.12)}
.pftc.on b,.pftc.on small{color:#ffd36b}
.pftc.lock{cursor:default;opacity:.62}
.pftc.lock i{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.08)}
.pftc.lock i u{display:block;height:100%;background:#7fe8f3;text-decoration:none}
.pfprow{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0 0;padding:10px 12px;border-radius:12px;border:1px solid rgba(127,230,243,.22);background:rgba(6,14,24,.6);color:#eef4fa;text-align:left;cursor:pointer}
.pfprow .avc{width:44px!important;height:44px!important;max-width:44px;border-radius:10px}
.pfprow .pfpic{width:44px;text-align:center;font-size:24px}
.pfprow div{flex:1;min-width:0}
.pfprow small{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8fa8b8}
.pfprow b{display:block;font-size:14px}
.pfprow i{font-style:normal;font-size:20px;color:#7fe8f3}
.sheet .sbk{background:linear-gradient(0deg,#07111c 0,#07111c calc(100% - 16px),rgba(7,17,28,0))!important;padding-top:16px!important;pointer-events:auto}
`; const st = document.createElement("style"); st.id = "pf1211"; st.textContent = css; document.head.appendChild(st); }
