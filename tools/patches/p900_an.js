/* ---------- v900 THE NEVERENDING PUNISHMENT, phase 3: the Celestial Siege (weeks 5 to 7) ----------
   Anima is fought as two battles, one for each half. The Upper Manifestation (the gold judge) and the Infernal Manifestation (the beast
   below) each have their own forces, attacks, stats and shared strength, and wearing one down opens the other (its shields drop). The
   beast starts in its chains: weaker, held back. Its ultimate, the Dimensional Scream, charges over week 7; holding it back (wins against
   it, or at the Containment Chains) drains the charge. The first fight against it at full charge is the fight where it screams, the chains
   shatter (in the battle and on the map) and from then on it fights free and much harder.
   Around his body, the brief's nine objectives: the Celestial Crown, the Astral Heart (sealed until the Breaking), the Left and Right
   Divine Armor, the Seven Containment Chains, the Infernal Manifestation, the Dimensional Core, three Temporal Conduits and three
   Gravitational Anchors. His twelve attacks rotate every two hours (the season page shows the one now and what counters it); eleven work
   in the siege, the twelfth (Neverending Punishment) waits for the live event. Celestial Defense Stations are built galaxy-wide in weeks
   6 and 7. Everything shared lives in event/an: obj {k: wins}, hp {up, inf}, sup, free, def. All names and lines are drafts. */
const AN_BQ0 = { anup: 1, aninfc: 1, aninfb: 1, aninf: 1 }; /* the two halves: giants of fixed strength, like the Titans */
const AN_SGU = { anup: ["Upper Manifestation", "#ffd47a", 42000, 130000, 4200000, "earth"], aninfc: ["Chained Infernal", "#ff7a3a", 24000, 85000, 3400000, "fire"],
  aninfb: ["Infernal Manifestation", "#ff5a2a", 50000, 120000, 3400000, "fire"], aninf: ["Unchained Infernal", "#ff5a2a", 56000, 140000, 3400000, "fire"],
  aneye: ["Eye of Anima", "#9fd4ff", 2200, 7000, 110000, "spirit"], anarm: ["Divine Armor Plate", "#ffd47a", 1400, 13000, 150000, "earth"], anctd: ["Temporal Conduit", "#b46aff", 900, 8000, 80000, "spirit"],
  angrv: ["Gravitational Anchor", "#7a8aff", 900, 9000, 90000, "earth"], andcor: ["Dimensional Core", "#b46aff", 2400, 15000, 240000, "spirit"], ancrwn: ["Celestial Crown", "#fff2c8", 2800, 17000, 280000, "earth"] };
for (const k in AN_SGU) { const [n, col, atk, sh, hull] = AN_SGU[k]; AL[k] = { n, atk, sh, hull, val: Math.round(hull * (AN_BQ0[k] ? .3 : 1.5)), one: AN_BQ0[k] ? 1 : undefined }; }
const AN_HP = { up: 400, inf: 300 }, AN_FLOOR = .4; /* the siege can take each half down to 40%; the rest waits for the Breaking */
const AN_CYC = 2 * 3600e3;
/* his twelve attacks: key, name, what it does in a fight, the counter, the first week it is used */
const AN_ATK = [["chains", "Chains of Eternity", "Golden chains come out of the fractures and bind your fleet: 20% less firepower.", "Steady the seven anchors: at 50% average stability the chains can't reach you.", 5],
  ["collapse", "Gravitational Collapse", "A singularity drags your formation inward: 20% weaker shields.", "Every Gravity Ward takes away a fifth of it.", 5],
  ["eye", "Eye of Condemnation", "His eyes charge a beam that crosses the region: Anima's guns hit 35% harder.", "Strike his armour, conduits and anchors while the Eye charges, not Anima himself.", 6],
  ["reverse", "Reversal of Fate", "The damage you did runs backwards: wins against either half count for half.", "Destroy the three Temporal Conduits (each gives back a third).", 6],
  ["soul", "Soul Imprisonment", "Spectral chains close round your flagships: 10% less firepower.", "Every decoded transmission frees a sixth of it.", 6],
  ["extinct", "Stellar Extinction", "He drains a star and it bursts: 30% weaker shields.", "Celestial Defense Stations: each one turns away a tenth.", 6],
  ["agony", "Eternal Agony", "The longer you stay, the worse it gets: 8% weaker shields for every fight you have fought against him in the last two hours.", "Rotate your fleets and rest between attacks.", 5],
  ["judge", "Divine Judgment", "Big formations are struck from above: fleets of more than 600 ships take 40% more fire.", "Spread out: attack with smaller fleets, from more commanders.", 6],
  ["face", "The Second Face", "The Infernal Manifestation strikes on its own: its claws join every fight against the Upper Manifestation.", "Wear the Infernal Manifestation down; its claws weaken with it.", 7],
  ["invert", "Astral Inversion", "Gravity turns over: both sides lose 15% of their shields.", "None but timing: it hurts him as much as you.", 6],
  ["weight", "The Weight of Eternity", "A vast field slows everything: 30% less firepower.", "Destroy the three Gravitational Anchors (a third each); Gravity Wards help too.", 5],
  ["ult", "Neverending Punishment", "His ultimate. It comes with the Breaking of Eternity.", "Disable the conduits and hold the anchors.", 9]];
const AN_ATKB = Object.fromEntries(AN_ATK.map(a => [a[0], a]));
function anAtkNow(T) { const w = Math.min(7, anWeek(T)); if (w < 5) return null; const pool = AN_ATK.filter(a => a[4] <= w), cyc = anPrevOn() ? 6e5 : AN_CYC, e = anClock(T).e, n = Math.floor(e / cyc), nx = AN_ATK.filter(a => a[4] <= Math.min(7, anWeek(T + cyc)));
  return { a: pool[hash("anatk" + n) % pool.length], next: nx[hash("anatk" + (n + 1)) % nx.length], end: T + cyc - e % cyc }; }
/* the nine objectives (three conduits and three anchors make eleven targets) and the two halves; where they sit round his body:
   r (to his right), y (up), f (toward the Core) */
