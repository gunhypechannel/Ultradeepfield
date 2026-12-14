"""v1162 THE BASE, SHARPER AND BRIGHTER (owner: "how can we make the base view better graphics and sharper cleaner more HDR and glows emissions").
* The base's finishing pass (colBloom's composite) now: sharpens edges (a light unsharp mask on the scene), smooths stair-steps on phones
  that render without multisampling (a cheap edge blend before the sharpen), lifts local contrast and colour a little (filmic grade),
  and blooms more of the bright parts (threshold .8 -> .74, a tighter inner glow and a wider soft halo, tinted by what glows).
* Glows: every lit surface in the base (windows, beacons, engines, signs, the holiday lights) gets a stronger emission (x1.25 on the
  material's emissive, once per material; not on see-through holograms or the holiday decorations), so night and day lights read clearly and feed the bloom.
* Same cost as before (one composite pass); off where the base bloom is off (weak GPUs, graphics FX off).
GAME_V 1162."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1162;", s); assert k == 1
JS = r'''
/* ---------- v1162 the base's finishing pass: sharper, cleaner, brighter glows ---------- */
const COL_FS1162 = `uniform sampler2D tS; uniform sampler2D tA; uniform sampler2D tB; uniform float k; uniform vec2 px; uniform float aa; varying vec2 vUv;
  vec3 at(vec2 o){ return texture2D(tS, vUv + o * px).rgb; }
  float lu(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
  void main(){ vec3 c = at(vec2(0.)), n = at(vec2(0., 1.)), s = at(vec2(0., -1.)), e = at(vec2(1., 0.)), w = at(vec2(-1., 0.));
    if (aa > .5) { float ln = lu(n), ls = lu(s), le = lu(e), lw = lu(w), lc = lu(c), mx = max(max(ln, ls), max(le, lw)), mn = min(min(ln, ls), min(le, lw));
      float edge = smoothstep(.06, .22, mx - mn); vec3 bl = (n + s + e + w + c * 2.) / 6.; c = mix(c, bl, edge * .55); }
    vec3 av = (n + s + e + w) * .25; c = clamp(c + (c - av) * .42, 0., 1.);
    float l = lu(c); c = mix(vec3(l), c, 1.1); c = c * (1. + .08 * smoothstep(.25, .9, l)) - .015 * (1. - smoothstep(0., .25, l));
    vec3 b = texture2D(tA, vUv).rgb * .85 + texture2D(tB, vUv).rgb * 1.05; gl_FragColor = vec4(clamp(c + b * k * (1. - c * .3), 0., 1.), 1.); }`;
{ const o = colBloom; colBloom = function (W) { const B = o.apply(this, arguments); try { if (B && !B.v1162) { B.v1162 = 1; B.bright.uniforms.th.value = .74;
      B.comp.uniforms.px = { value: new TH.Vector2(1 / 1024, 1 / 1024) }; B.comp.uniforms.aa = { value: B.ms ? 0 : 1 }; B.comp.uniforms.k.value = MOBILE ? .6 : .72; B.comp.fragmentShader = COL_FS1162; B.comp.needsUpdate = true;
      const r0 = B.run; B.run = function () { try { const v = W.renderer.getDrawingBufferSize(new TH.Vector2()); B.comp.uniforms.px.value.set(1 / Math.max(2, v.x), 1 / Math.max(2, v.y)); } catch (e) {} return r0.apply(this, arguments); }; } } catch (e) {} return B; }; }
/* stronger emission on every lit base material, once each */
function colGlow1162(W) { if (!W || !W.scene || W.glowN === W.scene.children.length + Object.keys(W.blds || {}).length) return; W.glowN = W.scene.children.length + Object.keys(W.blds || {}).length;
  W.scene.traverse(o => { for (let q = o; q; q = q.parent) if (q.name === "holB") return; const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { if (!m || m.v1162 || !m.emissive || m.transparent || m.wireframe) continue; m.v1162 = 1; const e = m.emissive; if (e.r + e.g + e.b > .02) m.emissiveIntensity = (m.emissiveIntensity == null ? 1 : m.emissiveIntensity) * 1.25; } }); }
{ const d0 = drawColony; drawColony = function (t) { const r = d0.apply(this, arguments); try { if (C3 && ((colGlow1162.n = (colGlow1162.n || 0) + 1) % 30 === 0)) colGlow1162(C3); } catch (e) {} return r; }; }
'''
rep("function shEvents(inline) {", JS + "function shEvents(inline) {")
open(p, "w", encoding="utf-8").write(s)
print("p1162 ok")
