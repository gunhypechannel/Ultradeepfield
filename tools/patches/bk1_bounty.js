/* v1302 BOUNTIES, LOOT KEYS AND COLLECTOR RANK (owner: "Build it all", the approved plan's "Daily and weekly bounties" and "Collector rank").
   Three bounties a day, built from what is on the map today and counted from real fight records (msKeyOf on each report): a patrol
   bounty ("Beat 3 Carcinid patrols"), a hunt and a boss or a win count. One weekly bounty. Each daily bounty pays a Loot Key, the weekly
   one two; keys open the chest at your homeworld for a numbered cosmetic, Rare or better, shown with the Vanity Cache reveal. The server
   (tools/sql/bk_v1.sql) grants every key once and rolls every chest. Collector rank: the server counts a score from everything you own;
   a rank badge on the profile and a weekly top ten beside Best Dressed in the Hall of Deeds. The card sits under Daily Tasks in Quests,
   and only shows while the server functions answer (offline, or before bk_v1.sql is applied, nothing changes). */
const BK = { v: null, at: 0, busy: 0, off: 0, coll: null, collAt: 0, top: null, topAt: 0, of: {}, ofQ: {} };
const bkOn = () => G.mode === "online" && !!window.udfBk && !BK.off;
const bkMiss = e => /pgrst202|42883|could not find the function/i.test(String((e && e.code) || "") + " " + String((e && e.message) || ""));
const bkWk = () => Math.floor((Date.now() / 864e5 + 3) / 7);
const BK_F = { ctide: "Carcinid patrols", ncont: "Continuum patrols", qchoir: "Hollow Choir patrols", eaeth: "Aetherion foes", xpirate: "pirate hideouts", xcube: "Collective Cubes" };
const BK_RANK = [[0, "Bronze", "#c98a5a"], [120, "Silver", "#cfd8e4"], [500, "Gold", "#ffd36b"], [1500, "Platinum", "#9ff0ff"], [4000, "Diamond", "#b9c8ff"], [10000, "Celestial", "#ff9ad8"]];
const bkRank = sc => { let r = BK_RANK[0]; for (const x of BK_RANK) if ((sc | 0) >= x[0]) r = x; return { n: r[1], c: r[2] }; };
/* the set a map target belongs to, as msKeyOf names it */
const bkKeyOfX = x => !x ? null : x.mon ? "m:" + x.mon : x.boss ? "m:#cube" : "m:#pirate";
const bkKind = set => { const r = typeof MS_DEF !== "undefined" && MS_DEF.find(y => y[0] === set); return r ? r[3] : ""; };
function bkCands() { const out = { f: {}, h: {}, b: {} }, T = now();
  for (const x of PIRATES) { try { if (mapHid(x, T)) continue; const k = bkKeyOfX(x), set = BSRC[k]; if (!set) continue; const kd = bkKind(set);
      if (kd === "f") out.f[set] = 1; else if (kd === "h" && MON[x.mon]) out.h[k] = 1; else if ((kd === "s" || kd === "t") && BSET[set]) out.b[set] = 1; } catch (e) {} }
  return out; }
function bkLabel(b) { try { if (b.t === "f") return `Beat ${b.n} ${BK_F[b.s] || BSET[b.s].n + " foes"}`; if (b.t === "h") return `Beat ${b.n} ${MON[b.s.slice(2)].n} hunt${b.n > 1 ? "s" : ""}`;
    if (b.t === "b") return `Take on ${BSET[b.s].n}`; if (b.t === "a") return `Beat ${b.n} monsters, patrols or bosses`; } catch (e) {} return `Win ${b.n} battles`; }
/* today's three, the same all day; the weekly one */
function bkState() { if (!S) return null; const d = utcDay(), w = bkWk(); let B = S.bk = S.bk && typeof S.bk === "object" ? S.bk : {};
  if (B.day !== d) { const c = bkCands(), r = rnd(hash("bk" + d + (G.me || ""))), pick = o => { const k = Object.keys(o).sort(); return k.length ? k[Math.floor(r() * k.length)] : null; }, L = [];
    const f = pick(c.f), h = pick(c.h), b = pick(c.b); L.push(f ? { t: "f", s: f, n: 3 } : { t: "w", n: 3 }); L.push(h ? { t: "h", s: h, n: 2 } : { t: "w", n: 5 }); L.push(b ? { t: "b", s: b, n: 1 } : { t: "w", n: 8 });
    if (L[0].t === "w" && L[1].t === "w") L[1] = { t: "a", n: 4 };
    B.day = d; B.b = L.map(x => Object.assign(x, { p: 0, c: 0 })); dirty(); }
  if (B.wk !== w) { B.wk = w; B.w = { t: "a", n: 12, p: 0, c: 0 }; dirty(); }
  return B; }
