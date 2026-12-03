/* ---------- v998 the chains are heard (owner: "Anima chain shattering should have sound effects") ----------
   While he strains, the chains groan and rattle, louder and higher as they pull taut. When they shatter: a deep boom under a ringing
   metal crack, then the loose links rain down, clinking and bouncing, thinning out as they fade. All built in the browser. */
function anLinkClink(o, t, v) { const f = 1400 + Math.random() * 3200; for (const [m, a] of [[1, 1], [2.76, .5], [5.4, .25]]) efxOsc(o, t, "triangle", f * m, f * m * .995, .045 * v * a, .001, .12 + Math.random() * .15); efxNz(o, t, "highpass", 7000, 5000, .8, .02 * v, .001, .03); }
function anStrainSnd(dur) { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, D = dur / 1000, o = efxOut(t, 0, .4, D + .5); if (!o) return;
    /* the groan: a low saw bending upward through a resonant filter */ const s = c.createOscillator(), f = c.createBiquadFilter(); s.type = "sawtooth"; s.frequency.setValueAtTime(48, t); s.frequency.exponentialRampToValueAtTime(95, t + D); f.type = "bandpass"; f.Q.value = 6; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(900, t + D); s.connect(f); efxEnv(f, o, t, .16, D * .8, D); s.start(t); s.stop(t + D + .1);
    /* the rattle: links knocking, faster and louder as he pulls */ let tt = t + .15; while (tt < t + D) { const k = (tt - t) / D; anLinkClink(o, tt, .5 + .9 * k); tt += .16 - .11 * k + Math.random() * .05; } } catch (e) {} }
function anShatterSnd() { try { if (!SFX.ok()) return; try { SFX.blast && SFX.blast(2.4, 0); } catch (e) {} const c = AU.ctx, t = c.currentTime, o = efxOut(t, 0, .45, 2.4); if (!o) return;
    efxOsc(o, t, "sine", 62, 24, .5, .004, 1.1); efxNz(o, t, "lowpass", 2400, 90, .7, .35, .004, 1);   /* the boom */
    efxNz(o, t, "bandpass", 4200, 1800, 1.2, .3, .001, .25);   /* the splintering burst */
    for (let i = 0; i < 34; i++) { const k = Math.pow(Math.random(), 1.6), tt = t + .05 + k * 1.7; anLinkClink(o, tt, 1.2 * (1 - k * .8)); }   /* the links raining down */ } catch (e) {} }
{ const ob = anOpenBind; anOpenBind = function (ctx, b, W, H, d, lo, t) { try { if (anFightOf(b) && b.intro <= 0) { const E = b.epic || (b.epic = { ph: 0 }); if (!E.sndS) { E.sndS = 1; anStrainSnd(AN_HOLD * .75); } if (E.snapT && !E.sndX) { E.sndX = 1; anShatterSnd(); } } } catch (e) {} return ob.apply(this, arguments); }; }
