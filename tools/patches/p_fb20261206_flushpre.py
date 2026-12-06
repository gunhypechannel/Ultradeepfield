# fb-20261206: a crash report (Android 10, v1030) logged "error: promise: Cannot set properties of undefined (setting 'savedAt')"
# right at launch. The page went to the background before start() had loaded the empire, and the hide handler (and the 6 s save
# timer) called flush() while S was still undefined. flush() now waits until there is an empire to save. No version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('async function flush() {\n  syncPlayer();\n',
  'async function flush() {\n  if (!S) return; /* fb-20261206 nothing to save before the empire is loaded (a hide at launch threw on S.savedAt) */\n  syncPlayer();\n'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
