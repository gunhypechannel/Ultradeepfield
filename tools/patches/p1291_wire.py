"""v1291 the upgrade cinematic ends in a slow coloured glow, not a white-out. The v101 cinematic's reveal used a near-white,
untextured additive sprite (0xbff4ff, opacity .9, growing 3 -> 9 units: a solid bright square over the building) and a pure white
surge ring; the owner's rule is "No white-out flashes, no swelling or size pulsing". The flash is now a textured cyan-teal glow
(soft radial core with fine filaments and grain) at a fixed size that fades gently in and out over the reveal, and the surge ring
takes the blueprint's cyan at a lower opacity. Timing, blueprint, drones, sparks, swap and the tap-to-skip are unchanged."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:90]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1291;", s); assert k == 1
# a textured glow for the reveal (made once): soft core, faint filaments, grain, no hard edge
rep("function upStart(W, k, old, m, L, t) {",
    "const UP_GLOW = () => upStart.gt || (upStart.gt = texCanvas(256, 256, (x, w, h) => { const c = w / 2; let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;\n"
    "  let g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, \"rgba(120,210,235,.55)\"); g.addColorStop(.35, \"rgba(60,160,210,.3)\"); g.addColorStop(.7, \"rgba(40,90,170,.1)\"); g.addColorStop(1, \"rgba(30,60,140,0)\"); x.fillStyle = g; x.fillRect(0, 0, w, h);\n"
    "  x.globalCompositeOperation = \"lighter\"; for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, l = c * (.35 + r() * .55); x.strokeStyle = `rgba(${90 + (r() * 60) | 0},${170 + (r() * 50) | 0},230,${.05 + r() * .07})`; x.lineWidth = .6 + r() * 1.6; x.beginPath(); x.moveTo(c, c);\n"
    "    x.quadraticCurveTo(c + Math.cos(a + .35) * l * .5, c + Math.sin(a + .35) * l * .5, c + Math.cos(a) * l, c + Math.sin(a) * l); x.stroke(); }\n"
    "  x.globalCompositeOperation = \"destination-out\"; for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${r() * .35})`; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }\n"
    "  x.globalCompositeOperation = \"destination-in\"; g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, \"#000\"); g.addColorStop(.8, \"rgba(0,0,0,.6)\"); g.addColorStop(1, \"rgba(0,0,0,0)\"); x.fillStyle = g; x.fillRect(0, 0, w, h); })); /* v1291 */\n"
    "function upStart(W, k, old, m, L, t) {")
rep("surge = mk(new TH.RingGeometry(.9, 1.15, 48).rotateX(-Math.PI / 2), 0xffffff, 0), flash = new TH.Sprite(new TH.SpriteMaterial({ color: 0xbff4ff, transparent: true, opacity: 0, depthWrite: false, blending: TH.AdditiveBlending }));",
    "surge = mk(new TH.RingGeometry(.9, 1.15, 48).rotateX(-Math.PI / 2), 0x5fc8e8, 0), flash = new TH.Sprite(new TH.SpriteMaterial({ map: UP_GLOW(), color: 0x8fd8f0, transparent: true, opacity: 0, depthWrite: false, blending: TH.AdditiveBlending, toneMapped: false })); flash.scale.setScalar(6.5); /* v1291 a textured coloured glow, fixed size */")
rep("F.surge.material.opacity = .9 * (1 - b2); F.flash.material.opacity = Math.max(0, .9 - b2 * 2.2); F.flash.scale.setScalar(3 + b2 * 6);",
    "F.surge.material.opacity = .45 * (1 - b2); { const g = Math.sin(Math.PI * b2); F.flash.material.opacity = .5 * g * g; F.flash.material.rotation = b2 * .35; } /* v1291 a slow fade in and out, no white-out, no growth */")
open(p, "w").write(s)
