"""v1178 THE LOCKER, ALIVE (owner: "build it all, make it look elegant and energetic").
* Full look: tap "Full look" under your name for one composed scene: your banner behind, your commander in their outfit and pose,
  your framed portrait, your flagship with its thruster glow and your title and style rank. It follows what you are trying on.
* Looks: five saved looks across everything (wardrobe, commander, portrait, title, Armory pieces). Save the one you wear, wear any
  saved look in one tap; pieces you no longer own stay off.
* Photo card: a share card of your look (banner, commander, portrait, name, title, style rank), shared or saved as an image.
* One Equip bar: the page's own Equip, Save look, Use, How to get it and Sell buttons sit in one bar fixed at the bottom.
* Search and sort: a search box and a rarity sort over every grid of cards.
* Hold a card to compare it with what you wear now.
* Live cards: Legendary and rarer pieces carry a slow sheen.
* Wishlist: star a locked piece; it carries a star in every grid, and the Locker tells you when it becomes yours.
* Style breakdown: tap the style ring for every point and what lifts it next.
* Collection Book (Items section): season wardrobe sets, Armory families and boss gear sets with progress rings, missing pieces greyed;
  half and full sets pay Void Tokens once (earn-only).
* The Breaking of the Chains film: remastered renders (phone 720x1280 and widescreen 1600x900).
* Weekly style challenge: three style tasks a week, Void Tokens once a week when all three are done (earn-only).
GAME_V 1178."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1178;", s); assert k == 1
rep('"an_breakout_w.mp4?v=1156" : "an_breakout.mp4?v=" + AN_BO_V', '"an_breakout_w.mp4?v=1178" : "an_breakout.mp4?v=1178"')
rep("lktitle: () => lkTitleHTML(),", "lktitle: () => lkTitleHTML(), lkbook: () => lkBookHTML(),")
JS = r'''
/* ---------- v1178 the Locker, alive ---------- */
LK_T.lkbook = ["lkbook", "Book", "❖"];
{ const s0 = lkSecs; lkSecs = function () { const r = s0(); try { r[4][3].unshift(["Book", "lkbook", {}]); } catch (e) {} return r; }; }
function lkStyleParts() { const P = [];
  try { const C = cosOf(); for (const k in COS_K) { const id = C.eq && C.eq[k]; const d = id && cosDef(id); if (!d) continue; P.push([d.n, /S\d+$/.test(id) ? 70 : /F\d+$/.test(id) ? 14 : 40, "Wardrobe"]); } } catch (e) {}
  try { const M = cmOf(), N = { c: "Commander", p: "Pose", o: "Outfit", au: "Aura", cp: "Companion", bg: "Chamber", ev: "Evolving", en: "Arrival", al: "Alt look" }; for (const k of CM_K) { const v = M.eq && M.eq[k]; if (v) P.push([N[k] || k, k === "o" ? 45 : k === "ev" || k === "en" ? 40 : 20, "Commander"]); } } catch (e) {}
  try { const st = iaState(); for (const id of Object.values(st.eq || {})) { const it = st.items.find(x => x.id === id); if (it) P.push([iaName(it), 35 + 10 * (iaRar(IA_TH[it.def] ? IA_TH[it.def].rar : 0).i || 0), "Flagship"]); } } catch (e) {}
  try { for (const it of fsEquipped(fsOf())) { const v = Math.max(0, (it.t || 1) - 2) * 9 + (it.sg ? 30 : 0) + (+it.kst || 0) * 4; if (v) P.push([(() => { try { return pydItemName ? pydItemName(it) : it.n; } catch (e) { return it.n || "Gear"; } })() || "Gear", v, "Gear"]); } } catch (e) {}
  try { if (S.vpTitle) P.push([S.vpTitle, 25, "Title"]); } catch (e) {}
  return P.map(x => [x[0], Math.round(x[1]), x[2]]); }
/* ---------- modal ---------- */
function lkModal(html, cls) { document.querySelectorAll(".lkmd").forEach(e => e.remove()); const el = document.createElement("div"); el.className = "lkmd " + (cls || ""); el.setAttribute("role", "dialog");
  el.innerHTML = `<div class="lkmc">${html}<button class="lkmx" data-lkx="1" aria-label="Close">✕</button></div>`; document.body.appendChild(el);
  el.addEventListener("click", e => { if (e.target === el || e.target.closest("[data-lkx]")) { el.classList.add("out"); setTimeout(() => el.remove(), 380); } });
  requestAnimationFrame(() => el.classList.add("in")); try { thumbs(el); } catch (e) {} return el; }
/* ---------- full look ---------- */
function lkLookNow() { const C = cosOf(), tr = sheet && sheet.type === "wardrobe" && sheet.try || {}, cw = k => tr[k] !== undefined ? tr[k] : (C.eq || {})[k] || null;
  let L = {}; try { L = cmLook(); } catch (e) {} const st = iaState(), thId = (st.eq || {}).thruster, th = thId && st.items.find(x => x.id === thId), TD = th && IA_TH[th.def];
  return { L, ban: cw("banner"), frame: cw("frame"), th: TD ? TD.o : "120,170,255", thn: TD ? TD.n : "" }; }
function lkSceneHTML() { const K = lkLookNow(), r = lkRank(lkStyle()); let fig = ""; try { fig = cmFig(K.L); } catch (e) {} let ship = null; try { ship = fsArt(facOf()); } catch (e) {}
  return `<div class="lkscene${cosBannerCls(K.ban)}" style="${cosBannerStyle(K.ban)}"><div class="lkrays"></div><canvas class="lkmote"></canvas>
    ${ship ? `<div class="lkship" style="--o:${K.th}"><img src="${ship}" alt=""><i></i></div>` : ""}
    ${fig ? `<img class="lkfig" src="${fig}" alt="Your commander">` : ""}
    <div class="lkname"><div class="lkpt">${cosFrame(G.me, avCanvas(G.me, "avc"))}</div><div><b>${esc(G.myName || "Commander")}</b>${S.vpTitle ? `<i>🎖 ${esc(S.vpTitle)}</i>` : ""}<span class="lkchip" style="--c:${r.c}">◈ ${esc(r.n)} style · ${fmt(lkStyle())}</span></div></div></div>`; }
function lkLooks() { if (!Array.isArray(S.lkLooks)) S.lkLooks = []; while (S.lkLooks.length < 5) S.lkLooks.push(null); return S.lkLooks; }
function lkLooksHTML() { const LS = lkLooks();
  return `<h3 class="lkh3">Looks <small>save what you wear, put it back on in one tap</small></h3><div class="lklooks">${LS.map((x, i) => { let th = ""; try { if (x && x.m) th = cmThumb(x.m.c, x.m.o, x.m.p); } catch (e) {}
    return `<div class="lklkc${x ? "" : " empty"}">${th ? `<img src="${th}" alt="">` : `<span class="lkle">${i + 1}</span>`}<b>${x ? esc(x.n || "Look " + (i + 1)) : "Empty"}</b><div>${x ? `<button class="btn amber sm" data-act="lkLookWear" data-i="${i}">Wear</button>` : ""}<button class="btn ghost sm" data-act="lkLookSave" data-i="${i}">${x ? "Replace" : "Save current"}</button></div></div>`; }).join("")}</div>`; }
function lkLookOpen() { const el = lkModal(`<div class="lklook">${lkSceneHTML()}<div class="lkacts"><button class="btn amber" data-act="lkPhoto">📸 Photo card</button><button class="btn ghost" data-act="lkStyleBk">◈ Style breakdown</button></div>${lkLooksHTML()}</div>`, "lkmlook");
  try { pydMotes(el.querySelector(".lkmote"), MOBILE ? 22 : 40, false, .9); } catch (e) {} try { lkSound(); } catch (e) {} }
async function lkLookWear(i) { const x = lkLooks()[i]; if (!x) return; let skip = 0; const C = cosOf(), M = cmOf();
  for (const k in (x.c || {})) { const id = x.c[k]; if (!id) { delete C.eq[k]; continue; } if (C.own[id]) C.eq[k] = id; else skip++; }
  for (const k in (x.m || {})) { const v = x.m[k]; if (!v || cmHas(k, v)) M.eq[k] = v; else skip++; }
  if (x.t === null || (S.vpTitles || []).includes(x.t)) S.vpTitle = x.t; else skip++;
  dirty(); try { syncPlayer(); } catch (e) {}
  if (x.av && x.av !== S.avatar) { try { ACT.avatar({ id: x.av }); } catch (e) {} }
  const st = iaState(); for (const sl in (x.ia || {})) { const id = x.ia[sl]; if ((st.eq || {})[sl] === id) continue; const it = id && st.items.find(y => y.id === id && y.status === "owned"); if (id && !it) { skip++; continue; } try { await ACT.iaEq({ id: id || "" }); } catch (e) {} }
  toast(`${x.n || "Look " + (i + 1)} is on.${skip ? ` ${skip} piece${skip > 1 ? "s" : ""} you don't own now stayed off.` : ""}`, "win"); try { lkSound(); } catch (e) {} if (sheet) renderSheet(); lkLookOpen(); }
function lkLookSave(i) { const LS = lkLooks(), C = cosOf(), M = cmOf(); LS[i] = { n: "Look " + (i + 1), c: Object.assign({}, C.eq), m: Object.assign({}, M.eq), av: S.avatar || null, t: S.vpTitle || null, ia: Object.assign({}, iaState().eq || {}), at: Date.now() };
  dirty(); toast(`Saved as Look ${i + 1}.`, "win"); try { lkSound(); } catch (e) {} lkLookOpen(); }
/* ---------- photo card ---------- */
function lkImg(src) { return new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
async function lkPhoto() { const K = lkLookNow(), r = lkRank(lkStyle()), W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const bd = cosDef(K.ban), c1 = (bd && bd.col) || "#3a2a7a", c2 = (bd && bd.col2) || "#0a0714";
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, W, H);
  if (bd && bd.art) { const im = await lkImg(bd.art); if (im) { const s0 = Math.max(W / im.width, H / im.height); x.globalAlpha = .85; x.drawImage(im, (W - im.width * s0) / 2, (H - im.height * s0) / 2, im.width * s0, im.height * s0); x.globalAlpha = 1; } }
  let v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, "rgba(4,3,10,.35)"); v.addColorStop(.55, "rgba(4,3,10,.15)"); v.addColorStop(1, "rgba(4,3,10,.92)"); x.fillStyle = v; x.fillRect(0, 0, W, H);
  let ship = null; try { ship = fsArt(facOf()); } catch (e) {} const si = await lkImg(ship); if (si) { const w = 520, h = w * si.height / si.width; x.save(); x.shadowColor = `rgba(${K.th},.9)`; x.shadowBlur = 60; x.globalAlpha = .92; x.drawImage(si, 40, 300, w, h); x.restore(); }
  let fig = null; try { fig = cmFig(K.L); } catch (e) {} const fi = await lkImg(fig); if (fi) { const h = 1020, w = h * fi.width / fi.height; x.drawImage(fi, W - w + 40, 90, w, h); }
  v = x.createLinearGradient(0, H - 520, 0, H); v.addColorStop(0, "rgba(4,3,10,0)"); v.addColorStop(.45, "rgba(4,3,10,.85)"); v.addColorStop(1, "rgba(4,3,10,.97)"); x.fillStyle = v; x.fillRect(0, H - 520, W, 520);
  const av = document.querySelector(".lkmd .lkname canvas.avc"); const fd = cosDef(K.frame); x.save(); x.beginPath(); x.arc(150, H - 250, 92, 0, 7); x.fillStyle = "#0b0816"; x.fill(); x.lineWidth = 10; x.strokeStyle = (fd && fd.col) || r.c; x.stroke(); x.clip(); if (av && av.width > 1) x.drawImage(av, 58, H - 342, 184, 184); x.restore();
  x.fillStyle = "#fff"; x.font = "700 70px Georgia, serif"; x.fillText(String(G.myName || "Commander").slice(0, 22), 270, H - 270);
  if (S.vpTitle) { x.fillStyle = "#ffe08a"; x.font = "600 38px system-ui, sans-serif"; x.fillText("🎖 " + String(S.vpTitle).slice(0, 34), 272, H - 210); }
  x.fillStyle = r.c; x.font = "700 40px system-ui, sans-serif"; x.fillText(`◈ ${r.n} style · ${fmt(lkStyle())}`, 272, H - 150);
  x.fillStyle = "rgba(255,255,255,.55)"; x.font = "600 26px system-ui, sans-serif"; x.fillText("ULTRA DEEP FIELD · THE LOCKER", 60, H - 60);
  x.textAlign = "right"; x.fillText("gunhypechannel.github.io/Ultradeepfield", W - 60, H - 60); x.textAlign = "left";
  const blob = await new Promise(res => cv.toBlob(res, "image/png")); if (!blob) return toast("Couldn't make the card on this device.", "warn");
  const file = new File([blob], "udf-locker.png", { type: "image/png" });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "My Ultra Deep Field look" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  const u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = "udf-locker.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast("Photo card saved.", "win"); }
/* ---------- style breakdown ---------- */
function lkStyleBk() { const P = lkStyleParts(), sc = lkStyle(), r = lkRank(sc), mx = Math.max(1, ...P.map(x => x[1])), grp = {}; for (const x of P) (grp[x[2]] = grp[x[2]] || []).push(x);
  lkModal(`<div class="lksb"><div class="lksbh" style="--c:${r.c}"><small>Style</small><b>${fmt(sc)}</b><span>${esc(r.n)}</span></div>
    <div class="lkrk">${LK_R.map((R, i) => `<i class="${i <= r.i ? "on" : ""}" style="--c:${R[2]}"><b>${R[1]}</b><small>${fmt(R[0])}</small></i>`).join("")}</div>
    ${r.next ? `<p class="lknx">${fmt(r.next[0] - sc)} more to <b style="color:${r.next[2]}">${r.next[1]}</b>.</p>` : `<p class="lknx">Mythic: the top of the ladder.</p>`}
    ${Object.keys(grp).map(gk => `<h3 class="lkh3">${esc(gk)} <small>+${fmt(grp[gk].reduce((a, x) => a + x[1], 0))}</small></h3>${grp[gk].sort((a, b) => b[1] - a[1]).map(x => `<div class="lksbr"><span>${esc(x[0])}</span><i><u style="width:${(x[1] / mx * 100).toFixed(0)}%"></u></i><b>+${x[1]}</b></div>`).join("")}`).join("") || `<p class="note">Wear something to start your style.</p>`}
    <h3 class="lkh3">What lifts it</h3><ul class="lktip"><li>Premium season pieces count most in the Wardrobe; season set pieces even more.</li><li>An outfit, an arrival and an evolving look lift the Commander part.</li><li>Rarer Armory pieces are worth more on your flagship.</li><li>High-tier gear, signature pieces and Keeper Stars count too.</li><li>Wearing a title adds a little.</li></ul></div>`, "lkmsb"); }
/* ---------- collection book + weekly ---------- */
const LK_WEEK = () => Math.floor((Date.now() / 864e5 + 3) / 7);
function lkBookData() { const out = [], C = cosOf();
  try { for (let si = 0; si < COS_SEA.length; si++) { const ids = COS_ORDER.map(k => k + si).filter(id => cosDef(id)); if (!ids.length) continue; const n = ids.filter(id => C.own[id]).length; if (!n && !cosLive(si, vpSeason())) continue;
      out.push({ g: "Season sets", k: "s" + si, n: COS_SEA[si], have: n, tot: ids.length, rw: 6, cells: ids.map(id => { const d = cosDef(id); return { on: !!C.own[id], t: d.n, h: `<i style="--c1:${d.col};--c2:${d.col2}">${(COS_K[d.k] && COS_K[d.k][1]) || "◆"}</i>` }; }) }); } } catch (e) {}
  try { const st = iaState(), mine = new Set(st.items.filter(x => x.status === "owned" || x.status === "escrow").map(x => x.def));
    for (const f of IA_FAMS) { const L = f[2](); if (!L.length) continue; out.push({ g: "Armory", k: "a" + f[0], n: f[1], have: L.filter(d => mine.has(d)).length, tot: L.length, rw: 10, cells: L.map(d => ({ on: mine.has(d), t: (IA_TH[d] || {}).n || d, h: iaSwatch(d) })) }); } } catch (e) {}
  try { for (const k of Object.keys(BSET)) { const own = bsOwned(k) || {}; out.push({ g: "Boss gear sets", k: "b" + k, n: BSET[k].n, have: Object.keys(own).length, tot: FS_SLOTS.length, rw: 8, cells: FS_SLOTS.map(sl => ({ on: !!own[sl[0]], t: sl[1], h: `<i style="--c1:${BSET[k].col};--c2:#120c22">${sl[2]}</i>` })) }); } } catch (e) {}
  return out; }
function lkBkClaims() { const B = S.lkBk = S.lkBk || {}, L = []; for (const c of lkBookData()) { if (c.have * 2 >= c.tot && !B[c.k + ":h"]) L.push([c.k + ":h", Math.max(2, Math.round(c.rw / 3)), c.n, "half"]); if (c.have >= c.tot && !B[c.k + ":f"]) L.push([c.k + ":f", c.rw, c.n, "full"]); } return L; }
function lkWeekTasks() { const C = cosOf(), M = cmOf(); const P = [
    ["Wear a banner, a frame and a warp trail", () => !!(C.eq.banner && C.eq.frame && C.eq.trail)],
    ["Reach Striking style or higher", () => lkStyle() >= 150],
    ["Save a look in the Full look screen", () => lkLooks().some(x => x)],
    ["Wear a title", () => !!S.vpTitle],
    ["Give your commander an aura and a companion", () => !!(M.eq.au && M.eq.cp)],
    ["Wear an outfit on your commander", () => !!M.eq.o],
    ["Fill half of any set in the Collection Book", () => lkBookData().some(c => c.have * 2 >= c.tot)],
    ["Fly a thruster from the Armory", () => !!(iaState().eq || {}).thruster],
    ["Pick an arrival for your chamber", () => !!M.eq.en]];
  const w = LK_WEEK(), out = []; let i = (w * 7) % P.length; while (out.length < 3) { if (!out.includes(P[i])) out.push(P[i]); i = (i + 4) % P.length; } return out.map(t => [t[0], (() => { try { return !!t[1](); } catch (e) { return false; } })()]); }
const LK_WRW = 5;
function lkWeekReady() { return S.lkWk !== LK_WEEK() && lkWeekTasks().every(t => t[1]); }
function lkBookHTML() { const D = lkBookData(), B = S.lkBk = S.lkBk || {}, T = lkWeekTasks(), done = S.lkWk === LK_WEEK(), ready = !done && T.every(t => t[1]), left = 7 - ((Math.floor(Date.now() / 864e5) + 3) % 7);
  const wk = `<div class="lkwk${ready ? " ready" : ""}"><div class="lkwkh"><small>Weekly style challenge</small><b>${done ? "Done this week" : `${T.filter(t => t[1]).length} of 3`}</b><span>New tasks in ${left} day${left > 1 ? "s" : ""}</span></div>
    <ul>${T.map(t => `<li class="${t[1] ? "ok" : ""}"><i>${t[1] ? "✓" : "○"}</i>${esc(t[0])}</li>`).join("")}</ul>
    ${done ? `<p class="note">${VT}${LK_WRW} claimed. Come back next week.</p>` : `<button class="btn ${ready ? "amber" : "ghost"} wide" data-act="lkWeekClaim"${ready ? "" : " disabled"}>${ready ? `Claim ${VT}${LK_WRW} Void Tokens` : `Finish all three for ${VT}${LK_WRW}`}</button>`}</div>`;
  const tot = D.reduce((a, c) => a + c.have, 0), all = D.reduce((a, c) => a + c.tot, 0), grp = {}; for (const c of D) (grp[c.g] = grp[c.g] || []).push(c);
  const ring = (p, col) => { const R = 2 * Math.PI * 15; return `<svg viewBox="0 0 36 36" class="lkbr"><circle cx="18" cy="18" r="15" class="t"/><circle cx="18" cy="18" r="15" class="f" style="stroke:${col}" stroke-dasharray="${R.toFixed(1)}" stroke-dashoffset="${(R * (1 - p)).toFixed(1)}"/></svg>`; };
  const card = c => { const p = c.tot ? c.have / c.tot : 0, h = B[c.k + ":h"], f = B[c.k + ":f"], col = p >= 1 ? "#ffd36a" : p >= .5 ? "#b48cff" : "#6fc8ff";
    const btn = c.have >= c.tot && !f ? `<button class="btn amber sm" data-act="lkBkClaim" data-k="${c.k}:f">Claim ${VT}${c.rw}</button>` : c.have * 2 >= c.tot && !h ? `<button class="btn amber sm" data-act="lkBkClaim" data-k="${c.k}:h">Claim ${VT}${Math.max(2, Math.round(c.rw / 3))}</button>` : f ? `<small class="lkbd">✓ Complete</small>` : `<small class="lkbd">Half: ${VT}${Math.max(2, Math.round(c.rw / 3))} · Full: ${VT}${c.rw}</small>`;
    return `<div class="lkbk${p >= 1 ? " full" : ""}"><div class="lkbkh">${ring(p, col)}<div><b>${esc(c.n)}</b><small>${c.have} of ${c.tot}</small></div>${btn}</div><div class="lkcells">${c.cells.map(x => `<span class="${x.on ? "on" : ""}" title="${esc(x.t)}${x.on ? "" : " (missing)"}">${x.h}</span>`).join("")}</div></div>`; };
  return `<div class="hd"><div><div class="chapter">Items</div><h2>Collection Book</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    ${wk}<p class="lkbkt"><b>${fmt(tot)}</b> of ${fmt(all)} pieces collected. Half a set and a full set each pay Void Tokens once.</p>
    ${Object.keys(grp).map(g => `<h3 class="lkh3">${esc(g)} <small>${grp[g].filter(c => c.have >= c.tot).length} of ${grp[g].length} complete</small></h3><div class="lkbks">${grp[g].map(card).join("")}</div>`).join("")}`; }
/* ---------- wishlist ---------- */
function lkWish() { return S.lkWish = S.lkWish && typeof S.lkWish === "object" ? S.lkWish : {}; }
function lkCardKey(b) { if (b.classList.contains("cwc")) return "w:" + (b.dataset.id || ""); if (b.classList.contains("cmcard")) return "c:" + b.dataset.k + ":" + (b.dataset.id || ""); if (b.classList.contains("iacard")) return "a:" + (b.dataset.def || ""); return ""; }
function lkOwns(key) { const [t, a, c] = key.split(":"); try { if (t === "w") return !!cosOf().own[a]; if (t === "c") return !!c && cmHas(a, c); if (t === "a") return iaState().items.some(x => x.def === a && (x.status === "owned" || x.status === "escrow")); } catch (e) {} return false; }
function lkWishCheck() { if (!S) return; const W = lkWish(); for (const k of Object.keys(W)) if (lkOwns(k)) { toast(`★ From your wishlist: ${W[k]} is yours now.`, "win"); delete W[k]; dirty(); } }
setTimeout(() => { try { lkWishCheck(); } catch (e) {} }, 9000); setInterval(() => { try { if (!document.hidden) lkWishCheck(); } catch (e) {} }, 60000);
/* ---------- cards: rarity, sheen, search, sort, compare ---------- */
const LK_CMR = { Common: 1, Uncommon: 2, Rare: 3, Epic: 4, Legendary: 5, Mythic: 6, Exotic: 7, Celestial: 8 };
function lkRarOf(b) { if (b.classList.contains("cwc")) return b.classList.contains("r-myth") ? 6 : b.classList.contains("r-set") ? 5 : b.classList.contains("r-prem") ? 3 : 1;
  if (b.classList.contains("cmcard")) { const t = (b.querySelector(".cmrar") || {}).textContent || ""; return LK_CMR[t.trim()] || 1; }
  const rc = (b.style.getPropertyValue("--rc") || "").trim().toLowerCase(); const i = FS_TIER.findIndex(x => x && x[1].toLowerCase() === rc); return i > 0 ? i : 1; }
function lkCards(sc) { const cards = [...sc.querySelectorAll(".cwc,.cmcard,.iacard")].filter(b => !b.closest(".lkhd,.lkeq,.lkmd")); if (!cards.length) return;
  const W = lkWish(), q = (G.lkQ || "").trim().toLowerCase();
  for (const b of cards) { const r = lkRarOf(b); b.dataset.lkr = r; if (r >= 5 && !b.querySelector(".lksh")) { b.classList.add("lklive"); b.insertAdjacentHTML("beforeend", `<i class="lksh" style="animation-delay:-${((Math.random() * 9) | 0)}s"></i>`); }
    const key = lkCardKey(b); if (W[key] && !b.querySelector(".lkwb")) b.insertAdjacentHTML("beforeend", `<em class="lkwb" title="On your wishlist">★</em>`);
    b.hidden = !!q && !(b.textContent || "").toLowerCase().includes(q);
    if (!b._lkh) { b._lkh = 1; let tm = 0, x0 = 0, y0 = 0; const stop = () => { clearTimeout(tm); tm = 0; };
      b.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; stop(); tm = setTimeout(() => { tm = 0; b._lkc = 1; lkCompare(b); }, 520); });
      b.addEventListener("pointermove", e => { if (tm && Math.hypot(e.clientX - x0, e.clientY - y0) > 9) stop(); }); b.addEventListener("pointerup", stop); b.addEventListener("pointercancel", stop); b.addEventListener("pointerleave", stop);
      b.addEventListener("contextmenu", e => { if (b._lkc) e.preventDefault(); });
      b.addEventListener("click", e => { if (b._lkc) { b._lkc = 0; e.preventDefault(); e.stopPropagation(); } }, true); } }
  if (G.lkSort) { const par = new Set(cards.map(b => b.parentElement)); for (const p of par) { const L = [...p.children].filter(c => cards.includes(c)); L.sort((a, b) => (b.classList.contains("lock") || b.classList.contains("dim") ? 0 : 1) - (a.classList.contains("lock") || a.classList.contains("dim") ? 0 : 1) || (+b.dataset.lkr) - (+a.dataset.lkr)); for (const c of L) p.appendChild(c); } }
  const first = cards[0].parentElement; let T = sc.querySelector(".lktools"); if (!T) { T = document.createElement("div"); T.className = "lktools"; first.before(T);
    T.innerHTML = `<label class="lkq"><span>⌕</span><input type="search" placeholder="Search this slot" aria-label="Search this slot"></label><button class="lksort" data-lksort="1" aria-pressed="false">✦ Rarest first</button><small>Hold a card to compare</small>`;
    const inp = T.querySelector("input"); inp.value = G.lkQ || ""; inp.addEventListener("input", () => { G.lkQ = inp.value; const qq = inp.value.trim().toLowerCase(); sc.querySelectorAll(".cwc,.cmcard,.iacard").forEach(b => { if (!b.closest(".lkhd,.lkmd")) b.hidden = !!qq && !(b.textContent || "").toLowerCase().includes(qq); }); });
    T.querySelector(".lksort").addEventListener("click", () => { G.lkSort = !G.lkSort; renderSheet(); }); }
  const sb = T.querySelector(".lksort"); sb.classList.toggle("on", !!G.lkSort); sb.setAttribute("aria-pressed", G.lkSort ? "true" : "false"); }
function lkCompare(b) { const par = b.parentElement, arm = b.classList.contains("iacard"); const worn = [...par.children].find(c => c !== b && (arm ? /Equipped/.test((c.querySelector("small") || {}).textContent || "") : c.classList.contains("on")));
  const cl = e => { const c = e.cloneNode(true); c.removeAttribute("data-act"); c.hidden = false; c.querySelectorAll(".lksh,.lkwb").forEach(x => x.remove()); c.classList.remove("sel"); return c.outerHTML; };
  const rn = e => (FS_TIER[+e.dataset.lkr] || FS_TIER[1])[0];
  if (b.classList.contains("on") && !arm) { toast("You're wearing this one.", "info"); return; }
  lkModal(`<div class="lkcmp"><h3 class="lkh3">Compare</h3><div class="lkcmpg"><div><small>Wearing now</small>${worn ? cl(worn) + `<em>${rn(worn)}</em>` : `<p class="note">Nothing in this slot.</p>`}</div><span class="lkvs">⇄</span><div><small>This one</small>${cl(b)}<em>${rn(b)}</em></div></div>
    <p class="note">${+b.dataset.lkr > (worn ? +worn.dataset.lkr : 0) ? "A rarer piece: wearing it lifts your style." : worn && +b.dataset.lkr < +worn.dataset.lkr ? "What you wear now is rarer." : "Same rarity: pick the one you like."}</p></div>`, "lkmcmp"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }
/* ---------- one Equip bar ---------- */
function lkSel(sc) { if (sheet.type === "wardrobe") return sc.querySelector(".cwc.sel") || sc.querySelector(".cwc.on"); if (sheet.type === "chamber") return sc.querySelector(".cmcard.sel"); if (sheet.type === "armory") return sc.querySelector(".iacard.on"); return null; }
function lkBar(sc) { sc.querySelectorAll(".lkpx").forEach(e => e.classList.remove("lkpx")); const old = sc.querySelector(".lkeq"); if (old) old.remove();
  const body = e => e && !e.closest(".lkhd,.lkeq,.lkmd"), q = sel => [...sc.querySelectorAll(sel)].find(body), B = [];
  const px = (el, label, cls) => { if (!el || el.disabled) return; el.classList.add("lkpx"); B.push([label || el.textContent.trim(), cls || (el.classList.contains("amber") ? "amber" : "ghost"), el]); };
  let name = "", status = ""; const card = lkSel(sc), key = card ? lkCardKey(card) : "", locked = !!card && !card.classList.contains("on") && (card.classList.contains("lock") || card.classList.contains("dim"));
  if (card) { name = ((card.querySelector("b") || {}).textContent || "").trim(); status = ((card.querySelector("small") || {}).textContent || "").trim(); }
  const nb = q(".cwbar"); if (nb) { nb.classList.add("lkpx"); status = ((nb.querySelector("span") || {}).textContent || "").trim(); px(nb.querySelector("[data-act=cwRevert],[data-act=cmRevert]")); px(nb.querySelector("[data-act=cwSave],[data-act=cmSave]"), "", "amber"); }
  else if (sheet.type === "wardrobe") { px(q(".cwsb [data-act=cwEq]")); if (locked) px(q(".cwsb [data-act=vpOpen],.cwsb [data-act=cwTab]"), "How to get it"); }
  else if (sheet.type === "armory") { px(q("[data-act=iaEq]")); if (locked) px(q("[data-act=iaFind]"), "Find it on the Exchange");
    const cp = [...sc.querySelectorAll(".iacopies [data-act=iaPick]")].filter(x => !/equipped|listed/.test(x.textContent)); if (cp.length > 1 && !q("[data-act=iaList]")) B.push(["Sell a spare", "ghost", null, () => { ACT.iaPick({ id: cp[cp.length - 1].dataset.id }); setTimeout(() => { const L = document.querySelector(".sheet [data-act=iaList]"); if (L) L.scrollIntoView({ block: "center", behavior: "smooth" }); }, 120); }]); }
  else if (sheet.type === "avatars") { const u = q("[data-act=avatar]"); if (u && !u.disabled) { px(u, "Use this portrait", "amber"); name = ((sc.querySelector(".avbig b") || {}).textContent || "").trim(); status = "Portrait"; } }
  if (card && locked && nb) { if (sheet.type === "wardrobe") px(q(".cwsb [data-act=vpOpen],.cwsb [data-act=cwTab]"), "How to get it"); }
  if (card && locked && sheet.type === "chamber") { const how = ((card.querySelector("small") || {}).textContent || "").trim().replace(/^🔒\s*/, ""); B.push(["How to get it", "ghost", null, () => toast(how && !/^Locked$/i.test(how) ? `${name}: ${how}.` : `${name} comes from events, the Void Pass and the Depths. Keep playing to earn it.`, "info")]); }
  if (card && locked && key && key.split(":").pop()) { const W = lkWish(), on = !!W[key]; B.push([on ? "★ On wishlist" : "☆ Wishlist", on ? "lkwon" : "ghost", null, () => { if (W[key]) delete W[key]; else { W[key] = name || "A piece"; toast(`★ ${name} is on your wishlist. The Locker tells you when it's yours.`, "info"); } dirty(); renderSheet(); }]);
    if (sheet.type === "chamber" && !B.some(x => /get/i.test(x[0]))) status = status.replace(/^🔒\s*/, "How to get it: "); }
  if (!B.length) return;
  const el = document.createElement("div"); el.className = "lkeq"; el.innerHTML = `<div class="lkeqi">${card ? `<span class="lkeqr" style="--c:${(FS_TIER[+card.dataset.lkr || lkRarOf(card)] || FS_TIER[1])[1]}"></span>` : ""}<div><b>${esc(name || "Your look")}</b><small>${esc(status)}</small></div></div><div class="lkeqb">${B.map((x, i) => `<button class="btn ${x[1]} sm" data-lkb="${i}">${esc(x[0])}</button>`).join("")}</div>`;
  el.addEventListener("click", e => { const t = e.target.closest("[data-lkb]"); if (!t) return; const x = B[+t.dataset.lkb]; if (!x) return; if (x[3]) x[3](); else if (x[2]) x[2].click(); });
  sc.appendChild(el); }
/* ---------- the head, now with Full look and the style ring ---------- */
lkHead = function () { const sc = lkStyle(), r = lkRank(sc), S0 = lkSecs(), [ca, cc] = lkCur(), ring = 2 * Math.PI * 16, off = ring * (1 - r.p), sec = S0[ca];
  let dot = false; try { dot = lkWeekReady() || lkBkClaims().length > 0; } catch (e) {}
  return `<div class="lkbar"><button class="lkpt" data-act="lkLook" aria-label="Full look">${cosFrame(G.me, avCanvas(G.me, "avc"))}</button><div class="lkid"><small>The Locker</small><b>${esc(G.myName || "Commander")}</b><button class="lklkb" data-act="lkLook">✦ Full look · Looks · Photo</button></div>
    <button class="lkrg" data-act="lkStyleBk" style="--c:${r.c}" aria-label="Style ${fmt(sc)}, ${esc(r.n)}. Open the breakdown"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="t"/><circle cx="20" cy="20" r="16" class="f" stroke-dasharray="${ring.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span><b>${esc(r.n)}</b><small>${fmt(sc)} style</small></span></button>
    <button class="lkx" data-act="close" aria-label="Close">✕</button></div>
  <nav class="lksec" role="tablist">${S0.map(([k, n, ic], a) => `<button role="tab" aria-selected="${a === ca}" class="${a === ca ? "on" : ""}" data-act="lkSec" data-a="${a}"><span>${ic}</span><b>${n}</b>${dot && k === "bag" ? `<em class="lkdot"></em>` : ""}</button>`).join("")}</nav>
  <div class="lkchips" role="tablist">${sec[3].map(([n, t], c) => `<button role="tab" aria-selected="${c === cc}" class="${c === cc ? "on" : ""}" data-act="lkChip" data-a="${ca}" data-c="${c}">${esc(n)}${dot && t === "lkbook" ? ` <em class="lkdot"></em>` : ""}</button>`).join("")}</div>`; };
{ const d0 = lkDecor; lkDecor = function () { d0.apply(this, arguments); const sc = $("#sheetwrap .sheet"); if (!sc || !sheet || !sheet.lk || !LK_T[sheet.type]) { const o = sc && sc.querySelector(".lkeq"); if (o) o.remove(); return; }
  if (!G.lkSeenT || G.lkSeenT !== sheet.type) { G.lkSeenT = sheet.type; G.lkQ = ""; const T = sc.querySelector(".lktools input"); if (T) T.value = ""; }
  try { lkCards(sc); } catch (e) { console.warn("lkCards", e); } try { lkBar(sc); } catch (e) { console.warn("lkBar", e); } try { lkWishCheck(); } catch (e) {} }; }
setTimeout(() => Object.assign(ACT, {
  lkLook: () => lkLookOpen(),
  lkLookWear: d => lkLookWear(+d.i), lkLookSave: d => lkLookSave(+d.i),
  lkPhoto: () => { lkPhoto().catch(() => toast("Couldn't make the card on this device.", "warn")); },
  lkStyleBk: () => lkStyleBk(),
  lkBkClaim: d => { const L = lkBkClaims().find(x => x[0] === d.k); if (!L) return; S.lkBk[L[0]] = 1; S.vtok = (S.vtok || 0) + L[1]; dirty(); toast(`${VT}${L[1]} Void Tokens: ${L[3] === "full" ? "you completed" : "half of"} ${L[2]}.`, "win"); try { lkSound(); } catch (e) {} renderSheet(); },
  lkWeekClaim: () => { if (!lkWeekReady()) return; S.lkWk = LK_WEEK(); S.vtok = (S.vtok || 0) + LK_WRW; dirty(); toast(`${VT}${LK_WRW} Void Tokens for this week's style challenge.`, "win"); try { lkSound(); } catch (e) {} renderSheet(); } }), 90);
document.addEventListener("click", e => { const t = e.target.closest && e.target.closest(".lkmd [data-act]"); if (!t) return; const a = t.dataset.act; if (ACT[a] && /^lk/.test(a)) { e.preventDefault(); e.stopPropagation(); ACT[a](Object.assign({}, t.dataset)); } }, true);
document.head.insertAdjacentHTML("beforeend", `<style>
.lkbar .lkpt{padding:0;border:0;background:none;cursor:pointer;border-radius:50%}
.lkbar .lklkb{justify-self:start;margin-top:3px;padding:3px 10px;border-radius:999px;border:1px solid rgba(255,214,120,.45);background:linear-gradient(90deg,rgba(255,200,90,.18),rgba(201,166,255,.14),rgba(255,200,90,.18));background-size:200% 100%;color:#ffe3a3;font:inherit;font-size:.68rem;font-weight:700;letter-spacing:.03em;cursor:pointer;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;animation:lkflow 9s linear infinite}
@keyframes lkflow{to{background-position:-200% 0}}
.lkbar button.lkrg{border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left}
.lkdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffd36a;box-shadow:0 0 8px #ffb84a;vertical-align:middle;animation:lkglow 3.2s ease-in-out infinite}
.lksec button{position:relative}.lksec .lkdot{position:absolute;top:6px;right:8px}
@keyframes lkglow{50%{opacity:.45}}
.lktools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:6px 0 8px}.lktools small{color:#9d92bb;font-size:.7rem}
.lkq{flex:1 1 180px;display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:999px;border:1px solid rgba(201,166,255,.28);background:rgba(12,9,22,.9);min-width:0}
.lkq span{color:#b9a8ea}.lkq input{flex:1;min-width:0;border:0;background:none;color:#fff;font:inherit;font-size:.85rem;padding:8px 0;outline:none}
.lksort{padding:7px 12px;border-radius:999px;border:1px solid rgba(201,166,255,.28);background:rgba(20,15,36,.85);color:#cfc4ea;font:inherit;font-size:.78rem;cursor:pointer;transition:background .4s,color .4s}
.lksort.on{background:linear-gradient(180deg,#ffe3a3,#e0a94a);color:#22160a;border-color:#ffe3a3;font-weight:700}
.lkr .cwc,.lkr .cmcard,.lkr .iacard{position:relative;-webkit-touch-callout:none;user-select:none}
.lkr .cwc:hover,.lkr .cmcard:hover,.lkr .iacard:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 14px rgba(170,130,255,.2)}
.lklive{box-shadow:0 0 0 1px rgba(255,200,110,.35),0 0 18px rgba(255,180,80,.12)}
.lksh{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:1}
.lksh::before{content:"";position:absolute;top:-20%;bottom:-20%;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,236,190,.16),transparent);transform:skewX(-14deg);animation:lksheen 9s ease-in-out infinite;animation-delay:inherit}
@keyframes lksheen{0%,55%{left:-60%}100%{left:130%}}
.lkwb{position:absolute;top:5px;left:6px;z-index:2;font-style:normal;color:#ffd36a;text-shadow:0 0 8px rgba(255,190,80,.8);font-size:.85rem}
.lkpx{display:none!important}
.lkeq{position:sticky;bottom:0;z-index:6;margin:10px -4px 0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));border-radius:16px 16px 0 0;border:1px solid rgba(255,214,140,.35);border-bottom:0;background:linear-gradient(180deg,rgba(32,22,58,.97),rgba(10,7,20,.98));box-shadow:0 -10px 30px rgba(0,0,0,.55),0 -1px 18px rgba(201,166,255,.18);animation:lkup .5s ease both}
.lkeq::before{content:"";position:absolute;left:12%;right:12%;top:-1px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#ffd36a,#c9a6ff,transparent);background-size:200% 100%;animation:lkflow 7s linear infinite}
@keyframes lkup{from{opacity:0;transform:translateY(14px)}}
.lkeqi{display:flex;align-items:center;gap:9px;flex:1 1 160px;min-width:0}.lkeqi b{display:block;color:#fff;font-size:.9rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkeqi small{display:block;color:#b6abd2;font-size:.72rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkeqi>div{min-width:0}
.lkeqr{flex:none;width:10px;height:34px;border-radius:5px;background:var(--c);box-shadow:0 0 12px var(--c)}
.lkeqb{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.lkeqb .btn.amber{box-shadow:0 0 16px rgba(255,190,90,.35)}.lkeqb .lkwon{border:1px solid #ffd36a;background:rgba(255,200,90,.14);color:#ffe3a3}
.lkmd{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) max(14px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));background:rgba(3,2,8,.72);backdrop-filter:blur(6px);opacity:0;transition:opacity .45s ease}
.lkmd.in{opacity:1}.lkmd.out{opacity:0}
.lkmc{position:relative;width:min(560px,100%);max-height:100%;overflow:auto;border-radius:20px;border:1px solid rgba(201,166,255,.35);background:radial-gradient(120% 80% at 50% 0%,#211741,#0a0714 70%);box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px rgba(150,110,255,.15);padding:14px;transform:translateY(16px);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.lkmd.in .lkmc{transform:none}.lkmd.lkmlook .lkmc{width:min(860px,100%)}
.lkmx{position:absolute;top:10px;right:10px;z-index:5;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(8,6,16,.7);color:#fff;font:inherit;cursor:pointer}
.lkh3{margin:14px 2px 8px;font:700 .95rem/1.2 Georgia,serif;color:#f0e6ff}.lkh3 small{font:500 .72rem system-ui,sans-serif;color:#9f94bf;margin-left:6px}
.lkscene{position:relative;overflow:hidden;border-radius:16px;aspect-ratio:16/10;max-height:62vh;width:100%;background:radial-gradient(90% 70% at 70% 30%,rgba(255,255,255,.08),transparent 60%),linear-gradient(150deg,var(--c1,#3a2a7a),var(--c2,#0a0714));background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.12)}
.lkscene::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,3,10,.15) 40%,rgba(4,3,10,.88));pointer-events:none;z-index:2}
.lkrays{position:absolute;inset:-30%;background:conic-gradient(from 200deg at 70% 10%,transparent,rgba(255,236,200,.1) 8deg,transparent 18deg,rgba(255,236,200,.07) 30deg,transparent 42deg);animation:lkrot 80s linear infinite;z-index:1}
@keyframes lkrot{to{transform:rotate(360deg)}}
.lkmote{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.lkfig{position:absolute;right:2%;bottom:0;height:96%;z-index:2;filter:drop-shadow(0 0 22px rgba(0,0,0,.6));animation:lkin 1.2s ease both}
.lkship{position:absolute;left:3%;top:12%;width:44%;z-index:2;animation:lkdrift 14s ease-in-out infinite alternate}
.lkship img{width:100%;filter:drop-shadow(0 0 18px rgba(var(--o),.55))}.lkship i{position:absolute;left:-6%;top:48%;width:30%;height:14%;border-radius:50%;background:radial-gradient(closest-side,rgba(var(--o),.85),rgba(var(--o),0));filter:blur(4px);opacity:.85}
@keyframes lkdrift{from{transform:translate(0,0)}to{transform:translate(10px,-8px)}}
@keyframes lkin{from{opacity:0;transform:translateX(18px)}}
.lkname{position:absolute;left:14px;bottom:12px;right:42%;z-index:4;display:flex;align-items:center;gap:10px;min-width:0}.lkname .avc{width:58px;height:58px}.lkname>div:last-child{display:grid;gap:3px;min-width:0}.lkname b{font:700 1.25rem/1.1 Georgia,serif;color:#fff;text-shadow:0 2px 10px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkname i{font-style:normal;color:#ffe08a;font-size:.8rem}
.lkchip{justify-self:start;display:inline-block;padding:3px 9px;border-radius:999px;border:1px solid var(--c);color:var(--c);background:rgba(0,0,0,.45);font-size:.72rem;font-weight:700;white-space:nowrap}
.lkacts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.lkacts .btn{flex:1 1 160px}
.lklooks{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.lklkc{display:grid;grid-template-columns:44px minmax(0,1fr);grid-template-rows:auto auto;column-gap:8px;row-gap:6px;align-items:center;padding:8px;border-radius:12px;border:1px solid rgba(201,166,255,.25);background:linear-gradient(160deg,#1a1330,#0b0816)}
.lklkc img,.lklkc .lkle{grid-row:span 1;width:44px;height:44px;border-radius:10px;object-fit:cover;object-position:top;background:#120d22;display:grid;place-items:center;color:#6f6590;font-weight:700}
.lklkc b{font-size:.85rem;color:#efe7ff}.lklkc>div{grid-column:1/-1;display:flex;gap:6px}.lklkc>div .btn{flex:1}.lklkc.empty{border-style:dashed;opacity:.85}
.lksb{display:grid;gap:4px}.lksbh{display:grid;justify-items:center;padding:10px 0 4px}.lksbh small{letter-spacing:.3em;text-transform:uppercase;color:#a99ec4;font-size:.65rem}.lksbh b{font:700 2.6rem/1 Georgia,serif;color:var(--c);text-shadow:0 0 18px var(--c)}.lksbh span{color:var(--c);font-weight:700}
.lkrk{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin:8px 0}.lkrk i{font-style:normal;display:grid;justify-items:center;padding:6px 2px;border-radius:8px;border:1px solid rgba(255,255,255,.1);opacity:.45}.lkrk i.on{opacity:1;border-color:var(--c);box-shadow:inset 0 0 12px rgba(255,255,255,.04)}.lkrk b{font-size:.62rem;color:var(--c)}.lkrk small{font-size:.58rem;color:#9d92bb}
.lknx{text-align:center;color:#cfc4ea;font-size:.85rem;margin:2px 0 4px}
.lksbr{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) auto;gap:8px;align-items:center;padding:4px 2px;font-size:.8rem}.lksbr span{color:#e6ddff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lksbr i{height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.lksbr u{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#8a6cff,#ffd36a);animation:lkbar 1.4s ease both}.lksbr b{color:#ffe3a3;font-size:.78rem}
@keyframes lkbar{from{transform:scaleX(0);transform-origin:left}}
.lktip{margin:0;padding-left:18px;color:#b6abd2;font-size:.8rem;display:grid;gap:4px}
.lkcmp .lkcmpg{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:center}.lkcmpg>div{display:grid;gap:6px;justify-items:stretch;text-align:center}.lkcmpg small{color:#a99ec4;letter-spacing:.14em;text-transform:uppercase;font-size:.62rem}.lkcmpg em{font-style:normal;color:#ffe3a3;font-size:.78rem}.lkcmpg .cwc,.lkcmpg .cmcard,.lkcmpg .iacard{pointer-events:none;width:100%}.lkvs{font-size:1.4rem;color:#c9a6ff}
.lkwk{border-radius:16px;padding:12px;border:1px solid rgba(255,214,140,.3);background:radial-gradient(100% 120% at 0% 0%,rgba(255,190,90,.16),transparent 60%),linear-gradient(160deg,#1d1530,#0b0816);margin-bottom:6px}
.lkwk.ready{border-color:#ffd36a;box-shadow:0 0 22px rgba(255,190,90,.22)}
.lkwkh{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px}.lkwkh small{grid-column:1/-1;letter-spacing:.24em;text-transform:uppercase;font-size:.62rem;color:#e8c98a}.lkwkh b{font:700 1.1rem Georgia,serif;color:#fff}.lkwkh span{color:#a99ec4;font-size:.72rem;align-self:center}
.lkwk ul{list-style:none;margin:8px 0;padding:0;display:grid;gap:5px}.lkwk li{display:flex;gap:8px;align-items:center;color:#cfc4ea;font-size:.85rem}.lkwk li i{font-style:normal;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,255,255,.25);font-size:.7rem;flex:none}.lkwk li.ok{color:#d9ffe6}.lkwk li.ok i{background:#3ad38a;border-color:#7dffb0;color:#04140b}
.lkbkt{color:#b6abd2;font-size:.82rem}.lkbkt b{color:#ffe3a3}
.lkbks{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
.lkbk{padding:10px;border-radius:14px;border:1px solid rgba(201,166,255,.2);background:linear-gradient(160deg,#171127,#0a0714)}.lkbk.full{border-color:rgba(255,211,106,.55);box-shadow:0 0 16px rgba(255,190,90,.14)}
.lkbkh{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:8px;align-items:center}.lkbkh b{display:block;color:#fff;font-size:.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lkbkh small{color:#a99ec4;font-size:.72rem}.lkbd{color:#9d92bb;font-size:.66rem;text-align:right}
.lkbr{width:40px;height:40px;transform:rotate(-90deg)}.lkbr circle{fill:none;stroke-width:4}.lkbr .t{stroke:rgba(255,255,255,.1)}.lkbr .f{stroke-linecap:round;transition:stroke-dashoffset 1.2s ease}
.lkcells{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.lkcells>span{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.1);background:#0d0a18;filter:grayscale(1) brightness(.45);transition:filter .6s}.lkcells>span.on{filter:none;border-color:rgba(255,255,255,.3)}
.lkcells>span>i{font-style:normal;width:100%;height:100%;border-radius:7px;display:grid;place-items:center;font-size:.8rem;color:#fff;background:linear-gradient(140deg,var(--c1),var(--c2))}.lkcells .iasw{transform:scale(.8)}
@media (max-width:520px){.lkbar .lklkb{font-size:.6rem;padding:3px 8px}.lkname{right:30%}.lkname b{font-size:1.05rem}.lkscene{aspect-ratio:4/5;max-height:58vh}.lkfig{height:78%;right:-6%}.lkship{width:70%;top:6%}.lkeq{gap:8px}.lkeqb{flex:1 1 100%}.lkeqb .btn{flex:1}}
@media (prefers-reduced-motion:reduce){.lksh::before,.lkrays,.lkship,.lklkb,.lkeq::before,.lkdot{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1178 ok")
