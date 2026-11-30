"""v887: the Hollow Choir, phase IV (The Choir Awakens) and the finale (The Last Light): the Eclipse Gate, Oblivion Arks sailing for the
Core, the First Silence, the Choir Sovereign, the stars relit; week 4 orders, materials, Archive; and stationed guards always get the
battle report when the world they guard is attacked."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 886;", "const GAME_V = 887;")
# guards: the report goes to every commander whose ships stood guard, not only when they lost some
rep("else if (sumShips(lost) || captured) sendInbox(u,", "else sendInbox(u, /* v887 every guard gets the report */")
rep("HC_WAVES = 3;", "HC_WAVES = 4;")
rep("const PIRATES = PIRATES_ALL.filter", R("p887_aw.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("HV_HARV, HV_CONV, HV_BOSS).filter", "HV_HARV, HV_CONV, HV_BOSS, AW_ALL).filter")
rep("function hcLive(x, T) { return HV_M[x.mon] ? hvLive(x, T) : hcLive1(x, T); }", "function hcLive(x, T) { if (AW_M[x.mon]) return awLive(x, T); if (x.mon !== \"hcanom\" && awLit(T)) return false; /* v887 after the Last Light the Choir is gone */ return HV_M[x.mon] ? hvLive(x, T) : hcLive1(x, T); }")
rep("function hcForce(x) { return HV_M[x.mon] ? hvForce(x) : hcForce1(x); }", "function hcForce(x) { return AW_M[x.mon] ? awForce(x) : HV_M[x.mon] ? hvForce(x) : hcForce1(x); }")
rep("function hcLoot(x) { return HV_M[x.mon] ? hvLoot(x) : hcLoot1(x); }", "function hcLoot(x) { return AW_M[x.mon] ? awLoot(x) : HV_M[x.mon] ? hvLoot(x) : hcLoot1(x); }")
rep("const hcObjs = w => w >= 3 ? HC_OBJ3 : w >= 2 ? HC_OBJ2 : HC_OBJ;", "const hcObjs = w => w >= 4 ? HC_OBJ4 : w >= 3 ? HC_OBJ3 : w >= 2 ? HC_OBJ2 : HC_OBJ;")
rep("else if (HV_M[x.mon]) hvWin(x, T, W); /* v884 */", "else if (AW_M[x.mon]) awWin(x, T, W); /* v887 */ else if (HV_M[x.mon]) hvWin(x, T, W); /* v884 */")
rep("if (HV_M[x.mon]) return hvInfo(x, T); /* v884 */", "if (AW_M[x.mon]) return awInfo(x, T); /* v887 */ if (HV_M[x.mon]) return hvInfo(x, T); /* v884 */")
rep("HC_M[x.mon] ? (HV_RG[x.mon] || HC_REGROW)", "HC_M[x.mon] ? (HV_RG[x.mon] || AW_RG[x.mon] || HC_REGROW)")
rep('mon === "hcconv" ? HV_CONV : HC_FRAGS', 'mon === "hcconv" ? HV_CONV : mon === "hcark" ? AW_ARKS : HC_FRAGS')
rep('!["hcfrag", "hcspire", "hcanc", "hcharv", "hccantor", "hceater"].includes(k)', '!["hcfrag", "hcspire", "hcanc", "hcharv", "hccantor", "hceater", "hcark", "hcgate", "hcsov"].includes(k) && k !== x.mon')
rep('"hcweave", "hcharv", "hccantor", "hceater"]', '"hcweave", "hcharv", "hccantor", "hceater", "hcark", "hcfs", "hcgate", "hcsov"]')
rep('${on && w >= 3 ? hvHTML(T) : ""}', '${on && w >= 4 ? awHTML(T) : ""}${on && w >= 3 ? hvHTML(T) : ""}')
rep('${w >= 3 ? `<button class="btn" data-act="hcFind" data-m="hcharv"', '${w >= 4 ? `<button class="btn pri" data-act="hcFind" data-m="hcark"${AW_ARKS.some(x => hcLive(x, T) && pirDown(x) <= T) ? "" : " disabled"}>Nearest Ark</button>` : ""}${w >= 3 ? `<button class="btn" data-act="hcFind" data-m="hcharv"')
rep("Spend them all in the Choir Forge.", "In week 4 the Arks carry Hollow Choir Circuits, the First Silence and the Gate Eclipse Reactor Cells, and the Sovereign a Heart Fragment for everyone who struck it. Spend them all in the Choir Forge.")
rep('m.eater ? "◎ Eaterbane" : ""]', 'm.eater ? "◎ Eaterbane" : "", m.fs ? "◉ Broke the First Silence" : "", m.gate ? "◯ Gatebreaker" : "", m.sov ? "♛ Nullbreaker: brought down the Sovereign" : ""]')
# the Choir's strength: every Ark that landed; the Sovereign's shields drink the dark
rep('const D = stacksOf(force, xTech(x), "monster"); for (const s of D) { s.atk *= seal.k;', 'const D = stacksOf(force, xTech(x), "monster"), awk = awStrength(T), svk = x.mon === "hcsov" ? awSovK() : 1; if (awk > 1.001) tac.push("ark"); if (svk > 1.001) tac.push("dark"); for (const s of D) { s.atk *= awk; s.hull *= awk; s.sh *= svk; s.atk *= seal.k;')
rep("const HC_TAC = {", "const HC_TAC = { ark: [\"The Arks made landfall\", \"Every Ark that reached the Core makes the Choir stronger.\"], dark: [\"The Sovereign drinks the dark\", \"Its shields are stronger the less light the galaxy has relit.\"],")
# The Last Light: every dead star relit
rep("function hvDark(i, T) { try { T = T || now();", "function hvDark(i, T) { try { T = T || now(); if (awLit(T)) return false;")
rep("function hcLight(st) {", "function hcLight(st) { if (awLit(now())) return 1; /* v887 the Last Light */")
# the record, the map, the escorts
rep('for (const d of ["event/hc_hv", "event/hc_hv_prev"])', 'for (const d of ["event/hc_aw", "event/hc_aw_prev"]) db.doc(d).onSnapshot(s => { (G.hcDoc = G.hcDoc || {})[d] = s.exists ? s.data() : null; AWC = {}; AWL = {}; HVD = {}; GSB = {}; softRender(); }, () => {}); /* v887 */\n    for (const d of ["event/hc_hv", "event/hc_hv_prev"])')
rep("function hvTick(W, t, T) { HC_TU.value = t * .001;", "function hvTick(W, t, T) { HC_TU.value = t * .001; awTick(T);")
rep("const n = { hcspire: 28, hcharv: 22, hccantor: 34, hceater: 40 }[k] || 0;", "const n = { hcspire: 28, hcharv: 22, hccantor: 34, hceater: 40, hcark: 16, hcfs: 46, hcsov: 70, hcgate: 30 }[k] || 0;")
rep('if (k === "hceater") { halo(3.4,', 'if (k === "hcgate") awGateHole(g); if (k === "hcsov") { halo(2.2, .2, .6, 0, 0, Math.PI / 2, .03); }\n  if (k === "hceater") { halo(3.4,')
rep("function hcArch() {", R("p887_aw_b.js").rstrip("\n") + "\nfunction hcArch() {")
rep(".hcmi.s{", R("p887_aw.css").strip() + "\n.hcmi.s{")
rep("function mimAtkAdd(b, v) {", "/* v887 the awakening in battle */\nObject.assign(CPROF, { hcark: [\"station\", \"laser\", .3, 0, 0, 2], hcfs: [\"station\", \"ion\", .3, 0, 0, 2], hcgate: [\"station\", \"ion\", .3, 0, 0, 2], hcsov: [\"station\", \"ion\", .3, 0, 0, 2] }); Object.assign(BOSSK, { hcark: 2.3, hcfs: 3, hcgate: 3, hcsov: 3.3 }); Object.assign(MIM_HULL, { hcark: 1.8, hcfs: 2.5, hcgate: 2.5, hcsov: 2.8 }); MIM_STA.hcark = .52; MIM_STA.hcfs = .56; MIM_STA.hcgate = .56; MIM_STA.hcsov = .6;\nObject.assign(MON_ATK, { hcark: [[\"laser\", 4, \"#e8d49a\", .22, { hv: 1 }], [\"ion\", 3, \"#cdbdff\", .18, {}]], hcfs: [[\"ion\", 7, \"#fff6dc\", .24, { flank: 1 }], [\"laser\", 5, \"#e8d49a\", .26, { hv: 1 }]], hcgate: [[\"ion\", 6, \"#b89aff\", .24, { flank: 1 }]], hcsov: [[\"laser\", 8, \"#fff2c8\", .26, { flank: 1 }], [\"ion\", 6, \"#e8d49a\", .3, { hv: 1 }]] }); Object.assign(MON_EL, { hcark: \"spirit\", hcfs: \"spirit\", hcgate: \"spirit\", hcsov: \"spirit\" });\nfunction mimAtkAdd(b, v) {")
rep('<div class="mimban hcban"><img src="art/hc/banner.webp" alt="">', '<div class="mimban hcban"><img src="art/hc/${on && w >= 4 ? "s_gate" : "banner"}.webp" alt="">')
open(p, "w", encoding="utf-8").write(s); print("ok")
