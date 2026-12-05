/* ---------- v1024 the opening, played live in the engine (owner: "Build it akk all", approving the plan doc "UDF Opening Cinematic:
   Story Audit & Plan": the storyline and storyboard, the Lance battle out of the first launch with the pods choice kept as a beat in the
   film, and the opening music made in code).
   A brand-new commander's first launch is one continuous camera journey through the galaxy map's own renderer: its starfield, nebulae,
   binary suns, the Gargantua black hole and the Cube, with the film's set pieces added for the length of the film: the spiral of the
   galaxy, the Architects' pyramids lighting up, the five seals, glimpses of the Wardens (the Pyramid Overlord, the Orbital Devourer, the Void Warden), ruins and the
   Concord's fleets (where you choose your House), the Rim pyramid where she wakes as a hologram, the Hive's ambush and the pods, and your
   world; then a dive through its clouds onto your base, where the camera settles into the base's own view and the interface fades in.
   Every line is one she already speaks, all voiced. The music and effects are synthesized. It plays once; Skip is there from the first
   second; Briefing > Watch the opening replays it. No WebGL, or a map that won't build, falls back to the old film. ---------- */
const OPN_L = {
  v1: "At the centre of our galaxy lies the Void. A black hole. But it is not what we believed.", v2: "It is a prison.",
  a1: "Millions of years ago, the Architects found something older than the stars. They called it the Unmade. They could not destroy it. So they built a prison around it.",
  a2: "They raised great pyramids across the stars, and forged the Cube to keep the count.", a3: "And they made the Wardens, to stand guard at every door. We called them monsters.",
  c1: "The Houses rebuilt. They swore a new Concord, and they called the old stories myths.", c2: "Now the Cube has begun counting again. The seals are weakening.",
  c3: "And somewhere beyond the dark, something has started to wake.",
  h1: "...Systems waking. Hello, Commander. Please don't be alarmed.", h2: "I've kept this pyramid for a very long time. You may call me your Advisor.",
  h3: "Your signal was very bright, Commander. I'm afraid something else heard it too.", p1: "But the arks launched their pods. Four hundred people, drifting in the open.",
  p2: "The swarm is turning toward them. Our jump drive is charged. We can run now, or we can go back.", j1: "Every commander I've ever known gave that order. Every one.",
  j2: "Please. Look at them once more. Four hundred people.", r1: "Got them! Every single pod, Commander. Every single one!",
  r2: "You went back. Hold on to that, Commander. I think you're the one I've been waiting for.", e1: "You were born into the quiet before the storm, Commander. The quiet is over." };
const OPN_FAC = ["terran", "solar", "nyx", "verdant"], OPN_LY = 5;
const opnE = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (u * 6 - 15) + 10), opnEo = u => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
const opnLerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const opnOrb = (r, h, a) => [r * Math.cos(a), h, r * Math.sin(a)];
const opnCR = (P, u) => { const n = P.length - 1, x = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)];
  return [0, 1, 2].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t * t * t)); };
/* who sees it: a brand-new commander, on a device that can draw the map */
function opnCan() { return !!(TH && !G3fail && !/[?&]opn=0/.test(location.search)); }

/* ---------- the overlay: a gate (one tap unlocks sound), subtitles, Skip, the choices, the clouds and the title ---------- */
function opnDom() { let w = $("#opn"); if (w) return w; w = document.createElement("div"); w.id = "opn";
  w.innerHTML = `<div class="opvig"></div><canvas class="opcl"></canvas><div class="opveil on"></div><div class="optitle"><img src="art/logo-udf.webp" alt="Ultra Deep Field"><p>What if the greatest monsters in the galaxy were the only things keeping us alive?</p></div>
    <div class="opsub"></div><div class="opch"></div><button class="opskip" data-op="skip">Skip ›</button>
    <div class="opgate"><small>Ultra Deep Field</small><h2>Before the Darkness</h2><p>Sound on for the full story.</p><button class="btn amber" data-op="go">▶ Begin</button></div>`;
  ($("#app") || document.body).appendChild(w);
  w.addEventListener("click", e => { const b = e.target.closest("[data-op]"); if (!b) return; e.stopPropagation(); const k = b.dataset.op, O = G.opn; if (!O) return;
    if (k === "go") { try { audioStart(); } catch (er) {} b.closest(".opgate").classList.add("out"); O.gateOk = 1; try { SFX.click(); } catch (er) {} }
    else if (k === "skip") opnSkip();
    else if (k === "fac" || k === "pod") { if (O.wait && O.wait.k === k) { const v = b.dataset.v, fn = O.wait.fn; O.wait = null; w.querySelector(".opch").innerHTML = ""; try { fn(v); } catch (er) { console.warn(er); } } } });
  return w; }
function opnSub(line) { const el = $("#opn .opsub"); if (!el) return; el.innerHTML = line ? `<p>${esc(line)}</p>` : ""; }
function opnChoice(k, items, fn) { const O = G.opn, el = $("#opn .opch"); if (!O || !el) return; O.wait = { k, fn };
  el.innerHTML = items.map(([lb, v, sub, col], j) => `<button class="opbt${k === "fac" ? " fac" : ""}" data-op="${k}" data-v="${v}" style="--j:${j}${col ? ";--c:" + col : ""}"><b>${esc(lb)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</button>`).join("");
  el.className = "opch on " + k; }

/* ---------- the score and the effects, synthesized (the music and the sound settings both apply) ---------- */
function opnAu() { const O = G.opn; if (!O || O.au || !AU.ctx) return O && O.au; const c = AU.ctx;
  try { const mus = c.createGain(), fx = c.createGain(); mus.gain.value = AU.musicOn && !AU.muted ? .3 : 0; fx.gain.value = AU.sfxOn && !AU.muted ? .6 : 0;
    const rv = c.createConvolver(), L = c.sampleRate * 3.2 | 0, ir = c.createBuffer(2, L, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 2.6); } rv.buffer = ir;
    const wet = c.createGain(); wet.gain.value = .55; rv.connect(wet); wet.connect(AU.master); mus.connect(AU.master); fx.connect(AU.master); mus.connect(rv); fx.connect(rv);
    /* the drone: two detuned saws and a sub under a slowly breathing low-pass */
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 260; lp.Q.value = .7; const dg = c.createGain(); dg.gain.value = 0; lp.connect(dg); dg.connect(mus);
    const osc = [[55, "sawtooth", .16], [55.35, "sawtooth", .16], [27.5, "sine", .55], [82.4, "triangle", .05]].map(([f, ty, g]) => { const o = c.createOscillator(), og = c.createGain(); o.type = ty; o.frequency.value = f; og.gain.value = g; o.connect(og); og.connect(lp); o.start(); return o; });
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .07; lg.gain.value = 120; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    /* the pad: a soft minor chord for the Architects and for her */
    const pg = c.createGain(); pg.gain.value = 0; const plp = c.createBiquadFilter(); plp.type = "lowpass"; plp.frequency.value = 1400; plp.connect(pg); pg.connect(mus);
    const pad = [220, 261.63, 329.63, 392, 493.88].map((f, i) => { const o = c.createOscillator(), og = c.createGain(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i - 2) * 4; og.gain.value = .07; o.connect(og); og.connect(plp); o.start(); return o; });
    O.au = { c, mus, fx, dg, lp, pg, plp, pad, osc: osc.concat([lfo], pad), musB: AU.musicOn && !AU.muted ? .3 : 0 };
  } catch (e) { O.au = null; } return O.au; }
function opnLv(node, v, tc) { const O = G.opn; if (!O || !O.au) return; try { O.au[node].gain.setTargetAtTime(v, O.au.c.currentTime, tc || 1.2); } catch (e) {} }
function opnPadTo(fr) { const A = G.opn && G.opn.au; if (!A) return; const t = A.c.currentTime; A.pad.forEach((o, i) => { try { o.frequency.setTargetAtTime(fr[i % fr.length] * (i >= fr.length ? 2 : 1), t, 1.5); } catch (e) {} }); }
function opnFx(kind, a) { const A = G.opn && G.opn.au; if (!A) return; const c = A.c, t = c.currentTime + .02, out = A.fx;
  const env = (node, at, g, d, atk) => { const e = c.createGain(); e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(g, at + (atk || .01)); e.gain.exponentialRampToValueAtTime(.0001, at + d); node.connect(e); e.connect(out); return e; };
  const noise = d => { const b = c.createBuffer(1, c.sampleRate * d | 0, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; };
  try {
    if (kind === "pulse") { const o = c.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(58, t); o.frequency.exponentialRampToValueAtTime(26, t + 1.8); env(o, t, .9, 2.4, .02); o.start(t); o.stop(t + 2.5);
      const n = noise(1.2), f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 160; n.connect(f); env(f, t, .5, 1.1, .01); n.start(t); }
    else if (kind === "rise") { const n = noise(4), f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 2.5; f.frequency.setValueAtTime(70, t); f.frequency.exponentialRampToValueAtTime(900, t + 3.6); n.connect(f); env(f, t, .5, 4, 2.4); n.start(t); }
    else if (kind === "seal") { const f = [196, 246.94, 293.66, 349.23, 392][a % 5]; for (const [m, g] of [[1, .32], [2.01, .12], [3.98, .05]]) { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f * m; env(o, t, g, 3.2 / m + .6, .005); o.start(t); o.stop(t + 4); } }
    else if (kind === "py") { const o = c.createOscillator(); o.type = "triangle"; o.frequency.value = 110 * [1, 1.5, 2, 1.25][a % 4]; env(o, t, .07, 1.2, .01); o.start(t); o.stop(t + 1.3); }
    else if (kind === "tick") { const o = c.createOscillator(), f = c.createBiquadFilter(); o.type = "square"; o.frequency.value = a ? 1700 : 1250; f.type = "highpass"; f.frequency.value = 900; o.connect(f); env(f, t, .09, .06, .002); o.start(t); o.stop(t + .08); }
    else if (kind === "warden") { const pm = [1, .8, .64, 1.15][a || 0] || 1, f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 6; f.frequency.setValueAtTime(260 * pm, t); f.frequency.linearRampToValueAtTime(620 * pm, t + 1); f.frequency.linearRampToValueAtTime(210 * pm, t + 2.6);
      for (const fr of [64 * pm, 96.5 * pm, 129 * pm]) { const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(fr, t); o.frequency.linearRampToValueAtTime(fr * .82, t + 2.6); o.connect(f); o.start(t); o.stop(t + 2.8); } env(f, t, .55, 2.8, .5); }
    else if (kind === "signal") { const g = c.createGain(); g.gain.value = 0; const tr = c.createOscillator(), tg = c.createGain(); tr.frequency.value = 7; tg.gain.value = .5; tr.connect(tg); tg.connect(g.gain); tr.start(t); tr.stop(t + 4);
      for (const fr of [329.63, 493.88, 659.26]) { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = fr; o.connect(g); o.start(t); o.stop(t + 4); } env(g, t, .14, 4, .6); }
    else if (kind === "swarm") { const n = noise(5), f = c.createBiquadFilter(), am = c.createGain(), lf = c.createOscillator(), lfg = c.createGain(); f.type = "bandpass"; f.frequency.value = 1300; f.Q.value = 3; lf.frequency.value = 23; lfg.gain.value = .5; am.gain.value = .5; lf.connect(lfg); lfg.connect(am.gain); n.connect(f); f.connect(am); env(am, t, .5, 5, 1.2); n.start(t); lf.start(t); lf.stop(t + 5); }
    else if (kind === "boom") { const n = noise(1.6), f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(120, t + 1.2); n.connect(f); env(f, t, (a || .6), 1.5, .005); n.start(t);
      const o = c.createOscillator(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(32, t + .6); env(o, t, .5 * (a || .6), .8, .005); o.start(t); o.stop(t + .9); }
    else if (kind === "zap") { const o = c.createOscillator(), f = c.createBiquadFilter(); o.type = "square"; o.frequency.setValueAtTime(1500 + Math.random() * 300, t); o.frequency.exponentialRampToValueAtTime(420, t + .13); f.type = "bandpass"; f.frequency.value = 1100; f.Q.value = 1.5; o.connect(f); env(f, t, (a || .12), .16, .003); o.start(t); o.stop(t + .18); }
    else if (kind === "hzap") { const o = c.createOscillator(), f = c.createBiquadFilter(); o.type = "sawtooth"; o.frequency.setValueAtTime(340 + Math.random() * 80, t); o.frequency.exponentialRampToValueAtTime(110, t + .22); f.type = "lowpass"; f.frequency.value = 900; o.connect(f); env(f, t, (a || .1), .26, .004); o.start(t); o.stop(t + .28); }
    else if (kind === "flak") { const n = noise(.35), f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2200; f.Q.value = .8; n.connect(f); env(f, t, (a || .16), .3, .002); n.start(t); }
    else if (kind === "whoosh") { const n = noise(2.4), f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + 1.1); f.frequency.exponentialRampToValueAtTime(400, t + 2.2); n.connect(f); env(f, t, .22, 2.3, .9); n.start(t); }
    else if (kind === "holo") { for (const [fr, d] of [[880, 0], [1318.5, .12], [1760, .24]]) { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = fr; env(o, t + d, .06, 1.6, .02); o.start(t + d); o.stop(t + d + 1.7); } }
    else if (kind === "win") { [523.25, 659.26, 783.99, 1046.5].forEach((fr, i) => { const o = c.createOscillator(); o.type = "triangle"; o.frequency.value = fr; env(o, t + i * .09, .12, 1.4, .01); o.start(t + i * .09); o.stop(t + i * .09 + 1.5); }); }
  } catch (e) {} }

/* ---------- the film's surfaces: tiling textures made in code (colour, relief as a normal map, glow), so nothing in the film is a smooth
   single colour: cratered rock for the ruins, carved and fissured stone for the Architects' pyramids, plated hulls for the pods,
   chitin for the Hive, panelled metal for the broken rings ---------- */
function opnNoise(seed) { const r = rnd(seed), G = 256, g = new Float32Array(G * G); for (let i = 0; i < G * G; i++) g[i] = r();
  const v = (x, y, p, o) => g[(((y % p) + p) % p + o) % G * G + ((((x % p) + p) % p) + o) % G];
  const n = (u, w, f) => { const x = u * f, y = w * f, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), o = f * 3;
    return (v(x0, y0, f, o) * (1 - sx) + v(x0 + 1, y0, f, o) * sx) * (1 - sy) + (v(x0, y0 + 1, f, o) * (1 - sx) + v(x0 + 1, y0 + 1, f, o) * sx) * sy; };
  n.fbm = (u, w, f0, oct) => { let s = 0, a = .5, t = 0, f = f0; for (let i = 0; i < oct; i++) { s += a * n(u, w, f); t += a; a *= .5; f *= 2; } return s / t; }; return n; }
