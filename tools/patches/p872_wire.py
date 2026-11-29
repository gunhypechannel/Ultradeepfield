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
# the Carcinid and Continuum hull finishes had no pattern texture (art/hull/carcinid.webp, continuum.webp were never made) and no titan livery
rep("glyph: 4, mimic: 2 };", "glyph: 4, mimic: 2, carcinid: 1, continuum: 0 }; /* v872 */")
rep('glyph: "#30e8ff", mimic: "#0c1620" };', 'glyph: "#30e8ff", mimic: "#0c1620", carcinid: "#170e20", continuum: "#0b0b0e" }; /* v872 without these the shader had no base tint and painted them white */')

# ---- v872 chat: global and alliance chat keep the last 50 messages and never empty out when the 3-hour room rolls over
#      (owner: "messages should always stay and until about 50 and then delete the oldest") ----
rep('''function chatMerge(grp) { const seen = new Set(), all = [].concat(...Object.values(CHAT[grp + "H"] || {}), CHAT[grp + "c"] || []);
  CHAT[grp] = all.filter(m => !seen.has(m.id) && seen.add(m.id)).sort((a, b) => a.t - b.t).slice(-150); chatChanged(); }''',
'''const CHAT_KEEP = 50; /* v872 the newest 50 messages stay on screen; the oldest drop off as new ones arrive */
function chatMerge(grp) { const seen = new Set(), all = [].concat(...Object.values(CHAT[grp + "H"] || {}), CHAT[grp + "c"] || []);
  CHAT[grp] = all.filter(m => !seen.has(m.id) && seen.add(m.id)).sort((a, b) => a.t - b.t).slice(-CHAT_KEEP); chatChanged(); }''')
rep('''function chatHist(grp, base, T) { CHAT[grp + "H"] = {}; // v327: the last 24 hours of rooms, read once (no live updates needed for the past)
  const paths = []; for (let i = 1; i <= 8; i++) paths.push(base + chatSlot(T - i * 3 * 3600e3)); paths.push(base + utcDayAt(T), base + utcDayAt(T - 864e5)); // + the pre-v326 day rooms
  for (const pth of paths) G.db.doc(pth).get().then(s => { if (!s || !s.exists || !CHAT[grp + "H"]) return; CHAT[grp + "H"][pth] = cleanMsgs((s.data() || {}).m).map(m => (m.room = pth, m)); chatMerge(grp); }).catch(() => {}); }''',
'''/* v872 past rooms are read once and kept. A new 3-hour room no longer empties the chat: the room that just closed joins the history and
   only rooms not read yet are fetched. A quiet chat reads further back, a day at a time for up to a week, until it has 50 messages. */
function chatHist(grp, base, T, keep) { if (!keep || !CHAT[grp + "H"]) CHAT[grp + "H"] = {}; const H = CHAT[grp + "H"], gen = CHAT[grp + "Gen"] = (CHAT[grp + "Gen"] || 0) + 1;
  const step = (from, to) => { const paths = []; for (let i = from; i <= to; i++) { const p = base + chatSlot(T - i * 3 * 3600e3); if (!(p in H)) paths.push(p); }
    return Promise.all(paths.map(pth => G.db.doc(pth).get().then(s => { if (CHAT[grp + "Gen"] !== gen) return; H[pth] = s && s.exists ? cleanMsgs((s.data() || {}).m).map(m => (m.room = pth, m)) : []; }).catch(() => { if (CHAT[grp + "Gen"] === gen) H[pth] = []; })))
      .then(() => { if (CHAT[grp + "Gen"] !== gen) return; chatMerge(grp); let n = (CHAT[grp + "c"] || []).length; for (const k in H) n += H[k].length; if (n < CHAT_KEEP && to < 56) return step(to + 1, Math.min(56, to + 8)); }); };
  step(1, 8); }''')
