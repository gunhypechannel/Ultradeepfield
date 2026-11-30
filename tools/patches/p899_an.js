/* ---------- v899 THE NEVERENDING PUNISHMENT, phase 2: weeks 1 to 4 in play ----------
   Week 1: six ancient observatories to investigate (no battle), each giving up a transmission older than the stars to decode on the season
   page. Week 2: Fractured beasts along the chains, corrupted by the gravity bending round them; Gravitational Cores from them build
   Gravity Wards (they will matter in the siege). Week 3: the seven anchors: fight off each anchor's Celestial Sentinels and pour resources
   into it to stabilise it; every anchor's stability is shared by the whole galaxy and is carried into the finale. Week 4: the Condemned come
   through the portals (ghost fleets in five classes), Celestial Executioners roam the chains, the Eternity Wyrm circles the anchors; close a
   portal and its anchor steadies. Weekly orders on the season page; Fragments of Eternity and the season's materials (spent in phase 5).
   Shared record event/an {k, anc: {i: stability}, port: {i: closed at}, hit: {uid: n}} under lock + compare-and-set; preview: event/an_prev.
   All names, lore and lines are drafts. */
const AN_MAT = { frag: ["Fragments of Eternity", "✦", "#e8c26a"], chain: ["Divine Chain Fragment", "⛓", "#ffc860"], astral: ["Astral Crystal", "◆", "#9fd4ff"], alloy: ["Condemned Alloy", "▣", "#b8a8c8"],
  temporal: ["Temporal Residue", "⧗", "#b46aff"], gcore: ["Gravitational Core", "◉", "#7a8aff"], cgold: ["Celestial Gold", "❂", "#ffd47a"], judg: ["Shard of Judgment", "✧", "#fff2c8"] };
const AN_TX = [["The first transmission", "A voice, impossibly slow: 'We have bound him with seven chains, and each chain is anchored in a different sky. Let no one count them. Let no one find them all.'"],
  ["The second transmission", "A list of names, thousands of them, read without pause. The linguists think they are civilisations. Most of them we have never heard of. Ours is not among them. Yet."],
  ["The third transmission", "'He was the balance. He judged what should end and what should begin. Then he judged that everything should end.'"],
  ["The fourth transmission", "Star charts older than the galaxy's present shape. Seven points are marked in gold. Six of them are where our anchors are rising."],
  ["The fifth transmission", "'We could not kill him. Death was his to give, never to receive. So we gave him the only thing worse: eternity, and eyes to watch it.'"],
  ["The sixth transmission", "A single repeated line, in a voice that is not the first: 'He is still awake. He has always been awake.'"]];
const AN_ANCN = ["The Anchor of Dawn", "The Anchor of Silence", "The Anchor of Ash", "The Anchor of Tides", "The Anchor of Thorns", "The Anchor of Glass", "The Anchor of the Last Light"];
const AN_STAB = 100; /* an anchor's full stability */
/* monsters: stats in AL, how they look in MON */
const AN_UNITS = { anfrac: ["Fractured Beast", "◎", "#9fb8ff", 1400, 4200, 40000, "A beast caught in the bent gravity round a chain. Blue lightning runs under its skin and it no longer knows what it is.", "spirit"],
  ansent: ["Celestial Sentinel", "⛨", "#ffd47a", 1100, 5200, 46000, "One of the guardians built long ago to keep him in. This one has turned: it attacks anything that comes near its anchor.", "earth"],
  ancfrig: ["Condemned Frigate", "⛓", "#b8c8ff", 620, 1600, 9000, "A ghost of a ship, hull translucent, chains still round it.", "spirit"], ancdest: ["Condemned Destroyer", "⛓", "#b8c8ff", 900, 2400, 15000, "A ghost of a warship.", "spirit"],
  anccrui: ["Condemned Cruiser", "⛓", "#c8b8ff", 1300, 3600, 26000, "A ghost cruiser of a civilisation no one remembers.", "spirit"], anccarr: ["Condemned Carrier", "⛓", "#c8b8ff", 1000, 4400, 34000, "A ghost carrier; things that were fighters swarm from it.", "spirit"],
  ancdrea: ["Condemned Dreadnought", "⛓", "#e8c26a", 2200, 7600, 70000, "The flagship of a dead empire, still bound in gold.", "spirit"],
  ancond: ["The Condemned", "⛓", "#b8c8ff", 0, 0, 1, "A ghost fleet that came through a fracture: what is left of a civilisation imprisoned with Anima.", "spirit"],
  anexec: ["Celestial Executioner", "⚔", "#e8c26a", 4200, 15000, 300000, "A giant guardian in black and gold, a chain in each hand, walking the chains. It executes whatever it finds there.", "earth"],
  anwyrm: ["The Eternity Wyrm", "∞", "#9fd4ff", 4600, 16000, 420000, "A serpent of gold bone and blue fire, as long as a chain, circling the seven anchors forever.", "spirit"],
  anport: ["Dimensional Portal", "◯", "#b46aff", 900, 9000, 120000, "A tear into the prison. Ghost fleets come through it. Close it and its anchor steadies.", "spirit"],
  ananc: ["Celestial Anchor", "⚓", "#ffc860", 0, 0, 1, "One of the seven anchors that hold Anima's chains.", "earth"],
  anobs: ["Ancient Observatory", "◌", "#9fd4ff", 0, 0, 1, "An observatory older than the Concord, awake again.", "spirit"] };
