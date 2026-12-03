/* ---------- v992 light sounds holy, not like a doorbell (owner: "Auricor sound effects sounds don't match, can we change them") ----------
   The light element's hit was a small sine chime and its gathering a rising whistle, which suited a music box, not a golden god passing
   judgement. Now a light blow is a radiant blast: a deep resonant impact, a bright shimmering burst of energy and a choir chord (detuned
   voices through an "ah" vowel) ringing out over it; the gathering swells as a choir rising and opening, with a growing shimmer. Used by
   every light boss: Auricor, Vaelith, Aurelion, Shivara's first form, Ifryx's first form and Anima's upper form. */
const EFX_CHORDS = [[1, 1.25, 1.5, 2], [1, 1.2, 1.5, 1.8], [1, 1.335, 1.5, 2]];
function efxChoir(dst, t, base, chord, peak, att, dur, open) { const c = AU.ctx, mix = c.createGain(); mix.gain.value = 1;
  const f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(); f1.type = f2.type = "bandpass"; f1.Q.value = 5; f2.Q.value = 6; f1.frequency.value = 780; f2.frequency.value = 1180; /* the "ah" of a choir */
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(open ? 700 : 3200, t); if (open) lp.frequency.exponentialRampToValueAtTime(4200, t + att); mix.connect(lp); lp.connect(f1); lp.connect(f2);
  const body = c.createGain(); body.gain.value = .35; lp.connect(body); /* some of the full voice under the vowel */ const out = c.createGain(); f1.connect(out); f2.connect(out); body.connect(out); efxEnv(out, dst, t, peak, att, dur);
  for (const m of chord) for (const dc of [-7, 0, 7]) { const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = base * m; o.detune.value = dc + (Math.random() - .5) * 4; const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5 + Math.random(); vg.gain.value = 6; vib.connect(vg); vg.connect(o.detune);
    const g = c.createGain(); g.gain.value = .08 / chord.length; o.connect(g); g.connect(mix); o.start(t); vib.start(t); o.stop(t + dur + .1); vib.stop(t + dur + .1); } }
function efxLight(size, pan) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime; if (t - EFXS.last < .11) return; EFXS.last = t; const v = clamp(.55 + size * .22, .5, 1.1), o = efxOut(t, pan, .55, 1.8); if (!o) return;
    efxOsc(o, t, "sine", 110, 42, .34 * v, .006, .7);   /* the deep impact */
    efxNz(o, t, "bandpass", 6000, 2600, 1.1, .2 * v, .004, .35);   /* the bright burst */
    efxNz(o, t + .02, "highpass", 9000, 7000, .7, .05 * v, .05, .9);   /* a shimmer hanging in the air */
    const ch = EFX_CHORDS[(Math.random() * EFX_CHORDS.length) | 0], base = [196, 220, 246.9][(Math.random() * 3) | 0];
    efxChoir(o, t + .01, base, ch, .5 * v, .05, 1.4); } catch (e) {} }
{ const s0 = efxSnd; efxSnd = function (el, size, pan) { if (el === "light") return efxLight(size, pan); return s0.apply(this, arguments); }; }
{ const r0 = efxRise; efxRise = function (el, dur, big) { if (el !== "light") return r0.apply(this, arguments); try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime; if (t - EFXS.rise < .5) return; EFXS.rise = t; const D = clamp(dur, .25, 1.2), v = big ? 1 : .7, o = efxOut(t, 0, .6, D + .5); if (!o) return;
    efxChoir(o, t, 220, [1, 1.5, 2, 2.5], .45 * v, D * .95, D + .2, 1); efxNz(o, t, "highpass", 5000, 9000, .7, .06 * v, D * .9, D); efxOsc(o, t, "sine", 55, 75, .15 * v, D * .9, D); } catch (e) {} }; }
/* Auricor's own strikes played the shared laser zap and blast: now a beam sings (a held choir chord over a burning hum), and a wave or
   a volley lands as a radiant blast */
function efxLightStrike(kind, D) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, o = efxOut(t, 0, .6, D + 1); if (!o) return;
  if (kind === "beam" || kind === "sweep") { efxChoir(o, t, 196, [1, 1.5, 2, 3], .55, .08, D + .4); const h = c.createOscillator(), f = c.createBiquadFilter(); h.type = "sawtooth"; h.frequency.value = 98; f.type = "lowpass"; f.frequency.value = 900; h.connect(f); efxEnv(f, o, t, .12, .05, D + .3); h.start(t); h.stop(t + D + .4); efxNz(o, t, "bandpass", 3000, 5000, 2, .08, .05, D + .2); }
  else { efxOsc(o, t, "sine", 90, 36, .45, .008, .9); efxNz(o, t, "bandpass", 5000, 1800, 1, .26, .004, .5); efxChoir(o, t + .02, 220, [1, 1.25, 1.5, 2], .55, .06, 1.6); } } catch (e) {} }
{ const w3 = wbStrike; wbStrike = function (ctx, b, scr, Q, W, H, t, d, lo) { try { const k = b.r && b.r.wb, M = WBR.mv; if (k && EFX_EL[k] === "light" && M && !M.fx && WBR.key === k) { const S = (WB_STRIKE[k] || {})[M.m]; if (S) { const f = (t - M.t0) / S[4]; if (f >= S[1] && f <= S[2]) { M.fx = { hit: {}, snd: 1 }; efxLightStrike(S[0], (S[2] - f) * S[4] / 1000); } } } } catch (e) {} return w3.apply(this, arguments); }; }