rep('''  if (CHAT.day !== day) { CHAT.day = day; for (const k of ["g", "gp"]) if (CHAT.subs[k]) CHAT.subs[k](); CHAT.g = []; CHAT.gc = []; CHAT.gp = [];
    CHAT.subs.g = chatSub("chat/g-" + day, "c", "g"); CHAT.subs.gp = null; chatHist("g", "chat/g-", T); CHAT.aKey = "?"; }
  const ak = S.ally ? "a-" + S.ally + "-" + day : null;
  if (CHAT.aKey !== ak) { for (const k of ["a", "ap"]) { if (CHAT.subs[k]) CHAT.subs[k](); CHAT.subs[k] = null; } CHAT.a = []; CHAT.ac = []; CHAT.ap = []; CHAT.aKey = ak;
    if (ak) { CHAT.subs.a = chatSub("chat/" + ak, "c", "a"); CHAT.subs.ap = null; chatHist("a", "chat/a-" + S.ally + "-", T); } }''',
'''  /* v872 when the 3-hour room rolls over, the room that just closed is kept as history, so nothing on screen disappears */
  const roll = (grp, path) => { const H = CHAT[grp + "H"], c = CHAT[grp + "c"]; if (H && path) H[path] = (c || []).slice(); CHAT[grp + "c"] = []; };
  if (CHAT.day !== day) { const had = !!CHAT.day; for (const k of ["g", "gp"]) if (CHAT.subs[k]) CHAT.subs[k](); if (had) roll("g", "chat/g-" + CHAT.day); else { CHAT.g = []; CHAT.gc = []; } CHAT.gp = []; CHAT.day = day;
    CHAT.subs.g = chatSub("chat/g-" + day, "c", "g"); CHAT.subs.gp = null; chatHist("g", "chat/g-", T, had); }
  const ak = S.ally ? "a-" + S.ally + "-" + day : null;
  if (CHAT.aKey !== ak) { const same = !!ak && CHAT.aAlly === S.ally && !!CHAT.aKey; for (const k of ["a", "ap"]) { if (CHAT.subs[k]) CHAT.subs[k](); CHAT.subs[k] = null; }
    if (same) roll("a", "chat/" + CHAT.aKey); else { CHAT.a = []; CHAT.ac = []; CHAT.aH = {}; } CHAT.ap = []; CHAT.aKey = ak; CHAT.aAlly = S.ally || null;
    if (ak) { CHAT.subs.a = chatSub("chat/" + ak, "c", "a"); CHAT.subs.ap = null; chatHist("a", "chat/a-" + S.ally + "-", T, same); } else chatChanged(); }''')


# ---- v872 the Harbinger's Archive record gets its staple line back (owner: "that is a staple line of this ship"); the countdown line
#      written in v717 becomes what she says when the record is first found, so the record keeps both ----
rep('"adv": "Its heart beats a moment before the Void\'s, Commander. Not after. Before. I keep asking myself what it\'s counting down to.", "enc": [], "def": []}',
    '"adv": "Its heart beats in time with the Void, Commander. I don\'t like it. But I understand why we built it.", "enc": ["Its heart beats a moment before the Void\'s, Commander. Not after. Before. I keep asking myself what it\'s counting down to."], "def": []}')


# ---- v872 blueprints made plain (owner: "someone had all the tech for dreads but i didnt know it needed a blueprint"): the Shipyard card
#      of a Dreadnought, Reaper or Cube Destroyer shows the blueprint it still needs and where it's earned, and stays locked until then;
#      the Handbook's Fleet chapter explains them ----
rep('''  const right = `<b class="bncnt">${fmt(have)}</b>`, sub = job ? `<span>Building ×${job.left}${first ? ` · next <span data-end="${S.sq[0].next}">${ftime(S.sq[0].next - T)}</span>` : " · queued"}</span>` : miss.length ? lockTxt(miss) : ab ? `<i class="bnlock">🔒 ${ab}</i>` : "";
  return bnCard({ kind: kind === "def" ? "d" : "s", k, name: d.n, art: `data-ship="${k}"`, right, sub, busy: !!job, locked: miss.length > 0 || !!ab, bar:''',
'''  const bpl = kind !== "def" && !job ? bpLine(k) : ""; /* v872 */
  const right = `<b class="bncnt">${fmt(have)}</b>`, sub = job ? `<span>Building ×${job.left}${first ? ` · next <span data-end="${S.sq[0].next}">${ftime(S.sq[0].next - T)}</span>` : " · queued"}</span>` : (miss.length ? lockTxt(miss) : ab ? `<i class="bnlock">🔒 ${ab}</i>` : "") + bpl;
  return bnCard({ kind: kind === "def" ? "d" : "s", k, name: d.n, art: `data-ship="${k}"`, right, sub, busy: !!job, locked: miss.length > 0 || !!ab || !!bpl, bar:''')
