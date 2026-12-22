/* v1284 EVERY MONSTER HAS ITS OWN LOOT SET (owner: "How can we make the loot system better like pocket legends and drop rates more
   like pocket legends, we should have loot unique to our game. More loot sets like pocket legends" ... "Build it all, each monster
   should have their own loot set").
   65 new 8-piece flagship gear sets join the 11 world-boss sets: one for each hunt creature, each Titan (with its forms and parts), each
   named season boss (Mimic, Carcinid, Continuum, Hollow Choir, Anima, Aetherion), one for each season's patrols and sites, the Titan
   escapees, pirates and the Collective's Cubes. A set is named after the monster it comes from (no new lore), has its colour, its
   signature weapon, 2/4/6/8 bonuses and its look, and is found only by beating that monster. The server rolls every find
   (inv_mset, inv_mch, inv_tier).
   Drop rates like Pocket Legends: a hunt finds a piece 5% of the time (12% elite), a Titan 22% (its parts 6%), a season boss kill 25%
   (5% for damage only), patrols, sites, pirates and Cubes 3%; misses build resonance (+0.5% a miss, up to +5%; world-boss sets keep +3%). Pieces are rarer: on a kill
   Celestial 0.2%, Exotic 1%, Mythic 3.8%, Legendary 13%, Epic 32% (world bosses too; they were 1.2/4.8/14/30%). Hunt, patrol, pirate and
   Cube sets stop at Mythic. The daily cap of finds rises from 6 to 10. The hot set still rotates through the 11 world-boss sets. */
