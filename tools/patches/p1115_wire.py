"""v1115 BOSS SETS, part 2 (owner: "Yes please build them all, I'll audit").
* Set names and flavour, DRAFTS for the owner's audit: drawn only from each boss's existing description. Only the owner's account sees them
  (in the Set Book, marked as drafts); every other commander keeps the boss-name placeholders until the owner approves.
* The 6-piece stage: 6 worn pieces of a boss set add motes circling the flagship (map, battle and the Flagship hero).
* Chase looks: 4 or more worn pieces of one boss set at Exotic or better add a teal shimmer ring; 4 or more at Celestial, a gold one.
  Look codes gain flags (m, x, c) after the stage digit; other commanders see them.
* Nemesis: a boss set fights hardest against its own boss. 6 worn pieces give +5% attack and shields against that boss (and its Conduits or
  Elementals), all 8 give +10%. PvE only (world bosses and the Omega Cube).
* The Workshop (Set Book tab): Salvage unequipped, unlocked gear into materials (and boss set pieces into that set's Echoes too); Ascend three
  pieces of one set at one rarity into one of the next rarity (up to Exotic; Celestial comes only from the bosses), for resources; Attune a
  set's Echoes into a missing piece of your choice (Rare for 30, Epic for 80). Every action asks to confirm first.
* The trading floor: a slow, code-built scene at the top of the Exchange (a station ring turning, ticker rings carrying the day's top sales
  and the galaxy's finds, freighters docking); lighter on low-end devices; still when reduced motion is asked for.
GAME_V 1115."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1115;", s); assert k == 1

# look codes with flags: m (6 worn), x (4+ Exotic), c (4+ Celestial)
rep('function lookFromCode(c) { const m = /^([a-z]+)([123])$/.exec(String(c || ""));', 'function lookFromCode(c) { const m = /^([a-z]+)([123])([mxc]{0,3})$/.exec(String(c || ""));')
rep('return { s: m[1], t: +m[2], col: h, hex, rgba: `rgba(${h >> 16},${h >> 8 & 255},${h & 255},1)`, sig, nm }; }', 'return { s: m[1], t: +m[2], col: h, hex, rgba: `rgba(${h >> 16},${h >> 8 & 255},${h & 255},1)`, sig, nm, m: m[3].includes("m"), x: m[3].includes("x") || m[3].includes("c"), c: m[3].includes("c") }; }')
rep('const fsLookCode = l => l ? l.s + l.t : "";', 'const fsLookCode = l => l ? l.s + l.t + (l.fl || "") : "";')
rep('if (S && S.vpLook != null && (!best || best.t < 3))', 'if (best && BSET[best.s]) best.fl = bsLookFl(f, best); /* v1115 */ if (S && S.vpLook != null && (!best || best.t < 3))')
# the map: motes and shimmer round the flagship
rep('if (fl1 && look && look.t >= 2) pts.push([s, 0, 0, 0, (G1.len || 1) * (look.t >= 3 ? 1.2 : .9), .32, fc, 1]); }', 'if (fl1 && look && look.t >= 2) pts.push([s, 0, 0, 0, (G1.len || 1) * (look.t >= 3 ? 1.2 : .9), .32, fc, 1]); if (fl1 && look && (look.m || look.x)) try { bsLookMap(pts, s, G1, look); } catch (e) {} }')
# battle
rep('ctx.drawImage(glowSprite(e.rgba), x - L0 * 1.6, y - L0 * .8, L0 * 3.2, L0 * 1.6); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; }',
    'ctx.drawImage(glowSprite(e.rgba), x - L0 * 1.6, y - L0 * .8, L0 * 3.2, L0 * 1.6); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; }\n    if (e.look && (e.look.m || e.look.x) && !lo) try { bsLookBat(ctx, e.look, x, y, L0, d, t, fade); } catch (er) {} /* v1115 */')
# the Flagship hero
rep('if (L.t >= 3) { const ph = (s % 6) / 6', 'try { bsLookHero(x, L, cx, cy, R, s); } catch (e) {} /* v1115 */\n  if (L.t >= 3) { const ph = (s % 6) / 6')
# Nemesis in the boss fights
rep('stacksOf(f.n, techEl(BOSS_EL[key]), G.me)', 'stacksOf(f.n, bsNem(techEl(BOSS_EL[key]), key), G.me)')
rep('omFightRise(() => stacksOf(f.n, techOf(null), G.me)', 'omFightRise(() => stacksOf(f.n, bsNem(techOf(null), "omega"), G.me)')

# ---- the Set Book: drafts, echoes, workshop tab, previews with the new stages ----
rep('function shSets() { const f = fsOf(), worn = fsSetCounts(fsEquipped(f)), foc = sheet.k;', 'function shSets() { if (sheet.tab === "ws") return shSetsWs(); const f = fsOf(), worn = fsSetCounts(fsEquipped(f)), foc = sheet.k;')
rep('Missing a piece? The Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>`;',
    'Missing a piece? The Exchange.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${bsTabs("book")}`;')
rep('<p class="bssrc">Found in fights with', '${bsDraftHTML(k)}<p class="bssrc">Found in fights with')
rep('<small>${n}/8 found · ${w}/8 worn</small></div>', '<small>${n}/8 found · ${w}/8 worn${bsEcho(k) ? ` · ${bsEcho(k)} Echoes` : ""}</small></div>')
rep('${t === 8 ? ` · ${esc(FS_LOOK[k][2])}` : t === 4 ? " · aura" : t === 2 ? " · glow" : ""}', '${t === 8 ? ` · ${esc(FS_LOOK[k][2])} · Nemesis +10%` : t === 6 ? " · motes · Nemesis +5%" : t === 4 ? " · aura" : t === 2 ? " · glow" : ""}')
rep('<button class="btn ghost sm" data-act="bsPrev" data-k="${k}">Preview look</button></div></div>`; };',
    '<button class="btn ghost sm" data-act="bsPrev" data-k="${k}" data-v="3m">Preview look</button><button class="btn ghost sm" data-act="bsPrev" data-k="${k}" data-v="3mc">Preview Celestial</button></div></div>`; };')
rep("bsPrev: d => { openSheet({ type: \"flagship\", tab: \"over\" }); setTimeout(() => { try { ACT.fsLkPrev({ k: d.k + \"3\" }); } catch (e) {} }, 60); },",
    "bsPrev: d => { openSheet({ type: \"flagship\", tab: \"over\" }); setTimeout(() => { try { ACT.fsLkPrev({ k: d.k + (d.v || \"3m\") }); } catch (e) {} }, 60); },")

BS2 = r'''
/* ---------- v1115 boss sets, part 2 ---------- */
/* DRAFT names and flavour for the owner's audit, from each boss's own description; shown only to the owner until approved */
const BSET_DRAFT = { bovl: ["Conduit Bastion", "Plating cut from a walking pyramid that only falls once its four conduits do."], bdev: ["Worldeater", "Taken from a hunger that never stops moving."],
  bwar: ["Caged Void", "Rings and horned crescents that once held a void core in the deep layers."], bbrd: ["Hivemother", "Grown from the queen of the Hive, still faintly green with her infection."],
  btyr: ["Plunderer's Iron", "Stolen hulls, patched together again, from a dreadnought that sailed hideout to hideout."], bwym: ["Glass Horizon", "Glass rings with starlight inside, from the serpent coiled round the black hole."],
  bcol: ["Shardbound", "Crystal from a golem that shields itself with its own fragments."], blev: ["Black Scale", "Black scale and living fire from the serpent beyond the Rim, older than the Wyrm."],
  bkrk: ["Eightfold Deep", "Armour from the eight violet-lit arms of the titan of the deep layers."], bpen: ["Five Seals", "Rune-bound plate from the titan the five Elementals became."],
  bomg: ["Assimilator", "Salvage from the Omega Cube's swarm and assimilation."] };
const bsOwner = () => { try { return !!(G.owner || (G.me && OWNER_IDS.includes(G.me))); } catch (e) { return false; } };
function bsDraftHTML(k) { if (!bsOwner() || !BSET_DRAFT[k]) return ""; const [n, fl] = BSET_DRAFT[k]; return `<div class="bsdraft"><small>Draft for your approval · only you see this</small><b>${esc(n)} set</b><i>${esc(fl)}</i></div>`; }
/* looks: the flags and their drawing */
function bsLookFl(f, best) { const eq = fsEquipped(f).filter(x => x.set === best.s); return (best.n >= 6 ? "m" : "") + (eq.filter(x => x.t >= 8).length >= 4 ? "c" : eq.filter(x => x.t >= 7).length >= 4 ? "x" : ""); }
function bsLookMap(pts, s, G1, look) { const len = G1.len || 1, wid = G1.wid || len * .5, ph = (s.i || 0) * 1.3, add = (mv, c) => pts.push([s, 0, 0, 0, 0, 0, c, 1, mv]);
  if (look.m) { const c = new TH.Color(look.col); for (let k = 0; k < 6; k++) add(t => { const a = t * .00028 + k / 6 * TAU + ph; return [Math.cos(a) * len * .62, Math.sin(t * .0005 + k) * wid * .1, Math.sin(a) * len * .62, len * .08, .7 + .3 * Math.sin(t * .0016 + k)]; }, c); }
  if (look.x) { const c = new TH.Color(look.c ? 0xffe9a8 : 0x3ff2d6); for (let k = 0; k < 10; k++) add(t => { const a = -t * .00018 + k / 10 * TAU; return [Math.cos(a) * len * .8, wid * .06, Math.sin(a) * len * .8, len * (k % 2 ? .05 : .075), .35 + .35 * Math.max(0, Math.sin(t * .0011 + k * .9))]; }, c); } }
function bsLookBat(ctx, lk, x, y, L0, d, t, fade) { ctx.save(); ctx.globalCompositeOperation = "lighter";
  if (lk.m) for (let k = 0; k < 6; k++) { const a = t * .0007 + k / 6 * TAU, px = x + Math.cos(a) * L0 * 1.05, py = y + Math.sin(a) * L0 * .46, z = L0 * (.12 + .04 * Math.sin(t * .002 + k)); ctx.globalAlpha = (.55 + .35 * Math.sin(a)) * fade; ctx.drawImage(glowSprite(lk.rgba), px - z, py - z, z * 2, z * 2); }
  if (lk.x) { const col = lk.c ? "rgba(255,233,168,1)" : "rgba(63,242,214,1)", sh = .5 + .5 * Math.sin(t * .0014); ctx.strokeStyle = col; ctx.lineWidth = 1.6 * d; ctx.setLineDash([L0 * .18, L0 * .12]); ctx.lineDashOffset = -t * .02;
    ctx.globalAlpha = (.35 + .35 * sh) * fade; ctx.beginPath(); ctx.ellipse(x, y, L0 * 1.3, L0 * .58, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = (.12 + .1 * sh) * fade; ctx.drawImage(glowSprite(col), x - L0 * 1.5, y - L0 * .7, L0 * 3, L0 * 1.4); }
  ctx.restore(); }
function bsLookHero(x, L, cx, cy, R, s) { if (L.m) for (let k = 0; k < 6; k++) { const a = s * .45 + k / 6 * TAU, px = cx + Math.cos(a) * R * .95, py = cy + Math.sin(a) * R * .3, f = .5 + .5 * Math.sin(a), z = 6 + 5 * f; x.globalAlpha = .4 + .5 * f; x.drawImage(glowSprite(L.rgba), px - z, py - z, z * 2, z * 2); }
  if (L.x) { const col = L.c ? "rgba(255,233,168,1)" : "rgba(63,242,214,1)", sh = .5 + .5 * Math.sin(s * 1.3); x.save(); x.strokeStyle = col; x.lineWidth = 2; x.setLineDash([14, 9]); x.lineDashOffset = -s * 18; x.globalAlpha = .35 + .4 * sh; x.beginPath(); x.ellipse(cx, cy, R * 1.05, R * .36, 0, 0, TAU); x.stroke(); x.restore(); } }
/* Nemesis: the set fights hardest against its own boss */
function bsNem(t, key) { try { const set = BSRC[key]; if (!set || !fsOn()) return t; const w = fsSetCounts(fsEquipped(fsOf()))[set] || 0, b = w >= 8 ? 1 : w >= 6 ? .5 : 0; return b ? Object.assign({}, t, { weapons: (t.weapons || 0) + b, shields: (t.shields || 0) + b }) : t; } catch (e) { return t; } }
/* Echoes and the Workshop */
const bsEcho = k => (S && S.bse && S.bse[k]) | 0;
const BS_SALV = { weapon: "alloy", shield: "crystal", armor: "alloy", reactor: "void", bridge: "circuit", engine: "circuit", computer: "circuit", artifact: "void" };
const bsAscCost = t => ({ m: 20000 * t, c: 15000 * t, g: 5000 * t });
const BS_ATT = [[3, 30], [4, 80]];
function bsTabs(on) { return `<div class="segc xctabs">${[["book", "Sets"], ["ws", "Workshop"]].map(([k, n]) => `<button class="${on === k ? "on" : ""}" data-act="bsTab" data-v="${k}">${n}</button>`).join("")}</div>`; }
const bsFree = f => (f.inv || []).filter(it => !Object.values(f.eq || {}).includes(it.id) && !it.lk);
function shSetsWs() { const f = fsOf(), free = bsFree(f), C = sheet.wc;
  const head = `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:#ffd27a">The Set Book</div><h2>Workshop</h2><p class="note">Salvage what you don't need, ascend three matching pieces into one rarer, or attune a set's Echoes into the piece you're missing. Equipped, locked and Vault gear is never touched.</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${bsTabs("ws")}`;
  const conf = (kind, id, label) => C && C.kind === kind && C.id === id ? `<button class="btn amber sm" data-act="bsWsGo">${label}</button><button class="btn ghost sm" data-act="bsWsConf" data-v="">Cancel</button>` : null;
  const salv = free.map(it => { const mt = Math.min(6, it.t), n = 2 + it.t, m = BS_SALV[it.s] || "alloy", ec = BSET[it.set] ? it.t * 2 : 0;
    return xcCard(xcItemOf(it), `<small>Gives ${FS_TIER[mt][0]} ${FS_MATS[m][0]} ×${n}${ec ? ` and ${ec} ${esc(BSET[it.set].n)} Echoes` : ""}</small>`) + `<div class="xcbuy">${conf("salv", it.id, "Confirm salvage") || `<button class="btn ghost sm" data-act="bsWsConf" data-v="salv" data-id="${it.id}">Salvage</button>`}</div>`; }).join("");
  const grp = {}; for (const it of free) if (BSET[it.set] && it.t <= 6) (grp[it.set + ":" + it.t] = grp[it.set + ":" + it.t] || []).push(it);
  const asc = Object.entries(grp).filter(([, L]) => L.length >= 3).map(([g, L]) => { const [set, t] = g.split(":"), T = +t, cost = bsAscCost(T);
    return `<div class="bswsr" style="--rc:${FS_TIER[T + 1][1]}"><b>${esc(BSET[set].n)} · three ${FS_TIER[T][0]} → one <span style="color:${FS_TIER[T + 1][1]}">${FS_TIER[T + 1][0]}</span></b><small>Keeps the slot you choose · costs ${fmt(cost.m)} metal, ${fmt(cost.c)} crystal, ${fmt(cost.g)} gas</small>
      <div class="bsact">${L.slice(0, 8).map(it => conf("asc", it.id, `Confirm · keep ${FS_SLOT[it.s][1]}`) || `<button class="btn ghost sm" data-act="bsWsConf" data-v="asc" data-id="${it.id}" ${can(cost) ? "" : "disabled"}>Keep ${esc(FS_SLOT[it.s][1])}</button>`).join("")}</div></div>`; }).join("");
  const att = Object.keys(BSET).filter(k => bsEcho(k) >= BS_ATT[0][1]).map(k => { const by = bsOwned(k), miss = FS_SLOTS.filter(([sl]) => !by[sl]);
    return `<div class="bswsr" style="--rc:${BSET[k].col}"><b>${esc(BSET[k].n)} · ${bsEcho(k)} Echoes</b><small>${miss.length ? "Attune a missing piece:" : "You have every piece of this set."}</small><div class="bsact">${miss.map(([sl, nm]) => BS_ATT.filter(([, c]) => bsEcho(k) >= c).map(([t, c]) => conf("att", `${k}:${sl}:${t}`, `Confirm · ${c} Echoes`) || `<button class="btn ghost sm" data-act="bsWsConf" data-v="att" data-id="${k}:${sl}:${t}">${esc(nm)} · ${FS_TIER[t][0]} (${c})</button>`).join("")).join("")}</div></div>`; }).join("");
  return head + `<h2 class="sec">Ascend</h2>${asc || '<p class="note">Three unequipped pieces of the same boss set at the same rarity (up to Mythic) can become one of the next rarity. Celestial comes only from the bosses themselves.</p>'}
    <h2 class="sec">Attune</h2>${att || `<p class="note">Salvaged boss set pieces leave Echoes of their set. ${BS_ATT[0][1]} Echoes attune a Rare piece of a slot you're missing, ${BS_ATT[1][1]} an Epic one.</p>`}
    <h2 class="sec">Salvage</h2><div class="xclist">${salv || '<p class="note">Nothing to salvage: equipped, locked and Vault gear stays safe.</p>'}</div>`; }
function bsWsDo() { const f = fsOf(), C = sheet.wc; if (!C) return; sheet.wc = null; S.bse = S.bse && typeof S.bse === "object" ? S.bse : {};
  if (C.kind === "salv") { const it = bsFree(f).find(x => x.id === C.id); if (!it) return; const mt = Math.min(6, it.t), n = 2 + it.t, m = BS_SALV[it.s] || "alloy", k = fsMatKey(m, mt); f.inv = f.inv.filter(x => x !== it); f.mats[k] = (f.mats[k] || 0) + n;
    if (BSET[it.set]) S.bse[it.set] = (S.bse[it.set] || 0) + it.t * 2; toast(`Salvaged: ${FS_TIER[mt][0]} ${FS_MATS[m][0]} ×${n}${BSET[it.set] ? ` and ${it.t * 2} ${BSET[it.set].n} Echoes` : ""}.`, "win"); }
  else if (C.kind === "asc") { const keep = bsFree(f).find(x => x.id === C.id); if (!keep || !BSET[keep.set] || keep.t > 6) return; const others = bsFree(f).filter(x => x !== keep && x.set === keep.set && x.t === keep.t).slice(0, 2); if (others.length < 2) return;
    const cost = bsAscCost(keep.t); if (!pay(cost)) return toast("Not enough resources to ascend.", "warn"); const used = [keep, ...others]; f.inv = f.inv.filter(x => !used.includes(x));
    const it = { id: "fq" + (f.seq++), s: keep.s, t: keep.t + 1, set: keep.set, f: keep.f, lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src: "the Workshop (ascended)" }] }; f.inv.push(it);
    (G.bsq = G.bsq || []).push({ it, src: "the Workshop" }); setTimeout(bsNext, 400); }
  else if (C.kind === "att") { const [k, sl, t0] = String(C.id).split(":"), t = +t0, c = (BS_ATT.find(x => x[0] === t) || [])[1]; if (!BSET[k] || !FS_SLOT[sl] || !c || bsEcho(k) < c || bsOwned(k)[sl]) return;
    S.bse[k] -= c; const it = { id: "fq" + (f.seq++), s: sl, t, set: k, f: FS_FAC[S.faction] ? S.faction : "terran", lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src: "the Workshop (attuned)" }] }; f.inv.push(it);
    (G.bsq = G.bsq || []).push({ it, src: "the Workshop" }); setTimeout(bsNext, 400); }
  fsBump(); dirty(); flush(); renderSheet(); }
/* the trading floor: a slow, code-built scene above the Exchange */
function xcFloorFrame(cv, t) { const W = cv.clientWidth | 0, H = cv.clientHeight | 0; if (!W || !H) return; const dpr = Math.min(2, window.devicePixelRatio || 1); if (cv.width !== (W * dpr | 0) || cv.height !== (H * dpr | 0)) { cv.width = W * dpr | 0; cv.height = H * dpr | 0; }
  const x = cv.getContext("2d"), s = t * .001, low = evxLow(); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#06101e"); bg.addColorStop(.55, "#0b1430"); bg.addColorStop(1, "#140a26"); x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = "lighter"; x.globalAlpha = .35; x.drawImage(glowSprite("rgba(95,240,255,1)"), W * .05, -H * .4, W * .6, H * 1.4); x.globalAlpha = .25; x.drawImage(glowSprite("rgba(170,110,255,1)"), W * .5, -H * .2, W * .55, H * 1.3);
  x.globalAlpha = .7; for (let i = 0; i < (low ? 24 : 48); i++) { const sx = (i * 97.3) % W, sy = (i * 41.7) % H, tw = .4 + .6 * Math.abs(Math.sin(s * .6 + i)); x.fillStyle = `rgba(220,235,255,${(.25 + .5 * tw).toFixed(2)})`; x.fillRect(sx, sy, 1.2, 1.2); }
  const cx = W * .5, cy = H * .58, R = Math.min(W * .3, H * 1.1); x.globalCompositeOperation = "source-over";
  /* the station ring and its hub */
  x.strokeStyle = "rgba(95,240,255,.55)"; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, R, R * .26, 0, 0, TAU); x.stroke();
  for (let k = 0; k < 16; k++) { const a = s * .08 + k / 16 * TAU, px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R * .26, on = (k + Math.floor(s * .8)) % 5 === 0; x.fillStyle = on ? "rgba(255,210,122,.95)" : "rgba(95,240,255,.6)"; x.fillRect(px - 2, py - 1.2, 4, 2.4); }
  x.fillStyle = "#0e1a2e"; x.strokeStyle = "rgba(95,240,255,.7)"; x.beginPath(); x.ellipse(cx, cy, R * .18, R * .08, 0, 0, TAU); x.fill(); x.stroke(); x.globalCompositeOperation = "lighter"; x.globalAlpha = .5 + .2 * Math.sin(s * .9); x.drawImage(glowSprite("rgba(95,240,255,1)"), cx - R * .3, cy - R * .14, R * .6, R * .28); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1;
  /* the ticker ring: the day's top sales and the galaxy's finds, drifting round */
  const P = XC.pulse, items = []; if (P) { for (const y of (P.top || []).slice(0, 3)) items.push([`${y.name} · ₵${fmt(y.price)}`, xcTier(y.rar)[1]]); for (const y of (P.feed || []).slice(0, 3)) items.push([`✦ ${y.txt}`, xcTier(y.rar || 7)[1]]); } if (!items.length) items.push(["The Void Exchange · open", "#5ff0ff"]);
  x.font = "600 10.5px system-ui,sans-serif"; x.textBaseline = "middle"; const band = cy - R * .48, gap = 34; let tw = 0; const ws = items.map(([tx]) => x.measureText(tx).width); tw = ws.reduce((a, b) => a + b + gap, 0); let off = -((s * 22) % tw);
  x.fillStyle = "rgba(95,240,255,.08)"; x.fillRect(0, band - 9, W, 18); x.strokeStyle = "rgba(95,240,255,.25)"; x.lineWidth = 1; x.beginPath(); x.moveTo(0, band - 9); x.lineTo(W, band - 9); x.moveTo(0, band + 9); x.lineTo(W, band + 9); x.stroke();
  for (let rep = 0; rep < 3 && off < W; rep++) for (let i = 0; i < items.length; i++) { if (off > W) break; if (off + ws[i] > 0) { x.fillStyle = items[i][1]; x.fillText(items[i][0], off, band); } off += ws[i] + gap; }
  /* freighters docking: slow arcs into the ring */
  for (let k = 0, nS = low ? 2 : 4; k < nS; k++) { const per = 14 + k * 3.5, ph = ((s + k * 5.3) % per) / per, e = ph * ph * (3 - 2 * ph), side = k % 2 ? 1 : -1, sx = cx + side * (W * .62), sy = H * (.18 + .18 * k % .5), ex = cx + side * R * .96, ey = cy, mx = (sx + ex) / 2, my = Math.min(sy, ey) - H * .12;
    const px = (1 - e) * (1 - e) * sx + 2 * (1 - e) * e * mx + e * e * ex, py = (1 - e) * (1 - e) * sy + 2 * (1 - e) * e * my + e * e * ey, dx = 2 * (1 - e) * (mx - sx) + 2 * e * (ex - mx), dy = 2 * (1 - e) * (my - sy) + 2 * e * (ey - my), a = Math.atan2(dy, dx), fa = Math.min(1, ph * 6, (1 - ph) * 8);
    x.save(); x.translate(px, py); x.rotate(a); x.globalAlpha = fa; x.fillStyle = "#cfe6ff"; x.beginPath(); x.moveTo(7, 0); x.lineTo(-5, -3.2); x.lineTo(-3, 0); x.lineTo(-5, 3.2); x.closePath(); x.fill();
    x.globalCompositeOperation = "lighter"; x.globalAlpha = fa * .8; x.drawImage(glowSprite("rgba(95,240,255,1)"), -14, -5, 10, 10); x.restore(); } }
function xcFloorLoop() { const cv = document.getElementById("xcfloor"); if (!cv) { G.xcFl = 0; return; } const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; xcFloorFrame(cv, reduce ? 4000 : performance.now());
  if (reduce) { G.xcFl = 0; return; } const lo = evxLow(); setTimeout(() => requestAnimationFrame(xcFloorLoop), lo ? 50 : 0); }
function xcFloorStart() { if (G.xcFl) return; G.xcFl = 1; requestAnimationFrame(xcFloorLoop); }
setInterval(() => { try { if (document.getElementById("xcfloor")) xcFloorStart(); } catch (e) {} }, 700);
setTimeout(() => Object.assign(ACT, {
  bsTab: d => { sheet.tab = d.v; sheet.wc = null; renderSheet(); },
  bsWsConf: d => { sheet.wc = d.v ? { kind: d.v, id: d.id } : null; renderSheet(); },
  bsWsGo: () => bsWsDo() }), 0);
document.head.insertAdjacentHTML("beforeend", `<style>
.bsdraft{margin:4px 0 6px;padding:6px 8px;border-radius:10px;border:1px dashed color-mix(in srgb,var(--sc) 70%,transparent);background:rgba(0,0,0,.25)}.bsdraft small{display:block;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#ffd27a}.bsdraft b{display:block;font-size:14px;color:var(--sc)}.bsdraft i{display:block;font-size:11.5px;color:#c9d6e8}
.bswsr{margin:6px 0;padding:8px 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--rc) 50%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--rc) 12%,transparent),rgba(8,12,22,.85))}.bswsr b{display:block;font-size:13px}.bswsr small{display:block;font-size:11px;color:#9fb0c8;margin:2px 0 6px}
#xcfloor{display:block;width:100%;height:110px;border-radius:14px;margin:6px 0 8px;border:1px solid rgba(95,240,255,.25);box-shadow:0 0 22px rgba(95,240,255,.12) inset}
</style>`);
'''
rep("function shEvents(inline) {", BS2.lstrip("\n") + "function shEvents(inline) {")
# the trading floor above the balance
rep('<button class="x" data-act="close" aria-label="Close">✕</button></div>\n    <div class="xcbal">', '<button class="x" data-act="close" aria-label="Close">✕</button></div>\n    <canvas id="xcfloor" aria-hidden="true"></canvas><div class="xcbal">')
open(p, "w", encoding="utf-8").write(s); print("ok v1115")
