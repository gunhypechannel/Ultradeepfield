"""v905: The Neverending Punishment, phase 5: the Celestial Forge, the Vestiges of Eternity (PvE-only flagship relics with set bonuses), and
the Eternal Prison (weekly Echoes of Anima in ten tiers with rotating modifiers, a weekly ranking), its name following the Breaking's ending."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 904;", "const GAME_V = 905;")
rep("const PIRATES = PIRATES_ALL.filter", R("p905_an.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("AN_ALL, AN_SGX, AN_LVX).filter", "AN_ALL, AN_SGX, AN_LVX, AN_PRX).filter")
# Gravity Wards counted with the Vestiges; Eternal Agony halved at four pieces
rep("const w = anWeek(T), M = anS(), ward = M.ward || 0;", "const w = anWeek(T), M = anS(), ward = anWardN();")
rep("Math.max(0, .2 - (M.ward || 0) * .04)", "Math.max(0, .2 - anWardN() * .04)")
rep("Math.max(.5, 1 - (M.ward || 0) * .1)", "Math.max(.5, 1 - anWardN() * .1)")
rep("wd = M.ward || 0", "wd = anWardN()")
rep("ya.sh *= Math.max(.5, 1 - .08 * n);", "ya.sh *= Math.max(.5, 1 - .08 * n * (anVN() >= 4 ? .5 : 1));")
# the Vestiges in battle: against monsters, bosses and Titans only
rep('const techVs = x => { const t = techOf(null); const b = x && PB[x.id] ? fsB("boss") : 0; return b ? Object.assign({}, t, { weapons: t.weapons + b / 10 }) : t; };',
    'const techVs = x => { const t = techOf(null), pve = !!(x && PB[x.id]); if (!pve) return t; const b = fsB("boss") + anVsB("boss", x) + anVsB("atk", x), sh = anVsB("shd", x), hu = anVsB("hul", x); return b || sh || hu ? Object.assign({}, t, { weapons: t.weapons + b / 10, shields: t.shields + sh / 10, armor: t.armor + hu / 10 }) : t; }; /* v905 the Vestiges: PvE only */')
rep("function anWin(x, rep, T) { if (AN_SG[x.mon]) anSgWin(x, rep, T); /* v900 */ const M = anS(), L = anLoot(x);", "function anWin(x, rep, T) { if (AN_SG[x.mon]) anSgWin(x, rep, T); /* v900 */ const M = anS(), L = anLoot(x); if (anVL(\"reactor\")) for (const k in L) L[k] = Math.round(L[k] * (1 + .06 * anVL(\"reactor\"))); /* v905 the Condemned Reactor */")
rep("try { anLvMods(o, T, ya, da, tac); } catch (e) {} /* v904 */", "try { anLvMods(o, T, ya, da, tac); } catch (e) {} /* v904 */ if (o.k === \"prison\") anPMods2(T, ya, da, tac); if (anVL(\"matrix\")) for (const a of A) if (a.own && a.own !== G.me) a.atk *= 1 + .04 * anVL(\"matrix\"); /* v905 */")
rep("for (const d of D) { d.atk *= da.atk; d.sh *= da.sh; }", "for (const d of D) { d.atk *= da.atk; d.sh *= da.sh; d.hull *= da.hull || 1; }")
rep('if (o.k === "up") return { anup: 1, ansent: 2, aneye: 1 };', 'if (o.k === "prison") return anPForce(now()); /* v905 */ if (o.k === "up") return { anup: 1, ansent: 2, aneye: 1 };')
rep("function anSgWin(x, rep, T) { const o = AN_SGB[x.sgk]; if (!o) return; if (o.lv) return anLvWin(x, o, T); /* v904 */", "function anSgWin(x, rep, T) { const o = AN_SGB[x.sgk]; if (!o) return; if (o.lv) return anLvWin(x, o, T); /* v904 */ if (o.k === \"prison\") return anPWin(x, T); /* v905 */")
rep("function anSgLoot(x) { const o = AN_SGB[x.sgk] || {}; if (o.lv)", "function anSgLoot(x) { const o = AN_SGB[x.sgk] || {}; if (o.k === \"prison\") return {}; /* v905 its own */ if (o.lv)")
rep("function anSgInfo(x, T) { if ((AN_SGB[x.sgk] || {}).lv) return anLvInfo(x, T); /* v904 */", "function anSgInfo(x, T) { if ((AN_SGB[x.sgk] || {}).lv) return anLvInfo(x, T); /* v904 */ if (x.sgk === \"prison\") { const P = anPMods(T); return `Echo of the ${P.half === \"up\" ? \"Judge\" : \"Beast\"}, Tier ${anTier()}</dd><dt>This week</dt><dd>${esc(P.mod[1])} · ${esc(P.atk[1])}</dd><dt>Its force</dt><dd>${anForceTxt(x)}`; } /* v905 */")
rep("function anLiveX(x, T) { if (!anOn(T)) return false;", "function anLiveX(x, T) { if (x.sgk === \"prison\") return anPost(T); /* v905 */ if (!anOn(T)) return false;")
rep("const anSgRegroup = x => anLvNear(now()) ? 45e3 /* v904 */ :", "const anSgRegroup = x => x.sgk === \"prison\" ? (anPrevOn() ? 3e4 : 15 * 6e4) /* v905 */ : anLvNear(now()) ? 45e3 /* v904 */ :")
rep("function anHeadArt(x) {", "function anHeadArt(x) { if (x.mon === \"anprison\") return shAnPrison(x); /* v905 */")
rep('for (const d of ["event/an", "event/an_prev"]) db.doc(d)', 'for (const d of ["event/an", "event/an_prev", "event/anp"]) db.doc(d)')
rep('+ `<h3>Season rewards</h3>` + anTrackHTML();', '+ `<h3>Season rewards</h3>` + anTrackHTML() + anVestHTML() + anForgeHTML(); /* v905 */')
rep("Spent in the Celestial Forge, coming with the season's rewards.", "Spent in the Celestial Forge and on the Vestiges, below.")
rep('<span>Preparation ${sc.prep}/40 · the event ${sc.live}/60</span></div>`; }', '<span>Preparation ${sc.prep}/40 · the event ${sc.live}/60</span>${anPost(T) ? `<button class="btn pri" data-act="anOpenX" data-id="anprison">Enter ${esc(anPName())}</button>` : ""}</div>`; }')
# looks that can be forged
rep('const AV_X = [["continuum", "Continuum Commander"]]', 'const AV_X = [["continuum", "Continuum Commander"], ["animasealed", "Anima, the Eternal Prisoner"], ["animaawake", "Anima, Unbound"]] /* v905 */')
rep('(f === "continuum" && !!((S && S.hullOwn) || {}).continuum));', '(f === "continuum" && !!((S && S.hullOwn) || {}).continuum) || (f === "eternal" && !!((S && S.hullOwn) || {}).eternal));')
rep('  continuum: { n: "Continuum Black Chrome", t: 99,', '  eternal: { n: "Eternal Judgment", t: 99, col: "#14100a", rim: "#9fd4ff", met: 1, rough: .2, k: .9, gl: 1.4, sw: "linear-gradient(135deg,#0a0806,#3a2a10 38%,#e8c26a 50%,#14100a 62%,#9fd4ff)" }, /* v905 forged */\n  continuum: { n: "Continuum Black Chrome", t: 99,')
rep('PX_EVW.push(["chainworld",', 'PX_EVW.push(["prisoneternity", "Prison of Eternity", 2600, "#e8c26a", "A dark world bound in enormous golden chains, the galaxy turning inside it, fire beneath the crust. Forged in the Celestial Forge.", "void", ["#05030c", "#2a1a50", "#e8c26a"], [232, 194, 106], ""]); /* v905 */ PX_EVW.push(["chainworld",')
open(p, "w", encoding="utf-8").write(s); print("ok")
