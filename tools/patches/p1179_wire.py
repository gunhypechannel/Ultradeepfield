"""v1179 THE LOCKER, SIMPLER AND DEEPER (owner: "build it all", "do it all for me").
* Three sections instead of five: Look (you and your display), Ship (everything on the flagship), Bag (caches, Hall of Deeds,
  Collection Book, gear, items, Vault).
* Best look: one tap wears the highest-style piece you own in every slot (Wardrobe, chamber, title, Armory).
* New inbox: one "N new" pill lists everything you haven't looked at, with a jump to each.
* Companion bonds: a companion grows with you in battle (levels 1-10). Each level adds a layer to how it looks (steadier glow,
  slow trail, orbit ring, brighter core, a halo at 10); levels 5 and 10 pay a Rare and a Void Cache.
* Your companion now stands in the Full look scene.
* Void Caches in three tiers (Common, Rare, Void) with the odds on the page, a pity ring (every 10 Common opens without a Rare
  or better guarantees one) and banner shards (5 craft a banner you don't own). All earn-only.
* Hall of Deeds: trophies for what you have done (wins, bosses, Depths floors, style ranks, sets, bonds), dated, each paying a cache.
* The weekly style challenge and every completed set also pay a Rare Cache.
GAME_V 1179."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1179;", s); assert k == 1
rep("lkbook: () => lkBookHTML(),", "lkbook: () => lkBookHTML(), lkcache: () => lkCacheHTML(), lkhall: () => lkHallHTML(),")
JS = r'''
/* ---------- v1179 the Locker, simpler and deeper ---------- */
LK_T.lkcache = ["lkcache", "Caches", "✦"]; LK_T.lkhall = ["lkhall", "Hall", "🏆"];
lkSecs = function () { const fams = (typeof IA_FAMS !== "undefined" ? IA_FAMS : [["thruster", "Thrusters"]]).map(f => [f[1], "armory", { iaFam: f[0] }]);
  return [["look", "Look", "◈", [["Commander", "chamber", { tab: "cmd" }], ["Outfit", "chamber", { tab: "out" }], ["Pose", "chamber", { tab: "pose" }], ["Aura", "chamber", { tab: "au" }], ["Companion", "chamber", { tab: "cp" }], ["Portrait", "avatars", {}], ["Frame", "wardrobe", { k: "frame" }], ["Title", "lktitle", {}], ["Banner", "wardrobe", { k: "banner" }], ["Chamber", "chamber", { tab: "bg" }], ["Arrival", "chamber", { tab: "en" }], ["Evolving", "chamber", { tab: "ev" }], ["Advisor", "wardrobe", { k: "adv" }], ["Clip frame", "wardrobe", { k: "clip" }], ["Wheel", "wardrobe", { k: "wheel" }], ["Loadouts", "chamber", { tab: "lo" }]]],
    ["ship", "Ship", "✦", fams.concat([["Warp trail", "wardrobe", { k: "trail" }], ["Laser", "wardrobe", { k: "laser" }], ["World aura", "wardrobe", { k: "aura" }], ["Living skin", "wardrobe", { k: "skinx" }]])],
    ["bag", "Bag", "▣", [["Caches", "lkcache", {}], ["Hall", "lkhall", {}], ["Book", "lkbook", {}], ["Hold", "flagship", { tab: "gear" }], ["Sets", "sets", {}], ["Forge", "flagship", { tab: "forge" }], ["Materials", "flagship", { tab: "mats" }], ["Items", "inv", {}], ["Collections", "chamber", { tab: "col" }], ["Vault", "vault", {}]]]]; };
/* ---------- companion bonds ---------- */
const CPB_T = [0, 5, 15, 30, 50, 80, 120, 170, 230, 300];
const CPB_P = [[2, "A steadier glow"], [3, "A slow trail"], [5, "An orbit ring · Rare Cache"], [7, "A brighter core"], [10, "A halo · Void Cache"]];
function cpBond(id) { const B = S.cpBond = S.cpBond || {}, xp = B[id] || 0; let lv = 0; for (const t of CPB_T) if (xp >= t) lv++; const nx = CPB_T[lv]; return { xp, lv, nx, p: nx ? (xp - CPB_T[lv - 1]) / (nx - CPB_T[lv - 1]) : 1 }; }
function cpBondGain(n) { try { const M = cmOf(), id = M.eq && M.eq.cp; if (!id) return; const b0 = cpBond(id).lv; S.cpBond[id] = (S.cpBond[id] || 0) + n; const b1 = cpBond(id).lv; dirty();
    if (b1 > b0) { const it = CM_CP.find(x => x.id === id), nm = it ? it.n : "Your companion", R = S.cpBondR = S.cpBondR || {}; let gift = "";
      if (b1 >= 5 && !R[id + ":5"]) { R[id + ":5"] = 1; S.vcR = (S.vcR || 0) + 1; gift = " A Rare Cache is in your Bag."; } if (b1 >= 10 && !R[id + ":10"]) { R[id + ":10"] = 1; S.vcV = (S.vcV || 0) + 1; gift = " A Void Cache is in your Bag."; }
      toast(`${nm} bond level ${b1}.${gift}`, "win"); } } catch (e) {} }
{ const r1 = recordBattle; recordBattle = function (rep) { const had = rep && rep.recDone; const r = r1.apply(this, arguments); try { if (rep && !had && rep.recDone && !rep.test) cpBondGain(rep.winner === "draw" ? 1 : repWin(rep) ? 3 : 1); } catch (e) {} return r; }; }
{ const c0 = cmCpHTML; cmCpHTML = function (id) { const h = c0.apply(this, arguments); if (!h || !id) return h; let lv = 1; try { lv = cpBond(id).lv; } catch (e) {} return h.replace('class="cmcp', `data-bl="${lv}" class="cmcp cpbl` + (lv >= 3 ? " bl3" : "") + (lv >= 5 ? " bl5" : "") + (lv >= 7 ? " bl7" : "") + (lv >= 10 ? " bl10" : "")).replace('style="', `style="--bl:${lv};`); }; }
function cpBondHTML() { const M = cmOf(), id = M.eq && M.eq.cp, it = id && CM_CP.find(x => x.id === id); if (!it) return `<div class="lkbond"><b>Companion bond</b><small>Wear a companion and it grows with you: every battle builds your bond, up to level 10.</small></div>`;
  const b = cpBond(id); return `<div class="lkbond"><div class="lkbondh"><div class="lkbondc">${cmCpHTML(id)}</div><div><small>Companion bond</small><b>${esc(it.n)} · Level ${b.lv}</b><i><u style="width:${(b.p * 100).toFixed(0)}%"></u></i><span>${b.nx ? `${b.xp - CPB_T[b.lv - 1]} of ${b.nx - CPB_T[b.lv - 1]} to level ${b.lv + 1} · a won battle +3, any other +1` : "Fully bonded"}</span></div></div>
    <div class="lkbondp">${CPB_P.map(([l, t]) => `<span class="${b.lv >= l ? "on" : ""}"><em>Lv ${l}</em>${esc(t)}</span>`).join("")}</div></div>`; }
{ const s0 = lkSceneHTML; lkSceneHTML = function () { const h = s0.apply(this, arguments); let cp = ""; try { const L = cmLook(); if (L.cp) cp = `<div class="lkcpw">${cmCpHTML(L.cp)}</div>`; } catch (e) {} return h.replace('<div class="lkname">', cp + '<div class="lkname">'); }; }
/* ---------- best look ---------- */
const LK_RORD = ["common", "uncommon", "rare", "epic", "legendary", "mythic", "transcendent", "exotic", "celestial"];
async function lkBest() { const before = lkStyle(), C = cosOf(), M = cmOf(); let n = 0;
  for (const k in COS_K) { let best = null, bs = -1; for (const id of Object.keys(C.own || {})) { if (!C.own[id]) continue; const d = cosDef(id); if (!d || d.k !== k) continue; const sc = /S\d+$/.test(id) ? 70 : /F\d+$/.test(id) ? 14 : 40; if (sc > bs) { bs = sc; best = id; } }
    const cur = C.eq[k], cs = !cur ? -1 : /S\d+$/.test(cur) ? 70 : /F\d+$/.test(cur) ? 14 : 40; if (best && bs > cs) { C.eq[k] = best; n++; } }
  for (const kind of ["au", "cp", "bg", "en"]) { const own = M.own && M.own[kind]; if (!own || typeof own !== "object") continue; let best = null, br = -1;
    for (const id of Object.keys(own)) { if (!own[id] || !cmHas(kind, id)) continue; const it = cmItem(kind, id), r = LK_RORD.indexOf((it && it.r) || "common"); if (r > br) { br = r; best = id; } }
    const cur = M.eq[kind], cr = cur ? LK_RORD.indexOf(((cmItem(kind, cur) || {}).r) || "common") : -1; if (best && br > cr) { M.eq[kind] = best; n++; } }
  if (!S.vpTitle && (S.vpTitles || []).length) { S.vpTitle = S.vpTitles[S.vpTitles.length - 1]; n++; }
  dirty(); try { syncPlayer(); } catch (e) {}
  try { if (typeof iaOnline === "function" && iaOnline()) { const st = iaState(), bySlot = {}; for (const it of st.items) { if (it.status !== "owned") continue; const sl = iaSlot(it.def), r = (IA_TH[it.def] || {}).rar || 0; if (!bySlot[sl] || r > bySlot[sl][1]) bySlot[sl] = [it.id, r]; }
      for (const sl in bySlot) { const cur = (st.eq || {})[sl], ci = cur && st.items.find(x => x.id === cur), cr = ci ? (IA_TH[ci.def] || {}).rar || 0 : -1; if (bySlot[sl][1] > cr) { try { await ACT.iaEq({ id: bySlot[sl][0] }); n++; } catch (e) {} } } } } catch (e) {}
  const after = lkStyle(); toast(n ? `Best look on: style ${fmt(before)} → ${fmt(after)}.` : "You're already wearing your best look.", n ? "win" : "info"); try { lkSound(); } catch (e) {} if (sheet) renderSheet(); }
/* ---------- the New inbox ---------- */
const CM_KTAB = { au: "au", cp: "cp", bg: "bg", en: "en", ev: "ev", o: "out" };
function lkNewList() { const L = []; try { const C = cosOf(); C.seen = C.seen || {}; for (const id of Object.keys(C.own || {})) if (C.own[id] && !C.seen[id]) { const d = cosDef(id); if (d) L.push({ n: d.n, sub: (COS_K[d.k] || [d.k])[0], go: ["wardrobe", { k: d.k, sel: id }], seen: () => { C.seen[id] = 1; } }); } } catch (e) {}
  try { const M = cmOf(); for (const kind of Object.keys(CM_KTAB)) { const own = M.own && M.own[kind]; if (!own || typeof own !== "object") continue; for (const id of Object.keys(own)) if (own[id] && !M.seen[kind + ":" + id]) { const it = cmItem(kind, id); L.push({ n: (it && it.n) || id, sub: (CM_TABS.find(t => t[0] === CM_KTAB[kind]) || [0, "Commander"])[1], go: ["chamber", { tab: CM_KTAB[kind] }], seen: () => { M.seen[kind + ":" + id] = 1; } }); } } } catch (e) {}
  return L; }
function lkNewOpen() { const L = lkNewList(); G.lkNewL = L;
  lkModal(`<div class="lknw"><h3 class="lkh3">New in your Locker <small>${L.length} piece${L.length === 1 ? "" : "s"}</small></h3>${L.length ? `<div class="lknwl">${L.map((x, i) => `<div><span><b>${esc(x.n)}</b><small>${esc(x.sub)}</small></span><button class="btn amber sm" data-act="lkNewGo" data-i="${i}">Show</button></div>`).join("")}</div><button class="btn ghost wide" data-act="lkNewAll">Mark all as seen</button>` : `<p class="note">Nothing new. New pieces show up here.</p>`}</div>`, "lkmnew"); }
function lkGoType(t, pr) { const S0 = lkSecs(); for (let a = 0; a < S0.length; a++) { const c = S0[a][3].findIndex(x => x[1] === t && Object.keys(x[2]).every(k => pr[k] === undefined || x[2][k] === pr[k])); if (c >= 0) { lkGoTo(a, c); if (pr.sel && sheet) { sheet.sel = pr.sel; renderSheet(); } return; } } }
/* ---------- Void Caches, three tiers ---------- */
function lkCosPool() { const sx = cosSx(), C = cosOf(), pool = []; for (let si = 0; si <= sx; si++) for (const k of COS_ORDER) for (const id of [k + si, k + "F" + si]) { const d = cosDef(id); if (d && k !== "skinx" && (!d.free || k === "frame" || k === "trail") && !C.own[id]) pool.push(id); } return pool; }
function lkShard(n) { S.bnSh = (S.bnSh || 0) + n; return { t: `⚑${n} Banner shard${n > 1 ? "s" : ""} (${S.bnSh} of 5)`, ic: "⚑", rar: "rare" }; }
function lkRollR() { const r = Math.random(), pool = lkCosPool();
  if (r < .18) { if (pool.length) { const id = pool[Math.floor(Math.random() * pool.length)]; cosGive(id, 1); return { cos: id, rar: "epic" }; } return lkShard(2); }
  if (r < .30) return lkShard(1);
  if (r < .52) { S.shards = (S.shards || 0) + 25; return { t: "◆25 Void Shards", ic: "◆", rar: "epic" }; }
  if (r < .76) { S.vtok = (S.vtok || 0) + 5; return { t: `${VT}5 Void Tokens`, ic: VT, rar: "rare" }; }
  const k = ["xf_gold", "bm_gold", "bc_gold", "mb2"][Math.floor(Math.random() * 4)]; giveItem(k); return { t: wheelName({ k }), ic: "🎁", rar: "rare" }; }
function lkRollV() { const r = Math.random(), pool = lkCosPool(), out = [];
  if (r < .4 && pool.length) { const id = pool[Math.floor(Math.random() * pool.length)]; cosGive(id, 1); out.push({ cos: id, rar: "epic" }); }
  else if (r < .6) { S.tcore = (S.tcore || 0) + 1; out.push({ t: "A Titan Core ⬢", ic: "⬢", rar: "epic" }); }
  else if (r < .8) { S.shards = (S.shards || 0) + 60; out.push({ t: "◆60 Void Shards", ic: "◆", rar: "epic" }); }
  else { S.vtok = (S.vtok || 0) + 12; out.push({ t: `${VT}12 Void Tokens`, ic: VT, rar: "epic" }); }
  out.push(lkShard(2)); return out; }
function lkCacheOpen(t) { let got = [];
  if (t === "c") { const v = vpState(); if (!vpCaches(v)) return; const earned = Math.max(0, Math.min(VP_PCAP, Math.floor(v.xp / VP_XP) - VP_TIERS)); if (earned > (v.pc || 0)) v.pc = (v.pc || 0) + 1; else S.vcache = Math.max(0, (S.vcache || 0) - 1);
    S.vcPity = (S.vcPity || 0) + 1; let it; if (S.vcPity >= 10) { it = lkRollR(); it.pity = 1; } else it = vpCacheRoll(); if (it.rar !== "common") S.vcPity = 0; got = [it]; try { bump("caches"); } catch (e) {} }
  else if (t === "r") { if (!(S.vcR > 0)) return; S.vcR--; got = [lkRollR()]; }
  else if (t === "v") { if (!(S.vcV > 0)) return; S.vcV--; got = lkRollV(); }
  dirty(); revealShow(got); if (sheet) renderSheet(); }
function lkBnCraft() { if ((S.bnSh || 0) < 5) return; const sx = cosSx(), C = cosOf(), pool = []; for (let si = 0; si <= sx; si++) for (const id of ["banner" + si, "bannerF" + si]) if (cosDef(id) && !C.own[id]) pool.push(id);
  if (!pool.length) return toast("You own every banner there is. Keep the shards for the next season.", "info"); S.bnSh -= 5; const id = pool[Math.floor(Math.random() * pool.length)]; cosGive(id, 1); dirty(); revealShow([{ cos: id, rar: "epic" }]); if (sheet) renderSheet(); }
function lkCacheN() { let c = 0; try { c = vpCaches(); } catch (e) {} return { c, r: S.vcR || 0, v: S.vcV || 0 }; }
function lkCacheHTML() { const N = lkCacheN(), pity = S.vcPity || 0, sh = S.bnSh || 0, R = 2 * Math.PI * 22;
  const tile = (k, n, cnt, col, odds, ic) => `<div class="lkct lkct-${k}${cnt ? " has" : ""}" style="--cc:${col}"><div class="lkcti"><i></i><span>${ic}</span></div><b>${n}</b><em>${cnt ? `${cnt} to open` : "None yet"}</em><button class="btn ${cnt ? "amber" : "ghost"} sm" data-act="lkCacheOpen" data-t="${k}"${cnt ? "" : " disabled"}>Open</button><small>${odds}</small></div>`;
  return `<div class="hd"><div><div class="chapter">Bag</div><h2>Void Caches</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="lkcts">${tile("c", "Common", N.c, "#7af4ff", "Shards, boosters, tokens · 4% a cosmetic", "✦")}${tile("r", "Rare", N.r, "#c88aff", "18% a cosmetic · 25 shards · 5 tokens · banner shards", "✧")}${tile("v", "Void", N.v, "#ffcf5a", "40% a cosmetic or a Titan Core · always 2 banner shards", "✺")}</div>
    <div class="lkpity"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" class="t"/><circle cx="26" cy="26" r="22" class="f" stroke-dasharray="${R.toFixed(1)}" stroke-dashoffset="${(R * (1 - pity / 10)).toFixed(1)}"/></svg><div><b>${10 - pity} open${10 - pity === 1 ? "" : "s"} to a sure Rare</b><small>Every 10 Common Caches without a Rare or better, the next one is a Rare Cache.</small></div></div>
    <div class="lkshd"><div><b>⚑ Banner shards · ${sh} of 5</b><small>Five shards craft a banner you don't own yet.</small></div><button class="btn ${sh >= 5 ? "amber" : "ghost"} sm" data-act="lkBnCraft"${sh >= 5 ? "" : " disabled"}>Craft a banner</button></div>
    <h3 class="lkh3">Where caches come from <small>all earned, never bought</small></h3>
    <ul class="lktip"><li>Common: every ${fmt(VP_XP)} Void Pass XP after the last tier.</li><li>Rare: the weekly style challenge, every completed set in the Collection Book, companion bond level 5, Hall of Deeds trophies.</li><li>Void: companion bond level 10 and the greatest deeds in the Hall.</li></ul>`; }
/* ---------- Hall of Deeds ---------- */
function lkDeeds() { const rec = S.rec || {}, st = S.stats || {}, best = (PYD.d && PYD.d.best) || 0, sc = lkStyle(); let bond = 0; try { bond = Math.max(0, ...Object.keys(S.cpBond || {}).map(id => cpBond(id).lv)); } catch (e) {}
  let sets = 0; try { sets = lkBookData().filter(c => c.have >= c.tot).length; } catch (e) {}
  return [["w1", "⚔", "First victory", "Win a battle", rec.w || 0, 1, "c"], ["w10", "⚔", "Ten victories", "Win 10 battles", rec.w || 0, 10, "c"], ["w100", "⚔", "A hundred victories", "Win 100 battles", rec.w || 0, 100, "r"], ["w1k", "⚔", "Warlord", "Win 1,000 battles", rec.w || 0, 1000, "v"],
    ["b1", "☠", "Giant-slayer", "Help bring down a super boss", st.bosses || 0, 1, "r"], ["b10", "☠", "Bane of titans", "Bring down 10 super bosses", st.bosses || 0, 10, "v"], ["m10", "🦈", "Hunter", "Defeat 10 space monsters", st.monKills || 0, 10, "c"], ["p1", "🛡", "Commander's test", "Beat a real player", st.pvpWins || 0, 1, "c"],
    ["d10", "⛩", "Into the Depths", "Reach Depths floor 10", best, 10, "c"], ["d25", "⛩", "Deep delver", "Reach floor 25", best, 25, "r"], ["d50", "⛩", "Warden's bane", "Reach floor 50", best, 50, "r"], ["d100", "⛩", "The bottom of the world", "Reach floor 100", best, 100, "v"],
    ["s300", "◈", "Iconic", "Reach Iconic style", sc, 300, "c"], ["s520", "◈", "Legendary", "Reach Legendary style", sc, 520, "r"], ["s800", "◈", "Mythic", "Reach Mythic style", sc, 800, "v"],
    ["set1", "❖", "Collector", "Complete a set in the Collection Book", sets, 1, "r"], ["bd5", "❋", "Kindred", "Companion bond level 5", bond, 5, "c"], ["bd10", "❋", "Soulbound", "Companion bond level 10", bond, 10, "r"]]; }
function lkHallSync() { const H = S.hall = S.hall || {}; let ch = 0; for (const d of lkDeeds()) if (d[4] >= d[5] && !H[d[0]]) { H[d[0]] = Date.now(); ch = 1; } if (ch) dirty(); return H; }
function lkHallClaims() { const H = lkHallSync(), C = S.hallC = S.hallC || {}; return lkDeeds().filter(d => H[d[0]] && !C[d[0]]); }
const LK_TN = { c: ["Common Cache", "#7af4ff"], r: ["Rare Cache", "#c88aff"], v: ["Void Cache", "#ffcf5a"] };
function lkHallHTML() { const H = lkHallSync(), C = S.hallC = S.hallC || {}, D = lkDeeds(), n = D.filter(d => H[d[0]]).length;
  return `<div class="hd"><div><div class="chapter">Bag</div><h2>Hall of Deeds</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <p class="lkbkt"><b>${n}</b> of ${D.length} deeds. Each one is dated the day you did it, and pays a cache once.</p>
    <div class="lkhall">${D.map(d => { const on = !!H[d[0]], tn = LK_TN[d[6]], p = Math.min(1, d[4] / d[5]);
      return `<div class="lkdeed${on ? " on" : ""}" style="--tc:${tn[1]}"><span class="lkdi">${d[1]}</span><b>${esc(d[2])}</b><small>${esc(d[3])}</small>${on ? `<em>${new Date(H[d[0]]).toLocaleDateString()}</em>` : `<i><u style="width:${(p * 100).toFixed(0)}%"></u></i><em>${fmt(Math.min(d[4], d[5]))} / ${fmt(d[5])}</em>`}${on && !C[d[0]] ? `<button class="btn amber sm" data-act="lkHallClaim" data-k="${d[0]}">Claim ${tn[0]}</button>` : on ? `<small class="lkdc">✓ ${tn[0]} claimed</small>` : `<small class="lkdc">${tn[0]}</small>`}</div>`; }).join("")}</div>`; }
/* ---------- head: three sections, the New pill, dots for anything to claim ---------- */
lkHead = function () { const sc = lkStyle(), r = lkRank(sc), S0 = lkSecs(), [ca, cc] = lkCur(), ring = 2 * Math.PI * 16, off = ring * (1 - r.p), sec = S0[ca];
  let dot = false, nw = 0, cd = {}; try { const N = lkCacheN(); cd = { lkbook: lkWeekReady() || lkBkClaims().length > 0, lkcache: N.c + N.r + N.v > 0, lkhall: lkHallClaims().length > 0 }; dot = cd.lkbook || cd.lkcache || cd.lkhall; } catch (e) {} try { nw = lkNewList().length; } catch (e) {}
  return `<div class="lkbar"><button class="lkpt" data-act="lkLook" aria-label="Full look">${cosFrame(G.me, avCanvas(G.me, "avc"))}</button><div class="lkid"><small>The Locker</small><b>${esc(G.myName || "Commander")}</b><span class="lkpills"><button class="lklkb" data-act="lkLook">✦ Full look</button>${nw ? `<button class="lknew" data-act="lkNew">${nw} new</button>` : ""}</span></div>
    <button class="lkrg" data-act="lkStyleBk" style="--c:${r.c}" aria-label="Style ${fmt(sc)}, ${esc(r.n)}. Open the breakdown"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="t"/><circle cx="20" cy="20" r="16" class="f" stroke-dasharray="${ring.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><span><b>${esc(r.n)}</b><small>${fmt(sc)} style</small></span></button>
    <button class="lkx" data-act="close" aria-label="Close">✕</button></div>
  <nav class="lksec lksec3" role="tablist">${S0.map(([k, n, ic], a) => `<button role="tab" aria-selected="${a === ca}" class="${a === ca ? "on" : ""}" data-act="lkSec" data-a="${a}"><span>${ic}</span><b>${n}</b>${dot && k === "bag" ? `<em class="lkdot"></em>` : ""}</button>`).join("")}</nav>
  <div class="lkchips" role="tablist">${sec[3].map(([n, t], c) => `<button role="tab" aria-selected="${c === cc}" class="${c === cc ? "on" : ""}" data-act="lkChip" data-a="${ca}" data-c="${c}">${esc(n)}${cd[t] ? ` <em class="lkdot"></em>` : ""}</button>`).join("")}</div>`; };
{ const d0 = lkDecor; lkDecor = function () { d0.apply(this, arguments); try { const sc = $("#sheetwrap .sheet"); if (!sc || !sheet || !sheet.lk || sheet.type !== "chamber" || sheet.tab !== "cp") return; if (sc.querySelector(".lkbond")) return; const at = sc.querySelector(".lktools") || sc.querySelector(".cmbody"); if (at) at.insertAdjacentHTML("beforebegin", cpBondHTML()); } catch (e) {} }; }
{ const o = lkLookOpen; lkLookOpen = function () { o.apply(this, arguments); const a = document.querySelector(".lkmd .lkacts"); if (a && !a.querySelector("[data-act=lkBest]")) a.insertAdjacentHTML("afterbegin", `<button class="btn amber" data-act="lkBest">⚡ Best look</button>`); }; }
{ const o = lkStyleBk; lkStyleBk = function () { o.apply(this, arguments); const a = document.querySelector(".lkmd .lknx"); if (a) a.insertAdjacentHTML("afterend", `<button class="btn amber wide" data-act="lkBest" style="margin:4px 0 6px">⚡ Wear my best look</button>`); }; }
setTimeout(() => { const wk = ACT.lkWeekClaim, bk = ACT.lkBkClaim; Object.assign(ACT, {
  lkBest: () => { document.querySelectorAll(".lkmd").forEach(e => e.remove()); lkBest(); },
  lkNew: () => lkNewOpen(),
  lkNewGo: d => { const x = (G.lkNewL || [])[+d.i]; if (!x) return; try { x.seen(); dirty(); } catch (e) {} document.querySelectorAll(".lkmd").forEach(e => e.remove()); lkGoType(x.go[0], x.go[1]); },
  lkNewAll: () => { for (const x of lkNewList()) try { x.seen(); } catch (e) {} dirty(); document.querySelectorAll(".lkmd").forEach(e => e.remove()); if (sheet) renderSheet(); },
  lkCacheOpen: d => lkCacheOpen(d.t), lkBnCraft: () => lkBnCraft(),
  lkHallClaim: d => { const x = lkHallClaims().find(z => z[0] === d.k); if (!x) return; S.hallC[x[0]] = 1; if (x[6] === "v") S.vcV = (S.vcV || 0) + 1; else if (x[6] === "r") S.vcR = (S.vcR || 0) + 1; else S.vcache = (S.vcache || 0) + 1; dirty(); toast(`${x[2]}: a ${LK_TN[x[6]][0]} is in your Bag.`, "win"); try { lkSound(); } catch (e) {} renderSheet(); },
  lkWeekClaim: () => { const w0 = S.lkWk; wk(); if (S.lkWk !== w0) { S.vcR = (S.vcR || 0) + 1; dirty(); toast("A Rare Cache too: open it in Bag › Caches.", "win"); renderSheet(); } },
  lkBkClaim: d => { const had = (S.lkBk || {})[d.k]; bk(d); if (!had && (S.lkBk || {})[d.k] && /:f$/.test(d.k)) { S.vcR = (S.vcR || 0) + 1; dirty(); toast("A Rare Cache too: open it in Bag › Caches.", "win"); renderSheet(); } } }); }, 120);
document.head.insertAdjacentHTML("beforeend", `<style>
.lksec.lksec3{grid-template-columns:repeat(3,minmax(0,1fr))}.lksec3 button{padding:10px 4px 8px}.lksec3 button span{font-size:1.3rem}.lksec3 button b{font-size:.74rem}
.lkpills{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:3px}.lkpills .lklkb{margin-top:0}
.lknew{padding:3px 10px;border-radius:999px;border:1px solid #7dffb0;background:rgba(60,220,140,.16);color:#c9ffe0;font:inherit;font-size:.68rem;font-weight:700;cursor:pointer;animation:lkglow 3.2s ease-in-out infinite}
.lknwl{display:grid;gap:6px;margin-bottom:10px}.lknwl>div{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid rgba(201,166,255,.2);background:#120d22}.lknwl span{flex:1;min-width:0;display:grid}.lknwl b{color:#fff;font-size:.88rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lknwl small{color:#a99ec4;font-size:.72rem}
.cmcp.cpbl{filter:drop-shadow(0 0 calc(var(--bl) * 1.6px) var(--cc,#c9a6ff))}
.cmcp.bl3::before{content:"";position:absolute;left:50%;top:60%;width:70%;height:40%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--cc,#c9a6ff) 45%,transparent),transparent);filter:blur(6px);opacity:.7;pointer-events:none;animation:lkcpt 7s ease-in-out infinite alternate}
.cmcp.bl5::after{content:"";position:absolute;inset:-14%;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--cc,#c9a6ff) 70%,transparent);border-left-color:transparent;border-bottom-color:transparent;animation:lkrot 16s linear infinite;pointer-events:none}
.cmcp.bl7{filter:drop-shadow(0 0 calc(var(--bl) * 1.6px) var(--cc,#c9a6ff)) brightness(1.15) saturate(1.15)}
.cmcp.bl10{box-shadow:0 -18px 22px -14px #ffe08a}
@keyframes lkcpt{from{transform:translate(-58%,0)}to{transform:translate(-42%,4px)}}
.lkcpw{position:absolute;right:38%;bottom:28%;z-index:3;width:64px;height:64px;animation:lkdrift 11s ease-in-out infinite alternate}.lkcpw .cmcp{position:relative;inset:auto;width:100%;height:100%}
.lkbond{margin:4px 0 10px;padding:12px;border-radius:16px;border:1px solid rgba(201,166,255,.3);background:radial-gradient(120% 120% at 0% 0%,rgba(140,100,230,.22),transparent 60%),linear-gradient(160deg,#171127,#0a0714)}
.lkbond>b{color:#fff}.lkbond>small{display:block;color:#a99ec4;font-size:.78rem;margin-top:4px}
.lkbondh{display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px;align-items:center}.lkbondc{position:relative;width:64px;height:64px}.lkbondc .cmcp{position:relative;inset:auto;width:100%;height:100%}
.lkbondh small{letter-spacing:.24em;text-transform:uppercase;font-size:.6rem;color:#b7a6e6}.lkbondh b{display:block;color:#fff;font:700 1rem Georgia,serif}.lkbondh i{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden;margin:6px 0 4px}.lkbondh u{display:block;height:100%;background:linear-gradient(90deg,#8a6cff,#ffd36a);animation:lkbar 1.4s ease both}.lkbondh span{color:#a99ec4;font-size:.72rem}
.lkbondp{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.lkbondp span{display:flex;gap:6px;align-items:center;padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.1);color:#8e84aa;font-size:.72rem}.lkbondp span em{font-style:normal;color:#6f6590;font-weight:700}.lkbondp span.on{border-color:rgba(255,211,106,.5);color:#ffe3a3}.lkbondp span.on em{color:#ffd36a}
.lkcts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lkct{display:grid;justify-items:center;gap:4px;padding:12px 8px;border-radius:16px;border:1px solid color-mix(in srgb,var(--cc) 30%,transparent);background:radial-gradient(90% 70% at 50% 20%,color-mix(in srgb,var(--cc) 16%,transparent),transparent 70%),linear-gradient(170deg,#171127,#08060f);text-align:center}
.lkct.has{border-color:color-mix(in srgb,var(--cc) 70%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--cc) 22%,transparent)}
.lkcti{position:relative;width:64px;height:64px;display:grid;place-items:center}.lkcti i{position:absolute;inset:0;border-radius:18px;transform:rotate(45deg);border:1.5px solid var(--cc);background:linear-gradient(135deg,color-mix(in srgb,var(--cc) 35%,#120c22),#0a0714);box-shadow:inset 0 0 14px color-mix(in srgb,var(--cc) 40%,transparent)}.lkct.has .lkcti i{animation:lkglow 4s ease-in-out infinite}
.lkcti span{position:relative;font-size:1.5rem;color:#fff;text-shadow:0 0 10px var(--cc)}
.lkct b{color:#fff;font:700 .95rem Georgia,serif}.lkct em{font-style:normal;color:var(--cc);font-size:.74rem;font-weight:700}.lkct small{color:#9d92bb;font-size:.64rem;line-height:1.3}
.lkpity,.lkshd{display:flex;align-items:center;gap:12px;margin-top:10px;padding:10px 12px;border-radius:14px;border:1px solid rgba(201,166,255,.2);background:#100b1d}.lkpity svg{width:52px;height:52px;flex:none;transform:rotate(-90deg)}.lkpity circle{fill:none;stroke-width:5}.lkpity .t{stroke:rgba(255,255,255,.08)}.lkpity .f{stroke:#c88aff;stroke-linecap:round}
.lkpity b,.lkshd b{display:block;color:#fff;font-size:.88rem}.lkpity small,.lkshd small{color:#a99ec4;font-size:.72rem}.lkshd>div{flex:1;min-width:0}
.lkhall{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.lkdeed{display:grid;justify-items:center;text-align:center;gap:3px;padding:12px 8px;border-radius:14px;border:1px solid rgba(255,255,255,.08);background:#0d0a18;color:#8e84aa}
.lkdeed .lkdi{font-size:1.5rem;filter:grayscale(1) brightness(.6)}.lkdeed b{font:700 .82rem Georgia,serif;color:#b9b0d3}.lkdeed small{font-size:.66rem}.lkdeed em{font-style:normal;font-size:.66rem;color:#8e84aa}.lkdeed>i{width:80%;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}.lkdeed>i u{display:block;height:100%;background:var(--tc)}
.lkdeed.on{border-color:rgba(255,211,106,.45);background:radial-gradient(90% 70% at 50% 0%,rgba(255,200,90,.14),transparent 70%),linear-gradient(170deg,#1d1530,#0b0816);color:#e8dcff}.lkdeed.on .lkdi{filter:drop-shadow(0 0 8px rgba(255,200,90,.6))}.lkdeed.on b{color:#ffe3a3}.lkdeed.on em{color:#cfc4ea}.lkdc{color:var(--tc)!important}
@media (max-width:520px){.lkcts{gap:6px}.lkct{padding:10px 4px}.lkcti{width:48px;height:48px}.lkct small{display:none}}
@media (prefers-reduced-motion:reduce){.cmcp.bl3::before,.cmcp.bl5::after,.lkcpw,.lknew,.lkct.has .lkcti i{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1179 ok")
