# fb-20261205: four crash reports from Jiahui Lim (Android 14 app, OnePlus/OPPO CPH2381; v956, v1019, v1030). Two read
# "Closed unexpectedly after: boot done" with no heartbeat at all, and the launches that sent them saw a 0x0 window
# (w 0, h 0): the page had been started while the app was in the background. The app's onRenderProcessGone handler
# recreates the page when Android kills the WebView renderer, and on a backgrounded app that new page loads hidden. It
# never got a visibilitychange, so its flight log stayed "open" and its own later kill (still hidden) was reported as a
# crash right after boot. Memory was small in every report (~16 MB of textures, 60-68 MB heap), so the game itself is not
# what Android is freeing. Now a page that starts hidden keeps its log closed, and instead leaves a background marker so a
# kill before it is ever shown is reported as "Restarted after N min in the background (on started in the background)".
# Includes the crumb change of the unreleased fb-20261202 (p_fb20261202_hidcrumb.py) when it is not already applied.
# Diagnostics only; no version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('CRUMBS = { open: true, t0: Date.now(), ev: [] };',
  'CRUMBS = { open: !document.hidden, t0: Date.now(), ev: [] }; /* fb-20261205 a page started in the background is not a live session yet */'),
 ('document.addEventListener("visibilitychange", () => { try { if (document.hidden && window.__udfLeaving) return;',
  'try { if (document.hidden) localStorage.setItem("udf.bg", JSON.stringify({ t: Date.now(), v: typeof GAME_V !== "undefined" ? GAME_V : 0, view: "started in the background" })); } catch (e) {} /* fb-20261205 */\ndocument.addEventListener("visibilitychange", () => { try { if (document.hidden && window.__udfLeaving) return;'),
]
OLD = 'function crumb(msg) { CRUMBS.open = true; CRUMBS.ev.push('
NEW = 'function crumb(msg) { if (!document.hidden) CRUMBS.open = true; /* fb-20261202 a crumb in the background keeps the session closed */ CRUMBS.ev.push('
if t.count(OLD) == 1:
    R.append((OLD, NEW))
else:
    assert t.count(NEW) == 1, 'crumb() not found'
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
