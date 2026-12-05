/* ---------- v1025 THE LIVING CHRONICLE: one engine for every season (owner brief "The Living Chronicle", wip preview of Season 1)
   CHR[cycle] holds a season's config: its identity, its opening film, its Watch film over the live finale, its shared goal and the
   Wednesday aftershock. The director (chrDirTick) decides what plays; every finale stage comes from the server clock (finNow(now()))
   so all commanders see the same moment. Films run on the real galaxy map: the opening on its own render layer (like the new-player
   opening), Watch over the map itself. Narration uses only lines that are already voiced. ---------- */
const CHR = {}, CHR_LY = 6;
const chrE = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (u * 6 - 15) + 10);
const chrP = (r, y, a) => [Math.cos(a) * r, y, Math.sin(a) * r];
function chrTier() { return (typeof MEMT !== "undefined" && MEMT >= 2) || WEAK ? 2 : MOBILE ? 1 : 0; }
/* ---------- the overlay: letterbox, a stage band, subtitles, the title card, the shared goal, skip ---------- */
function chrDom() { let w = $("#chr"); if (w) return w; w = document.createElement("div"); w.id = "chr";
  w.innerHTML = `<div class="chbar t"></div><div class="chbar b"></div><div class="chvig"></div><div class="chveil"></div><div class="chband"></div><div class="chtitle"><small></small><h2></h2><p></p></div><div class="chsub"></div><div class="chgoal"></div><button class="chskip" data-ch="skip">Skip ›</button>`;
  ($("#app") || document.body).appendChild(w);
  w.addEventListener("click", e => { const b = e.target.closest("[data-ch]"); if (!b) return; e.stopPropagation(); const k = b.dataset.ch; if (k === "skip") chrStop(true); else if (k === "goal") chrGoalAdd(); });
  return w; }
function chrSub(line) { const el = $("#chr .chsub"); if (el) el.innerHTML = line ? `<p>${esc(line)}</p>` : ""; }
function chrTitle(sm, h, p) { const el = $("#chr .chtitle"); if (!el) return; el.querySelector("small").textContent = sm || ""; el.querySelector("h2").textContent = h || ""; el.querySelector("p").textContent = p || ""; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); }
function chrBand(h) { const el = $("#chr .chband"); if (el) el.innerHTML = h || ""; }
/* ---------- music made in code: a drone and a pad in the season's key, an effects bus; it dips under the Advisor ---------- */
function chrAu(pal) { try { audioStart(); } catch (e) {} const c = AU && AU.ctx; if (!c || !AU.master) return null; const t = c.currentTime;
  const mus = c.createGain(), fx = c.createGain(), base = AU.musicOn && !AU.muted ? .28 : 0; mus.gain.value = 0; mus.gain.setTargetAtTime(base, t, 1.2); fx.gain.value = AU.sfxOn && !AU.muted ? .6 : 0; mus.connect(AU.master); fx.connect(AU.master);
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 380; lp.Q.value = .7; const dg = c.createGain(); dg.gain.value = .5; lp.connect(dg); dg.connect(mus);
  const osc = []; for (const [f, ty, g] of [[pal.root, "sawtooth", .16], [pal.root * 1.004, "sawtooth", .16], [pal.root / 2, "sine", .5]]) { const o = c.createOscillator(), gg = c.createGain(); o.type = ty; o.frequency.value = f; gg.gain.value = g; o.connect(gg); gg.connect(lp); o.start(); osc.push(o); }
  const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .07; lg.gain.value = 160; lfo.connect(lg); lg.connect(lp.frequency); lfo.start(); osc.push(lfo);
  const pg = c.createGain(); pg.gain.value = 0; const plp = c.createBiquadFilter(); plp.type = "lowpass"; plp.frequency.value = 1400; pg.connect(plp); plp.connect(mus);
  const pad = pal.pad.map(f => { const o = c.createOscillator(); o.type = "triangle"; o.frequency.value = f; const g = c.createGain(); g.gain.value = .05; o.connect(g); g.connect(pg); o.start(); osc.push(o); return o; });
  return { c, mus, fx, pg, pad, osc, base, padTo(fr, v) { const t2 = c.currentTime; fr.forEach((f, i) => { if (pad[i]) pad[i].frequency.setTargetAtTime(f, t2, .8); }); if (v != null) pg.gain.setTargetAtTime(v, t2, 1.5); }, padOn(v) { pg.gain.setTargetAtTime(v, c.currentTime, 2); } }; }
function chrFx(A, kind) { if (!A) return; const c = A.c, t = c.currentTime, nb = (dur, f0, f1, q, v) => { const n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = c.createBufferSource(); s.buffer = b; const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur); bp.Q.value = q; const g = c.createGain(); g.gain.value = v; s.connect(bp); bp.connect(g); g.connect(A.fx); s.start(t); };
  const tone = (f0, f1, dur, v, ty) => { const o = c.createOscillator(), g = c.createGain(); o.type = ty || "sine"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(A.fx); o.start(t); o.stop(t + dur + .05); };
  if (kind === "crack") { nb(.6, 3000, 600, 1.2, .9); tone(70, 38, 1.4, .8); } else if (kind === "rumble") { nb(3.5, 120, 60, .6, 1.4); tone(42, 30, 3.5, .5); } else if (kind === "boom") { tone(60, 24, 3, 1); nb(2.2, 400, 80, .7, .9); }
  else if (kind === "rise") { nb(3, 200, 2400, 2, .5); } else if (kind === "chime") { tone(880, 870, 2.6, .18, "triangle"); tone(1320, 1310, 2.4, .12, "triangle"); } else if (kind === "pulse") { tone(110, 55, 1.6, .7); } }
function chrAuStop(A) { if (!A) return; try { const t = A.c.currentTime; A.mus.gain.setTargetAtTime(0, t, .6); A.fx.gain.setTargetAtTime(0, t + .4, .6); setTimeout(() => { try { A.osc.forEach(o => o.stop()); A.mus.disconnect(); A.fx.disconnect(); } catch (e) {} }, 3500); } catch (e) {} }
/* ---------- the runner: a film is a list of shots; each shot holds the camera for its time and its lines (voiced), whichever is longer ---------- */
function chrPlay(F, opt) { if (G.chr || G.opn) return; opt = opt || {}; if (!TH || G3fail) { if (opt.done) opt.done(); return; }
  const O = G.chr = { F, opt, sh: -1, T: performance.now(), lines: [], li: -1, built: 0, mode: F.watch ? "watch" : "film" };
  try { closeSheet(); } catch (e) {} try { cineEnd(); } catch (e) {} if (view !== "galaxy") { view = "galaxy"; try { render(); } catch (e) {} } G.cineOn = 1;
  const w = chrDom(); w.className = "on " + (F.cls || ""); w.style.setProperty("--chc", F.col || "#ffb070"); $("#app").classList.add("opnon"); chrSub(""); chrBand(""); $("#chr .chgoal").innerHTML = "";
  O.au = chrAu(F.pal || { root: 55, pad: [220, 261.6, 329.6] }); const go = n => { if (G.chr !== O) return; const W = G3; if (!W || !W.scene) { if (n < 120) return setTimeout(() => go(n + 1), 100); return chrStop(false); }
    O.W = W; O.tier = chrTier(); try { if (F.build) F.build(W, O); } catch (e) { console.warn(e); } if (F.iso && O.g) { O.g.traverse(o => o.layers.enable(CHR_LY)); const keep = [W.scene.userData.sky, ...(W.scene.userData.neb || []), W.bhDisk, W.bhLens, ...(W.bhJets || [])].filter(Boolean); O.keep = keep; for (const o of keep) o.traverse(q => q.layers.enable(CHR_LY)); for (const o of W.scene.children) if (o.isLight) o.layers.enable(CHR_LY); O.mask0 = W.camera.layers.mask; W.camera.layers.set(CHR_LY); }
    O.fov0 = W.camera.fov; O.built = 1; O.t0 = performance.now(); if (!F.watch) chrNext(); };
  setTimeout(() => go(0), 60); return O; }
