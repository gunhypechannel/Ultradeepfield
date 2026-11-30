"""v899: The Neverending Punishment, phase 2: weeks 1 to 4 in play. Observatories to investigate and transmissions to decode, Fractured
beasts and Gravity Wards, the seven anchors (Sentinel fights and resource pledges, stability shared in event/an), the Condemned ghost
fleets, Celestial Executioners, the Eternity Wyrm and closable portals; weekly orders; the season's materials. Still behind the "an" flag."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 898;", "const GAME_V = 899;")
rep("const PIRATES = PIRATES_ALL.filter", R("p899_an.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("GW_RAIDS, PN_ALL).filter(x => !monGone(x));", "GW_RAIDS, PN_ALL, AN_ALL).filter(x => !monGone(x));")
rep("PN_M[x.mon] ? pnForce(x) /* v897 */ :", "PN_M[x.mon] ? pnForce(x) /* v897 */ : AN_M[x.mon] ? anForce(x) /* v899 */ :")
rep("const xRegroup = x => PN_M[x.mon] ? pnRegroup(x) /* v897 */ :", "const xRegroup = x => PN_M[x.mon] ? pnRegroup(x) /* v897 */ : AN_M[x.mon] ? anRegroup(x) /* v899 */ :")
rep("PN_M[it.mon] && pnHid(it, T) ||", "PN_M[it.mon] && pnHid(it, T) || AN_M[it.mon] && anHid(it, T) ||", 2)
rep("if (PN_M[it.mon]) pnMapPose(it, o, t, T); /* v897 */", "if (PN_M[it.mon]) pnMapPose(it, o, t, T); /* v897 */ if (AN_M[it.mon]) anPose(it, o, t); /* v899 */")
rep("  if (PN_M[x.mon] && !pnLive(x, f.arrive)) {", "  if (AN_M[x.mon] && !anLiveX(x, f.arrive)) { note(`${x.name} is not there any more. Fleet returning, nothing lost.`, \"warn\"); return; } /* v899 */\n  if (PN_M[x.mon] && !pnLive(x, f.arrive)) {")
rep("res = pnFight(x, f) /* v897 */ ||", "res = pnFight(x, f) /* v897 */ || anFight(x, f) /* v899 */ ||")
rep("if (res.pnTac) for (const t of res.pnTac) note(t, \"info\"); /* v897 */", "if (res.pnTac) for (const t of res.pnTac) note(t, \"info\"); /* v897 */ if (res.anTac) for (const t of res.anTac) note(t, \"info\"); /* v899 */")
rep("    if (PN_M[x.mon]) try { rep.pnDmg = res.pnDmg; pnWin(x, rep, f.arrive); } catch (e) { console.warn(e); } /* v897 */",
    "    if (PN_M[x.mon]) try { rep.pnDmg = res.pnDmg; pnWin(x, rep, f.arrive); } catch (e) { console.warn(e); } /* v897 */\n    if (AN_M[x.mon]) try { anWin(x, rep, f.arrive); } catch (e) { console.warn(e); } /* v899 */")
rep("  if (PN_M[k]) return pnBuild(k); /* v897 */", "  if (PN_M[k]) return pnBuild(k); /* v897 */\n  if (AN_M[k]) return anBuild3(k); /* v899 */")
rep('${PN_M[x.mon] ? "Firstborn Pantheon" : "Space monster"} · ', '${PN_M[x.mon] ? "Firstborn Pantheon" : AN_M[x.mon] ? "The Neverending Punishment" : "Space monster"} · ')
rep('${MIM_BOSS[x.id] || PN_M[x.mon] ? "" : ` Slay it for a hoard', '${MIM_BOSS[x.id] || PN_M[x.mon] || AN_M[x.mon] ? "" : ` Slay it for a hoard')
rep("&& !HC_M[x.mon] && !PN_M[x.mon]) return shUnexplored(x); }", "&& !HC_M[x.mon] && !PN_M[x.mon] && !AN_M[x.mon]) return shUnexplored(x); } if (x.mon === \"anobs\") return shAnObs(x); /* v899 */")
rep("${PN_M[x.mon] ? pnHeadArt(x) : HC_M[x.mon] ? (HC_ART", "${PN_M[x.mon] ? pnHeadArt(x) : AN_M[x.mon] ? anHeadArt(x) : HC_M[x.mon] ? (HC_ART")
rep(": PN_M[x.mon] ? pnInfo(x, T) : CNT_M[x.mon]", ": PN_M[x.mon] ? pnInfo(x, T) : AN_M[x.mon] ? anInfo(x, T) : CNT_M[x.mon]")
rep('    for (const d of ["event/an"]) db.doc(d)', '    for (const d of ["event/an", "event/an_prev"]) db.doc(d)')
rep('${on ? `<h3>Orders</h3><p class="note">The season\'s orders, fights and the Celestial Siege are being built (phases 2 and 3). For now, watch the galaxy change week by week.</p>` : ""}',
    '${on ? anPlayHTML(T) : ""}')
rep("R.por.forEach((m, i) => { m.visible = wk === 2 ? i % 3 === 0 : wk >= 4 && wk <= 8;", "const ps = anSt().port; R.por.forEach((m, i) => { m.visible = wk === 2 ? i % 3 === 0 : wk >= 4 && wk <= 8 && !ps[i]; /* v899 */")
rep("function mimAtkAdd(b, v) {", R("p899_an_b.js").rstrip("\n") + "\nfunction mimAtkAdd(b, v) {")
open(p, "w", encoding="utf-8").write(s); print("ok")
