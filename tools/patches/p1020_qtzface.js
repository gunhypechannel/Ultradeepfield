/* ---------- v1020 Quetzalcoatl: the face, the light and the sound of the storm (owner: "Can we remaster Quetzalcoatl face and refine it even
   more? And also his lighting and thunder electricity sound effect? Anything better that will make his experience better?", then "Build all")
   FACE (pn_qtz.py, both forms rebuilt; the head and jaw baked twice as fine and given 2.4x / 2x their share of triangles): deep sockets with
   a burning slit-pupil eye and a white-hot core, a heavy brow ridge and cheekbones, scale plates down the muzzle, glowing nostrils, a second
   row of fangs above and below, a forked tongue, and long swept-back horns. Live: his eyes blaze as he gathers and leave a fading trail of
   light when his head whips round; his jaw trembles open in a snarl before a strike.
   LIGHT: the lightning lights him (each arc between his coils flashes a light on the scales beside it, the strike lights his whole head), his
   throat glows and lights his face from below as he charges, a cool rim light follows the camera so his outline always stands clear of space,
   the battle dims as he gathers and flares as the strike lands, and every bolt now leaves a violet afterglow for a moment after it fades.
   SOUND: his thunder is new: a crack, a tearing rip and a long rolling rumble that echoes across the speakers, with close strikes cracking
   first and far ones arriving late as a distant roll; a storm hum under the whole fight rises with his storm; a rising charge before each
   strike; a roar under the strike's thunder; a sub-bass hit on the overdrive. Where the recorded storm sounds are in the game (sfx/qtz_*.mp3,
   made on ElevenLabs), they are used and layered with these; where they're not, the built-in sounds play alone.
   AND: his entrance bursts out of a storm cloud with a thunderclap; rain streaks the battle as his storm builds, heavier in his last stand;
   on Android the phone kicks on each strike and rumbles through the overdrive (iPhones ignore this from a web page). */
const QZS = { buf: {}, tried: 0, hum: null, humG: null, last: 0, far: 0, ent: 0, wu0: 0, st0: 0, od0: null, eye: [[], []], dim: 1, flare: 0 };
function qzsLoad() { if (QZS.tried || !AU.ctx) return; QZS.tried = 1;
  for (const n of ["thunder", "thunder_far", "arc", "charge", "roar", "beam", "hum", "entrance"]) fetch("sfx/qtz_" + n + ".mp3").then(r => r.ok ? r.arrayBuffer() : null).then(a => a && AU.ctx.decodeAudioData(a)).then(bf => { if (bf) QZS.buf[n] = [bf]; }).catch(() => {}); }