const AN_M = {}; for (const k in AN_UNITS) { const [n, ic, col, atk, sh, hull, d, el] = AN_UNITS[k]; AN_M[k] = 1; AL[k] = { n, atk, sh, hull, val: Math.round(hull * 1.5), one: atk > 4000 ? 1 : undefined }; MON[k] = { n, sp: n, ic, col, rgb: hexRgb(col), per: 99, d, names: [n] }; }
/* where they are */
const anChainP = (i, u) => { const a = AN_ANC()[i], P = AN_POS(); return { x: a.x + (P.x - a.x) * u, y: a.y + (P.y - a.y) * u - Math.sin(u * Math.PI) * 18, z: a.z + (P.z - a.z) * u }; };
const anSet = (o, q, dy) => { o.x = q.x; o.y = q.y + (dy || 0); o.z = q.z; return o; };
const AN_OBS = Array.from({ length: 6 }, (_, i) => ({ id: "ano" + i, kind: "pirate", mon: "anobs", hj: i, lvl: 20, a0: 0, hvx: 1, ank: "obs", name: `Observatory ${["Asha", "Meridi", "Tol", "Kerun", "Ivra", "Senn"][i]}`, get r() { return anRim() * .86; }, mv: (T, o) => { const a = 1.1 + i * 1.05, r = anRim() * .86; o = o || {}; o.x = Math.cos(a) * r; o.y = 6; o.z = Math.sin(a) * r; return o; } }));
const AN_FRAC = Array.from({ length: 14 }, (_, j) => ({ id: "anf" + j, kind: "pirate", mon: "anfrac", hj: j, lvl: 26 + (j % 5) * 3, a0: j, hvx: 1, ank: "frac", name: `Fractured ${["Leviathan", "Ram", "Stalker", "Moth", "Serpent", "Hound", "Wasp"][j % 7]}`, get r() { return anRim() * .5; }, mv: (T, o) => anSet(o || {}, anChainP(j % 7, .12 + (j >> 3 ? .38 : .22)), 4) }));
const AN_ANCX = Array.from({ length: 7 }, (_, i) => ({ id: "ank" + i, kind: "pirate", mon: "ananc", hj: i, lvl: 34, a0: 0, hvx: 1, ank: "anc", name: AN_ANCN[i], get r() { return anRim() * .6; }, mv: (T, o) => anSet(o || {}, AN_ANC()[i], 10) }));
const AN_PORTS = Array.from({ length: 14 }, (_, j) => ({ id: "anp" + j, kind: "pirate", mon: "anport", hj: j, lvl: 32, a0: 0, hvx: 1, ank: "port", ai: j >> 1, name: `Fracture ${["Aleph", "Beth", "Gimel", "Daleth", "He", "Vav", "Zayin"][j >> 1]}-${j % 2 + 1}`, get r() { return anRim() * .45; }, mv: (T, o) => anSet(o || {}, anChainP(j >> 1, .3 + (j % 2) * .3)) }));
const AN_COND = Array.from({ length: 12 }, (_, j) => ({ id: "anc" + j, kind: "pirate", mon: "ancond", hj: j, lvl: 28 + (j % 4) * 4, a0: j, hvx: 1, ank: "cond", name: `The Condemned of ${["Ur-Vael", "Sethis", "Morrow", "Ianth", "Kesh-Dar", "Oloru"][j % 6]} ${j < 6 ? "I" : "II"}`, get r() { return anRim() * .45; },
  mv: (T, o) => { const q = anChainP((j * 3) % 7, .3 + (j % 2) * .3), a = T / 4e7 + j; o = o || {}; o.x = q.x + Math.cos(a) * 14; o.y = q.y - 4; o.z = q.z + Math.sin(a) * 14; return o; } }));
