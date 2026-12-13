"""v1133 THE SET REVAMP (owner: "there should be no reason I crafted all these mythical pieces and none of them were compatible, it should
be easier for players to understand", then "Build it all"):
* Paths: the 21 sets belong to four Paths. Assault (Conqueror, Sovereign, Worldeater, Hivemother, Glass Horizon), Bulwark (Guardian,
  Abyssal, Conduit Bastion, Caged Void, Eightfold Deep, Assimilator), Hunter (Void Hunter, Celestial, Gorgon, Black Scale, Five Seals),
  Industry (Harvester, Architect, Scientist, Plunderer's Iron, Shardbound). Pieces of the same Path count together, even from different
  sets: 2, 4 and 6 of a Path give a Path bonus (about half a set bonus) on top of any set bonus. Mixed gear always counts.
* Retune: on any forged piece (Flagship > Gear > the piece > Retune) pick another forge set; boss-set pieces up to Mythic can retune to
  another boss set. Rarity, quality, level, traits and history are kept (the retune is written into its history). Costs metal,
  crystal and gas by rarity. With the server inventory on, the server checks and records it.
* Prismatic pieces: about 1 in 80 Mythic-or-better pieces is Prismatic: it counts toward whichever set you wear most (and that set's
  Path). Badge: ◈ Prismatic.
* The forge guides you: it starts on the set you wear most, and under the set buttons it says what this piece does for you ("Makes
  Guardian 4/6 · unlocks Fleet hull +3%", the Path count) or warns when you're about to make a piece for a set you don't wear, with a
  button to switch.
* Set Planner (Flagship page, under Sets): pick a set and see its slots: worn, in your hold (Equip), or missing with where to get it
  (Forge it / which boss drops it / the Super Boss Forge).
GAME_V 1133."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1133;", s); assert k == 1
rep('function fsSetCounts(items) { const c = {}; for (const it of items) if (it.set) c[it.set] = (c[it.set] || 0) + 1; return c; }',
    'function fsSetCounts(items) { const c = {}; let pr = 0; for (const it of items) { if (it.pr) { pr++; continue; } if (it.set) c[it.set] = (c[it.set] || 0) + 1; } if (pr) { const top = Object.keys(c).filter(k => FS_SETS[k]).sort((a, b) => c[b] - c[a])[0]; if (top) c[top] += pr; } return c; } /* v1133 Prismatic pieces join the set you wear most */')
rep('const sc = fsSetCounts(items); for (const s in sc) for (const [n, o] of FS_SETS[s][1]) if (sc[s] >= n) add(o);',
    'const sc = fsSetCounts(items); for (const s in sc) for (const [n, o] of FS_SETS[s][1]) if (sc[s] >= n) add(o); try { const pc = fsPathCounts(items); for (const pk in pc) for (const [n, o] of FS_PATH[pk][3]) if (pc[pk] >= n) add(o); } catch (e) {} /* v1133 Paths */')
rep('sheet.fset || "conq"', 'sheet.fset || fsBestSet()', 2)
rep('.join("")}</div>`;\n  const hero = `<div class="fghero', '.join("")}</div>${fgGuide(f, s, sheet.fset || fsBestSet())}`;\n  const hero = `<div class="fghero')
rep('return `<h2 class="sec">Sets</h2><div class="armsets">', 'return `${pathHTML(eq)}<h2 class="sec">Sets</h2><div class="armsets">')
rep('data-act="fsDis" data-id="${sel.id}">Dismantle</button></div>', 'data-act="fsDis" data-id="${sel.id}">Dismantle</button>${rtBtnHTML(sel)}</div>${rtPickHTML(sel)}')
rep('sm: x.sm != null && x.sm >= 0 && x.sm < 12 ? +x.sm : undefined,', 'sm: x.sm != null && x.sm >= 0 && x.sm < 12 ? +x.sm : undefined, pr: x.pr ? 1 : undefined, hol: x.hol || undefined,')
JS = r'''
/* ---------- v1133 the set revamp ---------- */
const FS_PATH = {
  asl: ["Assault", "⚔", "#ff7a5c", [[2, { atk: 1.5 }], [4, { atk: 1.5 }], [6, { atk: 2, hul: 1 }]], ["conq", "sov", "bdev", "bbrd", "bwym"]],
  blw: ["Bulwark", "⛨", "#5fb8ff", [[2, { shd: 1.5 }], [4, { hul: 1.5 }], [6, { shd: 1.5, hul: 1.5 }]], ["guard", "abyss", "bovl", "bwar", "bkrk", "bomg"]],
  hnt: ["Hunter", "◎", "#c08cff", [[2, { boss: 2 }], [4, { boss: 2 }], [6, { boss: 2, atk: 1 }]], ["hunt", "celes", "gorgon", "blev", "bpen"]],
  ind: ["Industry", "⚙", "#7fe08a", [[2, { prod: 1.5 }], [4, { gath: 2 }], [6, { bld: 1.5, rsch: 1.5 }]], ["harv", "arch", "sci", "btyr", "bcol"]] };
const FS_PATH_OF = Object.fromEntries(Object.entries(FS_PATH).flatMap(([p, v]) => v[4].map(k => [k, p])));
const FS_FORGE_SETS = ["conq", "guard", "harv", "arch", "sci", "hunt"];
function fsPathCounts(items) { const c = {}, sc = fsSetCounts(items); for (const k in sc) { const p = FS_PATH_OF[k]; if (p) c[p] = (c[p] || 0) + sc[k]; } return c; }
function fsBestSet() { try { const c = fsSetCounts(fsEquipped(fsOf())); return FS_FORGE_SETS.filter(k => c[k]).sort((a, b) => c[b] - c[a])[0] || "conq"; } catch (e) { return "conq"; } }
const fsLine = o => Object.entries(o).map(([a, v]) => `${FS_STAT[a]} ${fsPct(a, v)}`).join(", ");
function pathHTML(eq) { const pc = fsPathCounts(eq);
  return `<h2 class="sec">Paths</h2><p class="note">Pieces of the same Path count together, even from different sets.</p><div class="pthrow">${Object.entries(FS_PATH).map(([k, P]) => { const n = pc[k] || 0, on = P[3].filter(([j]) => n >= j), nx = P[3].find(([j]) => n < j);
    return `<div class="pthc${n >= 2 ? " on" : ""}" style="--pc:${P[2]}"><b>${P[1]} ${P[0]}</b><small>${n} worn</small><span class="armlt">${P[3].map(([j]) => `<span class="${n >= j ? "on" : ""}" style="--sc:${P[2]}"><i></i>${j}</span>`).join("")}</span><em>${on.length ? esc(fsLine(Object.assign({}, ...on.map(x => x[1])))) : nx ? `Wear ${nx[0]}: ${esc(fsLine(nx[1]))}` : ""}</em></div>`; }).join("")}</div>${planHTML(eq)}`; }
function fgGuide(f, s, set) { try { const eq = fsEquipped(f).filter(x => x.s !== s), now0 = fsSetCounts(fsEquipped(f)), after = fsSetCounts(eq.concat([{ s, set, t: 1 }])), n = after[set] || 0, mx = fsSetMax(set), tier = FS_SETS[set][1].find(([j]) => j === n), P = FS_PATH_OF[set], pn = P ? (fsPathCounts(eq.concat([{ s, set, t: 1 }]))[P] || 0) : 0;
    const best = Object.keys(now0).filter(k => FS_SETS[k]).sort((a, b) => now0[b] - now0[a])[0];
    let warn = ""; if (!(now0[set]) && best && now0[best] >= 2 && best !== set) warn = `<p class="fgwarn">You wear ${now0[best]} ${esc(FS_SETS[best][0])} pieces${FS_FORGE_SETS.includes(best) ? `. <button class="btn ghost sm" data-act="fsPick" data-k="fset" data-v="${best}">Make it ${esc(FS_SETS[best][0])}</button>` : ` (a boss set): a ${esc(FS_SETS[set][0])} piece won't add to it, but it still counts for the ${P ? FS_PATH[P][0] : ""} Path.`}</p>`;
    return `<p class="fgguide">Makes <b>${esc(FS_SETS[set][0])} ${n}/${mx}</b>${tier ? ` · unlocks <b>${esc(fsLine(tier[1]))}</b>` : ""}${P ? ` · ${FS_PATH[P][1]} ${FS_PATH[P][0]} Path ${pn}` : ""}</p>${warn}`; } catch (e) { return ""; } }
/* Retune */
const rtCost = t => ({ m: 8000 * t, c: 6000 * t, g: 2000 * t });
const rtTargets = it => !it || !it.set ? [] : FS_FORGE_SETS.includes(it.set) ? FS_FORGE_SETS.filter(k => k !== it.set) : BSET[it.set] && it.t <= 6 ? Object.keys(BSET).filter(k => k !== it.set) : [];
function rtBtnHTML(it) { return rtTargets(it).length ? `<button class="btn ghost" data-act="rtOpen" data-id="${it.id}">Retune</button>` : ""; }
function rtPickHTML(it) { if (sheet.rt !== it.id) return ""; const c = rtCost(it.t), ok = can(c);
  return `<div class="rtpick"><p>Retune <b>${esc(fsItemName(it))}</b> to another set. It keeps its rarity, quality, level and traits. Cost: ${esc(typeof resStr === "function" ? resStr(c) : `${fmt(c.m)} metal, ${fmt(c.c)} crystal, ${fmt(c.g)} gas`)}.</p><div class="fgsets">${rtTargets(it).map(k => `<button ${ok ? "" : "disabled"} data-act="rtDo" data-id="${it.id}" data-set="${k}"><i class="fsseti fsset-${k}"></i><small>${esc(FS_SETS[k][0])}</small></button>`).join("")}</div></div>`; }
/* the Set Planner */
function planHTML(eq) { const f = fsOf(), c = fsSetCounts(eq), owned = new Set(f.inv.map(x => x.set).filter(Boolean)), L = Object.keys(FS_SETS).filter(k => owned.has(k) || c[k]); if (!L.length) return ""; const k = sheet.plan && FS_SETS[sheet.plan] ? sheet.plan : Object.keys(c).filter(x => FS_SETS[x]).sort((a, b) => c[b] - c[a])[0] || L[0];
  const src = BSET[k] ? (() => { const w = Object.keys(BSRC).find(x => BSRC[x] === k); return w ? `Drops from ${bsSrcName(w)}` : "Boss drop"; })() : SBG[k] ? "Super Boss Forge" : "";
  const slots = (BSET[k] ? FS_SLOTS : FS_SLOTS.slice(0, fsSetMax(k) >= 8 ? 8 : 8)).map(([sl, nm]) => { const w = eq.find(x => x.s === sl && x.set === k), h = !w && f.inv.find(x => x.s === sl && x.set === k);
    return `<div class="plns${w ? " w" : h ? " h" : ""}"><span class="fsimg s-${sl}"></span><small>${esc(nm.split(" ")[0])}</small>${w ? "<em>Worn</em>" : h ? `<button class="btn ghost sm" data-act="fsEquip" data-id="${h.id}">Equip</button>` : FS_FORGE_SETS.includes(k) ? `<button class="btn ghost sm" data-act="fgLoad" data-s="${sl}" data-t="${Math.max(1, Math.min(6, fsDockTier(fsDockL())))}" data-set="${k}">Forge it</button>` : `<em class="m">${esc(src)}</em>`}</div>`; }).join("");
  return `<h2 class="sec">Set Planner</h2><div class="plnsel">${L.map(x => `<button class="${x === k ? "on" : ""}" data-act="planSet" data-k="${x}">${esc(FS_SETS[x][0])}</button>`).join("")}</div><div class="plngrid">${slots}</div>`; }
/* Prismatic rolls and badges */
{ const r0 = fsQRoll; fsQRoll = function (it) { const fresh = it && it.q == null; const r = r0.apply(this, arguments); try { if (fresh && it.t >= 6 && Math.random() < 1 / 80) it.pr = 1; } catch (e) {} return r; }; }
{ const b0 = lootBadge; lootBadge = function (it) { let h = b0(it); try { const add = []; if (it && it.pr) add.push(`<i class="lb-pr">◈ Prismatic</i>`); if (it && it.hol && HOL_TAG && HOL_TAG(it.hol)) add.push(HOL_TAG(it.hol)); if (add.length) h = h ? h.replace(/<\/span>$/, add.join("") + "</span>") : `<span class="lootb">${add.join("")}</span>`; } catch (e) {} return h; }; }
{ const k0 = lootKeep; lootKeep = function (dst, src) { const r = k0(dst, src); try { if (src && src.pr) dst.pr = 1; if (src && /^[a-z]{3,8}\d{2}$/.test(src.hol || "")) dst.hol = src.hol; } catch (e) {} return r; }; }
var HOL_TAG = null; /* set by the holiday events */
setTimeout(() => Object.assign(ACT, {
  rtOpen: d => { sheet.rt = sheet.rt === d.id ? null : d.id; renderSheet(); },
  rtDo: d => { const f = fsOf(), it = f.inv.find(x => x.id === d.id); if (!it || !rtTargets(it).includes(d.set)) return; const c = rtCost(it.t); if (!pay(c)) return toast("Not enough resources to retune.", "warn");
    const from = it.set; it.set = d.set; it.pv = (it.pv || []).concat([{ k: "retune", at: now(), from }]).slice(-12); sheet.rt = null; fsBump(); dirty();
    try { if (invOn() && INV.ready && it.sid) invMarkQ([{ op: "retune", id: it.sid, set: d.set }]); } catch (e) {}
    toast(`${fsItemName(it)} now counts toward ${FS_SETS[d.set][0]}.`, "win"); renderSheet(); },
  planSet: d => { sheet.plan = d.k; renderSheet(); }
}), 70);
document.head.insertAdjacentHTML("beforeend", `<style>
.pthrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;flex-shrink:0}
.pthc{display:flex;flex-direction:column;gap:3px;padding:10px;border-radius:12px;background:rgba(8,12,22,.8);border:1px solid color-mix(in srgb,var(--pc) 30%,transparent)}
.pthc.on{background:linear-gradient(140deg,color-mix(in srgb,var(--pc) 16%,transparent),rgba(8,12,22,.85));border-color:color-mix(in srgb,var(--pc) 60%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--pc) 20%,transparent)}
.pthc b{color:var(--pc);font-size:14px}.pthc small{color:#8fa0b0}.pthc em{font-style:normal;font-size:11.5px;color:#b9c7d4}
.fgguide{margin:8px 0 0;font-size:13px;color:#b9c7d4}.fgguide b{color:#eef4fa}.fgwarn{margin:6px 0 0;font-size:12.5px;color:#ffd08a;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rtpick{flex-shrink:0;margin-top:10px;padding:10px;border-radius:12px;border:1px solid rgba(127,224,255,.3);background:rgba(8,16,28,.8)}.rtpick p{font-size:13px;color:#c7d3de;margin:0 0 8px}
.lootb .lb-pr{color:#fff;border-color:transparent;background:linear-gradient(100deg,#ff8a5c,#ffd36a,#7fe08a,#5fb8ff,#c08cff);text-shadow:0 1px 2px rgba(0,0,0,.6)}
.plnsel{display:flex;flex-wrap:wrap;gap:6px;flex-shrink:0}.plnsel button{padding:5px 11px;border-radius:999px;border:1px solid rgba(140,180,220,.3);background:rgba(8,14,26,.8);color:#dfe9f2;font-size:12px;cursor:pointer}.plnsel button.on{border-color:#7fe0ff;box-shadow:0 0 8px rgba(127,224,255,.35)}
.plngrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px;flex-shrink:0}
.plns{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border-radius:12px;border:1px dashed rgba(140,180,220,.3);background:rgba(6,10,20,.6);text-align:center}
.plns .fsimg{width:42px;opacity:.55}.plns.w{border-style:solid;border-color:rgba(127,224,255,.55)}.plns.w .fsimg,.plns.h .fsimg{opacity:1}.plns.h{border-style:solid;border-color:rgba(255,211,106,.5)}
.plns small{font-size:10px;color:#8fa0b0;text-transform:uppercase;letter-spacing:.04em}.plns em{font-style:normal;font-size:11px;color:#7fe0ff}.plns em.m{color:#a99cc4;font-size:10px;line-height:1.2}
@media (max-width:420px){.plngrid{grid-template-columns:repeat(4,minmax(0,1fr))}}
</style>`);
'''
rep("function shEvents(inline) {", JS.lstrip("\n") + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s); print("ok v1133")
