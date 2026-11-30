# fb-20261130: crash report from the owner's iPhone (v913) logged "error: TypeError: null is not an object (evaluating 'G3.cam') @20730".
# The map's touch handlers (bind3D) stay on its canvas after the map is released (worldDrop sets G3 = null, e.g. when the
# session restore opens the base): a finger lifted, put down or a wheel turn on the old canvas then read G3.cam and threw.
# The handlers now do nothing once the map is gone (pointermove already checked G3). No other change.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/index.html'; t = open(p, encoding='utf-8').read()
R = [
 ('moved = 0; last = null; G3.cam.vel = null; vel = { x: 0, y: 0, t: performance.now() }; });',
  'moved = 0; last = null; if (G3 && G3.cam) G3.cam.vel = null; vel = { x: 0, y: 0, t: performance.now() }; });'),
 ('    if (G3.cam.cine || G3.cam.live) return; // v93: no map glide',
  '    if (!G3 || !G3.cam) return; /* fb-20261130 the map was released under this finger */\n    if (G3.cam.cine || G3.cam.live) return; // v93: no map glide'),
 ('el.addEventListener("wheel", e => { e.preventDefault(); const c = G3.cam, px',
  'el.addEventListener("wheel", e => { e.preventDefault(); if (!G3 || !G3.cam) return; const c = G3.cam, px'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