const AN_EXEC = Array.from({ length: 3 }, (_, j) => ({ id: "anx" + j, kind: "pirate", mon: "anexec", hj: j, lvl: 44, a0: 0, hvx: 1, ank: "exec", name: `Executioner ${["of the First Chain", "of the Fourth Chain", "of the Sixth Chain"][j]}`, get r() { return anRim() * .45; },
  mv: (T, o) => { const u = .15 + .7 * (.5 + .5 * Math.sin(T / 3.6e7 + j * 2)); return anSet(o || {}, anChainP([0, 3, 5][j], u), 6); } }));
const AN_WYRM = [{ id: "anw", kind: "pirate", mon: "anwyrm", hj: 0, lvl: 48, a0: 0, hvx: 1, ank: "wyrm", name: "The Eternity Wyrm", get r() { return anRim() * .64; }, mv: (T, o) => { const a = T / 9e7, r = anRim() * .64; o = o || {}; o.x = Math.cos(a) * r; o.y = 14 + Math.sin(a * 3) * 4; o.z = Math.sin(a) * r; return o; } }];
const AN_ALL = AN_OBS.concat(AN_FRAC, AN_ANCX, AN_PORTS, AN_COND, AN_EXEC, AN_WYRM);
/* the shared record */
const anDoc = () => "event/an" + (anPrevOn() ? "_prev" : "");
function anRaw() { return G.mode === "online" ? (G.anDoc || {})[anDoc()] || null : ((S && S.ldb) || {})[anDoc()] || null; }
function anNorm(src) { const k = (anPrevOn() ? "p" : "") + anT0(), o = src && src.k === k ? src : { k }; o.anc = o.anc || {}; o.port = o.port || {}; o.hit = o.hit || {}; return o; }
const AN_E = { anc: {}, port: {}, hit: {} };
function anSt() { const r = anRaw(), k = (anPrevOn() ? "p" : "") + anT0(); return r && r.k === k ? { anc: r.anc || {}, port: r.port || {}, hit: r.hit || {} } : AN_E; }
let anQ = Promise.resolve(); /* one write at a time from this client */
const anWrite = fn => (anQ = anQ.then(() => anWrite0(fn), () => anWrite0(fn)));
async function anWrite0(fn) { const T = now(); try { const ref = adb().doc(anDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = anNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { if (G.mode === "online") { G.anDoc = G.anDoc || {}; G.anDoc[anDoc()] = cur; } dirty(); try { renderSheet(); } catch (e) {} return out; } } catch (e) { console.warn("an write", e); } return null; }
const anStab = i => Math.min(AN_STAB, anSt().anc[i] || 0);
const anPortShut = j => !!anSt().port[j];
/* who is out when */
function anLiveX(x, T) { if (!anOn(T)) return false; const w = anWeek(T); if (w > 8) return false;
  return x.ank === "obs" ? w <= 4 : x.ank === "frac" ? w >= 2 : x.ank === "anc" ? w >= 3 : x.ank === "port" ? w >= 4 && !anPortShut(x.hj) : x.ank === "cond" ? w >= 4 && !(anPortShut((x.hj * 3) % 7 * 2) && anPortShut((x.hj * 3) % 7 * 2 + 1)) : w >= 4; }
const anHid = (x, T) => !anLiveX(x, T);
function anForce(x) { const n = 1 + Math.floor(x.lvl / 6);
  switch (x.mon) { case "anfrac": return { anfrac: 1 + (x.hj % 3 === 0 ? 1 : 0) };
    case "ananc": return { ansent: 2 + (x.hj % 3) };
    case "anport": return { anport: 1, ancfrig: 3 + n, ancdest: 2 };
    case "ancond": { const c = x.hj % 5; return c === 0 ? { ancfrig: 6 + n, ancdest: 3 } : c === 1 ? { ancdest: 5 + n, anccrui: 2 } : c === 2 ? { anccrui: 4 + (n >> 1), ancfrig: 4 } : c === 3 ? { anccarr: 2 + (n >> 2), ancfrig: 6 } : { ancdrea: 1, anccrui: 3, ancdest: 3 }; }
    case "anexec": return { anexec: 1, ansent: 2 };
    case "anwyrm": return { anwyrm: 1, anfrac: 2 };
    default: return {}; } }
function anLoot(x) { return x.mon === "anfrac" ? { frag: 4, gcore: 2, temporal: 1 } : x.mon === "ananc" ? { frag: 5, chain: 2 } : x.mon === "anport" ? { frag: 6, temporal: 3, astral: 1 } : x.mon === "ancond" ? { frag: 6, alloy: 3 } : x.mon === "anexec" ? { frag: 14, cgold: 3, chain: 3 } : x.mon === "anwyrm" ? { frag: 20, astral: 4, judg: 1 } : {}; }
const anRegroup = x => anPrevOn() ? 6e4 : x.mon === "anexec" || x.mon === "anwyrm" ? 4 * 3600e3 : 90 * 6e4;
function anFight(x, f) { if (!AN_M[x.mon]) return null; const force = xForce(x); if (!Object.keys(force).length) return null; const T = f.arrive, tac = [];
  const A = stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl), legionStacks(x.lvl, T)), D = stacksOf(force, xTech(x), "monster");
  const w = anWeek(T), M = anS(), ward = M.ward || 0;
  if (x.mon === "anfrac" || x.mon === "anwyrm") { const k = Math.max(.75, 1 - ward * .05); for (const a of A) a.atk *= k; if (k < 1) tac.push(`Bent gravity: your guns drift ${Math.round((1 - k) * 100)}% off target. More Gravity Wards would steady them.`); else tac.push("Your Gravity Wards hold your fleet steady in the bent space."); }
  if (x.mon === "ancond") { for (const d of D) d.sh *= 1.25; tac.push("Ghost hulls: the Condemned shrug off a quarter more of every hit."); }
  if (x.mon === "ananc") { const st = anStab(x.hj); for (const d of D) d.atk *= 1.3 - st / AN_STAB * .5; tac.push(`${x.name} is ${Math.round(st)}% stable; the steadier it is, the weaker its turned Sentinels.`); }
  const res = simulate(A, D); res.anTac = tac; return res; }