const AN_SGO = [{ k: "crown", n: "The Celestial Crown", mon: "ancrown", w: 7, need: 20, at: [0, 46, 2], f: { ancrwn: 1, ansent: 2 }, eff: "His guns 15% weaker" },
  { k: "heart", n: "The Astral Heart", mon: "anheart", w: 9, need: 0, at: [0, 12, 6], f: {}, eff: "Sealed until the Breaking of Eternity" },
  { k: "larm", n: "Left Divine Armor", mon: "anarmor", w: 5, need: 12, at: [-20, 18, 2], f: { anarm: 2, ansent: 1 }, eff: "His shields 20% weaker" },
  { k: "rarm", n: "Right Divine Armor", mon: "anarmor", w: 5, need: 12, at: [20, 18, 2], f: { anarm: 2, ansent: 1 }, eff: "His shields 20% weaker" },
  { k: "chains", n: "The Seven Containment Chains", mon: "ancont", w: 6, need: 0, at: [0, -12, 22], f: { ancdest: 4, anccrui: 2, anexec: 1 }, eff: "Every win: the beast's charge −6, and every anchor +2%" },
  { k: "dcore", n: "The Dimensional Core", mon: "andcore", w: 6, need: 15, at: [0, -4, -16], f: { andcor: 1, anccrui: 3 }, eff: "The beast's charge builds at half speed, and its shields drop 20%" },
  { k: "cond0", n: "Temporal Conduit I", mon: "ancondt", w: 5, need: 6, at: [-38, 2, -6], f: { anctd: 2, ancfrig: 6 }, eff: "A third of Reversal of Fate" },
  { k: "cond1", n: "Temporal Conduit II", mon: "ancondt", w: 5, need: 6, at: [38, 2, -6], f: { anctd: 2, ancfrig: 6 }, eff: "A third of Reversal of Fate" },
  { k: "cond2", n: "Temporal Conduit III", mon: "ancondt", w: 5, need: 6, at: [0, 4, -40], f: { anctd: 2, ancfrig: 6 }, eff: "A third of Reversal of Fate" },
  { k: "ganc0", n: "Gravitational Anchor I", mon: "anganc", w: 5, need: 6, at: [-50, -24, 16], f: { angrv: 2, anfrac: 1 }, eff: "A third of the Weight of Eternity" },
  { k: "ganc1", n: "Gravitational Anchor II", mon: "anganc", w: 5, need: 6, at: [50, -24, 16], f: { angrv: 2, anfrac: 1 }, eff: "A third of the Weight of Eternity" },
  { k: "ganc2", n: "Gravitational Anchor III", mon: "anganc", w: 5, need: 6, at: [0, -26, -50], f: { angrv: 2, anfrac: 1 }, eff: "A third of the Weight of Eternity" },
  { k: "up", n: "Anima, the Upper Manifestation", mon: "anupx", w: 6, need: 0, at: [0, 26, 10], eff: "The judge above: wear him down and the beast's shields fall" },
  { k: "inf", n: "Anima, the Infernal Manifestation", mon: "aninfx", w: 7, need: 0, at: [0, -32, 14], eff: "The beast below: wear it down and the judge's shields fall" }];
const AN_SG = { ancrown: { sc: 2.6, col: "#fff2c8" }, anheart: { sc: 2.4, col: "#9fd4ff" }, anarmor: { sc: 2.4, col: "#ffd47a" }, ancont: { sc: 2.2, col: "#ffc860" }, andcore: { sc: 2.6, col: "#b46aff" },
  ancondt: { sc: 2, col: "#b46aff" }, anganc: { sc: 2, col: "#7a8aff" }, anupx: { sc: 1.8, col: "#ffd47a" }, aninfx: { sc: 1.8, col: "#ff7a3a" } };
for (const m in AN_SG) { const o = AN_SGO.find(o => o.mon === m); AN_M[m] = 1; AL[m] = AL[m] || { n: o.n, atk: 0, sh: 0, hull: 1, val: 1 }; MON[m] = { n: o.n.replace(/ I+$/, ""), sp: o.n, ic: "✦", col: AN_SG[m].col, rgb: hexRgb(AN_SG[m].col), per: 99, d: o.eff, names: [o.n] }; }
const anSgP = at => { const P = AN_POS(), L = Math.hypot(P.x, P.z) || 1, ux = P.x / L, uz = P.z / L; return { x: P.x - uz * at[0] - ux * at[2], y: P.y + at[1], z: P.z + ux * at[0] - uz * at[2] }; };
const AN_SGX = AN_SGO.map((o, j) => ({ id: "ans_" + o.k, kind: "pirate", mon: o.mon, hj: j, sgk: o.k, lvl: o.k === "up" || o.k === "inf" ? 50 : 40 + (o.w - 5) * 3, a0: 0, hvx: 1, ank: o.k === "up" ? "up" : o.k === "inf" ? "inf" : "obj", name: o.n,
  get r() { return anRim() * .16; }, mv: (T, q) => anSet(q || {}, anSgP(o.at)) }));
const AN_SGB = Object.fromEntries(AN_SGO.map(o => [o.k, o]));
/* the shared state, read */
const anObjN2 = k => Math.max(0, +((anSt().obj || {})[k]) || 0);
const anObjDown = k => { const o = AN_SGB[k]; return !!o && o.need > 0 && anObjN2(k) >= o.need; };
const anDownN = p => [0, 1, 2].filter(i => anObjDown(p + i)).length;
const anHpLeft = h => { const max = AN_HP[h]; return Math.max(0, max - Math.min(max * (1 - AN_FLOOR), +((anSt().hp || {})[h]) || 0)) / max; };
function anFree() { return +(anSt().free || 0); }
function anCharge(T) { if (anFree()) return 100; const w = anWeek(T); if (w < 7) return 0; if (w >= 8) return 100; const st = anSt(), rate = (anPrevOn() ? 2 : 1.1) * (anObjDown("dcore") ? .5 : 1);
  return clamp((anClock(T).e - 6 * AN_WK) / 3600e3 * rate - (+st.sup || 0) * 6 + (+st.chB || 0), 0, 100); }
/* when each is out */
function anSgLive(x, T, w) { const o = AN_SGB[x.sgk]; if (!o || w < o.w || w > 8 || o.k === "heart") return false; if (o.need > 0 && anObjDown(o.k)) return false; return true; }
/* the forces */
function anSgForce(x) { const o = AN_SGB[x.sgk]; if (!o) return {}; if (o.k === "up") return { anup: 1, ansent: 2, aneye: 1 };
  if (o.k === "inf") { const fr = anFree(); return fr ? { aninf: 1, anccrui: 3, ancdrea: 1 } : anCharge(now()) >= 100 ? { aninfb: 1, anccrui: 2, ancdest: 2 } : { aninfc: 1, ancdest: 3 }; }
  return Object.assign({}, o.f); }
