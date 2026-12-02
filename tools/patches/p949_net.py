"""v949: the Academy's safety net (owner: "Go through academy again and fix or resolve any issues that prevent new players from
progressing; ... if something got skipped accidentally it would auto recommend the next progression task so players were always
moving forward"; picked "Full safety net").
1. "Skip tutorial" no longer ends the Academy for good: it pauses it ("Skip for now"). The Quests tab shows a paused card with
   Resume, and the Advisor's directive card has a Resume Academy button. One live player (Googlereview) had skipped at step 2.
2. While the current step waits on a build, research, ships or a fleet in flight, the Advisor card offers the next directive or
   fleet-path step to do meanwhile (after the Academy basics).
3. A step a player is stuck on (Show me tapped 4+ times, or 10 minutes of play on it without a wait, counted in S.tutA) gets
   "Move on to the next step" (no reward for it; recorded in S.tutSk). Not offered for Astrophysics Lv.2 (ends the Academy),
   the Flagship Dock or the flagship itself.
4. Missions (steps 45-53) have had no pointing hand since v339, and that is where live players stall and tap Show me most
   (Build a Colony Ship 25x, Settle your first colony 6-11x, Build 2 Espionage Probes 10x; three players stopped at steps 48, 50
   and 51). Show me on a mission now turns the hand on for that mission until it is done.
Code in p949_net.js."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 948;", "const GAME_V = 949;")
rep("function tutClaim() {", R("p949_net.js").rstrip("\n") + "\nfunction tutClaim() {")
# 1. skip = pause, and resume
rep('''tutSkip: () => { if (!confirm("Skip the Flight Academy? You can't restart it.")) return; S.tut.off = 1; dirty(); coachRender(true); toast("Academy skipped. The Advisor and your quests on the Quests tab still guide you."); },''',
    '''tutSkip: () => { if (!confirm("Skip the Flight Academy for now? Your step and its rewards wait for you: resume any time from the Quests tab.")) return; S.tut.off = 1; S.tut.offAt = now(); dirty(); coachRender(true); toast("Academy paused. Resume it any time on the Quests tab. The Advisor's directives still guide you."); }, /* v949: a pause, not the end */''')
rep('  tutOpen: () => { S.tut.open = 1; S.tut.snz = 0; dirty(); coachRender(true); },',
    '''  tutOpen: () => { S.tut.open = 1; S.tut.snz = 0; dirty(); coachRender(true); },
  tutResume: () => { if (!tutPaused()) return; delete S.tut.off; S.tut.open = 1; S.tut.snz = 0; S.advHop = 0; dirty(); if (sheet) closeSheet(); if (view === "quests") { view = "base"; render(); } coachRender(true); toast(`Welcome back to the ${acadOn() ? "Flight Academy" : "missions"}: ${TUT[S.tut.i].t}`, "win"); }, /* v949 */
  tutPass: () => { const st = TUT[S.tut.i]; if (!tutPassable()) return; if (!confirm(`Move past "${st.t}"? You'll go on to the next step without this one's reward.`)) return; S.tutSk = S.tutSk || {}; S.tutSk[st.id] = now(); S.tut.i++; S.tut.open = 1; dirty(); if (sheet) closeSheet(); coachRender(true); const nx = TUT[S.tut.i]; toast(nx ? `On to the next step: ${nx.t}` : "Academy finished.", "win"); }, /* v949 */''')
# 2+3. the Advisor's Academy card: meanwhile + stuck rows; "Skip for now"
rep('data-act="tutSkip">Skip tutorial</button></div></div>`',
    'data-act="tutSkip">Skip for now</button></div></div>`')
rep('''<div class="cbt">${done ? `<button class="btn amber" data-act="tutClaim">Collect reward</button>` : `<button class="btn" data-act="tutShow">Show me</button>`}${hop}<button class="btn ghost sm" data-act="tutMin">Hide 5 min</button>''',
    '''${tutExtra(done)}<div class="cbt">${done ? `<button class="btn amber" data-act="tutClaim">Collect reward</button>` : `<button class="btn" data-act="tutShow">Show me</button>`}${hop}<button class="btn ghost sm" data-act="tutMin">Hide 5 min</button>''')
# the folded pill says when there's help (stuck) or more to do (waiting), and opens the card instead of Show me
rep('data-act="${done ? "tutClaim" : acadOn() ? "tutOpen" : "tutShow"}"', 'data-act="${done ? "tutClaim" : acadOn() || tutPillTag() ? "tutOpen" : "tutShow"}"')
rep('<small>${done ? "STEP DONE" : acadOn() ? "NEXT TASK" : "MISSION"}</small>', '<small>${done ? "STEP DONE" : tutPillTag() || (acadOn() ? "NEXT TASK" : "MISSION")}</small>')
# the directive card offers the paused Academy back
rep('`<button class="btn" data-act="go">Take me there</button>`}${hop}<button class="btn ghost sm" data-act="pathFold">Later</button>',
    '`<button class="btn" data-act="go">Take me there</button>`}${hop}${tutPaused() ? `<button class="btn ghost sm" data-act="tutResume">🎓 Resume Academy</button>` : ""}<button class="btn ghost sm" data-act="pathFold">Later</button>')
rep('`<button class="btn" data-act="shipShow">Show me</button>`}${hop}<button class="btn ghost sm" data-act="pathFold">Later</button>',
    '`<button class="btn" data-act="shipShow">Show me</button>`}${hop}${tutPaused() ? `<button class="btn ghost sm" data-act="tutResume">🎓 Resume Academy</button>` : ""}<button class="btn ghost sm" data-act="pathFold">Later</button>')
# Quests tab: paused card; stuck/meanwhile on the Academy card
rep('    <h2 class="sec">Quests · Chapter ${S.chapter}', '    ${tutPausedHTML()}<h2 class="sec">Quests · Chapter ${S.chapter}')
rep('<header>${esc(st.t)}</header><p>${esc(st.say)}</p>\n      <div class="rw">', '<header>${esc(st.t)}</header><p>${esc(st.say)}</p>${tutExtra(td)}\n      <div class="rw">')
# 4. Show me on a mission turns the hand on for that mission
rep('(acadOn() || window.__botGuide ? TUT[S.tut.i] : null)', '(acadOn() || window.__botGuide || G.misGd === S.tut.i ? TUT[S.tut.i] : null) /* v949 */')
rep('  tutShow: () => { S.tut.open = 0; S.tut.snz = 0; dirty(); coachRender(true); tutShow(); },',
    '  tutShow: () => { S.tut.open = 0; S.tut.snz = 0; if (!acadOn()) G.misGd = S.tut.i; /* v949: the hand for this mission */ dirty(); coachRender(true); tutShow(); },')
rep('  if (st && S.tut.i < TUT_BASICS) return "tut";', '  if (st && S.tut.i < TUT_BASICS) return "tut";\n  if (st && G.misGd === S.tut.i) return "tut"; /* v949: the mission you asked to be shown */')
# active time on a step (only while the player is here, not waiting)
rep('function tutTrack() { if (!S || !S.tut) return; const k = tutKey(S.tut.i); S.tutT = S.tutT || {}; if (!S.tutT[k]) { S.tutT[k] = now(); dirty(); } }',
    '''function tutTrack() { if (!S || !S.tut) return; const k = tutKey(S.tut.i); S.tutT = S.tutT || {}; if (!S.tutT[k]) { S.tutT[k] = now(); dirty(); }
  const t = performance.now(), dt = Math.min(2000, t - (G.tutAT || t)), st = TUT[S.tut.i]; G.tutAT = t; /* v949: seconds of play on this step, for "Move on" */
  if (st && tutOn() && !document.hidden && t - (G.lastIn || -1e9) < 60000 && !st.ok(S) && !tutWaiting()) { S.tutA = S.tutA || {}; const a = S.tutA[k] || 0, b = a + dt / 1000; S.tutA[k] = Math.round(b * 10) / 10; if (Math.floor(b / 30) !== Math.floor(a / 30)) dirty(); } }''')
open(p, "w", encoding="utf-8").write(s); print("ok")