function bkHit(b, rep, m) { if (b.p >= b.n) return false; if (b.t === "w") return repWin(rep); if (!m) return false;
  if (b.t === "f" || b.t === "b") return m.set === b.s; if (b.t === "h") return m.key === b.s; if (b.t === "a") return true; return false; }
function bkRep(rep) { if (!rep || rep.test || !S) return; const B = bkState(); if (!B) return; let m = null; try { m = msKeyOf(rep); } catch (e) {} let ch = 0;
  for (const b of B.b.concat([B.w])) if (bkHit(b, rep, m)) { b.p++; ch = 1; if (b.p === b.n) setTimeout(() => { try { toast(`Bounty done: ${bkLabel(b)}. Claim its Loot Key in Quests.`, "win"); } catch (e) {} }, 1800); }
  if (ch) dirty(); }
{ const a0 = addReport; addReport = function (rep) { const r = a0.apply(this, arguments); try { bkRep(rep); } catch (e) { console.warn("bk", e); } return r; }; }
/* the server: keys, claims, chest, collector */
async function bkSync(force) { if (!bkOn() || !S || BK.busy) return; const T = Date.now(); BK.busy = 1;
  try { if (force || T - BK.at > 300000) { BK.at = T; const r = await window.udfBk.view(); if (r && r.keys != null) BK.v = r; bkMark(); }
    if (force || T - BK.collAt > 600000) { BK.collAt = T; const c = await window.udfBk.collPut(G.myName || S.homeName || ""); if (c && c.score != null) BK.coll = c.score; }
    if (force || T - BK.topAt > 300000) { BK.topAt = T; const t = await window.udfBk.collTop(); if (t && Array.isArray(t.now)) BK.top = t; } }
  catch (e) { if (bkMiss(e)) BK.off = 1; } finally { BK.busy = 0; }
  try { if (view === "quests" && !sheet) render(); else if (sheet && (sheet.type === "lkhall" || sheet.type === "profile")) renderSheet(); } catch (e) {} }
/* a claim the server already holds (another device, a lost reply) shows as claimed here too */
function bkMark() { const B = S && S.bk, C = BK.v && BK.v.claims; if (!B || !Array.isArray(C)) return; const d = "d" + B.day; (B.b || []).forEach((b, i) => { if (C.includes(d + ":" + i)) b.c = 1; }); if (B.w && C.includes("w" + B.wk + ":0")) B.w.c = 1; }
setInterval(() => { try { if (!document.hidden) bkSync(); } catch (e) {} }, 60000); setTimeout(() => bkSync(true), 11000);
const bkReady = () => { try { if (!bkOn() || !S || !S.bk) return 0; const B = bkState(); return B.b.concat([B.w]).filter(b => !b.c && b.p >= b.n).length + (BK.v && BK.v.keys > 0 ? 1 : 0); } catch (e) { return 0; } };
async function bkClaim(i) { const B = bkState(); if (!B || !bkOn()) return; const w = i === "w", b = w ? B.w : B.b[+i]; if (!b || b.c || b.p < b.n || BK.cl) return; BK.cl = 1;
  try { const r = await window.udfBk.claim(w ? "w" + B.wk : "d" + B.day, w ? 0 : +i); if (r && r.ok) { b.c = 1; BK.v = r; dirty(); toast(r.again ? "Already claimed." : `+${r.got || (w ? 2 : 1)} Loot Key${(r.got || (w ? 2 : 1)) > 1 ? "s" : ""}. Open the chest at ${S.homeName || "your homeworld"}.`, "win"); }
    else toast(r && r.err === "per" ? "That bounty has ended." : "The bounty couldn't be claimed. Try again.", "warn"); }
  catch (e) { if (bkMiss(e)) BK.off = 1; toast("Couldn't reach the Exchange. Please try again.", "warn"); } finally { BK.cl = 0; } try { render(); } catch (e) {} }
