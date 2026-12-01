/* v923 the Boss Lab: every one of Anima's fights, played as the real battle (anFight) with your own fleet, or a 400-battleship test fleet if you have none */
const AN_LAB_X = () => { const L = (typeof AN_SGX !== "undefined" ? AN_SGX : []).map(x => ({ x, n: x.name }));
  for (const m of ["anexec", "anwyrm", "ansent", "anfrac", "ancdrea"]) if (AL[m] && AN_M[m]) L.push({ x: { id: "anlab_" + m, kind: "pirate", mon: m, lvl: 45, name: AL[m].n, a0: 0 }, n: AL[m].n }); return L; };
function anLabFights(row, b) { try { return row("⚔", "Anima's fights", "Each one played as the real battle, against your fleet at home (400 battleships and 20 Cube Destroyers if you have none). Nothing is saved.",
  AN_LAB_X().map((o, i) => b("anLabFight", String(i), o.n.replace(/^Anima, the /, ""))).join("")); } catch (e) { return ""; } }
ACT.anLabFight = d => { if (!ownerFree() && !duelOwner()) return; const o = AN_LAB_X()[+d.k]; if (!o) return; const x = o.x;
  const mine = {}; for (const k in S.ships || {}) if (S.ships[k] > 0 && SH[k] && SH[k].atk > 0) mine[k] = S.ships[k]; const n = Object.keys(mine).length ? mine : { battleship: 400, eclipse: 20 };
  let res = null; try { res = anFight(x, { n, arrive: now(), allies: null }); } catch (e) { console.error(e); }
  if (!res) { toast(`${o.n}: this fight could not be built here (${x.mon}).`, "bad"); return; }
  const rep = mkRep({ at: now(), kind: "attack", test: 1, title: `Lab · Hunt: ${x.name}`, aUids: [G.me], aName: S.homeName + " Fleet", dName: x.name, mon: x.mon, elAff: elAffRep(MON_EL[x.mon]), lvl: x.lvl, ptype: "desert", fortL: 0, alien: true, pirate: true,
    start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA: lossesOf(res.start.a, res.aLeft), lossD: lossesOf(res.start.d, res.dLeft) });
  if (res.anAtk) rep.anAtk = res.anAtk; if (sheet) closeSheet(); playBattle(rep); };
