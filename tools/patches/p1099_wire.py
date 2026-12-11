"""v1099 Anima rebuilt (owner: "keep him, rebuild him"; no flat painting bosses). First form: the Upper Manifestation, a sculpted puppet
(tools/sculpt/an_upper.py, rig 'an_up' in pup_rigs.py, docs/art/pn/p/an_up.pup) drawn live in his fights where the painting was:
* it renders into a canvas the painting's own size (1410 x 1260), framed so his eyes, crown and heart fall where the painting's did, so
  every attack, close-up and landmark of his fight (AN_LM.up) still lands on him;
* he moves slowly (owner rule): a deep slow breath, the head turning and lowering in judgement, the wings lifting and folding a beat
  apart, the ring of the heavens drifting; his attacks draw him up and forward;
* until the puppet has loaded (or if WebGL fails) the painting is drawn as before.
Anima stays silent. GAME_V 1099."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1099;", s); assert k == 1
JS = r"""
/* ---------- v1099 Anima, the Upper Manifestation, as a sculpted puppet ---------- */
PN_PUP.an_up = "an_up";
PN_ANIM.an_up = (J, s, a, k) => { const wu = (a && a.wu) || 0, st = (a && a.st) || 0, S = (w, ph) => Math.sin(s * w + ph);
  const br = .5 - .5 * Math.cos(s * TAU / 7.5);   /* one slow breath every 7.5 s */
  ppP(J.torso, st * .25, .06 * br - .03 + wu * .12, 0); ppR(J.torso, .02 * S(.23, .4), .04 * S(.17, 0), -.025 * br + wu * .05 - st * .07);
  ppR(J.head, .03 * S(.29, 1.1), .12 * S(.13, .3) + .04 * S(.31, 2), .05 * S(.19, -.4) - .06 + wu * .1 - st * .14);   /* he looks over the fleet, then down in judgement */
  for (const [n, sg, ph] of [["R", 1, 0], ["L", -1, 1.3]]) { const lift = .07 * S(.42, ph) + .1 * br + wu * .18 - st * .1;
    ppR(J["w1" + n], sg * lift, sg * .03 * S(.21, ph), 0); ppR(J["w2" + n], sg * (lift * .8 + .05 * S(.42, ph - .9)), 0, .02 * S(.33, ph)); }
  ppR(J.halo, .05 * S(.11, 0), 0, .02 * S(.07, 1)); };
const AN99 = {};
function an99Cv(t, b) { if (!TH || typeof pnPupBuild !== "function") return null; pnPupLoad("an_up"); if (!PN_PUPD.an_up) return null;
  try { if (!AN99.r) { const cv = document.createElement("canvas"); AN99.r = glNew({ canvas: cv, alpha: true, antialias: true }); AN99.r.setPixelRatio(1); AN99.r.outputEncoding = TH.sRGBEncoding;
      AN99.r.toneMapping = TH.ACESFilmicToneMapping; AN99.r.toneMappingExposure = 1.15; AN99.r.setClearColor(0, 0); AN99.r.setSize(705, 630, false);
      const S = AN99.sc = new TH.Scene(); S.environment = wbEnv(AN99.r); const L1 = new TH.DirectionalLight(0xfff1e0, 3.2); L1.position.set(6, 6, 4); S.add(L1);
      const L2 = new TH.DirectionalLight(0x7fa8ff, 3.6); L2.position.set(-4, 3, -6); S.add(L2); const L3 = new TH.DirectionalLight(0xffc070, 1.2); L3.position.set(5, -3, -3); S.add(L3); S.add(new TH.AmbientLight(0x50486a, .3));
      AN99.cam = new TH.PerspectiveCamera(28, 1410 / 1260, .5, 200); AN99.cam.position.set(23, 1.6, 0); AN99.cam.lookAt(0, 1.3, 0);
      AN99.o = pnPupBuild("an_up"); if (!AN99.o) { AN99.r = null; return null; } S.add(AN99.o);
      AN99.c2 = document.createElement("canvas"); AN99.c2.width = 1410; AN99.c2.height = 1260; AN99.x2 = AN99.c2.getContext("2d"); }
    const T = (b && b.simT) || 0, A = b && b.anb, act = A && A.ev ? A.ev.reduce((m, e) => { const u = T - e.t0; return u > -1 && u < 2.5 ? Math.max(m, u < 0 ? 1 + u : u < .6 ? 1 : 1 - (u - .6) / 1.9) : m; }, 0) : 0;
    pnPupPose(AN99.o, "an_up", t / 1000, { wu: act * .6, st: act > .8 ? (act - .8) * 5 : 0 }); AN99.r.render(AN99.sc, AN99.cam);
    AN99.x2.clearRect(0, 0, 1410, 1260); AN99.x2.drawImage(AN99.r.domElement, 0, 0, 1410, 1260); return AN99.c2; } catch (e) { AN99.r = null; return null; } }
{ const a1 = aliveDraw; aliveDraw = function (ctx, D0, im, x, y, w, h, b, t, lo) { if (im && im.width === 1410 && im.height === 1260 && !(im instanceof HTMLCanvasElement)) { const c = an99Cv(t, b); if (c) im = c; } return a1(ctx, D0, im, x, y, w, h, b, t, lo); }; }
"""
rep("/* a point of the painting, in the drawing's coordinates now */", JS + "/* a point of the painting, in the drawing's coordinates now */")
open(p, "w", encoding="utf-8").write(s); print("ok v1099")
