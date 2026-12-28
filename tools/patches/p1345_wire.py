"""v1345 the Hollow Choir is on for players and in the schedule (Season 14, from 6 Nov 2028); every story film has a place in the Chronicle (fl2_films.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1345;", s); assert k == 1
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
# the switch: on unless version.json says "hc": 0
rep("const hcFlag = () => !!(G.flags && G.flags.hc);", "const hcFlag = () => !(G.flags && G.flags.hc === 0); /* v1345 on for everyone; version.json \"hc\": 0 turns it off */")
# the schedule page looked 420 days ahead; the Choir's own clock knows its date
rep("hc: () => firstOn(win(t => hcT0(t), HC_LEN))", "hc: () => { const a = hcT0(T); return T >= a && T < a + HC_LEN ? { live: 1 } : a > T ? { next: a } : {}; }")
rep("cnt: () => firstOn(win(t => cntT0(t), CNT_LEN))", "cnt: () => { const a = cntT0(T); return T >= a && T < a + CNT_LEN ? { live: 1 } : a > T ? { next: a } : {}; }")
# the story list tells the Carcinid Tide after Chapter 2, where the calendar has it
rep("if (c === 0 && REEL.crc)", "if (c === 1 && REEL.crc)")
# films
rep("m && +m[1] < FL_CH ? +m[1] + 1 : 0", "m && (+m[1] < FL_CH || flyHas(k)) ? +m[1] + 1 : 0")
rep('${c ? "ch" + c : "sf_" + k}${wide ? "_w" : ""}', '${c ? "ch" + c : "sf_" + k}${wide && !(c > FL_CH) ? "_w" : ""}')
rep('id = flyId(innerWidth > innerHeight ? e.w : e.t), f = id', 'x2 = flGet(k), id = x2 && x2.yt ? flyId2(k) : flyId(innerWidth > innerHeight ? e.w : e.t), f = id')
rep('if (!f || f.out === "Preview" || FLP.w', 'if (!f || (f.out === "Preview" && !(x2 && x2.yt)) || FLP.w')
rep('FLY.L = j && typeof j === "object" ? j : {}; })', 'FLY.L = j && typeof j === "object" ? j : {}; if (sheet && sheet.type === "archives" && !sheet.id) softRender(); })')
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "fl2_films.js"), encoding="utf-8").read() + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1345 ok")