/* one texture set from a per-pixel function: f(u, v) -> [r, g, b, height, er, eg, eb] (er.. the glow, optional) */
function opnSurf(N, f, relief, glow) { const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const C = cv(N, N), E = glow ? cv(N, N) : null, Nc = cv(N, N), cx = C.getContext("2d"), ci = cx.createImageData(N, N), ei = E ? E.getContext("2d").createImageData(N, N) : null, H = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = f(i / N, j / N), o = (j * N + i) * 4; ci.data[o] = q[0]; ci.data[o + 1] = q[1]; ci.data[o + 2] = q[2]; ci.data[o + 3] = 255; H[j * N + i] = q[3];
    if (ei) { ei.data[o] = q[4] || 0; ei.data[o + 1] = q[5] || 0; ei.data[o + 2] = q[6] || 0; ei.data[o + 3] = 255; } }
  cx.putImageData(ci, 0, 0); if (E) E.getContext("2d").putImageData(ei, 0, 0);
  const nx = Nc.getContext("2d"), nd = nx.createImageData(N, N), at = (a, b) => H[((b + N) % N) * N + ((a + N) % N)];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const dx = (at(i + 1, j) - at(i - 1, j)) * relief, dy = (at(i, j + 1) - at(i, j - 1)) * relief, l = Math.hypot(dx, dy, 1), o = (j * N + i) * 4;
    nd.data[o] = (-dx / l * .5 + .5) * 255; nd.data[o + 1] = (dy / l * .5 + .5) * 255; nd.data[o + 2] = (1 / l * .5 + .5) * 255; nd.data[o + 3] = 255; }
  nx.putImageData(nd, 0, 0);
  const T = [C, Nc, E].map(c => { if (!c) return null; const t = new TH.CanvasTexture(c); t.wrapS = t.wrapT = TH.RepeatWrapping; t.anisotropy = 4; return t; }); T[0].encoding = TH.sRGBEncoding; if (T[2]) T[2].encoding = TH.sRGBEncoding;
  return { map: T[0], nrm: T[1], emi: T[2] }; }
function opnKit(tier) { if (opnKit.K && opnKit.K.tier === tier) return opnKit.K; const K = { tier }, N = tier === 2 ? 256 : 512, cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
  /* rock: weathered grey-brown with streaks of rust, pitted, and cratered with raised rims */
  { const n = opnNoise(71), r = rnd(72), cr = Array.from({ length: 22 }, () => [r(), r(), .02 + Math.pow(r(), 2) * .1]);
    K.rock = opnSurf(N, (u, v) => { let h = n.fbm(u, v, 4, 6), cd = 0; for (const [a, b, R] of cr) { let dx = Math.abs(u - a), dy = Math.abs(v - b); dx = Math.min(dx, 1 - dx); dy = Math.min(dy, 1 - dy); const d = Math.hypot(dx, dy) / R;
        if (d < 1) { h -= .22 * (1 - d * d); cd = Math.max(cd, 1 - d); } else if (d < 1.5) h += .09 * Math.exp(-Math.pow((d - 1) / .16, 2)); }
      const pit = n(u, v, 64) > .78 ? -.08 : 0; h += pit; const rust = clamp((n.fbm(u + .3, v, 3, 3) - .55) * 4, 0, 1), g = 46 + h * 120 - cd * 18;
      return [cl(g * (1 + .25 * rust) + 6), cl(g * (1 - .02 * rust)), cl(g * (.88 - .25 * rust)), h]; }, 6); }
  /* the Architects' stone: courses of dark carved blocks with chipped edges and fine glyph-lines; the glow layer holds the gold in the joints
     and the great fissure down the middle of every face, with cracks branching from it */
  { const n = opnNoise(81), r = rnd(82), rows = 9, blk = []; for (let j = 0; j < rows; j++) { let x = r() * .1; const row = []; while (x < 1.1) { const w = .07 + r() * .1; row.push([x, w, r()]); x += w; } blk.push(row); }
    const crack = []; for (let k = 0; k < 4; k++) { let x = .5, y = r(), a = (r() < .5 ? -1 : 1) * (.4 + r() * .9); const P = [[x, y]]; for (let s = 0; s < 14; s++) { a += (r() - .5) * .7; x += Math.cos(a) * .018 * (r() < .5 ? 1 : 1); y += Math.sin(a) * .012; P.push([x, y]); } crack.push(P); }
    const dSeg = (u, v, P) => { let m = 9; for (let i = 1; i < P.length; i++) { const [ax, ay] = P[i - 1], [bx, by] = P[i], ex = bx - ax, ey = by - ay, t = clamp(((u - ax) * ex + (v - ay) * ey) / (ex * ex + ey * ey || 1), 0, 1); m = Math.min(m, Math.hypot(u - ax - ex * t, v - ay - ey * t)); } return m; };
    K.stone = opnSurf(N, (u, v) => { const j = Math.min(rows - 1, Math.floor(v * rows)), fv = v * rows - j, row = blk[j]; let b = row[0]; for (const q of row) if (((u - q[0]) % 1 + 1) % 1 < q[1]) { b = q; break; }
        const fu = (((u - b[0]) % 1 + 1) % 1) / b[1], edge = Math.min(fu * b[1] * rows, (1 - fu) * b[1] * rows, fv, 1 - fv), chip = n(u, v, 32) * .06, joint = edge < .06 + chip ? 1 : 0;
        const gr = n.fbm(u, v, 8, 5), tone = .75 + b[2] * .35, carve = (Math.abs(Math.sin(fu * 18 + b[2] * 9)) < .05 && fv > .3 && fv < .7 && b[2] > .6) ? 1 : 0;
        let h = joint ? .1 : .6 + gr * .3 - carve * .15 - (edge < .14 ? (.14 - edge) * 2 : 0);
        const fiss = Math.abs(u - .5 - (n(u, v, 16) - .5) * .012), fz = fiss < .008 ? 1 : 0; let ck = 9; for (const P of crack) ck = Math.min(ck, dSeg(u, v, P)); const cz = ck < .0025 ? 1 : 0; if (fz || cz) h = 0;
        const g = (30 + gr * 34) * tone * (joint ? .55 : 1);
        const gl = Math.max(fz, Math.exp(-Math.pow(fiss / .025, 2)) * .45, cz * .5, Math.exp(-Math.pow(ck / .008, 2)) * .12, joint * .14);
        return [cl(g * 1.05 + 4), cl(g * .95 + 2), cl(g * 1.08 + 6), h, cl(255 * gl), cl(178 * gl), cl(92 * gl)]; }, 5, 1); }
  /* pod hulls: pale plating in panels with rivet rows, a hazard band and a row of lit windows (the glow layer) */
  { const n = opnNoise(91);
    K.pod = opnSurf(N >> 1, (u, v) => { const pu = (u * 8) % 1, pv = (v * 6) % 1, seam = pu < .03 || pv < .03 ? 1 : 0, riv = (Math.abs(pu - .08) < .012 && ((v * 60) % 1) < .3) ? 1 : 0, gr = n.fbm(u, v, 8, 4);
      const band = v > .62 && v < .7, win = v > .42 && v < .48 && ((u * 16) % 1) < .45, eng = v < .08;
      let c = band ? [196 * (((u * 24 + v * 20) % 1) < .5 ? 1 : .25), 120 * (((u * 24 + v * 20) % 1) < .5 ? 1 : .25), 30] : [168 + gr * 50, 174 + gr * 46, 182 + gr * 40]; if (eng) c = [40, 42, 48]; if (seam) c = c.map(x => x * .45); if (riv) c = c.map(x => x * 1.2);
      return [cl(c[0]), cl(c[1]), cl(c[2]), seam ? 0 : riv ? .9 : .55 + gr * .2, win ? 255 : eng ? 255 * clamp((.08 - v) / .08, 0, 1) : 0, win ? 214 : eng ? 140 * clamp((.08 - v) / .08, 0, 1) : 0, win ? 150 : eng ? 60 : 0]; }, 4, 1); }
  /* Hive chitin: overlapping dark plates, ridged, with ember veins */
  { const n = opnNoise(101);
    K.chitin = opnSurf(N >> 1, (u, v) => { const pv = (v * 7 + n(u, v, 4) * .6) % 1, ridge = Math.pow(pv, 3), gr = n.fbm(u, v, 8, 4), vein = Math.abs(n.fbm(u, v * 2, 4, 4) - .5), vz = vein < .025 ? 1 - vein / .025 : 0;
      const g = 14 + ridge * 30 + gr * 14; return [cl(g * 1.25), cl(g * .9), cl(g * .85), ridge * .8 + gr * .2 - vz * .3, cl(255 * vz), cl(70 * vz), cl(20 * vz)]; }, 5, 1); }
  /* broken rings: worn metal panels with cyan light strips */
  { const n = opnNoise(111);
    K.metal = opnSurf(N >> 1, (u, v) => { const pu = (u * 12) % 1, pv = (v * 4) % 1, seam = pu < .04 || pv < .05, gr = n.fbm(u, v, 8, 5), dent = n(u, v, 24) > .8, strip = Math.abs(v - .5) < .03 && pu > .2 && pu < .8 && n(u, 0, 12) > .35;
      const g = 70 + gr * 60 - (dent ? 20 : 0); return [cl(seam ? g * .4 : g), cl(seam ? g * .42 : g * 1.02), cl(seam ? g * .46 : g * 1.08), seam ? 0 : .6 + gr * .3 - (dent ? .2 : 0), strip ? 90 : 0, strip ? 220 : 0, strip ? 240 : 0]; }, 5, 1); }
  return opnKit.K = K; }