const qzsPlay = (n, peak, pan, rate, wet, cut) => { try { return !!QZS.buf[n] && SFX.pb(QZS.buf[n], AU.ctx.currentTime, peak, pan || 0, rate || 1, wet == null ? .35 : wet, cut); } catch (e) { return false; } };
/* the sounds: recorded where they are loaded, and richer built ones always under them */
{ const s0 = qzSnd; qzSnd = function (kind, v, pan) { try { if (!SFX.ok()) return; qzsLoad(); const c = AU.ctx, t = c.currentTime, R = Math.random; v = v || 1; pan = pan || 0;
    if (kind === "thunder") { if (t - (QZS.thT || 0) < .6) return; QZS.thT = t; const rec = qzsPlay("thunder", .95 * v, pan, .92 + R() * .16, .5);
      const o = efxOut(t, pan, .55, 4.2); if (!o) return; const k = rec ? .45 : 1;
      efxNz(o, t, "highpass", 7000, 2200, .7, .5 * v * k, .0005, .07);                       /* the crack */
      efxNz(o, t + .03, "bandpass", 3200, 380, 1.1, .32 * v * k, .004, .4);                  /* the tearing rip */
      for (let i = 0; i < 5; i++) { const d = .12 + i * (.28 + R() * .2), pp = clamp(pan + (R() - .5) * 1.2, -1, 1), oo = efxOut(t + d, pp, .6, 2.4); if (!oo) break;   /* the roll, echoing across the speakers */
        efxNz(oo, t + d, "lowpass", 700 - i * 90, 70, .6, (.34 - i * .05) * v * k, .05 + i * .03, 1.4 + i * .25, .6 + R() * .2); }
      efxOsc(o, t + .02, "sine", 62, 26, .38 * v * k, .015, 2.2); return; }
    if (kind === "far") { if (qzsPlay("thunder_far", .55 * v, pan, .9 + R() * .2, .6, 1400)) return; const o = efxOut(t, pan, .6, 3.4); if (!o) return;
      efxNz(o, t, "lowpass", 420, 60, .6, .2 * v, .25, 2.8, .55); efxOsc(o, t + .1, "sine", 48, 26, .14 * v, .2, 2.4); return; }
    if (kind === "charge") { if (qzsPlay("charge", .7 * v, pan, 1, .25)) return; const o = efxOut(t, pan, .2, 1.8); if (!o) return;
      efxOsc(o, t, "sawtooth", 90, 900, .07 * v, .5, 1.6); efxOsc(o, t, "sine", 200, 1600, .05 * v, .6, 1.6); for (let i = 0; i < 8; i++) efxNz(o, t + i * .18 + R() * .1, "highpass", 3500, 2500, 1, .05 * v * (.4 + i / 8), .001, .02); return; }
    if (kind === "roar") { if (qzsPlay("roar", .55 * v, pan, .95 + R() * .1, .5)) return; const o = efxOut(t, pan, .45, 2); if (!o) return;
      efxOsc(o, t, "sawtooth", 120, 60, .12 * v, .08, 1.4); efxNz(o, t, "bandpass", 500, 260, 1.4, .2 * v, .1, 1.5); efxNz(o, t + 1, "highpass", 4000, 2500, .8, .08 * v, .1, .6); return; }
    if (kind === "sub") { qzsPlay("beam", .85 * v, pan, 1, .4); const o = efxOut(t, pan, .3, 3); if (!o) return; efxOsc(o, t, "sine", 52, 22, .55 * v, .01, 2.6); efxOsc(o, t, "sine", 104, 40, .2 * v, .01, 1.4); return; }
    if (kind === "entrance") { if (qzsPlay("entrance", .9 * v, 0, 1, .5)) return; const o = efxOut(t, 0, .5, 3.6); if (!o) return;
      efxNz(o, t, "bandpass", 300, 1400, .8, .2 * v, .9, 1.2); qzSnd("thunder", 1.1, 0); return; }
    if ((kind === "crackle" || kind === "zap") && R() < .45 && QZS.buf.arc) { const bf = QZS.buf.arc[0], s = c.createBufferSource(), g = c.createGain(), off = R() * Math.max(0, bf.duration - .35), dur = .18 + R() * .2;
      s.buffer = bf; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5 * v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(g); const o = efxOut(t, pan, .15, dur + .1); if (o) { g.connect(o); s.start(t, off, dur + .05); } }
    return s0.apply(this, arguments); } catch (e) {} }; }
/* the storm hum under the whole fight, rising with his storm */
function qzsHum(on, E) { try { if (!SFX.ok()) on = false; const c = AU.ctx; if (!c) return;
    if (on && !QZS.hum) { const g = c.createGain(); g.gain.value = .0001; g.connect(SFX.bus().dry); let src;
      if (QZS.buf.hum) { src = c.createBufferSource(); src.buffer = QZS.buf.hum[0]; src.loop = true; src.connect(g); }
      else { src = noiseSrc(); src.loop = true; const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 220; src.connect(f); const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = 50; const og = c.createGain(); og.gain.value = .25; const of = c.createBiquadFilter(); of.type = "lowpass"; of.frequency.value = 160; o.connect(of); of.connect(og); og.connect(g); f.connect(g); o.start(); QZS.osc = o; }
      src.start(); QZS.hum = src; QZS.humG = g; }
    if (QZS.hum) { QZS.humG.gain.setTargetAtTime(on ? (QZS.buf.hum ? .12 + .25 * E : .05 + .12 * E) : .0001, c.currentTime, on ? .4 : .25);
      if (!on && !QZS.stopT) QZS.stopT = setTimeout(() => { try { QZS.hum.stop(); if (QZS.osc) QZS.osc.stop(); } catch (e) {} QZS.hum = QZS.osc = null; QZS.stopT = 0; }, 900);
      else if (on && QZS.stopT) { clearTimeout(QZS.stopT); QZS.stopT = 0; } } } catch (e) {} }