/* [key, name, colour, kind, sources, primary, secondary, third, signature]. kind: h hunt creature, t Titan, s season boss, f patrols/sites/raiders */
const MS_DEF = [
  ["hshark", "Space Shark", "#7fd4ff", "h", ["swhale"], "atk", "spd", "hul", "lance"], ["hlevi", "Space Leviathan", "#ff8a4a", "h", ["slevi"], "hul", "atk", "boss", "missiles"],
  ["hsquid", "Space Squid", "#d58cff", "h", ["ssquid"], "shd", "spd", "atk", "pulse"], ["hmanta", "Void Manta", "#7af4ff", "h", ["vmanta"], "spd", "gath", "shd", "lance"],
  ["hwasp", "Starhive Wasp", "#ffb02a", "h", ["swasp"], "atk", "cargo", "spd", "missiles"], ["htort", "Crystal Tortoise", "#a98cff", "h", ["ctort"], "shd", "hul", "gath", "pulse"],
  ["hspider", "Gravity Spider", "#c87aff", "h", ["gspider"], "atk", "shd", "fuel", "lance"], ["hmoth", "Solar Moth", "#ffc45a", "h", ["smoth"], "prod", "spd", "shd", "pulse"],
  ["hram", "Comet Ram", "#8cd2ff", "h", ["cram"], "hul", "atk", "spd", "missiles"], ["hkegg", "Kraken Egg Clutch", "#b07aff", "h", ["kegg"], "gath", "cargo", "hul", "pulse"],
  ["hghost", "Ghost Whale", "#9ff8ff", "h", ["gwhale"], "shd", "cargo", "spd", "lance"], ["hrock", "Rock Eater", "#ff9a4a", "h", ["reat"], "gath", "prod", "hul", "missiles"],
  ["hserp", "Celestial Serpent", "#ffd36b", "h", ["cserp"], "atk", "boss", "shd", "lance"], ["hsent", "Petrified Sentinel", "#6affb8", "h", ["sent"], "hul", "shd", "bld", "pulse"],
  ["tsol", "Solarion", "#ffb04a", "t", ["pn_sol", "pnc_sol"], "boss", "atk", "shd", "lance"], ["tves", "Vespera", "#b88cff", "t", ["pn_ves", "pnc_ves"], "shd", "boss", "atk", "pulse"],
  ["tnex", "Nexaris", "#6aff8a", "t", ["pn_nex", "pnc_nex"], "hul", "boss", "prod", "missiles"], ["txer", "Xerathis", "#d58cff", "t", ["pn_xer", "pnc_xer"], "atk", "shd", "boss", "pulse"],
  ["taur", "Aurelion", "#9fd4ff", "t", ["pn_aur", "pnc_aur", "pn_aurs"], "shd", "hul", "boss", "lance"], ["tshv", "Shivara", "#cfe6ff", "t", ["pn_shv", "pnc_shv", "pn_shvf", "pnc_shvf"], "boss", "shd", "rsch", "pulse"],
  ["tqtz", "Quetzalcoatl", "#6ae8ff", "t", ["pn_qtz", "pnc_qtz", "pn_qtzf"], "atk", "spd", "boss", "lance"], ["ttha", "Thalassor", "#7ad8ff", "t", ["pn_tha", "pnc_tha"], "shd", "prod", "boss", "pulse"],
  ["tifx", "Ifryx", "#ff6a3a", "t", ["pn_ifx", "pnc_ifx", "pn_ifxf", "pnc_ifxf"], "atk", "boss", "hul", "missiles"], ["tniv", "Nivalor", "#9fe6ff", "t", ["pn_niv", "pnc_niv", "pn_niva", "pnc_niva"], "shd", "hul", "boss", "pulse"],
  ["tvor", "Vorakh", "#ffc83a", "t", ["pn_vor", "pnc_vor", "pn_vora", "pnc_vora"], "hul", "atk", "bld", "missiles"], ["tcq", "Cube Queen", "#ffc864", "t", ["pn_cq", "pnc_cq", "pn_cqf"], "boss", "atk", "shd", "lance"],
  ["tesc", "Titan Escapee", "#ffd27a", "f", ["pnflare", "pnwisp", "pnray", "pnroot", "pnspore", "pnshard", "pnsent", "pnspire", "pnward", "pnember", "pnplume", "pntide", "pnrime", "pndrone"], "atk", "spd", "shd", "pulse"],
  ["mhive", "Mimic Hive", "#5fd8ff", "s", ["mimic", "gwmim"], "hul", "shd", "boss", "missiles"], ["malpha", "Alpha Sovereign", "#b48cff", "s", ["alpha1", "alpha2", "alpha3", "alpha4"], "boss", "atk", "shd", "lance"],
  ["mnexus", "Neural Nexus", "#7ff0ff", "s", ["nexus"], "rsch", "shd", "boss", "pulse"], ["momega", "First Mimic", "#bff6ff", "s", ["omega"], "atk", "boss", "hul", "lance"],
  ["cmarsh", "Red Claw Marshal", "#ff5a5a", "s", ["crcmar"], "atk", "hul", "boss", "missiles"], ["cmatron", "Pearl Matron", "#e8fbff", "s", ["crcmat"], "shd", "prod", "boss", "pulse"],
  ["ctyrant", "Reef Tyrant", "#ff9a7a", "s", ["crctyr"], "hul", "atk", "boss", "missiles"], ["coracle", "Trench Oracle", "#b48cff", "s", ["crcora"], "rsch", "shd", "boss", "pulse"],
  ["ckorvax", "Korvax", "#ffc870", "s", ["crckor"], "atk", "boss", "spd", "lance"], ["cbehem", "Trench Behemoth", "#7ff8e4", "s", ["crcbeh"], "hul", "shd", "boss", "missiles"],
  ["ckbreak", "Krakenbreaker", "#d070ff", "s", ["crckbr"], "atk", "boss", "hul", "lance"], ["cpale", "Pale Sovereign", "#dff4ff", "s", ["crcpal"], "shd", "boss", "atk", "pulse"],
  ["ccrown", "Abyssal Crown", "#ffd07a", "s", ["crccrown"], "boss", "atk", "hul", "lance"], ["ctide", "Abyssal Carcinid", "#5fe0e8", "f", ["carcinid", "crcpat", "catlantis", "gwcrc"], "gath", "hul", "atk", "missiles"],
  ["nark", "Resurrection Ark", "#ff2236", "s", ["cnarkm"], "hul", "boss", "shd", "missiles"], ["ncmd", "Continuum Commander", "#ff6a7a", "s", ["cncmd"], "atk", "spd", "boss", "lance"],
  ["neterm", "Eternal Commander", "#ff1830", "s", ["cneterm"], "boss", "atk", "shd", "lance"], ["nprime", "Prime Ark", "#ff4a5a", "s", ["cnprimem"], "hul", "boss", "atk", "missiles"],
  ["ncont", "Continuum", "#ff5a66", "f", ["cnpat", "cnplat", "cnrelay", "gwcnt"], "bld", "atk", "hul", "pulse"],
  ["qcantor", "Pale Cantor", "#f4ead0", "s", ["hccantor"], "shd", "rsch", "boss", "pulse"], ["qeater", "Star Eater", "#ffd27a", "s", ["hceater"], "atk", "boss", "prod", "lance"],
  ["qark", "Oblivion Ark", "#e8d49a", "s", ["hcark"], "hul", "boss", "shd", "missiles"], ["qfirst", "First Silence", "#fff8e8", "s", ["hcfs"], "boss", "shd", "rsch", "pulse"],
  ["qgate", "Eclipse Gate", "#b89aff", "s", ["hcgate"], "shd", "boss", "spd", "pulse"], ["qsov", "Choir Sovereign", "#fff2c8", "s", ["hcsov"], "boss", "atk", "shd", "lance"],
  ["qchoir", "Hollow Choir", "#e8d49a", "f", ["hcfrag", "hcpat", "hcanom", "hcspire", "hcanc", "hcharv", "hcconv", "gwhc"], "rsch", "gath", "shd", "pulse"],
  ["aanima", "Anima", "#ffd47a", "s", ["anupx", "aninfx", "anultc", "anprison", "ancrown", "anheart", "anarmor", "ancont", "andcore", "ancondt", "anganc", "anfrac", "ansent", "anport", "ananc", "anobs"], "boss", "shd", "atk", "lance"],
  ["awyrm", "Eternity Wyrm", "#9fd4ff", "s", ["anwyrm"], "atk", "spd", "boss", "lance"], ["aexec", "Celestial Executioner", "#e8c26a", "s", ["anexec"], "atk", "boss", "hul", "missiles"],
  ["acond", "Condemned", "#b8c8ff", "s", ["ancond", "ancfrig", "ancdest", "anccrui", "anccarr", "ancdrea"], "hul", "atk", "shd", "missiles"],
  ["ecolos", "Dominion Colossus", "#ff4a5a", "s", ["aetColm", "aetDfl"], "hul", "boss", "atk", "missiles"], ["etyrant", "Primordial Tyrant", "#ff8a4a", "s", ["aetCrab"], "atk", "hul", "boss", "lance"],
  ["eintel", "Sleeping Intelligence", "#d0404a", "s", ["aetInt"], "rsch", "boss", "shd", "pulse"], ["epred", "Expanse Predator", "#ff9a6a", "h", ["aetBeast"], "atk", "spd", "gath", "lance"],
  ["eswarm", "Assembler Swarm", "#5fe8d0", "h", ["aetSwarm"], "bld", "atk", "spd", "missiles"],
  ["eaeth", "Aetherion", "#5fe8d0", "f", ["aetPat", "aetAnc", "aetFort", "aetRel", "aetField", "aetPyl", "aetNex", "aetStat", "aetPlat", "aetAnom", "aetDep", "aetGrow", "aetSpire", "aetEcho", "aetRuin", "aetYard", "aetLab", "aetArc", "aetCity", "aetGrave", "aetShell", "aetBio"], "gath", "rsch", "prod", "pulse"],
  ["xpirate", "Pirate", "#ff7a5a", "f", ["#pirate"], "atk", "cargo", "spd", "missiles"], ["xcube", "Collective", "#5ff0ff", "f", ["#cube"], "shd", "hul", "rsch", "pulse"]];
