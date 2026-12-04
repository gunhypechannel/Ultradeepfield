/* ---------- v1018 Quetzalcoatl in HD, and attacks that go all out (owner: "remaster him to be high resolution with more glow and sharp
   popping details and HDR", "make his attacks look even more visually amazing with elements and all kinds of sparks and electric arcs, go
   all out") ----------
   SHARP: the battle picture is drawn at 1x even on a 3x iPhone screen (388 pixels across on a ~1,170-pixel screen), so he was drawn at a
   third of the phone's sharpness and stretched. Now his picture is its own layer between the space background and your fleet, at the
   screen's real sharpness (up to 2.5x; at most about 1.7 million pixels on a phone, 2.6 million on a computer, and fewer if a device can't keep up), and his lightning and sparks get their own sharp layer above the
   fleet. (While a battle clip is being recorded, or if the battle's GPU layers aren't running, he is drawn the old way.)
   DETAIL: his model is rebuilt from the sculpt at higher detail (finer voxels, 260k triangles, was 160k), and his surface gets: a blue edge
   light that makes his outline pop, gold glints on the gold trim of every plate, crystal sparkles on the feathers, a shimmer of colour
   across the feather edges, and energy veins that pulse down his body and brighten as the storm builds.
   HDR: stronger bloom while he's drawn, the exposure lifted and the warm key light raised so the blue cast at close range is gone.
   ATTACKS: every strike throws a lightning spear from his jaws to the fleet, with a blinding impact, two shock rings, a shower of sparks,
   arcs crackling out from the hit and a scorch that glows and fades; as he gathers, sparks spiral into his jaws and arcs leap from his wings
   and crest to his mouth; all the time, arcs jump between his coils, static pops along his body and storm winds circle him; through the
   overdrive the beam is wrapped in a lightning helix shedding sparks, with a ring of arcs round him as he charges. */
const QHD = { el: null, fx: null, fxc: null, last: 0, k: 1, fk: 1, px0: typeof MOBILE !== "undefined" && MOBILE ? 1.7e6 : 2.6e6 }; QHD.px = QHD.px0;
const qhdBattleEl = () => { const cv = document.getElementById("bcv"); return cv && cv.parentNode ? cv : null; };
const qhdOff = () => { try { if (QHD.el) QHD.el.style.visibility = "hidden"; if (QHD.fx) QHD.fx.style.visibility = "hidden"; } catch (e) {} return null; };
function qhdMode(ctx, b) { const r = qhdMode0(ctx, b); return r || qhdOff(); }
function qhdMode0(ctx, b) { try { const cv = qhdBattleEl(); if (!cv || !ctx || ctx.canvas !== cv || !PNR.r || (b && b.glFail) || G.clip) return null; const u = cv.parentNode.querySelector("canvas.bgu"); if (!u) return null;
    const el = PNR.r.domElement, cw = cv.clientWidth || 1, ch = cv.clientHeight || 1, bpr = cv.width / cw, dpr = window.devicePixelRatio || 1;
    const now = performance.now(), fdt = now - (QHD.t0 || now); QHD.t0 = now; if (fdt > 0 && fdt < 200) { QHD.fa = QHD.fa ? QHD.fa * .95 + fdt * .05 : fdt;   /* a phone that can't keep up gets fewer pixels, and more back when it can */
      if (now - (QHD.adj || 0) > 1500) { QHD.adj = now; if (QHD.fa > 26) QHD.px = Math.max(4e5, QHD.px * .8); else if (QHD.fa < 18) QHD.px = Math.min(QHD.px0, QHD.px * 1.1); } }
    const pr = Math.max(bpr, Math.min(dpr, 2.5, Math.sqrt(QHD.px / (cw * ch))));
    if (el.parentNode !== cv.parentNode || el.nextSibling !== cv) { cv.parentNode.insertBefore(el, cv); el.className = "bqz"; el.setAttribute("aria-hidden", "true"); }
    el.style.visibility = "visible"; QHD.el = el; QHD.last = performance.now(); QHD.k = pr / bpr; return { k: QHD.k }; } catch (e) { return null; } }