setInterval(() => { if (QZS.last && performance.now() - QZS.last > 700) { qzsHum(false, 0); QZS.last = 0; try { const u = document.querySelector(".battle canvas.bgu"); if (u) u.style.filter = ""; } catch (e) {} } }, 400);
const qzBuzz = p => { try { if (navigator.vibrate && !(typeof IOS !== "undefined" && IOS)) navigator.vibrate(p); } catch (e) {} };
/* the face alive and his own light: eyes, throat, rim, the lightning's light on him */
function qzLights(J, s, a, k) { const h = J.head; if (!h || !PNR.sc) return; const ab = PN_PUP[k] === "qtz_f" || k === "qtz_f";
  let X = h.userData.qzx; if (!X) { X = h.userData.qzx = {}; const sp = (c, sc) => { const m = new TH.Sprite(new TH.SpriteMaterial({ map: glowTex(c, 1), transparent: true, blending: TH.AdditiveBlending, depthWrite: false, toneMapped: false })); m.scale.setScalar(sc); return m; };
    const ec = ab ? "205,140,255" : "150,230,255"; X.e = [1, -1].map(z => { const m = sp(ec, .4); m.position.set(.66, .42, .5 * z); h.add(m); return m; });
    X.th = new TH.PointLight(ab ? 0xb070ff : 0x8fe0ff, 0, 7, 1.6); X.th.position.set(.75, -.3, 0); h.add(X.th);
    X.ts = sp(ab ? "190,110,255" : "140,220,255", .5); X.ts.position.set(.7, -.28, 0); h.add(X.ts); }
  const P = PNR.qzMv && typeof qzPhase === "function" ? qzPhase(PNR.qzMv.u) : { wu: a.wu || 0, st: a.st || 0, tens: 0 }, od = PNR.qzOd, chg = od != null && od < .38 ? od / .38 : 0, fire = od != null && od >= .38 && od < .72 ? 1 : 0;
  const g = Math.max(P.wu || 0, chg), blaze = .35 + .9 * g + 1.2 * (P.st || 0) + .8 * fire;
  X.e.forEach(m => { m.scale.setScalar(.32 + .42 * blaze + .04 * Math.sin(s * 7)); m.material.opacity = Math.min(1, .55 + .4 * blaze); });
  X.th.intensity = 1.5 + 22 * g + 30 * fire + 10 * (P.st || 0); X.ts.scale.setScalar(.2 + 1.1 * g + 1.6 * fire); X.ts.material.opacity = Math.min(1, .2 + g + fire);
  if (J.jaw && g > .25 && (P.st || 0) < .3) J.jaw.rotation.z -= (.05 + .03 * Math.sin(s * 38)) * g;   /* the snarl: the jaw trembles open before he strikes */
  /* where his eyes are on screen (for the trail) */
  const v = new TH.Vector3(); h.updateWorldMatrix(true, false); PNR.qzEyeW = X.e.map(m => m.getWorldPosition(new TH.Vector3())); }
for (const k of ["qtz_r", "qtz_f"]) { const f0 = PN_ANIM[k]; if (!f0) continue; PN_ANIM[k] = (J, s, a, kk) => { f0(J, s, a, kk); try { qzLights(J, s, a, k); } catch (e) {} }; }
/* the rim light following the camera, and the lightning's light on his scales; both off for every other Titan */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { const on = QZ_FAM(k) && PNR.sc && PNR.cam;
    try { if (PNR.sc) { let L = PNR.qzRim; if (!L) { L = PNR.qzRim = new TH.DirectionalLight(0x8ec8ff, 0); PNR.sc.add(L); PNR.sc.add(L.target); }
        let B = PNR.qzBL; if (!B) { B = PNR.qzBL = new TH.PointLight(0xcfeaff, 0, 5, 1.4); PNR.sc.add(B); }
        if (!on) { L.intensity = 0; B.intensity = 0; } else { const ab = k === "pn_qtzf", o = PNR.o, c = o ? o.getWorldPosition(new TH.Vector3()) : new TH.Vector3(), cp = PNR.cam.position;
          L.color.setHex(ab ? 0xc08cff : 0x8ec8ff); L.target.position.copy(c); L.position.set(2 * c.x - cp.x, c.y + (cp.y - c.y) * .3 + 3, 2 * c.z - cp.z); L.intensity = 1.6 + 1.2 * (PNR.qzE || 0);
          const lit = QZ2.lit, now = performance.now(); if (lit && now - lit.t < 260 && PNR.qtzW && PNR.qtzW[lit.i]) { B.position.copy(PNR.qtzW[lit.i]); B.color.setHex(ab ? 0xd8a0ff : 0xcfeaff); B.intensity = 26 * (1 - (now - lit.t) / 260) * (lit.k || 1); } else B.intensity = 0; } } } catch (e) {}
    if (on && b) { try { QZS.last = performance.now(); qzsHum(true, PNR.qzE || 0); } catch (e) {} }
    return l0.apply(this, arguments); }; }
