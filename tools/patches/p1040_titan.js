/* ---------- v1040 the Titans' own music: two remixes of the game's song (owner, from SampleAll: "remixed versions of the main song to
   use for Titan boss fights and anywhere else it would be a good fit"). Each 16-beat remix is a seamless loop (the reverb past the last
   beat wraps round into its start), four times over in one file, levelled with the other themes (-14 LUFS).
   A: the driving one (65 BPM, bass and a busy line). B: the open, ominous one (70 BPM, high and sparse).
   - Every Titan fight (live, the Hunt, the Boss Lab, its RISE <NAME> opening): each Titan has its own of the two, and a two-form Titan
     switches to the other one in its second form, so the Ascension sounds different from the first fight. It takes over from every
     other theme and your song while the fight is on.
   - The Firstborn Pantheon page plays B under it, unless an event theme is already playing. ---------- */
const TTN_SRC = { a: "music_titan_a.mp3?v=1040", b: "music_titan_b.mp3?v=1040" };
function titanTrackOf(b) { try { if (!b || b.done || pnRiseN(b) === "ANIMA" || !pnRiseN(b)) return null; if (b.ttnTr) return b.ttnTr;
  for (const q of b.Q || []) { const k = q && q.k; if (!k || !/^pn_/.test(k)) continue; const i = PN_DEF.findIndex(D => D.m === k || ("pn_" + D.k) === k || (D.forms || []).some(f => f.m === k)); if (i < 0) continue;
    const D = PN_DEF[i], f2 = !!(D.forms && D.forms.length > 1 && D.forms.slice(1).some(f => f.m === k)); return b.ttnTr = (i + (f2 ? 1 : 0)) % 2 ? "b" : "a"; } } catch (e) {} return null; }
function titanBattle() { try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden) return null; return typeof battle !== "undefined" && battle ? titanTrackOf(battle) : null; } catch (e) { return null; } }
function titanWant() { const t = titanBattle(); if (t) return t; try { if (!AU.ctx || !AU.musicOn || AU.muted || document.hidden || !G.ready || battle) return null;
  if (sheet && sheet.type === "pn" && !bossWant() && !cubeWant() && !cntWant() && !convWant()) return "b"; } catch (e) {} return null; }
function titanTheme() { const c = AU.ctx; if (!c) return; const want = titanWant(), cur = AU.titan;
  if (cur && cur.k !== want) { AU.titan = null; cur.out.gain.setTargetAtTime(0, c.currentTime, want ? .5 : .9); setTimeout(() => { try { if (!(AU.titan && AU.titan.el === cur.el)) cur.el.pause(); } catch (e) {} try { cur.out.disconnect(); } catch (e) {} }, want ? 2500 : 4500); applyAudio(); }
  if (!want) return;
  if (!AU.titan) { const E = AU.ttnEl || (AU.ttnEl = {}); let X = E[want]; if (!X) { const el = new Audio(TTN_SRC[want]); el.loop = true; el.preload = "auto"; el.setAttribute("playsinline", ""); let src = null; try { src = c.createMediaElementSource(el); } catch (e) {} X = E[want] = { el, src }; }
    const out = c.createGain(); out.gain.value = 0; out.connect(AU.master); if (X.src) { try { X.src.disconnect(); } catch (e) {} X.src.connect(out); } try { X.el.currentTime = 0; } catch (e) {} X.el.play().catch(() => {}); AU.titan = { k: want, out, el: X.el, direct: !X.src }; applyAudio(); }
  const vv = .12 * gainOf(AU.mv) / gainOf(50) * (AU.duck || 1); AU.titan.out.gain.setTargetAtTime(vv, c.currentTime, AU.titan.on ? .3 : 1.2); if (AU.titan.direct) AU.titan.el.volume = clamp(vv * 8, 0, 1); AU.titan.on = 1;
  if (AU.titan.el.paused && !AU.titan.tried) { AU.titan.tried = 1; AU.titan.el.play().catch(() => { if (AU.titan) AU.titan.tried = 0; }); } }
setInterval(() => { try { titanTheme(); } catch (e) {} }, 1000);