/* any other Titan: his layer comes out of the battle */
{ const f0 = qzBoxSize; qzBoxSize = function () { try { if (QHD.el && QHD.el.parentNode) QHD.el.parentNode.removeChild(QHD.el); } catch (e) {} return f0.apply(this, arguments); }; }
setInterval(() => { try { if (QHD.el && performance.now() - QHD.last > 500) QHD.el.style.visibility = "hidden"; if (QHD.fx && performance.now() - QHD.last > 500) QHD.fx.style.visibility = "hidden"; } catch (e) {} }, 300);
/* the sharp effects layer: a 2D canvas over the fleet (under the battle's glow layer); his storm draws into it through a stand-in context that
   reports the battle canvas's own transform, so every position the storm works out lands exactly where it did */
function qhdFx(ctx) { try { if (!QHD.el || !QHD.el.parentNode || QHD.el.style.visibility === "hidden") return null; const cv = qhdBattleEl(); if (!cv || ctx.canvas !== cv) return null;
    let c = QHD.fx; if (!c || c.parentNode !== cv.parentNode) { c = QHD.fx = document.createElement("canvas"); c.className = "bqzfx"; c.setAttribute("aria-hidden", "true"); cv.parentNode.insertBefore(c, cv.nextSibling); QHD.fxc = c.getContext("2d"); QHD.fxT = 0; }
    const cw = cv.clientWidth || 1, ch = cv.clientHeight || 1, bpr = cv.width / cw, pr = Math.max(bpr, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2e6 / (cw * ch)))), W = Math.round(cw * pr), H = Math.round(ch * pr);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const x = QHD.fxc, k = pr / bpr; c.style.visibility = "visible";
    if (QHD.fxT !== QHD.last) { QHD.fxT = QHD.last; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); }
    const M = ctx.getTransform(); x.setTransform(k * M.a, k * M.b, k * M.c, k * M.d, k * M.e, k * M.f); QHD.fk = k;
    return new Proxy(x, { get(t, p) { if (p === "getTransform") return () => DOMMatrix.fromMatrix(M); if (p === "canvas") return cv; const v = t[p]; return typeof v === "function" ? v.bind(t) : v; }, set(t, p, v) { t[p] = v; return true; } }); } catch (e) { return null; } }
{ const q0 = qzStorm; qzStorm = function (ctx, b, cx, cy, Lr, T) { const fx = qhdFx(ctx), c = fx || ctx; const r = q0.call(this, c, b, cx, cy, Lr, T); try { qzFx2(c, b, cx, cy, Lr, T); } catch (e) {} return r; }; }
/* ---- the surface: edge light, gold glints, crystal sparkles, a colour shimmer on the feathers, energy veins ---- */
const QHD_FRAG = `
  { vec3 qV = normalize(vViewPosition); float qF = pow(1.0 - clamp(abs(dot(normalize(normal), qV)), 0.0, 1.0), 3.0); float qW = vQf.x;
    totalEmissiveRadiance += uQRim * qF * (0.55 + 0.45 * qW);
    #ifdef USE_COLOR
      float qG = smoothstep(0.08, 0.3, vColor.r - vColor.b); totalEmissiveRadiance += vColor.rgb * qG * (0.35 + 1.6 * qF);
    #endif
    vec3 qC = floor(vQP * 30.0); float qH = fract(sin(dot(qC, vec3(12.9898, 78.233, 37.719)) + floor(uQT * 4.0) * 7.13) * 43758.5453);
    totalEmissiveRadiance += vec3(1.0, 0.97, 0.92) * step(0.9965 - 0.006 * qW, qH) * (0.2 + qW) * uQSp * 2.2 * (0.3 + qF);
    totalEmissiveRadiance += qW * qF * 0.45 * (0.5 + 0.5 * cos(6.2832 * (qF * 1.3 + vec3(0.0, 0.33, 0.67) + uQT * 0.05)));
    float qB = pow(0.5 + 0.5 * sin(vQf.y * 2.2 - uQT * 3.0), 12.0) * (1.0 - smoothstep(0.0, 0.25, qW)); totalEmissiveRadiance += uQVc * qB * uQVein; }
  #include <emissivemap_fragment>`;
