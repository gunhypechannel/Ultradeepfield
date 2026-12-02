"""v958: every Titan crisp like the Void Warden (creased shading and light-catching edges, calmer surface glow; p958_crisp.js); Ifryx (both forms) re-sculpted and turned to face the camera."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 957;", "const GAME_V = 958;")
rep("CRC_FACE.pn_aurs = -Math.PI / 2; /* v956 */", "CRC_FACE.pn_aurs = -Math.PI / 2; /* v956 */ CRC_FACE.pn_ifx = CRC_FACE.pn_ifxf = -Math.PI / 2; /* v958 */")
# the engine's generated shimmer and veins (v950) read as grain: calmed to a faint living glow (the last stand's cracks stay)
rep(" totalEmissiveRadiance += vEm * gl * ((sh - .45) * .9 + vein * 1.4 + st * .45 * (.5 + .5 * sin(uTT * 2.6 * sp + sh * 6.)));",
    " totalEmissiveRadiance += vEm * gl * ((sh - .45) * .25 + vein * .3 + st * .45 * (.5 + .5 * sin(uTT * 2.6 * sp + sh * 6.))); /* v958 calm */")
# a Titan painted as cracked stone or obsidian (Ifryx) keeps its cracks of light burning from the start (TT[k].ck), not only at the last stand
rep("smoothstep(1.05, 1.9, st) * (1. - smoothstep(.05, .14, pw))", "max(uTCk, smoothstep(1.05, 1.9, st)) * (1. - smoothstep(.05, .14, pw))")
rep("uniform float uTT, uTRim, uTStg;", "uniform float uTT, uTRim, uTStg, uTCk;")
rep("Object.assign(sh.uniforms, { uTT: TTU.t, uTRim: TTU.rim, uTStg: TTU.stg, uTAc: TTU.ac, uTHot: TTU.hot });", "Object.assign(sh.uniforms, { uTT: TTU.t, uTRim: TTU.rim, uTStg: TTU.stg, uTAc: TTU.ac, uTHot: TTU.hot, uTCk: TTU.ck || (TTU.ck = { value: 0 }) });")
rep("TTU.rim.value = 1; TTU.stg.value = st;", "TTU.rim.value = 1; TTU.stg.value = st; if (!TTU.ck) TTU.ck = { value: 0 }; TTU.ck.value = C.ck || 0;")
rep("TTU.rim.value = 0; TTU.stg.value = 0;", "TTU.rim.value = 0; TTU.stg.value = 0; if (TTU.ck) TTU.ck.value = 0;")
rep('pn_ifx: { ac: [1, .85, .5], sky: ["220,170,80", "255,220,140", "120,80,40", "150,90,200"], hot: [1, .8, .4], ex: .95 },', 'pn_ifx: { ac: [1, .85, .5], sky: ["220,170,80", "255,220,140", "120,80,40", "150,90,200"], hot: [1, .8, .4], ex: .95, ck: .7 },')
rep('pn_ifxf: { ac: [1, .35, .15], sky: ["220,40,20", "255,110,30", "100,10,20", "120,30,120"], hot: [1, .4, .1], ex: .95 } };', 'pn_ifxf: { ac: [1, .35, .15], sky: ["220,40,20", "255,110,30", "100,10,20", "120,30,120"], hot: [1, .4, .1], ex: .95, ck: 1 } };')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p958_crisp.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "\nfunction bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