/* the same monster under another set already: the Carcinid season's Kraken is the world boss's */
const MS_ALIAS = { wkraken: "bkrk" };
const MS_KIND = {}; const BS_HOT11 = Object.keys(BSET);
for (const [k, n, col, kind, src, p, q, r, sig] of MS_DEF) { MS_KIND[k] = kind; const big = kind === "t" || kind === "s";
  BSET[k] = { n, src: src.map(x => "m:" + x), col, sig, b: [[2, { [p]: 3 }], [4, { [q]: 3 }], [6, { [p]: 3, [r]: 2 }], [8, big ? { [q]: 3, [r]: 3 } : { [q]: 2, [r]: 2 }]] }; }
BSET.bkrk.src = BSET.bkrk.src.concat(["m:wkraken"]);
/* the fight key a monster report finds with, or null */
function msKeyOf(rep) { if (!rep || rep.test || rep.wb || rep.omega || rep.sbk) return null; let k = null;
  /* Mimic bosses name only their boss id; the Omega Convergence is the First Mimic */
  const mon = rep.mon || (rep.omegaM ? "omega" : rep.mimB && typeof MIM_BOSS !== "undefined" && MIM_BOSS[rep.mimB] ? MIM_BOSS[rep.mimB].mon : null);
  if (mon && (MS_ALIAS[mon] || BSRC["m:" + mon])) k = "m:" + mon; else if (!mon && rep.boss) k = "m:#cube"; else if (!mon && !rep.mimB && rep.pirate && /^Raid on /.test(rep.title || "")) k = "m:#pirate";
  if (!k) return null; let seg = 0, kill = false;
  if (Array.isArray(rep.mimSeg)) { seg = Math.max(0, (rep.mimSeg[0] | 0) - (rep.mimSeg[1] | 0)); kill = (rep.mimSeg[1] | 0) === 0 && seg > 0; }
  else if (rep.winner === "a") { seg = 1; kill = !rep.mimB; } /* a boss hit without a count (the Convergence, the Extinction Protocol) is damage, not a kill */
  if (!(seg > 0)) return null; return { key: k, set: BSRC[k], seg, kill, el: /^(Hunt|Raid on): Elite |^Raid on Elite /.test(rep.title || ""), pt: /^m:pnc_/.test(k) }; }
