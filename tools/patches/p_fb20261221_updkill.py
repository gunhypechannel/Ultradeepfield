"""fb-20261221 a crash in the first minute after an update was never noticed. fb-20261208 made the launch check ignore a session left
open if "Update" was tapped less than 60 s ago, so the update reload itself is not reported. The note stayed for the whole minute, so
when the NEW version was killed within that minute (heavy: every model loads again) the next launch took it for the update reload too:
no crash report, and no safe start (lighter memory level, no restore onto the galaxy). The note is now used once, by the first launch
after the tap. Owner's iPhone, Dec 21: launches of v1266 and v1267 logged "model load cut off" with no crash row before them."""
import sys
p = sys.argv[1]; s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
rep('G.lastCrash = (() => { try { if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length && !(Date.now() - (+localStorage.getItem("udf.upd") || 0) < 60e3)) { /* fb-20261208 */',
    'G.lastCrash = (() => { try { const upd = +localStorage.getItem("udf.upd") || 0; if (upd) localStorage.removeItem("udf.upd"); /* fb-20261221 only the first launch after the tap */ if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length && !(Date.now() - upd < 60e3)) { /* fb-20261208 */')
open(p, "w", encoding="utf-8").write(s); print("p_fb20261221_updkill ok")