function chrNext() { const O = G.chr; if (!O) return; O.sh++; const s = O.F.shots[O.sh]; if (!s) return chrStop(false, true); O.s0 = performance.now(); O.u = 0; O.camFrom = O.camNow ? { p: O.camNow.p.slice(), l: O.camNow.l.slice(), fov: O.camNow.fov } : null;
  O.lines = (typeof s.lines === "function" ? s.lines() : s.lines || []).slice(); O.li = -1; O.lineT = 0; O.D = Math.max(s.min || 6000, O.lines.reduce((a, l) => a + l.length * 62 + 900, 0) + 800); O.fxDone = {}; try { if (s.enter) s.enter(O, O.W); } catch (e) { console.warn(e); } chrLine(); }
function chrLine() { const O = G.chr; O.li++; const l = O.lines[O.li]; if (!l) { if (O.li > 0) setTimeout(() => { if (G.chr === O && !O.lineT) chrSub(""); }, 1200); O.lineT = 0; return; } O.lineT = performance.now(); O.lineMin = l.length * 52 + 900; chrSub(l);
  try { document.documentElement.dataset.advMood = advMood(l); } catch (e) {} if (O.mute !== l) try { speak(l); } catch (e) {} }
function chrTalking() { const O = G.chr; if (!O.lineT) return false; const a = VOICE.au, el = performance.now() - O.lineT; if (el < O.lineMin) return true; if (el > O.lineMin * 2.6 + 3000) return false; return !!(a && !a.paused && !a.ended && (a.currentTime > 0 || el < 2500)); }
/* the camera, every map frame (after the map has set its own): the film owns it while it plays */
function chrCam(W, t) { const O = G.chr; if (!O || !O.built) return; const now0 = performance.now(), F = O.F;
  try { if (O.au) { const tg = O.au.base * (AU.duck < 1 ? .4 : 1); if (O.au.musT !== tg) { O.au.musT = tg; O.au.mus.gain.setTargetAtTime(tg, O.au.c.currentTime, tg < O.au.base ? .12 : .6); } } } catch (e) {}
  let P;
  if (F.watch) { P = chrWatchCam(W, t, O); if (!P) return; }
  else { const s = F.shots[O.sh]; if (!s) return; const e = now0 - O.s0; O.u = clamp(e / O.D, 0, 1);
    if (O.lineT && !chrTalking() && O.li < O.lines.length) chrLine(); if (O.u >= 1 && !chrTalking() && O.li >= O.lines.length - 1) { chrNext(); return; }
    try { if (F.tick) F.tick(W, O, t); } catch (er) {} P = s.cam(O.u, e, O); if (O.camFrom && s.bl) { const k = chrE(clamp(O.u / s.bl, 0, 1)); if (k < 1) P = { p: opnLerp(O.camFrom.p, P.p, k), l: opnLerp(O.camFrom.l, P.l, k), fov: O.camFrom.fov + (P.fov - O.camFrom.fov) * k, roll: (P.roll || 0) * k }; } }
  O.camNow = P; W.camera.position.set(P.p[0], P.p[1], P.p[2]); const r = P.roll || 0; W.camera.up.set(Math.sin(r), Math.cos(r), 0); W.camera.lookAt(P.l[0], P.l[1], P.l[2]); W.camera.up.set(0, 1, 0);
  if (Math.abs(W.camera.fov - P.fov) > .01) { W.camera.fov = P.fov; W.camera.updateProjectionMatrix(); } }
function chrStop(skipped, ended) { const O = G.chr; if (!O) return; const W = O.W, w = $("#chr"); G.chr = null; G.cineOn = 0; chrAuStop(O.au); try { voiceStop(); } catch (e) {}
  if (w) { w.classList.add("bye"); setTimeout(() => { if (!G.chr) { w.className = ""; chrSub(""); } }, 1100); } $("#app").classList.remove("opnon");
  if (W) { try { if (O.mask0 != null) W.camera.layers.mask = O.mask0; if (O.fov0) { W.camera.fov = O.fov0; W.camera.updateProjectionMatrix(); } if (O.g) { W.scene.remove(O.g); O.g.traverse(o => { if (o.geometry) try { o.geometry.dispose(); } catch (e) {} }); } for (const o of O.keep || []) o.traverse(q => q.layers.disable(CHR_LY)); } catch (e) {} }
  try { if (O.F.tidy) O.F.tidy(W, O); } catch (e) {} if (O.opt.done) try { O.opt.done(skipped, ended); } catch (e) {} }
/* ---------- Watch: the live finale filmed. The stage, its time and every object's place come from the finale on the map (W.fin), so
   the film shows exactly what everyone else's map shows; the camera only chooses where to look ---------- */
function chrWatch(k, opt) { const C = CHR_W[k]; if (!C) return false; opt = opt || {}; const D = FIN_EV[k];
  return !!chrPlay({ watch: 1, k, C, col: D.col, pal: C.pal, cls: "watch", tidy: (W, O) => { G.finFollow = 0; if (O.fightT && !O.opt.sim && D.typ === "wb") setTimeout(() => { try { cineObjStart("wb_" + k); } catch (e) {} }, 600); } }, opt); }