/* in the battle: the entrance, the dim and the flare, the rain, the eye trails, the charge, the roar, the far thunder, the phone's kick */
{ const f0 = qzFx2; qzFx2 = function (ctx, b, cx, cy, Lr, T) { const r = f0.apply(this, arguments);
    try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, q = lo ? .45 : 1, E = PNR.qzE || 0, ab = PNR.qtzFam === "qtz_f";
      const P = PNR.qzMv && typeof qzPhase === "function" ? qzPhase(PNR.qzMv.u) : null, wu = P ? P.wu : 0, st = P ? P.st : 0, od = PNR.qzOd, chg = od != null && od < .38 ? od / .38 : 0, fire = od != null && od >= .38 && od < .72;
      /* the sounds of the fight's rhythm */
      if (wu > .15 && QZS.wu0 <= .15) qzSnd("charge", .8, 0); if (st > .55 && QZS.st0 <= .55) { qzSnd("roar", .7, 0); qzBuzz([45, 35, 90]); if (b) QZS.flare = 1; }
      if (od != null && od >= .38 && (QZS.od0 == null || QZS.od0 < .38)) { qzSnd("sub", 1, 0); qzBuzz([160, 60, 260, 60, 360]); QZS.flare = 1.3; }
      if (od != null && od < .1 && (QZS.od0 == null || QZS.od0 >= .1 || QZS.od0 > od)) qzSnd("charge", 1, 0);
      QZS.wu0 = wu; QZS.st0 = st; QZS.od0 = od;
      if (t > QZS.far && E > .15) { if (QZS.far) qzSnd("far", .6 + .5 * E, Math.random() * 2 - 1); QZS.far = t + (9000 - 5000 * E) * (.7 + .6 * Math.random()); }
      /* the battle dims as he gathers and flares as the strike lands (the space behind him) */
      QZS.flare = Math.max(0, QZS.flare - .03); const gk = Math.max(wu, chg), br = 1 - .32 * gk + .35 * QZS.flare;
      const u = document.querySelector(".battle canvas.bgu"); if (u) { const fs = Math.abs(br - 1) < .01 ? "" : "brightness(" + br.toFixed(2) + ")"; if (u.style.filter !== fs) u.style.filter = fs; }
      /* the entrance: he bursts out of a storm cloud with a thunderclap */
      const ent = T < 2.2 ? T / 2.2 : 1; if (T < .4 && !QZS.ent) { QZS.ent = 1; qzSnd("entrance", 1, 0); if (b) { b.flash = Math.max(b.flash || 0, .35); b.shake = Math.max(b.shake || 0, 14); } } if (T > 3) QZS.ent = 0;
      const real = QHD.fx && QHD.fx.style.visibility === "visible" && QHD.fxc && ctx.canvas === qhdBattleEl() ? QHD.fxc : ctx, W = real.canvas.width, H = real.canvas.height, k = W / Math.max(1, (qhdBattleEl() || real.canvas).clientWidth || W);
      real.save(); real.setTransform(1, 0, 0, 1, 0, 0); real.globalCompositeOperation = "lighter"; real.lineCap = "round";
      if (ent < 1) { const M = ctx.getTransform(), X = M.a * cx + M.c * cy + M.e, Y = M.b * cx + M.d * cy + M.f, kk = real === QHD.fxc ? QHD.fk : 1, sx = X * kk, sy = Y * kk, R0 = Math.max(W, H);
        real.globalCompositeOperation = "source-over"; for (let i = 0; i < 9; i++) { const an = i * .7 + 1, rr = R0 * (.08 + .5 * Math.pow(ent, .6)) * (.7 + .3 * Math.sin(i * 2.1)), px = sx + Math.cos(an) * rr, py = sy + Math.sin(an) * rr * .6, gr = real.createRadialGradient(px, py, 0, px, py, R0 * .25);
          gr.addColorStop(0, `rgba(${ab ? "40,14,40" : "18,24,44"},${.75 * (1 - ent)})`); gr.addColorStop(1, "rgba(0,0,0,0)"); real.fillStyle = gr; real.fillRect(px - R0 * .25, py - R0 * .25, R0 * .5, R0 * .5); }
        real.globalCompositeOperation = "lighter"; real.globalAlpha = Math.max(0, 1 - ent * 2.5); real.drawImage(glowSprite(ab ? "rgba(220,150,255,1)" : "rgba(200,235,255,1)"), sx - R0 * .4, sy - R0 * .4, R0 * .8, R0 * .8); }
      /* the rain: thin streaks driven on the storm's wind, more as it builds, heaviest in his last stand */
      const stg = typeof ttStage === "function" && b && b.end ? ttStage(T, b) : 0, nR = Math.round((E > .08 ? 18 + 110 * E + 60 * Math.max(0, stg - 1) : 0) * q);
      if (nR) { real.strokeStyle = ab ? "rgba(220,190,255,1)" : "rgba(190,215,255,1)"; real.lineWidth = Math.max(1, k * .7); const dx = -.32, sp2 = H * 1.6, len = H * .045;
        real.beginPath(); for (let i = 0; i < nR; i++) { const h1 = Math.sin(i * 127.1) * 43758.5453, h2 = Math.sin(i * 311.7) * 24634.6345, fx0 = h1 - Math.floor(h1), fy0 = h2 - Math.floor(h2), ph = ((t / 1000) * (sp2 / H) * (.8 + .4 * fx0) + fy0) % 1, y = ph * (H + len) - len, x = ((fx0 * 1.3 * W - y * dx) % (W * 1.3)) - W * .15;
          real.moveTo(x, y); real.lineTo(x + dx * len, y + len); } real.globalAlpha = .1 + .1 * E; real.stroke(); }
      /* the eye trails: a fading streak of light where his eyes have just been */
      if (PNR.qzEyeW && PNR.cam) { const v = new TH.Vector3(), Mt = ctx.getTransform(), kk = real === QHD.fxc ? QHD.fk : 1;
        PNR.qzEyeW.forEach((w, j) => { v.copy(w).project(PNR.cam); const px = cx - v.x * L, py = cy - v.y * L * .5, sx = (Mt.a * px + Mt.c * py + Mt.e) * kk, sy = (Mt.b * px + Mt.d * py + Mt.f) * kk, tr = QZS.eye[j]; tr.unshift([sx, sy]); if (tr.length > 10) tr.pop();
          for (let m = 1; m < tr.length; m++) { const d = Math.hypot(tr[m][0] - tr[m - 1][0], tr[m][1] - tr[m - 1][1]); if (d < 1) continue; real.globalAlpha = (1 - m / tr.length) * Math.min(1, d / (8 * k)) * (.5 + .5 * Math.max(wu, st, chg));
            real.strokeStyle = ab ? "rgba(205,150,255,1)" : "rgba(170,235,255,1)"; real.lineWidth = k * (3.2 - m * .25); real.beginPath(); real.moveTo(tr[m - 1][0], tr[m - 1][1]); real.lineTo(tr[m][0], tr[m][1]); real.stroke(); } }); }
      real.restore(); } catch (e) {}
    return r; }; }