const anFace = T => { const A = anAtkNow(T); return !!A && A.a[0] === "face"; };
/* the fight: each half its own battle, its own stats and its own attack */
function anSgFight(x, f) { const o = AN_SGB[x.sgk], T = f.arrive, force = xForce(x); if (!o || !Object.keys(force).length) return null; const tac = [], A0 = anAtkNow(T), ak = A0 ? A0.a[0] : null, M = anS(), st = anSt();
  const A = stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl), legionStacks(x.lvl, T)), D = stacksOf(force, xTech(x), "monster"), half = o.k === "up" || o.k === "inf", ships = sumShips(f.n);
  const ya = { atk: 1, sh: 1 }, da = { atk: 1, sh: 1 };
  if (half) { /* only the halves use his twelve attacks */
    if (ak === "chains") { const avg = [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + anStab(i), 0) / 7; if (avg < 50) { ya.atk *= .8; tac.push("Chains of Eternity bind your fleet: 20% less firepower. Steady the anchors to 50% to stop it."); } else tac.push("Chains of Eternity reach for you, and the anchors hold them off."); }
    if (ak === "collapse") { const k = Math.max(0, .2 - (M.ward || 0) * .04); ya.sh *= 1 - k; tac.push(k ? `Gravitational Collapse: your shields ${Math.round(k * 100)}% weaker.` : "Gravitational Collapse: your Gravity Wards hold you steady."); }
    if (ak === "eye") { da.atk *= 1.35; tac.push("The Eye of Condemnation is charging: his guns hit 35% harder. Strike the objectives round him until it passes."); }
    if (ak === "soul") { const k = .1 * (1 - Object.keys(M.dec || {}).length / 6); ya.atk *= 1 - k; tac.push(k > .001 ? `Soul Imprisonment silences your flagships: ${Math.round(k * 100)}% less firepower.` : "Soul Imprisonment fails: every transmission is decoded."); }
    if (ak === "extinct") { const k = .3 * Math.max(0, 1 - (+st.def || 0) / 10); ya.sh *= 1 - k; tac.push(`Stellar Extinction: a star bursts. Your shields ${Math.round(k * 100)}% weaker${st.def ? `, the Defense Stations turned away the rest` : ""}.`); }
    if (ak === "agony") { const n = (M.fx || []).filter(t => T - t < 2 * 3600e3).length; ya.sh *= Math.max(.5, 1 - .08 * n); tac.push(n ? `Eternal Agony: ${n} recent fight${n > 1 ? "s" : ""} against him, your shields ${Math.round(Math.min(.5, .08 * n) * 100)}% weaker. Rest and rotate.` : "Eternal Agony finds nothing to feed on: your fleet is fresh."); }
    if (ak === "judge") { if (ships > 600) { da.atk *= 1.4; tac.push("Divine Judgment strikes your crowded formation: 40% more fire on you. Smaller fleets escape it."); } else tac.push("Divine Judgment looks for a big formation and finds none."); }
    if (ak === "invert") { ya.sh *= .85; da.sh *= .85; tac.push("Astral Inversion: both sides' shields 15% weaker."); }
    if (ak === "weight") { const k = .3 * (1 - anDownN("ganc") / 3) * Math.max(.5, 1 - (M.ward || 0) * .1); ya.atk *= 1 - k; tac.push(k > .001 ? `The Weight of Eternity: ${Math.round(k * 100)}% less firepower. Bring down the Gravitational Anchors.` : "The Weight of Eternity collapses: the Gravitational Anchors are down."); }
    if (ak === "face" && o.k === "up") { const k = .3 * anHpLeft("inf"); da.atk *= 1 + k; tac.push(`The Second Face: the beast below lashes out too. His guns ${Math.round(k * 100)}% stronger while it is unhurt.`); }
    if (ak === "reverse") tac.push(anDownN("cond") >= 3 ? "Reversal of Fate fails: the Temporal Conduits are down." : `Reversal of Fate: this fight counts for ${Math.round((.5 + anDownN("cond") / 6) * 100)}% against him.`); }
  if (o.k === "up") { const k = (anObjDown("larm") ? .2 : 0) + (anObjDown("rarm") ? .2 : 0) + (1 - anHpLeft("inf")) * .4; da.sh *= 1 - Math.min(.7, k); if (anObjDown("crown")) da.atk *= .85;
    if (k) tac.push(`His shields are ${Math.round(Math.min(.7, k) * 100)}% down: ${[anObjDown("larm") || anObjDown("rarm") ? "his armour is broken" : "", anHpLeft("inf") < 1 ? "the beast below is hurt" : ""].filter(Boolean).join(" and ")}.`); }
  if (o.k === "inf") { const fr = anFree(), brk = !fr && anCharge(T) >= 100, k = (1 - anHpLeft("up")) * .4 + (anObjDown("dcore") ? .2 : 0); da.sh *= 1 - Math.min(.6, k);
    if (brk) tac.push("Its ultimate is charged. The Infernal Manifestation screams, and its chains break."); else if (fr) tac.push("The Infernal Manifestation is free of its chains, and fights with everything it has."); else tac.push(`It fights in its chains, held back. Its ultimate is ${Math.round(anCharge(T))}% charged.`);
    if (k) tac.push(`Its shields are ${Math.round(Math.min(.6, k) * 100)}% down: ${[anHpLeft("up") < 1 ? "the judge above is hurt" : "", anObjDown("dcore") ? "the Dimensional Core is broken" : ""].filter(Boolean).join(" and ")}.`); }
  for (const a of A) { a.atk *= ya.atk; a.sh *= ya.sh; } for (const d of D) { d.atk *= da.atk; d.sh *= da.sh; }
  const res = simulate(A, D); res.anTac = tac; res.anAtk = half ? (o.k === "inf" ? (anFree() ? "infree" : anCharge(T) >= 100 ? "inbreak" : "inchain") : ak) : null; res.anBrk = o.k === "inf" && !anFree() && anCharge(T) >= 100 ? 1 : 0; res.anForm = anWeek(T) >= 8 ? "a" : "s"; return res; }
/* after every fight against a half, won or not */
function anAfter(x, res, rep) { const o = AN_SGB[x.sgk]; if (!o) return; const M = anS(); if (o.k === "up" || o.k === "inf") { M.fx = (M.fx || []).filter(t => now() - t < 2 * 3600e3); M.fx.push(now()); dirty(); }
  if (res.anBrk) anWrite((cur, T2) => { if (cur.free) return null; cur.free = T2; cur.freeBy = G.me; return 1; }).then(v => v && note("The Infernal Manifestation's chains are broken. It is free.", "warn")); }
function anSgWin(x, rep, T) { const o = AN_SGB[x.sgk]; if (!o) return; const A0 = anAtkNow(T), rv = A0 && A0.a[0] === "reverse" ? .5 + anDownN("cond") / 6 : 1;
  anWrite(cur => { cur.obj = cur.obj || {}; cur.hp = cur.hp || {};
    if (o.k === "up" || o.k === "inf") { const max = AN_HP[o.k]; cur.hp[o.k] = Math.min(max * (1 - AN_FLOOR), (+cur.hp[o.k] || 0) + 3 * rv); if (o.k === "inf" && !cur.free) cur.sup = (+cur.sup || 0) + 1; }
    else if (o.k === "chains") { cur.sup = (+cur.sup || 0) + 1; for (let i = 0; i < 7; i++) cur.anc[i] = Math.min(AN_STAB, (+cur.anc[i] || 0) + 2); }
    else cur.obj[o.k] = (+cur.obj[o.k] || 0) + 1; cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return o.k; })
    .then(k => { if (!k) return; const ob = AN_SGB[k]; if (ob.need > 0 && anObjDown(k)) note(`${ob.n} is broken. ${ob.eff}.`, "win"); else if (k === "up" || k === "inf") note(`${ob.n}: ${Math.round(anHpLeft(k) * 100)}% of its strength left${anHpLeft(k) <= AN_FLOOR + .001 ? ". It can't be hurt further until the Breaking" : ""}.`, "win"); }); }