function msSrcName(k) { const m = String(k).slice(2); if (m === "#cube") return "the Collective's Cubes"; if (m === "#pirate") return "pirates"; const M = typeof MON !== "undefined" && MON[m]; return M ? M.n : m; }
/* Nemesis against a monster: its set, worn 6+ (+0.5) or 8 (+1) */
function msNemX(t, x) { try { if (!x) return t; const k = x.mon ? "m:" + x.mon : x.boss ? "m:#cube" : "m:#pirate"; return BSRC[k] ? bsNem(t, k) : t; } catch (e) { return t; } }
/* chance of a find, the same numbers as the server's inv_mch */
function msChance(set, kill, el, pt, key) { const k = key === "m:wkraken" ? "s" : MS_KIND[set]; if (k === "h") return el ? .12 : .05; if (k === "t") return pt ? .06 : .22; if (k === "s") return kill ? .25 : .05; return .03; }
setTimeout(() => { if (typeof bsDrop !== "function") return; const d0 = bsDrop; bsDrop = function (rep) { const r = d0.apply(this, arguments); try { msFind(rep); } catch (e) { console.warn("ms", e); } return r; }; }, 60);
function msFind(rep) { const m = msKeyOf(rep); if (!m || !m.set || !S || !fsOn() || !fsBuilt()) return; const src = msSrcName(m.key), fac = FS_FAC[S.faction] ? S.faction : "terran";
  const found = it => { S.log.unshift({ t: S.t, msg: `${fsItemName(it)} found in the fight with ${src}.`, kind: "win" }); if (S.log.length > 30) S.log.length = 30; changed = true;
    if (it.t >= 7 && xcOn()) window.udfXc.announce(fsItemName(it), src, it.t).catch(() => {}); (G.bsq = G.bsq || []).push({ it, src }); bsNext(); };
  if (typeof invOn === "function" && invOn()) { if (!INV.ready) { invLater(() => msFind(rep)); return; }
    invQ([{ op: "find", wb: m.key, seg: m.seg, kill: m.kill, el: m.el, pt: m.pt, fin: false, f: fac, src }], r => { const x = r && r.ok && r.res && r.res[0]; if (!x || !x.got) return; if (r.v) invMirror(r.v); const it = fsOf().inv.find(y => y.sid === x.id); if (it) found(it); }); return; }
  /* playing without the server's inventory: the same roll here */
  const d = utcDay(); if (!S.bsd || S.bsd.d !== d) S.bsd = { d, n: 0 }; if (S.bsd.n >= BS_DAY) return; S.bsp = S.bsp && typeof S.bsp === "object" ? S.bsp : {};
  const ch = Math.min(.95, msChance(m.set, m.kill, m.el, m.pt, m.key) + Math.min(10, S.bsp[m.set] || 0) * (/^b/.test(m.set) ? .03 : .005));
  if (Math.random() > ch) { S.bsp[m.set] = Math.min(10, (S.bsp[m.set] || 0) + 1); dirty(); return; } S.bsp[m.set] = 0;
  const f = fsOf(), have = new Set(f.inv.concat(xcVault().items).filter(x => x.set === m.set).map(x => x.s)), miss = FS_SLOTS.map(x => x[0]).filter(x => !have.has(x));
  const sl = miss.length && Math.random() < .5 ? miss[Math.floor(Math.random() * miss.length)] : FS_SLOTS[Math.floor(Math.random() * FS_SLOTS.length)][0];
  const it = { id: "fq" + (f.seq++), s: sl, t: bsRollTier(m.kill, m.set), set: m.set, f: fac, lv: 0, pv: [{ k: "find", at: now(), by: G.myName || S.cname || "A commander", src }] };
  f.inv.push(it); S.bsd.n++; fsBump(); dirty(); found(it); }