/* ---- every ship's own reactive shield in every fight (owner: "for any and all fights and battles our ships should have their own reactive
   shields"). A boss's or a Titan's attacks land as blasts, not as shots, so they never lit the barrier of the formation they hit: only
   ordinary gunfire did. Now every blast a boss, a Titan or Anima lands on your fleet lights the shield of the formation it strikes (the hex
   cells flaring from the point of impact, the ripples, the colour by its strength) and the shot bulges the bubble on the side it came from. ---- */
const rsBig = q => !!(q && ((typeof MON !== "undefined" && MON[q.k]) || (typeof PN_SC !== "undefined" && PN_SC[q.k]) || (typeof BOSSK !== "undefined" && BOSSK[q.k])));   /* the boss or Titan side */
function rsBlastHit(b, x, y, at, size) { if (!b || !b.Q || !b.scr) return; const bs = b.superSide != null ? b.superSide : (b.Q.find(rsBig) || {}).side; if (bs == null) return; let best = -1, bd = 1e9;
  b.Q.forEach((q, i) => { if (!q || q.side === bs || !(b.n[i] > 0) || !b.scr[i]) return; const d = Math.hypot(b.scr[i].x - x, b.scr[i].y - y); if (d < bd) { bd = d; best = i; } });
  if (best < 0) return; const g = (b.shG || [])[best]; if (g && bd > Math.max(g[2], g[3]) * 2.2) return;
  const s = b.scC || { x, y: y - 200 }; try { if (b.simT != null) b.shHit[best] = b.simT; (b.shDir = b.shDir || [])[best] = Math.atan2(s.y - y, s.x - x); } catch (e) {}
  rs603Hit(b, best, x, y, s.x, s.y, false, (size || 1) > 1.4, at || performance.now()); }
{ const a0 = aexBoom; aexBoom = function (b, x, y, at, size, snd) { try { rsBlastHit(b, x, y, at, size); } catch (e) {} return a0.apply(this, arguments); }; }
/* ---- the Abyssal form's red lightning overdrive, extra cinematic: as it charges the sky goes dark and red lightning strikes down into him
   from every side, faster and faster; when it fires the screen flashes crimson-white in slow motion, the beam is wrapped in red forks and
   crimson shock rings blast out where it lands, and red sparks rain down along it ---- */
{ const f0 = qzFx2; qzFx2 = function (ctx, b, cx, cy, Lr, T) { const r = f0.apply(this, arguments);
    try { if (PNR.qtzFam !== "qtz_f") return r; const od = PNR.qzOd; if (od == null || od >= .74) { QZS.rdF = 0; return r; }
      const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, R = qzRand(((t / 40) | 0) * 17 + 5), chg = od < .38 ? od / .38 : 1, fire = od >= .38;
      const M0 = PNR.qtzX && PNR.qtzX.mouth, v = new TH.Vector3(); let M = [cx, cy]; if (M0 && PNR.cam) { v.copy(M0).project(PNR.cam); M = [cx - v.x * L, cy - v.y * L * .5]; }
      const Mt = ctx.getTransform(), inv = Mt.inverse(), W = ctx.canvas.width, H = ctx.canvas.height, tl = [inv.e, inv.f], br = [inv.a * W + inv.e, inv.d * H + inv.f];
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
      const drawBolt = (x0, y0, x1, y1, w, a, fork, rough) => { for (const sg of qzBolt(x0, y0, x1, y1, R, rough || .17, lo ? 4 : 6, lo ? 0 : fork, w)) { const P = sg.P; ctx.beginPath(); P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1]));
          ctx.globalAlpha = a * .18; ctx.strokeStyle = "rgba(255,20,40,1)"; ctx.lineWidth = sg.w * 3.2; ctx.stroke(); ctx.globalAlpha = a * .85; ctx.strokeStyle = "rgba(255,50,60,1)"; ctx.lineWidth = sg.w * 1.1; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = "rgba(255,250,250,1)"; ctx.lineWidth = Math.max(.6, sg.w * .38); ctx.stroke(); } };   /* crisp: a thin white-hot core in a tight red channel */
      const fxs = []; if (b && b.scr) b.Q.forEach((q, i) => { if (q && !rsBig(q) && b.n[i] > 0 && b.scr[i]) fxs.push([inv.a * b.scr[i].x + inv.e, inv.d * b.scr[i].y + inv.f]); });
      if (!fire) {   /* the charge: thin red strikes from the sky into him, quicker as it builds */
        if (R() < .15 + .45 * chg) { const sx = tl[0] + (br[0] - tl[0]) * R(); drawBolt(sx, tl[1], M[0] + (R() - .5) * L * .2, M[1] + (R() - .5) * L * .15, L * .0045, .7 + .3 * chg, 1, .2); }
        if (chg > .5 && !QZS.rdC) { QZS.rdC = 1; try { qzSnd("thunder", 1.2, 0); } catch (e) {} }
        ctx.globalAlpha = .45 * chg; ctx.drawImage(glowSprite("rgba(255,40,50,1)"), M[0] - L * .22 * chg, M[1] - L * .22 * chg, L * .44 * chg, L * .44 * chg); }
      else { if (!QZS.rdF) { QZS.rdF = 1; QZS.rdC = 0; QZS.rdTr = []; if (b) { b.flash = Math.max(b.flash || 0, .3); b.shake = Math.max(b.shake || 0, 24); b.slowUntil = Math.max(b.slowUntil || 0, (typeof b.t === "number" ? b.t : t) + 1200); } try { qzSnd("thunder", 1.4, 0); qzSnd("sub", 1.2, 0); } catch (e) {} qzBuzz([200, 50, 300, 50, 400]); QZS.rdT = t; }
        const u = (od - .38) / .36, fade = Math.min(1, u / .05) * Math.min(1, (1 - u) / .12), k0 = (t - (QZS.rdT || t)) / 1000;
        if (k0 < .35) { ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .28 * (1 - k0 / .35); ctx.fillStyle = "rgba(255,30,45,1)"; ctx.fillRect(tl[0], tl[1], br[0] - tl[0], br[1] - tl[1]); ctx.globalCompositeOperation = "lighter"; }   /* a short crimson flash */
        /* THE SWEEP: one great red bolt from his jaws dragged across the whole fleet, end to end, tearing it apart as it goes */
        const xs = fxs.map(p => p[0]), yy = fxs.length ? fxs.reduce((a2, p) => a2 + p[1], 0) / fxs.length : cy + L * .5, x0 = xs.length ? Math.min(...xs) - L * .25 : cx - L * .8, x1 = xs.length ? Math.max(...xs) + L * .25 : cx + L * .8;
        const sw = .5 - .5 * Math.cos(Math.PI * clamp(u * 1.1, 0, 1)), tx = x0 + (x1 - x0) * sw, ty = yy + Math.sin(u * 11) * L * .04;
        drawBolt(M[0], M[1], tx, ty, L * .011, fade, 1, .14); drawBolt(M[0], M[1], tx + (R() - .5) * L * .12, ty + (R() - .5) * L * .06, L * .005, fade * .8, 1, .2);
        const Tr = QZS.rdTr || (QZS.rdTr = []); if (!Tr.length || Math.abs(Tr[Tr.length - 1][0] - tx) > L * .035) { Tr.push([tx, ty, t]); if (R() < .7) try { qzSnd("crackle", .9, clamp((tx - cx) / L, -1, 1)); } catch (e) {} }   /* the path it tears */
        for (let j = Tr.length - 1; j >= 0; j--) { const [px, py, pt] = Tr[j], ag = (t - pt) / 900; if (ag > 1) { Tr.splice(j, 1); continue; }
          ctx.globalAlpha = (1 - ag) * fade; ctx.drawImage(glowSprite(ag < .2 ? "rgba(255,240,240,1)" : "rgba(255,50,40,1)"), px - L * .07, py - L * .05, L * .14, L * .1);   /* a burst where it passed */
          ctx.globalAlpha = (1 - ag) * .8 * fade; ctx.strokeStyle = "rgba(255,90,80,1)"; ctx.lineWidth = 1.6; const rr = L * (.02 + .1 * ag); ctx.beginPath(); ctx.ellipse(px, py, rr, rr * .45, 0, 0, 6.283); ctx.stroke();
          if (j > 0) { const [qx, qy] = Tr[j - 1]; ctx.globalAlpha = (1 - ag) * .55 * fade; ctx.strokeStyle = "rgba(255,40,40,1)"; ctx.lineWidth = L * .006 * (1 - ag) + .8; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px, py); ctx.stroke(); } }   /* the burning scar left behind */
        ctx.globalAlpha = fade; ctx.drawImage(glowSprite("rgba(255,245,245,1)"), tx - L * .06, ty - L * .06, L * .12, L * .12); ctx.drawImage(glowSprite("rgba(255,240,240,1)"), M[0] - L * .06, M[1] - L * .06, L * .12, L * .12); }
      ctx.restore(); } catch (e) {}
    return r; }; }
