"""v1173 CONTINUUM'S RED RING, BACK (owner: "where is the secondary effect for continuum hull pattern? we need to restore the red ring that
goes back and forth").
* In battle the Continuum signature is a red ring round the hull that glides slowly from nose to tail and back (it was a thin line that
  only ran one way and faded out, and it was switched off with the rest of the effects on low-effects devices).
* On 3D ships (the hangar, ship pages, the map) the same red ring glides back and forth along the hull in the hull's own material.
* The map's red scan points glide back and forth too. Premium signatures now draw in low-effects mode as well (they are cheap).
GAME_V 1173."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1173;", s); assert k == 1
rep('if (f === "continuum") { const p = (t * .0003 + i * .13) % 1, x = cx + face * L * (.45 - p * .9), h = L * .2; const sa = Math.sin(Math.PI * p); ctx.globalAlpha = .35 * sa; ctx.drawImage(glowSprite("rgba(255,50,40,1)"), x - L * .07, cy - h * 1.1, L * .14, h * 2.2); ctx.strokeStyle = "rgba(255,90,70,1)"; ctx.lineWidth = 1.8 * d; ctx.globalAlpha = .75 * sa; ctx.beginPath(); ctx.moveTo(x, cy - h); ctx.lineTo(x, cy + h); ctx.stroke(); }',
    'if (f === "continuum") { const p = .5 - .5 * Math.cos(t * .0007 + i * 1.3), x = cx + face * L * (.42 - p * .84), h = L * .22, rw = Math.max(2.5 * d, L * .045); ctx.globalAlpha = .4; ctx.drawImage(glowSprite("rgba(255,50,40,1)"), x - L * .1, cy - h * 1.25, L * .2, h * 2.5); ctx.strokeStyle = "rgba(255,80,60,1)"; ctx.lineWidth = 4.5 * d; ctx.globalAlpha = .3; ctx.beginPath(); ctx.ellipse(x, cy, rw, h, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 2 * d; ctx.globalAlpha = .92; ctx.stroke(); } /* v1173 the ring, back and forth */')
rep("if (!lo && !dying) try { hfxOver(", "if (!dying && (!lo || hfxFin(b, i))) try { hfxOver(")
rep("if (!lo && !dying) try { hfxUnder(", "if (!dying && (!lo || hfxFin(b, i))) try { hfxUnder(")
rep("const p = (t * .0002 + ph) % 1, a = k / 8 * TAU; return [Math.cos(a) * wid * .62, Math.sin(a) * wid * .45, len * (.5 - p), len * .07, .75 * Math.sin(Math.PI * p)]",
    "const p = .5 - .5 * Math.cos(t * .0007 + ph * 6.283), a = k / 8 * TAU; return [Math.cos(a) * wid * .62, Math.sin(a) * wid * .45, len * (.42 - p * .84), len * .07, .8]")
rep("em = mix(tx, rim * tl * 1.6, .2) * smoothstep(.2, .62, tl) * 1.55 * pul + rim * pow(fr, 3.0) * .22; return mix(",
    "em = mix(tx, rim * tl * 1.6, .2) * smoothstep(.2, .62, tl) * 1.55 * pul + rim * pow(fr, 3.0) * .22; if (kd > 6.5 && kd < 7.5) { float sw = .82 * sin(uT * .7); em += vec3(1.0, .14, .09) * (1.0 - smoothstep(.015, .075, abs(q.x - sw))) * 2.6; } return mix(")
open(p, "w", encoding="utf-8").write(s)
print("p1173 ok")
