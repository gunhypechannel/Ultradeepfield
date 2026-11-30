"""v897: the Firstborn Pantheon, phase 1: nine Titans (Solarion, Vespera, Nexaris, Xerathis, Aurelion, Shivara, Quetzalcoatl, Thalassor, Ifryx)
in play on the map, each in its own zone, with components, telegraphed attacks, phases, and second forms for Aurelion, Shivara, Quetzalcoatl
and Ifryx; the shared record event/pn; the owner's preview in the Battle Lab. Switched off for players until version.json carries "pn": 1."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 896;", "const GAME_V = 897;")
rep("const PIRATES = PIRATES_ALL.filter", R("p897_pn.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("AW_ALL, GW_RAIDS).filter(x => !monGone(x));", "AW_ALL, GW_RAIDS, PN_ALL).filter(x => !monGone(x));")
rep("const xForce0 = x => trainingPir(x) ? { fighter: 1 } :", "const xForce0 = x => trainingPir(x) ? { fighter: 1 } : PN_M[x.mon] ? pnForce(x) /* v897 */ :")
rep("const xRegroup = x => x.aetSg != null ? 3 * 3600e3 :", "const xRegroup = x => PN_M[x.mon] ? pnRegroup(x) /* v897 */ : x.aetSg != null ? 3 * 3600e3 :")
rep("HC_M[it.mon] && hcHid(it, T) || CNT_M[it.mon] && cntHid(it, T)", "HC_M[it.mon] && hcHid(it, T) || PN_M[it.mon] && pnHid(it, T) || CNT_M[it.mon] && cntHid(it, T)", 2)
rep("if (HC_M[it.mon] && HC_MSC[it.mon]) o.body.scale.setScalar((.6 + it.lvl * .0082) * HC_MSC[it.mon]); /* v884, v885 */", "if (HC_M[it.mon] && HC_MSC[it.mon]) o.body.scale.setScalar((.6 + it.lvl * .0082) * HC_MSC[it.mon]); /* v884, v885 */ if (PN_M[it.mon]) pnMapPose(it, o, t, T); /* v897 */")
# the fight
rep("  if (CNT_M[x.mon] && !cntLive(x, f.arrive)) { note(`${x.name} is gone. Fleet returning, nothing lost.`, \"warn\"); return; } /* v740 */",
    "  if (CNT_M[x.mon] && !cntLive(x, f.arrive)) { note(`${x.name} is gone. Fleet returning, nothing lost.`, \"warn\"); return; } /* v740 */\n"
    "  if (PN_M[x.mon] && !pnLive(x, f.arrive)) { note(`${x.name} is not there to fight. Fleet returning, nothing lost.`, \"warn\"); return; } /* v897 */\n"
    "  if (PN_M[x.mon] && !x.pnc && pnState(f.arrive).t[x.pnk].sealed) { note(`${pnState(f.arrive).t[x.pnk].sealed} Fleet returning, nothing lost.`, \"warn\"); return; }")
rep("res = cntFight(x, f) || hcFight(x, f) || simulate(", "res = pnFight(x, f) /* v897 */ || cntFight(x, f) || hcFight(x, f) || simulate(")
rep("if (res.hcTac) for (const t of res.hcTac) note(`${HC_TAC[t][0]}: ${HC_TAC[t][1]}`, \"info\"); /* v881 */", "if (res.hcTac) for (const t of res.hcTac) note(`${HC_TAC[t][0]}: ${HC_TAC[t][1]}`, \"info\"); /* v881 */ if (res.pnTac) for (const t of res.pnTac) note(t, \"info\"); /* v897 */")
rep("    if (HC_M[x.mon]) try { hcWin(x, rep, f.arrive); } catch (e) {} /* v878 */", "    if (HC_M[x.mon]) try { hcWin(x, rep, f.arrive); } catch (e) {} /* v878 */\n    if (PN_M[x.mon]) try { rep.pnDmg = res.pnDmg; pnWin(x, rep, f.arrive); } catch (e) { console.warn(e); } /* v897 */")
# the model, the sheet
rep("  if (HC_M[k]) return hcDress(buildChoir(HC_M[k]), k); /* v878, v885 */", "  if (PN_M[k]) return pnBuild(k); /* v897 */\n  if (HC_M[k]) return hcDress(buildChoir(HC_M[k]), k); /* v878, v885 */")
rep('<div class="chapter" style="color:${MON[x.mon].col}">Space monster · ', '<div class="chapter" style="color:${MON[x.mon].col}">${PN_M[x.mon] ? "Firstborn Pantheon" : "Space monster"} · ')
rep('${MIM_BOSS[x.id] ? "" : ` Slay it for a hoard', '${MIM_BOSS[x.id] || PN_M[x.mon] ? "" : ` Slay it for a hoard')
rep("&& x.aetSg == null && !HC_M[x.mon]) return shUnexplored(x);", "&& x.aetSg == null && !HC_M[x.mon] && !PN_M[x.mon]) return shUnexplored(x);")
rep("<button class=\"x\" data-act=\"close\" aria-label=\"Close\">✕</button></div>${HC_M[x.mon] ? (HC_ART", "<button class=\"x\" data-act=\"close\" aria-label=\"Close\">✕</button></div>${PN_M[x.mon] ? pnHeadArt(x) : HC_M[x.mon] ? (HC_ART")
rep(": CNT_M[x.mon] ? cntInfo(x, T) : CRC_M[x.mon] ? crcInfo(x, T) :", ": PN_M[x.mon] ? pnInfo(x, T) : CNT_M[x.mon] ? cntInfo(x, T) : CRC_M[x.mon] ? crcInfo(x, T) :")
# the map, the record, the lab
rep("try { hvTick(W, t, T); } catch (e) { mapErr(e); } /* v884 */", "try { hvTick(W, t, T); } catch (e) { mapErr(e); } /* v884 */ try { pnMapTick(W, t, T); } catch (e) { mapErr(e); } /* v897 */")
rep('    for (const d of ["event/hc_aw", "event/hc_aw_prev"])', '    for (const d of ["event/pn", "event/pn_prev"]) db.doc(d).onSnapshot(s => { (G.pnDoc = G.pnDoc || {})[d] = s.exists ? s.data() : null; PNL = {}; softRender(); }, () => {}); /* v897 */\n    for (const d of ["event/hc_aw", "event/hc_aw_prev"])')
rep('sec("The Hollow Choir", hcLabHTML(row, b))', 'sec("The Firstborn Pantheon", pnLabHTML(row, b)) + sec("The Hollow Choir", hcLabHTML(row, b))')
rep("function mimAtkAdd(b, v) {", R("p897_pn_b.js").rstrip("\n") + "\nfunction mimAtkAdd(b, v) {")
rep("/* the blueprint, recovered from the Sovereign's wreck */", R("p897_pn_c.js").rstrip("\n") + "\n/* the blueprint, recovered from the Sovereign's wreck */")
open(p, "w", encoding="utf-8").write(s); print("ok")
