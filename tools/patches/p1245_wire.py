"""v1245 LIGHTER SAVES: every save (about every 6 s while playing, and ~1 s after any action) turned the whole empire into text three times:
the full copy (~370 KB for a long-played empire, mostly battle reports), the reports again for their own record, and the empire again without
them for the cloud. Now each part is turned into text once and the three copies are joined from those parts: half the work, byte-for-byte the
same cloud copy and reports record, and a local copy that loads the same. (Fold report: a 951 ms galaxy freeze with save:799 in it.)
Also: the battle no longer reads its canvas size from the page every frame (forced a page layout after each HUD update)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1245;", s); assert k == 1
rep('''  const full = JSON.stringify(S), fsig = secSig(full); let json = full, sig = fsig, reps = null; /* v293: the cloud save leaves the reports out */
  if (store.db && store.uid && store.ready) { const rj = JSON.stringify({ reports: S.reports || [], savedReps: S.savedReps || [] }); if (rj !== store.repsJ) reps = rj;
    json = JSON.stringify(Object.assign({}, S, { reports: undefined, savedReps: undefined, repsSep: 1 })); sig = secSig(json); }''',
'''  /* v1245 each part turned into text once, the copies joined from the parts (was three full passes) */
  const core = JSON.stringify(Object.assign({}, S, { reports: undefined, savedReps: undefined })), R = JSON.stringify(S.reports || []), SR = JSON.stringify(S.savedReps || []), whole = core.length > 2;
  const full = whole ? core.slice(0, -1) + ',"reports":' + R + ',"savedReps":' + SR + "}" : JSON.stringify(S), fsig = secSig(full); let json = full, sig = fsig, reps = null; /* v293: the cloud save leaves the reports out */
  if (store.db && store.uid && store.ready) { const rj = '{"reports":' + R + ',"savedReps":' + SR + "}"; if (rj !== store.repsJ) reps = rj;
    json = whole ? core.slice(0, -1) + ',"repsSep":1}' : JSON.stringify(Object.assign({}, S, { reports: undefined, savedReps: undefined, repsSep: 1 })); sig = secSig(json); }''')
rep('const d = b.qs, cwid = Math.round(cv.clientWidth * d), chei = Math.round(cv.clientHeight * d);',
    'const d = b.qs, cz = bCvSz(cv), cwid = Math.round(cz[0] * d), chei = Math.round(cz[1] * d); /* v1245 the size from a resize watcher: reading it every frame made the browser lay out the page mid-frame after each HUD update */')
rep('function drawBattle(t) {', '''const BCZ = new WeakMap();
function bCvSz(cv) { let z = BCZ.get(cv); if (z) return z; z = [cv.clientWidth, cv.clientHeight];
  try { new ResizeObserver(() => { z[0] = cv.clientWidth; z[1] = cv.clientHeight; }).observe(cv); BCZ.set(cv, z); } catch (e) {} return z; }
function drawBattle(t) {''')
open(p, "w").write(s); print("p1245 ok")
