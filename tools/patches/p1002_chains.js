/* ---------- v1002 the chains, remastered to frighten (owner: "Can we remaster the sound from animas chains breaking to sound scarier and menacing?") ----------
   THE STRAIN: a sub-bass dread swelling under everything, the chains groaning like a ship's hull under impossible load (detuned, wavering, creaking
   with stress cracks), a growl rising out of the dark that isn't any animal, a slow pulse like a heart, the links rattling harder, and in the last
   second a breath drawn in backwards. THE SHATTER: a sub-drop you feel in the chest, the steel tearing, a dissonant bell of broken metal ringing
   on (a tritone), the roar of the thing that was bound, and the links falling in a long dark hall. All built in the browser, on the effects bus. */
function anDist(k) { const c = AU.ctx, w = c.createWaveShaper(), n = 1024, cv = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; cv[i] = (1 + k) * x / (1 + k * Math.abs(x)); } w.curve = cv; w.oversample = "2x"; return w; }
function anGrowl(o, t, D, f0, f1, peak, att) { const c = AU.ctx, s = c.createOscillator(), s2 = c.createOscillator(), am = c.createOscillator(), amg = c.createGain(), vg = c.createGain(), ds = anDist(6);
  s.type = "sawtooth"; s2.type = "sawtooth"; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + D); s2.frequency.setValueAtTime(f0 * 1.013, t); s2.frequency.exponentialRampToValueAtTime(f1 * 1.009, t + D);
  am.frequency.setValueAtTime(23, t); am.frequency.linearRampToValueAtTime(37, t + D); amg.gain.value = .5; vg.gain.value = .5; am.connect(amg); amg.connect(vg.gain);   /* the rough flutter in a throat */
  s.connect(vg); s2.connect(vg); vg.connect(ds); const mix = c.createGain(); mix.gain.value = 1;
  for (const [f, q, g] of [[620, 5, 1], [1150, 7, .55], [2500, 9, .25]]) { const bp = c.createBiquadFilter(), gg = c.createGain(); bp.type = "bandpass"; bp.frequency.setValueAtTime(f * .8, t); bp.frequency.linearRampToValueAtTime(f, t + D); bp.Q.value = q; gg.gain.value = g; ds.connect(bp); bp.connect(gg); gg.connect(mix); }   /* a mouth: "aah" */
  efxEnv(mix, o, t, peak, att, D); for (const x of [s, s2, am]) { x.start(t); x.stop(t + D + .1); } }
