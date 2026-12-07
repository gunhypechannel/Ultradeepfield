"""v1045: every faction's base wears its colour as clearly as Solar's gold and Verdant's green (owner: "Nyx has little to no tint and can
hardly tell the difference", "the gold and green bases have a lot of buildings changed the same color but for the blue and red base the
change is almost unnoticeable").
1. Hand-built buildings (colMats): Terran was plain grey (its plating was hard-coded grey) and Nyx was grey with a few red trims. Terran is
   now steel blue and Nyx dark crimson gunmetal, at the same strength as Solar's gold and Verdant's jade.
2. Sculpted buildings (the Meshy models on stronger devices) had no faction colour at all: their grey and white plating now takes the
   faction's colour too (painted details, lights and windows keep their own colours)."""
import sys, os, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1045;", s); assert k == 1
rep("bSteel: 0x9aa6b2, bLight: 0xc9d1d8, bDark: 0x8a949e,", "bSteel: 0x6f93c8, bLight: 0xb4cdec, bDark: 0x2c4a78,")
rep("bSteel: 0x7a828e, bLight: 0x9ea6b2, bDark: 0x4e555f,", "bSteel: 0x7a2e38, bLight: 0xb04452, bDark: 0x24161a,")
rep('fac === "terran" ? "#a9b4bf" : hx(F.bSteel)', 'hx(F.bSteel)')
rep('fac === "terran" ? "#4a545e" : hx(F.bDark)', 'hx(F.bDark)')
rep('fac === "terran" ? "#dfe5ea" : hx(F.bLight)', 'hx(F.bLight)')
rep('const tc = c => fac === "terran" ? c : 0xd4d4d4;', 'const tc = c => 0xd4d4d4; /* v1045 every faction bakes its colour into the plating */')
# sculpted buildings: a shared uniform carries the player's faction colour; grey plating takes it, painted parts keep theirs
rep("          c *= t * f + (1.0 - t); diffuseColor.rgb = pow(clamp(c, 0.0, 1.0), vec3(2.2)); }`)",
    "          c *= t * f + (1.0 - t); { float g = (1.0 - keep) * uFacK; c = mix(c, uFacC * (.35 + 1.15 * dot(c, vec3(.2126, .7152, .0722))), g); } diffuseColor.rgb = pow(clamp(c, 0.0, 1.0), vec3(2.2)); }`)")
rep('et.flipY = false; et.encoding = TH.sRGBEncoding; et.needsUpdate = true; m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader // v360 polished metal, paint kept',
    'et.flipY = false; et.encoding = TH.sRGBEncoding; et.needsUpdate = true; m.onBeforeCompile = sh => { facBldU(); sh.uniforms.uFacC = FACB_U.c; sh.uniforms.uFacK = FACB_U.k; sh.fragmentShader = "uniform vec3 uFacC; uniform float uFacK;\\n" + sh.fragmentShader // v360 polished metal, paint kept (v1045 + the faction colour)')
rep('m.customProgramCacheKey = () => "bld360";', 'm.customProgramCacheKey = () => "bld1045";')
a = "async function glbLights(k, s) {"
rep(a, """/* v1045 the faction colour the sculpted buildings take: one shared uniform, kept in step with the player's faction */
const FACB = { terran: [0x5f8fd8, .55], solar: [0xe2b256, .5], nyx: [0xc4323f, .55], verdant: [0x4fc890, .5] }, FACB_U = { c: { value: null }, k: { value: 0 } };
function facBldU() { if (!TH) return; const f = facOf(), d = FACB[f] || FACB.terran; if (FACB_U.f === f && FACB_U.c.value) return; FACB_U.f = f; FACB_U.c.value = new TH.Color(d[0]); FACB_U.k.value = d[1]; }
setInterval(() => { try { facBldU(); } catch (e) {} }, 1500);
""" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