/* box-style UVs in world units (so a texture keeps its scale on every face): each face takes the two axes it does not face */
function opnBoxUV(geo, s) { const P = geo.attributes.position, Nn = geo.attributes.normal, U = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) { const nx = Math.abs(Nn.getX(i)), ny = Math.abs(Nn.getY(i)), nz = Math.abs(Nn.getZ(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    if (ny >= nx && ny >= nz) { U[i * 2] = x * s; U[i * 2 + 1] = z * s; } else if (nx >= nz) { U[i * 2] = z * s; U[i * 2 + 1] = y * s; } else { U[i * 2] = x * s; U[i * 2 + 1] = y * s; } }
  geo.setAttribute("uv", new TH.BufferAttribute(U, 2)); return geo; }
/* an Architects' pyramid: a four-sided body built in courses (each tier steps in a little, so the faces have ledges), a capstone, and
   tall needles round its foot like the painting; every face's UVs run 0..1 across the face so the fissure sits down its middle */
function opnPyrGeo(R, Hh, tiers, spires) { const L = [], rr = rnd(Math.round(R * 100 + tiers)); let y = 0;
  for (let i = 0; i < tiers; i++) { const h = Hh * .86 / tiers, r0 = R * (1 - y / Hh) * (i ? .965 : 1), r1 = R * (1 - (y + h) / Hh), g = new TH.CylinderGeometry(r1, r0, h, 4, 1, true).toNonIndexed(); g.translate(0, y + h / 2, 0);
    const U = g.attributes.uv; for (let k = 0; k < U.count; k++) { U.setX(k, U.getX(k) * 4); U.setY(k, (y + U.getY(k) * h) / Hh * 3.2); }
    /* a ledge: the flat ring between this tier's top and the next tier's (slightly smaller) foot */
    const lg = new TH.RingGeometry(r1 * .965, r1 * 1.001, 4, 1).toNonIndexed(); lg.rotateX(-Math.PI / 2); lg.translate(0, y + h, 0); L.push(g, lg); y += h; }
  { const h = Hh - y, g = new TH.ConeGeometry(R * (1 - y / Hh), h, 4, 1).toNonIndexed(); g.translate(0, y + h / 2, 0); const U = g.attributes.uv; for (let k = 0; k < U.count; k++) { U.setX(k, U.getX(k) * 4); U.setY(k, 3 + U.getY(k) * .2); } L.push(g); }
  if (spires) for (let i = 0; i < spires; i++) { const a = i / spires * TAU + Math.PI / spires, d = R * (1.12 + rr() * .25), h = Hh * (.25 + rr() * .35), w = R * .03 * (1 + rr() * .6), g = new TH.ConeGeometry(w, h, 4, 1).toNonIndexed(); g.translate(Math.cos(a) * d, h / 2, Math.sin(a) * d);
    const b = new TH.CylinderGeometry(w * 1.6, w * 2.2, h * .12, 4, 1).toNonIndexed(); b.translate(Math.cos(a) * d, h * .06, Math.sin(a) * d); L.push(g, b); }
  const m = mergeGeos(L); m.computeVertexNormals(); return m; }
/* an escape pod: a blunt nose, a ribbed body and a flared engine bell, nose along +z, with three little fins */
function opnPodGeo() { const P = [[0, -.95], [.32, -.92], [.42, -.8], [.38, -.7], [.5, -.62], [.52, .3], [.47, .36], [.49, .52], [.4, .7], [.24, .85], [0, .92]].map(([x, y]) => new TH.Vector2(x, y));
  const b = new TH.LatheGeometry(P, 14).toNonIndexed(); b.rotateX(Math.PI / 2); const L = [b]; for (let i = 0; i < 3; i++) { const f = new TH.BoxGeometry(.05, .36, .5).toNonIndexed(); f.translate(0, .62, -.55); f.rotateZ(i / 3 * TAU); L.push(f); }
  const m = mergeGeos(L); m.computeVertexNormals(); return m; }

/* the Warden at the edge of the galaxy is Nivalor himself: his own sculpted model from the game, drawn as a shadow against the blue
   backlight with a rim of ice-light and his eyes, crown, core and orb burning; the drawn silhouette stands in only until he has loaded */
function opnNiv(O, a, cp) { if (!O.niv) { const D = typeof PN_PUPD !== "undefined" && PN_PUPD.niv_a; if (!D) return; let m; try { m = pnPupBuild("pn_niva"); } catch (e) { m = null; } if (!m) return;
    const sh = new TH.ShaderMaterial({ transparent: true, uniforms: { uA: { value: 0 } }, vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float r = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.6); vec3 c = mix(vec3(.006, .01, .022), vec3(.55, .86, 1.) * 1.5, r); gl_FragColor = vec4(c, uA); }" });
    const gm = new TH.MeshBasicMaterial({ color: 0x9fe6ff, transparent: true, opacity: 0, blending: TH.AdditiveBlending, depthWrite: false });
    m.traverse(o => { if (o.isMesh) o.material = o.renderOrder === 3 ? gm : sh; o.layers.enable(OPN_LY); });
    const b = new TH.Box3().setFromObject(m), c = b.getCenter(new TH.Vector3()), h = b.max.y - b.min.y, k = 360 / h, gp = new TH.Group(), inner = new TH.Group(); inner.add(m); m.position.sub(c); inner.rotation.y = -Math.PI / 2; gp.add(inner); gp.scale.setScalar(k);
    gp.position.set(...O.judP); O.g.add(gp); gp.traverse(o => o.layers.enable(OPN_LY)); O.niv = gp; O.nivSh = sh; O.nivG = gm; }
  O.jud.visible = false; O.niv.visible = a > .002; O.nivSh.uniforms.uA.value = a; O.nivG.opacity = a; if (cp) O.niv.lookAt(cp.x, O.judP[1], cp.z); }
/* ---------- the set pieces, built once into the map's scene on their own layer ---------- */
function opnTexCan(w, h, draw) { return texCanvas(w, h, draw); }
function opnBuild(W) { const O = G.opn, g = new TH.Group(), r = rnd(1024), low = MOBILE || WEAK, tier = (typeof MEMT !== "undefined" && MEMT >= 2) || WEAK ? 2 : low ? 1 : 0; g.name = "opn"; W.scene.add(g); O.g = g; O.tier = tier;
  const add = (o, p) => { (p || g).add(o); return o; }, AB = TH.AdditiveBlending;
  const glowMat = (rgb, col, op) => new TH.SpriteMaterial({ map: glowTex(rgb || "255,255,255", 1), color: col == null ? 0xffffff : col, transparent: true, opacity: op == null ? 1 : op, depthWrite: false, blending: AB });
  /* a key light for the ships and the stone (the map's own lights are kept) */
  O.key = add(new TH.DirectionalLight(0xfff1dc, 1.25)); O.key.position.set(.5, 1, .35); O.fill = add(new TH.HemisphereLight(0x6f8fc8, 0x1a1020, .55));
  /* 1. the spiral: two great arms and two faint ones, a warm bulge, pink knots of new stars; it fades as the camera comes in */
  { const N = [80000, 46000, 24000][tier], P = new Float32Array(N * 3), C = new Float32Array(N * 3), gs = () => { let s = 0; for (let i = 0; i < 4; i++) s += r(); return (s - 2) / 2; };
    for (let i = 0; i < N; i++) { const q = r(); let x, y, z, cr, cg, cb;
      if (q < .14) { const rr = 42 + Math.abs(gs()) * 120, a = r() * TAU; x = rr * Math.cos(a); z = rr * Math.sin(a) * .92; y = gs() * 22 * (1 - rr / 200); cr = 1; cg = .82 + r() * .1; cb = .58 + r() * .12; }
      else { const arm = q < .8 ? (r() < .5 ? 0 : Math.PI) : (r() < .5 ? Math.PI / 2 : Math.PI * 1.5), rr = 60 + Math.pow(r(), .8) * 640, spread = (q < .8 ? .2 : .42) * (1.15 - rr / 1100), a = arm + Math.log(rr / 60) / .62 + gs() * spread * 1.9;
        x = rr * Math.cos(a); z = rr * Math.sin(a); y = gs() * (5 + 12 * (1 - rr / 700)); const k = r(); if (k < .035) { cr = 1; cg = .45; cb = .66; } else if (k < .5) { cr = .62; cg = .76; cb = 1; } else { cr = .9; cg = .9; cb = .95; } const f = .7 + .5 * (1 - rr / 760); cr *= f; cg *= f; cb *= f; }
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; C[i * 3] = cr; C[i * 3 + 1] = cg; C[i * 3 + 2] = cb; }
    const geo = new TH.BufferGeometry(); geo.setAttribute("position", new TH.BufferAttribute(P, 3)); geo.setAttribute("color", new TH.BufferAttribute(C, 3));
    O.spiral = add(new TH.Points(geo, new TH.PointsMaterial({ size: 5, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, opacity: 1, depthWrite: false, blending: AB, sizeAttenuation: true }))); O.spiral.frustumCulled = false;
    O.bulge = add(new TH.Sprite(glowMat("255,214,160", 0xffe2b8, .5))); O.bulge.scale.setScalar(520);
    const M2 = [1400, 1000, 700][tier], P2 = new Float32Array(M2 * 3), C2 = new Float32Array(M2 * 3); for (let i = 0; i < M2; i++) { const arm = r() < .5 ? 0 : Math.PI, rr = 70 + Math.pow(r(), .9) * 600, a = arm + Math.log(rr / 60) / .62 + gs() * .16; P2[i * 3] = rr * Math.cos(a); P2[i * 3 + 1] = gs() * 4; P2[i * 3 + 2] = rr * Math.sin(a);
      const k = r() < .12; C2[i * 3] = k ? .9 : .38; C2[i * 3 + 1] = k ? .4 : .55; C2[i * 3 + 2] = k ? .6 : .95; }
    const g2 = new TH.BufferGeometry(); g2.setAttribute("position", new TH.BufferAttribute(P2, 3)); g2.setAttribute("color", new TH.BufferAttribute(C2, 3));
    O.armGlow = add(new TH.Points(g2, new TH.PointsMaterial({ size: 46, map: glowTex("255,255,255", .5), vertexColors: true, transparent: true, opacity: .32, depthWrite: false, blending: AB, sizeAttenuation: true }))); O.armGlow.frustumCulled = false; }
  /* 2. the Architects' pyramids along the arms, each with a thread of light to the centre */
  { const N = [26, 22, 16][tier], K = opnKit(tier), stone = new TH.MeshStandardMaterial({ map: K.stone.map, normalMap: K.stone.nrm, emissiveMap: K.stone.emi, color: 0xffffff, roughness: .72, metalness: .18, emissive: 0xffc878, emissiveIntensity: 0, flatShading: true }), geo = opnPyrGeo(1, 1.35, 5, 0);
    O.pyr = []; for (let i = 0; i < N; i++) { const arm = i % 2 ? Math.PI : 0, rr = 120 + (i >> 1) / (N / 2) * 470, a = arm + Math.log(rr / 60) / .3 + (r() - .5) * .25, p = opnOrb(rr, 0, a), s = 6 + r() * 4;
      const m = add(new TH.Mesh(geo, stone.clone())); m.position.set(p[0], -1, p[2]); m.scale.setScalar(s); m.rotation.y = r() * TAU;
      const gl = add(new TH.Sprite(glowMat("255,200,120", 0xffd090, 0))); gl.position.set(p[0], s * 1.4, p[2]); gl.scale.setScalar(s * 6);
      const lg = new TH.BufferGeometry().setFromPoints([new TH.Vector3(p[0], s * 1.3, p[2]), new TH.Vector3(0, 3, 0)]), th = add(new TH.Line(lg, new TH.LineBasicMaterial({ color: 0xffc878, transparent: true, opacity: 0, blending: AB, depthWrite: false })));
      O.pyr.push({ m, gl, th, rr, at: .12 + (rr - 120) / 470 * .62 + r() * .06, on: 0 }); } }
  /* 3. the five seals in a ring round the Void: fire, storm, light, void, nature */
  { const cols = [[0xff6a2a, "255,110,50"], [0x6fb8ff, "110,180,255"], [0xffe9a8, "255,235,170"], [0xb06bff, "176,110,255"], [0x5fe08a, "100,230,140"]];
    O.seals = cols.map(([col, rgb], i) => { const a = i / 5 * TAU - Math.PI / 2, p = opnOrb(60, 6, a), grp = add(new TH.Group()); grp.position.set(p[0], p[1], p[2]);
      const ring = new TH.Mesh(new TH.RingGeometry(5.2, 6.1, 64), new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, blending: AB, depthWrite: false, side: TH.DoubleSide })); grp.add(ring);
      const rt = opnTexCan(256, 256, (x, w) => { x.translate(w / 2, w / 2); x.strokeStyle = "#fff"; x.lineWidth = 6; x.shadowColor = "#fff"; x.shadowBlur = 14; x.beginPath(); x.arc(0, 0, 96, 0, TAU); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 76, 0, TAU); x.stroke();
        x.lineWidth = 5; const rr = rnd(77 + i * 31); for (let k = 0; k < 5 + i; k++) { const a1 = rr() * TAU, a2 = a1 + .6 + rr() * 2, q1 = 20 + rr() * 50, q2 = 20 + rr() * 50; x.beginPath(); x.moveTo(Math.cos(a1) * q1, Math.sin(a1) * q1); x.lineTo(Math.cos(a2) * q2, Math.sin(a2) * q2); x.stroke(); }
        for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * 82, Math.sin(a) * 82); x.lineTo(Math.cos(a) * 90, Math.sin(a) * 90); x.stroke(); } });
      const rune = new TH.Sprite(new TH.SpriteMaterial({ map: rt, color: col, transparent: true, opacity: 0, blending: AB, depthWrite: false })); rune.scale.setScalar(13); grp.add(rune);
      const gl = new TH.Sprite(glowMat(rgb, 0xffffff, 0)); gl.scale.setScalar(40); grp.add(gl); return { grp, ring, rune, gl, a, on: 0 }; });
    const pts = O.seals.map(s => s.grp.position.clone()); pts.push(pts[0].clone()); O.penta = add(new TH.Line(new TH.BufferGeometry().setFromPoints(pts), new TH.LineBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); }
  /* 4. the Cube over the Void (a copy of the map's own Cube) and the ring of its count */
  O.C = [0, 34, 0];
  try { const cb = W.nexus.clone(true); cb.position.set(O.C[0], O.C[1], O.C[2]); cb.scale.setScalar(2.6); cb.visible = false; add(cb); O.cube = cb; } catch (e) { O.cube = null; }
  { const cv = document.createElement("canvas"); cv.width = cv.height = 512; const tx = new TH.CanvasTexture(cv); O.cntCv = cv; O.cntTx = tx; O.cntN = -1;
    O.cnt = add(new TH.Sprite(new TH.SpriteMaterial({ map: tx, color: 0x7dffb0, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.cnt.position.set(O.C[0], O.C[1], O.C[2]); O.cnt.scale.setScalar(22); }
  /* 5. the Wardens, glimpsed: an eye opening in a dark cloud, a wing across a star, the Judge at the edge of the galaxy */
  { const aG = O.aG = O.aH + 2.1;
    const eyeT = opnTexCan(256, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); gr.addColorStop(0, "rgba(255,240,180,1)"); gr.addColorStop(.18, "rgba(255,170,60,1)"); gr.addColorStop(.5, "rgba(200,60,20,.85)"); gr.addColorStop(1, "rgba(80,10,0,0)");
      x.fillStyle = gr; x.beginPath(); x.moveTo(6, h / 2); x.quadraticCurveTo(w / 2, -h * .25, w - 6, h / 2); x.quadraticCurveTo(w / 2, h * 1.25, 6, h / 2); x.fill(); x.fillStyle = "rgba(10,0,0,.95)"; x.beginPath(); x.ellipse(w / 2, h / 2, 7, h * .42, 0, 0, TAU); x.fill(); });
    const p1 = opnOrb(660, 70, aG + .3); O.eyeC = add(new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("40,20,50", 1), color: 0x1a0a20, transparent: true, opacity: .0, depthWrite: false }))); O.eyeC.position.set(...p1); O.eyeC.scale.setScalar(260);
    O.eye = add(new TH.Sprite(new TH.SpriteMaterial({ map: eyeT, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.eye.position.set(p1[0], p1[1], p1[2]); O.eye.scale.set(70, .1, 1); O.eyeP = p1;
    const p2 = opnOrb(700, 110, aG + .72); O.star = add(new TH.Sprite(glowMat("255,236,200", 0xffffff, 0))); O.star.position.set(...p2); O.star.scale.setScalar(55); O.starP = p2;
    const wingT = opnTexCan(512, 256, (x, w, h) => { x.fillStyle = "#050307"; x.strokeStyle = "rgba(150,110,255,.85)"; x.lineWidth = 3; x.beginPath(); x.moveTo(20, h * .9);
      const tips = [[.25, .08], [.48, .02], [.7, .1], [.92, .3]]; x.quadraticCurveTo(w * .05, h * .3, w * tips[0][0], h * tips[0][1]); for (let i = 1; i < tips.length; i++) { const [a, b] = tips[i - 1], [c2, d] = tips[i]; x.quadraticCurveTo(w * (a + c2) / 2, h * (b + d) / 2 + h * .32, w * c2, h * d); }
      x.quadraticCurveTo(w * .8, h * .72, 20, h * .9); x.fill(); x.stroke(); x.strokeStyle = "rgba(20,12,30,1)"; x.lineWidth = 7; for (const [a, b] of tips) { x.beginPath(); x.moveTo(24, h * .88); x.lineTo(w * a, h * b); x.stroke(); } });
    O.wing = add(new TH.Mesh(new TH.PlaneGeometry(220, 110), new TH.MeshBasicMaterial({ map: wingT, transparent: true, opacity: 0, depthWrite: false, side: TH.DoubleSide }))); O.wing.position.set(...p2);
    const judT = opnTexCan(256, 512, (x, w, h) => { const pts = [[.5, 0], [.53, .05], [.55, .08], [.555, .12], [.53, .15], [.54, .17], [.7, .18], [.8, .12], [.86, .2], [.88, .27], [.8, .3], [.84, .34], [.9, .41], [.97, .375], [1, .35], [.995, .4], [.89, .455], [.8, .4], [.76, .36], [.75, .48], [.72, .56], [.8, .75], [.86, 1],
        [.14, 1], [.2, .75], [.28, .56], [.25, .48], [.24, .36], [.225, .58], [.2, .665], [.14, .625], [.12, .45], [.18, .3], [.12, .27], [.14, .2], [.2, .12], [.3, .18], [.46, .17], [.47, .15], [.445, .12], [.45, .08], [.47, .05]], sil = () => { x.beginPath(); pts.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](w * a * .96 + w * .02, h * b * .96 + h * .03)); x.closePath(); };
      x.shadowColor = "rgba(120,210,255,.95)"; x.shadowBlur = 20; x.fillStyle = "#020306"; sil(); x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(150,225,255,.65)"; x.lineWidth = 2; x.lineJoin = "round"; sil(); x.stroke();
      x.strokeStyle = "rgba(90,150,200,.16)"; x.lineWidth = 1.4; for (const k of [.34, .44, .54, .64]) { x.beginPath(); x.moveTo(w * k, h * .6); x.quadraticCurveTo(w * (k + .02), h * .8, w * (k - .03), h * .98); x.stroke(); }
      x.fillStyle = "rgba(225,250,255,1)"; for (const ex of [.475, .525]) { x.beginPath(); x.ellipse(w * (ex * .96 + .02), h * (.1 * .96 + .03), 4, 1.4, 0, 0, TAU); x.fill(); }
      const gr = x.createRadialGradient(w * .975, h * .385, 0, w * .975, h * .385, 24); gr.addColorStop(0, "rgba(255,255,235,1)"); gr.addColorStop(.3, "rgba(170,255,210,.75)"); gr.addColorStop(1, "rgba(160,255,200,0)"); x.fillStyle = gr; x.fillRect(w - 30, h * .385 - 26, 30, 52); });
    const p3 = opnOrb(1250, 120, aG + 1.18); O.judB = add(new TH.Sprite(glowMat("90,140,220", 0x5d8ad8, 0))); O.judB.position.set(...p3); O.judB.scale.setScalar(760);
    O.jud = add(new TH.Mesh(new TH.PlaneGeometry(190, 380), new TH.MeshBasicMaterial({ map: judT, transparent: true, opacity: 0, depthWrite: false, side: TH.DoubleSide }))); O.jud.position.set(p3[0], p3[1], p3[2]); O.judP = p3; /* v1025 the three Wardens a new commander meets first, each in its own light: the Pyramid Overlord in a dark cloud, the Orbital
       Devourer across a star, the Void Warden against the blue at the edge of the galaxy (owner's choice) */
    O.wd = []; try { BOSS3D.init(TH); BOSS3D.paint = 0; BOSS3D.lod = tier ? 1 : 0; const pD = opnOrb(760, 150, aG + 1.0); O.star.position.set(pD[0] * 1.18, pD[1] + 40, pD[2] * 1.18); O.starP = pD; [["ovl", p1, 150, 0xc58bff], ["dev", pD, 105, 0xffa860], ["war", p3, 300, 0x7ab8ff]].forEach(([k, p, h, col]) => { const b = BOSS3D.prep(BOSS3D[WB[k].m3](), wbEnv(W.renderer)); if (b.own && k !== "ovl") for (const o of b.own) o.visible = false; b.grp.visible = true;
      const gp = add(new TH.Group()), inner = new TH.Group(); inner.add(b.grp); gp.add(inner); b.grp.updateMatrixWorld(true); const bb = new TH.Box3(), vis = o => { for (let q = o; q && q !== b.grp; q = q.parent) if (!q.visible) return false; return true; }; b.grp.traverse(o => { if (o.isMesh && o.geometry && vis(o)) { o.geometry.computeBoundingBox && !o.geometry.boundingBox && o.geometry.computeBoundingBox(); if (o.geometry.boundingBox) bb.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); } }); if (bb.isEmpty()) bb.setFromObject(b.grp); const c = bb.getCenter(new TH.Vector3()), hh = Math.max(bb.max.y - bb.min.y, bb.max.x - bb.min.x, bb.max.z - bb.min.z, 1); b.grp.position.sub(c); gp.scale.setScalar(h / hh); gp.position.set(...p); gp.visible = false;
      const back = add(new TH.PointLight(col, 0, h * 5, 1.2)), key = add(new TH.PointLight(0xfff2e0, 0, h * 5, 1.2)); back.position.set(p[0] * 1.12, p[1] + h * .6, p[2] * 1.12); key.position.set(p[0] * .86, p[1] + h * .3, p[2] * .86); O.wd.push({ k, b, gp, inner, p, back, key, h }); }); } catch (e) { console.warn(e); } }
  /* 6. ruins drifting along an arm, for the flyover */
  { const n = [70, 50, 32][tier], K = opnKit(tier), rm = new TH.MeshStandardMaterial({ map: K.rock.map, normalMap: K.rock.nrm, roughness: .94, metalness: .06 }), M = new TH.Matrix4(), Q = new TH.Quaternion(), E = new TH.Euler();
    const rocks = [0, 1, 2].map(v => { const gi = new TH.IcosahedronGeometry(1, tier === 2 ? 2 : 3), P = gi.attributes.position, nz = opnNoise(500 + v), tmp = new TH.Vector3();
      for (let q = 0; q < P.count; q++) { tmp.fromBufferAttribute(P, q).normalize(); const u = Math.atan2(tmp.z, tmp.x) / TAU + .5, w = Math.acos(clamp(tmp.y, -1, 1)) / Math.PI, d = .72 + .42 * nz.fbm(u, w, 3, 4) + (Math.abs(tmp.x * (v + 1.3)) > 1.1 ? -.15 : 0);
        tmp.multiplyScalar(d); tmp.x *= [1.25, .9, 1.5][v]; tmp.y *= [.8, 1, .7][v]; P.setXYZ(q, tmp.x, tmp.y, tmp.z); }
      gi.computeVertexNormals(); return add(new TH.InstancedMesh(gi, rm, Math.ceil(n / 3))); });
    O.ruin = add(new TH.Group()); rocks.forEach(m => { g.remove(m); O.ruin.add(m); }); const ri = [0, 0, 0];
    O.path8 = [0, 1, 2, 3, 4].map(i => opnOrb(470 - i * 52, 14 - i * 1.5, O.aG + 1.22 + i * .2)); for (let i = 0; i < n; i++) { const p = opnCR(O.path8, r()), s = .5 + Math.pow(r(), 3) * 2.6, side = (r() < .5 ? -1 : 1) * (30 + r() * 44);
      E.set(r() * 6, r() * 6, r() * 6); Q.setFromEuler(E); M.compose(new TH.Vector3(p[0] + side * .7, p[1] + (r() - .5) * 26, p[2] + side * .7), Q, new TH.Vector3(s, s * (.6 + r() * .6), s)); { const v = i % 3; rocks[v].setMatrixAt(ri[v]++, M); } }
    O.arcs = []; const am = new TH.MeshStandardMaterial({ map: K.metal.map, normalMap: K.metal.nrm, emissiveMap: K.metal.emi, roughness: .5, metalness: .65, emissive: 0xffffff, emissiveIntensity: .9 }); for (let i = 0; i < 5; i++) { const p = opnCR(O.path8, .1 + i * .19), a = add(new TH.Mesh(new TH.TorusGeometry(9 + r() * 7, .7, 6, 28, 1.4 + r() * 1.6), am)); a.position.set(p[0] + (i % 2 ? 40 : -40), p[1] + (r() - .5) * 14, p[2] + (i % 2 ? -12 : 12)); a.rotation.set(r() * 3, r() * 3, r() * 3); O.arcs.push(a); } }
  /* 7. the hero pyramid on the Rim, its beam, and her hologram */
  { const H = O.H = opnOrb(560, 0, O.aH), din = [-Math.cos(O.aH), 0, -Math.sin(O.aH)]; O.din = din; const pg = add(new TH.Group()); pg.position.set(H[0], -14, H[2]); pg.rotation.y = -O.aH + Math.PI / 4; O.pyg = pg;
    const K = opnKit(tier), hm0 = new TH.MeshStandardMaterial({ map: K.stone.map, normalMap: K.stone.nrm, emissiveMap: K.stone.emi, color: 0xe8e0ff, roughness: .7, metalness: .2, flatShading: true, emissive: 0xffb860, emissiveIntensity: .3 });
    pg.add(new TH.Mesh(opnPyrGeo(30, 40, 9, 10), hm0)); O.heroMat = hm0;
    /* the old edge lines are gone; the seams are the stone's own fissures now, and the shots still drive their glow through .opacity */
    O.seam = { material: { set opacity(v) { hm0.emissiveIntensity = .3 + 2.6 * v; }, get opacity() { return (hm0.emissiveIntensity - .3) / 2.6; } } };
    O.apex = add(new TH.Sprite(glowMat("255,210,140", 0xffe0b0, .3))); O.apex.position.set(H[0], 27, H[2]); O.apex.scale.setScalar(30);
    const bm = new TH.Mesh(new TH.CylinderGeometry(.5, 1.4, 900, 12, 1, true), new TH.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: AB, depthWrite: false, side: TH.DoubleSide })); bm.position.set(H[0], 27 + 450, H[2]); add(bm); O.beam = bm;
    O.hp = [H[0] + din[0] * 44, 6, H[2] + din[2] * 44]; O.col = add(new TH.Mesh(new TH.CylinderGeometry(5, 8, 26, 28, 1, true), new TH.MeshBasicMaterial({ color: 0x7fe8ff, transparent: true, opacity: 0, blending: AB, depthWrite: false, side: TH.DoubleSide }))); O.col.position.set(O.hp[0], 2, O.hp[2]);
    const hm = new TH.ShaderMaterial({ transparent: true, depthWrite: false, blending: AB, side: TH.DoubleSide, uniforms: { map: { value: null }, uT: { value: 0 }, uA: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "uniform sampler2D map; uniform float uT, uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); float l = dot(c.rgb, vec3(.3,.55,.15)); float sc = .78 + .22 * sin(vUv.y * 420. - uT * 9.); float fl = .9 + .1 * sin(uT * 31.) * sin(uT * 17.); float rv = smoothstep(uA * 1.25 - .25, uA * 1.25, 1. - vUv.y);" +
        " float edge = smoothstep(0., .08, vUv.x) * smoothstep(1., .92, vUv.x); vec3 col = mix(vec3(.25,.75,1.), vec3(.85,1.,1.), l) * (l * 1.35 + .08); gl_FragColor = vec4(col * sc * fl, c.a * edge * (1. - rv) * min(1., uA * 1.4)); }" });
    new TH.TextureLoader().load(advArt(), t => { hm.uniforms.map.value = t; O.holoAsp = t.image ? t.image.width / t.image.height : .6; if (O.holo) O.holo.scale.set(O.holoAsp, 1, 1); });
    O.holo = add(new TH.Mesh(new TH.PlaneGeometry(1, 1), hm)); O.holo.scale.set(.6, 1, 1); O.holo.visible = false; O.holoH = 24; }
  /* 8. ships: the Concord's lanes, the four Houses, your expedition */
  O.kits = {}; const kit = (fac, k) => { const key = fac + ":" + k; if (O.kits[key] !== undefined) return O.kits[key]; let v = null; try { const K = fleetKit(W, fac); if (K) { const Gm = shipGeo(K, k); v = { K, Gm, fac }; } } catch (e) {} return (O.kits[key] = v); };
  O.fleets = []; const fleet = (list, glow) => { const F = { items: [], parts: [], grp: add(new TH.Group()) }; const byK = {};
    list.forEach((sp, i) => { const kt = kit(sp.fac, sp.k); if (!kt) return; (byK[sp.fac + ":" + sp.k] = byK[sp.fac + ":" + sp.k] || { kt, n: [] }).n.push(i); F.items[i] = { ...sp, pos: new TH.Vector3(), dir: new TH.Vector3(0, 0, 1), s: sp.len / Math.max(.1, kt.Gm.len), on: 1 }; });
    for (const key in byK) { const { kt, n } = byK[key]; for (const pn in kt.Gm.parts) { const mat = kt.K.mats[pn] || kt.K.mats.hull; const im = new TH.InstancedMesh(kt.Gm.parts[pn], mat, n.length); im.frustumCulled = false; F.grp.add(im); F.parts.push({ im, n }); } }
    const pa = new Float32Array(list.length * 3), pc = new Float32Array(list.length * 3), pg = new TH.BufferGeometry(); pg.setAttribute("position", new TH.BufferAttribute(pa, 3)); pg.setAttribute("color", new TH.BufferAttribute(pc, 3));
    list.forEach((sp, i) => { const c = new TH.Color(FLAG_GLOW[sp.fac] || 0x8fd8ff); pc[i * 3] = c.r; pc[i * 3 + 1] = c.g; pc[i * 3 + 2] = c.b; }); F.eng = new TH.Points(pg, new TH.PointsMaterial({ size: glow || 3.5, map: glowTex("255,255,255", 1), vertexColors: true, transparent: true, depthWrite: false, blending: AB, sizeAttenuation: true })); F.eng.frustumCulled = false; F.grp.add(F.eng);
    F.grp.traverse(o => o.layers.enable(OPN_LY)); O.fleets.push(F); return F; }; O.mkFleet = fleet;
  O.flSync = F => { const M = O._M || (O._M = new TH.Matrix4()), Mq = O._Mq || (O._Mq = new TH.Matrix4()), Q = O._Q || (O._Q = new TH.Quaternion()), Sv = O._S || (O._S = new TH.Vector3()), up = O._up || (O._up = new TH.Vector3(0, 1, 0)), z0 = O._z0 || (O._z0 = new TH.Vector3()), pa = F.eng.geometry.attributes.position.array;
    for (const P of F.parts) { P.n.forEach((i, j) => { const it = F.items[i]; Mq.lookAt(it.dir, z0, up); Q.setFromRotationMatrix(Mq); Sv.setScalar(it.on ? it.s : .0001); M.compose(it.pos, Q, Sv); P.im.setMatrixAt(j, M); }); P.im.instanceMatrix.needsUpdate = true; }
    F.items.forEach((it, i) => { if (!it) return; const b = it.on ? it.len * .55 : 1e5; pa[i * 3] = it.pos.x - it.dir.x * b; pa[i * 3 + 1] = it.pos.y - it.dir.y * b; pa[i * 3 + 2] = it.pos.z - it.dir.z * b; }); F.eng.geometry.attributes.position.needsUpdate = true; };
  { const L = []; for (let lane = 0; lane < 3; lane++) for (let j = 0; j < 6; j++) L.push({ fac: OPN_FAC[(lane + j) % 4], k: j % 3 ? "corvette" : "destroyer", len: j % 3 ? 6.5 : 10, lane, j }); O.lanes = fleet(L, 4); }
  { const L = []; OPN_FAC.forEach((f, fi) => { L.push({ fac: f, k: "battleship", len: 15, h: fi, o: [0, 0, 0] }); for (let j = 0; j < 4; j++) L.push({ fac: f, k: "corvette", len: 7, h: fi, o: [(j % 2 ? 1 : -1) * 8, (j < 2 ? 2 : -2), -6 - (j >> 1) * 6] }); for (let j = 0; j < 6; j++) L.push({ fac: f, k: "fighter", len: 3.4, h: fi, o: [(j % 3 - 1) * 5, 5 + (j >> 1 & 1) * 2, -17 - (j >> 1) * 4] }); });
    O.houses = fleet(L, 3); O.F9 = opnOrb(300, 6, O.aG + 2.08); }
  O.expF = null;
  /* 9. the Hive swarm, the explosions and the pods */
  { const n = [200, 150, 100][tier], hg = new TH.ConeGeometry(.42, 2.8, 5); hg.rotateX(Math.PI / 2); const wg = new TH.BufferGeometry().setFromPoints([new TH.Vector3(0, 0, .6), new TH.Vector3(1.9, .1, -.9), new TH.Vector3(0, 0, -.4), new TH.Vector3(0, 0, .6), new TH.Vector3(0, 0, -.4), new TH.Vector3(-1.9, .1, -.9)]); wg.computeVertexNormals(); let geo = hg; try { geo = mergeGeos([hg.toNonIndexed(), wg.toNonIndexed()]); } catch (e) {}
    O.hive = add(new TH.InstancedMesh(geo, new TH.MeshStandardMaterial({ map: opnKit(tier).chitin.map, normalMap: opnKit(tier).chitin.nrm, emissiveMap: opnKit(tier).chitin.emi, roughness: .4, metalness: .6, emissive: 0xffffff, emissiveIntensity: 1.1, side: TH.DoubleSide }), n)); O.hive.frustumCulled = false; O.hive.visible = false;
    O.hv = Array.from({ length: n }, (_, i) => ({ src: r(), side: r() < .5 ? -1 : 1, d: r() * 2600, rad: 18 + r() * 42, ph: r() * TAU, w: (.5 + r() * .6) * (r() < .5 ? -1 : 1), hy: (r() - .5) * 26, s: .55 + r() * .5 }));
    O.ex = Array.from({ length: 22 }, () => { const s = add(new TH.Sprite(glowMat("255,170,80", 0xffb060, 0))); s.visible = false; return { s, t0: -1e9, sz: 10 }; }); O.exI = 0;
    /* v1025 the fight in the dark: bolts both ways, muzzle and impact flashes, the arks' shields */
    { const nb = [60, 46, 30][tier], mk = col => { const bg = new TH.BoxGeometry(.26, .26, 1); bg.translate(0, 0, -.5); const bm = add(new TH.InstancedMesh(bg, new TH.MeshBasicMaterial({ color: col, transparent: true, opacity: .95, blending: AB, depthWrite: false }), nb)); bm.frustumCulled = false; const M0 = new TH.Matrix4().makeScale(.0001, .0001, .0001); for (let i = 0; i < nb; i++) bm.setMatrixAt(i, M0); return { m: bm, n: nb, L: Array.from({ length: nb }, () => ({ on: 0 })), i: 0 }; };
      O.boltH = mk(0x8dff3a); O.boltF = mk(0x6fd4ff); O.boltG = mk(0xffc860); O.bolt = O.boltF; O.bolts = [O.boltH, O.boltF, O.boltG]; O.fl = Array.from({ length: 24 }, () => { const s2 = add(new TH.Sprite(glowMat("210,235,255", 0xd8ecff, 0))); s2.visible = false; return { s: s2, t0: -1e9, sz: 3 }; }); O.flI = 0;
      O.shd = add(new TH.Sprite(glowMat("120,200,255", 0x8fd4ff, 0))); O.shd.visible = false;
      { const nd = [60, 45, 27][tier], dm = add(new TH.InstancedMesh(new TH.TetrahedronGeometry(1, 0), new TH.MeshStandardMaterial({ color: 0x5a5f69, roughness: .55, metalness: .7, emissive: 0xff6a20, emissiveIntensity: .18 }), nd)); dm.frustumCulled = false; const M0 = new TH.Matrix4().makeScale(.0001, .0001, .0001); for (let i = 0; i < nd; i++) dm.setMatrixAt(i, M0); O.deb = { m: dm, n: nd, L: Array.from({ length: nd }, () => ({ on: 0 })), i: 0 }; }
      /* Vael'Khor, seen once: the Queen's painting as a green ghost behind the swarm (owner-approved) */
      try { const vt = new TH.TextureLoader().load("art/chron/c4.webp"); vt.encoding = TH.sRGBEncoding; O.vk = add(new TH.Sprite(new TH.SpriteMaterial({ map: vt, color: 0x7dff9a, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.vk.visible = false; } catch (e) {} }
    const pn = 26; O.pod = add(new TH.InstancedMesh(opnPodGeo(), new TH.MeshStandardMaterial({ map: opnKit(tier).pod.map, normalMap: opnKit(tier).pod.nrm, emissiveMap: opnKit(tier).pod.emi, emissive: 0xffffff, emissiveIntensity: 1.3, roughness: .45, metalness: .55 }), pn)); O.pod.visible = false; O.pod.frustumCulled = false;
    const pa = new Float32Array(pn * 3), pgeo = new TH.BufferGeometry(); pgeo.setAttribute("position", new TH.BufferAttribute(pa, 3)); O.podG = add(new TH.Points(pgeo, new TH.PointsMaterial({ size: 1.6, map: glowTex("255,226,170", 1), color: 0xffd090, transparent: true, depthWrite: false, blending: AB })));
    O.podG.visible = false; O.podG.frustumCulled = false; O.pv = Array.from({ length: pn }, (_, i) => ({ a: r() * TAU, b: (r() - .5) * 1.2, sp: 10 + r() * 22, ark: i % 2, d: r() * 900, hl: i % 3, got: 2000 + i * 190 + r() * 300 })); }
  /* 10. your world: ocean and continents, clouds, a thin blue atmosphere */
  { const HP = O.HP = opnOrb(820, -30, O.aH + .2), R = O.HR = 46, tw = [1024, 768, 512][tier], th = tw / 2, nz = (() => { const rr = rnd(4242), G0 = 64, gr = Array.from({ length: G0 * G0 }, () => rr()); const v = (x, y) => gr[((y % G0 + G0) % G0) * G0 + ((x % G0 + G0) % G0)];
      return (u, w, f) => { const x = u * f, y = w * f, x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy); return (v(x0, y0) * (1 - sx) + v(x0 + 1, y0) * sx) * (1 - sy) + (v(x0, y0 + 1) * (1 - sx) + v(x0 + 1, y0 + 1) * sx) * sy; }; })();
    const fbm = (u, w) => .46 * nz(u, w, 3) + .26 * nz(u, w, 7) + .14 * nz(u, w, 15) + .08 * nz(u, w, 31) + .05 * nz(u, w, 63) + .03 * nz(u, w, 127);
    const surf = opnTexCan(tw, th, (x, w, h) => { const im = x.createImageData(w, h), d = im.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w * 4, v = j / h * 2, e = fbm(u, v), lat = Math.abs(j / h - .5) * 2, k = (j * w + i) * 4;
        let cr, cg, cb; if (lat > .84 - (e - .5) * .3) { cr = 228; cg = 236; cb = 242; } else if (e > .57) { const m = clamp((e - .57) * 4.5, 0, 1), dry = clamp(nz(u + 9, v, 5) * 1.4 - .6 + (1 - lat) * .2, 0, 1); cr = 30 + 40 * m + 55 * dry * (1 - m * .4); cg = 78 + 22 * m + 30 * dry - 18 * lat; cb = 38 + 18 * m + 22 * dry; if (m > .75) { cr += 60 * (m - .75) * 4; cg += 60 * (m - .75) * 4; cb += 60 * (m - .75) * 4; } }
        else { const dd = clamp((.57 - e) * 5, 0, 1); cr = 8 + 18 * (1 - dd) * (1 - dd); cg = 28 + 50 * (1 - dd) * (1 - dd); cb = 70 + 50 * (1 - dd); }
        d[k] = cr; d[k + 1] = cg; d[k + 2] = cb; d[k + 3] = 255; } x.putImageData(im, 0, 0); });
    const cloudT = opnTexCan(tw, th, (x, w, h) => { const im = x.createImageData(w, h), d = im.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w * 4 + 3.7, v = j / h * 2 + 1.3, e = fbm(u, v), k = (j * w + i) * 4, a = clamp((e - .54) * 3, 0, 1); d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = a * 215; } x.putImageData(im, 0, 0); });
    const pl = add(new TH.Mesh(new TH.SphereGeometry(R, 64, 40), new TH.MeshStandardMaterial({ map: surf, roughness: .85, metalness: .05 }))); pl.position.set(...HP); O.planet = pl;
    O.cloud = add(new TH.Mesh(new TH.SphereGeometry(R * 1.018, 64, 40), new TH.MeshStandardMaterial({ map: cloudT, transparent: true, depthWrite: false, roughness: 1 }))); O.cloud.position.set(...HP);
    O.atm = add(new TH.Sprite(glowMat("110,170,255", 0x8fc0ff, .55))); O.atm.position.set(...HP); O.atm.scale.setScalar(R * 2.9); }
  /* the film's objects and the map's backdrop (stars, nebulae, the binary suns, the black hole, the lights) on the film's layer */
  g.traverse(o => o.layers.enable(OPN_LY));
  const keep = [W.scene.userData.sky, ...(W.scene.userData.neb || []), W.bhDisk, W.bhLens, ...(W.bhJets || []), ...(W.binaries || []).map(b => b.grp)].filter(Boolean);
  for (const o of keep) o.traverse(q => q.layers.enable(OPN_LY)); for (const o of W.scene.children) if (o.isLight) o.layers.enable(OPN_LY);
  { const ks = new Set(keep); for (const o of W.scene.children) if (o !== g && !ks.has(o) && !o.isLight) o.traverse(q => { if (q.layers.mask & (1 << OPN_LY)) { q.layers.disable(OPN_LY); (O.unLy = O.unLy || []).push(q); } }); } /* v1025 the map's own bosses (drawn on every layer) stay out of the film */
  O.camMask = W.camera.layers.mask; W.camera.layers.set(OPN_LY); O.fov0 = W.camera.fov;
}
/* the count on the Cube's ring: 60 marks, lit up to n */
function opnCount(O, n) { if (O.cntN === n) return; O.cntN = n; const x = O.cntCv.getContext("2d"), w = 512; x.clearRect(0, 0, w, w); x.save(); x.translate(w / 2, w / 2);
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU - Math.PI / 2, on = i < n; x.strokeStyle = on ? "rgba(170,255,200,1)" : "rgba(120,200,160,.22)"; x.lineWidth = on ? 7 : 4; x.beginPath(); x.moveTo(Math.cos(a) * 200, Math.sin(a) * 200); x.lineTo(Math.cos(a) * (i % 5 ? 222 : 236), Math.sin(a) * (i % 5 ? 222 : 236)); x.stroke(); }
  x.strokeStyle = "rgba(150,255,190,.5)"; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 190, 0, TAU); x.stroke(); x.restore(); O.cntTx.needsUpdate = true; }
