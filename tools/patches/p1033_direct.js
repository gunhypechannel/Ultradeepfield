/* ---------- v1033 the season films show what the Advisor is talking about (owner: "a lot of the omen videos pan around the map a lot but
   should mix that with more panning around the subject or change they are describing ... make all of this easier to understand and follow
   ... seeing some map glitching when doing the pan sweep around the map, I want to clean all of that up").
   Every week of a season film (the Prologue's three parts, the Choir, the Pantheon, the Ten Seals' in-engine films) now:
   * opens wide on the map for context, then glides in and turns slowly round the thing that week's line describes (the newest comet, the
     ring of lights, the Signal's source and its beam, the newest mark of the Countdown; for the other seasons the centre of that week's
     marks on the map, found from what is actually lit);
   * names it under the week number ("Week 1 · A comet with a backwards tail");
   * cuts through a short dip to black instead of flying the camera across the whole galaxy between weeks (those long sweeps passed
     through the map's planets and rings, which is the glitching);
   * weeks with nothing to say are left out (the Prologue's seasons have five weeks of lines, the films ran nine, the last four silent).
   The Architect record and the Lantern/fleet transmissions no longer show their words twice (typed on screen and again as a subtitle). ---------- */
const FM_WLBL = { /* one per week, nine weeks (v1008), named after that week's own line */
  100: ["A comet with a backwards tail", "More comets, tails toward the Core", "Every tail points at one spot", "Lights round the Core", "The comets that lit the Lanterns", "The ring nearly closed", "The lights are cold", "The comets stop", "The ring complete"],
  102: ["A pulse from beyond the Rim", "A heartbeat across the galaxy", "An old Concord call", "The Signal draws closer", "The pattern becomes a name", "Everyone hears it", "Ships turn toward it", "The beam crosses the Core", "The Signal becomes a beam"],
  101: ["Twelve marks round the Void", "The clock starts counting", "Architect script", "Half the circle lit", "The Void goes quiet", "Nine marks", "The stars keep time", "Ten marks", "The circle closes"] };
const fmPos3 = o => [o.position.x, o.position.y, o.position.z];
const fmLastOn = L => { let r = null; for (const s of L || []) if (s && s.visible && (!s.material || s.material.opacity > .05)) r = s; return r; };
/* where the subject is, from the season's own objects on the map: { p: point, r: how much room it needs } */
const FM_FOCW = {
  100: (A, w) => { const cw = { 0: 0, 1: 1, 2: 2, 7: 4 }[w]; if (cw != null) { const c = A.cm && A.cm[Math.min(cw, A.cm.length - 1)]; if (c && c.h.visible) { /* on film the comet reads: a bigger head, a thicker tail */ c.h.scale.setScalar(64); c.tl.material.size = 24; return { p: fmPos3(c.h), r: w === 7 ? 70 : 90, track: 1, side: 1, hi: .45 }; } }
    if (w === 6) { const s = fmLastOn(A.ring); if (s) return { p: fmPos3(s), r: 40, hi: .6 }; } if (w === 4) return { p: [0, 0, 0], r: 330, hi: .9 }; return { p: [0, 6, 0], r: 105, hi: 1.1 }; },
  102: (A, w) => { const s = A.src ? fmPos3(A.src) : [0, 0, 0], d = Math.hypot(s[0], s[2]) || 1, at = (k, r, hi) => ({ p: [s[0] * k, 6, s[2] * k], r, hi });
    return [at(1, 90), at(1, 210), at(.9, 300, .9), at(.55, d * .5), at(1, 80, .6), at(.25, d * .7, 1), at(.85, 250), { p: [0, 6, 0], r: 140, hi: .8 }, at(.5, d * .62, .9)][w] || at(.5, d * .62); },
  101: (A, w) => { const lit = (A.mk || []).filter(x => x.material && x.material.opacity > .5);
    if (w === 1 || w === 5 || w === 7) { const m = fmLastOn(lit); if (m) return { p: fmPos3(m), r: 48, hi: .8 }; }
    if (w === 2) { const m = lit[0] || (A.mk || [])[0]; if (m) return { p: fmPos3(m), r: 38, hi: .6 }; }
    return w === 3 || w === 6 ? { p: [0, 2, 0], r: 250, hi: 1. } : { p: [0, 4, 0], r: w === 4 ? 95 : 78, hi: 1.1 }; } };
/* any other season: the weighted centre of whatever is lit in that week's marks, and how far they spread */
function fmCentroid(A) { if (!A || !A.grp) return null; let sw = 0, x = 0, y = 0, z = 0; const P = [];
  A.grp.traverse(o => { if (!o.visible || o === A.grp || !(o.isSprite || o.isMesh)) return; const m = o.material, op = m && m.opacity != null ? m.opacity : 1; if (op < .06) return; const wt = op * Math.max(1, Math.min(400, o.scale.x)); const q = new TH.Vector3(); o.getWorldPosition(q); P.push([q.x, q.y, q.z, wt]); sw += wt; x += q.x * wt; y += q.y * wt; z += q.z * wt; });
  if (!sw) return null; x /= sw; y /= sw; z /= sw; let v = 0; for (const q of P) v += q[3] * ((q[0] - x) ** 2 + (q[2] - z) ** 2); return { p: [x, y, z], r: Math.min(700, Math.max(70, Math.sqrt(v / sw) * 1.25)) }; }
