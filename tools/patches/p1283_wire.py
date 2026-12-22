"""v1283 the cosmetic preview remastered: every kind shows full size, Armory pieces on the live flagship stage, one kept 3D renderer,
‹ › arrows / swipe / arrow keys through the grid, side by side on wide screens; code in vp1_preview.js"""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1283;", s); assert k == 1
# a banner without art: the dark cloth of its 2D card, lit by its colours (it was a bright gradient that washed out to white)
rep('const gg = x.createLinearGradient(0, 0, w, h); gg.addColorStop(0, d.col); gg.addColorStop(1, d.col2); x.fillStyle = gg; x.fillRect(0, 0, w, h);',
    'x.fillStyle = "#0a1020"; x.fillRect(0, 0, w, h); { const g1 = x.createRadialGradient(0, 0, 0, 0, 0, w * .75); g1.addColorStop(0, d.col); g1.addColorStop(1, "rgba(0,0,0,0)"); x.globalAlpha = .75; x.fillStyle = g1; x.fillRect(0, 0, w, h); const g2 = x.createRadialGradient(w, h, 0, w, h, w * .6); g2.addColorStop(0, d.col2); g2.addColorStop(1, "rgba(0,0,0,0)"); x.globalAlpha = .45; x.fillStyle = g2; x.fillRect(0, 0, w, h); x.globalAlpha = .14; x.strokeStyle = d.col; x.lineWidth = 2; for (let i = -h; i < w; i += 14) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h * .58, 0); x.stroke(); } x.globalAlpha = 1; }')
# a warp trail you can see behind the ship (it was faint and small)
rep('s.material.opacity = .34 * Math.pow(1 - i / n, 1.2); s.scale.setScalar(.34 * (1 - i / n) + .06);',
    's.material.opacity = .8 * Math.pow(1 - i / n, 1.1); s.scale.setScalar(.6 * (1 - i / n) + .1);')
rep('function pnFight(x, f) {', open(D + "/vp1_preview.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1283 ok")
