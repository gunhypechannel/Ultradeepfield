"""v1100 premium event hull finishes (owner: "the mimic, continuum and crab hull pattern ... look kind of boring, i want them to look more
premium"). Two things made them plain:
* their textures (art/hull/mimic|continuum|carcinid.webp) were 512 crops of event paintings, which smear to mud when wrapped on a hull;
  they are now seamless 1024 patterns made in code (tools/art/hull_premium.py): Mimic Bioweave, organic black-blue cells with glowing
  cyan neural veins; Continuum Black Chrome, mirror-black machine panels with live red circuit traces and rivets; Carcinid Chitin,
  overlapping black-violet shell plates edged in gold with a teal iridescent sheen;
* most ships are imported models, finished by the livery shader (livMat), which knew only metal, gem, obsidian, diamond and holo and
  never read a texture: Mimic wore plain obsidian, Carcinid a gem, Continuum plain metal. The three now have their own kinds (5, 6, 7):
  the pattern wrapped round the hull from three sides (sized to the ship: Mimic cells, Continuum panels and Carcinid scales big enough to read at a glance), its bright lines
  glowing with a slow pulse running down the hull, the ship's own shading kept underneath.
HULL_TV 3 (new texture files). GAME_V 1100."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1100;", s); assert k == 1
rep("const HULL_TEX = {}, HULL_TV = 2;", "const HULL_TEX = {}, HULL_TV = 3;")
rep("new TH.TextureLoader().load(`art/hull/${f}.webp?v=${HULL_TV}`, t => { t.wrapS = t.wrapT = TH.MirroredRepeatWrapping;",
    "new TH.TextureLoader().load(`art/hull/${f}.webp?v=${HULL_TV}`, t => { t.wrapS = t.wrapT = HULL_PAT[f] ? TH.RepeatWrapping : TH.MirroredRepeatWrapping; /* v1100 the seamless patterns tile straight */")
rep("const HULL_TEX = {}, HULL_TV = 3;", "const HULL_PAT = { mimic: 1, continuum: 1, carcinid: 1 }; /* v1100 */\nconst HULL_TEX = {}, HULL_TV = 3;")
rep("mimic: 2, carcinid: 1, continuum: 0 }; /* v872 */", "mimic: 5, carcinid: 6, continuum: 7 }; /* v872; v1100 their own patterned kinds */")
rep("const LIV_MR = [[1, .13], [.25, .07], [.7, .05], [.15, .04], [.4, .15]];", "const LIV_MR = [[1, .13], [.25, .07], [.7, .05], [.15, .04], [.4, .15], [.6, .24], [.55, .2], [1, .08]];")
rep("U.uLP = { value: new TH.Vector4(P[0], P[1], P[2], P[3]) }; U.uT = HULL_TU;",
    "U.uLP = { value: new TH.Vector4(P[0], P[1], P[2], P[3]) }; U.uT = HULL_TU; const pf = ka >= 5 ? f : kb >= 5 ? t : null; U.uPT = { get value() { return (pf && hullTex(pf)) || glyTex(); } }; U.uPS = { value: ({ mimic: 1.6, continuum: 1.4, carcinid: 1.0 }[pf] || 1.5) / Math.max(h.x, h.y, h.z, 1e-3) }; /* v1100 */")
rep("uniform vec4 uLP; uniform float uT; uniform sampler2D uGA; uniform vec3 uBh;", "uniform vec4 uLP; uniform float uT; uniform sampler2D uGA; uniform vec3 uBh; uniform sampler2D uPT; uniform float uPS;")
rep("vec3 lvShade(vec3 base, float kd, float d, vec3 q, float fr, out vec3 em, vec3 rim) { em = vec3(0.0);",
    """vec3 lvShade(vec3 base, float kd, float d, vec3 q, float fr, out vec3 em, vec3 rim) { em = vec3(0.0);
  if (kd > 4.5) { vec3 bw = pow(abs(vON), vec3(4.0)); bw /= (bw.x + bw.y + bw.z + 1e-4); vec3 qq = q * uBh * uPS;
    vec3 tx = texture2D(uPT, qq.zy).rgb * bw.x + texture2D(uPT, qq.xz).rgb * bw.y + texture2D(uPT, qq.xy).rgb * bw.z; tx = pow(tx, vec3(2.2));
    float tl = dot(tx, vec3(.3, .59, .11)), pul = .75 + .25 * sin(uT * 1.4 - q.x * 4.0);
    em = tx * smoothstep(.05, .45, tl) * 2.4 * pul + rim * pow(fr, 3.0) * .22; return tx * (0.45 + 0.85 * d); }   /* v1100 the patterned finishes */""")
rep("float hw = mix(step(3.5, uK.x), step(3.5, uK.y), lvTr) * (1.0 - lvLt);", "float hw = mix(step(3.5, uK.x) * step(uK.x, 4.5), step(3.5, uK.y) * step(uK.y, 4.5), lvTr) * (1.0 - lvLt);   /* v1100 only Glyph Holo */")
rep("const n = m.clone(); n.envMapIntensity = 1.75;", "const n = m.clone(); n.envMapIntensity = ka >= 5 ? .8 : 1.75; /* v1100 the patterns read, not the sky */")
open(p, "w", encoding="utf-8").write(s); print("ok v1100")