function anWin(x, rep, T) { const M = anS(), L = anLoot(x); M.inv = M.inv || {}; for (const k in L) M.inv[k] = (M.inv[k] || 0) + L[k]; const W = anWk(M, anWeek(T)); W[x.ank] = (W[x.ank] || 0) + 1; dirty(); rep.anLoot = L;
  note(`Recovered ${Object.entries(L).map(([k, v]) => `${v} ${AN_MAT[k][0]}`).join(", ")}.`, "win");
  if (x.mon === "ananc") anWrite((cur, T2) => { cur.anc[x.hj] = Math.min(AN_STAB, (cur.anc[x.hj] || 0) + 6); cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return cur.anc[x.hj]; }).then(v => v != null && note(`${x.name}: its Sentinels driven off. Stability ${Math.round(v)}%.`, "win"));
  if (x.mon === "anport") anWrite((cur, T2) => { if (cur.port[x.hj]) return null; cur.port[x.hj] = T2; const i = x.hj >> 1; cur.anc[i] = Math.min(AN_STAB, (cur.anc[i] || 0) + 10); cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return i; }).then(i => i != null && note(`${x.name} is closed. ${AN_ANCN[i]} steadies.`, "win")); }
const anWk = (M, w) => { M.wk = M.wk || {}; return M.wk[w] || (M.wk[w] = {}); };
/* week orders */
const AN_OBJ = { 1: [["obs", "Investigate 3 ancient observatories", 3, 4, { frag: 10 }], ["dec", "Decode 2 transmissions", 2, 3, { astral: 2 }]],
  2: [["frac", "Bring down 3 Fractured beasts", 3, 5, { gcore: 4 }], ["ward", "Raise a Gravity Ward", 1, 3, { temporal: 2 }], ["obs", "Investigate 2 more observatories", 2, 3, { frag: 8 }]],
  3: [["anc", "Drive the Sentinels off an anchor 3 times", 3, 6, { chain: 4 }], ["give", "Pour resources into the anchors twice", 2, 4, { frag: 12 }], ["frac", "Bring down 2 Fractured beasts", 2, 3, { gcore: 3 }]],
  4: [["cond", "Defeat 3 Condemned fleets", 3, 6, { alloy: 5 }], ["port", "Close a portal", 1, 5, { temporal: 4 }], ["exec", "Bring down an Executioner or the Wyrm", 1, 8, { cgold: 3, judg: 1 }]] };