/* his pieces wear his Titan material (its rim light, sky reflections and stage cracks); that material is extended in place, for him alone,
   with the new surface. Every piece carries a fringe weight (the body's computed from how far a point stands off the spine, so the feather
   fringes ripple and shimmer; the head, wings and crest a flat .35 that never ripples) */
function qhdExt(m) { if (!m || m.userData.qhd) return; const o0 = m.userData.obc || m.onBeforeCompile, k0 = m.customProgramCacheKey ? m.customProgramCacheKey() : "";
  m.onBeforeCompile = (sh, r) => { if (o0) o0(sh, r);
    for (const [n, v] of [["uQT", 0], ["uQA", .05], ["uQSp", 1], ["uQVein", .4]]) sh.uniforms[n] = { value: v }; sh.uniforms.uQRim = { value: new TH.Color(.12, .32, .62) }; sh.uniforms.uQVc = { value: new TH.Color(.35, .75, 1.6) };
    sh.vertexShader = "attribute vec2 aQf;\nuniform float uQT;\nuniform float uQA;\nvarying vec2 vQf;\nvarying vec3 vQP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vQf = aQf; vQP = position; float qR = aQf.x * step(aQf.y, 900.0);\n  transformed.z += sin(uQT * 1.5 - aQf.y) * uQA * qR;\n  transformed.x += sin(uQT * 1.7 - aQf.y * 1.3 + 1.0) * uQA * .35 * qR;");
    sh.fragmentShader = "uniform float uQT;\nuniform float uQSp;\nuniform float uQVein;\nuniform vec3 uQRim;\nuniform vec3 uQVc;\nvarying vec2 vQf;\nvarying vec3 vQP;\n" + sh.fragmentShader.replace("#include <emissivemap_fragment>", QHD_FRAG);
    (QHD.sh || (QHD.sh = [])).push(sh); };
  m.userData.obc = m.onBeforeCompile; m.customProgramCacheKey = () => k0 + "-qhd"; m.userData.qhd = 1; m.needsUpdate = true; }
{ const s0 = qfSetup; qfSetup = function (J) { if (J.__qfm) return s0.apply(this, arguments); const sm = pnSculptMat(), own = new Map();
    for (const n in J) { const j = J[n]; if (!j || !j.children) continue; for (const c of j.children) if (c.isMesh && c.userData.sculpt && c.material !== sm) { own.set(c, c.material); if (/^s\d+h?$/.test(n)) c.material = sm; } }
    s0.apply(this, arguments);   /* the body's fringe weights (it works on pieces still in the plain sculpt material) */
    for (const n in J) { const j = J[n]; if (!j || !j.children) continue; for (const c of j.children) { if (!c.isMesh || !c.userData.sculpt) continue; let m = own.get(c);
      if (!m) { if (!QHD.m) { QHD.m = sm.clone(); QHD.m.userData.obc = sm.userData.obc; QHD.m.customProgramCacheKey = () => "pnsculpt"; } m = QHD.m; }
      c.material = m; qhdExt(m); const g = c.geometry; if (!g.attributes.aQf) { const A = new Float32Array(g.attributes.position.count * 2); for (let i = 0; i < A.length; i += 2) { A[i] = .35; A[i + 1] = 1000; } g.setAttribute("aQf", new TH.BufferAttribute(A, 2)); } } } }; }
/* the uniforms follow the fight: the feathers ripple harder as the storm builds and on the strike, his storm level brightens the veins, the
   strike flares the sparkles */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) {
    try { if (QZ_FAM(k) && QHD.sh) { const E = PNR.qzE || 0, ab = k === "pn_qtzf", st = (PNR.qzMv && typeof qzPhase === "function" ? qzPhase(PNR.qzMv.u).st : 0) || 0, od = PNR.qzOd, o = od != null && od < .72 ? 1 : 0;
        for (const sh of QHD.sh) { const U = sh.uniforms; if (!U.uQRim) continue; U.uQT.value = t / 1000; U.uQA.value = .04 + .025 * E + .05 * st; U.uQSp.value = 1 + 2 * st + 1.5 * o; U.uQVein.value = .25 + .9 * E + 1.2 * o + st;
          U.uQRim.value.setRGB(ab ? .42 : .12, ab ? .16 : .32, ab ? .7 : .62); U.uQVc.value.setRGB(ab ? 1.2 : .35, ab ? .45 : .75, 1.6); } } } catch (e) {}
    return l0.apply(this, arguments); }; }