function anSgLoot(x) { const o = AN_SGB[x.sgk] || {}; return o.k === "up" ? { frag: 24, cgold: 4, judg: 1 } : o.k === "inf" ? { frag: 24, temporal: 4, judg: 1 } : o.k === "crown" ? { frag: 14, cgold: 3 } : o.k === "chains" ? { frag: 10, chain: 4 } : o.k === "dcore" ? { frag: 14, temporal: 3, astral: 2 } : /^cond/.test(o.k) ? { frag: 8, temporal: 3 } : /^ganc/.test(o.k) ? { frag: 8, gcore: 3 } : { frag: 10, cgold: 2, alloy: 2 }; }
const anSgRegroup = x => anPrevOn() ? 6e4 : (x.sgk === "up" || x.sgk === "inf") ? 20 * 6e4 : 45 * 6e4;
function anSgInfo(x, T) { const o = AN_SGB[x.sgk], A0 = anAtkNow(T);
  const atk = A0 ? `</dd><dt>His attack now</dt><dd><b>${esc(A0.a[1])}</b> · ${esc(A0.a[2])}<br><small>Counter: ${esc(A0.a[3])} · changes in ${ftime(A0.end - T)}</small>` : "";
  if (o.k === "up" || o.k === "inf") { const h = anHpLeft(o.k), ch = anCharge(T), fr = anFree();
    return `${o.k === "up" ? "The gold judge above. A battle of its own." : "The beast below. A battle of its own."}</dd><dt>Strength</dt><dd><div class="anstab"><i style="width:${h * 100}%"></i></div>${Math.round(h * 100)}% · shared by the whole galaxy; the siege can take it down to ${AN_FLOOR * 100}%${o.k === "inf" ? `</dd><dt>Its chains</dt><dd>${fr ? "Broken. It is free." : `Holding. Its ultimate is <b>${Math.round(ch)}%</b> charged; at 100% the next fight against it is the one where it screams and breaks free. Wins against it, or at the Containment Chains, hold it back.`}` : ""}${atk}</dd><dt>Its force</dt><dd>${anForceTxt(x)}`; }
  return `${esc(o.eff)}</dd><dt>Broken</dt><dd>${o.need ? `<div class="anstab"><i style="width:${Math.min(1, anObjN2(o.k) / o.need) * 100}%"></i></div>${anObjN2(o.k)}/${o.need} wins, shared by the whole galaxy` : "Never: it can be fought again and again"}</dd><dt>Season loot</dt><dd>${Object.entries(anSgLoot(x)).map(([k, v]) => `${v} ${AN_MAT[k][0]}`).join(" · ")}</dd><dt>Its force</dt><dd>${anForceTxt(x)}`; }
/* Celestial Defense Stations (weeks 6 and 7), built by the whole galaxy */
const AN_DEFC = { m: 300000, c: 200000, g: 100000 };
function anDef() { const w = anWeek(now()); if (w < 6 || w > 8) return; if ((+anSt().def || 0) >= 10) { toast("All ten stations are built."); return; } if (!pay(AN_DEFC)) { toast("Not enough resources."); return; } const M = anS(), W = anWk(M, w); W.def = (W.def || 0) + 1; dirty();
  anWrite(cur => { cur.def = Math.min(10, (+cur.def || 0) + 1); cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return cur.def; }).then(v => v && toast(`Celestial Defense Station ${v} of 10 is built.`)); }
Object.assign(AN_OBJ, { 5: [["obj", "Win 4 fights at the siege objectives", 4, 6, { frag: 14, alloy: 3 }], ["ward", "Raise a Gravity Ward", 1, 3, { gcore: 2 }], ["cond", "Defeat 2 Condemned fleets", 2, 3, { alloy: 4 }]],
  6: [["obj", "Win 5 fights at the siege objectives", 5, 7, { frag: 16 }], ["up", "Beat the Upper Manifestation twice", 2, 8, { cgold: 3 }], ["def", "Build a Celestial Defense Station", 1, 5, { astral: 3 }]],
  7: [["inf", "Hold back the Infernal Manifestation 3 times", 3, 8, { temporal: 5, judg: 1 }], ["up", "Beat the Upper Manifestation 3 times", 3, 8, { cgold: 4 }], ["def", "Build 2 Celestial Defense Stations", 2, 6, { frag: 20 }]] });
/* the season page: the siege */
function anSiegeHTML(T) { const w = anWeek(T); if (w < 5 || w > 8) return ""; const st = anSt(), A0 = anAtkNow(T), fr = anFree(), ch = anCharge(T), out = [];
  if (A0) out.push(`<h3>His attack now</h3><div class="anatk"><b>${esc(A0.a[1])}</b><p>${esc(A0.a[2])}</p><small>Counter: ${esc(A0.a[3])}</small><em>Next, in <b data-end="${A0.end}">${ftime(A0.end - T)}</b>: ${esc(A0.next[1])}</em></div>`);
  const bar = (k, nm, sub) => { const h = anHpLeft(k); return `<button class="anhalf ${k}" data-act="hcGo" data-id="ans_${k}"><img src="art/an/anima_${k === "up" ? "upper" : "infernal"}_manifestation.webp" alt="" loading="lazy"><div><b>${nm}</b><div class="anstab"><i style="width:${h * 100}%"></i></div><small>${Math.round(h * 100)}% strength · ${sub}</small></div></button>`; };
  out.push(`<h3>The two manifestations</h3><p class="note">Each half is its own battle. Wear one down and the other's shields fall. The siege can take each to ${AN_FLOOR * 100}%; the rest waits for the Breaking of Eternity.</p><div class="anhalves">${bar("up", "The Upper Manifestation", w >= 6 ? "open to attack" : "opens in week 6")}${bar("inf", "The Infernal Manifestation", w < 7 ? "stirring; opens in week 7" : fr ? "<b class=\"anfree\">unchained</b>" : `in chains · ultimate ${Math.round(ch)}%`)}</div>`);
  if (w >= 7 && !fr) out.push(`<div class="anmeter anult"><div><b>The beast's ultimate</b><span>${Math.round(ch)}%</span></div><i><em style="width:${ch}%"></em></i></div><p class="note">At 100%, the next fight against it is the one where it screams and breaks its chains. Every win against it, or at the Seven Containment Chains, holds it back.</p>`);
  const objs = AN_SGO.filter(o => o.k !== "up" && o.k !== "inf").map(o => { const n = anObjN2(o.k), dn = anObjDown(o.k), open = w >= o.w && o.k !== "heart";
    return `<button class="anobj9${dn ? " down" : ""}${open ? "" : " shut"}" data-act="hcGo" data-id="ans_${o.k}"${open && !dn ? "" : " disabled"}><b>${esc(o.n)}</b><small>${o.k === "heart" ? "Sealed until the Breaking" : !open ? `Opens in week ${o.w}` : dn ? "Broken" : o.need ? `${n}/${o.need}` : "Fight it again and again"}</small><em>${esc(o.eff)}</em></button>`; }).join("");
  out.push(`<h3>The siege objectives</h3><div class="anobjs">${objs}</div>`);
  if (w >= 6) out.push(`<h3>Celestial Defense Stations</h3><p class="note">${+st.def || 0}/10 built by the whole galaxy. Each turns away a tenth of Stellar Extinction now, and they will stand with you in the Breaking of Eternity.</p><button class="btn" data-act="anDef"${(+st.def || 0) >= 10 ? " disabled" : ""}>Build one: ${costHTML(AN_DEFC)}</button>`);
  if (ownerFree() || G.owner) out.push(`<div class="crcfind"><button class="btn" data-act="anCharge">Owner: charge the beast's ultimate</button><button class="btn" data-act="anUnchain">Owner: chain it again</button></div>`);
  out.push(`<h3>His twelve attacks</h3><div class="anatks">${AN_ATK.map(a => `<div class="${a[4] > w ? "shut" : ""}${A0 && A0.a[0] === a[0] ? " now" : ""}"><b>${esc(a[1])}</b><small>${a[4] > 8 ? "The Breaking" : a[4] > w ? `From week ${a[4]}` : esc(a[3])}</small></div>`).join("")}</div>`);
  return out.join(""); }
