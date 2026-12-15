# fb-20261208: "Closed unexpectedly after: memory ~152 MB" on the owner's Fold (app 1.0.1, Dec 8 03:52 UTC).
# The session died 8 s after boot, just after the 6 s version check, in the 9 minutes when the v1054 build still called
# itself 1053 (fixed by v1054b), so the "Update now" bar kept coming back and each tap reloaded the page. The flight log
# is only marked clean by pagehide, which the Android app's WebView does not always fire on location.reload(), so an
# update reload was reported as a crash. Now the Update button marks the session clean itself and notes the time
# (udf.upd; anchors updated for the v1140 ?u= reload), and a "dead" session found within a minute of an update tap is not treated as a crash.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('b.querySelector("button").onclick = () => { try { dirty(); flush(); } catch (e) {} setTimeout(() => location.replace(location.pathname + "?u=" + v + location.hash), 400); };',
  'b.querySelector("button").onclick = () => { try { dirty(); flush(); } catch (e) {} setTimeout(() => { try { CRUMBS.open = false; crumbSave(); localStorage.setItem("udf.upd", String(Date.now())); } catch (e) {} location.replace(location.pathname + "?u=" + v + location.hash); }, 400); }; /* fb-20261208: an update reload is not a crash */'),
 ('G.lastCrash = (() => { try { if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length) {',
  'G.lastCrash = (() => { try { if (CRUMBS && CRUMBS.open && CRUMBS.ev && CRUMBS.ev.length && !(Date.now() - (+localStorage.getItem("udf.upd") || 0) < 60e3)) { /* fb-20261208 */'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