/* ---- Khezaroth's hits as exaggerated vacuum (owner: "all of Khezaroths attack hit animations should utilize exaggerated vacuum effects"):
   every blast of his lands as an implosion. Space caves in at the point of impact: a black core opens with a violet event-horizon rim, three
   rings and a storm of streaks race inward, the light around it is dragged in after them; then the core snaps shut to a white point and
   bursts back out in a shock ring and a spray of sparks, with a deep inhaled whoosh and a thump. ---- */
const KZV = { L: [] };
{ const a0 = aexBoom; aexBoom = function (b, x, y, at, size, snd) { try { if (bmvKey(b) === "khz") { const L = b.kzv || (b.kzv = []); L.push({ x, y, t: at - 380, s: Math.min(2.4, size || 1) }); if (L.length > (b.lowFx ? 6 : 14)) L.shift(); } } catch (e) {} return a0.apply(this, arguments); }; }
function kzvSnd(s) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime; if (t - (KZV.st || 0) < .12) return; KZV.st = t; const o = efxOut(t, 0, .4, 1.4); if (!o) return;
    efxNz(o, t, "bandpass", 3000, 180, 1.6, .22 * s, .3, .42); efxOsc(o, t, "sine", 900, 60, .08 * s, .3, .4); efxOsc(o, t + .4, "sine", 70, 30, .4 * s, .005, .6); efxNz(o, t + .4, "lowpass", 900, 80, .7, .2 * s, .005, .5); } catch (e) {} }