/* the week's camera: wide on the map for context, then in and slowly round the subject; the subject is tracked smoothly if it moves */
function fmFocCam(cyc, w, a0, big) { let S = null, side = (w % 2 ? -1 : 1);
  return (u, e, O) => { const A = O.W && O.W.arc, f = A && A.cyc === cyc ? ((FM_FOCW[cyc] && !big ? FM_FOCW[cyc](A, w) : null) || fmCentroid(A)) : null;
    if (f) { if (!S) S = { p: f.p.slice(), r: f.r * (big ? 1.5 : 1), hi: f.hi || .75, b: (Math.hypot(f.p[0], f.p[2]) > 60 ? Math.atan2(f.p[2], f.p[0]) : a0 + w * 1.1) + (f.side ? Math.PI / 2 : 0) }; /* a comet is filmed from the side, so its tail runs across the frame */
      else { const k = f.track ? .12 : .04; S.p = opnLerp(S.p, f.p, k); S.r += (f.r * (big ? 1.5 : 1) - S.r) * .04; } }
    if (!S) return { p: chrP(950, 700, a0 + w * .9 + u * .15), l: [0, 0, 0], fov: 44 };
    const k = chrE(clamp(u / .5, 0, 1)), r = S.r,  D0 = Math.max(560, r * 3.8), D1 = Math.max(170, r * 2.3), D = D0 + (D1 - D0) * k, hy = D * (.75 - .25 * k) * S.hi, an = S.b + side * (.3 + .45 * u); /* high enough to stay clear of the star systems */
    const look = opnLerp([S.p[0] * .5, 0, S.p[2] * .5], S.p, chrE(clamp(u / .4, 0, 1)));
    return { p: [S.p[0] + Math.cos(an) * D, S.p[1] + hy, S.p[2] + Math.sin(an) * D], l: look, fov: 44 - 3 * k }; }; }
/* cuts: a short dip to black at the end of a week, a fade up on the next */
function fmDirect(F, cyc, a0) { if (!F || !F.shots) return F;
  F.shots = F.shots.filter(s => { if (!/^w\d$/.test(s.id)) return true; let L = []; try { L = typeof s.lines === "function" ? s.lines() : s.lines || []; } catch (e) {} return L.length > 0; });
  const dips = new Set(); F.shots.forEach((s, i) => { const m = /^w(\d)$/.exec(s.id), wide = s.id === "end" || s.id === "handoff"; if (!m && !wide) return; const w = m ? +m[1] : 8;
    s.cam = fmFocCam(cyc, w, a0, wide); s.bl = 0; dips.add(i); const en = s.enter;
    s.enter = (O, W) => { if (en) en(O, W); rmVeil(1, .01); rmAt(O, 120, () => rmVeil(0, .7)); const L = m && FM_WLBL[cyc] && FM_WLBL[cyc][w]; if (L) { fmCard(L, `Week ${w + 1}`); rmAt(O, 3400, () => chrTitle("", "", "")); } }; });
  F.shots.forEach((s, i) => { if (!dips.has(i + 1)) return; const tk = s.tick; s.tick = (O, u) => { if (tk) tk(O, u); if (u >= .97 && !chrTalking() && !O.dipT) { O.dipT = O.sh; rmVeil(1, .3); } else if (O.dipT != null && O.dipT !== O.sh) O.dipT = null; }; });
  return F; }
setTimeout(() => { try {
  const s0 = fmSeason; fmSeason = function (cyc, good) { const F = s0(cyc, good); if (F && +cyc >= 100) { const b0 = F.build, t0 = F.tidy; F.build = (W, O) => { if (b0) b0(W, O); try { if (W.nexus) { O.nx0 = W.nexus.visible; W.nexus.visible = false; } } catch (e) {} }; F.tidy = (W, O) => { try { if (W && W.nexus && O && O.nx0 != null) W.nexus.visible = O.nx0; } catch (e) {} if (t0) t0(W, O); }; } return fmDirect(F, +cyc, (+cyc * 1.37) % TAU); };
  const c0 = fmChapter; fmChapter = function (c, ed) { const F = c0(c, ed); let a0 = 0; try { a0 = fmChD(c).a0 || 0; } catch (e) {} return fmDirect(F, c, a0); };
  const cs = chrSub; chrSub = function (line) { let dup = false; if (line) { if (document.querySelector("#chr .fmdev.on .fr")) dup = true; else { const tx = document.querySelector("#chr .fmtx.on"); if (tx && [...tx.querySelectorAll("p[data-t]")].some(p => p.dataset.t === line)) dup = true; } } return cs(dup ? "" : line); };
} catch (e) { console.warn("p1033 direct", e); } }, 0);