const anObjN = (w, id) => (anWk(anS(), w)[id] || 0);
/* investigating an observatory (no battle) */
function shAnObs(x) { const T = now(), M = anS(), done = !!(M.obs || {})[x.id], live = anLiveX(x, T);
  return `<div class="hd"><div style="flex:1;min-width:0"><div class="chapter" style="color:${AN_COL}">The Neverending Punishment · observatory</div><h2>◌ ${esc(x.name)}</h2></div><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="monart pnart anart" style="--pc:#9fd4ff"><img src="art/an/anima_celestial_crown.webp" alt=""></div><p class="note">${MON.anobs.d} Its lenses are all turned the same way: toward a point above the Core where there is nothing at all.</p>
  ${done ? `<p class="note" style="color:${AN_COL}">Investigated. Its transmission is on the season page.</p><button class="btn" data-act="anOpen">Open the season</button>` : live ? `<button class="btn pri" data-act="anInv" data-id="${x.id}">◌ Wake the observatory</button><p class="note">No battle. You recover 3 Fragments of Eternity and the transmission it has been receiving.</p>` : `<p class="note">The observatory has gone dark again.</p>`}`; }
function anInv(id) { const x = PB[id], M = anS(); if (!x || !anLiveX(x, now())) return; M.obs = M.obs || {}; if (M.obs[id]) return; M.obs[id] = 1; M.inv = M.inv || {}; M.inv.frag = (M.inv.frag || 0) + 3; M.tx = M.tx || []; const i = M.tx.length; if (i < AN_TX.length) M.tx.push(i); const W = anWk(M, anWeek(now())); W.obs = (W.obs || 0) + 1; dirty(); toast(`${x.name} is awake. 3 Fragments of Eternity and a transmission recovered.`); renderSheet(); }
/* stabilising an anchor with resources */
const AN_GIVE = { m: 150000, c: 100000, g: 50000 };
function anGive(i) { if (!anLiveX(AN_ANCX[i], now())) return; if (!pay(AN_GIVE)) { toast("Not enough resources."); return; } const M = anS(), W = anWk(M, anWeek(now())); W.give = (W.give || 0) + 1; dirty();
  anWrite(cur => { cur.anc[i] = Math.min(AN_STAB, (cur.anc[i] || 0) + 4); cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return cur.anc[i]; }).then(v => v != null && toast(`${AN_ANCN[i]} steadies: ${Math.round(v)}% stable.`)); }
function anInfo(x, T) { if (x.mon === "ananc") { const st = anStab(x.hj); return `One of the seven anchors</dd><dt>Stability</dt><dd><div class="anstab"><i style="width:${st}%"></i></div>${Math.round(st)}% · the whole galaxy's, carried into the finale</dd><dt>Steady it</dt><dd>Drive off its Sentinels (+6%), close the portals on its chain (+10% each), or pour in resources (+4%):<br><button class="btn" data-act="anGive" data-i="${x.hj}">Give ${costHTML(AN_GIVE)}</button></dd><dt>Its guard</dt><dd>${anForceTxt(x)}`; }
  if (x.mon === "anport") return `A tear into the prison</dd><dt>Close it</dt><dd>${AN_ANCN[x.ai]} gains 10% stability; when both portals on a chain are shut, no more Condemned come through there</dd><dt>Its guard</dt><dd>${anForceTxt(x)}`;
  const L = anLoot(x); return `${esc(MON[x.mon].d)}</dd><dt>Season loot</dt><dd>${Object.entries(L).map(([k, v]) => `${v} ${AN_MAT[k][0]}`).join(" · ")}</dd><dt>Its force</dt><dd>${anForceTxt(x)}`; }