rep('''  const sub = first ? `<span>Building ×${p.sq.n} · done <span data-end="${colSqEnd(p)}">${ftime(colSqEnd(p) - T)}</span></span>` : queued ? `<span>${queued} order${queued > 1 ? "s" : ""} queued</span>` : d.max ? '<i class="bnlock">Homeworld shipyard only</i>' : miss.length ? lockTxt(miss) : "";
  return bnCard({ kind: "s", k, pid: p.id, name: d.n, art: `data-ship="${k}"`, right: `<b class="bncnt">${fmt(have)}</b>`, sub, busy: first, locked: miss.length > 0 || !!d.max, bar:''',
'''  const bpl = !first && !queued && !d.max ? bpLine(k) : ""; /* v872 */
  const sub = first ? `<span>Building ×${p.sq.n} · done <span data-end="${colSqEnd(p)}">${ftime(colSqEnd(p) - T)}</span></span>` : queued ? `<span>${queued} order${queued > 1 ? "s" : ""} queued</span>` : d.max ? '<i class="bnlock">Homeworld shipyard only</i>' : (miss.length ? lockTxt(miss) : "") + bpl;
  return bnCard({ kind: "s", k, pid: p.id, name: d.n, art: `data-ship="${k}"`, right: `<b class="bncnt">${fmt(have)}</b>`, sub, busy: first, locked: miss.length > 0 || !!d.max || !!bpl, bar:''')
rep('''function bpBox(k) {''', '''/* v872 one line for a Shipyard card: the blueprint still needed, how many pieces you have, and where they come from */
function bpLine(k) { const B0 = BP[k]; if (!B0 || bpOk(k)) return ""; const C = BPC[B0.c];
  return `<i class="bnlock bpl" style="display:block;color:${C.col}">${C.ic} Blueprint: ${bpHave(B0.c)}/${B0.need} ${C.n}${B0.need > 1 ? "s" : ""} · ${C.src.toLowerCase()}</i>`; }
function bpBox(k) {''')
rep('''["🔧", "Repair docks bring back 30% of lost ships, and 70% of destroyed defenses are rebuilt."]],
    chips: ["30% of lost ships repaired", "70% of defenses rebuilt"]''',
'''["🔧", "Repair docks bring back 30% of lost ships, and 70% of destroyed defenses are rebuilt."],
      ["📜", "The three biggest warships need a blueprint as well as research, and it can't be bought. Dreadnought: 1 Ancient Relic, from wins at pyramids. Reaper: 2 Beast Cores, from winning monster hunts. Cube Destroyer: 5 Cube Fragments, from winning Cube fights. Each win of the right kind can recover a piece; once you have enough, the ship unlocks for good."]],
    chips: ["30% of lost ships repaired", "70% of defenses rebuilt", "Blueprints: Dreadnought, Reaper, Cube Destroyer"]''')


# ---- v872 the Harbinger's swarm line no longer counts six targets (owner picked "Already over") ----
rep('"x_bt_swarm": "The swarm is loose! Six targets, Commander. Watch them fall."', '"x_bt_swarm": "The Harbinger has opened its hive. Whatever\'s out there... it\'s already over."')

rep('"The swarm is loose! Six targets, Commander. Watch them fall.": "excited"', '"The Harbinger has opened its hive. Whatever\'s out there... it\'s already over.": "fierce"')
rep('swarm: ["Neural Swarm released. Six targets, one mind.", "The swarm is loose, Commander!"]', 'swarm: ["The Harbinger has opened its hive. Whatever\'s out there... it\'s already over.", "The swarm is loose, Commander!"]')

open(p, "w", encoding="utf-8").write(s); print("ok")
