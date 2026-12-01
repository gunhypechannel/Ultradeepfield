"""v928: the Titans back on their sculpted models in battle (owner: "if that's how they look I want them sculpted through our pipeline
like all the other bosses again"): no painting behind them and no imported model; the sculpt from tools/sculpt/pn_*.py, drawn as the
largest thing on the field (MIM_HULL 5.6, above the Cube Destroyer's 4.3); their four slow, heavy attacks now come from the model.
Anima's fights keep the full-screen painting. The Cube Destroyer turns about three times slower and fires a third as often
(owner: "should turn slower and far less frequently"), and holds its aim through small changes. Anima's fights are back in the
stress tests, played as the real battles (anFight) against the stress fleet."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 927;", "const GAME_V = 928;")
# --- the Titans: sculpted models, not paintings or imported models
rep("Object.assign(BOSS_GLB, PN_GLB);", "Object.assign(BOSS_GLB, PN_GLB); for (const k in PN_GLB) { delete BOSS_GLB[k]; delete PN_GLB[k]; } /* v928 the Titans on their sculpts (tools/sculpt/pn_*.py) */\nfor (const k in PN_FX) if (!PN_FX[k][5] && MIM_HULL[k]) MIM_HULL[k] = 5.6; /* v928 the largest thing on the field */")
rep("if (PN_FX[q.k] && !PN_FX[q.k][5] && pnbInit(b)) pnbSq(b, q, i, W);", "if (0) pnbSq(b, q, i, W); /* v928 the Titan's own model is drawn */")
rep("  const port = H > W * 1.05, big = !!F[5]", """  if (!F[5]) { /* v928 a Titan: its sculpted model stands in the fight; only a soft reveal for a second form */ if (A.rev && T < 2.4) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = clamp(1 - T / 2.4, 0, 1) * .22; ctx.fillStyle = `rgba(${F[2]},1)`; ctx.fillRect(0, 0, W, H); ctx.restore(); if (!A.revB) { A.revB = 1; A.ban = { txt: "Second form", sub: b.Q[i].n || "", t, big: true }; } } A.box = null; A.src = null; return; }
  const port = H > W * 1.05, big = !!F[5]""")
rep("function pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H) { const A = pnbInit(b); if (!A || !A.src) return; const F = A.F, C = F[2], S0 = A.src, foes = [];",
    "function pnAtkDraw(ctx, b, scr, T, W, d, lo, t, H) { const A = pnbInit(b); if (!A) return; if (!A.F[5] && scr[A.i] && b.n[A.i] > 0) A.src = { x: scr[A.i].x, y: scr[A.i].y }; /* v928 a Titan attacks from its model */ if (!A.src) return; const F = A.F, C = F[2], S0 = A.src, foes = [];")
rep("return PN_FX[b.Q[b.pnb.i].k][5] ? (q.side === b.Q[b.pnb.i].side ? .62 : .5) : (q.side === b.Q[b.pnb.i].side ? .8 : .7);",
    "{ if (PN_FX[b.Q[b.pnb.i].k][5]) return q.side === b.Q[b.pnb.i].side ? .62 : .5; if (q.k === b.Q[b.pnb.i].k) return 2; } /* v928 a Titan's own model drawn twice as large; everything else at its ordinary size */")
# --- the Cube Destroyer: slower, rarer turns
rep("if (last[v.s] != null && v.t < last[v.s] + 5) continue;", "if (last[v.s] != null && v.t < last[v.s] + 15) continue; /* v928 a third as often */")
rep("A[i] = cur + d * Math.min(1, (real || 16) / 1100); return A[i]; }",
    "if (Math.abs(d) < .3) return cur; /* v928 it holds its aim through small changes */ A[i] = cur + d * Math.min(1, (real || 16) / 3400); return A[i]; }")
# --- Anima's fights back in the stress tests, as the real battles
rep("""    for (const m of []) if (AL[m] && !has(m)) wave("✧", `Anima · ${AL[m].n}`, { [m]: 1 }, m); } catch (e) {}""",
    """    for (const m of []) if (AL[m] && !has(m)) wave("✧", `Anima · ${AL[m].n}`, { [m]: 1 }, m); } catch (e) {}
  try { AN_LAB_X().forEach((o, j) => A.push({ key: o.x.mon, t: "an", ic: "✧", n: "Anima · " + o.n.replace(/^Anima, the /, ""), form: "", sh: 1, n0: 1, j })); } catch (e) {} /* v928 */""")
rep("  for (const c of C) { await sleep(40); const D = c.t === \"mim\"",
    "  for (const c of C) { await sleep(40); if (c.t === \"an\") { out.push(anStress(c)); if (sheet && sheet.type === \"stress\") renderSheet(); continue; } /* v928 */ const D = c.t === \"mim\"")
rep("const rows = out.map((r, i) => { const D = r.c.t === \"mim\" ?", "const rows = out.map((r, i) => { const D = r.c.t === \"mim\" || r.c.t === \"an\" ?")
rep("/* v404 owner stress tests */", """/* v404 owner stress tests */
/* v928 one of Anima's fights as the real battle (anFight) against the stress fleet */
function anStress(c) { const r = { c, ok: false }; try { const o = AN_LAB_X()[c.j], x = o.x, t0 = performance.now(); const res = anFight(x, { n: Object.assign({}, STRESS_FLEET), arrive: now(), allies: null }), ms = performance.now() - t0;
    if (!res) { r.bad = ["the fight could not be built"]; return r; }
    const lossA = lossesOf(res.start.a, res.aLeft), rep = mkRep({ at: now(), kind: "attack", test: 1, title: `Stress test · ${o.n}`, aUids: [G.me], aName: S.homeName + " Fleet", dName: x.name, mon: x.mon, elAff: elAffRep(MON_EL[x.mon]), lvl: x.lvl, ptype: "desert", fortL: 0, alien: true, pirate: true,
      start: res.start, rounds: res.rounds, winner: res.winner, sim: res.sim, lossA, lossD: lossesOf(res.start.d, res.dLeft) }); if (res.anAtk) rep.anAtk = res.anAtk;
    const t1 = performance.now(), R = battleSim(rep).res.rec, msR = performance.now() - t1;
    const bad = stressCheck(res, STRESS_FLEET, 1, x.mon, R && R.frames, res.start.d), left = res.winner === "a" ? 0 : 1;
    Object.assign(r, { ok: !bad.length, bad, ms, msR, rise: 1, rounds: res.rounds.length, left, lost: vsum(lossA), cd: lossA.worldbreaker || 0, frames: R && R.frames ? R.frames.length : 0, rep }); }
  catch (e) { r.bad = [String(e && e.message || e).slice(0, 120)]; } return r; }""")
# the Lab's Anchor and Condemned fights: their encounters are "ananc" (the Sentinels) and "ancond" (the fleet with the Dreadnought), not the unit keys
rep('  for (const m of ["anexec", "anwyrm", "ansent", "anfrac", "ancdrea"]) if (AL[m] && AN_M[m]) L.push({ x: { id: "anlab_" + m, kind: "pirate", mon: m, lvl: 45, name: AL[m].n, a0: 0 }, n: AL[m].n }); return L; };',
    '  for (const [m, u, hj] of [["anexec", "anexec", 0], ["anwyrm", "anwyrm", 0], ["ananc", "ansent", 0], ["anfrac", "anfrac", 0], ["ancond", "ancdrea", 4]]) if (AL[u] && AN_M[m]) L.push({ x: { id: "anlab_" + m, kind: "pirate", mon: m, lvl: 45, hj, name: AL[u].n, a0: 0 }, n: AL[u].n }); return L; }; /* v928 */')
# and it stands at the front of the field, not at a random depth (far squads are drawn at about half size)
rep('if (!b.z) b.z = Q.map((q, i) => q.k === "worldbreaker" || (CRC_U[q.k] && bHero(q.k)) ? .98',
    'if (!b.z) b.z = Q.map((q, i) => q.k === "worldbreaker" || (CRC_U[q.k] && bHero(q.k)) || (PN_FX[q.k] && !PN_FX[q.k][5]) /* v928 */ ? .98')
# a Titan does not lunge across the field and never rises under the header: it holds below the top fifth of the field
rep("try { beastLunge(b, scr, T); } catch (e) {} /* v721 */", "try { beastLunge(b, scr, T); } catch (e) {} /* v721 */ try { pnHold(b, scr, W, H); } catch (e) {} /* v928 */")
rep("function beastLunge(b, scr, T) {", """function pnHold(b, scr, W, H) { const A = pnbInit(b); if (!A || A.F[5]) return; const p = scr[A.i]; if (!p) return; if (!A.home) A.home = { x: clamp(p.x, W * .3, W * .7), y: Math.max(p.y, H * .27) }; /* v928 */
  const br = Math.sin(performance.now() * .00035) * H * .006; scr[A.i] = Object.assign({}, p, { x: A.home.x, y: A.home.y + br }); }
function beastLunge(b, scr, T) {""")
open(p, "w", encoding="utf-8").write(s); print("ok")