function opnFlash(O, p, sz, col) { const f = O.fl[O.flI++ % O.fl.length]; f.s.position.set(p.x != null ? p.x : p[0], p.y != null ? p.y : p[1], p.z != null ? p.z : p[2]); f.t0 = O.T; f.sz = sz || 3; f.s.material.color.setHex(col || 0xd8ecff); f.s.visible = true; }
function opnShoot(O, a, b, col, spd, o) { const B = col === 0x9dff4a ? O.boltH : col === 0xffd27a ? O.boltG : O.boltF; if (!B) return null; const k = B.i++ % B.n, x = B.L[k], A = new TH.Vector3(a.x != null ? a.x : a[0], a.y != null ? a.y : a[1], a.z != null ? a.z : a[2]), Bp = new TH.Vector3(b.x != null ? b.x : b[0], b.y != null ? b.y : b[1], b.z != null ? b.z : b[2]);
  Object.assign(x, { on: 1, a: A, b: Bp, t0: O.T, d: Math.max(140, A.distanceTo(Bp) / spd * 1000), len: Math.min(6, A.distanceTo(Bp) * .12), cut: 1, h: null, ark: null, pod: 0 }, o || {}); opnFlash(O, A, o && o.mz || 2.4, col); return x; }
function opnDebris(O, p, len) { const D = O.deb; if (!D) return; for (let i = 0; i < 9; i++) { const x = D.L[D.i++ % D.n], v = new TH.Vector3(Math.random() - .5, (Math.random() - .3) * .7, Math.random() - .5).normalize().multiplyScalar(.012 + Math.random() * .03); Object.assign(x, { on: 1, p: new TH.Vector3(p[0], p[1], p[2]), v, ax: new TH.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), w: .002 + Math.random() * .006, s: (len || 6) * (.035 + Math.random() * .06), t0: O.T, tr: 0 }); } }
function opnBoom(O, p, sz) { if ((sz || 12) >= 14) O.kick = performance.now(); const e = O.ex[O.exI++ % O.ex.length]; e.s.position.set(p.x, p.y, p.z); e.t0 = O.T; e.sz = sz || 12; e.s.visible = true; }
/* ---------- the shots: each starts from wherever the camera is and blends into its own move ---------- */
function opnShots(O) { const C = O.C, H = O.H, din = O.din, aH = O.aH, aG = O.aG, side = [-din[2], 0, din[0]];
  const at = (B, f, s, u) => [B[0] + din[0] * f + side[0] * s, B[1] + u, B[2] + din[2] * f + side[2] * s];
  O.fleetAt = () => at(H, 150, 0, 8);
  return [
    { id: 1, min: 5200, fx: [[0, "pulse"]], cam: u => ({ p: opnLerp([70, 470, 350], [64, 430, 320], u), l: [0, -20, 0], fov: 40, roll: -.05 * u }) },
    { id: 2, min: 7000, lines: ["v1"], fx: [[300, "rise"]], bl: .05, cam: u => ({ p: opnCR([[64, 430, 320], [110, 380, 420], [80, 190, 360], [36, 60, 150]], opnE(u)), l: opnLerp([0, -20, 0], [0, 3, 0], u), fov: 40, roll: -.05 + .13 * Math.sin(u * Math.PI) }) },
    { id: 3, min: 4800, lines: ["v2"], fx: [[400, "pulse"]], bl: .1, cam: (u, e) => ({ p: opnLerp([36, 60, 150], [14, 9, 50], opnEo(u * 1.4)), l: [0, 2, 0], fov: 40 - 7 * opnEo(u * 1.4) }) },
    { id: 4, min: 8500, lines: ["a1"], fx: [[200, "rise"]], bl: .12, cam: u => { const k = opnE(u), a = Math.atan2(50, 14) + .9 * k; return { p: opnOrb(52 + 380 * k, 9 + 290 * k, a), l: [0, 0, 0], fov: 33 + 9 * k }; } },
    { id: 5, min: 6000, bl: .1, cam: u => { const k = opnE(u), a = Math.atan2(50, 14) + .9 + 1.3 * k; return { p: opnOrb(432 - 322 * k, 299 - 271 * k, a), l: [0, 8 * k, 0], fov: 42 - 2 * k }; } },
    { id: 6, min: 5600, lines: ["a2"], bl: .25, cam: u => { const k = opnE(u), a = Math.atan2(50, 14) + 2.2 + .5 * k; return { p: opnLerp(opnOrb(110, 28, a), [C[0] + Math.cos(a + .4) * 92, C[1] + 22, C[2] + Math.sin(a + .4) * 92], k), l: opnLerp([0, 8, 0], C, k), fov: 40 }; } },
    { id: 7, min: 11500, lines: ["a3"], bl: .1, cam: u => { const Wd = O.wd || [], k1 = opnE(clamp(u / .2, 0, 1)), pose = j => { const w = Wd[j]; if (!w) return { p: opnOrb(480, 52, aG), l: C }; const p = w.p, r = Math.hypot(p[0], p[2]), d = w.h * [3.4, 3.6, 3.3][j], f = (r - d) / r, sa = [.35, -.3, .2][j]; return { p: [p[0] * f - p[2] / r * d * sa, p[1] + w.h * [1.1, .3, .2][j], p[2] * f + p[0] / r * d * sa], l: [p[0], p[1] - w.h * .04, p[2]] }; };
      /* v1025 one beat per Warden: the camera comes to each and holds while it wakes */
      if (u < .2) { const P0 = pose(0); return { p: opnLerp(O.p6 || [60, 60, 0], P0.p, k1), l: opnLerp(C, P0.l, k1), fov: 40 }; }
      const sg = (u - .2) / .8 * 3, jn = Math.min(2, Math.floor(sg)), f = sg - jn, A = pose(jn), Bp = pose(Math.min(2, jn + 1)), m = jn < 2 ? opnE(clamp((f - .62) / .38, 0, 1)) : 0, push = 1 - .1 * opnE(f);
      const P = opnLerp(A.p, Bp.p, m), L = opnLerp(A.l, Bp.l, m); return { p: [L[0] + (P[0] - L[0]) * push, L[1] + (P[1] - L[1]) * push, L[2] + (P[2] - L[2]) * push], l: L, fov: 40 }; } },
    { id: 8, min: 7200, lines: ["c1"], bl: .3, cam: u => { const k = opnE(u), p = opnCR(O.path8, k * .96), q = opnCR(O.path8, Math.min(1, k * .96 + .06)); return { p: [p[0], p[1] + 4, p[2]], l: [q[0], q[1] + 1, q[2]], fov: 46 }; } },
    { id: 9, min: 2600, pick: 1, bl: .35, cam: (u, e) => { const F = O.F9, a = Math.atan2(F[2], F[0]) + Math.sin(e * .00025) * .12; return { p: [F[0] + Math.cos(a) * 96, F[1] + 74, F[2] + Math.sin(a) * 96], l: [F[0], F[1] - 6, F[2]], fov: 44 }; } },
    { id: 10, min: 5400, lines: ["c2"], bl: .4, cam: u => { const k = opnE(u), F = O.F9, d = Math.hypot(F[0], F[2]), ux = F[0] / d, uz = F[2] / d; return { p: [ux * (230 - 60 * k), 70 - 10 * k, uz * (230 - 60 * k)], l: opnLerp([F[0] * .7, 0, F[2] * .7], C, Math.min(1, k * 1.6)), fov: 42 - 6 * k }; } },
    { id: 11, min: 6000, lines: ["c3"], bl: .3, cam: u => { const k = opnE(u); return { p: opnLerp(at(H, 300, 60, 70), at(H, 190, 30, 40), k), l: opnLerp([H[0], 10, H[2]], [H[0], 22 + 40 * opnE(clamp((u - .45) / .55, 0, 1)), H[2]], k), fov: 40 }; } },
    { id: 12, min: 10500, lines: ["h1", "h2"], bl: .3, cam: u => { const k = opnE(u), f = O.expP || at(H, 150, 0, 8); return { p: opnLerp(at(f, 40, 16, 16), at(O.hp, 40, 9, 9), k), l: opnLerp([H[0], 16, H[2]], [O.hp[0], O.hp[1] + 11, O.hp[2]], k), fov: 42 - 4 * k }; } },
    { id: 13, min: 8800, lines: ["h3"], fx: [[1200, "swarm"]], bl: .12, shake: 1, cam: u => { const f = O.expP || at(H, 120, 0, 8), base = { p: opnLerp(at(f, 60, 44, 26), at(f, 80, 36, 36), opnE(clamp((u - .3) / .7, 0, 1))), l: [f[0], f[1] - 2, f[2]], fov: 48 };
      /* v1025 riding in with the swarm: behind one of them, the fleet ahead */ const h = O.rideH || (O.hv && (O.rideH = O.hv.slice().sort((a, b) => a.d - b.d)[3])); if (!h || !h.p || u > .42) return base; const m = opnE(clamp((u - .28) / .14, 0, 1)), hp = h.p, dx = f[0] - hp[0], dz = f[2] - hp[2], dl = Math.hypot(dx, dz) || 1, rp = [hp[0] - dx / dl * 14, hp[1] + 4, hp[2] - dz / dl * 14];
      return { p: opnLerp(rp, base.p, m), l: opnLerp(f, base.l, m), fov: 56 - 8 * m }; } },
    { id: 14, min: 3000, lines: ["p1", "p2"], pod: 1, bl: .3, cam: (u, e) => { const c = O.podC || O.expP || at(H, 120, 0, 8), a = e * .00005 + O.aH; return { p: [c[0] + Math.cos(a) * 52, c[1] + 18, c[2] + Math.sin(a) * 52], l: c, fov: 44 }; } },
    { id: 15, min: 9200, lines: ["r1", "r2"], fx: [[300, "whoosh"]], bl: .3, cam: (u, e) => { const c = O.podC || at(H, 120, 0, 8), hp = O.hlP || c; return { p: [hp[0] + 22, hp[1] + 12, hp[2] - 18], l: opnLerp(c, O.HP, opnE(clamp((u - .55) / .45, 0, 1)) * .4), fov: 46 }; } },
    { id: 16, min: 7000, dive: 1, fx: [[0, "whoosh"]], bl: .25, cam: u => { const k = opnE(u), HP = O.HP, R = O.HR, v0 = O.podC || at(H, 120, 0, 8), dir = [v0[0] - HP[0], v0[1] - HP[1], v0[2] - HP[2]], dl = Math.hypot(...dir) || 1, n = dir.map(x => x / dl);
      const dist = R * (4.2 - 3.25 * Math.pow(k, .8)); return { p: [HP[0] + n[0] * dist, HP[1] + n[1] * dist + R * .35 * (1 - k), HP[2] + n[2] * dist], l: [HP[0], HP[1] + R * .2 * (1 - k), HP[2]], fov: 44 + 8 * k }; } }
  ]; }

