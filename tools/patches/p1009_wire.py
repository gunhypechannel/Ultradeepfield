"""v1009: the story, connected: the Commander's Log, Previously, Keeper Varn and Captain Hale, the Architect Logs, the Question (p1009_story.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1008;", "const GAME_V = 1009;")
rep("advlog: shAdvLog,", "advlog: shAdvLog, clog: shCLog,")
a = 'const id = st.si + ":" + st.w; if (!S.arcSaid[id]) { S.arcSaid[id] = 1;'
rep(a, a + " try { storyWeek(st); } catch (e) {}")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1009_story.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
