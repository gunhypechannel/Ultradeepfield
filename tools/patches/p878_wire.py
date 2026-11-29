"""v878: Invasion IV, The Hollow Choir, phase I (The Silent Stars), switched off for players ("f": {"hc": 1} turns it on).
p878_hc_a.js the event (before the galaxy's list of targets), p878_hc_b.js the Archive records, p878_hc_c.js battle tables and 3D models."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 877;", "const GAME_V = 878;")
# the event, and its sites in the galaxy's list of targets
rep("const PIRATES = PIRATES_ALL.filter(x => !cubeGone(x) && !pirGone(x)).concat(MON_EXTRA, MON_NEW, MON_SP, MIM_HIVES, MIM_BOSSES, MIM_OM, CRC_NESTS, CRC_PATS, CRC_KRAK, CRC_ATLS, CNT_NET, [CNT_PX], CNT_PATS, CNT_PLATS, CRC_BOSSES, AET_TGT, AET_SG)",
    R("p878_hc_a.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter(x => !cubeGone(x) && !pirGone(x)).concat(MON_EXTRA, MON_NEW, MON_SP, MIM_HIVES, MIM_BOSSES, MIM_OM, CRC_NESTS, CRC_PATS, CRC_KRAK, CRC_ATLS, CNT_NET, [CNT_PX], CNT_PATS, CNT_PLATS, CRC_BOSSES, AET_TGT, AET_SG, HC_FRAGS, HC_PATS, HC_ANOMS)")
rep("CNT_M[x.mon] ? cntForce(x) : CRC_M[x.mon] ? crcForce(x) :", "CNT_M[x.mon] ? cntForce(x) : CRC_M[x.mon] ? crcForce(x) : HC_M[x.mon] ? hcForce(x) :")
rep('x.mon === "carcinid" ? CRC_REGROW :', 'x.mon === "carcinid" ? CRC_REGROW : HC_M[x.mon] ? HC_REGROW :')
# not out yet (or any more): hidden
rep("if (CRC_M[p.mon] && crcHid(p, T || now())) return true; /* v703 */", "if (CRC_M[p.mon] && crcHid(p, T || now())) return true; /* v703 */ if (HC_M[p.mon] && hcHid(p, T || now())) return true; /* v878 */")
rep("CRC_M[it.mon] && crcHid(it, T) || CNT_M[it.mon] && cntHid(it, T)", "CRC_M[it.mon] && crcHid(it, T) || HC_M[it.mon] && hcHid(it, T) || CNT_M[it.mon] && cntHid(it, T)", 2)
# on the map: drifts and silent stars hang where they are, the scouts sweep their arcs
rep("const evStay = !!(MIM_BOSS[it.id] || CNT_M[it.mon] || CRC_M[it.mon] ||", "const evStay = !!(MIM_BOSS[it.id] || CNT_M[it.mon] || CRC_M[it.mon] || (HC_M[it.mon] && it.mon !== \"hcpat\") ||")
rep("if (CRC_M[k]) return buildCarc(CRC_M[k]); /* v703 */", "if (CRC_M[k]) return buildCarc(CRC_M[k]); /* v703 */\n  if (HC_M[k]) return buildChoir(HC_M[k]); /* v878 */")
rep("if (CRC_U[k]) return buildCarc(k); /* v703 */", "if (CRC_U[k]) return buildCarc(k); /* v703 */\n  if (HC_U[k]) return buildChoir(k); /* v878 */")
rep('if (MON[k] || k === "snest" || MIM_U[k] || CRC_U[k] || CNT_U[k] || AET_U[k])', 'if (MON[k] || k === "snest" || MIM_U[k] || CRC_U[k] || CNT_U[k] || AET_U[k] || HC_U[k])')
# the hunt: a silent star is scanned, not fought; a site that has gone sends the fleet home; a win pays the season
rep("  if (CRC_M[x.mon] && !crcLive(x, f.arrive)) { note(`${x.name} is gone. Fleet returning, nothing lost.`, \"warn\"); return; } /* v703 */",
    "  if (CRC_M[x.mon] && !crcLive(x, f.arrive)) { note(`${x.name} is gone. Fleet returning, nothing lost.`, \"warn\"); return; } /* v703 */\n  if (HC_M[x.mon] && (x.mon === \"hcanom\" || !hcLive(x, f.arrive))) { note(x.mon === \"hcanom\" ? `There is nothing to fight at ${x.name}: open it on the map to investigate. Fleet returning.` : `${x.name} is gone. Fleet returning, nothing lost.`, \"warn\"); return; } /* v878 */")
rep("    if (crcOn) try { crcWin(x, rep, f.arrive); } catch (e) {} /* v703 */", "    if (crcOn) try { crcWin(x, rep, f.arrive); } catch (e) {} /* v703 */\n    if (HC_M[x.mon]) try { hcWin(x, rep, f.arrive); } catch (e) {} /* v878 */")
# its page
rep("if (CRC_M[x.mon]) try { crcSurvey(x); } catch (e) {} /* v703 */", "if (x.mon === \"hcanom\") return shHcAnom(x); /* v878 */ if (CRC_M[x.mon]) try { crcSurvey(x); } catch (e) {} /* v703 */")
rep("${CNT_M[x.mon] ? cntHeadArt(x) : ", "${HC_M[x.mon] ? (HC_ART[x.mon] ? `<div class=\"monart hcart\"><img src=\"art/hc/${HC_ART[x.mon]}.webp\" alt=\"\" loading=\"lazy\"></div>` : `<div class=\"monart hcart\"><canvas data-ship=\"${HC_M[x.mon]}\" width=\"600\" height=\"300\"></canvas></div>`) : CNT_M[x.mon] ? cntHeadArt(x) : ")
rep(": CNT_M[x.mon] ? cntInfo(x, T) : CRC_M[x.mon] ? crcInfo(x, T) :", ": CNT_M[x.mon] ? cntInfo(x, T) : CRC_M[x.mon] ? crcInfo(x, T) : HC_M[x.mon] ? hcInfo(x, T) :")
rep("carcinid: shCarcinid,", "carcinid: shCarcinid, hc: shHc,")
# the bands and the Battle Lab
rep("html = crcBand(T) || cntBand(T) || aetBand(T);", "html = crcBand(T) || cntBand(T) || aetBand(T) || hcBand(T); /* v878 */")
rep("crcBand(T) + cntBand(T) + aetBand(T)", "crcBand(T) + cntBand(T) + aetBand(T) + hcBand(T)")
rep('sec("Tide of the Carcinid", crcLabHTML(row, b))', 'sec("The Hollow Choir", hcLabHTML(row, b)) + sec("Tide of the Carcinid", crcLabHTML(row, b))')
# the Archive records, once the Archive's tables exist
i = s.index("const ARCH_ORD = ["); j = s.index("];", i) + 2
s = s[:j] + "\n" + R("p878_hc_b.js").rstrip("\n") + s[j:]
# the battle tables and models, once those tables exist
rep("function mimAtkAdd(b, v) {", R("p878_hc_c.js").rstrip("\n") + "\nfunction mimAtkAdd(b, v) {")
open(p, "w", encoding="utf-8").write(s); print("ok")