function anCreak(o, t, v) { const f = 180 + Math.random() * 700; efxNz(o, t, "bandpass", f, f * (.85 + Math.random() * .3), 18, .22 * v, .004, .12 + Math.random() * .25, .5); }   /* steel under stress */
function anDarkClink(o, t, v) { const f = 700 + Math.random() * 1600; for (const [m, a] of [[1, 1], [2.32, .45], [4.1, .2]]) efxOsc(o, t, "triangle", f * m, f * m * .99, .05 * v * a, .001, .18 + Math.random() * .3); efxNz(o, t, "bandpass", 3000, 2000, 2, .03 * v, .001, .04); }
anStrainSnd = function (dur) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, D = dur / 1000, o = efxOut(t, 0, .55, D + 1); if (!o) return;
    efxOsc(o, t, "sine", 34, 41, .55, D * .9, D + .2); efxOsc(o, t, "sine", 51, 58, .2, D * .9, D + .2);   /* the dread underneath */
    { const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 220; for (const f of [55, 55.8, 82.6]) { const s = c.createOscillator(); s.type = "sawtooth"; s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(f * 1.25, t + D); s.connect(lp); s.start(t); s.stop(t + D + .2); } efxEnv(lp, o, t, .14, D * .7, D + .1); }
    { const s = c.createOscillator(), s2 = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), bp = c.createBiquadFilter();   /* the groan of the chains, wavering */
      s.type = "sawtooth"; s2.type = "sawtooth"; s.frequency.setValueAtTime(43, t); s.frequency.exponentialRampToValueAtTime(88, t + D); s2.frequency.setValueAtTime(45.3, t); s2.frequency.exponentialRampToValueAtTime(91, t + D);
      lfo.frequency.setValueAtTime(3.5, t); lfo.frequency.linearRampToValueAtTime(7, t + D); lg.gain.value = 2.2; lfo.connect(lg); lg.connect(s.frequency); lg.connect(s2.frequency);
      bp.type = "bandpass"; bp.Q.value = 7; bp.frequency.setValueAtTime(260, t); bp.frequency.exponentialRampToValueAtTime(760, t + D); s.connect(bp); s2.connect(bp); efxEnv(bp, o, t, .2, D * .75, D); for (const x of [s, s2, lfo]) { x.start(t); x.stop(t + D + .1); } }
    anGrowl(o, t + D * .25, D * .75, 52, 78, .13, D * .6);   /* something in the dark, waking */
    { let tt = t + .3, gap = .95; while (tt < t + D - .1) { efxOsc(o, tt, "sine", 58, 30, .4 * (tt - t) / D + .12, .01, .22); efxOsc(o, tt + .14, "sine", 52, 28, .22 * (tt - t) / D + .06, .01, .2); tt += gap; gap = Math.max(.42, gap * .86); } }   /* a heart, quickening */
    { let tt = t + .4; while (tt < t + D) { const k = (tt - t) / D; anCreak(o, tt, .5 + k); tt += .55 - .35 * k + Math.random() * .3; } }
    { let tt = t + .15; while (tt < t + D) { const k = (tt - t) / D; anDarkClink(o, tt, .4 + .9 * k); tt += .17 - .11 * k + Math.random() * .05; } }
    efxNz(o, t + D - 1.1, "bandpass", 300, 5200, .9, .22, 1.05, 1.15);   /* the breath drawn in backwards, just before */
  } catch (e) {} };
anShatterSnd = function () { try { if (!SFX.ok()) return; try { SFX.blast && SFX.blast(2.6, 0); } catch (e) {} const c = AU.ctx, t = c.currentTime, o = efxOut(t, 0, .6, 5); if (!o) return;
    efxOsc(o, t, "sine", 78, 19, .75, .003, 2.6); efxOsc(o, t, "triangle", 40, 22, .3, .003, 2.2);   /* the sub-drop */
    { const n = noiseSrc(), lp = c.createBiquadFilter(), ds = anDist(18); lp.type = "lowpass"; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(70, t + 1.4); n.connect(lp); lp.connect(ds); efxEnv(ds, o, t, .32, .003, 1.5); n.start(t, Math.random() * .5); n.stop(t + 1.6); }   /* the impact, torn */
    efxNz(o, t, "bandpass", 6500, 900, 9, .38, .001, .6); efxNz(o, t + .02, "bandpass", 3800, 600, 12, .3, .002, .9);   /* the steel tearing */
    for (const [f, a, d] of [[147, .16, 3.6], [208, .12, 3.2], [294, .09, 2.8], [415, .07, 2.4], [587, .05, 2], [831, .03, 1.6]]) { efxOsc(o, t + .01, "sine", f, f * .985, a, .002, d); efxOsc(o, t + .01, "sine", f * 1.007, f * .99, a * .6, .002, d * .9); }   /* the broken bell: D, G#, a tritone apart */
    anGrowl(o, t + .08, 2.2, 96, 41, .3, .06);   /* the roar of what was bound */
    efxNz(o, t + .1, "lowpass", 400, 60, .7, .18, .3, 3.4, .5);   /* the hall it echoes in */
    for (let i = 0; i < 42; i++) { const k = Math.pow(Math.random(), 1.5), tt = t + .1 + k * 2.6; anDarkClink(o, tt, 1.3 * (1 - k * .85)); }   /* the links falling */
  } catch (e) {} };
