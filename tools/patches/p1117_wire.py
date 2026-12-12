"""v1117 BOSS SETS, part 3 (owner: "build all").
1 Inspect other commanders: every commander's worn flagship gear is published with their profile; their profile shows it on a flagship
  diagram, and any boss set piece opens the inspect view.
2 The flagship diagram (Set Book, profiles): a code-built flagship with its 8 slots on the hull, each showing the piece worn there in its
  rarity's light, the hull lit in the colour of the set it wears most.
3 The Hall of Sets (Set Book tab): for each set and rarity, who completed it first and how many have (tools/sql/xc_v3.sql).
4 The hot set: each week one boss set drops twice as often; shown in the Set Book and on the find.
5 Resonance: every boss fight that drops nothing raises that set's next chance by 3 points (up to +30), shown as a meter; a find resets it.
6 Collection milestones: owning all 8 pieces of a set at Epic, Legendary, Mythic, Exotic or Celestial (or better) pays Void Shards once per
  set and rarity (10/20/40/80/160) and puts that rarity's medal on the set.
7 The set-complete ceremony: wearing all 8 pieces of a boss set plays a slow ceremony (the pieces gather round the set's light) and records it in
  the Hall; Epic or better is announced to the galaxy (marked "first in the galaxy" for the first).
8 The daily Workshop roll: once a day, free: Echoes, materials, or now and then a set piece.
9 The Exchange: each set's market (this week's average sale and the change from last week, with a 14-day line) in the Set Book; a watch list
  (from any inspect view) that tells you when a watched piece is listed at or under your price.
GAME_V 1117."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1117;", s); assert k == 1

# publishing worn gear, reading it back, showing it on profiles
rep("hon: lvxHonPub() };", "hon: lvxHonPub(), fsg: bsGearPub() };")
rep("const myPub = () => ({ hon: lvxHonPub(),", "const myPub = () => ({ fsg: bsGearPub(), hon: lvxHonPub(),")
rep("hon: lvxHonClean(v.hon)", "hon: lvxHonClean(v.hon), fsg: bsGearClean(v.fsg)")
rep("${lvxHonHTML(P)}${xsProfHTML(P, me)}", "${bsProfHTML(P, uid, me)}${lvxHonHTML(P)}${xsProfHTML(P, me)}")
# the hot set and resonance in the drop
rep("let ch = Math.min(.85, .1 + seg * .03 + (kill ? .5 : 0)); try { const fk = key === \"epx\" ? \"conv\" : key; if (FIN_EV[fk] && finCur(fk, now())) ch = Math.min(.95, ch * 1.5); } catch (e) {}\n  if (Math.random() > ch) return;",
    "let ch = Math.min(.85, .1 + seg * .03 + (kill ? .5 : 0)); try { const fk = key === \"epx\" ? \"conv\" : key; if (FIN_EV[fk] && finCur(fk, now())) ch = Math.min(.95, ch * 1.5); } catch (e) {}\n  S.bsp = S.bsp && typeof S.bsp === \"object\" ? S.bsp : {}; ch = Math.min(.95, ch * (set === bsHot() ? 2 : 1) + Math.min(10, S.bsp[set] || 0) * .03); /* v1117 the hot set, resonance */\n  if (Math.random() > ch) { S.bsp[set] = Math.min(10, (S.bsp[set] || 0) + 1); dirty(); return; } S.bsp[set] = 0;")
rep("<small>${esc(B.n)} set · ${own} of 8 found · from ${esc(src)}</small>", "<small>${esc(B.n)} set · ${own} of 8 found · from ${esc(src)}${it.set === bsHot() ? \" · this week's hot set\" : \"\"}</small>")
# the Set Book: diagram + hot set on top, a Hall tab, each card's market, resonance and medals
rep('if (sheet.tab === "ws") return shSetsWs();', 'if (sheet.tab === "ws") return shSetsWs(); if (sheet.tab === "hall") return shSetsHall(); bsMktLoad();')
rep('Missing a piece? The Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${bsTabs("book")}`;',
    'Missing a piece? The Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${bsTabs("book")}${bsDollHTML(fsEquipped(f), true)}${bsHotHTML()}`;')
rep('function bsTabs(on) { return `<div class="segc xctabs">${[["book", "Sets"], ["ws", "Workshop"]]', 'function bsTabs(on) { return `<div class="segc xctabs">${[["book", "Sets"], ["ws", "Workshop"], ["hall", "Hall"]]')
rep('<small>${n}/8 found · ${w}/8 worn${bsEcho(k) ? ` · ${bsEcho(k)} Echoes` : ""}</small></div>', '<small>${bsMedal(k)}${n}/8 found · ${w}/8 worn${bsEcho(k) ? ` · ${bsEcho(k)} Echoes` : ""}</small></div>${bsResHTML(k)}${bsMktHTML(k)}')
# the inspect view: a Watch button
rep('<button class="btn ghost sm" data-bi="order">Order this piece</button></div></div>`;', '<button class="btn ghost sm" data-bi="order">Order this piece</button><button class="btn ghost sm" data-bi="watch">${xcWatched(set, slot) ? "Watching ✓" : "Watch"}</button></div></div>`;')
rep('${real ? (eqd ? "Equipped" : own ? "In your hold" : "On the Exchange")', '${real ? (eqd ? "Equipped" : own ? "In your hold" : ext && ext.who ? `Worn by ${esc(ext.who)}` : "On the Exchange")')
rep('if (k === "order") { bsInsClose();', 'if (k === "watch") { xcWatchToggle(set, sl); return bsInspect(set, sl, el.dataset.id || null); }\n  if (k === "order") { bsInsClose();')
# the Workshop: the daily roll at the top
rep('return head + `<h2 class="sec">Ascend</h2>${asc ||', 'return head + bsRollHTML() + `<h2 class="sec">Ascend</h2>${asc ||')
# the Orders tab: the watch list
rep('function xcOrdHTML(b) {', 'function xcOrdHTML(b) { return xcWatchHTML() + xcOrdHTML0(b); }\nfunction xcOrdHTML0(b) {')

P3 = r'''
/* ---------- v1117 boss sets, part 3 ---------- */
/* worn gear, published: "slot:tier:set|..." */
function bsGearPub() { try { if (!S || !S.fs || !fsBuilt()) return ""; return fsEquipped(fsOf()).map(it => `${it.s}:${it.t}:${it.set || ""}:${it.lv || 0}`).join("|").slice(0, 240); } catch (e) { return ""; } }
function bsGearClean(v) { if (typeof v !== "string") return ""; return v.slice(0, 240).split("|").filter(x => /^[a-z]{4,9}:[1-8]:[a-z]{0,10}:\d{1,2}$/.test(x) && FS_SLOT[x.split(":")[0]]).slice(0, 8).join("|"); }
const bsGearParse = (v, fac) => bsGearClean(v).split("|").filter(Boolean).map(x => { const [s, t, set, lv] = x.split(":"); return { s, t: +t, set: set || null, lv: +lv || 0, f: FS_FAC[fac] ? fac : "terran" }; });
/* the flagship diagram */
const BS_DOLL = { weapon: [87, 50], bridge: [66, 30], shield: [62, 70], reactor: [45, 50], computer: [28, 22], artifact: [28, 78], armor: [48, 14], engine: [9, 50] };
function bsDollHTML(items, mine, owner) { const by = {}; for (const it of items || []) by[it.s] = it; const c = fsSetCounts(items || []), top = Object.entries(c).sort((a, b) => b[1] - a[1])[0], col = top && FS_LOOK[top[0]] ? FS_LOOK[top[0]][0] : "#5ff0ff";
  return `<div class="bsdoll" style="--lc:${col}"><svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="bsdg" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity=".05"/><stop offset=".6" stop-color="${col}" stop-opacity=".22"/><stop offset="1" stop-color="${col}" stop-opacity=".1"/></linearGradient></defs>
    <path d="M6 25 L16 17 L34 15 L44 9 L58 9 L64 15 L82 18 L96 25 L82 32 L64 35 L58 41 L44 41 L34 35 L16 33 Z" fill="url(#bsdg)" stroke="${col}" stroke-opacity=".7" stroke-width=".5"/><path d="M20 25 L90 25" stroke="${col}" stroke-opacity=".25" stroke-width=".4" stroke-dasharray="1.5 1.5"/>
    <circle cx="4" cy="22" r="1.6" fill="${col}" opacity=".7"/><circle cx="4" cy="28" r="1.6" fill="${col}" opacity=".7"/></svg>
    ${FS_SLOTS.map(([sl, nm]) => { const it = by[sl], [x, y] = BS_DOLL[sl], T = it ? FS_TIER[it.t] : null, can = it && BSET[it.set];
      return `<span class="bsdk${it ? " on" : ""}" style="left:${x}%;top:${y}%;${T ? `--rc:${T[1]};` : ""}${it && BSET[it.set] ? `--sc:${BSET[it.set].col}` : ""}" ${can ? `role="button" tabindex="0" data-act="bsDoll" data-s="${sl}" data-k="${it.set}" data-t="${it.t}" data-lv="${it.lv || 0}" data-o="${owner || ""}"` : ""} title="${esc(it ? fsItemName(it) : nm + " · empty")}"><span class="fsimg ${it ? fsGearCls(it) : `s-${sl}`}"></span></span>`; }).join("")}
    <small>${top ? `${esc(FS_SETS[top[0]] ? FS_SETS[top[0]][0] : top[0])} · ${top[1]} worn` : mine ? "Equip pieces to light your flagship" : "No flagship gear shown"}</small></div>`; }
function bsProfHTML(P, uid, me) { const items = me ? (S && S.fs && fsBuilt() ? fsEquipped(fsOf()) : []) : bsGearParse(P && P.fsg, P && P.fac); if (!items.length) return "";
  return `<h2 class="sec">Flagship gear</h2>${bsDollHTML(items, me, me ? "" : uid)}`; }
/* the hot set and resonance */
const bsHot = () => Object.keys(BSET)[Math.floor(Date.now() / WEEK) % Object.keys(BSET).length];
function bsHotHTML() { const k = bsHot(), B = BSET[k], left = WEEK - (Date.now() % WEEK); return `<div class="bshot" style="--sc:${B.col}"><b>🔥 Hot set this week: ${esc(B.n)}</b><small>Drops twice as often from ${esc(bsSrcName(B.src[0]))} · ${ftime(left)} left</small><button class="btn ghost sm" data-act="bsBook" data-k="${k}">Show</button></div>`; }
function bsResHTML(k) { const n = Math.min(10, (S.bsp && S.bsp[k]) || 0); if (!n) return ""; return `<div class="bsres"><span>Resonance +${n * 3}%</span><i><b style="width:${n * 10}%"></b></i></div>`; }
/* collection milestones */
const BS_MS = { 4: 10, 5: 20, 6: 40, 7: 80, 8: 160 };
function bsMedal(k) { const t = (S.bsm && S.bsm[k]) | 0; return t >= 4 ? `<em class="bsmed" style="--rc:${FS_TIER[t][1]}" title="${esc(FS_TIER[t][0])} collection">◆ ${esc(FS_TIER[t][0])}</em> ` : ""; }
function bsCheck() { if (!S || !S.fs || !fsBuilt()) return; const f = fsOf(); S.bsm = S.bsm && typeof S.bsm === "object" ? S.bsm : {}; S.bs8 = S.bs8 && typeof S.bs8 === "object" ? S.bs8 : {};
  for (const k in BSET) { const by = bsOwned(k); if (Object.keys(by).length === 8) { const lo = Math.min(...Object.values(by).map(x => x.t)); for (let t = Math.max(4, ((S.bsm[k] | 0) + 1)); t <= lo; t++) { const sh = BS_MS[t] || 0; S.shards = (S.shards || 0) + sh; S.bsm[k] = t; dirty(); toast(`${BSET[k].n} collection in ${FS_TIER[t][0]}: +◆${sh}.`, "win"); } }
    const eq = fsEquipped(f).filter(x => x.set === k); if (eq.length === 8) { const lo = Math.min(...eq.map(x => x.t)); if ((S.bs8[k] | 0) < lo) { const first = !S.bs8[k]; S.bs8[k] = lo; dirty(); if (first) bsCeremony(k, lo); if (xcOn()) window.udfXc.hall(k, BSET[k].n, lo).then(r => { if (r && r.first) toast(`First in the galaxy: the ${BSET[k].n} set in ${FS_TIER[lo][0]}!`, "win"); }).catch(() => {}); } } } }
setInterval(() => { try { if (S && G.ready) bsCheck(); } catch (e) {} }, 5000);
/* the ceremony: the pieces gather round the set's light */
function bsCeremony(k, lo) { const B = BSET[k], T = FS_TIER[lo], items = fsEquipped(fsOf()).filter(x => x.set === k); if (document.getElementById("bsdone")) return;
  const run = () => { if (document.getElementById("battle")) return setTimeout(run, 1500); const el = document.createElement("div"); el.id = "bsdone"; el.style.setProperty("--sc", B.col); el.style.setProperty("--rc", T[1]);
    el.innerHTML = `<div class="bsdc"><div class="bsdcr">${items.map((it, i) => `<span style="--a:${(i / items.length * 360).toFixed(0)}deg;--d:${(i * .18).toFixed(2)}s"><span class="fsimg ${fsGearCls(it)}"></span></span>`).join("")}<i class="bsdcore"></i></div>
      <div class="bsdt"><em>Set complete</em><b>${esc(B.n)}</b><small>${esc(FS_LOOK[k][2])} in every battle · Nemesis +10% against ${esc(bsSrcName(B.src[0]))}</small><button class="btn amber sm" data-x="1">Onward</button></div></div>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); try { lvxTone("rise"); setTimeout(() => { try { lvxTone("horn"); } catch (e) {} }, 1800); } catch (e) {}
    el.addEventListener("click", e => { if (e.target.closest("[data-x]")) { el.classList.remove("on"); setTimeout(() => el.remove(), 700); } }); };
  setTimeout(run, 600); }
/* the daily Workshop roll */
function bsRollHTML() { const done = S.bsr === utcDay(); return `<div class="bsroll"><div><b>Daily salvage roll</b><small>${done ? "Rolled today. Back tomorrow." : "Free once a day: Echoes, materials, or now and then a set piece."}</small></div><button class="btn ${done ? "ghost" : "amber"} sm" data-act="bsRoll" ${done ? "disabled" : ""}>${done ? "Done" : "Roll"}</button></div>`; }
function bsRoll() { if (!S || S.bsr === utcDay()) return; S.bsr = utcDay(); const f = fsOf(), r = Math.random(), keys = Object.keys(BSET), set = Math.random() < .5 ? bsHot() : keys[Math.floor(Math.random() * keys.length)]; S.bse = S.bse && typeof S.bse === "object" ? S.bse : {};
  if (r < .1) { const sl = FS_SLOTS[Math.floor(Math.random() * FS_SLOTS.length)][0], it = { id: "fq" + (f.seq++), s: sl, t: Math.random() < .7 ? 3 : 4, set, f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src: "the daily roll" }] }; f.inv.push(it); (G.bsq = G.bsq || []).push({ it, src: "the daily roll" }); setTimeout(bsNext, 300); }
  else if (r < .4) { const ms = Object.keys(FS_MATS), m = ms[Math.floor(Math.random() * ms.length)], t = 3 + Math.floor(Math.random() * 3), n = 4 + Math.floor(Math.random() * 5), k = fsMatKey(m, t); f.mats[k] = (f.mats[k] || 0) + n; toast(`Daily roll: ${FS_TIER[t][0]} ${FS_MATS[m][0]} ×${n}.`, "win"); }
  else { const n = 6 + Math.floor(Math.random() * 10); S.bse[set] = (S.bse[set] || 0) + n; toast(`Daily roll: ${n} ${BSET[set].n} Echoes.`, "win"); }
  fsBump(); dirty(); flush(); renderSheet(); }
/* the Hall of Sets */
async function bsHallLoad() { if (!xcOn() || XC.hallBusy) return; XC.hallBusy = 1; try { XC.hall = await window.udfXc.hallList(); XC.hallAt = now(); } catch (e) { XC.hall = XC.hall || []; } finally { XC.hallBusy = 0; } if (sheet && sheet.type === "sets" && sheet.tab === "hall") renderSheet(); }
function shSetsHall() { if (!XC.hall || now() - (XC.hallAt || 0) > 120000) bsHallLoad(); const H = XC.hall;
  const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#ffd27a">The Set Book</div><h2>Hall of Sets</h2><p class="note">Every commander who has worn a whole boss set, by the lowest rarity among its 8 pieces, and who did it first.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${bsTabs("hall")}`;
  if (!xcOn()) return head + `<p class="note">The Hall opens when you play in the shared galaxy (signed in, online).</p>`; if (!H) return head + `<p class="note">Loading…</p>`;
  return head + Object.keys(BSET).map(k => { const rows = H.filter(r => r.set === k).sort((a, b) => b.tier - a.tier); return `<div class="bscard" style="--sc:${BSET[k].col}"><div class="bsch"><b>${esc(BSET[k].n)}</b><small>${rows.reduce((a, r) => a + r.n, 0)} completions</small></div>
    ${rows.length ? rows.map(r => `<div class="bshall${r.me ? " me" : ""}" style="--rc:${FS_TIER[r.tier][1]}"><b>${esc(FS_TIER[r.tier][0])}</b><span>First: ${esc(r.first)} · ${new Date(r.at).toLocaleDateString()}</span><small>${r.n} done${r.me ? " · you too" : ""}</small></div>`).join("") : '<p class="note">Nobody yet. Be the first.</p>'}</div>`; }).join(""); }
/* each set's market */
async function bsMktLoad() { if (!xcOn() || XC.smkBusy || (XC.smk && now() - XC.smkAt < 120000)) return; XC.smkBusy = 1; try { XC.smk = await window.udfXc.setMarket() || {}; XC.smkAt = now(); } catch (e) { XC.smk = XC.smk || {}; XC.smkAt = now(); } finally { XC.smkBusy = 0; } if (sheet && sheet.type === "sets" && !sheet.tab) renderSheet(); }
function bsMktHTML(k) { const m = XC.smk && XC.smk[k]; if (!m || !m.n) return ""; const ch = m.w && m.p ? Math.round((m.w - m.p) / m.p * 100) : null, P = (m.days || []).map(x => x[1]), lo = Math.min(...P), hi = Math.max(...P);
  const d = P.length > 1 ? P.map((v, i) => `${i ? "L" : "M"}${(i / (P.length - 1) * 96 + 2).toFixed(1)},${(hi === lo ? 10 : 18 - (v - lo) / (hi - lo) * 16).toFixed(1)}`).join(" ") : "";
  return `<div class="bsmkt"><span>Market · ${m.w ? `avg ₵${fmt(m.w)} this week` : `avg ₵${fmt(m.p)} last week`}${ch != null ? ` <em class="${ch >= 0 ? "up" : "dn"}">${ch >= 0 ? "▲" : "▼"}${Math.abs(ch)}%</em>` : ""} · ${m.n} sold in 14 days</span>${d ? `<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="var(--sc)" stroke-width="1.4"/></svg>` : ""}</div>`; }
/* the watch list */
const xcWatched = (set, s) => (S.xcWatch || []).some(w => w.set === set && w.s === s);
function xcWatchToggle(set, s) { S.xcWatch = Array.isArray(S.xcWatch) ? S.xcWatch : []; if (xcWatched(set, s)) S.xcWatch = S.xcWatch.filter(w => !(w.set === set && w.s === s)); else { if (S.xcWatch.length >= 6) return toast("You can watch up to 6 pieces.", "warn"); S.xcWatch.push({ set, s, max: 0, seen: [] }); toast(`Watching ${BSET[set].n} ${FS_SLOT[s][1]}: you'll hear when one is listed.`, "info"); } dirty(); }
function xcWatchHTML() { const L = S.xcWatch || []; return `<h2 class="sec">Watch list</h2>${L.length ? `<div class="xclist">${L.map((w, i) => `<div class="xcard" style="--rc:${BSET[w.set] ? BSET[w.set].col : "#5ff0ff"}"><span class="xci"><span class="fsimg s-${w.s}"></span></span><div class="xcm"><b>${esc(BSET[w.set] ? BSET[w.set].n : w.set)} · ${esc(FS_SLOT[w.s] ? FS_SLOT[w.s][1] : w.s)}</b><small>Tell me when it's listed${w.max ? ` at ₵${fmt(w.max)} or less` : ""}</small><input class="minput xcwmax" type="number" min="0" placeholder="Most I'd pay (any)" value="${w.max || ""}" data-i="${i}"></div></div><div class="xcbuy"><button class="btn ghost sm" data-act="xcUnwatch" data-i="${i}">Stop watching</button></div>`).join("")}</div>` : '<p class="note">Watch a piece from its Inspect view (Set Book, finds, the Exchange): you\'ll hear the moment one is listed.</p>'}`; }
async function xcWatchPoll() { const L = S.xcWatch || []; if (!xcOn() || !L.length) return; for (const w of L) { try { const r = await window.udfXc.browse({ set: w.set, cat: "gear:" + w.s, sort: "price_asc", lim: 3 }); w.seen = Array.isArray(w.seen) ? w.seen : [];
      for (const x of (r && r.rows) || []) { if (x.mine || w.seen.includes(x.id) || (w.max && x.price > w.max)) continue; w.seen.push(x.id); w.seen = w.seen.slice(-30); dirty(); bsBanner({ rar: x.rar, txt: `Watched piece listed: ${x.name} for ₵${fmt(x.price)}` }); break; } } catch (e) {} } }
setInterval(() => { try { if (S && G.ready && xcOn()) xcWatchPoll(); } catch (e) {} }, 180000);
document.addEventListener("change", e => { const el = e.target; if (!el || !el.classList || !el.classList.contains("xcwmax")) return; const w = (S.xcWatch || [])[+el.dataset.i]; if (!w) return; w.max = Math.max(0, Math.round(+el.value || 0)); w.seen = []; dirty(); });
setTimeout(() => Object.assign(ACT, {
  bsDoll: d => { if (d.o) { G.bsExt = { s: d.s, t: +d.t, set: d.k, lv: +d.lv || 0, f: (G.players[d.o] && FS_FAC[G.players[d.o].fac]) ? G.players[d.o].fac : "terran", who: nameOf(d.o) }; bsInspect(d.k, d.s, null, +d.t); } else bsInspect(d.k, d.s); },
  bsRoll: () => bsRoll(),
  xcUnwatch: d => { S.xcWatch = (S.xcWatch || []).filter((w, i) => i !== +d.i); dirty(); renderSheet(); } }), 0);
{ const fe0 = () => ACT.fsEquip; setTimeout(() => { const f0 = fe0(); if (typeof f0 === "function") ACT.fsEquip = d => { f0(d); try { bsCheck(); } catch (e) {} }; }, 50); }
document.head.insertAdjacentHTML("beforeend", `<style>
.bsdoll{position:relative;flex-shrink:0;margin:8px 0 10px;height:150px;min-height:150px;border-radius:14px;background:radial-gradient(ellipse at 55% 50%,color-mix(in srgb,var(--lc) 14%,transparent),rgba(6,10,20,.9) 70%);border:1px solid color-mix(in srgb,var(--lc) 35%,transparent);overflow:hidden}
.bsdoll svg{position:absolute;inset:14px 8px 22px;width:calc(100% - 16px);height:calc(100% - 36px);filter:drop-shadow(0 0 6px color-mix(in srgb,var(--lc) 40%,transparent))}.bsdoll>small{position:absolute;left:10px;bottom:6px;font-size:11px;color:#a9b8cc}
.bsdk{position:absolute;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);border:1px dashed rgba(255,255,255,.18)}.bsdk .fsimg{width:30px;height:30px;filter:grayscale(1) brightness(.55)}
.bsdk.on{border:1.5px solid var(--rc);box-shadow:0 0 12px color-mix(in srgb,var(--rc) 55%,transparent),inset 0 0 8px color-mix(in srgb,var(--sc,var(--rc)) 40%,transparent)}.bsdk.on .fsimg{filter:none}.bsdk[role=button]{cursor:pointer}
.bshot{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:0 0 8px;padding:8px 10px;border-radius:12px;background:linear-gradient(100deg,color-mix(in srgb,var(--sc) 20%,transparent),rgba(8,12,22,.85));border:1px solid color-mix(in srgb,var(--sc) 55%,transparent)}.bshot b{font-size:13px;color:#fff}.bshot small{flex:1 1 180px;font-size:11px;color:#b6c4d8}
.bsres{display:flex;align-items:center;gap:8px;margin:2px 0 6px;font-size:11px;color:var(--sc)}.bsres i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.bsres i b{display:block;height:100%;background:var(--sc);box-shadow:0 0 8px var(--sc)}
.bsmed{font-style:normal;color:var(--rc);font-weight:700;text-shadow:0 0 8px color-mix(in srgb,var(--rc) 60%,transparent)}.bsmkt{display:flex;align-items:center;gap:8px;margin:4px 0;font-size:11px;color:#a9bad0}.bsmkt svg{width:80px;height:18px;flex:0 0 80px}.bsmkt em{font-style:normal}.bsmkt em.up{color:#6aff8a}.bsmkt em.dn{color:#ff6a7a}
.bsroll{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:10px;border-radius:12px;background:linear-gradient(100deg,rgba(255,210,122,.14),rgba(8,12,22,.85));border:1px solid rgba(255,210,122,.4)}.bsroll div{flex:1}.bsroll b{display:block;font-size:13px;color:#ffd27a}.bsroll small{font-size:11px;color:#b6c4d8}
.bshall{display:grid;grid-template-columns:auto 1fr;gap:0 8px;padding:6px 8px;margin:4px 0;border-radius:10px;background:rgba(255,255,255,.04);border-left:3px solid var(--rc)}.bshall b{color:var(--rc);font-size:12.5px}.bshall span{font-size:12px;color:#dfe9f6}.bshall small{grid-column:2;font-size:10.5px;color:#8fa0b8}.bshall.me{background:color-mix(in srgb,var(--rc) 12%,transparent)}
.xcwmax{margin-top:4px;padding:4px 8px!important;font-size:12px!important}
#bsdone{position:fixed;inset:0;z-index:9550;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--sc) 18%,rgba(3,5,12,.88)),rgba(3,5,12,.94) 65%);opacity:0;transition:opacity .8s ease;padding:16px}#bsdone.on{opacity:1}
.bsdc{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center}.bsdcr{position:relative;width:240px;height:240px}.bsdcr>span{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.5);border:1.5px solid var(--sc);box-shadow:0 0 14px color-mix(in srgb,var(--sc) 55%,transparent);transform:rotate(var(--a)) translateX(150px) rotate(calc(-1 * var(--a)));opacity:0;transition:transform 2.6s cubic-bezier(.2,.8,.2,1) var(--d),opacity 1.2s ease var(--d)}
#bsdone.on .bsdcr>span{opacity:1;transform:rotate(var(--a)) translateX(92px) rotate(calc(-1 * var(--a)))}.bsdcr .fsimg{width:40px;height:40px}
.bsdcore{position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--sc) 70%,transparent),color-mix(in srgb,var(--rc) 25%,transparent) 55%,transparent 72%);opacity:0;transform:scale(.5);transition:opacity 2s ease 2.2s,transform 3s ease 2.2s}#bsdone.on .bsdcore{opacity:.85;transform:scale(1);animation:bsBreath 5s ease-in-out 5s infinite}
.bsdt{display:grid;gap:4px;opacity:0;transition:opacity 1.4s ease 3s}#bsdone.on .bsdt{opacity:1}.bsdt em{font-style:normal;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--rc)}.bsdt b{font-size:26px;color:var(--sc);text-shadow:0 0 20px color-mix(in srgb,var(--sc) 60%,transparent)}.bsdt small{font-size:12px;color:#c9d6e8;max-width:300px}.bsdt .btn{justify-self:center;margin-top:8px}
@media (prefers-reduced-motion:reduce){.bsdcr>span,.bsdcore,.bsdt{transition:none}}
</style>`);
'''
rep("function shEvents(inline) {", P3.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1117")