/* ---- the map: markers round his body, and the chains on the beast ---- */
function anSgBuild(k) { const g = new TH.Group(), S = AN_SG[k], col = pnColN(S.col), gold = new TH.MeshStandardMaterial({ color: 0x6a4a18, emissive: 0xffc860, emissiveIntensity: .35, metalness: 1, roughness: .3 }),
    glow = new TH.MeshBasicMaterial({ color: col, toneMapped: false }), crys = new TH.MeshStandardMaterial({ color: 0x1a1030, emissive: col, emissiveIntensity: .6, metalness: .3, roughness: .2, transparent: true, opacity: .85 }), add = (geo, m) => { const o = new TH.Mesh(geo, m); g.add(o); return o; };
  if (k === "ancondt") { add(new TH.OctahedronGeometry(.8, 0), crys).scale.set(1, 2.2, 1); add(new TH.TorusGeometry(1.2, .06, 6, 32), gold).rotation.x = Math.PI / 2; }
  else if (k === "anganc") { add(new TH.CylinderGeometry(.5, .9, 2.4, 6), new TH.MeshStandardMaterial({ color: 0x14162a, metalness: .8, roughness: .3 })); add(new TH.TorusGeometry(1.3, .08, 6, 32), glow).rotation.x = Math.PI / 2; }
  else if (k === "andcore") { add(new TH.IcosahedronGeometry(1, 1), crys); add(new TH.TorusGeometry(1.6, .05, 6, 40), gold); }
  else if (k === "ancrown" || k === "anarmor" || k === "ancont") { add(new TH.TorusGeometry(1.2, .1, 6, 32), gold).rotation.x = Math.PI / 2; add(new TH.OctahedronGeometry(.4, 0), glow); }
  else add(new TH.SphereGeometry(.35, 10, 8), glow);
  g.add(pnGlowSp(S.col, 5, .35)); g.userData.eng = []; g.userData.engCol = [0xffffff, col]; return g; }
/* the beast's chains, round its lower body on the map: three hoops of links, each in eight pieces. When it breaks free the pieces drift
   slowly apart and fade (about eight seconds); from then on an orange fire glows where they were */
function anChainsTick(R, t, T) { if (!R.body) return; const fr = anFree(), w = anWeek(T);
  if (!R.lc) { const gold = new TH.MeshStandardMaterial({ color: 0x6a4a18, emissive: 0xffc860, emissiveIntensity: .55, metalness: 1, roughness: .28, transparent: true });
    R.lc = new TH.Group(); R.lcP = []; [[.75, -1.7, 1.55, .25], [.85, -2.55, 1.7, -.2], [.4, -3.25, 1.25, .1]].forEach(([cx, cy, r, tl]) => { for (let j = 0; j < 8; j++) {
      const m = new TH.Mesh(new TH.TorusGeometry(r, .07, 6, 10, TAU / 8 * .92), gold); m.rotation.set(Math.PI / 2 + tl, 0, j * TAU / 8); const piv = new TH.Group(); piv.position.set(cx, cy, 0); piv.add(m); R.lc.add(piv); R.lcP.push({ piv, m, a: j * TAU / 8 + TAU / 16, r, tl }); } });
    R.body.add(R.lc); R.lfire = pnGlowSp("#ff5a2a", 4.5, 0); R.lfire.position.set(.9, -2.5, 0); R.body.add(R.lfire); }
  R.lc.visible = w >= 5; if (!R.lc.visible) return;
  const k = fr ? clamp((Date.now() - (R.lcT || (R.lcT = Date.now() - (now() - fr > 3e4 ? 1e9 : 0)))) / 8000, 0, 1) : 0; /* the break plays once, slowly, when you see it happen */
  if (!fr) R.lcT = 0; const ch = anCharge(T) / 100;
  for (const p of R.lcP) { const d = k * k * 1.6; p.piv.children[0].position.set(Math.cos(p.a) * d, Math.sin(k * 3 + p.a) * d * .3, Math.sin(p.a) * d); p.m.rotation.z = p.a - TAU / 16 + k * 1.2; p.m.material.opacity = 1 - k;
    p.m.material.emissiveIntensity = fr ? .55 : .5 + ch * .6 * (.5 + .5 * Math.sin(t * .002 + p.a)); }
  if (k >= 1) R.lc.visible = false; R.lfire.material.opacity = fr ? .35 + .15 * Math.sin(t * .0012) : ch * .2 * (.5 + .5 * Math.sin(t * .0015)); }
setTimeout(() => Object.assign(ACT, { anDef: () => anDef(), anCharge: () => anWrite(cur => { cur.chB = 100; return 1; }), anUnchain: () => anWrite(cur => { cur.free = 0; cur.chB = 0; cur.sup = 0; return 1; }) }), 0);

/* ---- in battle: each half drawn as its painting, its own attacks, and the beast's chains ---- */
const AN_BQ = { anup: "up", aninfc: "infc", aninfb: "infb", aninf: "inf" };
const AN_BIMG = {};
/* Anima's four forms: the owner's picture holds two Animas, sealed (right) and awakened (left), each with a judge above and a beast below */
const AN_FORMS = { sup: ["anima_sealed_upper", [.5, .18]], sinf: ["anima_sealed_lower", [.42, .3]], up: ["anima_upper_manifestation", [.45, .25]], inf: ["anima_infernal_manifestation", [.46, .46]] };
function anBImg(k) { const f = (AN_FORMS[k] || AN_FORMS.up)[0], o = AN_BIMG[f]; if (o) return o.c || null; const O = AN_BIMG[f] = { c: null }, im = new Image();
  im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "destination-in";
    x.save(); x.translate(c.width / 2, c.height * .5); x.scale(1, c.height / c.width); const R = c.width * .5, g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, "#000"); g.addColorStop(.6, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, TAU); x.fill(); x.restore(); O.c = c; } catch (e) {} };
  im.src = "art/an/" + f + ".webp"; return null; }
function anbInit(b) { if (b.anb !== undefined) return b.anb; const i = (b.Q || []).findIndex(q => q && AN_BQ[q.k]); if (i < 0) return b.anb = null; const kind = AN_BQ[b.Q[i].k], r = b.r || {}, end = b.end || 20;
  const ev = []; if (kind === "up") { const a = r.anAtk || "eye"; ev.push({ a, t0: 1.4 }, { a: a === "eye" ? "judge" : "eye", t0: end * .55 }); if (r.anAtk === "face") ev.push({ a: "claw", t0: end * .35 }); }
  else if (kind === "infb") { const u = Math.max(6.5, end * .24); ev.push({ a: "claw", t0: 1.3 }, { a: "surge", t0: u - 4.4 }, { a: "hyper", t0: u - 1.2 }, { a: "scream", t0: u }, { a: "molten", t0: end * .62 }); } /* v904 surge, hyper beam, break */
  else if (kind === "inf") ev.push({ a: "scream", t0: 1.3 }, { a: "surge", t0: end * .36 }, { a: "hyper", t0: end * .36 + 3.2 }, { a: "claw", t0: end * .7 });
  else ev.push({ a: "claw", t0: 1.5 }, { a: "claw", t0: end * .55 });
  return b.anb = { i, kind, ev, ultT: (ev.find(e => e.a === "scream") || {}).t0, shards: null, ban: null }; }
/* gold chain links along a line */
function anLinks(ctx, x0, y0, x1, y1, s, a, ph) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.floor(L / (s * 1.5))), ang = Math.atan2(y1 - y0, x1 - x0); ctx.globalAlpha = a; ctx.lineWidth = Math.max(1, s * .28); ctx.strokeStyle = "#ffcf6a";
  for (let j = 0; j < n; j++) { const u = (j + (ph || 0) % 1) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); if (j % 2) ctx.ellipse(0, 0, s * .8, s * .18, 0, 0, TAU); else ctx.ellipse(0, 0, s * .8, s * .45, 0, 0, TAU); ctx.stroke(); ctx.restore(); } }
