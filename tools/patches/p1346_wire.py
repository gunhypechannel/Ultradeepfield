"""v1346 Quetzalcoatl's face whole, smoother and heavier; Aexion's Warform shown whole and head on; Vespera much bigger; Vorakh's visor over his eyes (new head pieces in docs/art/pn/p/vor_*.pup)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1346;", s); assert k == 1
def rep(a, b):
    global s; assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
# Quetzalcoatl: his swim, coils and wingbeats at about 60%; a strike still lands on its beat
rep("dm = dt * (1 - .6 * hang);", "dm = dt * (1 - .6 * hang) * (.58 + .42 * Math.max(str, ch)); /* v1346 slower, heavier (owner) */")
rep("st.wph += dt * fq;", "st.wph += dt * fq * (.6 + .4 * Math.max(ch, g)); /* v1346 */")
# his glints were cut out of a grid of cubes and showed as white squares up close: round now
rep("totalEmissiveRadiance += vec3(1.0, 0.97, 0.92) * step(0.9965 - 0.006 * qW, qH)", "totalEmissiveRadiance += vec3(1.0, 0.97, 0.92) * smoothstep(0.46, 0.1, length(fract(vQP * 30.0) - 0.5)) * step(0.9965 - 0.006 * qW, qH)")
rep("if (QHD.fa > 26) QHD.px = Math.max(4e5, QHD.px * .8)", "if (QHD.fa > 26) QHD.px = Math.max(7e5, QHD.px * .8)")
# jagged edges: very bright rims beside dark space defeat the hardware's smoothing (it averages before the tone map); smoothed along the edge in the last pass, for him alone
rep("bk: { value: .6 } }, vertexShader: vs", "bk: { value: .6 }, aa: { value: 0 } }, vertexShader: vs")
rep('PHDR.comp = mk("uniform sampler2D tA, tB; uniform vec2 px; uniform float ex, bk; varying vec2 vU;', 'PHDR.comp = mk("uniform sampler2D tA, tB; uniform vec2 px; uniform float ex, bk, aa; varying vec2 vU; vec4 q46(vec2 u) { vec4 c = max(texture2D(tA, u), 0.); return vec4(c.rgb / (1. + max(c.r, max(c.g, c.b))), c.a); } float l46(vec4 c) { return dot(c.rgb, vec3(.3, .5, .2)) + c.a * .35; }" +\n      " vec4 e46(vec2 u) { vec4 m = q46(u); float M = l46(m), a = l46(q46(u + vec2(-1., -1.) * px)), b = l46(q46(u + vec2(1., -1.) * px)), c = l46(q46(u + vec2(-1., 1.) * px)), d = l46(q46(u + px)); float lo = min(M, min(min(a, b), min(c, d))), hi = max(M, max(max(a, b), max(c, d))); if (hi - lo > max(.03, hi * .08)) { vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float r = max((a + b + c + d) * .03, .008), s = 1. / (min(abs(g.x), abs(g.y)) + r); g = clamp(g * s, vec2(-6.), vec2(6.)) * px; vec4 A = .5 * (q46(u - g * .1667) + q46(u + g * .1667)), B = A * .5 + .25 * (q46(u - g * .5) + q46(u + g * .5)); float lb = l46(B); m = lb < lo || lb > hi ? A : B; } return vec4(m.rgb / max(.02, 1. - max(m.r, max(m.g, m.b))), m.a); }" +\n      "')
rep('" a = max(a + (a - n) * .45, 0.); float al', '" a = aa > .5 ? e46(vU) : max(a + (a - n) * .45, 0.); float al')
rep("c.bk.value = PHDR.bk || .6; r.setRenderTarget(null)", "c.bk.value = PHDR.bk || .6; c.aa.value = QHD.boost ? 1 : 0; r.setRenderTarget(null)")
# Vespera's size
rep("const k = b.tk26 || 1, Fs = {", "const k = (b.tk26 || 1) * bt46K(b, q), Fs = {")
rep("try { r = s0(ctx, b, q, i, cx, cy - dy, Lr, T, real); if (PNR.fitQ === q", "try { r = s0(ctx, b, q, i, cx + bt46X(b, q, ctx), cy - dy, Lr, T, real); if (PNR.fitQ === q")
# Aexion's Warform: the camera further back, so all of him stands over the fleet; he faces you, and turns part way for one attack in four, then comes back
rep("aexW: [-.1, [-4, 21, 40], [0, 20, 0]]", "aexW: [0, [0, 30, 62], [0, 14, 0]], aexL: [0, [0, 32, 74], [0, 7, 0]], aexS: [0, [0, 34, 88], [0, 2.5, 0]]")   # upright; wide; a phone on its side
rep("? WB_VIEW.aexW : WB_VIEW[m3]", "? (innerWidth > innerHeight * 1.05 ? (innerHeight < 520 ? WB_VIEW.aexS : WB_VIEW.aexL) : WB_VIEW.aexW) : WB_VIEW[m3]")
rep("c.dir = Math.abs(dx) < W * .1 ? 0 : Math.sign(dx); c.from = D.face;", "c.dir = D.face || (D.n + D.fr) % 4 !== 3 || Math.abs(dx) < W * .16 ? 0 : Math.sign(dx) * .55; c.from = D.face; /* v1346 head on (owner) */")
a = "/* ---------- v1337 event cutscenes:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "bt46_boss.js"), encoding="utf-8").read() + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1346 ok")
