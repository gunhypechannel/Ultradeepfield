"""v1351 no bots: every commander in the galaxy is a real person. The bot list is empty, so their worlds go back to the Hive or open space; what leaned on them has its own answer."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1351;", s); assert k == 1
def rep(a, b, n=1):
    global s; assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
rep("const BOTS = BOT_NAMES.map((name, i) => {", "const NO_BOTS = true; /* v1351 owner: production has no bots. false brings them back */\nconst BOTS = NO_BOTS ? [] : BOT_NAMES.map((name, i) => {")
rep("if (h % 100 >= (n.kind === \"empty\" ? 3 : 8 + n.lvl)) return null;", "if (!BOTS.length || h % 100 >= (n.kind === \"empty\" ? 3 : 8 + n.lvl)) return null;")
rep("while (L.length < 6 && i < 12) { const b = BOTS[Math.floor(R() * BOTS.length)], sc", "while (L.length < 6 && i < 12) { const b = BOTS.length ? BOTS[Math.floor(R() * BOTS.length)] : { name: `Academy practice fleet ${i + 1}` }, sc") # never dressed up as a player
rep("""x.name || "Commander")}${x.ai ? ' <i class="aitag">AI</i>'""", """x.name || "Commander")}${x.ai ? ' <i class="aitag">PRACTICE</i>'""")
rep("function lgAI(wk, frac) {", "function lgAI(wk, frac) { if (NO_BOTS) return [];") # the League's six made-up alliances
rep('<h2 class="sec">This week</h2>${tbl(rows)}`', '<h2 class="sec">This week</h2>${rows.length ? tbl(rows) : `<p class="note">No alliance has scored yet this week. Be the first.</p>`}`')
rep(" Bot commanders are listed too.", "")
rep('if (BOT_HOSTILE) return ""; const T = now(), FB', 'if (BOT_HOSTILE || !BOTS.length) return ""; const T = now(), FB')
# words
rep("Contested space. Mid-strength bots hold territory here.", "Contested space. The Hive holds stronger worlds here.")
rep("Rich worlds, veteran pirates and strong bots.", "Rich worlds, veteran pirates and a strong Hive presence.")
rep("The richest open space. The strongest bots rule it.", "The richest open space. The Hive's strongest worlds outside the Core.")
rep("""\n      <dt>Bot commanders</dt><dd>${bots ? `${bots}, strength ${L.bot[0]}-${L.bot[1]}` : "None (raided from the Inner Belt)"}</dd>""", "\n      ")
rep("tougher pirates and bots, richer fields", "tougher pirates, richer fields")
rep("Solo galaxy: your alliance is you and your bot allies. Sign in to recruit other commanders.", "Solo galaxy: your alliance is just you. Sign in to recruit other commanders.")
rep("founded. Your bot allies joined you.`", "founded.`")
rep('${tile("Bot allies", allyBots().length)}', "")
rep("while bot allies, alliance members and friends send theirs there", "while alliance members and friends send theirs there")
rep("min: add bot allies or call your alliance.`", "min: call your alliance and friends.`")
# omen expeditions: the empty places are filled by reserve crews of your own, at the pace the bots joined
rep("nb = (() => { try { return allyBots().length; } catch (e) { return 0; } })(), t0 = X.at[j]", "nb = BOTS.length ? allyBots().length : OMX_CREW - 1, t0 = X.at[j]")
rep("`, ${C.bots} bot all${C.bots > 1 ? \"ies\" : \"y\"}`", "`, ${C.bots} reserve crew${C.bots > 1 ? \"s\" : \"\"} of your own`", 2)
rep("the next bot ally joins in", "your next reserve crew joins in", 2)
# a clean first hour: nothing pops up over the opening and the prologue, and "new films" waits until the Academy is done
rep("function fmNewCheck() { try { if (!S || G.owner) return;", "const freshBusy = () => !!(G.opn || G.cineOn || document.getElementById(\"opn\") || document.getElementById(\"cine\") || document.getElementById(\"celeb\"));\nfunction fmNewCheck() { try { if (!S || G.owner || freshBusy() || acadOn()) return;")
rep("setInterval(fmNewCheck, 60000);", """{ const t0 = toast, Q = []; let iv = 0; toast = function (m, k) { if (k === "warn" || !document.getElementById("opn")) return t0.apply(this, arguments); if (Q.length < 3 && !Q.some(a => a[0] === m)) Q.push(arguments);
    if (!iv) iv = setInterval(() => { if (freshBusy() || (S && !S.fac && S.fst)) return; const a = Q.shift(); if (a) t0.apply(null, a); if (!Q.length) { clearInterval(iv); iv = 0; } }, 4000); }; }
setInterval(fmNewCheck, 60000);""")
# the season dates come from the server's own calendar
rep('rt: "1½ min", col: "#5fe0d8", at: 0, syn: "A pulse from beyond the Rim, every ninety seconds, in our own call sign. Season 2 begins January 4." }', 'rt: "1½ min", col: "#5fe0d8", at: FL_S2 - 2 * WEEK, syn: "A pulse from beyond the Rim, every ninety seconds, in our own call sign.", lock: "Releases two weeks before Season 2" }')
rep("const FL_V = 1342,", "const FL_V = 1351,") # film 004 was refilmed
# the fresh start: a device that still holds the old empire must not send its old shards, looks or gear up before it starts over
rep("function lr98() {", "const frDue = () => { try { const L = +((G.flags || {}).lr || 0) || RESET0; return !!(L && S && !S.lr98 && S.t < L && now() >= L); } catch (e) { return false; } };\nfunction lr98() {")
rep('async function shRefresh(force) { if (G.mode !== "online"', 'async function shRefresh(force) { if (frDue() || G.mode !== "online"')
rep("async function lkClaim() { if (LK.busy ||", "async function lkClaim() { if (frDue() || LK.busy ||")
rep("async function invBoot() { if (!invOn() ||", "async function invBoot() { if (frDue() || !invOn() ||")
# v1337's event-film styling (.cine: invisible until .on) also matched #app.cine, so the whole game was invisible in every cinematic moment: a new
# player HEARD the opening over a black screen. The film overlays now carry a class of their own.
rep(".cine{position:absolute;inset:0;overflow:hidden;opacity:0;", ".evfilm{position:absolute;inset:0;overflow:hidden;opacity:0;")
rep(".cine.on{opacity:1}", ".evfilm.on{opacity:1}")
rep('className = "cine evf"', 'className = "cine evfilm evf"')
rep('className = "cine " + cls', 'className = "cine evfilm " + cls')
# "Choose your House" sat behind the lower two buttons: under them now, for as long as they are up
rep("#opn .opsub p.ask{", "#opn:has(.opbt.fac) .opsub{bottom:calc(5vh + 24px + env(safe-area-inset-bottom,0px))}\n#opn .opsub p.ask{")
# the Founder's Week badge lay over the buttons of "This World Is Ours"
rep("body:has(#app.opnon) .bsban,", "body:has(#celeb) #lbchip{opacity:0!important;visibility:hidden!important;pointer-events:none!important}\nbody:has(#app.opnon) .bsban,")
# a galaxy that has just started has no alliance to join, and a new commander cannot found one: the Academy stopped here for good
rep('t: "Join an alliance", say: "Nobody survives an Eclipse alone. Join an alliance, or found your own. Allies share boss hunts, joint strikes and supplies.", ok: s => !!myAlly() || G.mode !== "online"',
 'get t() { return allyNone() ? "Visit the Alliances page" : "Join an alliance"; }, get say() { return allyNone() ? "Nobody survives an Eclipse alone. No alliance has room yet, Commander: take a look at the Alliances page. From Commander Level 3 you can found your own." : "Nobody survives an Eclipse alone. Join an alliance, or found your own. Allies share boss hunts, joint strikes and supplies."; }, ok: s => { if (allyNone() && view === "ally" && !s.tutAlS) { s.tutAlS = 1; dirty(); } return !!myAlly() || G.mode !== "online" || !!s.tutAlS; }')
rep("const TUT = [", """const allyNone = () => { try { return G.mode === "online" && G.ready && !Object.values(G.alliances || {}).some(a => a && a.open !== false && Object.keys(a.members || {}).length < allyCap(a)); } catch (e) { return false; } };
const TUT = [""")
open(p, "w", encoding="utf-8", newline="").write(s); print("p1351 ok")