/* ---- HDR while he's drawn: stronger bloom, exposure up, the warm key and fill raised (no blue cast up close) ---- */
{ const h0 = pnHdrRender; pnHdrRender = function (r, sc, cam, R0) { if (!QHD.boost || sc !== PNR.sc) return h0.apply(this, arguments);
    const ex = r.toneMappingExposure, bk = PHDR.bk, Ls = sc.children.filter(c => c.isDirectionalLight && c !== PNR.qzFl), I = Ls.map(l => l.intensity);
    try { r.toneMappingExposure = ex * 1.15; PHDR.bk = Math.max(.95, (bk || .6) + .3); if (Ls[0]) Ls[0].intensity = I[0] * 1.3; if (Ls[2]) Ls[2].intensity = I[2] * 1.8; return h0.apply(this, arguments); }
    finally { r.toneMappingExposure = ex; PHDR.bk = bk; Ls.forEach((l, j) => l.intensity = I[j]); } }; }
{ const s0 = pnStaDraw; pnStaDraw = function (ctx, b, q) { QHD.boost = !!(q && QZ_FAM(q.k)); try { return s0.apply(this, arguments); } finally { QHD.boost = false; } }; }
/* ---- the attacks, all out ---- */
const QZ2 = { sp: [], ev: [], last: 0, st0: 0, seed: 1, T: null };
function qzFx2(ctx, b, cx, cy, Lr, T) { if (!PNR.qtzW || !(PNR.qtzW.n > 3) || !PNR.cam) return;
  const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), lo = b && b.lowFx, q = lo ? .45 : 1, ab = PNR.qtzFam === "qtz_f", E = PNR.qzE || 0, od = PNR.qzOd, v = new TH.Vector3();
  const dt = Math.min(.1, (t - (QZ2.last || t)) / 1000); QZ2.last = t; if (QZ2.T != null && T < QZ2.T - .5) { QZ2.sp.length = 0; QZ2.ev.length = 0; } QZ2.T = T;
  const S = []; for (let j = 0; j < PNR.qtzW.n; j++) { v.copy(PNR.qtzW[j]).project(PNR.cam); S.push([cx - v.x * L, cy - v.y * L * .5]); }
  const X = {}; for (const n in PNR.qtzX || {}) { v.copy(PNR.qtzX[n]).project(PNR.cam); X[n] = [cx - v.x * L, cy - v.y * L * .5]; }
  const M = X.mouth || S[S.length - 1], C = ab ? { glow: "rgba(185,95,255,1)", mid: "rgba(235,170,255,1)", core: "rgba(255,240,255,1)", hot: "rgba(255,200,140,1)", wind: "rgba(190,140,255,1)" }
    : { glow: "rgba(90,175,255,1)", mid: "rgba(175,225,255,1)", core: "rgba(255,255,255,1)", hot: "rgba(255,248,210,1)", wind: "rgba(150,210,255,1)" };
  const R = qzRand(((t * 13) | 0) + QZ2.seed++), sp = Math.max(.8, L * .0021), gl = (c, x, y, rr, al) => { if (al <= 0 || rr <= 0) return; ctx.globalAlpha = Math.min(1, al); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
  const P = PNR.qzMv && typeof qzPhase === "function" ? qzPhase(PNR.qzMv.u) : null, st = P ? P.st : 0, gat = P ? P.wu : 0, chg = od != null && od < .38 ? od / .38 : 0, beam = od != null && od >= .38 && od < .72 ? (od - .38) / .34 : null;
  const pan = x => clamp((x - cx) / (L * 1.2), -1, 1), sparks = (x, y, n, s, col, up) => { for (let j = 0; j < n * q; j++) { if (QZ2.sp.length > 520) QZ2.sp.shift(); const an = R() * 6.283, vv = s * (.25 + R()); QZ2.sp.push({ x, y, vx: Math.cos(an) * vv, vy: Math.sin(an) * vv - (up || 0) * s * .7, t0: t, life: 300 + R() * 700, c: R() < .3 ? C.core : col, w: .6 + R() * .9 }); } };
  const bolt = (x0, y0, x1, y1, w, life, fork, kind) => { const nf = 1 + (R() < .6 ? 1 : 0) + (R() < .35 ? 1 : 0), flk = [0]; for (let j = 1; j < nf; j++) flk.push(flk[j - 1] + .1 + R() * .18); QZ2.ev.push({ kind: kind || "b", S: qzBolt(x0, y0, x1, y1, R, .26, 5, lo ? Math.min(1, fork) : fork, w), t0: t, life, flk }); };
  const foes = []; if (b && b.scr && b.Q) b.Q.forEach((qq, i) => { if (qq && qq.side !== b.superSide && b.n[i] > 0 && b.scr[i]) { let px = b.scr[i].x, py = b.scr[i].y; try { const Mi = ctx.getTransform().invertSelf(); px = Mi.a * b.scr[i].x + Mi.c * b.scr[i].y + Mi.e; py = Mi.b * b.scr[i].x + Mi.d * b.scr[i].y + Mi.f; } catch (e) {} foes.push([px, py]); } });
  /* THE STRIKE: a lightning spear from his jaws to the fleet, a blinding impact, two shock rings, a shower of sparks, arcs out of the hit, a scorch */
  if (st > .55 && QZ2.st0 <= .55) { const tg = foes.length ? foes[Math.floor(R() * foes.length)] : [cx + (R() - .5) * L, cy + L * .45];
    bolt(M[0], M[1], tg[0], tg[1], sp * 3.6, 520, 1, "spear"); bolt(M[0], M[1], tg[0] + (R() - .5) * L * .1, tg[1] + (R() - .5) * L * .06, sp * 1.4, 380, 0);
    QZ2.ev.push({ kind: "hit", x: tg[0], y: tg[1], t0: t + 60, life: 1600 }); sparks(tg[0], tg[1], 140, L * .9, C.hot, .4); sparks(M[0], M[1], 30, L * .35, C.mid);
    for (let j = 0; j < (lo ? 3 : 7); j++) { const an = R() * 6.283, rr = L * (.1 + R() * .22); bolt(tg[0], tg[1], tg[0] + Math.cos(an) * rr, tg[1] + Math.sin(an) * rr * .6, sp * 1.1, 260 + R() * 260, 1); }
    try { qzSnd("thunder", 1.1, pan(tg[0])); qzSnd("zap", 1, pan(M[0])); } catch (e) {} if (b) { b.flash = Math.max(b.flash || 0, .22); b.shake = Math.max(b.shake || 0, 12); } }
  QZ2.st0 = st;
  /* THE GATHER: sparks spiral into his jaws, arcs leap from his wings and crest to his mouth */
  const gk = Math.max(gat, chg); if (gk > .05) { for (let j = 0; j < Math.round((4 + 18 * gk) * q * dt * 30); j++) { const an = R() * 6.283, rr = L * (.25 + .35 * R()); if (QZ2.sp.length > 520) QZ2.sp.shift(); QZ2.sp.push({ x: M[0] + Math.cos(an) * rr, y: M[1] + Math.sin(an) * rr * .7, tx: M[0], ty: M[1], sw: (R() < .5 ? 1 : -1) * (1.5 + R()), t0: t, life: 500 + R() * 400, c: R() < .4 ? C.core : C.mid, w: .7 + R() * .8, ins: 1 }); }
    if (R() < (2 + 8 * gk) * dt * q) for (const n of ["wR", "wL", "crest", "wR2", "wL2"]) if (X[n] && R() < .5) bolt(X[n][0], X[n][1], M[0], M[1], sp * (1 + gk), 140 + R() * 120, 1); }
  /* ALWAYS: arcs jump between his coils, static pops along his body, storm winds circle him */
  if (R() < (.8 + 3.5 * E) * dt * q * 2) { const n = S.length; for (let tr = 0; tr < 6; tr++) { const i = Math.floor(R() * n), j = Math.floor(R() * n); if (Math.abs(i - j) < 8) continue; const d = Math.hypot(S[i][0] - S[j][0], S[i][1] - S[j][1]); if (d > L * .07 && d < L * .3) { bolt(S[i][0], S[i][1], S[j][0], S[j][1], sp * (1 + E), 160 + R() * 160, 1); sparks(S[j][0], S[j][1], 6, L * .25, C.mid); try { qzSnd(R() < .5 ? "crackle" : "pop", .6, pan(S[j][0])); } catch (e) {} break; } } }
  if (R() < (3 + 10 * E) * dt * q) { const p = S[Math.floor(R() * S.length)]; QZ2.ev.push({ kind: "pop", x: p[0] + (R() - .5) * L * .03, y: p[1] + (R() - .5) * L * .03, t0: t, life: 180 }); sparks(p[0], p[1], 4, L * .18, C.mid); }
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  { const c0 = S[Math.floor(S.length / 2)], n = lo ? 4 : 9, a0 = t * .00035; ctx.strokeStyle = C.wind;   /* the storm winds: thin streaks circling him */
    for (let j = 0; j < n; j++) { const a = a0 * (1 + j * .07) + j * 2.39, rr = L * (.38 + .1 * Math.sin(j * 1.7 + t * .0004)), len = .5 + .4 * Math.sin(j * 3.1 + t * .0007); ctx.globalAlpha = (.05 + .07 * E) * (.6 + .4 * Math.sin(t * .001 + j)); ctx.lineWidth = Math.max(.6, sp * (.6 + .5 * (j % 3)));
      ctx.beginPath(); ctx.ellipse(c0[0], c0[1], rr, rr * .42, .3 * Math.sin(j), a, a + len); ctx.stroke(); } }
  /* the overdrive: a ring of arcs round him as he charges; through the blast the beam wrapped in a lightning helix shedding sparks */
  if (chg > .2 && R() < chg * 6 * dt * q * 3) { const an = R() * 6.283, rr = L * (.5 + .1 * R()), a2 = an + .4 + R() * .6; bolt(M[0] + Math.cos(an) * rr, M[1] + Math.sin(an) * rr * .55, M[0] + Math.cos(a2) * rr, M[1] + Math.sin(a2) * rr * .55, sp * 1.4, 200, 1); }
  if (beam != null && foes.length) { const xs = foes.map(p => p[0]), yy = foes.reduce((s2, p) => s2 + p[1], 0) / foes.length, x0 = Math.min(...xs) - L * .2, x1 = Math.max(...xs) + L * .2, sw = .5 - .5 * Math.cos(Math.PI * clamp(beam * 1.15, 0, 1)), tx = x1 + (x0 - x1) * sw, ty = yy + Math.sin(beam * 9) * L * .03;
    const fade = Math.min(1, beam / .06) * Math.min(1, (1 - beam) / .12), dx = tx - M[0], dy = ty - M[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    for (const ph of [0, Math.PI]) { ctx.beginPath(); for (let s2 = 0; s2 <= 40; s2++) { const u = s2 / 40, w = Math.sin(u * 22 - t * .02 + ph) * L * .035 * Math.sin(Math.PI * u), x = M[0] + dx * u + nx * w, y = M[1] + dy * u + ny * w; ctx[s2 ? "lineTo" : "moveTo"](x, y); }
      ctx.globalAlpha = .55 * fade; ctx.strokeStyle = C.mid; ctx.lineWidth = sp * 1.4; ctx.stroke(); ctx.globalAlpha = .9 * fade; ctx.strokeStyle = C.core; ctx.lineWidth = sp * .5; ctx.stroke(); }
    if (R() < .8) { const u = R(); sparks(M[0] + dx * u, M[1] + dy * u, 5, L * .3, C.hot, .2); } }
  /* draw every bolt, hit and pop alive this frame */
  for (let k2 = QZ2.ev.length - 1; k2 >= 0; k2--) { const e = QZ2.ev[k2], u = (t - e.t0) / e.life; if (u > 1.3) { QZ2.ev.splice(k2, 1); continue; } if (u < 0) continue;
    if (e.kind === "hit") { const a = Math.max(0, 1 - u), r1 = L * (.05 + .55 * Math.pow(u, .6)), r2 = L * (.02 + .3 * Math.pow(Math.max(0, u - .08), .6));
      gl(C.core, e.x, e.y, L * .09 * Math.max(0, 1 - u * 4), 1); gl(C.glow, e.x, e.y, L * .3 * Math.max(0, 1 - u * 2), .7);   /* the blinding flash */
      ctx.globalAlpha = a * .6; ctx.strokeStyle = C.mid; ctx.lineWidth = sp * 3 * a; ctx.beginPath(); ctx.ellipse(e.x, e.y, r1, r1 * .45, 0, 0, 6.283); ctx.stroke();
      ctx.globalAlpha = a * .45; ctx.strokeStyle = C.core; ctx.lineWidth = sp * 1.5 * a; ctx.beginPath(); ctx.ellipse(e.x, e.y, r2, r2 * .45, 0, 0, 6.283); ctx.stroke();
      gl(C.hot, e.x, e.y, L * .07, .5 * a * a);   /* the scorch, glowing and fading */ continue; }
    if (e.kind === "pop") { const a = 1 - u; gl(C.core, e.x, e.y, L * .012 * (1 + u), a); gl(C.glow, e.x, e.y, L * .035, a * .5); continue; }
    const a = qzFlick(e, u); if (a <= 0) continue;
    for (const s of e.S) { ctx.beginPath(); s.P.forEach((pp, m) => ctx[m ? "lineTo" : "moveTo"](pp[0], pp[1]));
      ctx.globalAlpha = a * .16; ctx.strokeStyle = C.glow; ctx.lineWidth = s.w * 5; ctx.stroke(); ctx.globalAlpha = a * .55; ctx.strokeStyle = C.mid; ctx.lineWidth = s.w * 1.8; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = C.core; ctx.lineWidth = Math.max(.6, s.w * .6); ctx.stroke(); }
    if (e.kind === "spear") { const s = e.S[0].P, end = s[s.length - 1]; gl(C.core, s[0][0], s[0][1], L * .04, a); gl(C.glow, s[0][0], s[0][1], L * .12, a * .6); gl(C.core, end[0], end[1], L * .05, a); } }
  /* sparks: hot streaks with gravity and drag; the gathering ones spiral into his jaws */
  for (let k2 = QZ2.sp.length - 1; k2 >= 0; k2--) { const p = QZ2.sp[k2], u = (t - p.t0) / p.life; if (u >= 1) { QZ2.sp.splice(k2, 1); continue; }
    if (p.ins) { const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy) || 1, s2 = L * (1.2 + 2 * u) * dt; p.px = p.x; p.py = p.y; p.x += dx / d * s2 + (-dy / d) * s2 * .5 * p.sw; p.y += dy / d * s2 + (dx / d) * s2 * .5 * p.sw; if (d < L * .02) { QZ2.sp.splice(k2, 1); continue; } }
    else { p.px = p.x; p.py = p.y; p.vy += L * .8 * dt; p.vx *= Math.pow(.2, dt); p.vy *= Math.pow(.35, dt); p.x += p.vx * dt; p.y += p.vy * dt; }
    ctx.globalAlpha = (1 - u) * .95; ctx.strokeStyle = u < .25 ? C.core : p.c; ctx.lineWidth = Math.max(.5, sp * p.w * (1 - u * .6)); const vx = p.ins ? p.x - p.px : p.vx * .022, vy = p.ins ? p.y - p.py : p.vy * .022, vl = Math.hypot(vx, vy), mx = L * .035, f = vl > mx ? mx / vl : 1;   /* a streak as long as ~1/45 s of flight, whatever the frame rate */
    ctx.beginPath(); ctx.moveTo(p.x - vx * f, p.y - vy * f); ctx.lineTo(p.x, p.y); ctx.stroke(); }
  ctx.restore(); }
{ const st = document.createElement("style"); st.textContent = `.battle canvas.bqz,.battle canvas.bqzfx{pointer-events:none}`; document.head.appendChild(st); }