function chrWatchCam(W, t, O) { const C = O.F.C, k = O.F.k, D = FIN_EV[k], F = finNow(now()), X = W.fin;
  if (!F || F.k !== k) { if (O.seenF) { chrStop(false, true); return null; } return O.camNow || null; } O.seenF = 1; if (!X || X.k !== k) return O.camNow || null;
  const st = D.st[F.si][1], now0 = performance.now();
  if (O.st !== st) { const first = O.st == null; O.st = st; O.stT = now0; O.beat = -1; chrBand(`<b>${esc(D.chap)}</b><span>${esc(D.st[F.si][2])}</span>`); const L = FIN_SAY[k] && FIN_SAY[k][st]; if (L && !first) chrSub(L); else if (first) { chrTitle(`The Ten Seals · Chapter ${D.ch}`, D.chap, D.n); try { chrFx(O.au, "rise"); } catch (e) {} if (L) setTimeout(() => { if (G.chr === O && O.st === st) chrSub(L); }, 3000); }
    setTimeout(() => { if (G.chr === O && O.st === st && !O.lineT) chrSub(""); }, 9000); if (C.stage) try { C.stage(O, st, X, W); } catch (e) {} }
  if (O.lineT && !chrTalking() && O.li < O.lines.length) chrLine();
  try { if (C.tick) C.tick(O, st, X, W, F, t); } catch (e) {}
  if (F.e >= D.set) { if (!O.fightT) O.fightT = now0; if (now0 - O.fightT > (C.holdFight || 9000)) { chrStop(false, true); return null; } }
  const B = C.beats[st] || C.beats.def, n = B.length, bl = C.beatMs || 12000, bi = Math.floor((now0 - O.stT) / bl) % n, u = ((now0 - O.stT) % bl) / bl;
  if (bi !== O.beat) { O.beat = bi; O.beatFrom = O.camNow ? { p: O.camNow.p.slice(), l: O.camNow.l.slice(), fov: O.camNow.fov } : null; }
  let P = B[bi](X, u, F, t, O); if (O.beatFrom) { const kk = chrE(clamp(u / .22, 0, 1)); if (kk < 1) P = { p: opnLerp(O.beatFrom.p, P.p, kk), l: opnLerp(O.beatFrom.l, P.l, kk), fov: O.beatFrom.fov + (P.fov - O.beatFrom.fov) * kk }; }
  return P; }
const CHR_W = {};
/* ---------- the shared goal: every commander adds to one bar on the server; the map shows it. Until the server table is approved, a
   preview counts on this device (and stands in for the rest of the galaxy) ---------- */
function chrGoalOn(O, G0) { O.goal = G0; O.goalMine = 0; O.goalLast = 0; chrGoalDraw(O); }
function chrGoalVal(O) { const G0 = O.goal; if (!G0) return 0; if (O.opt.sim) { const e = (performance.now() - O.T) / 1000; return clamp(.08 + e / (G0.simS || 150) * .7 + O.goalMine * .06, 0, 1); } return clamp(((G.chrGoalSrv && G.chrGoalSrv[G0.id]) || 0) / G0.target, 0, 1); }
function chrGoalDraw(O) { const el = $("#chr .chgoal"); if (!el) return; const G0 = O.goal; if (!G0 || O.goalOff) { el.innerHTML = ""; return; } const v = chrGoalVal(O), can = !O.goalLast || performance.now() - O.goalLast > (G0.cdMs || 20000);
  el.innerHTML = `<div class="chg"><div class="chgt"><b>${esc(G0.n)}</b><span>${Math.round(v * 100)}%</span></div><i style="--v:${(v * 100).toFixed(1)}%"></i><small>${esc(G0.d)}</small></div><button class="btn ${can ? "amber" : "ghost"}" data-ch="goal"${can ? "" : " disabled"}>${can ? esc(G0.btn) : "Sent"}</button>`; }
function chrGoalAdd() { const O = G.chr; if (!O || !O.goal) return; const G0 = O.goal; if (O.goalLast && performance.now() - O.goalLast < (G0.cdMs || 20000)) return;
  const cost = G0.cost || {}; for (const r in cost) if ((S.res[r] || 0) < cost[r]) { toast(`Not enough ${{ m: "metal", c: "crystal", g: "gas" }[r] || r} to send a crew.`, "warn"); return; }
  for (const r in cost) S.res[r] -= cost[r]; dirty(); O.goalMine++; O.goalLast = performance.now(); try { SFX.click(); } catch (e) {} try { chrFx(O.au, "chime"); } catch (e) {}
  if (!O.opt.sim && window.udfChron) window.udfChron.add(G0.id, 1).then(t => { (G.chrGoalSrv = G.chrGoalSrv || {})[G0.id] = t; }).catch(() => {}); chrGoalDraw(O); }

/* =====================================================================================================================================
   SEASON 1 · THE WALL BREAKS (cycle 0)
   ===================================================================================================================================== */
const CHR_LEV = { pal: { root: 55, pad: [220, 261.63, 329.63, 440] } };
/* the Architects' wall: thick gold hexagon panels with depth, seams of light and fine cracks; shared by the opening and the finale */
function chrWallKit(tier) { if (chrWallKit.K && chrWallKit.K.tier === tier) return chrWallKit.K; const N = tier === 2 ? 256 : 512, n = opnNoise(1025), cl = v => v < 0 ? 0 : v > 255 ? 255 : v;
  /* hexagon cells: distance to the nearest cell edge gives raised plates, recessed seams and a glow in the seams */
  const R3 = Math.sqrt(3), hx = (u, v) => { const x = u * 9, y = v * 7.3, q = x * 2 / 3, r0 = -x / 3 + y / R3; let cq = Math.round(q), cr = Math.round(r0), cs = Math.round(-q - r0); const dq = Math.abs(cq - q), dr = Math.abs(cr - r0), ds = Math.abs(cs + q + r0);
    if (dq > dr && dq > ds) cq = -cr - cs; else if (dr > ds) cr = -cq - cs; const cx = 1.5 * cq, cy = R3 * (cr + cq / 2), dx = Math.abs(x - cx), dy = Math.abs(y - cy); return { e: Math.max(dy, dx * R3 / 2 + dy / 2) / (R3 / 2), id: cq * 31 + cr * 17 }; };
  const K = { tier }; K.panel = opnSurf(N, (u, v) => { const H = hx(u, v), edge = 1 - clamp(H.e, 0, 1), seam = edge < .08 ? 1 : 0, gr = n.fbm(u, v, 8, 4), tone = .8 + ((Math.sin(H.id * 12.9898) * 43758.5) % 1 + 1) % 1 * .3, rune = (Math.abs(Math.sin(u * 60 + v * 23 + H.id)) < .04 && edge > .35 && edge < .6) ? 1 : 0;
    const g = (74 + gr * 40) * tone; return [cl(seam ? 40 : g * 1.08), cl(seam ? 30 : g * .82), cl(seam ? 14 : g * .38), seam ? 0 : .55 + edge * .3 + gr * .15 - rune * .12, cl(seam ? 255 : rune * 200), cl(seam ? 190 : rune * 150), cl(seam ? 90 : rune * 60)]; }, 5, 1);
  return chrWallKit.K = K; }
