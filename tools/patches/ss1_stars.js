/* v1288 GREAT STAR SETS AND INVASION SETS (owner: "make sets themed after all 17 stars, and also highly unique loot sets for each
   invasion theme"; the game has 12 Great Stars, so 12 star sets for now).
   Great Stars: one 8-piece set per star, named after the star, in the star's own colours, found only by beating that star's guardians
   (not another alliance's garrison). Kind "g": a win 22%, a beaten-back attack that still hurt the guardians 6%; no rarity cap.
   Wearing 6 / 8 pieces of a star's set gives Nemesis against that star's guardians (+5% / +10% weapons and shields), as the monster sets do.
   Invasions: one set per invasion theme, found in a fight with ANY foe of that invasion (on top of the foe's own set). The four faction
   sets already in the game become the invasion sets (keys and pieces kept: ctide, ncont, qchoir, eaeth) and two are new (mproto for the
   Mimic Protocol, apunish for the Neverending Punishment, Anima's chapter). Kind "i": a win 6%, damage to a boss only 2%; no rarity cap.
   Only these six sets have INVASION BANE: 4 worn = +10% weapons against that invasion's foes, 8 worn = +15% weapons and +15% shields
   against them, on top of the set bonuses and Nemesis. Their signature weapon is the "<set> Bane" weapon, and their signature weapon
   colour (wc_<set>) alternates between the invasion's two colours.
   Sources: "m:#gs<i>" (star i) and "m:#i<theme>" (theme: mim crc cn hc an aet); the server maps them in inv_mset (tools/sql/ss_v1.sql). */
/* [key, name (the star's, no leading "The"), primary, secondary, third, signature] in GS_DEF order; colours are the star's own */
const SS_GS = [["gsaur", "Aurelis", "prod", "shd", "atk", "pulse"], ["gskesh", "Ember of Kesh", "gath", "atk", "prod", "lance"], ["gsoru", "Twins of Oru", "cargo", "spd", "shd", "missiles"],
  ["gscald", "Caldera", "spd", "atk", "shd", "lance"], ["gsveil", "Thessaly's Veil", "rsch", "shd", "hul", "pulse"], ["gshalc", "Halcyon", "bld", "hul", "prod", "pulse"],
  ["gswarden", "Pale Warden", "shd", "hul", "boss", "pulse"], ["gsnadir", "Nadir's Eye", "atk", "spd", "boss", "lance"], ["gsshroud", "Shroud", "hul", "shd", "atk", "missiles"],
  ["gsloom", "Loom", "prod", "bld", "rsch", "pulse"], ["gsouro", "Ouroboros", "boss", "atk", "hul", "lance"], ["gscrown", "Crown of Ash", "atk", "shd", "hul", "missiles"]];
/* invasion theme -> [set, name, colour, second colour, how the game names its foes, primary, secondary, third, signature]; the first letter
   of a monster set's key tells its invasion (m Mimic, c Carcinid, n Continuum, q Hollow Choir, a Anima, e Aetherion) */
const SS_INV = { mim: ["mproto", "Mimic Protocol", "#4fd0ff", "#e6fcff", "the Mimic Protocol", "hul", "shd", "atk", "missiles"],
  crc: ["ctide", null, null, "#ffd07a", "the Carcinid"], cn: ["ncont", null, null, "#ffd2a0", "the Continuum"], hc: ["qchoir", null, null, "#b89aff", "the Hollow Choir"],
  an: ["apunish", "Neverending Punishment", "#ffd47a", "#9fd4ff", "Anima's Neverending Punishment", "boss", "atk", "shd", "lance"], aet: ["eaeth", null, null, "#ff4a5a", "the Aetherion"] };
const SS_TH_L = { m: "mim", c: "crc", n: "cn", q: "hc", a: "an", e: "aet" }, SS_SET_TH = {};
const ssBon = (p, q, r) => [[2, { [p]: 3 }], [4, { [q]: 3 }], [6, { [p]: 3, [r]: 2 }], [8, { [q]: 3, [r]: 3 }]];
GS_DEF.forEach((D, i) => { const [k, n, p, q, r, sig] = SS_GS[i]; MS_KIND[k] = "g"; BSET[k] = { n, src: ["m:#gs" + i], col: D.c[1], col2: D.c[2], sig, b: ssBon(p, q, r), gs: i }; });
for (const th in SS_INV) { const [k, n, col, col2, , p, q, r, sig] = SS_INV[th]; SS_SET_TH[k] = th;
  if (!BSET[k]) BSET[k] = { n, src: [], col, sig, b: ssBon(p, q, r) };
  else { const row = MS_DEF.find(x => x[0] === k); if (row) BSET[k].b = ssBon(row[5], row[6], row[7]); } /* the faction sets keep their stats, 8 worn now as strong as a boss set */
  MS_KIND[k] = "i"; BSET[k].col2 = col2; BSET[k].inv = th; BSET[k].src = BSET[k].src.concat(["m:#i" + th]); }
