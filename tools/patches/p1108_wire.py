"""v1108 faster start-up and a richer galaxy (owner: "make the graphics everywhere better and more enhanced and also well optimized ... build
it all").
* Faster first load: every picture that was baked into the game page as text (boss banners, the Advisor's portrait, planet and flagship art,
  1.2 MB of pictures, 1.6 MB as text) now ships as its own image file in art/emb and loads only when it is shown. The page phones download and read on every
  open drops from 4.1 MB to 3.0 MB compressed.
* The galaxy sky: layered nebula clouds drift very slowly at the edge of the map, tinted toward the colour of the season's finale; a few
  hundred bright stars twinkle softly. Both follow the darkening galaxy (they go out with the stars). Phones get fewer clouds.
GAME_V 1108."""
import sys, re, os, base64, hashlib
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1108;", s); assert k == 1

# ---------- the embedded pictures become files ----------
emb = os.path.join(os.path.dirname(os.path.abspath(p)), "art", "emb"); os.makedirs(emb, exist_ok=True)
EXT = {"image/webp": "webp", "image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/gif": "gif"}
n = 0; saved = 0
def out(m):
    global n, saved
    mime, b64 = m.group(1), m.group(2)
    if mime not in EXT: return m.group(0)
    raw = base64.b64decode(b64 + "=" * (-len(b64) % 4)); h = hashlib.md5(raw).hexdigest()[:16]; fn = f"{h}.{EXT[mime]}"
    fp = os.path.join(emb, fn)
    if not os.path.exists(fp): open(fp, "wb").write(raw)
    n += 1; saved += len(m.group(0)); return f"art/emb/{fn}"
s = re.sub(r"data:(image/[a-z0-9+.-]+);base64,([A-Za-z0-9+/=]{8000,})", out, s)
assert n >= 10, n
print(f"embedded pictures moved out: {n} ({saved/1e6:.2f} MB of text)")

# ---------- the galaxy sky ----------
SKY = r'''
/* v1108 the galaxy sky: slow layered nebula clouds tinted toward the season's finale colour, and soft twinkling bright stars */
function gal1108Tint() { try { const T = now(); let best = null; for (const k in FIN_EV) { const D = FIN_EV[k]; if (!D.col || D.typ === "omen" || D.typ === "eclipse") continue; const w = finCur(k, T), at = w ? T : finNext(k, T); if (!best || at < best[0]) best = [at, D.col]; } return best ? best[1] : "#7aa0ff"; } catch (e) { return "#7aa0ff"; } }
function gal1108CloudTex(seed) { const N = 256, c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"), im = x.createImageData(N, N), R = rnd(seed), P = [];
  for (let o = 0; o < 4; o++) { const g = 4 << o, a = []; for (let i = 0; i < (g + 1) * (g + 1); i++) a.push(R()); P.push([g, a]); }
  const val = (u, v) => { let s = 0, w = .55; for (const [g, a] of P) { const fx = u * g, fy = v * g, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy, q = (i, j) => a[Math.min(g, j) * (g + 1) + Math.min(g, i)], sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    s += w * ((q(ix, iy) * (1 - sx) + q(ix + 1, iy) * sx) * (1 - sy) + (q(ix, iy + 1) * (1 - sx) + q(ix + 1, iy + 1) * sx) * sy); w *= .5; } return s; };
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) { const u = px / N, v = py / N, r = Math.hypot(u - .5, v - .5) * 2, f = clamp(1 - r, 0, 1), n = clamp((val(u, v) - .42) * 2.4, 0, 1), a = n * f * f, k = (py * N + px) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = a * 255; }
  x.putImageData(im, 0, 0); const t = new TH.CanvasTexture(c); t.encoding = TH.sRGBEncoding; return t; }
function gal1108Sky(scene) { const tint = new TH.Color(gal1108Tint()), base = [0x4a6ad0, 0x2aa8b8, 0xa04a9a, 0x5a40b0, 0x3a7ad8, 0x8a5ac8], N = MOBILE ? 3 : 6, R = rnd(1108), neb = scene.userData.neb = scene.userData.neb || [], L = [];
  for (let i = 0; i < N; i++) { const a = i / N * TAU + .4, rr = 2100 + R() * 500, y = (R() - .45) * 900, col = new TH.Color(base[i]).lerp(tint, .35);
    const m = new TH.SpriteMaterial({ map: gal1108CloudTex(31 + i * 17), color: col, transparent: true, opacity: .2 + R() * .12, depthWrite: false, blending: TH.AdditiveBlending }); m.rotation = R() * TAU;
    const sp = new TH.Sprite(m); sp.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); sp.scale.setScalar(1500 + R() * 1100); sp.userData.v1108 = (R() - .5) * 2e-6; scene.add(sp); neb.push(sp); L.push(sp); }
  const n = MOBILE ? 160 : 320, P = new Float32Array(n * 3), C = new Float32Array(n * 3), ph = new Float32Array(n);
  for (let i = 0; i < n; i++) { const u = R() * 2 - 1, th = R() * TAU, Rr = 2550 + R() * 900, q = Math.sqrt(1 - u * u); P[i * 3] = Rr * q * Math.cos(th); P[i * 3 + 1] = Rr * u; P[i * 3 + 2] = Rr * q * Math.sin(th); ph[i] = R() * TAU; C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = 1; }
  const g = new TH.BufferGeometry(); g.setAttribute("position", new TH.BufferAttribute(P, 3)); g.setAttribute("color", new TH.BufferAttribute(C, 3));
  const tw = new TH.Points(g, new TH.PointsMaterial({ size: 4.2, sizeAttenuation: false, map: glowTex("255,255,255", 1), transparent: true, depthWrite: false, vertexColors: true, blending: TH.AdditiveBlending, opacity: .85 }));
  tw.userData.ph = ph; scene.add(tw); scene.userData.tw1108 = tw; scene.userData.cl1108 = L; }
function gal1108Tick(W, t) { const sc = W && W.scene; if (!sc || !sc.userData.tw1108) return; const Z = W.g1108 || (W.g1108 = { at: 0 }); if (t - Z.at < 90) return; const dt = Math.min(500, t - (Z.at || t)); Z.at = t;
  for (const sp of sc.userData.cl1108 || []) sp.material.rotation += sp.userData.v1108 * dt;
  const tw = sc.userData.tw1108, ph = tw.userData.ph, C = tw.geometry.attributes.color, dk = 1 - clamp(((W.gd || {}).v) || 0, 0, 1), s = t * .001;
  for (let i = 0; i < ph.length; i++) { const v = dk * (.35 + .65 * Math.pow(.5 + .5 * Math.sin(s * (.35 + (i % 7) * .06) + ph[i]), 3)); C.array[i * 3] = v; C.array[i * 3 + 1] = v * .97; C.array[i * 3 + 2] = v * (.9 + (i % 3) * .05); } C.needsUpdate = true; }
'''
rep("function init3D(host) {", SKY.lstrip("\n") + "function init3D(host) {")
rep("(scene.userData.neb = scene.userData.neb || []).push(sp); }", "(scene.userData.neb = scene.userData.neb || []).push(sp); }\n  try { gal1108Sky(scene); } catch (e) { console.warn(e); } /* v1108 */")
rep("galDarkTick(W, T); /* v891 */", "galDarkTick(W, T); /* v891 */ try { gal1108Tick(W, t); } catch (e) {} /* v1108 */")
open(p, "w", encoding="utf-8").write(s); print("ok v1108")
