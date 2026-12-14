"""v1163 THE PYRAMID DEPTHS (owner: "build it all, i want this to be a meaningful and elaborate expansion, all approved").
* Beneath every pyramid station: a hundred floors, resealed every Monday 00:00 UTC (server dep_v1). Three free runs a UTC day, more with
  Depth Keys (2,500 Galactic Credits, 5 a day). A run is up to 5 floors fought in a row by your home fleet (nothing is lost: it is a trial);
  a lost floor ends the run. Floors scale without limit past 100.
* Every floor pays Galactic Credits (inside the daily earn cap) and Forge materials; every 10th adds Void materials. Every 5th floor is a
  Warden (twenty, each named) who pays a piece of the new Vaultkeeper set (Assault path: attack, hull, shields, boss damage).
* Signatures: from floor 50, each Warden has a 1 in 300 chance of a numbered Signature piece (Mythic, serial number, +12% stats, its own
  name, announced to the galaxy). After 75 dry Wardens the chance rises 0.4% a Warden; the 150th is certain. Odds and pity on the page.
* Set resonance: in the Depths each Vaultkeeper piece you wear adds 4% attack and hull.
* Elixirs (1,200 credits, one per run): Might (+15% attack), Ward (+15% shields and hull), Fortune (half again the materials).
* The Vaultkeepers' Record: a story fragment every 10 floors, kept once read. Ranks at floors 10/25/50/75/100 give a title (shown on your
  card to everyone) and a portrait frame.
* Trade-Up Contracts: ten pieces of one tier (Rare, Epic or Legendary) become one piece of the next, in the set when all ten share one.
* Leaderboards: this week's deepest, and the all-time records with Signatures found.
GAME_V 1163."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1163;", s); assert k == 1
rep("advlog: shAdvLog, omen: shOmen2, clog: shCLog,", "advlog: shAdvLog, omen: shOmen2, depths: shDepths, clog: shCLog,")
rep("const fsItemName = it => it.nm &&", 'const fsItemName = it => it.set === "vkp" && typeof pydItemName === "function" ? pydItemName(it) : it.nm &&')
rep("(it.aw ? 1.05 : 1), o = {};", "(it.aw ? 1.05 : 1) * (it.sg ? 1.12 : 1), o = {};")
rep('<h2 class="sec">Guardians</h2>', '${pydEntryHTML()}<h2 class="sec">Guardians</h2>')
rep('<button class="ctile xctile" style="--c:#5ff0ff" data-act="xcOpen">', '<button class="ctile deptile" style="--c:#e8c25a" data-act="pydOpen"><span class="ctic depic">▼</span><b>Pyramid Depths</b><small>${pydTileTxt()}</small></button><button class="ctile xctile" style="--c:#5ff0ff" data-act="xcOpen">')
JS = r'''
/* ---------- v1163 THE PYRAMID DEPTHS ---------- */
const PYD_W = { 5: ["The Sentinel of the First Door", "A doorframe that learned to fight"], 10: ["Ammit-Kel, the Weigher", "Weighs every fleet that comes down"], 15: ["The Hollow Choir", "Drones that sing in the dark"],
  20: ["Sekhar Twin-Lance", "Two spears, one will"], 25: ["Ushabti Prime", "The first of the servants who never stopped"], 30: ["The Gilded Maw", "A vault that eats"], 35: ["Nebet the Unsleeping", "Has watched this stair for an age"],
  40: ["The Scarab Engine", "Rolls the station's sun through the deep"], 45: ["The Scarab Legion", "A thousand shells, one mind"], 50: ["Anubar, Keeper of Scales", "Judge of the Keepers who failed"],
  55: ["The Obsidian Regent", "Rules a floor no one reaches"], 60: ["Mehen-Coil, the Night Serpent", "Coiled around the Archive's door"], 65: ["The Sunless Court", "Nine thrones, one verdict"],
  70: ["Heqet-9", "A birthing-engine turned to war"], 75: ["The Last Architect", "Built the stair, and stayed to guard it"], 80: ["Apophar the Devourer", "Hunger given a hull"],
  85: ["The Ninefold Seal", "Nine locks that answer with fire"], 90: ["Duat Ascendant", "The underworld, risen to meet you"], 95: ["The Weeping Colossus", "It mourns every fleet it breaks"], 100: ["The Vaultkeeper Eternal", "The last Keeper still awake"] };
const pydWarden = f => f % 5 ? null : PYD_W[f] || (() => { const k = 5 + ((f / 5 - 1) % 20) * 5; return [`${PYD_W[k][0]}, Echo of the Deep`, `Floor ${k}'s Warden, remade below the hundredth door`]; })();
const PYD_STORY = [
  [10, "The First Door", "Carved over the first door, in a script older than the Concord: “We kept what the stars forgot.” The stair beyond goes down further than the station is tall. Whoever built it meant it to be found, and meant it to be hard."],
  [20, "A Census of Ash", "Each pyramid watched one region of the galaxy. The walls here hold its record: worlds named, worlds counted, and beside each a mark for the day it fell silent. The builders called themselves Keepers. They did not save the worlds. They remembered them."],
  [30, "The Weighing", "Every Keeper was weighed before the Scales. The ones found wanting were not cast out: they were set to guard the stair. The Wardens you have fought were Keepers once."],
  [40, "The Engine Beneath", "The stations are not separate ruins. Their depths are threaded together, one machine running under the galaxy's floor, and every vault you emptied above was a pressure valve on it."],
  [50, "The Quiet Order", "When the younger peoples rose, the Keepers sealed the deep doors and slept. They left the upper vaults full on purpose: bait, and a measure of who would come, and how far they would dare to go."],
  [60, "Names in Gold", "A wall of commanders' names in beaten gold. Most are lost peoples. The newest lines are the names of commanders now living, yours among them, and the gold is not new."],
  [70, "The Divided Court", "The Keepers argued about waking. Half went further down to keep the Archive. Half stayed by the doors to judge whoever came. The Sunless Court is what the second half became."],
  [80, "What They Feared", "Not the Hive, not the Cube, not war. The Keepers feared being forgotten: a galaxy where nothing that ended was remembered. The Archive is their answer, and the Wardens its teeth."],
  [90, "The Last Instruction", "“When one comes who reaches the hundredth door, give them the keys and the record. Let the living keep it now.” The Wardens below have been waiting for this a very long time."],
  [100, "The Heir", "The Vaultkeeper Eternal kneels, and the hundredth door opens on the Archive: every world the Keepers saw end, kept. The record is yours to carry. And below the hundredth floor, something is still writing it."]];
const PYD_RANK = [[10, "Delver", "#c98a4a", "#5a3a1a"], [25, "Doorbreaker", "#cfd8e0", "#5a6a7a"], [50, "Warden-Bane", "#ffd36a", "#8a5a10"], [75, "Keeper of Scales", "#9a6aff", "#141018"], [100, "Vaultkeeper's Heir", "#ffe9a8", "#3fe8f0"]];
const PYD_EL = { might: ["Elixir of Might", "⚔", "+15% attack for this run"], ward: ["Warding Draught", "⛨", "+15% shields and hull for this run"], fortune: ["Tincture of Fortune", "✦", "Half again the materials for this run"] };
const PYD = { d: null, at: 0, tab: "run", busy: false, last: null, top: null, topAt: 0, sel: new Set(), err: "" };
/* the Vaultkeeper set */
setTimeout(() => { try { FS_SETS.vkp = ["Vaultkeeper", [[2, { atk: 3, hul: 2 }], [4, { atk: 3, shd: 3 }], [6, { atk: 4, hul: 3, boss: 3 }]]]; FS_LOOK.vkp = ["#e8c25a", "lance", "Vault-key lance"];
  if (FS_PATH.asl && !FS_PATH.asl[4].includes("vkp")) FS_PATH.asl[4].push("vkp"); FS_PATH_OF.vkp = "asl"; } catch (e) {} }, 0);
const PYD_SLOTN = { weapon: "Keyblade Array", shield: "Door-Seal Ward", armor: "Gilded Carapace of the Stair", reactor: "Heart of the Engine Beneath", bridge: "Throne of the Weighing", engine: "Descent Drives", computer: "Archive Mind", artifact: "Key of the Hundredth Door" };
function pydItemName(it) { const W = it.sg && it.sgf ? pydWarden(it.sgf) : null; if (it.sg) return `${W ? W[0].split(",")[0].replace(/^The /, "") + "'s" : "Vaultkeeper"} Signature ${FS_SLOT[it.s][1]} #${it.sg}`;
  return `${FS_TIER[it.t][0]} Vaultkeeper ${PYD_SLOTN[it.s] || FS_SLOT[it.s][1]}`; }
{ const m0 = invMirror; invMirror = function (v) { const r = m0.apply(this, arguments); try { if (v && v.items && S) { const f = fsOf(); for (const x of v.items) if (x.sg) { const it = f.inv.find(y => y.sid === x.id); if (it) { it.sg = +x.sg; it.sgf = +x.sgf || 0; } } } } catch (e) {} return r; }; }
/* a Depths frame is a cosmetic like any other: frameD1..frameD5, seen by everyone on your card */
{ const c0 = cosDef; cosDef = function (id) { const m = /^frameD([1-5])$/.exec(id || ""); if (m) { const R = PYD_RANK[+m[1] - 1]; return { id, k: "frame", si: 0, dep: 1, free: false, set: false, n: `${R[1]} frame · Pyramid Depths`, col: R[2], col2: R[3], tier: null, art: null }; } return c0.apply(this, arguments); }; }
const pydOn = () => xcOn() && !!S;
function pydBal() { try { window.udfXc.bal().then(b => { if (b && b.cr != null) { XC.bal = b; if (PYD.d) PYD.d.cr = b.cr; } }).catch(() => {}); } catch (e) {} }
const pydNow = () => PYD.d;
function pydLoad(force) { if (!pydOn() || !window.udfXc.depView) return; if (!force && PYD.at > now() - 60000) return; PYD.at = now(); window.udfXc.depView().then(r => { if (r && r.d) { PYD.d = r.d; pydSync(); if (sheet && sheet.type === "depths") renderSheet(); } }).catch(() => {}); }
function pydSync() { const d = PYD.d; if (!d || !S) return; S.pydBest = Math.max(S.pydBest || 0, d.best || 0); let nu = 0;
  for (let i = 0; i < PYD_RANK.length; i++) { const R = PYD_RANK[i]; if (S.pydBest < R[0]) continue; S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(R[1])) { S.vpTitles.push(R[1]); nu = 1; } const C = cosOf(); if (!C.own["frameD" + (i + 1)]) { C.own["frameD" + (i + 1)] = 1; nu = 1; } }
  if (nu) dirty(); }
function pydTileTxt() { const d = PYD.d; return d ? `Floor ${d.floor} · ${d.free + (d.keys || 0)} run${d.free + (d.keys || 0) === 1 ? "" : "s"} ready` : "A hundred floors down"; }
function pydEntryHTML() { return `<button class="depentry" data-act="pydOpen"><span>▼</span><div><b>Descend into the Pyramid Depths</b><small>A hundred floors beneath every station · Wardens, the Vaultkeeper set, numbered Signatures</small></div></button>`; }
/* the floor's defenders: the Hive below grows with depth, without end */
function pydForce(f) { const L = Math.min(18, Math.round(2 + f * .16)), o = colonyForce(L), m = 1 + f * .05;
  for (const k in o) o[k] = Math.max(1, Math.round(o[k] * m * (f % 5 ? 1 : 1.35)));
  if (f % 5 === 0) { o.lord = (o.lord || 0) + 1 + Math.floor(f / 10); if (f >= 30) o.leviathan = (o.leviathan || 0) + Math.floor(f / 30); }
  return o; }
const pydTech = f => ({ hive: Math.round(2 + f * .8) });
function pydFleet() { const o = {}; for (const k in S.ships || {}) { const n = Math.floor(S.ships[k] || 0); if (n > 0 && SH[k] && SH[k].atk > 0) o[k] = n; } return o; }
function pydReso() { try { return fsBuilt() ? (fsSetCounts(fsEquipped(fsOf())).vkp || 0) : 0; } catch (e) { return 0; } }
function pydFight(f) { const d = PYD.d, el = d && d.run && d.run.el, n = pydFleet(), A = stacksOf(n, techOf(null), G.me), g = pydForce(f), D = stacksOf(g, pydTech(f), "hive"), rs = pydReso();
  for (const a of A) { a.atk *= (1 + .04 * rs) * (el === "might" ? 1.15 : 1); a.hull *= (1 + .04 * rs) * (el === "ward" ? 1.15 : 1); if (el === "ward") a.sh *= 1.15; }
  const res = simulate(A, D), W = pydWarden(f);
  const rep = mkRep({ at: now(), kind: "attack", test: true, title: W ? `${W[0]} · Floor ${f} of the Depths` : `Floor ${f} of the Pyramid Depths`, aUids: [G.me], aName: S.homeName + " Delvers", dName: W ? W[0] : `Floor ${f} Guardians`, lvl: Math.round(2 + f * .8), site: "planet", ptype: "desert", fortL: 0, alien: true,
    start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  return { rep, won: res.winner === "a", g }; }
const pydMats = m => matsText(Object.entries(m || {}).map(([k, n]) => { const x = /^([a-z]+)(\d)$/.exec(k); return x && FS_MATS[x[1]] ? [x[1], +x[2], n] : null; }).filter(Boolean));
function pydErr(e) { return ({ nokey: "No runs left today. A Depth Key opens another.", funds: "Not enough Galactic Credits.", cap: "That's today's limit.", norun: "Start a run first.", has: "This run already has an elixir.", floor: "The Depths moved on: refreshing.", fast: "Catch your breath a moment.", frozen: "Your Exchange account is frozen.", items: "Those pieces can't go in (locked, listed, a Signature, or not on the server yet).", tier: "All ten must be the same tier: Rare, Epic or Legendary.", count: "Pick exactly ten pieces.", init: "Your gear isn't on the server yet." })[e] || "Something went wrong. Try again."; }
setTimeout(() => Object.assign(ACT, {
  pydOpen: () => { pydLoad(true); openSheet({ type: "depths" }); },
  pydTab: d => { PYD.tab = d.t; if (d.t === "top") pydTop(); renderSheet(); },
  pydStart: () => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depStart(xcKey()).then(r => { PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.err) toast(pydErr(r.err), "warn"); else if (r && r.ok) { PYD.last = null; } renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); }); },
  pydKey: () => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depKey(xcKey()).then(r => { PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.err) toast(pydErr(r.err), "warn"); else toast("Depth Key bought: one more run today.", "win"); pydBal(); renderSheet(); }).catch(() => { PYD.busy = false; renderSheet(); }); },
  pydEl: d => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depElixir(d.k, xcKey()).then(r => { PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.err) toast(pydErr(r.err), "warn"); else toast(`${PYD_EL[d.k][0]}: ${PYD_EL[d.k][2]}.`, "win"); renderSheet(); }).catch(() => { PYD.busy = false; renderSheet(); }); },
  pydGo: () => { const d = PYD.d; if (PYD.busy || !d || !d.run || !(d.run.left > 0)) return; if (!Object.keys(pydFleet()).length) { toast("Your home fleet has no warships to send down.", "warn"); return; }
    const f = d.floor + 1, F = pydFight(f); PYD.busy = true; PYD.last = { f, rep: F.rep, won: F.won, got: null }; renderSheet();
    const go = () => window.udfXc.depClear(f, F.won, xcKey()).then(r => { if (r && r.err === "fast") { setTimeout(go, 1600); return; } PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.v) invMirror(r.v);
      if (r && r.err) { toast(pydErr(r.err), "warn"); if (r.err === "floor") pydLoad(true); } else if (r && r.won) { PYD.last.got = r.got || {}; const g = r.got || {};
        if (g.id) { const it = fsOf().inv.find(y => y.sid === g.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: g.sg ? `Signature · Floor ${f} of the Depths` : `the Warden of Floor ${f}` }); setTimeout(bsNext, 500); } }
        if (g.sg) toast(`✦ SIGNATURE #${g.sg}! The Warden of Floor ${f} gave up its own piece.`, "win"); else toast(`Floor ${f} cleared${g.cr ? ` · ₵${fmt(g.cr)}` : ""}.`, "win");
        pydSync(); pydBal(); } else toast(`Floor ${f} held. The run is over.`, "loss");
      renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); });
    setTimeout(go, 400); },
  pydWatch: () => { if (PYD.last && PYD.last.rep) playBattle(PYD.last.rep); },
  pydFrame: d => { const C = cosOf(); if (!C.own[d.id]) return; C.eq.frame = C.eq.frame === d.id ? null : d.id; dirty(); try { syncPlayer(); } catch (e) {} renderSheet(); },
  pydTitle: d => { S.vpTitle = S.vpTitle === d.t ? null : d.t; dirty(); try { syncPlayer(); } catch (e) {} renderSheet(); },
  pydSel: d => { const id = d.id; if (PYD.sel.has(id)) PYD.sel.delete(id); else { const it = fsOf().inv.find(x => x.id === id), one = [...PYD.sel].map(i => fsOf().inv.find(x => x.id === i)).find(Boolean); if (one && it && one.t !== it.t) PYD.sel.clear(); if (PYD.sel.size < 10) PYD.sel.add(id); } renderSheet(); },
  pydTu: () => { if (PYD.busy || PYD.sel.size !== 10) return; const L = [...PYD.sel].map(i => fsOf().inv.find(x => x.id === i)); if (L.some(x => !x || !x.sid)) { toast(pydErr("items"), "warn"); return; }
    PYD.busy = true; renderSheet(); window.udfXc.tradeUp(L.map(x => x.sid), xcKey()).then(r => { PYD.busy = false; if (r && r.v) invMirror(r.v); if (r && r.err) { toast(pydErr(r.err), "warn"); renderSheet(); return; }
      PYD.sel.clear(); const it = fsOf().inv.find(y => y.sid === r.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: "a Trade-Up Contract" }); setTimeout(bsNext, 400); } fsBump(); dirty(); renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Exchange. Try again.", "warn"); renderSheet(); }); } }), 0);
function pydTop() { if (!pydOn() || PYD.topAt > now() - 30000) return; PYD.topAt = now(); window.udfXc.depTop().then(r => { PYD.top = r; if (sheet && sheet.type === "depths") renderSheet(); }).catch(() => {}); }
/* the sheet */
function shDepths() { pydLoad(); const d = PYD.d, T = PYD.tab, tabs = [["run", "Descend"], ["war", "Wardens"], ["lore", "The Record"], ["rank", "Ranks"], ["tu", "Trade-Up"], ["top", "Leaderboard"]];
  const head = `<div class="hd dephd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#e8c25a">Beneath the pyramid stations${d ? ` · reseals in <b data-end="${Date.parse(d.reseal)}">${ftime(Date.parse(d.reseal) - now())}</b>` : ""}</div><h2>▼ The Pyramid Depths</h2><p class="note">The stations are older than the Void Concord, and they go down. A hundred floors of Hive and Warden, sealed again every Monday.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
    <div class="deptabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" aria-selected="${T === k}" class="${T === k ? "on" : ""}" data-act="pydTab" data-t="${k}">${n}</button>`).join("")}</div>`;
  if (!pydOn()) return head + `<p class="note">The Depths are kept on the galaxy's server: connect online to descend.</p>`;
  if (!d) return head + `<p class="note">Opening the first door…</p>`;
  return head + ({ run: pydRunHTML, war: pydWarHTML, lore: pydLoreHTML, rank: pydRankHTML, tu: pydTuHTML, top: pydTopHTML })[T](d); }
function pydStair(d) { const f0 = Math.max(1, d.floor - 1), L = []; for (let f = f0; f < f0 + 7; f++) { const W = pydWarden(f), st = f <= d.floor ? "done" : f === d.floor + 1 ? "next" : "";
    L.push(`<div class="depfl ${st}${W ? " w" : ""}${f % 10 === 0 ? " lore" : ""}"><b>${f}</b><span>${W ? `${esc(W[0])}` : `Floor ${f}`}</span><i>${f <= d.floor ? "✓" : W ? "Warden" : f % 10 === 0 ? "Record" : ""}</i></div>`); }
  return `<div class="depstair" aria-label="The stair">${L.join("")}</div>`; }
function pydRunHTML(d) { const run = d.run && d.run.left > 0 ? d.run : null, f = d.floor + 1, W = pydWarden(f), g = pydForce(f), fl = pydFleet(), rs = pydReso(), L = PYD.last;
  let h = `<div class="depstats"><div><b>${d.floor}</b><small>Floor this week</small></div><div><b>${d.best}</b><small>Deepest ever</small></div><div><b>${d.free}</b><small>Free runs today</small></div><div><b>${d.keys}</b><small>Depth Keys</small></div></div>${pydStair(d)}`;
  if (L) h += `<div class="depres ${L.won ? "win" : "loss"}"><b>${L.won ? `Floor ${L.f} cleared` : `Floor ${L.f} held`}</b>${L.got ? `<span>${L.got.cr ? `₵${fmt(L.got.cr)} · ` : ""}${pydMats(L.got.mats)}${L.got.id ? ` · ${L.got.sg ? `<em class="depsg">Signature #${L.got.sg}</em>` : `a ${FS_TIER[L.got.t][0]} Vaultkeeper piece`}` : ""}</span>` : PYD.busy ? "<span>Recording…</span>" : ""}<button class="btn ghost sm" data-act="pydWatch">▶ Watch the battle</button></div>`;
  h += `<h2 class="sec">${W ? `Warden · ${esc(W[0])}` : `Floor ${f}`}</h2>${W ? `<p class="note">${esc(W[1])}. Pays a Vaultkeeper piece${f >= 50 ? ", and the Signature roll" : ""}.</p>` : ""}${unitGrid(g)}<p class="note">Hive strength Lv.${pydTech(f).hive}. Your home fleet fights: ${Object.keys(fl).length ? Object.entries(fl).map(([k, n]) => `${fmt(n)} ${unitName(k)}`).join(", ") : "no warships at home"}. Nothing is lost down here.</p>`;
  if (rs) h += `<p class="depreso">◈ Resonance: ${rs} Vaultkeeper piece${rs > 1 ? "s" : ""} worn · +${rs * 4}% attack and hull in the Depths</p>`;
  if (run) { h += `<div class="deprun"><b>Run under way</b><span>${run.left} floor${run.left > 1 ? "s" : ""} left in this run${run.el ? ` · ${PYD_EL[run.el][1]} ${PYD_EL[run.el][0]}` : ""}</span></div>
      <button class="btn wide amber" data-act="pydGo" ${PYD.busy ? "disabled" : ""}>${PYD.busy ? "Fighting…" : `Fight floor ${f}`}</button>`;
    if (!run.el) h += `<h2 class="sec">Elixirs · ₵1,200 each, one per run</h2><div class="depels">${Object.entries(PYD_EL).map(([k, e]) => `<button class="depel" data-act="pydEl" data-k="${k}" ${PYD.busy || !(d.eleft > 0) ? "disabled" : ""}><span>${e[1]}</span><b>${e[0]}</b><small>${e[2]}</small></button>`).join("")}</div><p class="note">${d.eleft} elixir${d.eleft === 1 ? "" : "s"} left today.</p>`; }
  else h += `<button class="btn wide amber" data-act="pydStart" ${PYD.busy || !(d.free > 0 || d.keys > 0) ? "disabled" : ""}>${d.free > 0 ? `Begin a run · free (${d.free} left today)` : d.keys > 0 ? "Begin a run · use a Depth Key" : "No runs left today"}</button>
      <p class="note">A run is up to five floors in a row. Lose one and the run ends; your floor stays until the Monday reseal.</p>`;
  h += `<button class="btn ghost wide" data-act="pydKey" ${PYD.busy || !(d.kleft > 0) ? "disabled" : ""}>Buy a Depth Key · ₵2,500 ${d.cr != null ? `(you have ₵${fmt(d.cr)})` : ""} · ${d.kleft} left today</button>`;
  return h; }
function pydWarHTML(d) { const sp = Math.max(0, d.dry - 75), p = d.dry + 1 >= 150 ? 100 : (1 / 300 + Math.max(0, d.dry + 1 - 75) * .004) * 100;
  let h = `<div class="depodds"><h3>Signature odds</h3><p>From floor 50, every Warden you defeat rolls for its <b>Signature piece</b>: a numbered Mythic Vaultkeeper piece with +12% stats, its own name and serial number, announced to the galaxy and tradeable on the Exchange.</p>
    <dl class="kv"><dt>Base chance</dt><dd>1 in 300 per Warden</dd><dt>Your dry streak</dt><dd>${d.dry} Warden${d.dry === 1 ? "" : "s"}${sp ? ` · soft pity active` : ""}</dd><dt>Your next Warden</dt><dd>${p >= 100 ? "certain" : p.toFixed(2) + "%"}</dd><dt>Pity</dt><dd>+0.4% a Warden after 75 dry, certain on the 150th</dd><dt>Signatures you hold</dt><dd>${d.sigs}</dd></dl>
    <div class="deppity"><i style="width:${Math.min(100, d.dry / 150 * 100)}%"></i></div></div>
    <div class="depodds"><h3>Warden piece tiers</h3><dl class="kv"><dt>Floors 5–20</dt><dd>Epic 85% · Legendary 15%</dd><dt>Floors 25–55</dt><dd>Legendary 80% · Mythic 20%</dd><dt>Floors 60+</dt><dd>Legendary 55% · Mythic 45%</dd></dl>
    <p class="note">Every floor: Galactic Credits (within the daily limit) and Forge materials of a tier that rises with depth; every 10th floor adds Void materials.</p></div><h2 class="sec">The twenty Wardens</h2><div class="depwl">`;
  for (const f of Object.keys(PYD_W).map(Number)) { const W = PYD_W[f], beat = d.best >= f; h += `<div class="depw${beat ? " beat" : ""}"><b>${f}</b><div><span>${esc(W[0])}</span><small>${esc(W[1])}${f >= 50 ? " · Signature" : ""}</small></div><i>${beat ? "✓" : ""}</i></div>`; }
  return h + `</div>`; }
function pydLoreHTML(d) { return `<p class="note">The Vaultkeepers' Record: a fragment waits on every tenth floor. Once read, it is yours.</p><div class="deplore">${PYD_STORY.map(([f, t, x]) => d.best >= f ? `<details class="depfr"><summary><b>${f}</b> ${esc(t)}</summary><p>${esc(x)}</p></details>` : `<div class="depfr lk"><b>${f}</b> Sealed · reach floor ${f}</div>`).join("")}</div>`; }
function pydRankHTML(d) { const C = cosOf(); return `<p class="note">Ranks are for the deepest floor you have ever reached. Each gives a title other commanders see on your card, and a portrait frame.</p><div class="depranks">${PYD_RANK.map((R, i) => { const own = d.best >= R[0], id = "frameD" + (i + 1), eqF = C.eq.frame === id, eqT = S.vpTitle === R[1];
    return `<div class="deprk${own ? "" : " lk"}" style="--c1:${R[2]};--c2:${R[3]}"><span class="cfr" style="--c1:${R[2]};--c2:${R[3]}">${avCanvas(G.me, "avc")}</span><div><b>${esc(R[1])}</b><small>Floor ${R[0]}${own ? "" : " · locked"}</small></div>${own ? `<div class="deprkb"><button class="btn sm ${eqT ? "" : "ghost"}" data-act="pydTitle" data-t="${esc(R[1])}">${eqT ? "Title ✓" : "Title"}</button><button class="btn sm ${eqF ? "" : "ghost"}" data-act="pydFrame" data-id="${id}">${eqF ? "Frame ✓" : "Frame"}</button></div>` : ""}</div>`; }).join("")}</div>`; }
function pydTuHTML() { const f = fsOf(), eq = new Set(Object.values(f.eq || {})), sel = [...PYD.sel].map(i => f.inv.find(x => x.id === i)).filter(Boolean), t0 = sel[0] ? sel[0].t : null;
  const L = f.inv.filter(x => x.t >= 3 && x.t <= 5 && !eq.has(x.id) && !x.lk && !x.sg && x.sid).sort((a, b) => a.t - b.t || String(a.set || "").localeCompare(String(b.set || "")));
  const same = sel.length && sel.every(x => x.set && x.set === sel[0].set);
  return `<div class="depodds"><h3>Trade-Up Contract</h3><p>Ten pieces of one tier become one piece of the next: Rare → Epic, Epic → Legendary, Legendary → Mythic. If all ten share a set, the new piece keeps it. Worn, locked and Signature pieces stay out.</p></div>
    <div class="deptubar"><b>${sel.length}/10</b><span>${t0 ? `${FS_TIER[t0][0]} → ${FS_TIER[t0 + 1][0]}${same ? ` · ${esc((FS_SETS[sel[0].set] || [sel[0].set])[0])} set kept` : sel.length ? " · mixed sets: no set" : ""}` : "Pick ten pieces of one tier"}</span><button class="btn amber sm" data-act="pydTu" ${sel.length === 10 && !PYD.busy ? "" : "disabled"}>Sign the contract</button></div>
    <div class="deptul">${L.length ? L.map(x => `<button class="deptu${PYD.sel.has(x.id) ? " on" : ""}" data-act="pydSel" data-id="${x.id}" style="--tc:${FS_TIER[x.t][1]}"><b>${esc(fsItemName(x))}</b><small>${FS_TIER[x.t][0]}${x.set && FS_SETS[x.set] ? ` · ${esc(FS_SETS[x.set][0])}` : ""}</small></button>`).join("") : `<p class="note">No Rare, Epic or Legendary pieces free to trade up.</p>`}</div>`; }
function pydTopHTML() { const t = PYD.top; if (!t) return `<p class="note">Reading the wall of names…</p>`; const row = (r, i, ever) => `<div class="deptop${r.me ? " me" : ""}"><b>${i + 1}</b><span>${esc(r.n)}</span><i>Floor ${r.f}${ever && r.s ? ` · ✦${r.s}` : ""}</i></div>`;
  return `<h2 class="sec">Deepest this week</h2>${t.week.length ? t.week.map((r, i) => row(r, i)).join("") : `<p class="note">No one has gone down this week yet.</p>`}<h2 class="sec">All-time records</h2>${t.ever.map((r, i) => row(r, i, 1)).join("")}<p class="note">${fmt(t.sigs || 0)} Signature${t.sigs === 1 ? "" : "s"} found in the galaxy so far.</p>`; }
setTimeout(() => pydLoad(), 6000);
document.head.insertAdjacentHTML("beforeend", `<style>
.dephd{background:linear-gradient(180deg,rgba(232,194,90,.10),transparent),repeating-linear-gradient(90deg,rgba(232,194,90,.05) 0 1px,transparent 1px 22px),repeating-linear-gradient(0deg,rgba(232,194,90,.04) 0 1px,transparent 1px 22px);border-bottom:1px solid rgba(232,194,90,.25)}
.deptabs{display:flex;flex-wrap:wrap;gap:6px;padding:8px 0 4px}.deptabs button{flex:0 0 auto;border:1px solid rgba(232,194,90,.3);background:linear-gradient(180deg,#1c1710,#0f0c08);color:#d8c9a2;border-radius:999px;padding:6px 12px;font:inherit;font-size:.85rem;cursor:pointer}.deptabs button.on{background:linear-gradient(180deg,#e8c25a,#9a7420);color:#1a1206;font-weight:700;border-color:#ffe08a}
.depstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0}.depstats div{background:linear-gradient(160deg,#1d1810,#0d0b08);border:1px solid rgba(232,194,90,.22);border-radius:10px;padding:8px;text-align:center}.depstats b{display:block;font-size:1.25rem;color:#ffe08a}.depstats small{font-size:.7rem;color:#b9a87e}
.depstair{display:grid;gap:3px;margin:8px 0;padding:8px;border-radius:12px;background:linear-gradient(180deg,#120e09,#050403),repeating-linear-gradient(0deg,rgba(255,220,140,.03) 0 2px,transparent 2px 6px);border:1px solid rgba(232,194,90,.18)}
.depfl{display:grid;grid-template-columns:36px minmax(0,1fr) auto;align-items:center;gap:8px;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,.02);color:#9d916f;font-size:.85rem}.depfl span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.depfl b{color:#c9b98e;text-align:right}.depfl i{font-style:normal;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase}
.depfl.done{opacity:.55}.depfl.done i{color:#8dffb0}.depfl.w{color:#ffd36a}.depfl.w i{color:#ff9a5a}.depfl.lore i{color:#9fd8ff}.depfl.next{background:linear-gradient(90deg,rgba(232,194,90,.22),rgba(232,194,90,.04));color:#fff3cf;border:1px solid rgba(232,194,90,.45)}
.depres{display:grid;gap:4px;padding:10px 12px;border-radius:12px;margin:8px 0;border:1px solid}.depres.win{border-color:rgba(141,255,176,.4);background:linear-gradient(160deg,rgba(40,90,60,.35),rgba(10,20,14,.6))}.depres.loss{border-color:rgba(255,110,90,.4);background:linear-gradient(160deg,rgba(100,30,24,.35),rgba(20,8,6,.6))}.depres .btn{justify-self:start}
.depsg{font-style:normal;color:#ffe9a8;text-shadow:0 0 8px rgba(255,210,120,.6);font-weight:700}
.deprun{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;padding:8px 10px;margin:8px 0;border-radius:10px;background:rgba(232,194,90,.08);border:1px solid rgba(232,194,90,.25)}.deprun b{color:#ffe08a}
.depreso{color:#ffe08a;font-size:.88rem;margin:6px 0}
.depels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.depel{display:grid;gap:2px;justify-items:start;text-align:left;padding:8px;border-radius:10px;border:1px solid rgba(232,194,90,.28);background:linear-gradient(160deg,#211a10,#0d0a06);color:#e9dcb8;font:inherit;cursor:pointer;min-width:0}.depel span{font-size:1.1rem;color:#ffd36a}.depel small{font-size:.72rem;color:#a99a72}.depel:disabled{opacity:.45}
.depodds{padding:10px 12px;border-radius:12px;margin:8px 0;background:linear-gradient(160deg,#18140c,#0a0806),repeating-linear-gradient(45deg,rgba(232,194,90,.03) 0 2px,transparent 2px 8px);border:1px solid rgba(232,194,90,.22)}.depodds h3{margin:0 0 4px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;color:#e8c25a}.depodds p{margin:0 0 6px}
.deppity{height:8px;border-radius:5px;background:rgba(255,255,255,.06);overflow:hidden}.deppity i{display:block;height:100%;background:linear-gradient(90deg,#9a7420,#ffe08a)}
.depwl{display:grid;gap:4px}.depw{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;background:linear-gradient(90deg,rgba(255,154,90,.07),transparent);border:1px solid rgba(255,154,90,.15)}.depw b{color:#ffb070;text-align:right}.depw span{display:block;color:#f3e3c3}.depw small{color:#a99a72;font-size:.75rem}.depw.beat i{color:#8dffb0}
.deplore{display:grid;gap:6px}.depfr{border-radius:10px;border:1px solid rgba(159,216,255,.22);background:linear-gradient(160deg,#0f1620,#07090d);padding:8px 10px}.depfr summary{cursor:pointer;color:#cfe6ff}.depfr summary b{color:#9fd8ff;margin-right:6px}.depfr p{margin:8px 0 2px;line-height:1.55;color:#dfe9f5}.depfr.lk{color:#6f7d8c}.depfr.lk b{margin-right:6px}
.depranks{display:grid;gap:8px}.deprk{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c1) 40%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--c2) 35%,#0c0a08),#070605)}.deprk .cfr{width:56px;height:56px}.deprk .cfr canvas{width:100%;height:100%;border-radius:50%}.deprk b{color:var(--c1)}.deprk small{display:block;color:#a99a72}.deprk.lk{opacity:.5;filter:grayscale(.6)}.deprkb{display:flex;flex-direction:column;gap:4px}
.deptubar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 10px;border-radius:10px;background:rgba(232,194,90,.08);border:1px solid rgba(232,194,90,.25);margin:6px 0;position:sticky;top:0;z-index:2;backdrop-filter:blur(6px)}.deptubar b{color:#ffe08a}.deptubar span{flex:1;min-width:0;font-size:.85rem}
.deptul{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.deptu{display:grid;gap:2px;text-align:left;padding:8px;border-radius:9px;border:1px solid color-mix(in srgb,var(--tc) 35%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--tc) 12%,#0d0f14),#07080b);color:#e6ecf2;font:inherit;font-size:.82rem;cursor:pointer;min-width:0}.deptu b{color:var(--tc);overflow:hidden;text-overflow:ellipsis}.deptu small{color:#98a4b0}.deptu.on{outline:2px solid #ffe08a;background:linear-gradient(160deg,rgba(232,194,90,.25),#0d0a06)}
.deptop{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:8px;padding:6px 8px;border-radius:8px;border-bottom:1px solid rgba(232,194,90,.1)}.deptop b{color:#e8c25a;text-align:right}.deptop span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.deptop i{font-style:normal;color:#ffe08a}.deptop.me{background:rgba(232,194,90,.12)}
.depentry{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:10px 0 4px;padding:10px 12px;border-radius:12px;border:1px solid rgba(232,194,90,.45);background:linear-gradient(100deg,rgba(232,194,90,.18),rgba(20,14,6,.9)),repeating-linear-gradient(90deg,rgba(232,194,90,.06) 0 1px,transparent 1px 18px);color:#f5e7c4;font:inherit;cursor:pointer}.depentry>span{font-size:1.4rem;color:#ffd36a}.depentry small{display:block;color:#bfae84;font-size:.78rem}
.deptile .depic{display:grid;place-items:center;font-size:1.3rem;font-weight:700}
.fsseti.fsset-vkp{background:radial-gradient(circle at 50% 30%,#ffe08a 0 12%,transparent 13%),linear-gradient(#e8c25a,#e8c25a) 50% 62%/18% 46% no-repeat,conic-gradient(from 180deg at 50% 100%,transparent 0 35%,#7a5a18 35% 65%,transparent 65%);border-radius:4px}
@media (max-width:440px){.depels{grid-template-columns:1fr}.depstats{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1163 ok")
