# fb-20261202: crash report from the owner's Fold (Android app, v949): "Closed unexpectedly after: session restored: cmd + stress".
# The log shows the app went to the background 9 s after launch; 4 s later the delayed session restore ran (v426 timer) while the
# app was hidden, and its crumb set CRUMBS.open = true again, so the session no longer counted as closed. Android then let the app
# go hours later (a normal background close) and the next launch, 4 h on, reported it as a crash. Same pattern as fb-20261112.
# Now a crumb written while the page is hidden keeps the session closed, and the session restore waits until the game is on screen.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('function crumb(msg) { CRUMBS.open = true; CRUMBS.ev.push(',
  'function crumb(msg) { if (!document.hidden) CRUMBS.open = true; /* fb-20261202 a crumb in the background keeps the session closed */ CRUMBS.ev.push('),
 ('setInterval(() => { if (!G.sessDone && G.ready && S && G.me) { const tn',
  'setInterval(() => { if (!G.sessDone && G.ready && S && G.me && !document.hidden) { const tn'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