/* ---------- the film: start, the timeline, the camera (called from the map's frame), the end ---------- */
function opnPlay(o) { if (G.opn) return; o = o || {}; const O = G.opn = { o, sh: -1, T: performance.now(), t0: 0, gateOk: 0, ready: 0, lines: [], li: 0, built: 0, aH: .55, sw: 1 };
  try { closeSheet(); } catch (e) {} try { closeMenu(); } catch (e) {} try { voiceStop(); } catch (e) {} G.cineOn = 1; if (!o.replay) { S.cinSeen = 1; dirty(); }
  const w = opnDom(); $("#app").classList.add("cine", "opnon"); requestAnimationFrame(() => w.classList.add("on"));
  view = "galaxy"; try { render(); } catch (e) {} O.wait0 = performance.now();
  const go = () => { const O2 = G.opn; if (O2 !== O) return; if (!G3) { if (performance.now() - O.wait0 > 12000) return opnFail("the map did not build"); return setTimeout(go, 200); }
    if (!O.built) { try { O.built = 1; opnBuild(G3); O.fleetOf = null; O.shots = opnShots(O); O.ready = 1; } catch (e) { console.warn(e); return opnFail("the set pieces failed"); } }
    if (!O.gateOk) return setTimeout(go, 120); opnStartFilm(); };
  setTimeout(go, 60); }
