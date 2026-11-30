"""v913 (the v884 Academy fixes from main, carried onto the v897-v912 line): Academy fixes found by playing it from a fresh account (owner: "go through the tutorial to look for any issues of breaking
in the tutorial flow so we can fix any and all issues").
1. A fast-start commander heard the Advisor say "type your name and tap Save" at their first build: the step-1 line was read in the
   gap between the prologue's ambush closing and the next scene. Step lines now wait until the prologue is over.
2. The first build looped: the Advisor's speech bubble sat over the Build button on the Metal Extractor card, the guide took Build for
   hidden and said "Close this to continue", over and over. Her bubble no longer counts as covering a target (it moves away), and on a
   building card she stands above the costs whenever the target is below them.
3. "Open the Ancient Archives" could not be finished by following the guide: new records arrive face down ("Tap to reveal"), and the
   guide only knew face-up cards, so it said "Close this to continue" forever. It now reveals, interprets, then opens a record.
4. "Scan a space monster": Show me opened the Finder's monster list, and the guide (with nothing to point at) said "Close this to
   continue", which closed the list Show me had just opened. It now points at a monster in the list.
5. "Join an alliance": the guide had nothing to point at on the Alliances screen. It now points at Quick join, Join or Find an alliance.
6. The second "Read the espionage report" pointed at any report in Mail, usually the old one from the first scouting run, which had
   already been counted: open, "Close this to continue", open again (players tapped Show me up to 7 times here). It now points at the
   new, unread report, and while the probes are still flying it says so instead."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 912;", "const GAME_V = 913;")
# 1. no step line during the prologue
rep('!battle && S.intro && !(sheet && sheet.type === "faction") && !(S.say && S.say.length)) { VOICE.lastStep = S.tut.i;',
    '!battle && S.intro && !G.cineOn && !G.proAfter && !fsFast() && !(sheet && sheet.type === "faction") && !(S.say && S.say.length)) { VOICE.lastStep = S.tut.i; /* v884 not mid-prologue */')
# 2. her bubble never hides a target from the guide; on a building card she stands above the costs
rep('if (top === el || el.contains(top)) return 1; if (top.closest("#coach")) return 3;',
    'if (top === el || el.contains(top)) return 1; if (top.closest("#advh")) return 1; /* v884 her bubble steps aside (advHoloPlace) */ if (top.closest("#coach")) return 3;')
rep('const dr = !el && $(".sheet.full .dres");',
    'const dr0 = $(".sheet.full .dres"), dr = dr0 && (!el || inCoach || r.top > dr0.getBoundingClientRect().top) ? dr0 : null; /* v884 also when the target (Build) is below the costs */')
# 3. the Archives step: reveal a face-down record, interpret it, then open one
rep("""path: () => [['.sheet .arcard.lv2, .sheet .arcard.lv1', "Open a recovered record"], SHOWME]""",
    """path: () => [['.sheet .arcard.lv2:not(.gold), .sheet .arcard.lv1:not(.gold)', "Open a recovered record"], ['.sheet .arcard.gold', "Tap the record to interpret it"], ['.sheet .arcard.back', "Tap a new record to reveal it"], SHOWME] /* v884 new records arrive face down */""")
# 4. scan a monster: point into the Finder's monster list
rep("""find: "w", path: () => [SHOWME]""", """find: "w", path: () => sheet && sheet.type === "find" ? [['.sheet .tgt[data-act="pirate"]', "Tap a monster to scan it"], ['.sheet [data-act="find"][data-r="w"]', "Tap Monsters"], ['.sheet [data-act="pirLvl"][data-v="1-5"]', "Tap 1-5"]] : [SHOWME] /* v884 */""")
# 5. join an alliance: point at the way in
rep("""ok: s => !!myAlly() || G.mode !== "online", go: { v: "ally" }, path: () => [SHOWME]""",
    """ok: s => !!myAlly() || G.mode !== "online", go: { v: "ally" }, path: () => view === "ally" ? [['[data-act="allyQuick"]:not([disabled])', "Tap Quick join"], ['[data-act="allyJoin"]:not([disabled])', "Tap Join"], ['[data-act="allyView"][data-v="list"]', "Tap Find an alliance"], SHOWME] : [SHOWME] /* v884 */""")
# 6. the second espionage report: the new one, or wait for the probes
rep("""go: { v: "mail" }, path: () => [['[data-act="spyOpen"]', "Open the espionage report"], DOCKT("mail", "Open Mail")], rw: { m: 2000, c: 2000, g: 1000, shards: 1 } },""",
    """go: { v: "mail" }, path: () => { const u = (S.spyReps || []).filter(r => !(S.tutSpyRd || []).includes(r.at)).sort((a, b) => b.at - a.at)[0]; /* v884 the new report, not the one already read */
      if (u) return [[`[data-act="spyOpen"][data-id="${u.id}"]`, "Open the new espionage report"], DOCKT("mail", "Open Mail")];
      if (S.fleets.some(f => f.mission === "spy" && f.phase === "out")) return flyWatch("Your probes are on their way. The report lands in Mail when they arrive");
      return [['[data-act="spyOpen"]', "Open the espionage report"], DOCKT("mail", "Open Mail")]; }, rw: { m: 2000, c: 2000, g: 1000, shards: 1 } },""")
open(p, "w", encoding="utf-8").write(s)
print("ok")