const anForceTxt = x => Object.entries(anForce(x)).map(([k, v]) => `${v} ${AL[k].n}`).join(" · ");
/* Gravity Wards: built from Gravitational Cores; each steadies your fleet in bent space (and, in the siege, against the Weight of Eternity) */
const AN_WARD = 4;
function anWard() { const M = anS(); M.inv = M.inv || {}; if ((M.inv.gcore || 0) < AN_WARD || (M.ward || 0) >= 5) return; M.inv.gcore -= AN_WARD; M.ward = (M.ward || 0) + 1; const W = anWk(M, anWeek(now())); W.ward = (W.ward || 0) + 1; dirty(); toast(`Gravity Ward ${M.ward} raised.`); renderSheet(); }
function anClaim(w, id) { const M = anS(), o = (AN_OBJ[w] || []).find(o => o[0] === id); if (!o) return; const key = `w${w}${id}`; M.got = M.got || {}; if (M.got[key] || anObjN(w, id) < o[2]) return; M.got[key] = 1; S.shards = (S.shards || 0) + o[3]; M.inv = M.inv || {}; for (const k in o[4]) M.inv[k] = (M.inv[k] || 0) + o[4][k]; dirty(); toast(`Orders complete: ◆${o[3]} and ${Object.entries(o[4]).map(([k, v]) => `${v} ${AN_MAT[k][0]}`).join(", ")}.`); renderSheet(); }
function anDec(i) { const M = anS(); M.dec = M.dec || {}; if (M.dec[i] || !(M.tx || []).includes(i)) return; M.dec[i] = 1; const W = anWk(M, anWeek(now())); W.dec = (W.dec || 0) + 1; M.inv = M.inv || {}; M.inv.astral = (M.inv.astral || 0) + 1; dirty(); renderSheet(); }
/* the season page, phase 2 additions */
function anPlayHTML(T) { const w = anWeek(T), M = anS(); if (w < 1 || w > 8) return ""; const out = [];
  const objs = (AN_OBJ[w] || []).map(([id, t, need, sh, mt]) => { const k = Math.min(need, anObjN(w, id)), got = (M.got || {})[`w${w}${id}`];
    return `<div class="mimobj anobj"><div><b>${t}</b><div class="bar"><i style="width:${k / need * 100}%"></i></div><small>${k}/${need} · ◆${sh} and ${Object.entries(mt).map(([m, v]) => `${v} ${AN_MAT[m][0]}`).join(", ")}</small></div>${got ? `<span class="pill">Claimed</span>` : `<button class="btn${k >= need ? " pri" : ""}" data-act="anClaim" data-w="${w}" data-id="${id}"${k >= need ? "" : " disabled"}>Claim</button>`}</div>`; }).join("");
  if (objs) out.push(`<h3>Orders · week ${w}</h3>${objs}`);
  const find = [[1, "anobs", "Nearest observatory", w <= 4], [2, "anfrac", "Nearest Fractured beast", 1], [3, "ananc", "Nearest anchor", 1], [4, "anport", "Nearest portal", 1], [4, "ancond", "Nearest Condemned", 1], [4, "anexec", "An Executioner", 1], [4, "anwyrm", "The Wyrm", 1]].filter(([w0, , , ok]) => w >= w0 && ok);
  out.push(`<div class="crcfind">${find.map(([, m, l]) => `<button class="btn" data-act="anFind" data-m="${m}">${l}</button>`).join("")}</div>`);
  if (w >= 3) { const st = anSt(); out.push(`<h3>The seven anchors</h3><div class="ancs">${AN_ANCN.map((n, i) => { const v = Math.min(AN_STAB, st.anc[i] || 0); return `<button class="anc" data-act="hcGo" data-id="ank${i}"><b>${n.replace(/^The Anchor of (the )?/, "")}</b><div class="anstab"><i style="width:${v}%"></i></div><small>${Math.round(v)}% stable</small></button>`; }).join("")}</div><p class="note">Every anchor's stability is the whole galaxy's, and it is carried into the Breaking of Eternity: the steadier the anchors, the better the odds.</p>`); }
  if ((M.tx || []).length) out.push(`<h3>Transmissions</h3>` + M.tx.map(i => { const [t, d] = AN_TX[i]; return (M.dec || {})[i] ? `<div class="hcsig dec ansig"><b>${esc(t)}</b><p>${esc(d)}</p></div>` : `<div class="hcsig ansig"><b>${esc(t)} · undecoded</b><p class="hcnoise">${"✦⛓◌✧◆⧗".repeat(5)}</p><button class="btn pri" data-act="anDec" data-i="${i}">Decode</button></div>`; }).join(""));
  if (w >= 2) out.push(`<h3>Gravity Wards</h3><p class="note">${M.ward || 0}/5 raised. Each steadies your fleet in bent space (5% against Fractured beasts and the Wyrm now, and against the Weight of Eternity in the siege). Costs ${AN_WARD} Gravitational Cores.</p><button class="btn" data-act="anWard"${((M.inv || {}).gcore || 0) >= AN_WARD && (M.ward || 0) < 5 ? "" : " disabled"}>Raise a Gravity Ward</button>`);
  out.push(`<h3>Season materials</h3><div class="mimmats">${Object.entries(AN_MAT).map(([k, [n, ic, col]]) => `<div class="mimmat"><b style="color:${col}">${ic} ${fmt(((M.inv || {})[k]) || 0)}</b><small>${n}</small></div>`).join("")}</div><p class="note">Spent in the Celestial Forge, coming with the season's rewards.</p>`);
  return out.join(""); }