async function bkOpen() { if (!bkOn() || !(BK.v && BK.v.keys > 0) || BK.op) return; BK.op = 1;
  try { const r = await window.udfBk.open(xcKey()); if (r && r.ok && r.got) { BK.v = Object.assign({}, BK.v, { keys: r.keys, opened: r.opened, claims: r.claims || (BK.v && BK.v.claims) }); if (r.v) iaSet(r.v); const g = r.got;
      const x = { k: "c" + g.id, id: g.id, def: g.def, name: `${g.name} #${g.serial}`, rar: g.rar, serial: g.serial, minted: g.minted, src: "lk" }; VS.list = [x]; vsOpen(x.k); toast(`The chest at ${S.homeName || "your homeworld"}: ${g.name} #${g.serial}!`, "win"); try { SFX.fanfare(g.rar >= 6); } catch (e) {} BK.collAt = 0; }
    else toast(r && r.err === "keys" ? "No Loot Keys yet: finish a bounty first." : `The chest didn't open (${xcErr(r && r.err)}).`, "warn"); }
  catch (e) { if (bkMiss(e)) BK.off = 1; toast("Couldn't reach the Exchange. Please try again.", "warn"); } finally { BK.op = 0; } try { render(); } catch (e) {} }
/* the card under Daily Tasks: same rows, one key icon */
function bkCardHTML(T) { if (!bkOn() || !S) return ""; const B = bkState(); if (!B) return ""; const keys = BK.v ? BK.v.keys | 0 : 0, wkEnd = (bkWk() * 7 - 3 + 7) * 864e5;
  const row = (b, i, sub) => { const done = b.p >= b.n; return `<div class="tier"><span class="tn">${esc(bkLabel(b))}<small>${Math.min(b.p, b.n)} / ${b.n}${sub ? " · " + sub : ""}</small></span><span class="trw"><span class="xp" style="display:block;min-width:60px"><i style="width:${Math.min(1, b.p / b.n) * 100}%"></i></span></span>${b.c ? '<span class="pill ok">Claimed</span>' : `<button class="btn sm${done ? " amber" : " ghost"}" data-act="bkClaim" data-i="${i}" ${done ? "" : "disabled"}>🗝 ${i === "w" ? 2 : 1}</button>`}</div>`; };
  const sc = BK.coll, rk = sc != null ? bkRank(sc) : null;
  return `<section class="evc bkc" data-ev="bounty"><div class="evh"><b>BOUNTIES</b><span class="note">Loot Keys <b class="bkk">🗝 ${keys}</b></span></div><p class="note">Each bounty pays a Loot Key. A key opens the chest at ${esc(S.homeName || "your homeworld")}: one numbered cosmetic, Rare or better.</p>
    ${B.b.map((b, i) => row(b, i)).join("")}${row(B.w, "w", `this week · ends <span data-end="${wkEnd}">${ftime(wkEnd - (T || now()))}</span>`)}
    <div class="tier bkch"><span class="tn">The chest at ${esc(S.homeName || "your homeworld")}<small>Rare 55% · Epic 30% · Legendary 12% · Mythic 3%</small></span><span class="trw"></span><button class="btn sm${keys ? " amber" : " ghost"}" data-act="bkOpen" ${keys ? "" : "disabled"}>Open</button></div>
    ${rk ? `<div class="tier"><span class="tn">Collector rank<small>${fmt(sc)} points from everything you own</small></span><span class="trw"><span class="bkrank" style="--c:${rk.c}">${rk.n}</span></span><button class="btn sm ghost" data-act="bkTop">Top ten</button></div>` : ""}</section>`; }
{ const d0 = dailyTasksCard; dailyTasksCard = function (endDay, T) { const h = d0.apply(this, arguments); try { return h + bkCardHTML(T); } catch (e) { return h; } }; }
/* Quests: the tab's badge and its "Ready to claim" row */
{ const q0 = questsReady; questsReady = function () { return q0.apply(this, arguments) + bkReady(); }; }
{ const v0 = vQuests; vQuests = function () { let h = v0.apply(this, arguments); try { const n = bkReady(); if (!n) return h; const btn = `<button class="btn amber" data-act="bkJump">🗝 ${n} bount${n > 1 ? "ies" : "y"} ready</button>`, a = '<section class="qready"><b>Ready to claim</b><div>';
    if (h.includes(a)) return h.replace(a, a + btn); const i = h.indexOf('<div class="advhero">'), j = i >= 0 ? h.indexOf("</div></div>", i) : -1; if (j > 0) return h.slice(0, j + 12) + `<section class="qready"><b>Ready to claim</b><div>${btn}</div></section>` + h.slice(j + 12); } catch (e) {} return h; }; }
