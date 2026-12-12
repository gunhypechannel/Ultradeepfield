"""v1114 BOSS SETS and THE VOID EXCHANGE, phase 2 (owner: "Think of sets like pocket legends", "Build it all").
* Boss sets: one 8-piece flagship set per titan (Overlord, Devourer, Warden, Matriarch, Tyrant, Wyrm, Colossus, Leviathan, Kraken, Pentarch,
  and Omega). Pieces drop only from that boss's fights (the Pentarch set also from the five Elementals; the Overlord set also from its
  Conduits), more often for more segments, far more for the killing blow, ×1.5 during a finale; at most 6 pieces a day. Every slot can drop.
  Set names are the bosses' own names (placeholders until the owner approves set names and flavour). Anima has no set.
* They can't be forged (only found or traded), so the Exchange is where a missing piece comes from.
* Set bonuses at 2, 4, 6 and 8 worn (moderate, inside the existing caps). Looks through the existing set-look system: 2 worn glow in the set's
  colour, 4 add the aura, all 8 add the set's signature weapon in every battle; other commanders see it.
* Chase versions: Exotic (about 2%) and Celestial (about 0.3%, more on a killing blow) pieces; a find of either is announced to the galaxy
  (server-side feed, a few a day per commander) and shown to everyone in the Exchange's pulse and as a banner.
* The find: a slow crate reveal in the piece's colour (never white), with a halo and motes for Exotic and Celestial; waits until any battle
  view is closed. The piece's record starts with who found it and where.
* The Set Book (Exchange header, Flagship look section): each boss set's 8 slots (owned lit in their best rarity), worn count, bonuses lit,
  where it drops, Find on the Exchange, Order a piece, Preview the look.
* Exchange: buy orders (credits held by the Exchange until filled, cancelled or 7 days; a matching listing fills at its own price and the
  difference comes back), price history (last sales, 7-day low/average/high, sparkline) on every listing and while pricing a sale, a set
  filter, and the market pulse (24 h trades, top sales, galaxy finds).
* Fixes: Exotic and Celestial gear now has stats (the tier multipliers stopped at Mythic); the set panel shows n/8 for 8-piece sets.
GAME_V 1114."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1114;", s); assert k == 1

# tier multipliers for Exotic and Celestial
rep("const FS_TMUL = [0, 1, 1.6, 2.4, 3.5, 5, 7],", "const FS_TMUL = [0, 1, 1.6, 2.4, 3.5, 5, 7, 9.5, 12.5], /* v1114 Exotic, Celestial */")
# boss set item names
rep("const fsItemName = it => it.set && SBG[it.set]", "const fsItemName = it => it.set && BSET[it.set] ? `${FS_TIER[it.t][0]} ${BSET[it.set].n} ${FS_SLOT[it.s][1]}` : it.set && SBG[it.set]")
# boss sets can't be forged
rep("${Object.entries(FS_SETS).filter(([k]) => !SBG[k]).map(", "${Object.entries(FS_SETS).filter(([k]) => !SBG[k] && !BSET[k]).map(")
rep("out.push({ s, t, set: cur && FS_SETS[cur.set] ? cur.set : dom && dom[1] >= 2 ? dom[0] : FS_SET_FOR[s],",
    "out.push({ s, t, set: cur && FS_SETS[cur.set] && !BSET[cur.set] ? cur.set : dom && dom[1] >= 2 && !BSET[dom[0]] ? dom[0] : FS_SET_FOR[s],")
rep("<i class=\"fsseti fsset-${s}\"></i>${FS_SETS[s][0]} · ${n}/6</span>", "<i class=\"fsseti fsset-${s}\"></i>${FS_SETS[s][0]} · ${n}/${fsSetMax(s)}</span>")
# the Set Book from the Flagship look section
rep('return `<h2 class="sec">Flagship look</h2><p class="note">${lk ?', 'return `<h2 class="sec">Flagship look</h2><button class="btn ghost sm bsbk" data-act="bsBook">Open the Set Book</button><p class="note">${lk ?')
# drops from boss reports
rep("function addReport(rep) { try { xcRep(rep); } catch (e) {} /* v1113 */", "function addReport(rep) { try { xcRep(rep); } catch (e) {} /* v1113 */ try { bsDrop(rep); } catch (e) {} /* v1114 */")
rep("events: shEvents, xc: shXc,", "events: shEvents, xc: shXc, sets: shSets,")

# the boss sets themselves, after the set looks
BS_DEF = r'''
/* v1114 the boss sets: one 8-piece set per titan, found only in its fights (names are the bosses' own until the owner names them) */
const BSET = {
  bovl: { n: "Overlord", src: ["ovl", "c0", "c1", "c2", "c3"], col: "#8a7bff", sig: "pulse", b: [[2, { shd: 3 }], [4, { boss: 3 }], [6, { shd: 3, hul: 2 }], [8, { boss: 3, atk: 3 }]] },
  bdev: { n: "Devourer", src: ["dev"], col: "#ff5cc8", sig: "lance", b: [[2, { atk: 3 }], [4, { hul: 3 }], [6, { atk: 3, boss: 2 }], [8, { hul: 3, spd: 3 }]] },
  bwar: { n: "Warden", src: ["war"], col: "#6ab8ff", sig: "pulse", b: [[2, { shd: 3 }], [4, { hul: 3 }], [6, { boss: 3, shd: 2 }], [8, { hul: 3, atk: 3 }]] },
  bbrd: { n: "Matriarch", src: ["brd"], col: "#a8ff3a", sig: "missiles", b: [[2, { spd: 3 }], [4, { atk: 3 }], [6, { spd: 2, boss: 3 }], [8, { atk: 3, hul: 3 }]] },
  btyr: { n: "Tyrant", src: ["tyr"], col: "#ffcf5a", sig: "missiles", b: [[2, { cargo: 5 }], [4, { atk: 3 }], [6, { hul: 3, cargo: 4 }], [8, { atk: 3, boss: 3 }]] },
  bwym: { n: "Wyrm", src: ["wym"], col: "#b8d8ff", sig: "lance", b: [[2, { atk: 3 }], [4, { boss: 3 }], [6, { atk: 3, spd: 2 }], [8, { boss: 3, shd: 3 }]] },
  bcol: { n: "Colossus", src: ["col"], col: "#7af0ff", sig: "pulse", b: [[2, { gath: 5 }], [4, { shd: 3 }], [6, { hul: 3, gath: 4 }], [8, { shd: 3, boss: 3 }]] },
  blev: { n: "Leviathan", src: ["lev"], col: "#ff7a2a", sig: "lance", b: [[2, { boss: 3 }], [4, { atk: 3 }], [6, { boss: 3, shd: 2 }], [8, { atk: 3, hul: 3 }]] },
  bkrk: { n: "Kraken", src: ["krk"], col: "#c46aff", sig: "pulse", b: [[2, { hul: 3 }], [4, { boss: 3 }], [6, { hul: 3, shd: 2 }], [8, { boss: 3, atk: 3 }]] },
  bpen: { n: "Pentarch", src: ["epx", "eic", "efi", "eli", "est", "ena"], col: "#e2d4ff", sig: "lance", b: [[2, { boss: 3 }], [4, { shd: 3 }], [6, { atk: 3, boss: 2 }], [8, { shd: 3, hul: 3 }]] },
  bomg: { n: "Omega", src: ["omega"], col: "#4dffa0", sig: "pulse", b: [[2, { hul: 3 }], [4, { atk: 3 }], [6, { boss: 3, hul: 2 }], [8, { atk: 3, shd: 3 }]] } };
const BSRC = {}; for (const k in BSET) { const d = BSET[k]; FS_SETS[k] = [d.n, d.b]; FS_LOOK[k] = [d.col, d.sig, `${d.n} ${d.sig === "lance" ? "lance" : d.sig === "pulse" ? "shockwave" : "missile swarm"}`]; for (const x of d.src) BSRC[x] = k; }
const bsSrcName = k => k === "omega" ? "the Omega Cube" : WB[k] ? WB[k].n : k;
'''
rep('gorgon: ["#7aff9a", "lance", "Petrifying gaze"] };', 'gorgon: ["#7aff9a", "lance", "Petrifying gaze"] };' + BS_DEF.rstrip("\n"))

BS = r'''
/* ---------- v1114 boss set drops, the find, the Set Book, Exchange phase 2 ---------- */
const BS_DAY = 6;
function bsRollTier(kill) { const r = Math.random(); if (r < (kill ? .012 : .003)) return 8; if (r < (kill ? .06 : .023)) return 7; if (r < (kill ? .2 : .1)) return 6; if (r < (kill ? .5 : .33)) return 5; if (r < .75) return 4; return 3; }
function bsDrop(rep) { if (!rep || rep.test || !S || !fsOn() || !fsBuilt()) return; let key = null, seg = 0, kill = false;
  if (rep.wb && rep.wbSeg) { key = rep.wb; seg = Math.max(0, rep.wbSeg[0] - rep.wbSeg[1]); kill = rep.wbSeg[1] === 0 && seg > 0; }
  else if (rep.omega && rep.omSeg) { key = "omega"; seg = Math.max(0, rep.omSeg[0] - rep.omSeg[1]); kill = rep.omSeg[1] === 0 && seg > 0; }
  const set = key && BSRC[key]; if (!set || !(seg > 0)) return;
  const d = utcDay(); if (!S.bsd || S.bsd.d !== d) S.bsd = { d, n: 0 }; if (S.bsd.n >= BS_DAY) return;
  let ch = Math.min(.85, .1 + seg * .03 + (kill ? .5 : 0)); try { const fk = key === "epx" ? "conv" : key; if (FIN_EV[fk] && finCur(fk, now())) ch = Math.min(.95, ch * 1.5); } catch (e) {}
  if (Math.random() > ch) return;
  const f = fsOf(), have = new Set(f.inv.concat(xcVault().items).filter(x => x.set === set).map(x => x.s)), miss = FS_SLOTS.map(x => x[0]).filter(x => !have.has(x));
  const sl = miss.length && Math.random() < .5 ? miss[Math.floor(Math.random() * miss.length)] : FS_SLOTS[Math.floor(Math.random() * FS_SLOTS.length)][0];
  const it = { id: "fq" + (f.seq++), s: sl, t: bsRollTier(kill), set, f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src: bsSrcName(key) }] };
  f.inv.push(it); S.bsd.n++; fsBump(); dirty();
  S.log.unshift({ t: S.t, msg: `${fsItemName(it)} found in the fight with ${bsSrcName(key)}.`, kind: "win" }); if (S.log.length > 30) S.log.length = 30; changed = true;
  if (it.t >= 7 && xcOn()) window.udfXc.announce(fsItemName(it), bsSrcName(key), it.t).catch(() => {});
  (G.bsq = G.bsq || []).push({ it, src: bsSrcName(key) }); bsNext(); }
/* the find: a slow crate reveal, after any battle view closes */
function bsNext() { if (G.bsOn || !(G.bsq || []).length) return; if (document.getElementById("battle")) { clearTimeout(G.bsT); G.bsT = setTimeout(bsNext, 1500); return; }
  const { it, src } = G.bsq.shift(), T = FS_TIER[it.t], B = BSET[it.set], f = fsOf(), own = new Set(f.inv.concat(xcVault().items).filter(x => x.set === it.set).map(x => x.s)).size, chase = it.t >= 7; G.bsOn = 1;
  const el = document.createElement("div"); el.id = "bsfind"; el.className = `t${it.t}${chase ? " chase" : ""}`; el.style.setProperty("--rc", T[1]); el.style.setProperty("--sc", B.col);
  el.innerHTML = `<div class="bsf"><div class="bsrays"></div>${chase ? `<div class="bshalo"></div><div class="bsmotes">${"<i></i>".repeat(14)}</div>` : ""}<div class="bscrate"><i class="bslid l"></i><i class="bslid r"></i><span class="bsbox"></span></div>
    <div class="bsitem"><span class="fsimg ${fsGearCls(it)}"></span></div><div class="bstxt">${chase ? `<em>${it.t === 8 ? "Celestial find · announced to the galaxy" : "Exotic find · announced to the galaxy"}</em>` : `<em>Set piece found</em>`}<b style="color:${T[1]}">${esc(fsItemName(it))}</b>
    <small>${esc(B.n)} set · ${own} of 8 found · from ${esc(src)}</small></div><div class="bsbtn"><button class="btn ghost sm" data-bs="book">Set Book</button><button class="btn amber sm" data-bs="ok">Onward</button></div></div>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on"));
  try { lvxTone(chase ? "rise" : "chime"); if (chase) setTimeout(() => { try { lvxTone("chime"); } catch (e) {} }, 1400); } catch (e) {}
  const done = go => { el.classList.remove("on"); setTimeout(() => { el.remove(); G.bsOn = 0; if (go) ACT.bsBook({ k: it.set }); bsNext(); }, 600); };
  el.addEventListener("click", e => { const b = e.target.closest("[data-bs]"); if (b) done(b.dataset.bs === "book"); }); }
/* the galaxy's finds: new ones (not mine) as a banner; the first look only remembers where it is */
async function bsPulse() { if (!xcOn() || !S) return; let P; try { P = await window.udfXc.pulse(); } catch (e) { return; } if (!P) return; XC.pulse = P;
  const feed = (P.feed || []).filter(x => x && x.id), top = feed.reduce((a, x) => Math.max(a, x.id), 0); if (S.xcFeed == null) { S.xcFeed = top; dirty(); return; }
  const fresh = feed.filter(x => x.id > S.xcFeed && !x.mine && now() - new Date(x.at).getTime() < 3600e3).sort((a, b) => a.id - b.id).slice(-2);
  for (const x of fresh) bsBanner(x); if (top > S.xcFeed) { S.xcFeed = top; dirty(); } if (sheet && sheet.type === "xc" && (sheet.tab || "market") === "market") renderSheet(); }
function bsBanner(x) { const T = xcTier(x.rar || 7), el = document.createElement("div"); el.className = "bsban"; el.style.setProperty("--rc", T[1]); el.innerHTML = `<i>✦</i><span><small>${esc(T[0])} find</small>${esc(x.txt)}</span>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add("on")); try { lvxTone("chime"); } catch (e) {} el.addEventListener("click", () => el.remove()); setTimeout(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 900); }, 7000); }
setInterval(() => { try { if (S && G.ready && xcOn()) bsPulse(); } catch (e) {} }, 120000);
setTimeout(() => { try { if (S && G.ready && xcOn()) bsPulse(); } catch (e) {} }, 20000);
/* the Set Book */
function bsOwned(set) { const f = fsOf(), all = f.inv.concat(xcVault().items).filter(x => x.set === set), by = {}; for (const x of all) if (!by[x.s] || x.t > by[x.s].t) by[x.s] = x; return by; }
function shSets() { const f = fsOf(), worn = fsSetCounts(fsEquipped(f)), foc = sheet.k;
  const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#ffd27a">The Set Book</div><h2>Boss sets</h2><p class="note">Each titan has its own 8-piece set, found only in its fights and never forged. Wear pieces of one set for its bonuses and its look: 2 glow, 4 add the aura, all 8 add its signature weapon. Missing a piece? The Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;
  const card = k => { const B = BSET[k], by = bsOwned(k), n = Object.keys(by).length, w = worn[k] || 0;
    return `<div class="bscard${foc === k ? " foc" : ""}" id="bs-${k}" style="--sc:${B.col}"><div class="bsch"><b>${esc(B.n)} set</b><small>${n}/8 found · ${w}/8 worn</small></div><p class="bssrc">Found in fights with ${[...new Set(B.src.map(x => x[0] === "c" && x.length === 2 ? "ovl" : x))].map(bsSrcName).map(esc).join(", ")}</p>
      <div class="bsslots">${FS_SLOTS.map(([sl, nm]) => { const it = by[sl]; return `<span class="bss${it ? " own" : ""}" style="${it ? `--rc:${FS_TIER[it.t][1]}` : ""}" title="${esc(it ? fsItemName(it) : nm)}"><span class="fsimg ${it ? fsGearCls(it) : `s-${sl}`}"></span><small>${esc(nm)}</small></span>`; }).join("")}</div>
      <div class="bsbon">${B.b.map(([t, o]) => `<i class="${w >= t ? "up" : "off"}">${t}: ${Object.entries(o).map(([a, v]) => `${FS_STAT[a]} ${fsPct(a, v)}`).join(", ")}${t === 8 ? ` · ${esc(FS_LOOK[k][2])}` : t === 4 ? " · aura" : t === 2 ? " · glow" : ""}</i>`).join("")}</div>
      <div class="bsact"><button class="btn sm" data-act="bsFind" data-k="${k}">Find on the Exchange</button><button class="btn ghost sm" data-act="bsOrder" data-k="${k}">Order a piece</button><button class="btn ghost sm" data-act="bsPrev" data-k="${k}">Preview look</button></div></div>`; };
  const forged = Object.keys(FS_SETS).filter(k => !BSET[k]).filter(k => worn[k]);
  return head + Object.keys(BSET).sort((a, b) => (b === foc) - (a === foc)).map(card).join("") + (forged.length ? `<h2 class="sec">Forged sets you wear</h2>${forged.map(k => `<p class="note">${esc(FS_SETS[k][0])} · ${worn[k]}/${fsSetMax(k)} worn</p>`).join("")}` : ""); }
/* price history: the sparkline and the 7-day numbers */
XC.ph = {}; const xcPhKey = (cat, rar, set) => `${cat}|${rar || 0}|${set || ""}`;
async function xcPhLoad(cat, rar, set) { const k = xcPhKey(cat, rar, set); if (XC.ph[k] && now() - XC.ph[k].at < 60000) return XC.ph[k]; try { const r = await window.udfXc.hist(cat, rar, set); XC.ph[k] = Object.assign({ at: now() }, r || {}); } catch (e) { XC.ph[k] = { at: now(), err: 1 }; } if (sheet && sheet.type === "xc") renderSheet(); return XC.ph[k]; }
function xcPhHTML(cat, rar, set) { const h = XC.ph[xcPhKey(cat, rar, set)]; if (!h) return `<div class="xcph"><small>Loading prices…</small></div>`; if (h.err) return `<div class="xcph"><small>Prices can't be loaded right now.</small></div>`;
  const P = (h.pts || []).map(x => x[1]); if (!P.length) return `<div class="xcph"><small>No sales of this kind yet: you set the price.</small></div>`;
  const lo = Math.min(...P), hi = Math.max(...P), W = 160, H = 34, xs = i => P.length < 2 ? W / 2 : 4 + i / (P.length - 1) * (W - 8), ys = v => hi === lo ? H / 2 : H - 4 - (v - lo) / (hi - lo) * (H - 8);
  const d = P.map((v, i) => `${i ? "L" : "M"}${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(" ");
  return `<div class="xcph"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--rc,#5ff0ff)" stroke-width="1.6" stroke-linejoin="round"/>${P.length ? `<circle cx="${xs(P.length - 1).toFixed(1)}" cy="${ys(P[P.length - 1]).toFixed(1)}" r="2.6" fill="var(--rc,#5ff0ff)"/>` : ""}</svg><small>${h.n ? `7 days: low ₵${fmt(h.lo)} · avg ₵${fmt(h.av)} · high ₵${fmt(h.hi)} · ${h.n} sold` : `Last sale ₵${fmt(P[P.length - 1])}`}</small></div>`; }
const xcCatOf = it => it.kind === "mat" ? "mat" : "gear:" + it.s;
/* buy orders */
async function xcOrdLoad() { try { XC.ords = await window.udfXc.orders(); } catch (e) { XC.err = "The Exchange can't be reached right now."; } if (sheet && sheet.type === "xc") renderSheet(); }
function xcOrdHTML(b) { const o = XC.of = XC.of || { slot: "", set: "", rar: 5, max: "" }, M = XC.ords, setN = k => k && FS_SETS[k] ? FS_SETS[k][0] + " set" : "any set", slotN = c => c && c.startsWith("gear:") ? (FS_SLOT[c.slice(5)] || [0, c])[1] : "any slot";
  return `<p class="note">Name what you want and the most you'll pay. The Exchange holds those credits; the moment a matching piece is listed at or under your price, it's yours at the listed price and the rest comes back. Orders last 7 days; up to 5 at once.</p>
    <div class="xcflt"><select class="minput" id="xoslot"><option value="">Any slot</option>${FS_SLOTS.map(([k, n]) => `<option value="${k}"${o.slot === k ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>
      <select class="minput" id="xoset"><option value="">Any set</option>${Object.keys(BSET).map(k => `<option value="${k}"${o.set === k ? " selected" : ""}>${esc(BSET[k].n)} set</option>`).join("")}${Object.keys(FS_SETS).filter(k => !BSET[k]).map(k => `<option value="${k}"${o.set === k ? " selected" : ""}>${esc(FS_SETS[k][0])} set</option>`).join("")}</select>
      <select class="minput" id="xorar">${FS_TIER.slice(1).map((x, i) => `<option value="${i + 1}"${+o.rar === i + 1 ? " selected" : ""}>${esc(x[0])} or better</option>`).join("")}</select>
      <input class="minput" id="xomax" type="number" min="10" placeholder="Most you'll pay (₵)" value="${o.max || ""}">
      ${XC.oconf ? `<button class="btn amber sm" data-act="xcOrdGo">Confirm · hold ₵${fmt(XC.oconf.max)}</button><button class="btn ghost sm" data-act="xcOrdConf" data-v="">Cancel</button>` : `<button class="btn amber sm" data-act="xcOrdConf" data-v="1">Place buy order</button>`}</div>
    <h2 class="sec">Your orders</h2>${!M ? `<p class="note">Loading…</p>` : `<div class="xclist">${(M.open || []).map(r => `<div class="xcard" style="--rc:${xcTier(r.rar)[1]}"><span class="xci"><b>⌖</b></span><div class="xcm"><b>${esc(slotN(r.cat))} · ${esc(setN(r.set))}</b><small>${esc(xcTier(r.rar)[0])} or better · up to ₵${fmt(r.max)} · ends in ${ftime(new Date(r.exp).getTime() - now())}</small></div></div><div class="xcbuy"><button class="btn ghost sm" data-act="xcOrdCancel" data-id="${r.id}">Cancel · ₵${fmt(r.max)} back</button></div>`).join("") || '<p class="note">No open orders.</p>'}</div>
      ${(M.done || []).length ? `<h2 class="sec">Finished</h2><div class="xchist">${M.done.map(r => `<div><b>${esc(slotN(r.cat))} · ${esc(setN(r.set))}</b><span>${r.status === "filled" ? `Filled · ₵${fmt(r.paid)}` : r.status === "cancelled" ? "Cancelled" : "Ended"}</span><small>${new Date(r.at).toLocaleString()}</small></div>`).join("")}</div>` : ""}`}`; }
function xcPulseHTML() { const P = XC.pulse; if (!P) return ""; const top = (P.top || [])[0], feed = (P.feed || []).slice(0, 3);
  return `<div class="xcpulse"><div class="xcpl"><span><i></i>Last 24 h</span><b>${fmt(P.n || 0)} trade${P.n === 1 ? "" : "s"}</b>${top ? `<small>Top sale: <em style="color:${xcTier(top.rar)[1]}">${esc(top.name)}</em> · ₵${fmt(top.price)}</small>` : ""}</div>${feed.map(x => `<div class="xcfd" style="--rc:${xcTier(x.rar || 7)[1]}">✦ ${esc(x.txt)}<small>${ftime(now() - new Date(x.at).getTime())} ago</small></div>`).join("")}</div>`; }
setTimeout(() => Object.assign(ACT, {
  bsBook: d => { openSheet({ type: "sets", k: d && d.k || null }); if (d && d.k) setTimeout(() => { const e = document.getElementById("bs-" + d.k); if (e) e.scrollIntoView({ behavior: "smooth", block: "center" }); }, 350); },
  bsFind: d => { XC.f = { q: "", cat: "", rar: 0, sort: "price_asc", set: d.k }; openSheet({ type: "xc", tab: "market" }); xcLoad("market"); },
  bsOrder: d => { XC.of = { slot: "", set: d.k, rar: 5, max: "" }; XC.oconf = null; openSheet({ type: "xc", tab: "orders" }); xcLoad("orders"); },
  bsPrev: d => { openSheet({ type: "flagship", tab: "over" }); setTimeout(() => { try { ACT.fsLkPrev({ k: d.k + "3" }); } catch (e) {} }, 60); },
  xcPh: d => { const r = XC.rows.find(x => x.id === +d.id); if (!r) return; XC.phOpen = XC.phOpen === r.id ? null : r.id; renderSheet(); if (XC.phOpen) xcPhLoad(r.cat, r.item.kind === "mat" ? r.rar : r.rar, r.set || r.item.set || ""); },
  xcOrdConf: d => { if (!d.v) { XC.oconf = null; return renderSheet(); } const g = id => (document.getElementById(id) || {}).value || ""; const o = XC.of = { slot: g("xoslot"), set: g("xoset"), rar: +g("xorar") || 1, max: Math.round(+g("xomax") || 0) };
    if (!(o.max >= 10)) return toast("Set the most you'll pay: at least ₵10.", "warn"); if (XC.bal && XC.bal.cr < o.max) return toast(`You have ₵${fmt(XC.bal.cr)}: an order holds its full price until it fills.`, "warn"); XC.oconf = o; XC.ok = xcKey(); renderSheet(); },
  xcOrdGo: async () => { const o = XC.oconf; if (!o || XC.obusy) return; XC.obusy = 1; try { const r = await window.udfXc.order({ cat: o.slot ? "gear:" + o.slot : "gear", rar: o.rar, set: o.set, max: o.max }, XC.ok);
      if (r && r.ok) { XC.oconf = null; toast(r.filled ? `Filled at once for ₵${fmt(r.paid)}. Delivering…` : `Buy order placed. ₵${fmt(o.max)} held until it fills.`, "win"); if (XC.bal && r.cr != null) XC.bal.cr = r.cr; if (r.filled) await xcInbox(); }
      else toast(`Couldn't place it: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Tap Confirm again: it can only be placed once.", "warn"); return; } finally { XC.obusy = 0; } xcLoad("orders"); },
  xcOrdCancel: async d => { try { const r = await window.udfXc.unorder(+d.id); if (r && r.ok) { toast("Order cancelled. Your credits are back.", "info"); if (XC.bal && r.cr != null) XC.bal.cr = r.cr; } else toast(`Couldn't cancel: ${xcErr(r && r.err)}.`, "warn"); } catch (e) { toast("No answer from the Exchange. Try again.", "warn"); } xcLoad("orders"); } }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
#bsfind{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--rc) 16%,rgba(3,5,12,.86)),rgba(3,5,12,.92) 62%);opacity:0;transition:opacity .6s ease;padding:16px}
#bsfind.on{opacity:1}.bsf{position:relative;width:min(360px,100%);display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.bsrays{position:absolute;top:-30px;left:50%;width:320px;height:320px;margin-left:-160px;background:conic-gradient(from 0deg,transparent 0 8%,color-mix(in srgb,var(--rc) 40%,transparent) 10%,transparent 13% 22%,color-mix(in srgb,var(--rc) 30%,transparent) 25%,transparent 28% 40%,color-mix(in srgb,var(--rc) 35%,transparent) 43%,transparent 46% 58%,color-mix(in srgb,var(--rc) 30%,transparent) 61%,transparent 64% 76%,color-mix(in srgb,var(--rc) 35%,transparent) 79%,transparent 82%);border-radius:50%;-webkit-mask:radial-gradient(circle,#000 18%,transparent 68%);mask:radial-gradient(circle,#000 18%,transparent 68%);opacity:0;transform:scale(.6);transition:opacity 2.4s ease 1s,transform 3s ease 1s;animation:bsSpin 40s linear infinite}
#bsfind.on .bsrays{opacity:.55;transform:scale(1)}@keyframes bsSpin{to{rotate:360deg}}
.bshalo{position:absolute;top:28px;left:50%;width:190px;height:190px;margin-left:-95px;border-radius:50%;border:2px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 30px color-mix(in srgb,var(--rc) 50%,transparent),inset 0 0 24px color-mix(in srgb,var(--rc) 35%,transparent);opacity:0;transition:opacity 2s ease 2s;animation:bsSpin 24s linear infinite}
#bsfind.on .bshalo{opacity:.85}.bsmotes{position:absolute;top:0;left:50%;width:260px;height:260px;margin-left:-130px;pointer-events:none}.bsmotes i{position:absolute;left:50%;top:60%;width:4px;height:4px;border-radius:50%;background:var(--rc);box-shadow:0 0 8px var(--rc);opacity:0}
#bsfind.on .bsmotes i{animation:bsMote 6s ease-in-out infinite}${Array.from({ length: 14 }, (_, i) => `.bsmotes i:nth-child(${i + 1}){--dx:${Math.round(Math.cos(i * 2.4) * 110)}px;--dy:${Math.round(-60 - (i * 37) % 120)}px;animation-delay:${(1.8 + i * .4).toFixed(1)}s!important}`).join("")}
@keyframes bsMote{0%{opacity:0;transform:translate(0,0)}20%{opacity:.9}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
.bscrate{position:relative;width:150px;height:110px;margin-top:118px;perspective:500px}.bsbox{position:absolute;inset:30px 0 0;border-radius:10px;background:linear-gradient(180deg,#1d2638,#0c111c);border:1.5px solid color-mix(in srgb,var(--sc) 60%,#334);box-shadow:inset 0 0 18px color-mix(in srgb,var(--rc) 25%,transparent),0 10px 30px rgba(0,0,0,.6)}
.bsbox::after{content:"";position:absolute;left:10px;right:10px;top:-2px;height:4px;border-radius:2px;background:var(--rc);box-shadow:0 0 18px var(--rc);opacity:0;transition:opacity 1.2s ease .9s}#bsfind.on .bsbox::after{opacity:.9}
.bslid{position:absolute;top:18px;width:50%;height:16px;background:linear-gradient(180deg,#2a3550,#141b2b);border:1.5px solid color-mix(in srgb,var(--sc) 60%,#334);transition:transform 1.8s cubic-bezier(.3,.1,.2,1) .5s}.bslid.l{left:0;border-radius:8px 0 0 4px;transform-origin:0 100%}.bslid.r{right:0;border-radius:0 8px 4px 0;transform-origin:100% 100%}
#bsfind.on .bslid.l{transform:rotate(-58deg) translateY(-4px)}#bsfind.on .bslid.r{transform:rotate(58deg) translateY(-4px)}
.bsitem{position:absolute;top:150px;left:50%;width:96px;height:96px;margin-left:-48px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--rc) 30%,rgba(0,0,0,.4)),rgba(0,0,0,.2) 70%);border:1.5px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 26px color-mix(in srgb,var(--rc) 55%,transparent);opacity:0;transform:translateY(40px) scale(.7);transition:opacity 1.4s ease 1.6s,transform 2.6s cubic-bezier(.2,.8,.2,1) 1.6s}
#bsfind.on .bsitem{opacity:1;transform:translateY(-96px) scale(1)}.bsitem .fsimg{width:76px;height:76px}#bsfind.on .bsitem{animation:bsFloat 5s ease-in-out 4.2s infinite}@keyframes bsFloat{50%{translate:0 -6px}}
.bstxt{display:flex;flex-direction:column;gap:3px;opacity:0;transition:opacity 1.2s ease 3s;margin-top:-8px}#bsfind.on .bstxt{opacity:1}.bstxt em{font-style:normal;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:color-mix(in srgb,var(--rc) 80%,#fff)}.bstxt b{font-size:19px;text-shadow:0 0 16px color-mix(in srgb,var(--rc) 60%,transparent)}.bstxt small{color:#b6c4d8;font-size:12px}
.bsbtn{display:flex;gap:8px;opacity:0;transition:opacity 1s ease 3.6s}#bsfind.on .bsbtn{opacity:1}
#bsfind.chase .bstxt b{font-size:21px}#bsfind.t8 .bsbox{box-shadow:inset 0 0 26px color-mix(in srgb,var(--rc) 40%,transparent),0 0 40px color-mix(in srgb,var(--rc) 25%,transparent)}
.bsban{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);z-index:9400;display:flex;gap:10px;align-items:center;width:min(92vw,420px);box-sizing:border-box;padding:10px 14px;border-radius:14px;background:linear-gradient(100deg,color-mix(in srgb,var(--rc) 22%,rgba(8,12,22,.95)),rgba(8,12,22,.95));border:1.5px solid color-mix(in srgb,var(--rc) 70%,transparent);box-shadow:0 0 24px color-mix(in srgb,var(--rc) 40%,transparent);color:#eef6ff;font-size:13px;transform:translate(-50%,-14px);opacity:0;transition:opacity .9s ease,transform 1.2s ease}
.bsban.on{opacity:1;transform:translate(-50%,0)}.bsban i{font-style:normal;font-size:20px;color:var(--rc);text-shadow:0 0 12px var(--rc)}.bsban small{display:block;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--rc)}
.bsbk{float:right;margin-top:-30px}.bscard{margin:10px 0;padding:10px;border-radius:14px;background:linear-gradient(160deg,color-mix(in srgb,var(--sc) 14%,rgba(8,12,22,.9)),rgba(8,12,22,.9));border:1px solid color-mix(in srgb,var(--sc) 45%,transparent)}.bscard.foc{box-shadow:0 0 22px color-mix(in srgb,var(--sc) 45%,transparent);border-width:1.5px}
.bsch{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.bsch b{font-size:15px;color:var(--sc);text-shadow:0 0 12px color-mix(in srgb,var(--sc) 50%,transparent)}.bsch small{color:#a9b8cc;font-size:11.5px}.bssrc{font-size:11.5px;color:#8fa0b8;margin:2px 0 8px}
.bsslots{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.bss{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;background:rgba(0,0,0,.35);border:1px dashed rgba(255,255,255,.14);opacity:.45}.bss .fsimg{width:34px;height:34px;filter:grayscale(1) brightness(.7)}.bss small{font-size:9.5px;color:#9fb0c8;text-align:center;line-height:1.1}
.bss.own{opacity:1;border:1.5px solid var(--rc);box-shadow:0 0 10px color-mix(in srgb,var(--rc) 40%,transparent);background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--rc) 22%,transparent),rgba(0,0,0,.35) 70%)}.bss.own .fsimg{filter:none}
.bsbon{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}.bsbon i{font-style:normal;font-size:11px;padding:3px 7px;border-radius:8px;background:rgba(255,255,255,.05);color:#7f8ea6}.bsbon i.up{color:#0b1020;background:var(--sc);box-shadow:0 0 10px color-mix(in srgb,var(--sc) 50%,transparent)}
.bsact{display:flex;flex-wrap:wrap;gap:6px}.xcph{display:flex;align-items:center;gap:8px;margin-top:4px}.xcph svg{width:120px;height:30px;flex:0 0 120px;background:rgba(0,0,0,.25);border-radius:6px}.xcph small{font-size:10.5px;color:#a9bad0}
.xcpulse{display:grid;gap:4px;margin:0 0 8px}.xcpl{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;padding:8px 10px;border-radius:10px;background:rgba(95,240,255,.07);border:1px solid rgba(95,240,255,.22)}.xcpl span{font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:#7fe9ff}.xcpl span i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#5ff0ff;box-shadow:0 0 8px #5ff0ff;margin-right:5px;animation:xcBlink 2.4s ease-in-out infinite}@keyframes xcBlink{50%{opacity:.35}}
.xcpl b{color:#e8fbff;font-size:13px}.xcpl small{flex-basis:100%;font-size:11.5px;color:#a9bad0}.xcpl em{font-style:normal}.xcfd{font-size:12px;padding:6px 10px;border-radius:10px;color:#eef6ff;background:linear-gradient(100deg,color-mix(in srgb,var(--rc) 16%,transparent),transparent);border-left:2px solid var(--rc)}.xcfd small{margin-left:6px;color:#8fa0b8;font-size:10.5px}
.xchd2{display:flex;gap:6px;margin:-4px 0 8px}
@media (prefers-reduced-motion:reduce){.bsrays,.bshalo,.xcpl span i{animation:none}#bsfind.on .bsmotes i{animation:none}}
</style>`);
'''
rep("function shEvents(inline) {", BS.lstrip("\n") + "function shEvents(inline) {")

# ---- Exchange phase 2 inside the phase 1 screens ----
rep('const XC = { bal: null, rows: [], off: 0, more: false, f: { cat: "", rar: 0, q: "", sort: "price_asc" },', 'const XC = { bal: null, rows: [], off: 0, more: false, f: { cat: "", rar: 0, q: "", sort: "price_asc", set: "" },')
# tabs: Orders after Market; a Set Book button under the balance
rep('[["market", "Market"], ["sell", "Sell"], ["list", "Listings"], ["vault", "Vault"], ["hist", "History"]]', '[["market", "Market"], ["orders", "Orders"], ["sell", "Sell"], ["list", "Listings"], ["vault", "Vault"], ["hist", "History"]]')
rep('<div><small>Listings</small><b>${b ? `${b.open} / ${b.slots}` : "…"}</b></div></div>`;', '<div><small>Listings</small><b>${b ? `${b.open} / ${b.slots}` : "…"}</b></div></div><div class="xchd2"><button class="btn ghost sm" data-act="bsBook">✦ Set Book</button></div>`;')
# market: pulse strip and a set filter
rep('body = `<div class="xcflt"><input class="minput" id="xcq"', 'body = `${xcPulseHTML()}<div class="xcflt"><input class="minput" id="xcq"')
rep('<button class="btn amber sm" data-act="xcFind">Search</button></div>', '<select class="minput" id="xcset" style="grid-column:1/-1"><option value="">Any set</option>${Object.keys(BSET).map(k => `<option value="${k}"${f.set === k ? " selected" : ""}>${esc(BSET[k].n)} set</option>`).join("")}${Object.keys(FS_SETS).filter(k => !BSET[k]).map(k => `<option value="${k}"${f.set === k ? " selected" : ""}>${esc(FS_SETS[k][0])} set</option>`).join("")}</select><button class="btn amber sm" data-act="xcFind">Search</button></div>')
rep('sort: (g("xcsort") || {}).value || "price_asc" }; xcLoad("market"); },', 'sort: (g("xcsort") || {}).value || "price_asc", set: (g("xcset") || {}).value || "" }; xcLoad("market"); },')
# market rows: a price-history button, the find record in provenance
rep('${(r.item.pv || []).length > 1 ? `<button class="xcpv" data-act="xcPv" data-id="${r.id}">History</button>` : ""}', '<span class="xcpvr">${(r.item.pv || []).some(h => h.k !== "orig") ? `<button class="xcpv" data-act="xcPv" data-id="${r.id}">Record</button>` : ""}<button class="xcpv" data-act="xcPh" data-id="${r.id}">Prices</button></span>${XC.phOpen === r.id ? xcPhHTML(r.cat, r.rar, r.set || r.item.set || "") : ""}')
rep('${h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` :', '${h.k === "orig" ? `First listed by ${esc(h.by || "a commander")}` : h.k === "find" ? `Found by ${esc(h.by || "a commander")} · ${esc(h.src || "")}` :')
# the pricing hint while selling gear
rep('<label>Price (₵) <input class="minput" id="xcprice"', '${S0[0] === "g" ? (() => { const it = f.inv.find(x => x.id === S0.slice(2)); return it ? `<small class="note">Recent sales of this kind:</small>${xcPhHTML("gear:" + it.s, it.t, it.set || "")}` : ""; })() : `<small class="note">Recent sales of this kind:</small>${xcPhHTML("mat", +S0.slice(-1), "")}`}<label>Price (₵) <input class="minput" id="xcprice"')
rep('xcPick: d => { XC.pick = d.v || null; XC.price = ""; XC.qty = 1; renderSheet(); },', 'xcPick: d => { XC.pick = d.v || null; XC.price = ""; XC.qty = 1; renderSheet(); const P0 = XC.pick; if (P0 && xcOn()) { if (P0[0] === "g") { const it = fsOf().inv.find(x => x.id === P0.slice(2)); if (it) xcPhLoad("gear:" + it.s, it.t, it.set || ""); } else xcPhLoad("mat", +P0.slice(-1), ""); } },')
# orders tab body and loading
rep('else if (tab === "list") { const M = XC.mine;', 'else if (tab === "orders") body = xcOrdHTML(b);\n  else if (tab === "list") { const M = XC.mine;')
rep('xcTab: d => { sheet.tab = d.v; XC.conf = null; renderSheet(); if (d.v === "market" || d.v === "list" || d.v === "hist") xcLoad(d.v); else xcLoad("none"); },',
    'xcTab: d => { sheet.tab = d.v; XC.conf = null; XC.oconf = null; renderSheet(); if (d.v === "market" || d.v === "list" || d.v === "hist" || d.v === "orders") xcLoad(d.v); else xcLoad("none"); },')
rep('tab === "list" || tab === "hist" ? window.udfXc.mine() : Promise.resolve(null)]);', 'tab === "list" || tab === "hist" ? window.udfXc.mine() : Promise.resolve(null)]); if (tab === "orders") xcOrdLoad(); if (tab === "market") bsPulse();')
# an order's delivery is a purchase
rep('toast(r.reason === "bought" ? `${it.name} is in your Flagship hold.` : `${it.name} came back from the Exchange (${r.reason}).`, r.reason === "bought" ? "win" : "info"); }',
    'toast(r.reason === "bought" ? `${it.name} is in your Flagship hold.` : r.reason === "order" ? `Buy order filled: ${it.name} is in your Flagship hold.` : `${it.name} came back from the Exchange (${r.reason}).`, r.reason === "bought" || r.reason === "order" ? "win" : "info"); }')
rep('.xcpv{all:unset;font-size:11px;color:#5ff0ff;cursor:pointer;margin-top:2px}', '.xcpv{all:unset;font-size:11px;color:#5ff0ff;cursor:pointer;margin-top:2px}.xcpvr{display:flex;gap:12px}')
open(p, "w", encoding="utf-8").write(s); print("ok v1114")
