"""v872: the Drowned City raid site (p872_atl.js, the sculpt tools/sculpt/crc_atl.py), the Veteran Returns title, the event switches."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
D = __file__.rsplit('/', 1)[0]
rep("const GAME_V = 871;", "const GAME_V = 872;")
# the unit: the city stands in its own fight
rep('"cnest", "cmar", "cmat"', '"cnest", "catl", "cmar", "cmat"')
rep('cnest: U("Abyssal Breach Nest", 650, 2600, 50000, 90000),', 'cnest: U("Abyssal Breach Nest", 650, 2600, 50000, 90000), catl: U("The Drowned City", 800, 3400, 70000, 140000),')
rep('cnest: ["station", "acid", .3, 0, 0, 2],', 'cnest: ["station", "acid", .3, 0, 0, 2], catl: ["station", "ion", .32, 0, 0, 3],')
rep("cbrlord: 2.4, cnest: 2.1,", "cbrlord: 2.4, cnest: 2.1, catl: 2.6,")
rep("cbrlord: 2.4, cnest: 1.7,", "cbrlord: 2.4, cnest: 1.7, catl: 2.2,")
rep("MIM_STA.cnest = .44;", "MIM_STA.cnest = .44; MIM_STA.catl = .5;")
rep('cnest: [A("missile", 4, T, .2, { flank: 1 }), A("plasma", 2, V, .26, { hv: 1 })],', 'cnest: [A("missile", 4, T, .2, { flank: 1 }), A("plasma", 2, V, .26, { hv: 1 })], catl: [A("ion", 3, T, .22), A("plasma", 3, V, .24, { hv: 1 })],')
rep('"cnest":{"s":1,"g":1}', '"cnest":{"s":1,"g":1},"catl":{"s":1,"g":1}')
rep('cnest: ["brood", "mortar"],', 'cnest: ["brood", "mortar"], catl: ["pulse", "mortar"],')
# the map target
rep('wkraken: { n: "The Kraken", sp: "Kraken",', 'catlantis: { n: "The Drowned City", sp: "Drowned City", ic: "❖", col: "#5fe0d0", rgb: "95,224,208", per: 99, d: "A ruin of Atlantis, torn up from the deep by the tide. Its domes still glow from inside, and the Carcinid\'s oldest guardians defend it as a shrine. Raid it for the relics of their lost homeland.", names: ["Atlantis"] },\n  wkraken: { n: "The Kraken", sp: "Kraken",')
rep('const CRC_M = { carcinid: "cnest", crcpat: "cpat", wkraken: "ckrak" };', 'const CRC_M = { carcinid: "cnest", crcpat: "cpat", wkraken: "ckrak", catlantis: "catl" };')
rep("const CRC_RUN = k => k >= PRO && seaCyc(k) === 1;", open(D + "/p872_atl.js", encoding="utf-8").read() + "const CRC_RUN = k => k >= PRO && seaCyc(k) === 1;")
rep('function crcLive(x, T) { if (x.mon === "wkraken") return crcKrakOn(T);', 'function crcLive(x, T) { if (x.mon === "wkraken") return crcKrakOn(T); if (x.mon === "catlantis") return crcAtlOn(T); /* v872 */')
rep('  let o; if (x.mon === "wkraken") return { ckrak: 1 + Math.floor(x.lvl / 12) };', '  let o; if (x.mon === "wkraken") return { ckrak: 1 + Math.floor(x.lvl / 12) };\n  if (x.mon === "catlantis") { o = { catl: 1, cguard: 2 + (n >> 2), cwar: 1 + Math.floor(n / 5), ccrys: 1, cvang: 1, cregent: 1 }; if (sup) for (const k in o) if (k !== "catl") o[k] = Math.max(1, Math.ceil(o[k] * .75)); return o; } /* v872 the guardians of the Drowned City */')
rep('const crcForceTxt = x => Object.entries(crcForce(x)).filter(([k]) => k !== "cnest")', 'const crcForceTxt = x => Object.entries(crcForce(x)).filter(([k]) => k !== "cnest" && k !== "catl")')
rep('function crcLoot(x, st) { if (x.mon === "wkraken") return { enzyme: 3 + Math.floor(x.lvl / 8), chitin: 4, pts: 40 + x.lvl };', 'function crcLoot(x, st) { if (x.mon === "wkraken") return { enzyme: 3 + Math.floor(x.lvl / 8), chitin: 4, pts: 40 + x.lvl };\n  if (x.mon === "catlantis") return { rcrystal: 2 + Math.floor(x.lvl / 15), pearl: 1, chitin: 6 + Math.floor(x.lvl / 5), pts: 60 + x.lvl }; /* v872 */')
rep('  crcAddM(L); M.pts += L.pts; if (x.mon === "crcpat") { W.pat++; M.pat = (M.pat || 0) + 1; }',
    '  let relic = ""; if (x.mon === "catlantis") { M.atl = (M.atl || 0) + 1; if (!M.relic) { M.relic = 1; S.shards = (S.shards || 0) + CRC_RELIC; S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(ATL_TITLE)) S.vpTitles.push(ATL_TITLE); relic = ` Recovered an Atlantean Relic: ◆${CRC_RELIC} and the title “${ATL_TITLE}”.`; } } /* v872 */\n  crcAddM(L); M.pts += L.pts; if (x.mon === "crcpat") { W.pat++; M.pat = (M.pat || 0) + 1; }')
rep('  note(x.mon === "wkraken" ? `${x.name} is dead.', '  note(x.mon === "catlantis" ? `${x.name} raided. Salvaged ${crcMatTxt(L)} · +${L.pts} tide points.${relic}` : x.mon === "wkraken" ? `${x.name} is dead.')
rep('for (const x of mon === "crcpat" ? CRC_PATS : mon === "wkraken" ? CRC_KRAK : CRC_NESTS)', 'for (const x of mon === "crcpat" ? CRC_PATS : mon === "wkraken" ? CRC_KRAK : mon === "catlantis" ? CRC_ATLS : CRC_NESTS)')
rep('  return (x.mon === "wkraken" ? `A wild creature</dd>', '  return (x.mon === "catlantis" ? `A ruin of Atlantis</dd><dt>Its guardians</dt><dd>${crcForceTxt(x)}</dd><dt>Relic</dt><dd>${crcS().relic ? "Recovered this tide" : `◆${CRC_RELIC} and the title “${ATL_TITLE}” on your first raid this tide`}` : x.mon === "wkraken" ? `A wild creature</dd>')
rep('Nearest Kraken (${krk})</button></div>`', 'Nearest Kraken (${krk})</button>${atl ? `<button class="btn" data-act="crcFind" data-m="catlantis">Nearest Drowned City (${atl})</button>` : ""}</div>`')
rep('krk = CRC_KRAK.filter(x => crcLive(x, T) && pirDown(x) <= T).length;', 'krk = CRC_KRAK.filter(x => crcLive(x, T) && pirDown(x) <= T).length, atl = CRC_ATLS.filter(x => crcLive(x, T) && pirDown(x) <= T).length;')
rep('m === "wkraken" ? "No Kraken within reach right now." :', 'm === "wkraken" ? "No Kraken within reach right now." : m === "catlantis" ? "No Drowned City within reach right now." :')
rep("CRC_NESTS, CRC_PATS, CRC_KRAK, CNT_NET,", "CRC_NESTS, CRC_PATS, CRC_KRAK, CRC_ATLS, CNT_NET,")
rep("set: () => [].concat(CRC_NESTS || [], CRC_PATS || [], CRC_KRAK || [], CRC_BOSSES || []),", "set: () => [].concat(CRC_NESTS || [], CRC_PATS || [], CRC_KRAK || [], CRC_ATLS || [], CRC_BOSSES || []),")
rep('carcinid: "s_reef", crcpat: "frigate",', 'carcinid: "s_reef", catlantis: "s_reefcity", crcpat: "frigate",')
rep('Object.assign(MON_EL, { carcinid: "water", crcpat: "water", wkraken: "water" });', 'Object.assign(MON_EL, { carcinid: "water", crcpat: "water", wkraken: "water", catlantis: "water" });')
rep('["crck", "The Kraken", () => ({ ckrak: 2 })],', '["crck", "The Kraken", () => ({ ckrak: 2 })], ["crca", "The Drowned City", () => ({ catl: 1, cguard: 4, cwar: 3, ccrys: 1, cvang: 1, cregent: 1 })],')
rep('/^crcp/.test(k) ? "crcpat" : k === "crck" ? "wkraken" : "carcinid"; }', '/^crcp/.test(k) ? "crcpat" : k === "crck" ? "wkraken" : k === "crca" ? "catlantis" : "carcinid"; }')
# the Advisor opens its fights; its first raid opens The Drowned City in the Archives too
rep('if (ks.length && ks.every(k => k === "ckrak")) return "wkraken";', 'if (ks.length && ks.every(k => k === "ckrak")) return "wkraken"; if (ks.includes("catl")) return "crcatl"; /* v872 */')
rep('CRC_SAY.cine_kor = ', 'AWE.crcatl = ["That\'s a piece of Atlantis, Commander. They\'ll defend it like it\'s still home.", "Mind the guardians. That city is a shrine to them, and they\'ll die for every stone."]; /* v872 */\nCRC_SAY.cine_kor = ')
rep('["q_atlantis", ["cg0", "cg1", "cg2"].some(dead), !!(C && C.dead)],', '["q_atlantis", ["cg0", "cg1", "cg2"].some(dead) || (M.atl || 0) >= 1, !!(C && C.dead)],')
# the title for the commander who comes back after 60 days or more
rep('S.retPk = { at: T, tier, days }; grantRw(rw, "Welcome back care package");', 'S.retPk = { at: T, tier, days }; grantRw(rw, "Welcome back care package"); if (tier === 3) { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes("Veteran Returns")) S.vpTitles.push("Veteran Returns"); } /* v872 */')
rep('${rw.shards ? ` and ◆${rw.shards}` : ""}. Already in your stores.`', '${rw.shards ? ` and ◆${rw.shards}` : ""}${tier === 3 ? ", and the title “Veteran Returns”" : ""}. Already in your stores.`')
open(p, "w", encoding="utf-8").write(s); print("ok")