function anFind(m) { const h = originPlanet() || myPlanets()[0], T = now(); if (!h) return; const hp = pos(h, T); let best = null, bd = 1e9; for (const x of AN_ALL) { if (x.mon !== m || !anLiveX(x, T) || pirDown(x) > T || (m === "anobs" && (anS().obs || {})[x.id])) continue; const q = pos(x, T), d = Math.hypot(q.x - hp.x, q.y - hp.y); if (d < bd) { bd = d; best = x; } } if (best) mimGo(best); else toast("Nothing of that kind out right now."); }
setTimeout(() => Object.assign(ACT, { anInv: d => anInv(d.id), anGive: d => anGive(+d.i), anWard: () => anWard(), anClaim: d => anClaim(+d.w, d.id), anDec: d => anDec(+d.i), anFind: d => anFind(d.m) }), 0);
/* how they look: built in code (the brief's paintings for them are still to come) */
function anBuild3(k) { const g = new TH.Group(), U = AN_UNITS[k], col = pnColN(U[2]), gold = new TH.MeshStandardMaterial({ color: 0x6a4a18, emissive: 0xffc860, emissiveIntensity: .25, metalness: 1, roughness: .3 }),
    obs = new TH.MeshStandardMaterial({ color: 0x0c0a12, metalness: .8, roughness: .3 }), ghost = new TH.MeshStandardMaterial({ color: 0x8aa0ff, emissive: col, emissiveIntensity: .5, transparent: true, opacity: .55, roughness: .2, metalness: .2, depthWrite: false }),
    glow = new TH.MeshBasicMaterial({ color: col, toneMapped: false }), add = (geo, m, x, y, z) => { const o = new TH.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; };
  if (/^anc(frig|dest|crui|carr|drea)$/.test(k) || k === "ancond") { const L = { ancfrig: 1, ancdest: 1.3, anccrui: 1.7, anccarr: 2, ancdrea: 2.6, ancond: 2 }[k];
    const h = add(new TH.ConeGeometry(.35 * L, 2.4 * L, 6), ghost); h.rotation.z = -Math.PI / 2; add(new TH.BoxGeometry(1.1 * L, .25 * L, .7 * L), ghost, -.3 * L);
    for (let i = 0; i < 3; i++) add(new TH.TorusGeometry(.3 * L, .04 * L, 6, 16), gold, (-.6 + i * .5) * L).rotation.y = Math.PI / 2; add(new TH.SphereGeometry(.18 * L, 10, 8), glow, -.9 * L); g.userData.eng = [[-1.2 * L, 0, 0, .14 * L]]; }
  else if (k === "anexec") { add(new TH.CylinderGeometry(.5, .8, 2.2, 6), obs, 0, 0); add(new TH.SphereGeometry(.4, 12, 10), obs, 0, 1.5); add(new TH.ConeGeometry(.45, .9, 6), gold, 0, 2.1); for (const s of [1, -1]) { add(new TH.BoxGeometry(.4, 1.6, .4), obs, 0, .3, .85 * s); add(new TH.TorusGeometry(.5, .06, 6, 24), gold, .3, -.6, 1.1 * s); add(new TH.SphereGeometry(.12, 8, 6), glow, .45, 1.6, .15 * s); } g.userData.eng = []; }
  else if (k === "anwyrm") { for (let i = 0; i < 14; i++) { const r = .55 - i * .03, a = i * .45; add(new TH.TorusGeometry(r, r * .3, 6, 18), gold, -i * .55, Math.sin(a) * .5, Math.cos(a) * .3).rotation.y = Math.PI / 2; add(new TH.SphereGeometry(r * .7, 10, 8), ghost, -i * .55, Math.sin(a) * .5, Math.cos(a) * .3); } add(new TH.ConeGeometry(.45, 1.4, 6), gold, .8, 0, 0).rotation.z = -Math.PI / 2; add(new TH.SphereGeometry(.1, 8, 6), glow, .9, .2, .15); g.userData.eng = []; }
  else if (k === "ansent" || k === "ananc") { add(new TH.ConeGeometry(.7, 3, 6), obs, 0, .3); add(new TH.TorusGeometry(1.1, .07, 6, 40), gold, 0, .2).rotation.x = Math.PI / 2; add(new TH.SphereGeometry(.22, 10, 8), glow, 0, 1.9); g.userData.eng = []; }
  else if (k === "anport") { add(new TH.TorusGeometry(1.4, .12, 8, 48), glow); add(new TH.CircleGeometry(1.3, 40), new TH.MeshBasicMaterial({ color: 0x050010, side: TH.DoubleSide })); g.userData.eng = []; }
  else if (k === "anfrac") { const b = add(new TH.IcosahedronGeometry(1, 1), new TH.MeshStandardMaterial({ color: 0x1a1c30, emissive: col, emissiveIntensity: .35, roughness: .5, metalness: .4, flatShading: true })); b.scale.set(1.5, .8, .9); for (let i = 0; i < 6; i++) add(new TH.ConeGeometry(.12, .9, 5), ghost, -.4 + i * .2, .6, (i % 2 ? .3 : -.3)); g.userData.eng = []; }
  else { add(new TH.SphereGeometry(.25, 10, 8), glow); g.userData.eng = []; } /* the observatory itself is drawn with the season's map */
  g.add(pnGlowSp(U[2], k === "anwyrm" || k === "anexec" ? 7 : 4, .3)); g.userData.engCol = [0xffffff, col]; return g; }