function opnStartFilm() { const O = G.opn; if (!O || O.t0) return; O.t0 = performance.now(); try { AU.cduck = .0001; applyAudio(); } catch (e) {} opnAu(); opnLv("dg", .55, 2.5); $("#opn .opveil").classList.remove("on"); opnNext(); }
function opnFail(why) { const O = G.opn; try { crumb("opening fell back: " + why); } catch (e) {} opnTear(); G.opn = null; G.cineOn = 0; $("#app").classList.remove("cine", "opnon"); const w = $("#opn"); if (w) w.remove();
  view = "base"; try { render(); } catch (e) {} const o = O && O.o || {}; try { cinema((S.fst ? CIN_OPEN_FAST : CIN_OPEN).slice(), { gate: true }, () => { if (o.replay) proPlay(true); else if (o.done) o.done(); }); } catch (e) { if (o.done) o.done(); } }
function opnNext() { const O = G.opn; if (!O || !O.shots) return; if (O.sh >= 0 && O.shots[O.sh].dive) return; O.sh++; const s = O.shots[O.sh]; if (!s) return opnDive();
  if (O.o.replay && s.pick) { O.sh++; return opnEnterShot(O.shots[O.sh]); } opnEnterShot(s); }
function opnEnterShot(s) { const O = G.opn; O.s0 = performance.now(); O.u = 0; O.lines = (s.lines || []).map(k => OPN_L[k]); O.li = -1; O.lineT = 0; O.fxDone = {}; O.camFrom = O.camNow ? { p: O.camNow.p.slice(), l: O.camNow.l.slice(), fov: O.camNow.fov } : null;
  O.D = Math.max(s.min, O.lines.reduce((a, l) => a + l.length * 62 + 800, 0) + 600); opnShotIn(s); opnLineNext(); }
function opnLineNext() { const O = G.opn; O.li++; const l = O.lines[O.li]; if (!l) { opnSub(""); O.lineT = 0; return; } O.lineT = performance.now(); O.lineMin = l.length * 52 + 900; opnSub(l);
  try { document.documentElement.dataset.advMood = advMood(l); } catch (e) {} try { speak(l); } catch (e) {} }
function opnTalking() { const O = G.opn; if (!O.lineT) return false; const a = VOICE.au, el = performance.now() - O.lineT; if (el < O.lineMin) return true; if (el > O.lineMin * 2.6 + 3000) return false; return !!(a && !a.paused && !a.ended && (a.currentTime > 0 || el < 2500)); }
/* what each shot switches on as it starts */
function opnShotIn(s) { const O = G.opn, W = G3; if (!W) return; O.sw = s.id;
  if (s.id === 6) { if (O.cube) O.cube.visible = true; opnFx("pulse"); }
  if (s.id === 8) { O.duckT = performance.now(); opnPadTo([196, 246.94, 293.66, 392, 493.88]); }
  if (s.id === 12) { opnExpBuild(W); opnLv("pg", .6, 2); opnPadTo([220, 277.18, 329.63, 415.3, 554.37]); }
  if (s.id === 13) { O.hive.visible = true; O.hT0 = O.T; }
  if (s.id === 16) { opnLv("pg", .4, 2); } }
/* your fleet, in your House's colours, once you have a House */
function opnExpBuild(W) { const O = G.opn; if (O.expF) return; const fac = facOf(), L = [];
  L.push({ fac, k: "battleship", len: 11, o: [0, 0, 0], war: 1 }); for (let j = 0; j < 2; j++) L.push({ fac, k: "destroyer", len: 8, o: [(j ? 1 : -1) * 11, -1, -6], war: 1 });
  for (let j = 0; j < 5; j++) L.push({ fac, k: "corvette", len: 4.6, o: [(j - 2) * 6.5, 4 + (j % 2) * 2, 9], war: 1 });
  for (let j = 0; j < 2; j++) L.push({ fac, k: "ark", len: 9, o: [(j ? 1 : -1) * 9, -4, -18], ark: j });
  for (let j = 0; j < 3; j++) L.push({ fac, k: "hauler", len: 4.4, o: [(j - 1) * 7, -7, -28], hl: j });
  O.expF = O.mkFleet ? O.mkFleet(L) : null; }

function opnTick(W, t) { const O = G.opn; if (!O || !O.ready) return; const now = performance.now(), rdt = Math.min(80, now - (O.Tr || now)); O.Tr = now; const slow = O.slowT && now < O.slowT ? .25 + .75 * Math.pow(1 - (O.slowT - now) / 1400, 3) : 1, dt = rdt * slow; O.T = (O.T || now) + dt; /* v1025 the scene's clock can slow */ if (!O.t0 || !O.shots) { opnIdle(W, t); return; }
  const s = O.shots[O.sh]; if (!s) return; const e = now - O.s0;
  { const A = O.au; if (A) { const tg = A.musB * (AU.duck < 1 ? .4 : 1); if (A.musT !== tg) { A.musT = tg; try { A.mus.gain.setTargetAtTime(tg, A.c.currentTime, tg < A.musB ? .12 : .6); } catch (e) {} } } }
  /* the timeline: lines in order; the shot ends when its time is up and she has finished */
  if (O.lineT && !opnTalking()) opnLineNext(); else if (!O.lineT && O.li < O.lines.length - 1 && O.li >= 0) opnLineNext();
  for (const [at, k] of s.fx || []) if (e >= at && !O.fxDone[k + at]) { O.fxDone[k + at] = 1; opnFx(k); }
  if (s.pick && !O.wait && !O.picked && e > 1200 && !O.pickShown) { O.pickShown = 1; opnPick(); }
  if (s.pod && !O.wait && !O.podDone && !O.lineT && O.li >= O.lines.length - 1 && !O.podShown) { O.podShown = 1; opnPodAsk(); }
  const blocked = (s.pick && (!O.picked || now - O.pickT < 1900)) || (s.pod && !O.podDone) || O.lineT;
  O.u = Math.max(O.u || 0, Math.min(1, e / O.D)); if (!blocked && e >= O.D && !s.dive) opnNext();
  if (O.duckT) { const k = clamp((now - O.duckT) / 4000, 0, 1); try { AU.cduck = Math.max(.0001, k); applyAudio(); } catch (er) {} if (k >= 1) O.duckT = 0; }
  O.dt = dt; opnAnim(W, t, s, e); }
function opnIdle(W, t) { const O = G.opn; O.camNow = { p: [70, 470, 350], l: [0, -20, 0], fov: 40 }; }

