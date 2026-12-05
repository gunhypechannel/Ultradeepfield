# fb-20261129: four crash reports from the owner's Galaxy Z Fold 6 (Android app, v870). Two died with the base (~231 MB of
# textures) and the galaxy map (~128-156 MB) both built: "memory ~409 MB (map 156, base 231 ...)" 5 s after the map was
# built cold from the base, and ~467 MB after a session restore built both. iPhone has kept one world at a time since
# v537/v580; Android kept both. Now on Android, only when the worlds are big:
# (1) opening the map cold releases the base first if the base holds more than 150 MB; opening the base cold releases the
#     map first if the map holds more than 100 MB (as iPhone does since v580);
# (2) the map is not built quietly behind a base of more than 100 MB (mapPrewarm);
# (3) every 2 s: if both worlds are built and together hold more than 250 MB, the one not on screen is released 8 s after
#     you leave it (away from both, the older one). Never in a battle, never the world on screen (worldDrop checks the view).
# Released worlds are built again when opened. No version bump.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
AW = '/* fb-20261129 Android: map + base together closed the Fold app (~400 MB) */'
R = [
 ('if (use3) { if (IOS && G3) worldDrop("gal", "before the base is built"); /* v580 */ ',
  'if (use3) { if (IOS && G3) worldDrop("gal", "before the base is built"); /* v580 */ if (ANDROID && !IOS && G3 && ((memEst() || {}).gal || 0) > 100) worldDrop("gal", "before the base is built"); ' + AW + ' '),
 ('    if (IOS && !mapHost && C3) worldDrop("col", "before the map is built"); /* v580 never two worlds at a cold build */\n',
  '    if (IOS && !mapHost && C3) worldDrop("col", "before the map is built"); /* v580 never two worlds at a cold build */\n'
  '    if (ANDROID && !IOS && !mapHost && C3 && ((memEst() || {}).col || 0) > 150) worldDrop("col", "before the map is built"); ' + AW + '\n'),
 ('function mapPrewarm() { if (IOS) return; /* v537 one world at a time on iPhone/iPad */ ',
  'function mapPrewarm() { if (IOS) return; /* v537 one world at a time on iPhone/iPad */ if (ANDROID && C3 && ((memEst() || {}).col || 0) > 100) return; ' + AW + ' '),
 ('/* v537 one 3D world at a time on iPhone/iPad: 8 s after you leave a world for the other it is released; away from both, the last used stays */\n',
  AW + '\n'
  'setInterval(() => { try { if (!ANDROID || IOS || !G.ready || document.hidden) return; const T = Date.now(); if (view === "galaxy") G.lastGal = T; if (view === "base") G.lastCol = T;\n'
  '  if (battle || !G3 || !C3) return; const v = memEst() || {}; if ((v.gal || 0) + (v.col || 0) <= 250) return; const lg = G.lastGal || 0, lc = G.lastCol || 0;\n'
  '  if (view !== "galaxy" && T - lg > 8000 && (view === "base" || lc > lg)) worldDrop("gal", "two big worlds on Android");\n'
  '  else if (view !== "base" && T - lc > 8000 && (view === "galaxy" || lg > lc)) worldDrop("col", "two big worlds on Android"); } catch (e) {} }, 2000);\n'
  '/* v537 one 3D world at a time on iPhone/iPad: 8 s after you leave a world for the other it is released; away from both, the last used stays */\n'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
