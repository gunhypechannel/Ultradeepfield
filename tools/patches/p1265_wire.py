"""v1265 THE GALACTIC CONSIGNMENT DOCK on the galaxy map (owner's brief): xd1_dock.js. A code-built trading station above the Outer
Reach, tappable, opening the Dock panel (Enter Exchange / My Listings / My Transactions / Exchange Information) over the existing
server-authoritative Exchange."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1265;", s); assert k == 1
rep("  if (best && best.aet) { aetTap(best.aet); return; } /* v800 */", "  if (best && best.xdock) { openSheet({ type: \"xc\", tab: \"dock\" }); return; } /* v1265 the Consignment Dock */\n  if (best && best.aet) { aetTap(best.aet); return; } /* v800 */")
rep('function pnFight(x, f) {', open(D + "/xd1_dock.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1265 ok")