/* a monster's invasion, from the set its fights find (the Carcinid season's Kraken shares the world boss's set) */
function ssThOfMon(mon) { if (!mon) return null; if (mon === "wkraken") return "crc"; const set = BSRC["m:" + mon]; return set && SS_TH_L[set[0]] || null; }
/* the invasion set's find for a fight (null when the foe's own set already is that invasion's set) */
function ssInvOf(rep) { if (!rep || rep.__ss) return null; const m = msKeyOf(rep); if (!m || !/^m:[^#]/.test(m.key)) return null; const th = ssThOfMon(m.key.slice(2)); if (!th) return null;
  const set = SS_INV[th][0]; return set === m.set ? null : { key: "m:#i" + th, set, seg: m.seg, kill: m.kill, el: false, pt: false }; }
/* a Great Star report: its guardians (rep.alien), beaten (kill) or worn down (damage) */
setTimeout(() => {
  const k0 = msKeyOf; msKeyOf = function (rep) { if (rep && rep.__ss) return rep.__ss;
    if (rep && rep.gsI != null && !rep.test) { if (!rep.alien || !GS_DEF[rep.gsI]) return null; const key = "m:#gs" + rep.gsI, win = rep.winner === "a", hurt = !win && Object.values(rep.lossD || {}).some(v => v > 0);
      return win || hurt ? { key, set: BSRC[key], seg: 1, kill: win, el: false, pt: false } : null; }
    return k0.apply(this, arguments); };
  const s0 = msSrcName; msSrcName = function (k) { const m = String(k).slice(2); let r;
    if ((r = /^#gs(\d+)$/.exec(m)) && GS_DEF[+r[1]]) return `${GS_DEF[+r[1]].gn} at ${GS_DEF[+r[1]].n}`; if ((r = /^#i(\w+)$/.exec(m)) && SS_INV[r[1]]) return SS_INV[r[1]][4]; return s0.apply(this, arguments); };
  const c0 = msChance; msChance = function (set, kill, el, pt, key) { const k = MS_KIND[set]; if (k === "g") return kill ? .22 : .06; if (k === "i") return kill ? .06 : .02; return c0.apply(this, arguments); };
  /* after the foe's own find, the invasion's (the same daily cap; waits for the inventory like the first) */
  const f0 = msFind; msFind = function (rep) { if (rep && !rep.__ss && typeof invOn === "function" && invOn() && !INV.ready) { invLater(() => msFind(rep)); return; }
    f0.apply(this, arguments); try { const m2 = ssInvOf(rep); if (m2) f0({ __ss: m2 }); } catch (e) { console.warn("ss", e); } };
  const g0 = csSigRoll; if (typeof g0 === "function") csSigRoll = async function (rep) { await g0.apply(this, arguments); try { const m2 = ssInvOf(rep); if (m2) await g0({ __ss: m2, id: "i" + (rep.id || rep.at || now()) }); } catch (e) {} };
  /* Bane on top of Nemesis wherever the fight uses techElVs (monsters of every invasion) */
  const n0 = msNemX; msNemX = function (t, x) { return ssBane(n0.apply(this, arguments), x); };
  for (const th in SS_INV) { const k = SS_INV[th][0]; if (FS_LOOK[k]) FS_LOOK[k][2] = `${BSET[k].n} Bane ${FS_LOOK[k][1] === "lance" ? "lance" : FS_LOOK[k][1] === "pulse" ? "shockwave" : "missile swarm"}`; }
}, 0);
MS_GROUPS.splice(2, 0, ["g", "Great Stars"]); MS_GROUPS.splice(4, 0, ["i", "Invasions"]);
/* INVASION BANE: the invasion set worn 4 (+1 weapons = +10%) or 8 (+1.5 weapons and shields) against that invasion's foes */
function ssBaneN(th) { try { const set = SS_INV[th] && SS_INV[th][0]; if (!set || !fsOn()) return 0; return fsSetCounts(fsEquipped(fsOf()))[set] || 0; } catch (e) { return 0; } }
function ssBane(t, x, th) { try { th = th || (x && ssThOfMon(x.mon)); if (!th) return t; const w = ssBaneN(th); if (w < 4) return t;
    return w >= 8 ? Object.assign({}, t, { weapons: (t.weapons || 0) + 1.5, shields: (t.shields || 0) + 1.5 }) : Object.assign({}, t, { weapons: (t.weapons || 0) + 1 }); } catch (e) { return t; } }
function ssBaneTxt(k, n) { const th = BSET[k] && BSET[k].inv; if (!th) return ""; const who = SS_INV[th][4];
  return n === 8 ? ` · Invasion Bane: weapons and shields +15% vs ${who}` : n === 4 ? ` · Invasion Bane: weapons +10% vs ${who}` : ""; }
/* Nemesis against a Great Star's guardians: its set worn 6 / 8 */
function ssGsNem(t, i, held) { if (held) return t; try { return bsNem(t, "m:#gs" + i); } catch (e) { return t; } }