const AN_CHL = [[-.62, -.7, .05, .02], [.62, -.72, -.05, .05], [-.6, .25, .55, .1], [-.55, -.15, .6, -.25]]; /* the beast's chains: from (x0,y0) to (x1,y1), as fractions of the painting */
/* the half fills the field behind the fight: the painting, nearly the whole screen, fading into space at the bottom where your fleet is;
   it breathes very slowly. The beast's chains are drawn over it until its scream breaks them */
function anBImgF(k) { const src = anBImg(k), key = k + "F"; if (!src) return null; if (AN_BIMG[key]) return AN_BIMG[key]; const c = document.createElement("canvas"); c.width = src.width; c.height = src.height; const x = c.getContext("2d"); x.drawImage(src, 0, 0);
  /* the source already fades round its edge; soften the bottom further so the fleet sits in open space */ x.globalCompositeOperation = "destination-in"; const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, "#000"); g.addColorStop(.62, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); return AN_BIMG[key] = c; }
function anBack(ctx, b, W, H, t, T, d, lo) { const A = anbInit(b); if (!A) return; const kind = A.kind, up = kind === "up", i = A.i;
  const fade = b.n[i] > 0 ? 1 : b.deadAt[i] != null ? clamp(1 - (T - b.deadAt[i]) / 1.6, 0, 1) : 1; if (fade <= 0) { A.box = null; return; }
  const broke = kind === "inf" || (kind === "infb" && A.ultT != null && T >= A.ultT), fire = !up && broke, aw = (b.r || {}).anForm === "a";
  /* which form: in the siege the sealed judge and the sealed beast; the beast that breaks its chains becomes the awakened, burning beast
     (a slow crossfade as it screams); the Breaking of Eternity brings the awakened judge */
  const fA = up ? (aw ? "up" : "sup") : (kind === "inf" ? "inf" : "sinf"), fB = kind === "infb" ? "inf" : null, mix = fB && broke ? clamp((T - A.ultT) / 1.8, 0, 1) : 0;
  const port = H > W * 1.1, m0 = Math.min(W, H), br = 1 + .015 * Math.sin(t * .00025);
  /* the best crop for each form: the face held at the upper middle of the field, the painting large enough to fill the screen, the body
     rising behind the fight and your fleet small at the bottom edge */
  const place = f => { const img = anBImgF(f), Fp = AN_FORMS[f][1], ar = img ? img.width / img.height : 1.1, isUp = f === "up" || f === "sup", fy = H * (isUp ? .26 : port ? .3 : .32);
    const h = Math.max(H * (isUp ? .86 : port ? .7 : .9), W * 1.04 / ar, isUp ? (H * .97 - fy) / (1 - Fp[1]) : 0), bw = h * ar * br, bh = h * br, cx = clamp(W / 2 + (.5 - Fp[0]) * bw, W - bw / 2, bw / 2), cy = fy + (.5 - Fp[1]) * bh;
    return { img, cx, cy, bw, bh, ex: cx + (Fp[0] - .5) * bw, ey: cy + (Fp[1] - .5) * bh }; };
  const P = place(fA), Q = fB ? place(fB) : null, L = mix > 0 ? Q : P;
  ctx.save();
  for (const [Pl, a] of [[P, 1 - mix], [Q, mix]]) { if (!Pl || a <= 0) continue; ctx.globalAlpha = fade * a; if (Pl.img) ctx.drawImage(Pl.img, Pl.cx - Pl.bw / 2, Pl.cy - Pl.bh / 2, Pl.bw, Pl.bh); else { ctx.globalCompositeOperation = "lighter"; ctx.drawImage(glowSprite(up ? "rgba(255,212,122,1)" : "rgba(255,90,42,1)"), W * .1, H * .05, W * .8, H * .6); ctx.globalCompositeOperation = "source-over"; } }
  if (!lo) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fade * (.12 + .05 * Math.sin(t * .0011)); ctx.drawImage(glowSprite(up ? "rgba(255,212,122,1)" : fire ? "rgba(255,90,42,1)" : "rgba(255,160,90,1)"), L.ex - m0 * .8, L.ey - m0 * .6, m0 * 1.6, m0 * 1.3);
    if (fire) { ctx.globalAlpha = fade * (.22 + .1 * Math.sin(t * .003)) * (kind === "inf" ? 1 : mix); ctx.drawImage(glowSprite("fire"), L.ex - m0 * .45, L.ey - m0 * .1, m0 * .9, m0 * .7); } }
  ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade;
  /* the beast's chains, set round its head wherever the crop puts it: two from above into its neck, one across below its jaw */
  const ex = P.ex, ey = P.ey, CH = [[ex - m0 * .75, ey - m0 * .55, ex - m0 * .12, ey + m0 * .1], [ex + m0 * .75, ey - m0 * .5, ex + m0 * .14, ey + m0 * .08], [ex - m0 * .7, ey + m0 * .3, ex + m0 * .7, ey + m0 * .22]];
  if (!up && !broke) { const pul = kind === "infb" ? .5 + .5 * Math.sin(t * .006) : 0; for (const [x0, y0, x1, y1] of CH) {
      anLinks(ctx, x0, y0, x1, y1, Math.max(4 * d, m0 * .028), .95 * fade, 0); if (pul && !lo) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = pul * .5; ctx.drawImage(glowSprite("rgba(255,120,60,1)"), x1 - m0 * .1, y1 - m0 * .1, m0 * .2, m0 * .2); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; } } }
  if (kind === "infb" && broke) { if (!A.shards) { A.shards = []; for (const [x0, y0, x1, y1] of CH) for (let j = 0; j < 12; j++) { const u = j / 11, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, dx = x - ex, dy = y - ey, Ln = Math.hypot(dx, dy) || 1; A.shards.push({ x, y, vx: dx / Ln * m0 * (.3 + Math.random() * .3), vy: dy / Ln * m0 * (.3 + Math.random() * .3), r: Math.random() * TAU, vr: (Math.random() - .5) * 2 }); } }
    const e = T - A.ultT; if (e < 5) { const k = e / 5; ctx.strokeStyle = "#ffcf6a"; ctx.lineWidth = Math.max(1.5, m0 * .007); for (const s of A.shards) { const x = s.x + s.vx * k, y = s.y + s.vy * k + k * k * m0 * .15; ctx.save(); ctx.globalAlpha = (1 - k) * fade; ctx.translate(x, y); ctx.rotate(s.r + s.vr * e); ctx.beginPath(); ctx.ellipse(0, 0, m0 * .024, m0 * .009, 0, 0, TAU); ctx.stroke(); ctx.restore(); } } }
  /* v904 the glyph prison: a ring of runes round the face of every sealed form, turning slowly; it shatters with the chains */
  if (fA === "sup" || fA === "sinf") { const rr = m0 * (fA === "sup" ? .34 : .4), gx = fA === "sup" ? P.ex : ex, gy = fA === "sup" ? P.ey + m0 * .06 : ey, e = kind === "infb" && broke ? T - A.ultT : -1, k = e < 0 ? 0 : Math.min(1, e / 3), n = 24;
    if (k < 1) { ctx.save(); ctx.font = `${Math.round(m0 * .045)}px serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.shadowColor = "#ffcf6a"; ctx.shadowBlur = 12 * d;
      for (let j = 0; j < n; j++) { const a = j / n * TAU + t * .00012, out = k * k * m0 * (.5 + (j % 5) * .12), x = gx + Math.cos(a) * (rr + out), y = gy + Math.sin(a) * (rr + out) * .82 + k * k * m0 * .2;
        ctx.globalAlpha = fade * (1 - k) * (.6 + .3 * Math.sin(t * .002 + j) + (kind === "infb" && !broke ? .25 * Math.sin(t * .01) : 0)); ctx.fillStyle = j % 4 ? "#ffe2a0" : "#bfe6ff"; ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2 + k * (j % 2 ? 2 : -2)); ctx.fillText("ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ"[j % 24], 0, 0); ctx.restore(); }
      ctx.globalAlpha = fade * (1 - k) * .5; ctx.strokeStyle = "#ffcf6a"; ctx.lineWidth = Math.max(1, m0 * .003); for (const f of [.9, 1.1]) { ctx.beginPath(); ctx.ellipse(gx, gy + k * k * m0 * .2, (rr + k * m0 * .3) * f, (rr + k * m0 * .3) * f * .82, 0, 0, TAU); ctx.stroke(); } ctx.restore(); } }
  { const hq = (b.Q || []).findIndex(q => q && q.k === "anhrt"); if (hq >= 0 && b.n[hq] > 0 && !lo) { const hx2 = P.ex + P.bw * .02, hy2 = P.ey + P.bh * .3, pu = .5 + .5 * Math.sin(t * .004); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fade * (.5 + .4 * pu); ctx.drawImage(glowSprite("rgba(190,230,255,1)"), hx2 - m0 * (.12 + .04 * pu), hy2 - m0 * (.12 + .04 * pu), m0 * (.24 + .08 * pu), m0 * (.24 + .08 * pu)); ctx.globalCompositeOperation = "source-over"; } }
  ctx.restore(); A.box = { cx: L.cx, cy: L.cy, w: L.bw * .5, h: L.bh * .8 }; A.eye = { x: L.ex, y: L.ey + L.bh * (up ? .01 : .06) }; /* his eyes; the beast's maw */ }
/* its squad: nothing to draw (the painting is the half); hits land across its body */
function anbSq(ctx, b, q, i, cx0, cy0, L, WH) { const A = anbInit(b); if (!A) return false; (b.geo || (b.geo = []))[i] = Object.assign((b.geo || [])[i] || {}, { L: WH[0] * .3 }); return true; }
function anAtkDraw(ctx, b, scr, T, W, d, lo, t, H) { const A = anbInit(b); if (!A || !A.box) return; const B = A.box, foes = []; (b.Q || []).forEach((q, j) => { if (q && q.side !== b.Q[A.i].side && b.n[j] > 0 && scr[j]) foes.push(scr[j]); });
  const fc = foes.length ? { x: foes.reduce((s, p) => s + p.x, 0) / foes.length, y: foes.reduce((s, p) => s + p.y, 0) / foes.length } : { x: W / 2, y: H * .8 }, gl = (c, x, y, r, a) => { ctx.globalAlpha = a; ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  for (const m of A.ev) { const D = m.a === "scream" ? 3.4 : m.a === "surge" ? 3.4 : m.a === "hyper" ? 2.2 : m.a === "eye" || m.a === "molten" ? 2.6 : 2.2, u = (T - m.t0) / D; if (u < 0 || u > 1) continue; const fade = Math.min(1, u / .1, (1 - u) / .2);
    if (!m.s) { m.s = 1; const pan = clamp(B.cx / W * 2 - 1, -1, 1); try { hcSfx(m.a === "chains" || m.a === "collapse" || m.a === "weight" ? "pull" : m.a === "judge" || m.a === "extinct" || m.a === "reverse" ? "hymn" : m.a === "claw" ? "scythe" : "silence", pan); } catch (e) {}
      const nm = m.a === "scream" ? "The Dimensional Scream" : m.a === "surge" ? "Infernal Surge" : m.a === "hyper" ? "Hyper Beam of Eternity" : m.a === "claw" ? "Infernal Claws" : m.a === "molten" ? "Molten Beam" : (AN_ATKB[m.a] || [0, ""])[1];
      if (nm) A.ban = { txt: nm, sub: m.a === "scream" && A.kind === "infb" ? "Its chains break" : "", t, big: m.a === "scream" }; b.slowUntil = Math.max(b.slowUntil || 0, t + (m.a === "scream" ? 2400 : 900)); if (m.a === "scream") { b.shake = Math.max(b.shake || 0, 22 * d); b.flash = Math.max(b.flash || 0, .45); try { SFX.blast && SFX.blast(2, 0); } catch (e) {} } }
    const hx = A.eye ? A.eye.x : B.cx, hy = A.eye ? A.eye.y : B.cy;
    if (m.a === "eye" || m.a === "molten") { const c = m.a === "eye" ? "rgba(200,230,255,1)" : "rgba(255,110,40,1)"; if (u < .4) gl(c, hx, hy, B.w * .08 * (1 + u * 4), .8 * fade); else { const k = (u - .4) / .6, ww = (10 + 16 * Math.sin(Math.PI * k)) * d; ctx.globalAlpha = .85 * fade; ctx.strokeStyle = c; ctx.lineWidth = ww; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(fc.x + Math.sin(k * 3) * W * .08, fc.y); ctx.stroke(); ctx.strokeStyle = "#fff"; ctx.lineWidth = ww * .35; ctx.stroke(); gl(c, fc.x, fc.y, W * .12, .6 * fade); } }
    else if (m.a === "chains" || m.a === "soul") { ctx.globalCompositeOperation = "source-over"; for (const p of foes.slice(0, 5)) anLinks(ctx, hx, hy, hx + (p.x - hx) * Math.min(1, u * 2.2), hy + (p.y - hy) * Math.min(1, u * 2.2), 5 * d, .9 * fade, -T * 2); ctx.globalCompositeOperation = "lighter"; if (m.a === "soul") for (const p of foes.slice(0, 4)) { ctx.globalAlpha = .7 * fade; ctx.strokeStyle = "rgba(190,170,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.arc(p.x, p.y, 26 * d, T * 2, T * 2 + 4.5); ctx.stroke(); } }
    else if (m.a === "collapse" || m.a === "weight") { for (let j = 0; j < 4; j++) { const k = (u * 1.5 + j * .25) % 1, r = W * .25 * (1 - k); ctx.globalAlpha = (1 - k) * .5 * fade; ctx.strokeStyle = m.a === "weight" ? "rgba(122,138,255,1)" : "rgba(176,128,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.ellipse(fc.x, fc.y, r, r * .5, 0, 0, TAU); ctx.stroke(); } gl("rgba(40,0,80,1)", fc.x, fc.y, W * .08, .5 * fade); }
    else if (m.a === "judge") { for (const p of foes.slice(0, 6)) { ctx.globalAlpha = .7 * fade; const g = ctx.createLinearGradient(p.x, 0, p.x, p.y); g.addColorStop(0, "rgba(255,240,200,0)"); g.addColorStop(1, "rgba(255,240,200,.9)"); ctx.fillStyle = g; ctx.fillRect(p.x - 9 * d, 0, 18 * d, p.y); gl("rgba(255,240,200,1)", p.x, p.y, 30 * d, .8 * fade); } }
    else if (m.a === "extinct" || m.a === "scream" || m.a === "invert") { const c = m.a === "scream" ? "rgba(255,90,42,1)" : m.a === "invert" ? "rgba(176,128,255,1)" : "rgba(255,214,140,1)", x0 = m.a === "extinct" ? W * .5 : hx, y0 = m.a === "extinct" ? H * .12 : hy;
      if (m.a === "extinct" && u < .35) gl("rgba(255,240,200,1)", x0, y0, W * .06 * (1 - u / .35 * .7), .9); else { const k = m.a === "extinct" ? (u - .35) / .65 : u; for (let j = 0; j < 3; j++) { const r = W * (.1 + 1.1 * k) * (1 - j * .12); ctx.globalAlpha = (1 - k) * .7 * fade; ctx.strokeStyle = c; ctx.lineWidth = (6 - j * 2) * d; ctx.beginPath(); ctx.ellipse(x0, y0, r, r * .6, 0, 0, TAU); ctx.stroke(); } } }
    else if (m.a === "claw" || m.a === "face") { const k = clamp(u / .5, 0, 1); for (const [n, p] of foes.slice(0, 2).entries()) for (let j = 0; j < 3; j++) { const ox = (j - 1) * 14 * d, x0 = p.x - 40 * d + ox, y0 = p.y - 40 * d, x1 = p.x + 40 * d + ox, y1 = p.y + 40 * d;
        ctx.globalAlpha = .9 * fade; ctx.strokeStyle = "rgba(255,120,60,1)"; ctx.lineWidth = 4 * d; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); ctx.stroke(); } }
    else if (m.a === "surge") { /* energy from the whole field spiralling into its maw; its glow builds */ for (let j = 0; j < 46; j++) { const s = (j * 97) % 46 / 46, k = (u * 1.7 + s) % 1, rr = W * .9 * (1 - k), a = j * 2.4 + u * 7; gl(j % 3 ? "rgba(255,170,90,1)" : "rgba(255,240,210,1)", hx + Math.cos(a) * rr, hy + Math.sin(a) * rr * .6, (2 + 3 * k) * d, .85 * fade * k); }
      gl("rgba(255,120,50,1)", hx, hy, W * (.06 + .22 * u), .5 + .4 * u); gl("rgba(255,250,235,1)", hx, hy, W * .05 * (1 + 2 * u), .7 * u); b.shake = Math.max(b.shake || 0, 3 * d * u); }
    else if (m.a === "hyper") { /* the hyper beam: through the fleet and off the edge of the field */ const k = Math.min(1, u / .12), dx = fc.x - hx, dy = fc.y - hy, Lb = Math.hypot(dx, dy) || 1, ex = hx + dx / Lb * Math.max(W, H) * 1.6, ey = hy + dy / Lb * Math.max(W, H) * 1.6, wd = (W * .09) * (u < .7 ? 1 : 1 - (u - .7) / .3) * k;
      if (!m.fl) { m.fl = 1; b.flash = Math.max(b.flash || 0, .6); b.shake = Math.max(b.shake || 0, 26 * d); b.slowUntil = Math.max(b.slowUntil || 0, t + 1400); try { SFX.blast && SFX.blast(2.2, 0); } catch (e) {} }
      ctx.lineCap = "round"; for (const [c, wm, al] of [["rgba(255,80,20,1)", 1.8, .35], ["rgba(255,150,60,1)", 1, .7], ["rgba(255,250,235,1)", .38, 1]]) { ctx.globalAlpha = al * fade; ctx.strokeStyle = c; ctx.lineWidth = wd * wm; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(ex, ey); ctx.stroke(); }
      gl("rgba(255,250,235,1)", hx, hy, wd * 2.2, fade); for (const p of foes.slice(0, 6)) gl("rgba(255,150,60,1)", p.x, p.y, wd * 1.4, .7 * fade); }
    else if (m.a === "reverse") { for (let j = 0; j < 14; j++) { const a = j / 14 * TAU - u * 4, r = B.w * (.6 - .4 * u); gl("rgba(255,214,140,1)", hx + Math.cos(a) * r, hy + Math.sin(a) * r * .6, 5 * d, .8 * fade); } }
    else if (m.a === "agony") { gl("rgba(255,40,40,1)", fc.x, fc.y, W * .3, .25 * fade); } }
  ctx.restore();
  if (A.ban && t - A.ban.t < 2600) { const k = (t - A.ban.t) / 2600, a = Math.min(1, k / .1, (1 - k) / .25); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = "center"; let fs = (A.ban.big ? 17 : 13) * d; ctx.font = `700 ${Math.round(fs)}px system-ui,sans-serif`; const tw = ctx.measureText(A.ban.txt.toUpperCase()).width; if (tw > W * .7) { fs *= W * .7 / tw; ctx.font = `700 ${Math.round(fs)}px system-ui,sans-serif`; } ctx.fillStyle = A.ban.big ? "#ffb08a" : "#ffe0a0";
    ctx.shadowColor = "rgba(0,0,0,.9)"; ctx.shadowBlur = 8 * d; ctx.fillText(A.ban.txt.toUpperCase(), W / 2, H * .22); if (A.ban.sub) { ctx.font = `600 ${Math.round(fs * .75)}px system-ui,sans-serif`; ctx.fillStyle = "#ffd47a"; ctx.fillText(A.ban.sub.toUpperCase(), W / 2, H * .22 + fs * 1.4); } ctx.restore(); } }
setTimeout(() => { try { const st = document.createElement("style"); st.textContent = `.anatk{flex:none;padding:10px 12px;border-radius:11px;border:1px solid rgba(232,194,106,.4);background:rgba(40,26,8,.55)}.anatk b{color:#ffd47a}.anatk p{margin:4px 0}.anatk small{display:block;opacity:.8}.anatk em{display:block;margin-top:6px;font-style:normal;opacity:.7;font-size:12px}
.anhalves{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none}.anhalf{display:flex;flex-direction:column;gap:6px;padding:0 0 8px;border-radius:11px;overflow:hidden;border:1px solid rgba(232,194,106,.35);background:rgba(20,14,6,.6);color:inherit;font:inherit;text-align:left;cursor:pointer}.anhalf img{width:100%;aspect-ratio:16/11;object-fit:cover}.anhalf>div{padding:0 9px}.anhalf.inf{border-color:rgba(255,122,58,.45)}.anhalf small{font-size:11px;opacity:.8}.anfree{color:#ff7a3a}
.anult i em{background:linear-gradient(90deg,#ff7a3a,#ff2a2a)!important}.anobjs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;flex:none}.anobj9{display:flex;flex-direction:column;gap:3px;text-align:left;padding:8px 9px;border-radius:10px;border:1px solid rgba(232,194,106,.3);background:rgba(30,22,8,.5);color:inherit;font:inherit;cursor:pointer}.anobj9 b{font-size:12px}.anobj9 small{font-size:11px;color:#ffd47a}.anobj9 em{font-style:normal;font-size:11px;opacity:.65}.anobj9.down{opacity:.55}.anobj9.down small{color:#8f8}.anobj9.shut{opacity:.45;cursor:default}
.anatks{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;flex:none}.anatks>div{padding:7px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}.anatks>div b{display:block;font-size:12px}.anatks>div small{font-size:11px;opacity:.7}.anatks>.shut{opacity:.45}.anatks>.now{border-color:#ffd47a;background:rgba(255,212,122,.1)}`; document.head.appendChild(st); } catch (e) {} }, 0);