function kzvDraw(ctx, b, W, H, d, lo, t) { const L = b.kzv; if (!L || !L.length) return; const m0 = Math.min(W, H); ctx.save();
  for (let n = L.length - 1; n >= 0; n--) { const e = L[n], k = (t - e.t) / 1100; if (k > 1) { L.splice(n, 1); continue; } if (k < 0) continue; const R = m0 * .22 * e.s, inn = Math.min(1, k / .4), cl = k < .4 ? 0 : (k - .4) / .6;
    if (!e.snd) { e.snd = 1; kzvSnd(e.s); }
    if (k < .42) {   /* the cave-in */
      ctx.globalCompositeOperation = "source-over"; const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, R * (1.25 - .35 * inn)); g.addColorStop(0, `rgba(0,0,0,${.92 * inn})`); g.addColorStop(.35, `rgba(8,0,18,${.75 * inn})`); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, R * 1.25, 0, 6.283); ctx.fill();
      ctx.globalCompositeOperation = "lighter"; const cr = R * (.08 + .22 * inn);
      ctx.strokeStyle = "rgba(205,140,255,1)"; ctx.globalAlpha = 1; ctx.lineWidth = 3.6 * d; ctx.shadowColor = "rgba(180,100,255,1)"; ctx.shadowBlur = 14 * d; ctx.beginPath(); ctx.arc(e.x, e.y, cr, 0, 6.283); ctx.stroke(); ctx.shadowBlur = 0;   /* the event horizon */
      for (let j = 0; j < 3; j++) { const u = ((k / .42) + j / 3) % 1, rr = R * (1.3 - u * 1.2); ctx.globalAlpha = Math.min(1, (1 - u) * 1.1 * inn); ctx.lineWidth = (1.5 + 4 * (1 - u)) * d; ctx.strokeStyle = j % 2 ? "rgba(150,90,255,1)" : "rgba(220,190,255,1)"; ctx.beginPath(); ctx.ellipse(e.x, e.y, rr, rr * .7, 0, 0, 6.283); ctx.stroke(); }   /* rings racing in */
      const ns = lo ? 14 : 34; for (let j = 0; j < ns; j++) { const h = Math.sin(j * 91.7 + e.x) * 43758.5, a = (h - Math.floor(h)) * 6.283, ph = ((k / .42) * 1.6 + j / ns) % 1, r1 = R * (1.5 - ph * 1.4), r2 = r1 + R * .34 * (1 - ph);   /* streaks dragged inward, spiralling */
        const a2 = a + ph * 1.6; ctx.globalAlpha = (.4 + .6 * ph) * inn; ctx.strokeStyle = j % 3 ? "rgba(210,170,255,1)" : "rgba(255,255,255,1)"; ctx.lineWidth = (1.2 + ph * 2.6) * d; ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a2) * r2, e.y + Math.sin(a2) * r2 * .75); ctx.lineTo(e.x + Math.cos(a2 + .12) * r1, e.y + Math.sin(a2 + .12) * r1 * .75); ctx.stroke(); } }
    else {   /* the snap and the burst */
      ctx.globalCompositeOperation = "lighter"; const f = Math.max(0, 1 - cl * 4); ctx.globalAlpha = f; ctx.drawImage(glowSprite("rgba(255,255,255,1)"), e.x - R * .5, e.y - R * .5, R, R); ctx.drawImage(glowSprite("rgba(170,100,255,1)"), e.x - R, e.y - R, R * 2, R * 2);
      const rr = R * (.1 + 1.6 * Math.pow(cl, .5)); ctx.globalAlpha = (1 - cl) * .85; ctx.strokeStyle = "rgba(200,150,255,1)"; ctx.lineWidth = (4 * (1 - cl) + 1) * d; ctx.beginPath(); ctx.ellipse(e.x, e.y, rr, rr * .7, 0, 0, 6.283); ctx.stroke();
      ctx.globalAlpha = (1 - cl) * .5; ctx.strokeStyle = "rgba(120,60,255,1)"; ctx.lineWidth = 10 * (1 - cl) * d; ctx.beginPath(); ctx.ellipse(e.x, e.y, rr * .8, rr * .56, 0, 0, 6.283); ctx.stroke();
      for (let j = 0; j < (lo ? 10 : 24); j++) { const h = Math.sin(j * 51.3 + e.y) * 24634.6, a = (h - Math.floor(h)) * 6.283, r1 = R * (.1 + 1.3 * cl * (.6 + .4 * Math.sin(j))); ctx.globalAlpha = (1 - cl); ctx.strokeStyle = "rgba(235,215,255,1)"; ctx.lineWidth = 2.2 * d; ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * r1 * .7, e.y + Math.sin(a) * r1 * .49); ctx.lineTo(e.x + Math.cos(a) * r1, e.y + Math.sin(a) * r1 * .7); ctx.stroke(); }
      if (!e.pop) { e.pop = 1; try { b.shake = Math.max(b.shake || 0, 9 * e.s * d); } catch (er) {} } } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { kzvDraw(ctx, b, W, H, d, lo, t); } catch (e) {} return r; }; }
