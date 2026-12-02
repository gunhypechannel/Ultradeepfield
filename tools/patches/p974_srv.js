/* ---------- v974 the great bosses scale to the server (owner: "what kind of clever plan do we have for scaling bosses against server. the
   bosses dont always have to die, only with enough heavy fleets in the server hitting multiple times" ... "this should be the case for all
   titans, bosses, super bosses" ... "build it all") ----------
   1. The server's strength: the commanders seen in the last three days. A small server counts as 1; a crowded one makes every boss
      tougher (the square root of commanders per 8, up to 2.5): each attack takes that much less of it.
   2. No one fleet carries it: each commander's own attacks on the same boss count for less the more of them they make this cycle
      (the 7th hits half as hard as the 1st), so a boss falls to many heavy fleets, not one.
   3. It recovers when left alone: an hour after its last hit, a world boss or a Titan heals a section an hour (never past full, never
      once it has fallen), so it only falls under sustained pressure. A boss that is not brought down simply survives its cycle.
   The stress test keeps the server factor but not the personal one (it stands for one attack among many). */
const SRV_ACT = 3 * 864e5, SRV_REG0 = 36e5, SRV_REGI = 36e5;
function srvK() { const T = now(); let n = 0; for (const u in (G.players || {})) { const p = G.players[u]; if (p && +p.last && T - p.last < SRV_ACT) n++; } return clamp(Math.sqrt(Math.max(1, n) / 8), 1, 2.5); }
function srvMine(key, cyc) { if (G.stress && G.stress.busy) return 0; const M = S.bossN || (S.bossN = {}), e = M[key]; return e && e.c === cyc ? e.n : 0; }
function srvCount(key, cyc) { if (G.stress && G.stress.busy) return; const M = S.bossN || (S.bossN = {}), e = M[key]; M[key] = { c: cyc, n: (e && e.c === cyc ? e.n : 0) + 1 }; try { dirty(); } catch (x) {} }
const srvFall = n => 1 / (1 + n / 6);
function srvShare(key, cyc) { return srvFall(srvMine(key, cyc)) / srvK(); }
/* world bosses and super bosses: the share one attack aims at is scaled (never under one segment, as before) */
{ const f0 = wbFightRise; wbFightRise = function (mkA, mkD, k, n0) { if (typeof PN_FX !== "undefined" && PN_FX[k] && BMV[k] && n0 === 1) return f0(mkA, mkD, k, n0);
    const key = Object.keys(WB).find(x => WB[x].k === k) || k, cyc = wbCyc ? (wbG2(key) ? wbCyc2(now()) : wbCyc(now())) : 0, m = srvShare(key, cyc), S0 = WB_SH.slice();
    WB_SH[0] *= m; WB_SH[1] *= m; WB_SH[2] *= m; try { return f0(mkA, mkD, k, n0); } finally { WB_SH[0] = S0[0]; WB_SH[1] = S0[1]; WB_SH[2] = S0[2]; srvCount(key, cyc); } }; }
{ const f0 = sbFightRise; sbFightRise = function (mkA, mkD, n0, cap, m) { const key = "sb_" + mkD.k, cyc = typeof sbCycNow === "function" ? sbCycNow(mkD.k) : Math.floor(now() / (7 * 864e5));
    try { return f0(mkA, mkD, n0, cap, (m || 1) * srvShare(key, cyc)); } finally { srvCount(key, cyc); } }; }
/* the Titans: a win breaks its sections scaled the same way, the remainder carried over on the Titan itself (t.part) */
let PN_DD = 1, PN_PART = 0;
function pnSrvDmg(t, dmg, k) { const cyc = t.r || 0, sh = srvShare("pn_" + k, cyc); srvCount("pn_" + k, cyc); const v = (+t.part || 0) + dmg * sh, n = Math.floor(v + 1e-6); t.part = Math.round((v - n) * 1000) / 1000; PN_DD = n; PN_PART = t.part; return n; }
