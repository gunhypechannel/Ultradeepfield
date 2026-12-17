"""v1236 THE OMENS, PHASE D (finales). Crossed Signals and the Count Breaks.
1. The motion rules: no white-out flashes, nothing swelling or pulsing in size, slow motion.
   The Count Breaks: the bright white flash that grew to 1,900 units at the silence is gone (the silence is the exposure dropping);
   each omen's wake glow fades in and out at a fixed size; the count ring and beam no longer jump in size on every fifth mark; the
   inner ring no longer strobes. Crossed Signals: the red burst when the answer lands no longer grows from 260 to 1,460 units, it is a
   fixed red glow at the Cube that fades in and out (peak 55%); the glow above the Cube while the lines cross is a steady size.
2. Watch, filmed (the "Watch" button during the live finale, and the Boss Lab preview): the camera follows the story instead of
   circling the Cube. Crossed Signals: the whole galaxy from high with the four voices in view, the five pillars from inside their ring, the red line from the side; then high over
   the Cube as the lines meet and a slow orbit; then from behind the Cube along the red answer toward the charted stars, and a wide
   shot of the whole line; then the film hands back to the map, wide, where the Judge comes into view (his painting only shows at map distance). The Count Breaks: each omen as it wakes, at its own
   place on the map; a slow orbit and a high view of the sixty marks racing; the silence holds the camera completely still and the
   music stops; for the Judge's eyes the film hands back to the map, which lifts toward his face as it always has. Titles read "The Omens" and the season, not a Ten Seals chapter."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1236;", s); assert k == 1
rep('X.pop.scale.setScalar(160 + 340 * popA); X.pop.material.opacity = .5 * popA;', 'X.pop.scale.setScalar(260); X.pop.material.opacity = .35 * popA; /* v1236 fades, never grows */')
rep('X.ring.scale.setScalar(X.Rk * (1.06 + .02 * beat));', 'X.ring.scale.setScalar(X.Rk * 1.06);')
rep('X.ring2.material.opacity = count ? .35 * fsm(u * 3) * (.6 + .4 * Math.sin(t * .02 * (1 + u * 4))) : 0;', 'X.ring2.material.opacity = count ? .3 * fsm(u * 3) : 0;')
rep('X.beam.scale.set(70 + 40 * beat, 520 + 200 * fsm(u), 1);', 'X.beam.scale.set(80, 520 + 200 * fsm(u), 1);')
rep('X.flash.scale.setScalar(300 + 1600 * fl); X.flash.material.opacity = fl;', 'X.flash.material.opacity = 0; /* v1236 the silence is silent: no white flash */')
rep('X.glow.scale.setScalar(180 + 260 * cross); X.glow.material.opacity = .35 * cross * (.8 + .2 * Math.sin(t * .006));', 'X.glow.scale.setScalar(320); X.glow.material.opacity = .32 * cross;')
rep('X.flash.scale.setScalar(260 + 1200 * fl); X.flash.material.opacity = fl; }',
    'X.flash.scale.setScalar(420); X.flash.material.opacity = .55 * (e >= E[2] ? fsm((e - E[2] - 34e3) / 3e3) * (1 - fsm((e - E[2] - 40e3) / 9e3)) : 0); } /* v1236 a red glow that fades in and out, never a growing burst */')
rep('else if (first) { chrTitle(`The Ten Seals · Chapter ${D.ch}`, D.chap, D.n);',
    'else if (first) { if (D.typ === "omen") chrTitle("The Omens", ["Season of Omens", "Season of the Signal", "Season of the Countdown"][D.si] || D.chap, D.n); else chrTitle(`The Ten Seals · Chapter ${D.ch}`, D.chap, D.n);')
rep('const CHR_W = {};', '''const CHR_W = {};
/* v1236 Watch for the Omen finales: the camera follows the story. Positions come from the set piece on the map (W.fin). */
setTimeout(() => { try { const R0 = () => LAYERS[0].r1, PAL = { root: 55, pad: [220, 261.63, 329.63, 440] }, cpA = X => [X.cp.x, X.cp.y, X.cp.z];
  /* the four voices: the whole galaxy from high (the tide past the wall, the five pillars, the red line, the halo all in view), then the five
     pillars from inside the ring, then the red line from the side, at the scars' own coordinates */
  const wideAll = (X, u) => ({ p: chrP(R0() * 1.15, R0() * .95, -1.9 + u * .06), l: [0, 0, 0], fov: 50 });
  const pillars = (X, u) => { const L2 = (LAYERS[2].r0 + LAYERS[2].r1) / 2, a = .6 + TAU * .4; return { p: chrP(L2 * .35, 230 + 20 * u, a + Math.PI + .5 - u * .05), l: [Math.cos(a) * L2 * .6, 120, Math.sin(a) * L2 * .6], fov: 50 }; };
  const redLine = (X, u) => { const A = chrP(R0() * 2.4, 0, -.7), M = [A[0] * .375, 30, A[2] * .375], b = -.7 + Math.PI / 2; return { p: [M[0] + Math.cos(b) * R0() * .75, 320 + 20 * u, M[2] + Math.sin(b) * R0() * .75], l: M, fov: 48 }; };
  /* the Judge's painting only shows at map distance, so his moments hand the camera back to the map, wide */
  const toMap = (O, ms) => setTimeout(() => { try { if (G.chr !== O) return; chrStop(false, true); const c = G3 && G3.cam; if (c) { c.follow = null; c.followFleet = null; c.goal = { tx: 0, ty: 0, tz: 0, dist: 1700, th: .7 }; } G.finFollow = 0; } catch (e) {} }, ms);
  const over = (X, u) => { const c = cpA(X), a = 1 + u * .12; return { p: [c[0] + Math.cos(a) * R0() * .45, c[1] + R0() * .7, c[2] + Math.sin(a) * R0() * .45], l: [c[0], c[1] + 60, c[2]], fov: 46 }; };
  const orbit = (X, u) => { const c = cpA(X), a = 2 + u * .35; return { p: [c[0] + Math.cos(a) * 560, c[1] + 170, c[2] + Math.sin(a) * 560], l: [c[0], c[1] + 50, c[2]], fov: 44 }; };
  const along = (X, u) => { const c = cpA(X), s = X.src[2], a = Math.atan2(s.z, s.x); return { p: [c[0] - Math.cos(a) * (380 - 40 * u), c[1] + 120, c[2] - Math.sin(a) * (380 - 40 * u)], l: [s.x * 1.3, 40, s.z * 1.3], fov: 44 }; };
  const line = (X, u) => { const c = cpA(X), s = X.src[2], a = Math.atan2(s.z, s.x), m = [(c[0] + s.x * 2.2) / 2, 30, (c[2] + s.z * 2.2) / 2], b = a + Math.PI / 2; return { p: [m[0] + Math.cos(b) * R0() * 1.2, R0() * .6, m[2] + Math.sin(b) * R0() * 1.2], l: m, fov: 48 }; };
  const still = (X, u, F, t, O) => { if (!O.stillP) O.stillP = O.camNow ? { p: O.camNow.p.slice(), l: O.camNow.l.slice(), fov: O.camNow.fov } : { p: chrP(R0() * 1.3, R0() * .6, 2.6), l: [0, 0, 0], fov: 48 }; return O.stillP; };
  const wideJ = (X, u) => ({ p: chrP(R0() * 1.35, R0() * .55, 2.6 + u * .03), l: [0, 0, 0], fov: 48 });
  const wake = far => (X, u, F) => { const n = OMEN_K.filter((k, i) => F.e >= (i + .5) * 60e3).length, k = OMEN_K[Math.max(0, n - 1)], f = omenFocus(k, F.s0), a = Math.atan2(f[2], f[0]) || 0, d = f[3] * (far ? .62 : .42);
    return { p: [f[0] + Math.cos(a + .6 - u * .1) * d, f[1] + d * .45, f[2] + Math.sin(a + .6 - u * .1) * d], l: [f[0], f[1], f[2]], fov: 44 }; };
  const ring = (X, u) => { const c = cpA(X); return { p: [c[0] + 120, c[1] + 980 - 60 * u, c[2] + 320], l: c, fov: 44 }; };
  const silence = (O, on) => { try { const A = O.au; if (!A) return; if (O.musG == null) O.musG = A.mus.gain.value; A.mus.gain.setTargetAtTime(on ? .0001 : O.musG, A.c.currentTime, on ? .2 : 2); } catch (e) {} };
  CHR_W.om3 = { pal: PAL, beatMs: 12000, holdFight: 8000, beats: { voices: [wideAll, pillars, redLine, wideAll], cross: [over, orbit], answer: [along, line], quiet: [wideJ], def: [over] },
    stage(O, st) { if (st === "quiet") toMap(O, 7000); try { chrFx(O.au, st === "voices" ? "rumble" : st === "answer" ? "rise" : "pulse"); } catch (e) {} } };
  CHR_W.om2 = { pal: PAL, beatMs: 12000, holdFight: 9000, beats: { stir: [wake(0), wake(1)], count: [orbit, ring], silence: [still], judge: [wideJ], def: [over] },
    stage(O, st) { if (st === "silence") { O.stillP = null; silence(O, 1); return; } if (st === "judge") { silence(O, 0); toMap(O, 1500); } try { chrFx(O.au, st === "stir" ? "rumble" : st === "judge" ? "boom" : "pulse"); } catch (e) {} } };
} catch (e) {} }, 0);''')
open(p, "w").write(s); print("p1236 ok")