/* the Set Book in groups, so 76 sets stay easy to browse */
const MS_GROUPS = [["mine", "Yours"], ["wb", "World bosses"], ["t", "Titans"], ["h", "Hunts"], ["s", "Season bosses"], ["f", "Patrols & raiders"]];
const msGroupOf = k => BS_HOT11.includes(k) ? "wb" : MS_KIND[k] || "wb";
function msBookKeys(foc, worn) { let g = sheet.bsg; if (foc && BSET[foc] && !sheet.bsgSet) { g = sheet.bsg = msGroupOf(foc); } if (!g) g = sheet.bsg = "mine";
  const keys = Object.keys(BSET); if (g === "mine") { const L = keys.filter(k => worn[k] || Object.keys(bsOwned(k)).length); return L.length ? L : (sheet.bsg = "wb", keys.filter(k => msGroupOf(k) === "wb")); }
  return keys.filter(k => msGroupOf(k) === g); }
function msBookTabs() { const g = sheet.bsg || "mine"; return `<div class="msgrp">${MS_GROUPS.map(([k, n]) => `<button class="${g === k ? "on" : ""}" data-act="msGrp" data-v="${k}">${n}</button>`).join("")}</div>`; }
setTimeout(() => Object.assign(ACT, { msGrp: d => { sheet.bsg = d.v; sheet.bsgSet = 1; sheet.k = null; renderSheet(); } }), 0);
(() => { const st = document.createElement("style"); st.textContent = `.msgrp{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:8px 0 10px;padding-bottom:2px}.msgrp::-webkit-scrollbar{display:none}
.msgrp button{flex:none;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,210,122,.28);background:rgba(255,210,122,.06);color:#e8d9b0;font:600 12.5px Oxanium,sans-serif;letter-spacing:.03em;cursor:pointer}
.msgrp button.on{background:rgba(255,210,122,.22);border-color:#ffd27a;color:#fff}`; document.head.appendChild(st); })();
