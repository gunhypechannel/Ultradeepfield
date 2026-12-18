# fb-20261218: the owner's Galaxy Z Fold 6 (Android app, v1241) closed 48 s after launch. The launch built the base, the
# session restore then opened the galaxy and built the map cold with the base still alive: the fb-20261129 guard (release
# a base over 150 MB before a cold map build) read memEst(), which is cached for 12 s and still said "base 112" from while
# the base's models were loading. Four seconds later: "memory ~386 MB (map 127, base 232 ...)", the base was released 8 s
# after that, and the app closed (JS heap 521 MB at the last heartbeat).
# Now, on Android: a session restore onto the galaxy always releases the base before the map is built (as iPhone does), and
# any other cold map build measures the base fresh instead of reading the cached estimate. No version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('    if (ANDROID && !IOS && !mapHost && C3 && ((memEst() || {}).col || 0) > 150) worldDrop("col", "before the map is built"); ',
  '    if (ANDROID && !IOS && !mapHost && C3 && (G.sessHold || ((G.memEst = null), (memEst() || {}).col || 0) > 150)) worldDrop("col", G.sessHold ? "before the map is built, session restore" : "before the map is built"); /* fb-20261218 a restore onto the map never keeps the launch base; otherwise measure fresh (the estimate is cached 12 s) */ '),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
