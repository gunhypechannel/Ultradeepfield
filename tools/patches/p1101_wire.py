"""v1101 the hull-finish picker, premium (owner: "do it all"): the preview in Hull finish is a live 3D ship in the chosen finish (and
trim) instead of a still picture. It never spins (owner rule: slow, realistic motion): it sways slowly, about 20 degrees each way over ten
seconds, its patterns and glows alive; picking a finish runs a slow sweep of light across the hull. Drawn only while the picker is on
screen; falls back to the still picture if WebGL fails. GAME_V 1101."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1101;", s); assert k == 1
rep('<canvas class="shipart" data-ship="${sel}" role="img" aria-label="${esc(SH[sel].n)}${fin ? " in " + HULL_F[fin].n : ""}"></canvas>',
    '<canvas class="shipart hf101" data-hship="${sel}" data-fin="${fin || ""}${tr ? "." + tr : ""}" role="img" aria-label="${esc(SH[sel].n)}${fin ? " in " + HULL_F[fin].n : ""}"></canvas>', 2)
rep("if (f) hullTex(f); toast(f ? `${L.length > 1 ? \"Your whole fleet\"", "if (f) { hullTex(f); G.hf101Sw = performance.now(); } toast(f ? `${L.length > 1 ? \"Your whole fleet\"")
JS = r"""
/* ---------- v1101 the hull-finish picker's live preview ---------- */
const HF101 = {};
function hf101Frame(cv, t) { const k = cv.dataset.hship, sp = cv.dataset.fin || ""; if (!TH || !SH[k]) return false;
  if (!HF101.r) { const c = document.createElement("canvas"); HF101.r = glNew({ canvas: c, alpha: true, antialias: true }); HF101.r.setPixelRatio(1); HF101.r.outputEncoding = TH.sRGBEncoding;
    HF101.r.toneMapping = TH.ACESFilmicToneMapping; HF101.r.toneMappingExposure = 1.1; HF101.r.setClearColor(0, 0); const S = HF101.sc = new TH.Scene(); S.environment = wbEnv(HF101.r);
    const L1 = new TH.DirectionalLight(0xfff1e0, 2.6); L1.position.set(4, 6, 5); S.add(L1); const L2 = new TH.DirectionalLight(0x6fc8ff, 2); L2.position.set(-6, 2, -5); S.add(L2); S.add(new TH.AmbientLight(0x404858, .25));
    HF101.cam = new TH.PerspectiveCamera(30, 2, .01, 2000); }
  const key = k + "|" + sp; if (HF101.key !== key) { const g = glbShip(k); if (!g && GLB_V[k] && !HF101.wait) { HF101.wait = t; } if (!g && HF101.wait && t - HF101.wait < 2500) return true;
    if (HF101.o) HF101.sc.remove(HF101.o); const o = g || buildShip(k, shipMats(myAcc())); if (sp) hullFinish(o, sp, k); const P = new TH.Group(); P.add(o); HF101.sc.add(P); P.updateMatrixWorld(true);
    const bb = new TH.Box3().setFromObject(P), sz = bb.getSize(new TH.Vector3()), c0 = bb.getCenter(new TH.Vector3()); o.position.sub(c0); HF101.R = Math.max(sz.x, sz.z, sz.y * 2) * .62; HF101.o = P; HF101.key = key; HF101.wait = 0; }
  const W = Math.max(320, Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1))), H = Math.max(160, Math.round(cv.clientHeight * Math.min(2, devicePixelRatio || 1)));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } if (HF101.w !== W || HF101.h !== H) { HF101.r.setSize(W, H, false); HF101.cam.aspect = W / H; HF101.cam.updateProjectionMatrix(); HF101.w = W; HF101.h = H; }
  const yaw = -.5 + .35 * Math.sin(t * .00063), R = HF101.R / Math.min(1, HF101.cam.aspect / 1.6); HF101.o.rotation.y = yaw; HF101.o.position.y = .02 * R * Math.sin(t * .0009);
  HF101.cam.position.set(R * .4, R * .36, R * 1.85); HF101.cam.lookAt(0, 0, 0); HF101.r.render(HF101.sc, HF101.cam);
  const x = cv.getContext("2d"); x.clearRect(0, 0, W, H); x.drawImage(HF101.r.domElement, 0, 0);
  const sw = G.hf101Sw ? (t - G.hf101Sw) / 1600 : 2; if (sw >= 0 && sw < 1) { const px = -W * .4 + sw * W * 1.8; x.save(); x.globalCompositeOperation = "source-atop"; const g = x.createLinearGradient(px - W * .18, 0, px + W * .18, H * .4);
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, `rgba(255,250,235,${.55 * Math.sin(sw * Math.PI)})`); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); }
  return true; }
(function hf101Loop(t) { try { const cv = document.querySelector("canvas.hf101"); if (cv && cv.isConnected && !document.hidden) { cv.dataset.live = hf101Frame(cv, t || 0) ? "1" : ""; } } catch (e) { HF101.fail = 1; try { document.querySelectorAll("canvas.hf101").forEach(c => { c.dataset.ship = c.dataset.hship; }); render(true); } catch (er) {} }   /* WebGL gone: back to the still picture */
  if (!HF101.fail) requestAnimationFrame(hf101Loop); })();
"""
rep("function hfSw(f, on, act, extra)", JS + "function hfSw(f, on, act, extra)")
open(p, "w", encoding="utf-8").write(s); print("ok v1101")
