"""v1274 a crash in the first minute after an update is noticed again (from branch fb-20261221-0629, owner's OK 2026-12-21).
fb-20261208 made the launch check ignore a session left open if "Update" was tapped less than 60 s ago, so the update reload itself is
not reported. The note stayed for the whole minute, so when the NEW version was killed within that minute the next launch took it for
the update reload too: no crash report and no safe start. The note is now used once, by the first launch after the tap."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1274;", s); assert k == 1
rep('G.lastCrash = (() => { try { if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length && !(Date.now() - (+localStorage.getItem("udf.upd") || 0) < 60e3)) { /* fb-20261208 */',
    'G.lastCrash = (() => { try { const upd = +localStorage.getItem("udf.upd") || 0; if (upd) localStorage.removeItem("udf.upd"); /* fb-20261221 only the first launch after the tap */ if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length && !(Date.now() - upd < 60e3)) { /* fb-20261208 */')
open(p, "w").write(s); print("p1274 ok")