function chrPanelGeo(w, h, d) { const g = new TH.BoxGeometry(w, h, d, 1, 1, 1); /* bevel the front face a little by pulling its corners in */ const P = g.attributes.position; for (let i = 0; i < P.count; i++) { if (P.getZ(i) > 0) { P.setX(i, P.getX(i) * .96); P.setY(i, P.getY(i) * .96); } } g.computeVertexNormals(); return g; }
/* ---------- the opening film ---------- */
CHR[0] = { n: "The Wall Breaks", ch: 1, col: "#ff7a2a", open: {
  col: "#ff8a3a", cls: "open", pal: CHR_LEV.pal,
  build(W, O) { const g = O.g = new TH.Group(), K = chrWallKit(O.tier), AB = TH.AdditiveBlending; W.scene.add(g); const add = o => { g.add(o); return o; }, RW = LAYERS[0].r1 + 42, aC = 2.2; O.RW = RW; O.aC = aC;
    const key = add(new TH.PointLight(0xffb070, .9, 900, 1.2)); key.position.set(...chrP(RW - 120, 140, aC + .2)); O.key = key; const fill = add(new TH.DirectionalLight(0x8090ff, .35)); fill.position.set(0, 400, 0);
    /* the wall: 120 panels round the whole Rim */
    const Pn = 120, pw = TAU * RW / Pn * .985, geo = chrPanelGeo(pw, 84, 7), mat = new TH.MeshStandardMaterial({ map: K.panel.map, normalMap: K.panel.nrm, emissiveMap: K.panel.emi, emissive: 0xffb060, emissiveIntensity: .3, metalness: .8, roughness: .34, color: 0xffffff });
    const wall = add(new TH.InstancedMesh(geo, mat, Pn)); wall.frustumCulled = false; const M = new TH.Matrix4(), Q = new TH.Quaternion(), V = new TH.Vector3(), S1 = new TH.Vector3(1, 1, 1), Ay = new TH.Vector3(0, 1, 0);
    for (let i = 0; i < Pn; i++) { const a = (i + .5) / Pn * TAU; V.set(Math.cos(a) * RW, 30, Math.sin(a) * RW); Q.setFromAxisAngle(Ay, -a + Math.PI / 2); M.compose(V, Q, S1); wall.setMatrixAt(i, M); } O.wall = wall; O.wallMat = mat;
    /* the crack: a jagged seam of fire across the panel at aC */
    { const pts = [], r = rnd(7); let y = 70; for (let i = 0; i < 18; i++) { const a = aC + (r() - .5) * .012; pts.push(new TH.Vector3(...chrP(RW - 4, y, a))); y -= 3 + r() * 1.5; } const cg = new TH.BufferGeometry().setFromPoints(pts); O.crack = add(new TH.Line(cg, new TH.LineBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.crackG = add(new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,150,60", 1), color: 0xff9a4a, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.crackG.position.set(...chrP(RW - 6, 40, aC)); O.crackG.scale.setScalar(70); }
    /* embers drifting inward from the crack */
    { const n = [600, 400, 220][O.tier], P = new Float32Array(n * 3), geo2 = new TH.BufferGeometry(); geo2.setAttribute("position", new TH.BufferAttribute(P, 3)); O.emb = add(new TH.Points(geo2, new TH.PointsMaterial({ size: 2.6, map: glowTex("255,170,80", 1), color: 0xffa860, transparent: true, opacity: 0, blending: AB, depthWrite: false, sizeAttenuation: true }))); O.emb.frustumCulled = false; O.embV = Array.from({ length: n }, () => ({ t: Math.random(), s: .4 + Math.random(), y: Math.random(), w: Math.random() * TAU })); }
    /* the ring of fire along the whole Rim */
    { const n = [1800, 1100, 600][O.tier], P = new Float32Array(n * 3), C = new Float32Array(n * 3), r = rnd(9); O.ringA = new Float32Array(n); for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * .003, rr = RW - 30 + (r() - .5) * 14; O.ringA[i] = a; P[i * 3] = Math.cos(a) * rr; P[i * 3 + 1] = (r() - .5) * 10 + 4; P[i * 3 + 2] = Math.sin(a) * rr; } const g2 = new TH.BufferGeometry(); g2.setAttribute("position", new TH.BufferAttribute(P, 3)); g2.setAttribute("color", new TH.BufferAttribute(C, 3)); O.ring = add(new TH.Points(g2, new TH.PointsMaterial({ size: 9, map: glowTex("255,255,255", .6), vertexColors: true, transparent: true, depthWrite: false, blending: AB, sizeAttenuation: true }))); O.ring.frustumCulled = false; }
    /* the Leviathan behind the wall: the battle model, far larger, lit only by its own burning scales */
    try { BOSS3D.init(TH); BOSS3D.paint = 0; BOSS3D.lod = O.tier ? 1 : 0; const b = BOSS3D.prep(BOSS3D[WB.lev.m3](), wbEnv(W.renderer)); if (b.own) for (const o of b.own) o.visible = false; const gp = add(new TH.Group()); gp.add(b.grp); b.grp.visible = true; O.lev = b; O.levG = gp; gp.visible = false; } catch (e) { console.warn(e); }
    /* the black hole answers once: a flash at the centre */
    O.bhF = add(new TH.Sprite(new TH.SpriteMaterial({ map: glowTex("255,210,150", 1), color: 0xffd8a0, transparent: true, opacity: 0, blending: AB, depthWrite: false }))); O.bhF.scale.setScalar(140);
  },
  tick(W, O, t) { const s = O.F.shots[O.sh], id = s && s.id, sec = performance.now() / 1000, u = O.u;
    /* the crack lights in shot 2 and stays */
    const ck = id === "crack" ? chrE(clamp((u - .15) / .35, 0, 1)) : id === "open" ? 0 : 1; O.crack.material.opacity = ck * (.75 + .25 * Math.sin(sec * 9)); O.crackG.material.opacity = ck * .7 * (.8 + .2 * Math.sin(sec * 5));
    if (id === "crack" && u > .2 && !O.fxDone.c) { O.fxDone.c = 1; chrFx(O.au, "crack"); }
    O.wallMat.emissiveIntensity = .25 + .25 * ck + (id === "shadow" ? .15 * Math.sin(sec * 3) : 0);
    /* embers: born at the crack, carried inward and up */
    { const A = O.emb.geometry.attributes.position, V = O.embV, on = ck > 0 ? 1 : 0; for (let i = 0; i < V.length; i++) { const p = V[i]; p.t += .0016 * p.s * on; if (p.t > 1) { p.t -= 1; p.y = Math.random(); p.w = Math.random() * TAU; } const rr = O.RW - 6 - p.t * 140 * p.s, a = O.aC + Math.sin(p.w + p.t * 3) * .02 * (1 + p.t * 3); A.setXYZ(i, Math.cos(a) * rr, 30 + (p.y - .5) * 50 + p.t * 20 * Math.sin(p.w), Math.sin(a) * rr); } A.needsUpdate = true; O.emb.material.opacity = ck * .9; }
    /* the ring of fire spreads both ways from the crack in the last shot, and burns faintly before it */
    { const C = O.ring.geometry.attributes.color, sp = id === "pull" ? chrE(clamp((u - .05) / .7, 0, 1)) : 0, base = id === "pull" ? .1 : 0; for (let i = 0; i < O.ringA.length; i++) { let d = Math.abs(((O.ringA[i] - O.aC) % TAU + TAU + Math.PI) % TAU - Math.PI) / Math.PI; const lit = d < sp ? 1 : 0, fl = .75 + .25 * Math.sin(sec * 6 + i * 1.7), b = (base + lit * (.9 + 1.3 * Math.exp(-(sp - d) * 14))) * fl; C.setXYZ(i, b, b * .42, b * .12); } C.needsUpdate = true; }
    /* the Leviathan glides behind the wall through the shadow shot */
    if (O.lev) { const on = id === "shadow"; O.levG.visible = on; if (on) { const a = O.aC - .32 + u * .64, B = O.lev; if (B.N) { const R0 = O.RW + 70; B.ring = { R0, Rh: R0, a, y: 26, yh: 30, k: 1, s: TAU * .465 * R0 / B.N * .57 }; B.grp.position.set(0, 0, 0); B.grp.rotation.set(0, 0, 0); B.grp.scale.setScalar(1); } else { O.levG.position.set(...chrP(O.RW + 70, 10, a)); O.levG.rotation.y = -a - Math.PI; O.levG.scale.setScalar(6); } try { B.tick(t); } catch (e) {} } }
    /* the black hole answers */
    O.bhF.material.opacity = id === "bh" ? Math.max(0, Math.sin(clamp((u - .45) / .3, 0, 1) * Math.PI)) * .9 : 0; if (id === "bh" && u > .45 && !O.fxDone.b) { O.fxDone.b = 1; chrFx(O.au, "pulse"); }
  },
  shots: [
    { id: "open", min: 7000, enter: (O) => { chrTitle("", "", ""); O.au && O.au.padOn(.4); }, cam: (u, e, O) => ({ p: chrP(O.RW - 190, 70 - u * 10, O.aC + .42 - u * .12), l: chrP(O.RW, 40, O.aC + .05), fov: 46 }) },
    { id: "crack", min: 9000, bl: .25, lines: ["Commander, there's a crack in the Rim. A thin line of fire along the edge of the galaxy. It wasn't there yesterday."], cam: (u, e, O) => ({ p: chrP(O.RW - 120 + u * 30, 48, O.aC + .08 - u * .04), l: chrP(O.RW, 40 - u * 4, O.aC), fov: 42 - u * 6 }) },
    { id: "shadow", min: 10000, bl: .2, enter: (O) => { chrFx(O.au, "rumble"); }, lines: ["We saw it, Commander. A shadow behind the Lanterns, longer than a fleet. The Leviathan is circling the wall."], cam: (u, e, O) => ({ p: chrP(O.RW - 90, 150, O.aC - .08 + u * .16), l: chrP(O.RW + 70, 24, O.aC - .32 + u * .64), fov: 46 }) },
    { id: "bh", min: 8000, bl: .25, lines: ["The wall at the edge of everything has a keeper. When the keeper turns inward, the wall has already begun to fail."], cam: (u, e) => ({ p: [52 - u * 10, -16 + u * 3, 74 - u * 12], l: [0, -3, 0], fov: 40 }) },
    { id: "pull", min: 11000, bl: .3, enter: (O) => { setTimeout(() => { if (G.chr === O) { chrTitle("The Ten Seals · Chapter 1", "The Wall Breaks", "Season of the Leviathan"); chrFx(O.au, "boom"); } }, 4200); O.au && O.au.padTo([174.61, 220, 261.63, 349.23], .55); },
      lines: ["The crack in the Rim is spreading. Something on the other side is pressing against it."], cam: (u, e, O) => { const k = chrE(u); return { p: opnLerp(chrP(160, 120, O.aC + .3), chrP(560, 980, O.aC + .5), k), l: opnLerp(chrP(120, 0, O.aC), [0, 0, 0], k), fov: 44 }; } }
  ] },
  /* the shared goal while the Leviathan hunts */
  goal: { id: "lev_wall", n: "Shore up the wall", d: "Every crew sent keeps more of the Architects' wall standing at the breach.", btn: "Send a repair crew · 2,000 metal", cost: { m: 2000 }, target: 400, cdMs: 25000, simS: 170 },
  wed: { k: "khz" }
};
/* ---------- Monday: The Leviathan Rises, filmed. Beats per stage, each 12 s; positions from the set piece (X) ---------- */
CHR_W.lev = { pal: CHR_LEV.pal, beatMs: 12000, holdFight: 7000,
  stage(O, st, X, W) { const C = CHR[0]; if (st === "burn") { chrGoalOn(O, C.goal); chrFx(O.au, "rumble"); } if (st === "breach") { chrFx(O.au, "crack"); setTimeout(() => chrFx(O.au, "boom"), 900); } if (st === "tide") { chrFx(O.au, "rise"); O.au && O.au.padTo([196, 246.94, 293.66, 392], .5); }
    if (st === "fight") { O.goalOff = 1; chrGoalDraw(O); X.keep = chrGoalVal(O); O.lines = ["The Architects thought their wall kept the Leviathan out. I think the Leviathan was keeping something in."]; O.li = -1; setTimeout(() => { if (G.chr === O) chrLine(); }, 5200); } },
  tick(O, st, X, W, F, t) { if (O.goal && !O.goalOff) { if (!O.goalT || performance.now() - O.goalT > 1000) { O.goalT = performance.now(); chrGoalDraw(O); } X.keep = chrGoalVal(O); } },
  beats: {
    burn: [ (X, u) => ({ p: chrP(820 - u * 60, 560 - u * 40, X.aB + 1.2 + u * .2), l: [0, 0, 0], fov: 44 }),
            (X, u) => ({ p: chrP(X.RW - 230, 90, X.aB + 1.0 - u * .25), l: chrP(X.RW, 40, X.aB + .7 - u * .25), fov: 46 }),
            (X, u) => ({ p: chrP(X.RW - 200, 40, X.aB - .45 + u * .12), l: chrP(X.RW, 50, X.aB - .15 + u * .12), fov: 42 }) ],
    hunt: [ (X, u) => { const a = Math.atan2(X.pos.z, X.pos.x), r = Math.hypot(X.pos.x, X.pos.z); return { p: chrP(r - 110, X.pos.y + 50, a - .22), l: [X.pos.x, X.pos.y, X.pos.z], fov: 44 }; },
            (X, u) => { const a = Math.atan2(X.pos.z, X.pos.x), r = Math.hypot(X.pos.x, X.pos.z); return { p: chrP(r - 220, X.pos.y + 120, a + .05), l: [X.pos.x, X.pos.y, X.pos.z], fov: 40 }; },
            (X, u) => { const a = Math.atan2(X.pos.z, X.pos.x); return { p: chrP(700, 420, a + .4), l: chrP(X.RW, 20, a), fov: 42 }; } ],
    breach: [ (X, u) => ({ p: chrP(X.RW - 260, 110, X.aB + .22 - u * .06), l: chrP(X.RW, 34, X.aB), fov: 44 }),
              (X, u) => ({ p: [X.pos.x * .78, X.pos.y + 70, X.pos.z * .78], l: [X.pos.x, X.pos.y, X.pos.z], fov: 46 }),
              (X, u) => ({ p: chrP(X.RW - 120, 200, X.aB - .3 + u * .1), l: chrP(X.RW - 30, 20, X.aB), fov: 46 }) ],
    tide: [ (X, u) => ({ p: chrP(260 + u * 80, 760, X.aB + .6), l: [0, 0, 0], fov: 50 }),
            (X, u) => ({ p: chrP(X.R * .45, 60, X.aB + 2.4 + u * .2), l: chrP(X.R, 20, X.aB + 2.2 + u * .25), fov: 48 }) ],
    fight: [ (X, u) => { const r = Math.hypot(X.pos.x, X.pos.z), a = Math.atan2(X.pos.z, X.pos.x); return { p: chrP(r - 150 + u * 30, X.pos.y + 60, a + .12 - u * .06), l: [X.pos.x, X.pos.y, X.pos.z], fov: 42 }; } ],
    def: [ (X, u) => ({ p: [0, 700, 600], l: [0, 0, 0], fov: 46 }) ] } };
/* ---------- Wednesday: the aftershock that links Monday to the Wednesday boss (existing lines only until the link is approved) ---------- */
CHR[0].wedFilm = { col: "#ffb340", cls: "wed", pal: { root: 49, pad: [196, 233.08, 293.66] },
  shots: [
    { id: "scar", min: 8000, enter: (O) => { O.au && O.au.padOn(.4); chrFx(O.au, "rumble"); }, cam: (u) => { const a = 2.2; return { p: chrP(380 - u * 30, 120, a + .25 - u * .1), l: chrP(470, 20, a), fov: 44 }; } },
    { id: "in", min: 9000, bl: .3, lines: ["Whatever woke the Leviathan is still waiting beyond the black hole. And the next seal is already shaking."], cam: (u) => { const k = chrE(u); return { p: opnLerp(chrP(300, 160, 2.6), [60, 40, 90], k), l: [0, 0, 0], fov: 44 }; } },
    { id: "void", min: 6000, bl: .3, enter: (O) => { chrTitle("The Wall Breaks · Wednesday", "Khezaroth", "The Dark Matter Sphinx"); chrFx(O.au, "boom"); }, cam: (u) => ({ p: [40 - u * 10, 26, 64 - u * 8], l: [0, 6, 0], fov: 40 }) } ] };

/* =====================================================================================================================================
   SEASONS 2-10: one config each; the engine builds their films from it. Each opening tours the season's own map arc (forced on for the
   film, so the galaxy shows that season's changes), narrated with the season's voiced lines; each great event with a set piece gets a
   Watch film and a shared goal; the other finale day gets a link film (owner-approved links, text until they are recorded)
   ===================================================================================================================================== */
const CHR_SEA = [
  null,
  { c: 1, gk: "dv", ok: "ovl", nm: "The Count Speeds Up", sea: "Season of the Cube", pal: { root: 61.7, pad: [246.94, 293.66, 369.99] }, a0: .7, link: "The Pyramid Overlord is the pyramids' failsafe. It's firing early, because the count is wrong." },
  { c: 2, gk: "conv", ok: "war", nm: "The Five Seals", sea: "Season of the Pentarch", pal: { root: 58.3, pad: [233.08, 277.18, 349.23] }, a0: 1.4, link: "The Void Warden can feel the seals loosening. It's drawn to them, Commander." },
  { c: 3, gk: "brd", ok: "aex", nm: "The Cult", sea: "Season of the Starhive", pal: { root: 51.9, pad: [207.65, 246.94, 311.13] }, a0: 2.1, link: "The Starhive's shockwave cracked time itself. And something is coming to look.", goal: ["Burn the nests", "Every nest burned thins the swarm before it fuses.", "Send a strike crew · 2,000 metal"] },
  { c: 4, gk: "krk", ok: "med", nm: "The Vault Seal", sea: "Season of the Mimic", pal: { root: 46.25, pad: [185, 220, 277.18] }, a0: 2.8, link: "Medusara is watching the vault, Commander. If Omega wakes, she means to freeze it, and us with it." },
  { c: 5, gk: "wym", ok: "vae", nm: "The Door", sea: "Season of the Wyrm", pal: { root: 43.65, pad: [174.61, 207.65, 261.63] }, a0: 3.5, link: "The dark is drawing in the ruins of everyone who failed it. Vaelthar is coming.", goal: ["Relight the beacons", "Every beacon lit lets the galaxy see the segments in the dark.", "Light a beacon · 2,000 metal"] },
  { c: 6, gk: "aex", ok: "tyr", nm: "Echoes of Every Eclipse", sea: "Season of the Aeon", pal: { root: 65.4, pad: [261.63, 329.63, 392] }, a0: 4.2, link: "That machine is from a fallen age, Commander. The time fracture thawed it early.", goal: ["Break the echoes", "Every echo broken frees a frozen sector.", "Send a breaker crew · 2,000 metal"] },
  { c: 7, gk: "vae", ok: "col", nm: "What Failure Looks Like", sea: "Season of the Ruin", pal: { root: 55, pad: [220, 277.18, 329.63] }, a0: 4.9, link: "The Shard Colossus is built from the same ruins Vaelthar carries.", goal: ["Salvage the ruins", "Every ruin salvaged is one stone fewer for the cathedral.", "Send a salvage crew · 2,000 metal"] },
  { c: 8, gk: "khz", ok: "war", nm: "The Last Gate", sea: "Season of the Sphinx", pal: { root: 49, pad: [196, 246.94, 293.66] }, a0: 5.6, link: "The Void Warden stands at the back of the last gate. It always has.", goal: ["Hold the glyph rings", "Every crew sent holds a ring a little longer before it breaks.", "Send a crew · 2,000 metal"] },
  { c: 9, gk: "med", ok: "dev", nm: "The Gaze", sea: "Season of the Petrified Star", pal: { root: 41.2, pad: [164.81, 196, 246.94] }, a0: 6.3, link: "The Orbital Devourer is running from her gaze, straight across the galaxy.", goal: ["Shield the worlds", "Every shield keeps a world from turning to stone.", "Raise a shield · 2,000 metal"] } ];
const chrVo = l => typeof l === "string" && VOICE && VOICE.clips && !!VOICE.clips[voiceKey(l)];
const chrBossN = k => (WB[k] && WB[k].n) || (SBX[k] && SBX[k].n) || (FIN_EV[k] && FIN_EV[k].n) || k;
/* an opening film from a season's config: four shots over its map arc */
function chrOpenGen(D) { const M = MARC[D.c] || {}, say = M.say || {}, A = ARCH["c_" + (D.c + 1)] || {}, a0 = D.a0, col = (FIN_EV[D.gk] && FIN_EV[D.gk].col) || "#ffb070";
  const pick = (...L) => L.filter(chrVo).slice(0, 1);
  return { col, cls: "open", pal: D.pal, tidy: () => { G.chrArc = null; },
    build(W, O) { G.chrArc = { cyc: D.c, w: SEA_W - 1 }; },
    shots: [
      { id: "far", min: 8000, enter: (O) => { O.au && O.au.padOn(.4); chrFx(O.au, "rumble"); }, lines: () => pick(say[1], say[0]), cam: (u) => { const k = chrE(u); return { p: opnLerp(chrP(1150, 820, a0), chrP(720, 470, a0 + .35), k), l: [0, 0, 0], fov: 44 }; } },
      { id: "rim", min: 9000, bl: .25, lines: () => pick(say[3], say[2]), cam: (u) => ({ p: chrP(470 - u * 40, 110, a0 + 1.25 - u * .3), l: chrP(160, 0, a0 + 1.6 - u * .3), fov: 46 }) },
      { id: "core", min: 8000, bl: .25, enter: (O) => chrFx(O.au, "pulse"), lines: () => pick(A.frag, say[4]), cam: (u) => ({ p: [Math.cos(a0) * (80 - u * 14), 24 + u * 4, Math.sin(a0) * (80 - u * 14) + 30], l: [0, 4, 0], fov: 42 }) },
      { id: "pull", min: 10000, bl: .3, enter: (O) => { setTimeout(() => { if (G.chr === O) { chrTitle(`The Ten Seals · Chapter ${D.c + 1}`, D.nm, D.sea); chrFx(O.au, "boom"); } }, 4000); O.au && O.au.padTo(D.pal.pad.map(f => f * .75), .55); },
        lines: () => pick(say[5], say[6], A.adv), cam: (u) => { const k = chrE(u); return { p: opnLerp(chrP(210, 150, a0 + 2), chrP(640, 920, a0 + 2.3), k), l: [0, 0, 0], fov: 44 }; } } ] }; }
/* the link film: from the great event's place to the other finale day's boss, with the approved line */
function chrLinkGen(D) { const A = ARCH["c_" + (D.c + 1)] || {}, G0 = FIN_EV[D.gk], first = G0 && G0.typ === "wb", col = (G0 && G0.col) || "#ffb070", pos = () => { try { const T = now(), s0 = finLast(D.gk, T) || finWinOf(D.gk, Math.max(0, finN(T)))[0], q = finP1(D.gk, s0); return [q.x, q.y, q.z]; } catch (e) { return [300, 20, 0]; } };
  return { col, cls: "wed", pal: { root: D.pal.root * .9, pad: D.pal.pad }, shots: [
      { id: "scar", min: 7000, enter: (O) => { O.P = pos(); O.au && O.au.padOn(.4); chrFx(O.au, "rumble"); }, lines: () => (first ? (A.def || []).slice(0, 1) : (A.enc || []).slice(0, 1)).filter(chrVo), cam: (u, e, O) => { const P = O.P || [300, 20, 0], a = Math.atan2(P[2], P[0]), r = Math.hypot(P[0], P[2]); return { p: chrP(r * .55 + u * 20, P[1] + 90, a + .3 - u * .1), l: P, fov: 44 }; } },
      { id: "link", min: 8000, bl: .3, enter: (O) => { O.mute = D.link; }, lines: [D.link], cam: (u, e, O) => { const P = O.P || [300, 20, 0], k = chrE(u); return { p: opnLerp([P[0] * .6, P[1] + 110, P[2] * .6], [60, 40, 90], k), l: opnLerp(P, [0, 0, 0], k), fov: 44 }; } },
      { id: "name", min: 6000, bl: .3, enter: (O) => { chrTitle(`${D.nm} · ${first ? "Wednesday" : "Monday"}`, chrBossN(D.ok), (SBX[D.ok] && SBX[D.ok].t) || ""); chrFx(O.au, "boom"); }, cam: (u) => ({ p: [40 - u * 10, 26, 64 - u * 8], l: [0, 6, 0], fov: 40 }) } ] }; }
/* generic Watch beats for every other set piece: they look at the set piece's own focus (X.foc), the way the Watch button flies */
function chrBeatsGen() { const F0 = X => X.foc || X.pos || X.P1 || { x: 300, y: 20, z: 0 }, A = X => { const f = F0(X); return [f.x, f.y, f.z, Math.atan2(f.z, f.x), Math.hypot(f.x, f.z), X.dist || 700]; };
  const wide = (X, u) => { const [x, y, z, a, r, D] = A(X); return { p: chrP(Math.max(120, r * .35), D * .55, a + .55 + u * .15), l: [x, y, z], fov: 44 }; },
    near = (X, u) => { const [x, y, z, a, r, D] = A(X); return { p: chrP(Math.max(60, r - D * .28), y + D * .14, a + .2 - u * .08), l: [x, y, z], fov: 42 }; },
    orbit = (X, u) => { const [x, y, z, a, r, D] = A(X), b = a + 2.4 + u * .7; return { p: [x + Math.cos(b) * D * .32, y + D * .1, z + Math.sin(b) * D * .32], l: [x, y, z], fov: 44 }; },
    gal = (X, u) => { const [, , , a] = A(X); return { p: chrP(760, 640, a + 1.3 + u * .1), l: [0, 0, 0], fov: 46 }; };
  return { def: [wide, near, orbit, gal], fight: [near, orbit] }; }
CHR_SEA.forEach(D => { if (!D) return; CHR[D.c] = { n: D.nm, ch: D.c + 1, col: (FIN_EV[D.gk] && FIN_EV[D.gk].col) || "#ffb070", open: chrOpenGen(D), linkFilm: chrLinkGen(D), D };
  if (FIN_SET[D.gk] && FIN_EV[D.gk].st) { const B = chrBeatsGen(), goal = D.goal ? { id: D.gk + "_goal", n: D.goal[0], d: D.goal[1], btn: D.goal[2], cost: { m: 2000 }, target: 400, cdMs: 25000, simS: 170 } : null;
    CHR_W[D.gk] = { pal: D.pal, beatMs: 12000, holdFight: 7000, beats: B,
      stage(O, st, X, W) { const L = FIN_EV[D.gk].st, i = L.findIndex(x => x[1] === st); if (i === 0 && goal) chrGoalOn(O, goal); if (i === 0) chrFx(O.au, "rumble"); else if (i === L.length - 2) chrFx(O.au, "rise"); else chrFx(O.au, "pulse");
        if (st === "fight") { O.goalOff = 1; chrGoalDraw(O); const A = ARCH["c_" + (D.c + 1)]; if (A && chrVo(A.adv)) { O.lines = [A.adv]; O.li = -1; setTimeout(() => { if (G.chr === O) chrLine(); }, 5200); } } },
      tick(O) { if (O.goal && !O.goalOff && (!O.goalT || performance.now() - O.goalT > 1000)) { O.goalT = performance.now(); chrGoalDraw(O); } } }; } });
/* the Eclipse at the year's end, filmed over its own stages (the Judge, the columns of the year's seals, the verdict) */
CHR_W.ecl = { pal: { root: 36.7, pad: [146.83, 174.61, 220] }, beatMs: 14000, holdFight: 5000, beats: { def: [ (X, u) => ({ p: chrP(820 - u * 80, 700, 2.2 + u * .2), l: [0, 0, 0], fov: 46 }), (X, u) => ({ p: chrP(260, 120, 2.6 + u * .3), l: [0, 30, 0], fov: 44 }), (X, u) => ({ p: [60 - u * 10, 14, 90 - u * 10], l: [0, 6, 0], fov: 40 }) ] },
  stage(O, st) { chrFx(O.au, st === "verdict" ? "boom" : "rumble"); if (st === "silence" && O.au) O.au.padOn(.25); } };
/* Season 1 gets the same link film as the others (its link was approved with the rest) */
CHR[0].linkFilm = CHR[0].wedFilm; CHR[0].D = { c: 0, gk: "lev", ok: "khz" };
CHR[0].wedFilm.shots[1].lines = ["Whatever woke the Leviathan is still waiting beyond the black hole. And the next seal is already shaking.", "When the Leviathan broke the wall, Khezaroth stirred. Every Warden feels the one before it fail."];
CHR[0].wedFilm.shots[1].min = 12000; CHR[0].wedFilm.shots[1].enter = (O) => { O.mute = "When the Leviathan broke the wall, Khezaroth stirred. Every Warden feels the one before it fail."; };
/* the link film plays once on the other finale day, when that day's boss comes */
function chrLinkTick(T) { const si = vpSeason(T), x = seaCyc(si), C = CHR[x]; if (!C || !C.linkFilm || !C.D) return false; const w = SEA_W * si + SEA_W - 2, wed = ROT0 + w * WEEK, mon = satOf(w), G0 = FIN_EV[C.D.gk], t0 = G0 && G0.typ === "wb" ? wed : mon;
  if (T < t0 || T > t0 + 12 * 3600e3) return false; S.chrLink = S.chrLink || {}; if (S.chrLink[si]) return false; S.chrLink[si] = 1; dirty(); chrPlay(C.linkFilm); return true; }
/* ---------- the director: the season's opening plays once in week 1; Watch takes over the existing Watch button for a finale that has a film ---------- */
function chrDirTick() { try { if (!S || !G.ready || G.chr || G.opn || battle || sheet || view !== "galaxy" || G.finSim || !G3) return; const T = now(), si = vpSeason(T), x = seaCyc(si), C = CHR[x]; if (!C) return;
  if (chrLinkTick(T)) return; const st = arcState(T); if (st.si !== si || st.w !== 1) return; if (!C.open) return; S.chrSeen = S.chrSeen || {}; if (S.chrSeen[si]) return; if (finNow(T)) return; S.chrSeen[si] = 1; dirty(); chrPlay(C.open); } catch (e) {} }
{ const fw0 = finWatchGo; finWatchGo = function (k, n) { if (!n && CHR_W[k] && !G.chr && TH && !G3fail) { const F = finNow(now()); if (F && F.k === k && F.e < FIN_EV[k].set) { if (chrWatch(k)) return; } } return fw0(k, n); }; }
setInterval(chrDirTick, 4000);

/* ---------- the Boss Lab: preview every part without waiting for the dates ---------- */
function chrLabHTML() { const row = (ic, n, sub, btns) => `<div class="strow"><div style="flex:1;min-width:0"><b>${ic} ${esc(n)}</b>${sub ? `<div class="note">${sub}</div>` : ""}</div>${btns}</div>`, b = (k, lbl) => `<button class="btn ghost" data-act="chrLab" data-k="${k}">${lbl}</button>`;
  let h = row("◐", "Season 1 · both finale days back to back", "Monday's Leviathan film, the fight hand-off, then Wednesday", b("both", "▶ Play"));
  for (let c = 0; c < 10; c++) { const C = CHR[c]; if (!C) continue; const gk = c === 0 ? "lev" : C.D.gk, ok = c === 0 ? "khz" : C.D.ok, E = FIN_EV[gk];
    h += row(E ? E.ic : "◈", `Season ${c + 1} · ${C.n}`, `Opening film · ${CHR_W[gk] ? `${esc(E.n)} filmed in three minutes${c ? "" : " with its shared goal"} · ` : ""}link film to ${esc(chrBossN(ok))}`, b("o" + c, "▶ Opening") + (CHR_W[gk] ? b("w" + c, "▶ Watch") : "") + b("l" + c, "▶ Link")); }
  h += row(FIN_EV.ecl.ic, "The Eclipse · The Verdict", "The year's end, filmed over its stages in three minutes", b("w11", "▶ Watch"));
  return `<h2 class="sec">The Living Chronicle · every season</h2><div class="strows">${h}</div>`; }
function chrLabMon(done, k) { if (!duelOwner()) return; k = k || "lev"; G.finSaid = {}; G.finSim = { k, t0: performance.now(), s0: Math.floor(now() / 60000) * 60000, L: 180 }; setTimeout(() => { if (!chrWatch(k, { sim: 1, done })) toast("The Watch film could not start."); }, 300); }
function chrLabWed(c) { c = c || 0; const C = CHR[c], ok = c ? C.D.ok : "khz"; chrPlay(C.linkFilm, { done: (sk) => { if (sk) return; try { if (SBX[ok]) sbSimStart(ok); else if (WB[ok]) { G.wbShow = ok; WBN = null; clearTimeout(G.wbShowT); G.wbShowT = setTimeout(() => { G.wbShow = null; WBN = null; }, 5 * 60e3); cineObjStart("wb_" + ok); } } catch (e) {} } }); }
setTimeout(() => { try { const l0 = labAllHTML; labAllHTML = function (T) { return chrLabHTML(T) + l0(T); }; } catch (e) {}
  Object.assign(ACT, { chrLab: d => { if (!duelOwner()) return; const k = d.k; try { closeSheet(); } catch (e) {}
    const c = +String(k).slice(1); if (k === "open") chrPlay(CHR[0].open); else if (k === "mon") chrLabMon(); else if (k === "wed") chrLabWed();
    else if (k[0] === "o" && CHR[c]) chrPlay(CHR[c].open); else if (k === "w11") chrLabMon(null, "ecl"); else if (k[0] === "w" && CHR[c]) chrLabMon(null, c ? CHR[c].D.gk : "lev"); else if (k[0] === "l" && CHR[c]) chrLabWed(c);
    else if (k === "both") chrLabMon((sk) => { if (sk) return; setTimeout(() => { if (!G.chr) chrLabWed(); }, 14000); }); } }); }, 0);
