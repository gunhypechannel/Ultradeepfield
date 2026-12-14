"""v1165 THE DEPTHS, PART TWO: rooms, blessings, weekly curses, the Keeper Merchant, voices and the Record's pictures (owner: "build it all,
everything we need").
* Rooms (server dep_v2, fixed per commander, week and floor, shown ahead on the stair): Hive floors, elite floors (harder; double materials,
  a 25% chance of a piece), treasure vaults (no fight, triple materials), Keeper's shrines (no fight, a free blessing), trap halls (brave it:
  55% double rewards, else the run loses a floor; or go round for half), and the Keeper Merchant on floors 12, 37, 62, 87... (a cheaper Depth
  Key, an elixir, a Legendary Vaultkeeper piece).
* Blessings: after each won floor, pick one of three (up to four a run, a shrine's is extra): Lance of the First Door, Aegis of Scales, Second
  Wind, Plunderer's Hands, Keeper's Tithe, Keen Eye, Swift Descent, Omen of Gold.
* Curses: every week one hard (Sandstorm, Hungry Dark, The Swarm) and one kind (Golden Hour, Gilded Week, Veiled Doors).
* Voices: the Advisor names each of the twenty Wardens as you go down to fight it, reads each Record fragment (Listen), and tells you when
  the Depths reseal on Monday. The Record has a painting for every fragment, and the Depths page its own hall.
GAME_V 1165."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1165;", s); assert k == 1
JS = r'''
/* ---------- v1165 Depths rooms, blessings, curses, the Merchant, voices ---------- */
const PYD_BL = { lance: ["Lance of the First Door", "⚔", "+20% attack this run"], aegis: ["Aegis of Scales", "⛨", "+20% shields and hull this run"], wind: ["Second Wind", "↺", "Your first lost floor doesn't end the run"],
  plunder: ["Plunderer's Hands", "✦", "+50% materials this run"], tithe: ["Keeper's Tithe", "₵", "+30% Galactic Credits this run"], keen: ["Keen Eye", "◎", "Pieces have a 1-in-4 chance to come a tier higher"],
  swift: ["Swift Descent", "»", "Two more floors in this run"], omen: ["Omen of Gold", "✧", "Each Warden counts twice toward Signature pity"] };
const PYD_CU = { sand: ["Sandstorm", "−15% shields for your fleet", 1], hunger: ["Hungry Dark", "Wardens have +30% hull", 1], swarm: ["The Swarm", "30% more Hive on every floor", 1],
  gold: ["Golden Hour", "Double materials all week", 0], gilt: ["Gilded Week", "+50% Galactic Credits all week", 0], veil: ["Veiled Doors", "More treasure vaults and shrines", 0] };
const PYD_RM = { fight: ["Hive floor", "⚔", "A fight"], elite: ["Elite floor", "☠", "A harder fight · double materials · 1 in 4 for a piece"], vault: ["Treasure vault", "◆", "No fight · triple materials"],
  shrine: ["Keeper's shrine", "✧", "No fight · a free blessing"], trap: ["Trap hall", "⚠", "Brave it for double, or go round for half"], merchant: ["Keeper Merchant", "⚖", "Trade credits, then walk on"], warden: ["Warden", "♛", "A Warden"] };
const PYD_WV = {"5": "The first door is awake, Commander. It was built to keep us out. Let's disappoint it.", "10": "Ammit-Kel weighs every fleet that comes down. Make ours heavy.", "15": "Hear that? The Hollow Choir. Don't let the song into your comms.", "20": "Sekhar Twin-Lance. Two spears, one will. Break the rhythm and it breaks.", "25": "Ushabti Prime never stopped serving. Today it stops.", "30": "The Gilded Maw. That vault eats fleets. Feed it nothing.", "35": "Nebet hasn't slept in an age. She's watching us right now.", "40": "The Scarab Engine rolls this station's sun through the dark. Stand clear of the light.", "45": "A thousand shells, one mind. The Scarab Legion moves as one. So do we.", "50": "Anubar, Keeper of Scales. He judged the Keepers who failed. Let's see how he judges us.", "55": "The Obsidian Regent rules a floor no one has reached. Until now.", "60": "Mehen-Coil is wrapped around the Archive's door. Cut through.", "65": "The Sunless Court is in session. Nine thrones, one verdict. Make them reconsider.", "70": "Heqet-9 was built to make life. Someone taught it war.", "75": "The Last Architect built this stair, and stayed to guard it. Show it what it built for.", "80": "Apophar the Devourer. Hunger with a hull. Don't let it feed.", "85": "The Ninefold Seal. Nine locks, and every one answers with fire.", "90": "Duat Ascendant. The underworld has come up to meet us, Commander.", "95": "The Colossus weeps for every fleet it breaks. Give it nothing to mourn.", "100": "The Vaultkeeper Eternal. The last Keeper still awake. This is the hundredth door."};
const PYD_RESEAL = "The Depths have sealed again, Commander. A new week, a new descent.";
const pydRoom = (d, f) => { const i = f - d.floor - 1; return (d.rooms && d.rooms[i]) || (f % 5 ? "fight" : "warden"); };
const pydCur = d => (d && d.curse) || [];
const pydBl = d => (d && d.run && d.run.bl) || [];
const pydSay = l => { try { if (l) speak(l); } catch (e) {} };
/* the fight, with blessings, curses and elite floors */
pydForce = function (f) { const d = PYD.d, L = Math.min(18, Math.round(2 + f * .16)), o = colonyForce(L), elite = d && pydRoom(d, f) === "elite", sw = pydCur(d).includes("swarm"), m = (1 + f * .05) * (elite ? 1.6 : 1) * (sw ? 1.3 : 1);
  for (const k in o) o[k] = Math.max(1, Math.round(o[k] * m * (f % 5 ? 1 : 1.35)));
  if (f % 5 === 0) { o.lord = (o.lord || 0) + 1 + Math.floor(f / 10); if (f >= 30) o.leviathan = (o.leviathan || 0) + Math.floor(f / 30); }
  return o; };
pydFight = function (f) { const d = PYD.d, el = d && d.run && d.run.el, bl = pydBl(d), cu = pydCur(d), n = pydFleet(), A = stacksOf(n, techOf(null), G.me), g = pydForce(f), D = stacksOf(g, pydTech(f), "hive"), rs = pydReso();
  const ka = (1 + .04 * rs) * (el === "might" ? 1.15 : 1) * (bl.includes("lance") ? 1.2 : 1), kh = (1 + .04 * rs) * (el === "ward" ? 1.15 : 1) * (bl.includes("aegis") ? 1.2 : 1), ks = (el === "ward" ? 1.15 : 1) * (bl.includes("aegis") ? 1.2 : 1) * (cu.includes("sand") ? .85 : 1);
  for (const a of A) { a.atk *= ka; a.hull *= kh; a.sh *= ks; }
  if (f % 5 === 0 && cu.includes("hunger")) for (const x of D) x.hull *= 1.3;
  const res = simulate(A, D), W = pydWarden(f), rm = d ? pydRoom(d, f) : "fight";
  const rep = mkRep({ at: now(), kind: "attack", test: true, pyd: f, title: W ? `${W[0]} · Floor ${f} of the Depths` : `${rm === "elite" ? "Elite floor" : "Floor"} ${f} of the Pyramid Depths`, aUids: [G.me], aName: S.homeName + " Delvers", dName: W ? W[0] : `Floor ${f} ${rm === "elite" ? "Elite Guard" : "Guardians"}`, lvl: Math.round(2 + f * .8), site: "planet", ptype: "desert", fortL: 0, alien: true,
    start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  return { rep, won: res.winner === "a", g }; };
function pydSend(f, won, choice, rep) { PYD.busy = true; PYD.last = { f, rep: rep || null, won, got: null, room: pydRoom(PYD.d, f) }; renderSheet();
  const go = () => window.udfXc.depClear2(f, won, choice || null, xcKey()).then(r => { if (r && r.err === "fast") { setTimeout(go, 1600); return; } PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.v) invMirror(r.v);
      if (r && r.err) { toast(pydErr(r.err), "warn"); if (r.err === "floor") pydLoad(true); }
      else if (r && r.won) { const g = PYD.last.got = r.got || {}; PYD.last.won = true;
        if (g.id) { const it = fsOf().inv.find(y => y.sid === g.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: g.sg ? `Signature · Floor ${f} of the Depths` : g.room === "warden" ? `the Warden of Floor ${f}` : `Floor ${f} of the Depths` }); setTimeout(() => { try { if (g.sg && typeof pydSigShow === "function") pydSigShow(it, f); else bsNext(); } catch (e) { bsNext(); } }, 500); } }
        const tl = g.trap === "won" ? "You braved the trap hall: double rewards!" : g.trap === "hurt" ? "The trap hall took a floor from this run." : g.trap === "around" ? "You went round the trap hall." : "";
        if (g.sg) toast(`✦ SIGNATURE #${g.sg}! The Warden of Floor ${f} gave up its own piece.`, "win"); else toast(tl || `${PYD_RM[g.room] && g.room !== "fight" && g.room !== "warden" ? PYD_RM[g.room][0] : "Floor " + f} cleared${g.cr ? ` · ₵${fmt(g.cr)}` : ""}.`, g.trap === "hurt" ? "warn" : "win");
        if (f % 10 === 0) setTimeout(() => toast(`A new fragment of the Record waits on floor ${f}.`, "win"), 1500);
        pydSync(); pydBal(); }
      else if (r && r.wind) toast(`Floor ${f} held, but Second Wind keeps the run alive.`, "warn");
      else toast(`Floor ${f} held. The run is over.`, "loss");
      renderSheet(); }).catch(() => { PYD.busy = false; toast("Couldn't reach the Depths. Try again.", "warn"); renderSheet(); });
  setTimeout(go, 400); }
setTimeout(() => Object.assign(ACT, {
  pydGo: () => { const d = PYD.d; if (PYD.busy || !d || !d.run || !(d.run.left > 0)) return; const f = d.floor + 1, rm = pydRoom(d, f);
    if (rm === "vault" || rm === "shrine" || rm === "merchant") { pydSend(f, true, null, null); return; }
    if (rm === "trap") return;
    if (!Object.keys(pydFleet()).length) { toast("Your home fleet has no warships to send down.", "warn"); return; }
    if (rm === "warden") pydSay(PYD_WV[String(f)]);
    const F = pydFight(f), run = () => pydSend(f, F.won, null, F.rep);
    if (typeof pydCine === "function" && !G.lowFx) pydCine(f, rm, run); else run(); },
  pydTrap: dd => { const d = PYD.d; if (PYD.busy || !d || !d.run || !(d.run.left > 0)) return; const f = d.floor + 1; if (pydRoom(d, f) !== "trap") return; pydSend(f, true, dd.c === "brave" ? "brave" : "around", null); },
  pydBless: dd => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depBless(dd.k, xcKey()).then(r => { PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.err) toast(pydErr(r.err), "warn"); else toast(`${PYD_BL[dd.k][1]} ${PYD_BL[dd.k][0]}: ${PYD_BL[dd.k][2]}.`, "win"); renderSheet(); }).catch(() => { PYD.busy = false; renderSheet(); }); },
  pydShop: dd => { if (PYD.busy) return; PYD.busy = true; renderSheet(); window.udfXc.depShop(dd.k, xcKey()).then(r => { PYD.busy = false; if (r && r.d) PYD.d = r.d; if (r && r.v) invMirror(r.v);
      if (r && r.err) toast(pydErr(r.err === "sold" ? "sold" : r.err), "warn"); else { toast(dd.k === "key" ? "A Depth Key from the Merchant." : dd.k === "piece" ? "The Merchant's Legendary piece is yours." : `${PYD_EL[dd.k][0]} bought for this run.`, "win");
        if (r.id) { const it = fsOf().inv.find(y => y.sid === r.id); if (it) { (G.bsq = G.bsq || []).push({ it, src: "the Keeper Merchant" }); setTimeout(bsNext, 400); } } pydBal(); }
      renderSheet(); }).catch(() => { PYD.busy = false; renderSheet(); }); },
  pydListen: dd => { const x = PYD_STORY[+dd.i]; if (x) pydSay(x[2]); } }), 60);
{ const e0 = pydErr; pydErr = function (e) { return ({ offer: "That blessing isn't on offer any more.", nomerchant: "The Merchant isn't on this floor.", sold: "The Merchant has sold you that already this visit." })[e] || e0(e); }; }
/* the reseal line, once a week */
{ const s0 = pydSync; pydSync = function () { const r = s0.apply(this, arguments); try { const d = PYD.d; if (d && S) { if (S.pydWk && S.pydWk !== d.wk) { pydSay(PYD_RESEAL); toast("The Depths have resealed: a new week, a new descent.", "win"); } if (S.pydWk !== d.wk) { S.pydWk = d.wk; dirty(); } } } catch (e) {} return r; }; }
{ const l0 = pydLoad; pydLoad = function (force) { const before = PYD.at; const r = l0.apply(this, arguments); if (PYD.at !== before) setTimeout(() => { try { pydSync(); } catch (e) {} }, 2500); return r; }; }
/* the page */
pydStair = function (d) { const f0 = Math.max(1, d.floor - 1), L = [];
  for (let f = f0; f < f0 + 8; f++) { const W = pydWarden(f), rm = f <= d.floor ? null : pydRoom(d, f), R = rm ? PYD_RM[rm] : null, st = f <= d.floor ? "done" : f === d.floor + 1 ? "next" : "";
    L.push(`<div class="depfl ${st}${W ? " w" : ""}${rm ? " rm-" + rm : ""}"><b>${f}</b><span>${W ? esc(W[0]) : R && rm !== "fight" ? `${R[1]} ${R[0]}` : `Floor ${f}`}</span><i>${f <= d.floor ? "✓" : W ? "Warden" : f % 10 === 0 ? "Record" : R && rm !== "fight" ? "" : ""}</i></div>`); }
  return `<div class="depstair" aria-label="The stair">${L.join("")}</div>`; };
function pydCurseHTML(d) { const c = pydCur(d); if (!c.length) return ""; return `<div class="pydcu">${c.map(k => { const C = PYD_CU[k]; return C ? `<span class="${C[2] ? "bad" : "good"}"><b>${C[2] ? "☾" : "☀"} ${esc(C[0])}</b><small>${esc(C[1])}</small></span>` : ""; }).join("")}</div>`; }
function pydBlHTML(d) { const b = pydBl(d); return b.length ? `<div class="pydbl">${b.map(k => PYD_BL[k] ? `<span title="${esc(PYD_BL[k][2])}">${PYD_BL[k][1]} ${esc(PYD_BL[k][0])}</span>` : "").join("")}</div>` : ""; }
pydRunHTML = function (d) { const run = d.run && d.run.left > 0 ? d.run : null, f = d.floor + 1, rm = pydRoom(d, f), R = PYD_RM[rm], W = pydWarden(f), fl = pydFleet(), rs = pydReso(), L = PYD.last, offer = run && run.offer && run.offer.length ? run.offer : null;
  let h = `${pydCurseHTML(d)}<div class="depstats"><div><b>${d.floor}</b><small>Floor this week</small></div><div><b>${d.best}</b><small>Deepest ever</small></div><div><b>${d.free}</b><small>Free runs today</small></div><div><b>${d.keys}</b><small>Depth Keys</small></div></div>${pydStair(d)}`;
  if (L) h += `<div class="depres ${L.won ? "win" : "loss"}"><b>${L.won ? `Floor ${L.f} cleared` : `Floor ${L.f} held`}</b>${L.got ? `<span>${L.got.cr ? `₵${fmt(L.got.cr)} · ` : ""}${pydMats(L.got.mats)}${L.got.id ? ` · ${L.got.sg ? `<em class="depsg">Signature #${L.got.sg}</em>` : `a ${FS_TIER[L.got.t][0]} Vaultkeeper piece`}` : ""}</span>` : PYD.busy ? "<span>Recording…</span>" : ""}${L.rep ? `<button class="btn ghost sm" data-act="pydWatch">▶ Watch the battle</button>` : ""}</div>`;
  if (offer) return h + `<h2 class="sec">Choose a blessing</h2><p class="note">The stair offers you a gift for the rest of this run${pydBl(d).length ? ` (you carry ${pydBl(d).length})` : ""}.</p><div class="pydoffer">${offer.map(k => { const B = PYD_BL[k]; return B ? `<button class="pydbo" data-act="pydBless" data-k="${k}" ${PYD.busy ? "disabled" : ""}><span>${B[1]}</span><b>${esc(B[0])}</b><small>${esc(B[2])}</small></button>` : ""; }).join("")}</div>`;
  h += pydBlHTML(d);
  if (run && rm === "merchant") { const sold = run.shop || [];
    h += `<div class="pydroom rm-merchant"><span>⚖</span><div><b>The Keeper Merchant</b><small>An old Keeper who trades with the living. One of each, this visit.</small></div></div><div class="pydshop">
      ${[["key", "Depth Key", "One more run", 2000], ["piece", "Legendary Vaultkeeper piece", "A random slot", 6000]].map(([k, n, s2, p]) => `<button class="pydsi" data-act="pydShop" data-k="${k}" ${PYD.busy || sold.includes(k) ? "disabled" : ""}><b>${n}</b><small>${s2}</small><i>${sold.includes(k) ? "Sold" : "₵" + fmt(p)}</i></button>`).join("")}
      ${!run.el && !sold.includes("el") ? Object.entries(PYD_EL).map(([k, e]) => `<button class="pydsi" data-act="pydShop" data-k="${k}" ${PYD.busy ? "disabled" : ""}><b>${e[1]} ${e[0]}</b><small>${e[2]}</small><i>₵900</i></button>`).join("") : ""}</div>
      <button class="btn wide amber" data-act="pydGo" ${PYD.busy ? "disabled" : ""}>Walk on to floor ${f + 1}</button>`; }
  else if (run && rm === "trap") h += `<div class="pydroom rm-trap"><span>⚠</span><div><b>Trap hall · floor ${f}</b><small>Pressure plates and old fire. Brave it: 55% for double rewards, or lose a floor of this run. Go round: half rewards, safely.</small></div></div>
      <div class="row2"><button class="btn amber" data-act="pydTrap" data-c="brave" ${PYD.busy ? "disabled" : ""}>Brave it</button><button class="btn ghost" data-act="pydTrap" data-c="around" ${PYD.busy ? "disabled" : ""}>Go round</button></div>`;
  else if (run && (rm === "vault" || rm === "shrine")) h += `<div class="pydroom rm-${rm}"><span>${R[1]}</span><div><b>${R[0]} · floor ${f}</b><small>${rm === "vault" ? "A Keeper's cache, unguarded. Triple materials." : "A quiet shrine. Kneel, and the stair grants a blessing."}</small></div></div><button class="btn wide amber" data-act="pydGo" ${PYD.busy ? "disabled" : ""}>${rm === "vault" ? "Open the vault" : "Kneel at the shrine"}</button>`;
  else {
    h += `<h2 class="sec">${W ? `Warden · ${esc(W[0])}` : rm === "elite" ? `Elite floor ${f}` : `Floor ${f}`}</h2>${W ? `<p class="note">${esc(W[1])}. Pays a Vaultkeeper piece${f >= 50 ? ", and the Signature roll" : ""}.</p>` : rm === "elite" ? `<p class="note">${esc(R[2])}.</p>` : ""}${unitGrid(pydForce(f))}<p class="note">Hive strength Lv.${pydTech(f).hive}. Your home fleet fights: ${Object.keys(fl).length ? Object.entries(fl).map(([k, n]) => `${fmt(n)} ${unitName(k)}`).join(", ") : "no warships at home"}. Nothing is lost down here.</p>`;
    if (rs) h += `<p class="depreso">◈ Resonance: ${rs} Vaultkeeper piece${rs > 1 ? "s" : ""} worn · +${rs * 4}% attack and hull in the Depths</p>`;
    if (run) h += `<div class="deprun"><b>Run under way</b><span>${run.left} floor${run.left > 1 ? "s" : ""} left in this run${run.el ? ` · ${PYD_EL[run.el][1]} ${PYD_EL[run.el][0]}` : ""}</span></div><button class="btn wide amber" data-act="pydGo" ${PYD.busy ? "disabled" : ""}>${PYD.busy ? "Fighting…" : `Fight floor ${f}`}</button>`; }
  if (run && !run.el && rm !== "merchant") h += `<h2 class="sec">Elixirs · ₵1,200 each, one per run</h2><div class="depels">${Object.entries(PYD_EL).map(([k, e]) => `<button class="depel" data-act="pydEl" data-k="${k}" ${PYD.busy || !(d.eleft > 0) ? "disabled" : ""}><span>${e[1]}</span><b>${e[0]}</b><small>${e[2]}</small></button>`).join("")}</div>`;
  if (!run) h += `<button class="btn wide amber" data-act="pydStart" ${PYD.busy || !(d.free > 0 || d.keys > 0) ? "disabled" : ""}>${d.free > 0 ? `Begin a run · free (${d.free} left today)` : d.keys > 0 ? "Begin a run · use a Depth Key" : "No runs left today"}</button><p class="note">A run is up to five floors in a row. Lose a fight and the run ends; your floor stays until the Monday reseal.</p>`;
  h += `<button class="btn ghost wide" data-act="pydKey" ${PYD.busy || !(d.kleft > 0) ? "disabled" : ""}>Buy a Depth Key · ₵2,500 · ${d.kleft} left today</button>${d.cr != null ? `<p class="note" style="text-align:center">You have ₵${fmt(d.cr)} Galactic Credits</p>` : ""}`;
  return h; };
{ const w0 = pydWarHTML; pydWarHTML = function (d) { let h = w0.apply(this, arguments);
  const rooms = `<div class="depodds"><h3>Rooms of the stair</h3><dl class="kv">${Object.entries(PYD_RM).filter(([k]) => k !== "warden").map(([k, R]) => `<dt>${R[1]} ${R[0]}</dt><dd>${esc(R[2])}</dd>`).join("")}</dl><p class="note">Every 5th floor is a Warden; the Merchant keeps shop on floors 12, 37, 62 and 87. Rooms are fixed for you for the week, so you can plan.</p></div>
    <div class="depodds"><h3>Blessings</h3><dl class="kv">${Object.values(PYD_BL).map(B => `<dt>${B[1]} ${B[0]}</dt><dd>${esc(B[2])}</dd>`).join("")}</dl><p class="note">After each won floor, choose one of three; up to four a run, plus any a shrine gives.</p></div>
    <div class="depodds"><h3>This week's curses</h3>${pydCurseHTML(d) || "<p class='note'>None</p>"}</div>`;
  return h.replace('<h2 class="sec">The twenty Wardens</h2>', rooms + '<h2 class="sec">The twenty Wardens</h2>'); }; }
pydLoreHTML = function (d) { return `<p class="note">The Vaultkeepers' Record: a fragment waits on every tenth floor. Once found, it is yours to read and to hear.</p><div class="deplore">${PYD_STORY.map(([f, t, x], i) => d.best >= f
  ? `<details class="depfr pydfr"><summary><b>${f}</b> ${esc(t)}</summary><div class="pydimg" style="background-image:url(art/pyd/r${i + 1}.webp)" role="img" aria-label="${esc(t)}"></div><p>${esc(x)}</p><button class="btn ghost sm" data-act="pydListen" data-i="${i}">▶ Listen</button></details>`
  : `<div class="depfr lk"><b>${f}</b> Sealed · reach floor ${f}</div>`).join("")}</div>`; };
document.head.insertAdjacentHTML("beforeend", `<style>
.dephd{background:linear-gradient(180deg,rgba(6,5,3,.55),rgba(6,5,3,.92)),url(art/pyd/rA.webp) center 40%/cover no-repeat!important;border-bottom:1px solid rgba(232,194,90,.35)}
.pydcu{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0}.pydcu span{display:grid;gap:2px;padding:7px 9px;border-radius:9px;font-size:.82rem}.pydcu .bad{background:linear-gradient(160deg,rgba(90,30,60,.45),rgba(14,8,14,.8));border:1px solid rgba(220,110,170,.35)}.pydcu .good{background:linear-gradient(160deg,rgba(120,90,20,.4),rgba(14,10,4,.8));border:1px solid rgba(232,194,90,.4)}.pydcu small{color:#b8aa88}.pydcu .bad b{color:#f0a8d0}.pydcu .good b{color:#ffe08a}
.depfl.rm-elite{color:#ff9a8a}.depfl.rm-vault{color:#9fe8ff}.depfl.rm-shrine{color:#c8b0ff}.depfl.rm-trap{color:#ffb870}.depfl.rm-merchant{color:#a8f0b0}
.pydoffer{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pydbo{display:grid;gap:4px;justify-items:center;text-align:center;padding:12px 8px;border-radius:12px;border:1px solid rgba(232,194,90,.45);background:radial-gradient(90% 70% at 50% 0%,rgba(232,194,90,.22),transparent 70%),linear-gradient(170deg,#211a0e,#0a0805),repeating-linear-gradient(90deg,rgba(232,194,90,.05) 0 1px,transparent 1px 12px);color:#f3e6c4;font:inherit;cursor:pointer;min-width:0}.pydbo span{font-size:1.6rem;color:#ffd36a}.pydbo b{color:#ffe9b0}.pydbo small{color:#bfae84;font-size:.75rem}
.pydbl{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.pydbl span{font-size:.75rem;padding:3px 8px;border-radius:999px;background:rgba(232,194,90,.12);border:1px solid rgba(232,194,90,.35);color:#ffe08a}
.pydroom{display:flex;gap:12px;align-items:center;padding:12px;border-radius:12px;margin:8px 0;border:1px solid rgba(232,194,90,.35);background:linear-gradient(110deg,rgba(232,194,90,.14),rgba(10,8,5,.9)),repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0 2px,transparent 2px 6px)}.pydroom>span{font-size:1.8rem;color:#ffd36a}.pydroom small{display:block;color:#bfae84}
.pydroom.rm-vault{border-color:rgba(159,232,255,.45)}.pydroom.rm-vault>span{color:#9fe8ff}.pydroom.rm-shrine>span{color:#c8b0ff}.pydroom.rm-trap{border-color:rgba(255,184,112,.5)}.pydroom.rm-trap>span{color:#ffb870}.pydroom.rm-merchant>span{color:#a8f0b0}
.pydshop{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin:6px 0 10px}.pydsi{display:grid;gap:2px;text-align:left;padding:9px;border-radius:10px;border:1px solid rgba(168,240,176,.3);background:linear-gradient(160deg,#121a12,#070a07);color:#e8f2e8;font:inherit;cursor:pointer;min-width:0}.pydsi small{color:#9fb0a0;font-size:.74rem}.pydsi i{font-style:normal;color:#ffe08a;font-weight:700}.pydsi:disabled{opacity:.45}
.pydimg{aspect-ratio:16/9;border-radius:9px;margin:8px 0 4px;background:#0a0806 center/cover no-repeat;border:1px solid rgba(232,194,90,.25)}
@media (max-width:440px){.pydoffer{grid-template-columns:1fr}.pydcu{grid-template-columns:1fr}}
</style>`);
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1165 ok")