function anHeadArt(x) { return `<div class="monart pnart anart" style="--pc:${MON[x.mon].col}"><img src="art/an/season_anima_banner.webp" alt="" loading="lazy"><span class="pncomp">${esc(MON[x.mon].n)} · The Neverending Punishment</span></div>`; }
function anPose(it, o, t) { const s = it.mon === "anwyrm" ? 4 : it.mon === "anexec" ? 3.2 : it.mon === "ananc" ? 2.4 : it.mon === "ancond" ? 1.8 : 1.5;
  o.body.position.set(0, Math.sin(t * .0004 + it.hj) * .3, 0); o.body.rotation.set(0, it.mon === "anwyrm" ? -t / 9e7 * 1000 : t * .00003 + it.hj, 0); o.body.scale.setScalar(s); }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `.anart img{object-position:center 30%}.anstab{height:7px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden;margin:4px 0}.anstab i{display:block;height:100%;background:linear-gradient(90deg,#b46aff,#ffc860)}
.ancs{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;flex:none}.anc{text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(232,194,106,.3);background:rgba(30,22,8,.5);color:inherit;font:inherit;cursor:pointer}.anc b{font-size:12px}.anc small{opacity:.7;font-size:11px}
.anobj{border-color:rgba(232,194,106,.3);background:rgba(30,22,8,.45)}.anobj .bar i{background:linear-gradient(90deg,#b46aff,#ffc860)}.ansig{border-color:rgba(232,194,106,.35)}`; document.head.appendChild(st); } catch (e) {} }, 0);
