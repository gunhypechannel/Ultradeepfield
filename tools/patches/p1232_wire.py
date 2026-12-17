"""v1232 THE OMENS, PHASE A (approved by the owner 2026-12-17: calendar, the Judge's two steps, the lore drafts).
1. Four omens a season. Weeks 1-4 of Season 1 keep one omen each (played), Voices From the Abyss (shown since Dec 7) carries to the end of
   Season 1, then one omen every two weeks: Five Lights Jan 4, the red Signal Jan 18, the guttering halo Feb 1 (and through week 7),
   Frozen Shards Mar 1, the Drifting Ruins Mar 15, the Broken Glyphs Mar 29, the Stone Worlds Apr 12. omenWk/omenWk0/omStart share one table.
   Nothing already seen changes: up to this week every week gives the same omen as before.
2. Crossed Signals and the Count Breaks move to week 8 of their seasons (Feb 24 and Apr 21 2027, Wednesdays 18:00 UTC), so each season
   ends on its finale and the Count Breaks comes after the twelfth omen. The Shadow at the Wall (week 4 of Season 1, Dec 2) stays.
3. The Judge in two steps: a clear silhouette (50%) after Crossed Signals' answer, fully in view when the Count Breaks' last stage opens his eyes.
4. The Countdown's twelve marks are the Cube count's twelve large ticks, one per omen: the arc lights one per omen begun (8 when the
   season opens), and its lines are reworded to match (weeks 0, 1, 3, 5, 7). Omen 12's Advisor line: "Twelve omens" (was "Eight").
   These six lines are text until their new clips are recorded (ElevenLabs approved by the owner).
5. The recap opens with the season and its question (owner-approved wording)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
def repall(a, b):
    global s; c = s.count(a); assert c >= 1, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1232;", s); assert k == 1
rep('const omenWkRaw = T => Math.floor((T - ROT_SEA0) / WEEK), OMEN_W = () => SEA_W * PRO, omenWk = T => { const w = omenWkRaw(T); return w < 4 ? w : w >= OMEN_W() ? 4 * PRO + w - OMEN_W() : 4 + Math.floor((w - 4) * (4 * PRO - 4) / (OMEN_W() - 4)); },',
    '/* v1232 four omens a season, one every two weeks from Season 2 (the Abyss carries Season 1\'s last four weeks); week 8 is the finale */\n'
    'const OMW = [0, 1, 2, 3, 4, 4, 4, 4, 5, 5, 6, 6, 7, 7, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11];\n'
    'const omenWkRaw = T => Math.floor((T - ROT_SEA0) / WEEK), OMEN_W = () => SEA_W * PRO, omenWk = T => { const w = omenWkRaw(T); return w < 0 ? w : w < OMW.length ? OMW[w] : 4 * PRO + w - OMEN_W(); },')
rep('omenWk0 = T => { const j = omenWk(T); return ROT_SEA0 + (j < 4 ? j : j >= 4 * PRO ? OMEN_W() + j - 4 * PRO : 4 + Math.ceil((j - 4) * (OMEN_W() - 4) / (4 * PRO - 4))) * WEEK; };',
    'omenWk0 = T => omStart(omenWk(T));')
rep('const omStart = j => ROT_SEA0 + (j < 4 ? j : j >= 4 * PRO ? OMEN_W() + j - 4 * PRO : 4 + Math.ceil((j - 4) * (OMEN_W() - 4) / (4 * PRO - 4))) * WEEK;',
    'const omStart = j => ROT_SEA0 + (j < 0 ? j : j >= 4 * PRO ? OMEN_W() + j - 4 * PRO : OMW.indexOf(j)) * WEEK; /* v1232 */')
rep('if (D.typ === "omen") { const wed = ROT0 + (SEA_W * D.si + 2) * WEEK; return [wed, wed + D.set, wed + D.set + 60e3]; }',
    'if (D.typ === "omen") { const wed = ROT0 + (SEA_W * D.si + (D.si ? SEA_W - 2 : 2)) * WEEK; return [wed, wed + D.set, wed + D.set + 60e3]; } /* v1232 Seasons 2 and 3 end on their finale (week 8); the first played in week 4 */')
rep('return T < a ? .22 : Math.min(1, .22 + .78 * (T - a) / 120e3); }',
    'if (T < a) return .22; const w2 = finWinOf("om2", 0), b = w2[0] + FIN_EV.om2.st[3][0]; /* v1232 two steps: a silhouette after the answer, whole when his eyes open */\n'
    '  return T < b ? Math.min(.5, .22 + .28 * (T - a) / 120e3) : Math.min(1, .5 + .5 * (T - b) / 120e3); }')
rep('tick(W, A, st, t) { const p = ARP(st), f = ARF(st), lit = Math.floor(12 * p + 1e-6);',
    'tick(W, A, st, t) { const p = ARP(st), f = ARF(st), lit = st.prev ? Math.floor(12 * p + 1e-6) : clamp(omenWk(now()) + 1, 0, 12); /* v1232 one large mark per omen begun */')
# reworded lines (owner-approved), everywhere they appear (arc lines, mood map)
L = [("Commander, something is drawing a circle around the Void. Twelve marks. None of them lit... yet.", "Commander, the marks round the Void have joined the Cube's count. Twelve large marks. Eight already lit."),
     ("The first marks around the Void are glowing now. One every few days. It's counting.", "Another of the large marks is glowing. One for every omen. It's counting them, not the days."),
     ("Half the circle is lit. The stars of the middle reaches have started blinking in sequence, like they're keeping time.", "Most of the circle is lit. The stars of the middle reaches have started blinking in sequence, like they're keeping time."),
     ("Nine marks, Commander. Whatever this clock is counting down to, we're nearly out of time.", "Eleven marks, Commander. Whatever this clock is counting down to, we're nearly out of time."),
     ("Ten marks. The Lanterns are blinking in time with it. Even the Rim is counting down.", "Twelve marks. The Lanterns are blinking in time with it. Even the Rim is counting down."),
     ("Eight omens, Commander. Eight Wardens stirring. And the giant at the edge of the galaxy watched every one.", "Twelve omens, Commander. Eight Wardens stirring. And the giant at the edge of the galaxy watched every one.")]
for a, b in L:
    repall(a, b); repall(a.replace("'", "\\'"), b.replace("'", "\\'")) if a.replace("'", "\\'") in s else None
rep('const a = Math.max(0, wi - 3), chip = mode === 2 ? "The story so far" : "Previously, in the Omens", B = [];',
    'const a = Math.max(0, wi - 3), chip = mode === 2 ? "The story so far" : "Previously, in the Omens", B = [];\n'
    '  { const si = clamp(Math.floor((T - VP_BASE) / VP_LEN), 0, 2), Q = [["Season of Omens", "What is moving outside the wall?"], ["Season of the Signal", "Who is calling, and who answered?"], ["Season of the Countdown", "What happens when the count runs out?"]][si]; B.push({ chip: Q[0], txt: Q[1], t: 3600 }); } /* v1232 the season and its question */')
rep('return Math.min(60, wi * 5 + Math.floor(5 * clamp((T - a) / (b - a), 0, .999))); }',
    'let v = wi * 5 + Math.floor(5 * clamp((T - a) / (b - a), 0, .999)); if (wi === 4) v = Math.max(v, 20 + Math.floor(5 * clamp((T - a) / (21 * 864e5), 0, .999))); /* v1232 the Abyss now runs four weeks, not three: never unlight a mark already shown */ return Math.min(60, v); }')
open(p, "w").write(s); print("p1232 ok")