/* the set pieces' own motion */
function opnAnim(W, t, s, e) { const O = G.opn, id = s.id, sec = (performance.now() - O.t0) / 1000, cp = W.camera.position;
  /* the spiral fades as the camera comes close; its stars shrink so they never blot */
  { const d = cp.length(), k = clamp((d - 90) / 700, 0, 1); O.spiral.material.opacity = .25 + .75 * k; O.spiral.material.size = clamp(d * .0048, .55, 9); O.bulge.material.opacity = .12 + .4 * k; O.armGlow.material.opacity = .32 * clamp((d - 260) / 600, 0, 1); }
  /* pyramids light in sequence through shot 4 and stay lit */
  { const k = id < 4 ? -1 : id === 4 ? O.u : 1; for (const p of O.pyr) { if (!p.on && k >= p.at) { p.on = 1; p.t0 = O.T; opnFx("py", O.pyr.indexOf(p)); } p.m.visible = p.gl.visible = p.th.visible = !!p.on; if (p.on) { const q = clamp((O.T - p.t0) / 900, 0, 1); p.m.material.emissiveIntensity = 2.2 * q * (.8 + .2 * Math.sin(sec * .8 + p.rr)); p.gl.material.opacity = .85 * q; p.th.material.opacity = .17 * q * (id >= 12 ? .45 : 1); } } }
  /* seals ignite one by one through shot 5 */
  if (id >= 5) { const k = id === 5 ? O.u : 1; O.seals.forEach((S2, i) => { if (!S2.on && k >= .1 + i * .16) { S2.on = 1; S2.t0 = O.T; opnFx("seal", i); } if (S2.on) { const q = clamp((O.T - S2.t0) / 700, 0, 1), fl = id === 10 ? (.55 + .45 * Math.abs(Math.sin(sec * 7 + i * 1.7))) : 1;
      S2.ring.material.opacity = .9 * q * fl; S2.rune.material.opacity = q * fl; S2.gl.material.opacity = .55 * q * fl; S2.ring.lookAt(cp); S2.rune.material.rotation = sec * .2 * (i % 2 ? 1 : -1); } });
    O.penta.material.opacity = O.seals.every(x => x.on) ? .35 : 0; }
  /* the Cube's count: it starts in shot 6 and jumps in shot 10 */
  if (id >= 6) { const n = id === 6 ? Math.floor(4 + O.u * 10) : id < 10 ? 14 : id === 10 ? Math.floor(14 + opnE(O.u) * 38) : 52; if (n !== O.cntN) opnFx("tick", n % 2); opnCount(O, n); O.cnt.material.opacity = id >= 6 && id <= 11 ? .85 : .5; O.cnt.material.rotation = -sec * .05; if (O.cube) O.cube.rotation.y = sec * .12; }
  /* the Wardens, glimpsed along the Rim */
  if (id === 7) { const k2 = clamp((O.u - .2) / .8, 0, 1); 
    O.eye.material.opacity = 0; O.wing.material.opacity = 0; O.jud.material.opacity = 0; O.eyeC.material.opacity = .85 * clamp(k2 * 4, 0, 1);
    O.star.material.opacity = clamp((k2 - .25) * 4, 0, 1) * (1 - clamp((k2 - .8) * 5, 0, 1)) * .8;
    const jo = clamp((k2 - .62) / .2, 0, 1); O.judB.material.opacity = .45 * jo;
    /* each Warden wakes as the camera reaches it: its light comes up, it turns to look at you */
    (O.wd || []).forEach((w, j) => { const a0 = [-.1, .22, .55][j], on = opnE(clamp((k2 - a0) / .12, 0, 1)); w.gp.visible = on > .01; w.back.intensity = 3.2 * on; w.key.intensity = (j === 1 ? 2.4 : 1.1) * on; if (!w.gp.visible) return; w.gp.lookAt(cp.x, w.p[1], cp.z); w.inner.rotation.y = Math.sin(sec * .25 + j) * .12; try { w.b.tick(performance.now()); } catch (e) {} if (!w.lyT || performance.now() - w.lyT > 500) { w.lyT = performance.now(); w.gp.traverse(o => o.layers.enable(OPN_LY)); } /* parts a model adds as it moves join the film's layer */ if (on > .5 && !w.act) { w.act = 1; try { w.b.act("roar"); } catch (e) {} opnFx("warden", j); } }); }
  else if (O.eyeC.material.opacity) { O.eye.material.opacity = O.eyeC.material.opacity = O.star.material.opacity = O.wing.material.opacity = 0; }
  if (id !== 7 && O.wd) for (const w of O.wd) { if (!w.gp.visible) continue; const f = Math.max(0, w.back.intensity - .08); w.back.intensity = f; w.key.intensity = f * .35; if (f <= 0 || id > 9) w.gp.visible = false; }
  if (id >= 8 && id <= 9 && O.judB.material.opacity) { O.judB.material.opacity = Math.max(0, O.judB.material.opacity - .015); }
  /* the Concord's lanes along the arm */
  { const on = id >= 7 && id <= 9; O.lanes.grp.visible = on; O.ruin.visible = on || id === 10; for (const a of O.arcs) a.visible = O.ruin.visible;
    if (on) { O.lanes.items.forEach(it => { if (!it) return; const lu = ((sec * (.012 + it.lane * .003) + it.j / 6 + it.lane * .13) % 1), p = opnCR(O.path8, lu), q = opnCR(O.path8, Math.min(1, lu + .01)), off = [(it.lane - 1) * 17, 5 + it.lane * 5 + Math.sin(it.j) * 2];
      it.pos.set(p[0] + off[0] * .7, p[1] + off[1], p[2] - off[0] * .7); it.dir.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(); }); O.flSync(O.lanes); } }
  /* the four Houses, waiting to be chosen */
  { const on = id >= 8 && id <= 10; O.houses.grp.visible = on; if (on) { const F = O.F9, toC = [-F[0], 0, -F[2]], dl = Math.hypot(toC[0], toC[2]), dir = [toC[0] / dl, 0, toC[2] / dl], sd = [-dir[2], 0, dir[0]];
    O.houses.items.forEach(it => { if (!it) return; const hx = (it.h % 2 ? 1 : -1) * 17, hz = (it.h < 2 ? 1 : -1) * 30, bob = Math.sin(sec * .8 + it.h * 1.3) * .8, adv = id === 10 ? opnE(O.u) * 90 : 0, pk = O.picked && O.pickF === OPN_FAC[it.h] ? 1 : 0;
      it.pos.set(F[0] + sd[0] * (hx + it.o[0]) + dir[0] * (hz + it.o[2] + adv), F[1] + it.o[1] + bob + pk * 2, F[2] + sd[2] * (hx + it.o[0]) + dir[2] * (hz + it.o[2] + adv)); it.dir.set(dir[0], 0, dir[2]); it.on = !(O.picked && !pk && id === 10 && O.u > .6) ? 1 : 0; }); O.flSync(O.houses); } }
  /* the Rim pyramid wakes: its seams brighten, its beam fires, she forms out of the light */
  { const H = O.H; if (id === 11) { const k = O.u; O.seam.material.opacity = .25 + .7 * k; O.apex.material.opacity = .3 + .7 * k; O.beam.material.opacity = .42 * opnE(clamp((k - .35) * 2.5, 0, 1)); if (!O.sigFx && k > .25) { O.sigFx = 1; opnFx("signal"); } }
    if (id >= 12) { O.beam.material.opacity = Math.max(.12, O.beam.material.opacity * .995); O.seam.material.opacity = .95; }
    if (id === 12) { const k = clamp((O.u - .18) / .3, 0, 1); O.holo.visible = k > 0; if (k > 0 && !O.holoFx) { O.holoFx = 1; opnFx("holo"); } O.holo.material.uniforms.uA.value = opnE(k); O.col.material.opacity = .22 * opnE(k); }
    if (O.holo.visible) { O.holo.material.uniforms.uT.value = sec; const h = O.holoH; O.holo.scale.set(h * (O.holoAsp || .6), h, 1); O.holo.position.set(O.hp[0], O.hp[1] + h * .5 - 2 + Math.sin(sec * 1.3) * .4, O.hp[2]); O.holo.quaternion.copy(W.camera.quaternion);
      if (id >= 13) { O.holo.material.uniforms.uA.value = Math.max(0, O.holo.material.uniforms.uA.value - .004); O.col.material.opacity *= .99; } } }
  /* your fleet: in from the dark to the pyramid; the ambush; the pods; the rescue; down to your world */
  if (O.expF) { const F = O.expF, H = O.H, din = O.din, sd = [-din[2], 0, din[0]], k12 = id === 12 ? opnE(O.u) : id > 12 ? 1 : 0, ctr = [H[0] + din[0] * (260 - 120 * k12), 8, H[2] + din[2] * (260 - 120 * k12)]; O.expP = ctr; O.expF.grp.visible = id >= 12;
    const out = [-din[0], 0, -din[2]];
    F.items.forEach((it, i) => { if (!it) return; const o = it.o; let p = [ctr[0] + sd[0] * o[0] + out[0] * o[2], ctr[1] + o[1], ctr[2] + sd[2] * o[0] + out[2] * o[2]], dir = out;
      if (id >= 13 && it.war && it.on) { const dieAt = 2200 + i * 1500; if (O.T - O.hT0 > dieAt) { it.on = 0; opnBoom(O, new TH.Vector3(...p), it.len * 2.2); opnFx("boom", .45); opnDebris(O, p, it.len); if (!O.slowDone) { O.slowDone = 1; O.slowT = performance.now() + 1400; } } }
      if (it.hl != null && id >= 15) { const k = opnE(clamp(e / 4200, 0, 1)), c = O.podC || ctr; p = opnLerp(p, [c[0] + (it.hl - 1) * 9, c[1] + 2, c[2] + 6], k); if (id === 16) p = opnLerp(p, O.HP, opnE(O.u) * .7); O.hlP = it.hl === 1 ? p : O.hlP; }
      if (it.ark != null && id === 16) p = opnLerp(p, O.HP, opnE(O.u) * .7);
      it.pos.set(p[0], p[1], p[2]); it.dir.set(dir[0], 0, dir[2]); }); O.flSync(F);
    /* the pods: thrown clear of the arks, adrift, then pulled aboard the haulers */
    if (id >= 13) { if (!O.podT0) O.podT0 = O.T + 2600; const pe = O.T - O.podT0, arkP = F.items.filter(x => x && x.ark != null).map(x => x.pos), M = O._PM || (O._PM = new TH.Matrix4()), pa = O.podG.geometry.attributes.position.array; let cx = 0, cy = 0, cz = 0, cn = 0;
      O.pod.visible = O.podG.visible = pe > 0; O.pv.forEach((pv, i) => { const a = arkP[pv.ark] || new TH.Vector3(...ctr), k = clamp((pe - pv.d) / 2400, 0, 1), dist = pv.sp * opnEo(k) + Math.max(0, pe - pv.d - 2400) * .0008 * pv.sp;
        let x = a.x + Math.cos(pv.a) * dist, y = a.y + pv.b * dist * .5, z = a.z + Math.sin(pv.a) * dist; if (pe < pv.d) { x = a.x; y = a.y; z = a.z; }
        if (id >= 15) { const hp = F.items.find(q => q && q.hl === pv.hl), gk = opnE(clamp((O.T - (O.s15 || O.T) - pv.got) / 1600, 0, 1)); if (hp) { x += (hp.pos.x - x) * gk; y += (hp.pos.y - y) * gk; z += (hp.pos.z - z) * gk; } pv.gone = gk >= .99; }
        const sc = pv.gone || pe < pv.d ? .0001 : .78, Qp = O._PQ || (O._PQ = new TH.Quaternion()), Qr = O._PR || (O._PR = new TH.Quaternion()), Mp = O._PMq || (O._PMq = new TH.Matrix4()), Dv = O._PD || (O._PD = new TH.Vector3()), Zv = O._PZ || (O._PZ = new TH.Vector3()), Uv = O._PU || (O._PU = new TH.Vector3(0, 1, 0)), Sv = O._PS || (O._PS = new TH.Vector3());
        Dv.set(Math.cos(pv.a), pv.b * .5, Math.sin(pv.a)).normalize(); Mp.lookAt(Dv, Zv, Uv); Qp.setFromRotationMatrix(Mp); Qr.setFromAxisAngle(O._PZa || (O._PZa = new TH.Vector3(0, 0, 1)), (pv.a * 7 + O.T * .00025 * (i % 2 ? 1 : -1)) % TAU); Qp.multiply(Qr); M.compose(Sv.set(x, y, z), Qp, (O._PSc || (O._PSc = new TH.Vector3())).setScalar(sc)); O.pod.setMatrixAt(i, M); pa[i * 3] = x; pa[i * 3 + 1] = y; pa[i * 3 + 2] = pv.gone ? 1e5 : z; if (!pv.gone) { cx += x; cy += y; cz += z; cn++; } });
      O.pod.instanceMatrix.needsUpdate = true; O.podG.geometry.attributes.position.needsUpdate = true; if (cn) O.podC = [cx / cn, cy / cn, cz / cn]; }
    if (id === 15 && !O.s15) O.s15 = O.T; }
  /* the swarm: streaming in from the dark beyond the Rim, then circling whatever it hunts */
  if (O.hive.visible) { const he = O.T - O.hT0, M = O._HM || (O._HM = new TH.Matrix4()), Q = O._HQ || (O._HQ = new TH.Quaternion()), Mq = O._HMq || (O._HMq = new TH.Matrix4()), up = O._up, z0 = O._z0, V1 = O._HV || (O._HV = new TH.Vector3()), V2 = O._HV2 || (O._HV2 = new TH.Vector3()), Sv = O._HS || (O._HS = new TH.Vector3());
    const H = O.H, din = O.din, sd = [-din[2], 0, din[0]], c = id >= 14 && O.podC ? O.podC : (O.expP || H), leave = id === 16 ? opnE(O.u) : 0;
    O.hv.forEach((h, i) => { const src = [H[0] - din[0] * 120 + sd[0] * h.side * (80 + h.src * 160), 30 + h.hy * 2, H[2] - din[2] * 120 + sd[2] * h.side * (80 + h.src * 160)], k = opnE(clamp((he - h.d) / 2600, 0, 1)), a = h.ph + he * .0006 * h.w;
      const orb = [c[0] + Math.cos(a) * h.rad, c[1] + h.hy + Math.sin(he * .001 + h.ph) * 3, c[2] + Math.sin(a) * h.rad]; let p = opnLerp(src, orb, k); if (leave) p = opnLerp(p, src, leave);
      const prev = h.p || p; V1.set(p[0], p[1], p[2]); V2.set(p[0] - prev[0], p[1] - prev[1], p[2] - prev[2]); if (V2.lengthSq() < 1e-6) V2.set(Math.cos(a + 1.57), 0, Math.sin(a + 1.57)); h.p = p;
      Mq.lookAt(V2.normalize(), z0, up); Q.setFromRotationMatrix(Mq); Sv.setScalar(he < h.d || h.dead ? .0001 : h.s); M.compose(V1, Q, Sv); O.hive.setMatrixAt(i, M); }); O.hive.instanceMatrix.needsUpdate = true; }
  /* v1025 the fight: the swarm fires on the arks, the warships and (once they are out) the pods; the warships fire back, and their
     point defence cuts down bolts aimed at the pods. A third of the swarm can be shot down; the rest keep circling */
  if (id >= 13 && id <= 15 && O.expF && O.bolt && O.hive.visible) { const F = O.expF, he = O.T - O.hT0, ships = F.items.filter(x => x && x.on), war0 = ships.filter(x => x.war), war = war0.length ? war0 : ships, arks = ships.filter(x => x.ark != null), live = O.hv.filter(h => h.p && !h.dead && he > h.d + 1600), dead = O.hv.length - O.hv.filter(h => !h.dead).length, pa = O.podG && O.podG.geometry.attributes.position.array;
    const rate = id === 15 ? .55 : 1;
    for (let vq = 0, vn = O.T > (O.nxH || 0) && live.length && ships.length ? 2 + (Math.random() * 2 | 0) : 0; vq < vn; vq++) { O.nxH = O.T + (90 + Math.random() * 150) / rate; const h = live[Math.random() * live.length | 0]; let tp = null, pod = 0, ark = null;
      if (id >= 14 && pa && Math.random() < .55) { const j = Math.random() * O.pv.length | 0; if (!O.pv[j].gone && pa[j * 3 + 2] < 1e4) { tp = [pa[j * 3], pa[j * 3 + 1], pa[j * 3 + 2]]; pod = 1; } }
      if (!tp) { const s2 = (Math.random() < .6 && arks.length ? arks : ships)[Math.random() * (Math.random() < .6 && arks.length ? arks.length : ships.length) | 0] || ships[0]; tp = s2.pos; ark = s2.ark != null ? s2 : null; }
      const x = opnShoot(O, h.p, tp, 0x9dff4a, 150, { ark, pod, mz: 1.6 }); if (x && O.T > (O.zH || 0)) { O.zH = O.T + 260; opnFx("hzap", .07); }
      /* point defence: a warship close by cuts the bolt down halfway */
      if (x && pod && war.length && Math.random() < .7) { const s3 = war[Math.random() * war.length | 0], m = x.a.clone().lerp(x.b, .5); x.cut = .5; const y = opnShoot(O, s3.pos, m, 0x8fdcff, 300, { mz: 1.8 }); if (y) { y.d = x.d * .5; y.icp = 1; } } }
    for (let vq = 0, vn = O.T > (O.nxF || 0) && war.length && live.length ? 1 + (Math.random() * 2 | 0) : 0; vq < vn; vq++) { O.nxF = O.T + (70 + Math.random() * 110) / rate; const s2 = war[Math.random() * war.length | 0]; let h = live[Math.random() * live.length | 0];
      if (id >= 14 && O.podC) { for (let q = 0; q < 4; q++) { const h2 = live[Math.random() * live.length | 0], c = O.podC; if (Math.hypot(h2.p[0] - c[0], h2.p[2] - c[2]) < Math.hypot(h.p[0] - c[0], h.p[2] - c[2])) h = h2; } }
      const x = opnShoot(O, s2.pos, h.p, Math.random() < .5 ? 0x7fd8ff : 0xffd27a, 280, { h: dead < O.hv.length * .34 ? h : null, mz: 2.6 }); if (x && O.T > (O.zF || 0)) { O.zF = O.T + 180; opnFx("zap", .06); } } }
  if (O.bolts) for (const B of O.bolts) { const M = O._BM || (O._BM = new TH.Matrix4()), Mq = O._BMq || (O._BMq = new TH.Matrix4()), Q = O._BQ || (O._BQ = new TH.Quaternion()), V = O._BV || (O._BV = new TH.Vector3()), Sv = O._BS || (O._BS = new TH.Vector3()), up = O._up || new TH.Vector3(0, 1, 0); let dirty = 0;
    B.L.forEach((x, i) => { if (!x.on) { if (x.was) { x.was = 0; M.makeScale(.0001, .0001, .0001); B.m.setMatrixAt(i, M); dirty = 1; } return; } x.was = 1; dirty = 1; const k = (O.T - x.t0) / x.d;
      if (k >= x.cut || id > 15) { x.on = 0; M.makeScale(.0001, .0001, .0001); B.m.setMatrixAt(i, M); if (id > 15) return; V.copy(x.a).lerp(x.b, Math.min(1, x.cut));
        if (x.cut < 1 || x.icp) { opnFlash(O, V, 5, 0xfff0c0); if (O.T > (O.zK || 0)) { O.zK = O.T + 200; opnFx("flak", .1); } }
        else { opnFlash(O, V, x.h ? 4 : 3, x.h ? 0xffe0a0 : 0xd8ffc0); if (x.h && !x.h.dead && Math.random() < .4) { x.h.dead = 1; opnBoom(O, new TH.Vector3(...x.h.p), 6); if (O.T > (O.zB || 0)) { O.zB = O.T + 300; opnFx("boom", .14); } } if (x.ark) { O.shd.visible = true; O.shd.position.copy(x.ark.pos); O.shd.t0 = O.T; O.shd.sz = (x.ark.len || 10) * 2.6; } }
        return; }
      V.copy(x.a).lerp(x.b, k); Mq.lookAt(x.b, x.a, up); Q.setFromRotationMatrix(Mq); Sv.set(1, 1, x.len); M.compose(V, Q, Sv); B.m.setMatrixAt(i, M); });
    if (dirty) B.m.instanceMatrix.needsUpdate = true; }
  if (O.fl) { for (const f of O.fl) { if (!f.s.visible) continue; const k = (O.T - f.t0) / 260; if (k >= 1) { f.s.visible = false; continue; } f.s.material.opacity = 1 - k; f.s.scale.setScalar(f.sz * (.6 + k * 1.2)); }
    if (O.shd.visible) { const k = (O.T - O.shd.t0) / 500; if (k >= 1) O.shd.visible = false; else { O.shd.material.opacity = .55 * (1 - k); O.shd.scale.setScalar(O.shd.sz * (1 + k * .15)); } } }
  if (O.deb) { const D = O.deb, M = O._DM || (O._DM = new TH.Matrix4()), Q = O._DQ || (O._DQ = new TH.Quaternion()), Sv = O._DS || (O._DS = new TH.Vector3()); let any = 0;
    D.L.forEach((x, i) => { if (!x.on) return; any = 1; const age = O.T - x.t0; if (age > 4200 || id > 15) { x.on = 0; M.makeScale(.0001, .0001, .0001); D.m.setMatrixAt(i, M); return; } x.p.addScaledVector(x.v, O.dt || 16); Q.setFromAxisAngle(x.ax, age * x.w); Sv.setScalar(x.s); M.compose(x.p, Q, Sv); D.m.setMatrixAt(i, M);
      if (O.T - x.tr > 160 && age < 2600) { x.tr = O.T; opnFlash(O, x.p, 1.6 + Math.random(), 0xff9a50); } }); if (any) D.m.instanceMatrix.needsUpdate = true; }
  /* Vael'Khor over the swarm while it turns on the fleet */
  if (O.vk) { const on = id === 13 ? Math.sin(clamp((O.u - .3) / .6, 0, 1) * Math.PI) : 0; O.vk.visible = on > .01; if (O.vk.visible) { const H = O.H, din = O.din, c = O.expP || H; O.vk.position.set(c[0] - din[0] * 150, c[1] + 70, c[2] - din[2] * 150); O.vk.scale.set(260, 260, 1); O.vk.material.opacity = .32 * on; } }
  /* explosions */
  for (const x of O.ex) { if (!x.s.visible) continue; const k = (O.T - x.t0) / 900; if (k >= 1) { x.s.visible = false; continue; } x.s.material.opacity = (1 - k) * (k < .1 ? k * 10 : 1); x.s.scale.setScalar(x.sz * (.4 + 1.4 * opnEo(k))); }
  /* your world turns */
  O.planet.visible = O.cloud.visible = O.atm.visible = id >= 11; O.planet.rotation.y = sec * .02; O.cloud.rotation.y = sec * .027;
  /* the binary suns step aside for the Rim glide (the glimpses have their own star) */
  { const off = true; if (O.binOff !== off) { O.binOff = off; for (const b of W.binaries || []) b.grp.traverse(q => O.binOff ? q.layers.disable(OPN_LY) : q.layers.enable(OPN_LY)); } } }

