"""v1253 iPhone: no crash switching between the galaxy and the base right after coming back from the background, or when switching back
and forth quickly. The owner's iPhone closed the page twice (v1241, v1252) at "base waits for the map to be freed": iOS had not finished
taking back the released world's memory when the next one was built a second later. The wait before the next world is built is now 2.6 s
in the 90 s after a return from the background, and 2.2 s when the other world was released less than 5 s before; 1 s otherwise, as before."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1253;", s); assert k == 1
rep("  if (glw0) G.glWait = performance.now() + 1000; /* v588 the wait starts once the release is done */",
    "  if (glw0) { const n0 = performance.now(); let ms = 1000; if (G.bgBackT && n0 - G.bgBackT < 90000) ms = 2600; if (G.glDropT && n0 - G.glDropT < 5000) ms = Math.max(ms, 2200); G.glDropT = n0; G.glWait = n0 + ms; if (ms > 1000) try { crumb(\"next world waits \" + (ms / 1000) + \" s (iPhone memory)\"); } catch (e) {} } /* v588 the wait starts once the release is done; v1253 longer after the background or a quick switch back */")
rep("else if (G.bgDiet) { G.bgDiet = 0; try {", "else if (G.bgDiet) { G.bgDiet = 0; G.bgBackT = performance.now(); try {")
open(p, "w").write(s); print("p1253 ok")
