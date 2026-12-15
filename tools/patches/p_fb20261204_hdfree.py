# fb-20261204: an iPhone crash report (owner, v1019): a Quetzalcoatl Stress test replay was closed and the same replay opened
# again 4 s later; the game was killed as the second one opened. The battle's own canvases are emptied on close (battleFree),
# but the Titan HD layers added in v1017/v1018/v1021 are not: the Titan renderer (PNR.r) stays at its full-screen HD size
# (up to ~1.7 million pixels with antialiasing), Quetzalcoatl's sharp effects canvas (QHD.fx, up to 2 million pixels) and the
# super boss HD canvas (WBHD.el) stay allocated after the battle screen is removed. Closing a battle now empties both 2D
# layers and shrinks the Titan renderer to 1x1 (PNR.w = 0, so the next Titan draw sizes it again exactly as on first use).
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('crumb("battle closed"); battleFree(battle); wbArtFree();',
  'crumb("battle closed"); battleFree(battle); wbArtFree(); hdLayersFree();'),
 ('function closeBattle() {',
  'function hdLayersFree() { /* fb-20261204 the Titan HD layers are freed with the battle */ try { for (const o of [typeof QHD !== "undefined" ? QHD : null, typeof WBHD !== "undefined" ? WBHD : null]) { if (!o) continue; const c = o === QHD ? o.fx : o.el; if (c) { c.width = c.height = 0; if (c.parentNode) c.parentNode.removeChild(c); } if (o === QHD) { o.fx = o.fxc = null; o.el = null; } else { o.el = o.x = null; o.T = -1; } } } catch (e) {}\n'
  '  try { if (PNR.r) { PNR.r.setSize(1, 1, false); PNR.w = 0; } } catch (e) {} }\n'
  'function closeBattle() {'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