/* the camera: called from the map's frame, after the map has placed its own camera */
function opnCam(W, t) { const O = G.opn; if (!O || !O.ready || !O.g) return; try { opnTick(W, t); } catch (e) { console.warn(e); } const s = O.shots && O.shots[O.sh];
  let P = s ? s.cam(O.u || 0, performance.now() - O.s0) : (O.camNow || { p: [70, 470, 350], l: [0, -20, 0], fov: 40 });
  if (s && O.camFrom && s.bl) { const k = opnE(clamp((O.u || 0) / s.bl, 0, 1)); if (k < 1) P = { p: opnLerp(O.camFrom.p, P.p, k), l: opnLerp(O.camFrom.l, P.l, k), fov: O.camFrom.fov + (P.fov - O.camFrom.fov) * k, roll: (P.roll || 0) * k }; }
  O.camNow = P; if (s && s.id === 6) O.p6 = P.p;
  let px = P.p[0], py = P.p[1], pz = P.p[2]; if (s && s.shake && !reduced) { const a = Math.min(1, (performance.now() - O.s0) / 1500) * 1.1, tt = performance.now() * .001; px += (Math.sin(tt * 13.1) + Math.sin(tt * 7.3)) * a * .5; py += Math.sin(tt * 11.7) * a * .5; pz += Math.cos(tt * 9.4) * a * .5; }
  if (O.kick && !reduced) { const kk = 1 - (performance.now() - O.kick) / 700; if (kk > 0) { const tt = performance.now() * .001, am = kk * kk * 1.4; px += Math.sin(tt * 41) * am; py += Math.sin(tt * 37 + 1) * am; pz += Math.cos(tt * 43) * am; } } /* v1025 a hit shakes the camera */
  W.camera.position.set(px, py, pz); const r = P.roll || 0; W.camera.up.set(Math.sin(r), Math.cos(r), 0); W.camera.lookAt(P.l[0], P.l[1], P.l[2]); W.camera.up.set(0, 1, 0);
  if (Math.abs(W.camera.fov - P.fov) > .01) { W.camera.fov = P.fov; W.camera.updateProjectionMatrix(); }
  if (s && s.dive && O.u > .62 && !O.diveGo) { O.diveGo = 1; opnDive(); } }

/* the House pick: four fleets, four buttons */
function opnPick() { const O = G.opn; opnChoice("fac", OPN_FAC.map(f => [FACTIONS[f].n, f, { terran: "Survival through strength", solar: "Master the Architects' machines", nyx: "Study the dark", verdant: "Guard the guardians" }[f], FACTIONS[f].acc]), f => {
  O.picked = 1; O.pickF = f; O.pickT = performance.now(); if (!O.o.replay) { S.faction = f; dirty(); try { store.lastPlayer = ""; syncPlayer(); } catch (e) {} if (C3) C3.fac = null; } try { SFX.rune({ terran: "water", solar: "fire", nyx: "spirit", verdant: "earth" }[f], true); } catch (e) {} try { navigator.vibrate && navigator.vibrate([20, 40, 30]); } catch (e) {}
  opnSub(`You lead the ${FACTIONS[f].n}.`); O.subClr = performance.now() + 1800; }); $("#opn .opsub").innerHTML = `<p class="ask">Choose your House</p>`; }
/* the pods: go back, or jump (she asks once more, as in the prologue) */
function opnPodAsk(again) { const O = G.opn; opnChoice("pod", again ? [["Go back for the pods", "back"]] : [["Go back for the pods", "back"], ["Jump to safety", "jump"]], v => {
  if (v === "jump" && !O.jumped) { O.jumped = 1; O.lines = [OPN_L.j1, OPN_L.j2]; O.li = -1; opnLineNext(); O.podShown = 0; O.again = 1; return; }
  O.podDone = 1; opnFx("whoosh"); if (!O.o.replay) { S.proPod = "back"; dirty(); } });
  if (O.again) { const el = $("#opn .opch"); el.innerHTML = `<button class="opbt" data-op="pod" data-v="back"><b>Go back for the pods</b></button>`; } }

/* ---------- the dive: clouds close over the screen, the base is built underneath, the clouds part over it ---------- */
function opnClouds(k, grow) { const cv = $("#opn .opcl"); if (!cv) return; const w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight, dpr = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const x = cv.getContext("2d"), O = G.opn || {}; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); if (k <= .001) return; const P = O.puffs || (O.puffs = Array.from({ length: 46 }, (_, i) => ({ a: Math.random() * TAU, d: Math.random(), z: Math.random(), s: .5 + Math.random() * .8 })));
  x.fillStyle = `rgba(214,228,246,${Math.min(1, k * k * 1.1)})`; x.fillRect(0, 0, w, h);
  for (const p of P) { p.z += grow; if (p.z > 1) { p.z -= 1; p.a = Math.random() * TAU; p.d = Math.random(); } if (p.z < 0) p.z += 1; const zz = p.z, R = Math.max(w, h) * (.12 + zz * zz * 1.6) * p.s, rr = (p.d * .5 + zz * zz * .9) * Math.max(w, h) * .62, cx = w / 2 + Math.cos(p.a) * rr, cy = h * .5 + Math.sin(p.a) * rr * .8;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, R), al = Math.min(1, k * 1.4) * Math.sin(zz * Math.PI) * .9; g.addColorStop(0, `rgba(250,252,255,${al})`); g.addColorStop(.55, `rgba(222,234,250,${al * .6})`); g.addColorStop(1, "rgba(200,220,245,0)"); x.fillStyle = g; x.fillRect(cx - R, cy - R, R * 2, R * 2); } }
function opnDive() { const O = G.opn; if (!O || O.dv) return; O.dv = { t0: performance.now(), ph: 0 }; opnFx("whoosh"); opnSub(""); const loop = () => { const O2 = G.opn; if (O2 !== O) return; const D = O.dv, now = performance.now(), e = now - D.t0;
    if (D.ph === 0) { const k = clamp(e / 1300, 0, 1); opnClouds(k, .006); if (k >= 1) { D.ph = 1; D.t1 = now; opnToBase(); } }
    else if (D.ph === 1) { opnClouds(1, .004); if ((C3 && C3.size && C3.size[0] > 0 && now - D.t1 > (IOS ? 1300 : 700)) || now - D.t1 > 7000) { D.ph = 2; D.t2 = now; G.opnDive = { t0: now, len: 3400 }; $("#opn .optitle").classList.add("on"); } }
    else if (D.ph === 2) { const k = clamp((now - D.t2) / 1700, 0, 1); opnClouds(1 - opnE(k), -.008); if (now - D.t2 > 3500) { D.ph = 3; opnClouds(0, 0); return opnLand(); } }
    requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
/* under the clouds: the map goes, the base comes */
function opnToBase() { const O = G.opn; opnTear(); $("#app").classList.add("opndive"); view = "base"; try { render(); } catch (e) {} try { worldDrop("gal", "opening"); } catch (e) {} }
/* the base's camera during the dive: a perspective camera falling onto the base that narrows its lens until it draws exactly the base's own view */
function opnBaseCam(W) { const D = G.opnDive; if (!D) return; const k = clamp((performance.now() - D.t0) / D.len, 0, 1); const F = W.scene.fog; if (F && !D.fog) D.fog = [F.near, F.far]; if (k >= 1) { G.opnDive = null; if (F && D.fog) { F.near = D.fog[0]; F.far = D.fog[1]; } W.cam.updateProjectionMatrix(); return; }
  const e = opnE(k), cam = W.cam, w = W.size[0] || 1, h = W.size[1] || 1, vh = W.vh * (1 + 2.2 * (1 - e)), fov = (46 + (1.2 - 46) * Math.pow(e, .55)) * Math.PI / 180, d0 = [.16, 1, .16], d1 = [30, 32, 30], dk = Math.pow(e, .7), dir = opnLerp(d0, d1, dk), dl = Math.hypot(...dir), dist = vh / 2 / Math.tan(fov / 2);
  cam.position.set(W.v.tx + dir[0] / dl * dist, dir[1] / dl * dist, W.v.tz + dir[2] / dl * dist); cam.lookAt(W.v.tx, 0, W.v.tz); if (F && D.fog) { const x = Math.max(0, dist - 53); F.near = D.fog[0] + x; F.far = D.fog[1] + x; } const near = Math.max(.5, dist * .05), top = near * Math.tan(fov / 2), right = top * w / h;
  cam.projectionMatrix.makePerspective(-right, right, top, -top, near, dist + 600); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); }
function opnFogBack() { const D = G.opnDive, F = C3 && C3.scene && C3.scene.fog; if (D && D.fog && F) { F.near = D.fog[0]; F.far = D.fog[1]; } }
/* landed: the title fades, the interface fades in, she speaks, Fleet Command's supplies arrive */
function opnLand() { const O = G.opn; const w = $("#opn"); if (w) { w.classList.add("bye"); setTimeout(() => { try { w.remove(); } catch (e) {} }, 1200); } $("#app").classList.remove("cine", "opnon", "opndive"); opnFogBack(); G.opnDive = null;
  try { AU.cduck = null; applyAudio(); } catch (e) {} opnAuStop(); G.opn = null; G.cineOn = 0; const o = O.o || {};
  if (o.replay) { setTimeout(() => { try { flushSay(); } catch (e) {} }, 600); return; }
  opnFinish(); }
function opnFinish() { if (!S.faction) { S.faction = "terran"; try { syncPlayer(); } catch (e) {} if (C3) C3.fac = null; }
  S.intro = true; S.proDone = 1; if (!S.proWin) { S.proWin = 1; S.fsLore = 1; grantRw({ m: 3000, c: 2000, g: 800, shards: 5 }, "The first defence"); try { fsSkipNames(); } catch (e) {} dirty();
    celebrate({ k: "firstwin", kick: "You made it", t: "This World Is Ours", art: "adv", s: "Four hundred colonists, safe on a new world. Time to build them a home.", say: OPN_L.e1, rw: "3,000 metal, 2,000 crystal, 800 gas and ◆5. Already in your stores.", go: "Let's build" }); }
  dirty(); try { saveSoon(); } catch (e) {} setTimeout(() => { try { flushSay(); } catch (e) {} try { render(true); } catch (e) {} }, 900); }
/* Skip: straight to the base; the House picker if no House yet */
function opnSkip() { const O = G.opn; if (!O) return; try { voiceStop(); } catch (e) {} const w = $("#opn"); if (w) w.classList.add("skip"); opnSub("");
  setTimeout(() => { opnTear(); try { worldDrop("gal", "opening skipped"); } catch (e) {} view = "base"; try { render(); } catch (e) {} try { AU.cduck = null; applyAudio(); } catch (e) {} opnAuStop(); G.opn = null; G.cineOn = 0; G.opnDive = null;
    $("#app").classList.remove("cine", "opnon", "opndive"); if (w) { w.classList.add("bye"); setTimeout(() => { try { w.remove(); } catch (e) {} }, 900); }
    if (O.o.replay) return; if (!S.faction) { S.intro = true; openSheet({ type: "faction" }); const iv = setInterval(() => { if (S.faction || !(sheet && sheet.type === "faction")) { clearInterval(iv); opnFinish(); } }, 400); } else opnFinish(); }, 450); }
/* take the film's pieces back out of the map */
function opnTear() { const O = G.opn, W = G3; if (!O) return; for (const q of O.unLy || []) try { q.layers.enable(OPN_LY); } catch (e) {} O.unLy = null; if (W && O.g) { try { W.scene.remove(O.g); O.g.traverse(o => { if (o.geometry && !(o.isMesh && O.cube && isChildOf(o, O.cube))) try { o.geometry.dispose(); } catch (e) {} }); } catch (e) {} if (O.camMask != null) W.camera.layers.mask = O.camMask; if (O.fov0) { W.camera.fov = O.fov0; W.camera.updateProjectionMatrix(); } W.camera.up.set(0, 1, 0); } O.g = null; }
function isChildOf(o, p) { for (let q = o; q; q = q.parent) if (q === p) return true; return false; }
function opnAuStop() { const O = G.opn; const A = O && O.au; if (!A) return; try { const t = A.c.currentTime; A.mus.gain.setTargetAtTime(0, t, .6); A.fx.gain.setTargetAtTime(0, t, 1.5); setTimeout(() => { for (const o of A.osc) try { o.stop(); } catch (e) {} try { A.mus.disconnect(); A.fx.disconnect(); } catch (e) {} }, 5000); } catch (e) {} O.au = null; }

/* the way in: a brand-new commander's first launch, and the Briefing's replay */
{ const cin0 = cinOpen; cinOpen = function (done) { if (opnCan() && !(S && S.faction)) return opnPlay({ done }); return cin0(done); }; }
ACT.replayIntro = () => { closeSheet(); closeMenu(); if (opnCan()) opnPlay({ replay: 1 }); else cinOpen(() => proPlay(true)); };