/* Collector rank on the profile and its weekly top ten in the Hall of Deeds */
function bkOf(u) { if (u === G.me) return BK.coll; const c = BK.of[u]; if ((!c || Date.now() - c.at > 600000) && bkOn() && !BK.ofQ[u] && /^[0-9a-f-]{36}$/.test(String(u))) { BK.ofQ[u] = 1;
    window.udfBk.collOf(u).then(r => { BK.of[u] = { at: Date.now(), s: r && r.s != null ? +r.s : null }; if (sheet && sheet.type === "profile" && (sheet.u || G.me) === u) renderSheet(); }).catch(e => { if (bkMiss(e)) BK.off = 1; BK.of[u] = { at: Date.now(), s: null }; }).finally(() => { BK.ofQ[u] = 0; }); }
  return c ? c.s : null; }
{ const p0 = shProfile; shProfile = function () { const h = p0.apply(this, arguments); try { if (!bkOn()) return h; const u = sheet.u || G.me, sc = bkOf(u); if (sc == null) return h; const r = bkRank(sc), i = h.indexOf("</h2>"); if (i < 0) return h;
    return h.slice(0, i + 5) + `<div class="bkrank big" style="--c:${r.c}" title="Collector score ${fmt(sc)}">◆ ${r.n} Collector · ${fmt(sc)}</div>` + h.slice(i + 5); } catch (e) { return h; } }; }
{ const h0 = lkHallHTML; lkHallHTML = function () { let h = h0.apply(this, arguments); try { const t = BK.top; if (!bkOn() || !t || !t.now) return h; const me = G.myName || "You", nm = x => esc(x.u === G.me ? me : (x.n || nameOf(x.u)));
    h += `<div class="bktop"><b>Top collectors this week</b><small>Scored by the server from everything each commander owns</small><ol>${t.now.map((x, i) => `<li class="${x.u === G.me ? "me" : ""}"><em>${i + 1}</em><span>${nm(x)}</span><i style="--c:${bkRank(x.s).c}">${bkRank(x.s).n}</i><u>${fmt(x.s)}</u></li>`).join("") || "<li><span>No scores yet this week.</span></li>"}</ol>${t.last && t.last.length ? `<div class="bdlast"><small>Last week's top collectors</small>${t.last.map((x, i) => `<span class="${i ? "" : "w"}">${i + 1}. ${nm(x)} · ${fmt(x.s)}</span>`).join("")}</div>` : ""}</div>`; } catch (e) {} return h; }; }
setTimeout(() => Object.assign(ACT, { bkClaim: d => bkClaim(d.i), bkOpen: () => bkOpen(), bkJump: () => { const el = document.querySelector("#view section.bkc"); if (el) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, bkTop: () => { BK.topAt = 0; bkSync(); openSheet({ type: "lkhall" }); } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.bkc .bkk{color:#ffd36b;font-variant-numeric:tabular-nums}.bkc .xp{position:relative;height:6px;border-radius:3px;overflow:hidden;background:rgba(255,255,255,.08)}.bkc .xp i{position:absolute;left:0;top:0;bottom:0;height:auto;border-radius:3px;background:linear-gradient(90deg,#c9892e,#ffd36b)}.bkc .bkch .tn{color:#ffe3a3}
.bkrank{display:inline-block;padding:2px 9px;border-radius:999px;border:1px solid var(--c);color:var(--c);font-size:.72rem;font-weight:700;letter-spacing:.04em;background:color-mix(in srgb,var(--c) 12%,transparent);white-space:nowrap}
.bkrank.big{margin:4px 0;font-size:.74rem}
.bktop{margin-top:12px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,211,107,.25);background:rgba(255,211,107,.04)}.bktop>b{display:block;color:#ffe3a3}.bktop>small{display:block;color:#a99ec4;font-size:.7rem;margin-bottom:6px}
.bktop ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px}.bktop li{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,.03);font-size:.8rem}.bktop li.me{box-shadow:inset 0 0 0 1px #ffd36b}
.bktop li em{width:18px;font-style:normal;color:#ffd36b;font-weight:700}.bktop li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bktop li i{font-style:normal;font-size:.68rem;color:var(--c)}.bktop li u{text-decoration:none;font-variant-numeric:tabular-nums;color:#d8d0ee}
</style>`);
