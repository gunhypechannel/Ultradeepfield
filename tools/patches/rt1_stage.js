/* v1318 EVERY BOSS SET HAS ITS LEGENDARY AND CELESTIAL PIECES, AND LATER SETS ARE BETTER (owner: "every boss set should have a legendary
   and celestial version, some sets should be progressively better for later game sets").
   Every boss, Great Star and invasion set (kinds s, i, g; the 11 world-boss sets and the Titans keep their own rules) has a tier, I (early
   game) to VIII (endgame), from the game's own strength data: boss level, hull, sections, the week it comes and a realm's recommended
   power. The server holds the same table (public.inv_stage, tools/sql/rt_v1.sql) and rolls every rarity from Rare to Celestial by it;
   rt2_tier.js shows the tier and the odds. Here, before FS_SETS is built from BSET, each of these sets' 2/4/6/8 bonuses is multiplied by
   its tier's factor (I x1, II x1.1, III x1.2, IV x1.25, V x1.35, VI x1.45, VII x1.5, VIII x1.6, rounded to the nearest half point), so the
   Set Book, the Locker, the flagship's stats and battles all read the same numbers. */
const RT_STAGE = {
  mhive: 1, mnexus: 1, mal1: 1, mal2: 1, malpha: 1, cmarsh: 1, gsaur: 1, gskesh: 1,
  mal3: 2, mal4: 2, mcnx: 2, mproto: 2, cmatron: 2, coracle: 2, ctyrant: 2, ctide: 2, ncmd: 2, nsarn: 2, nkade: 2, nmirex: 2, ncalyx: 2, nhollow: 2, nnull: 2, nvire: 2, nixion: 2, gsoru: 2, gscald: 2,
  momega: 3, cpale: 3, ckbreak: 3, cbehem: 3, ckorvax: 3, nark: 3, nkmer: 3, nksol: 3, nkreq: 3, nkthr: 3, ncont: 3, gsveil: 3, gshalc: 3,
  ccrown: 4, neterm: 4, gswarden: 4, gsnadir: 4,
  nprime: 5, qark: 5, qcantor: 5, qchoir: 5, afrac: 5, acond: 5, wgrav: 5, wign: 5, wauri: 5, wvolt: 5, wvir: 5, gsshroud: 5, gsloom: 5,
  qeater: 6, qgate: 6, qfirst: 6, ecnex: 6, eintel: 6, eaeth: 6, andrea: 6, asent: 6, gsouro: 6, gscrown: 6,
  qsov: 7, ecolos: 7, etyrant: 7, aexec: 7, aanima: 7, aultc: 7, apunish: 7,
  awyrm: 8, aupx: 8, ainfx: 8, uvae: 8, uaex: 8, ukhz: 8, umed: 8 };
const RT_F = [1, 1, 1.1, 1.2, 1.25, 1.35, 1.45, 1.5, 1.6], RT_RN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const rtStage = k => RT_STAGE[k] | 0;
/* v1318 (owner: "Fully assembled sets should be the goal and some sets should only work for commander levels, 5,10,15, 20, etc").
   The commander level a set's bonuses need: tier I Lv 5, II 10, III 15, IV 20, V 30, VI 40, VII 50, VIII 60 (the game's own boss levels
   run 5-52 and the commander cap is 100, so the later tiers step by 10). World-boss sets 35-55 by their HP, Titans 45-60 by their level
   (40-51), the Collective's Cubes 15; hunts, patrols and pirates none. Below it the pieces still drop, trade, show and can be worn. The
   server holds the same levels (inv_stage.lv). */
const RT_LVS = [0, 5, 10, 15, 20, 30, 40, 50, 60];
const RT_LV = Object.assign({ bwar: 35, bcol: 35, bbrd: 35, bovl: 35, btyr: 40, bdev: 40, bomg: 40, bwym: 45, bkrk: 45, blev: 45, bpen: 55,
  tsol: 45, tves: 45, tnex: 45, txer: 45, taur: 50, tshv: 50, tqtz: 50, ttha: 50, tifx: 55, tniv: 55, tvor: 55, tcq: 60, xcube: 15 },
  Object.fromEntries(Object.entries(RT_STAGE).map(([k, s]) => [k, RT_LVS[s]])));
/* the full set is the prize: 2 and 4 pieces give half of what they did, 6 about two thirds, and 8 the rest of today's total plus 8%
   (a stat whose share at 8 would be under 1 point joins the 6 instead). Every boss set (world bosses, Titans, monsters, stars, invasions,
   hunts, patrols), before the tier factor. */
const rtH = v => Math.round(v * 2) / 2;
function rtRebal(b) { if (!Array.isArray(b) || b.map(x => x[0]).join() !== "2,4,6,8") return b; const T = {}; for (const [, o] of b) for (const a in o) T[a] = (T[a] || 0) + o[a];
  const m = (o, x) => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, Math.max(.5, rtH(v * x))])), n2 = m(b[0][1], .5), n4 = m(b[1][1], .5), n6 = m(b[2][1], .67), n8 = {};
  for (const a in T) { const r = rtH(T[a] * 1.08 - (n2[a] || 0) - (n4[a] || 0) - (n6[a] || 0)); if (r >= 1) n8[a] = r; else if (r > 0) n6[a] = rtH((n6[a] || 0) + r); }
  return [[2, n2], [4, n4], [6, n6], [8, n8]]; }
for (const k in BSET) { const B = BSET[k]; if (!B || !Array.isArray(B.b) || B.bOld) continue; B.bOld = B.b; B.b = rtRebal(B.b); }
for (const k in RT_STAGE) { const B = BSET[k]; if (!B || !Array.isArray(B.b) || B.b0) continue; const f = RT_F[RT_STAGE[k]];
  B.b0 = B.b; B.b = B.b.map(([n, o]) => [n, Object.fromEntries(Object.entries(o).map(([a, v]) => [a, Math.round(v * f * 2) / 2]))]); }
