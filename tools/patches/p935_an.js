/* ---------- v935 Anima moves (owner: "the top part can just sway really and do damage out of his eye, but the bottom portion should be
   the over kill, he needs to move and unleash a horrible death scream") ----------
   The judge (his upper half) sways slowly where he stands, breathing, and his attacks come out of his eye: it flares before every move
   and the moves start there. The beast (his lower half) is never still: it prowls and heaves behind the fight, lunges at the fleet with
   every attack, and when it screams its jaw drops open on a burning maw, its head thrashes, the scream tears across the field in
   shockwaves with the screen splitting red and blue, and a horrible shriek over a roar fills the room. */
const AN_EYEF = { sup: [.475, .185], up: [.49, .295], sinf: [.45, .37], inf: [.43, .62] };
/* the beast's jaw on each painting (fractions of the picture): the lower jaw's outline, the hinge it drops from */
const AN_JAW = { sinf: { poly: [[.33, .35], [.45, .335], [.56, .31], [.6, .4], [.56, .53], [.45, .565], [.36, .5], [.31, .42]], hinge: [.57, .33], rot: -1 },
  inf: { poly: [[.355, .565], [.44, .55], [.525, .555], [.555, .63], [.51, .75], [.445, .795], [.39, .745], [.345, .635]], hinge: [.44, .55], rot: 0 } };
const AN_JAWC = {};
/* the jaw cut out of the painting with a soft edge, and the same shape as a mask for the maw behind it */
function anJawSpr(f) { const img = anBImgF(f), J = AN_JAW[f]; if (!img || !J) return null; const o = AN_JAWC[f]; if (o && o.img === img) return o;
  try { const w = img.width, h = img.height, mk = document.createElement("canvas"); mk.width = w; mk.height = h; const x = mk.getContext("2d"), off = w * 3, bl = Math.max(4, w * .012);
    x.shadowColor = "#000"; x.shadowBlur = bl; x.shadowOffsetX = -off; x.fillStyle = "#000"; x.beginPath(); J.poly.forEach(([u, v], n) => n ? x.lineTo(u * w + off, v * h) : x.moveTo(u * w + off, v * h)); x.closePath(); x.fill();
    const jaw = document.createElement("canvas"); jaw.width = w; jaw.height = h; const y = jaw.getContext("2d"); y.drawImage(mk, 0, 0); y.globalCompositeOperation = "source-in"; y.drawImage(img, 0, 0);
    const maw = document.createElement("canvas"); maw.width = w; maw.height = h; const z = maw.getContext("2d"); z.drawImage(mk, 0, 0); z.globalCompositeOperation = "source-in"; const [mx, my] = AN_EYEF[f], g = z.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, w * .16);
    g.addColorStop(0, "#ffb070"); g.addColorStop(.25, "#b0200c"); g.addColorStop(.7, "#3a0404"); g.addColorStop(1, "#120000"); z.fillStyle = g; z.fillRect(0, 0, w, h);
    return AN_JAWC[f] = { img, jaw, maw }; } catch (e) { return AN_JAWC[f] = { img, jaw: null, maw: null }; } }
/* how far each attack has the beast lunging (0..1), and how wide its jaw is open */
function anMot(b, A, T) { let lun = 0, opn = 0, scr = -1;
  for (const m of A.ev || []) { const D = m.a === "scream" || m.a === "surge" ? 3.4 : m.a === "hyper" ? 2.2 : 2.4, u = (T - m.t0) / D; if (u < -.15 || u > 1) continue;
    const env = u < 0 ? (u + .15) / .15 * .4 : u < .15 ? .4 + u / .15 * .6 : u < .7 ? 1 : 1 - (u - .7) / .3;
    if (m.a === "scream") { opn = Math.max(opn, env); lun = Math.max(lun, env); if (u >= 0) scr = Math.max(scr, u); }
    else if (m.a === "hyper" || m.a === "molten") { opn = Math.max(opn, env * .75); lun = Math.max(lun, env * .8); }
    else if (m.a === "claw" || m.a === "surge") { lun = Math.max(lun, env * (m.a === "surge" ? .45 : .9)); opn = Math.max(opn, env * .35); } }
  for (const m of b.bmA || []) { const D = (BMV_DUR[m.a] || 2) + .4, u = (T - m.t0) / D; if (u < -.12 || u > 1) continue; const env = u < 0 ? (u + .12) / .12 * .4 : u < .18 ? .4 + u / .18 * .6 : u < .7 ? 1 : 1 - (u - .7) / .3;
    lun = Math.max(lun, env * (m.sig ? 1 : .7)); opn = Math.max(opn, env * (m.sig ? 1 : .45)); if (m.sig && u >= 0) scr = Math.max(scr, u); }
  return { lun: clamp(lun, 0, 1), opn: clamp(opn, 0, 1), scr }; }
/* the death scream's sound: a shriek tearing down over a ragged roar and a rush of breath */
function anScreamSfx() { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, D = 3.2;
    const sh = c.createWaveShaper(), cv = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 4); } sh.curve = cv;
    for (const [f0, f1, ty, a, vib] of [[1500, 520, "sawtooth", .09, 13], [1880, 640, "square", .05, 17], [210, 62, "sawtooth", .26, 23], [148, 44, "square", .16, 29]]) { const o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), fl = c.createBiquadFilter();
      o.type = ty; o.frequency.setValueAtTime(f0 * .8, t); o.frequency.exponentialRampToValueAtTime(f0, t + .22); o.frequency.exponentialRampToValueAtTime(f1, t + D); lfo.frequency.value = vib; lg.gain.value = f0 * .035; lfo.connect(lg); lg.connect(o.frequency);
      fl.type = "bandpass"; fl.Q.value = f0 > 1000 ? 2.5 : .7; fl.frequency.setValueAtTime(f0 * 1.4, t); fl.frequency.exponentialRampToValueAtTime(f1 * 1.6, t + D); o.connect(fl); fl.connect(sh); SFX.bv(sh, t, a, D, 0, .7, .06); o.start(t); lfo.start(t); o.stop(t + D + .1); lfo.stop(t + D + .1); }
    const n = noiseSrc(); n.loop = true; const nf = c.createBiquadFilter(); nf.type = "bandpass"; nf.Q.value = 1.1; nf.frequency.setValueAtTime(2600, t); nf.frequency.exponentialRampToValueAtTime(420, t + D); n.connect(nf); SFX.bv(nf, t, .2, D, 0, .8, .05); n.start(t); n.stop(t + D + .1);
    SFX.blast && SFX.blast(2.8, 0); } catch (e) {} }
{ const a0 = anBack; anBack = function (ctx, b, W, H, t, T, d, lo) { const A = anbInit(b); if (!A) return a0(ctx, b, W, H, t, T, d, lo); const up = A.kind === "up", M = anMot(b, A, T), m0 = Math.min(W, H);
    const pl = A.pl || [], lead = pl.find(e => e[1] && e[2] > .5) || pl[0], Pl = lead && lead[1];
    /* where the painting pivots: the bottom of the judge's body; the beast's maw */
    const fk = lead ? lead[0] : null, E = fk && AN_EYEF[fk], px = Pl ? Pl.cx - Pl.bw / 2 + (E ? E[0] : .5) * Pl.bw : W / 2, py = Pl ? Pl.cy - Pl.bh / 2 + (E ? E[1] : .4) * Pl.bh : H * .3, by = Pl ? Pl.cy + Pl.bh * .45 : H;
    let rot, sx, sy, sc; if (up) { rot = .021 * Math.sin(t * .00045) + .006 * Math.sin(t * .00113); sx = W * .008 * Math.sin(t * .00031); sy = 0; sc = 1 + .01 * Math.sin(t * .0009); }
    else { const th = M.scr >= 0 && M.scr < 1 ? Math.sin(t * .055) * .016 * M.opn + Math.sin(t * .091) * .008 * M.opn : 0; rot = .016 * Math.sin(t * .00052) + th; sx = W * (.022 * Math.sin(t * .00034) + .012 * Math.sin(t * .00071)); sy = H * (.012 * Math.sin(t * .00104) - .025 * M.lun); sc = 1 + .014 * Math.sin(t * .00104) + .11 * M.lun; }
    ctx.save(); const ox = up ? Pl ? Pl.cx : W / 2 : px, oy = up ? by : py; ctx.translate(ox + sx, oy + sy); ctx.rotate(rot); ctx.scale(sc, sc); ctx.translate(-ox, -oy);
    try { a0(ctx, b, W, H, t, T, d, lo); } catch (e) {}
    /* the jaw: the maw shows as it drops, burning, and the jaw comes down over it */
    if (!up && M.opn > .01 && A.box) for (const [f, P2, a] of A.pl || []) { if (!P2 || !(a > 0) || !AN_JAW[f]) continue; const S = anJawSpr(f); if (!S || !S.jaw) continue; const J = AN_JAW[f], x0 = P2.cx - P2.bw / 2, y0 = P2.cy - P2.bh / 2, hx = x0 + J.hinge[0] * P2.bw, hy = y0 + J.hinge[1] * P2.bh, o = M.opn, fa = (A.fade == null ? 1 : A.fade) * a;
      ctx.globalAlpha = fa * Math.min(1, o * 2.5); ctx.drawImage(S.maw, x0, y0, P2.bw, P2.bh);
      if (!lo) { const [mx, my] = AN_EYEF[f]; ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fa * o * (.55 + .25 * Math.sin(t * .03)); const r = P2.bw * (.05 + .07 * o); ctx.drawImage(glowSprite("rgba(255,110,40,1)"), x0 + mx * P2.bw - r, y0 + (my + .03 * o) * P2.bh - r, r * 2, r * 2); ctx.globalAlpha = fa * o * .7; ctx.drawImage(glowSprite("rgba(255,240,210,1)"), x0 + mx * P2.bw - r * .4, y0 + (my + .03 * o) * P2.bh - r * .4, r * .8, r * .8); ctx.globalCompositeOperation = "source-over"; }
      ctx.save(); ctx.globalAlpha = fa; ctx.translate(hx, hy + o * P2.bh * .085); ctx.rotate(J.rot * o * .13); ctx.translate(-hx, -hy); ctx.drawImage(S.jaw, x0, y0, P2.bw, P2.bh); ctx.restore(); }
    ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    /* his eye (the judge) or the maw (the beast), where it is on screen now: the attacks come from there */
    if (Pl && E) { const v = [px - ox, py - oy], c = Math.cos(rot), s = Math.sin(rot), ex = ox + sx + (v[0] * c - v[1] * s) * sc, ey = oy + sy + (v[0] * s + v[1] * c) * sc + (up ? 0 : M.opn * Pl.bh * .03); A.eye = { x: ex, y: ey }; A.src = A.eye;
      if (up && !lo) { let ch = 0; for (const m of b.bmA || []) { const u = (T - m.t0) / ((BMV_DUR[m.a] || 2) + .4); if (u > -.2 && u < .5) ch = Math.max(ch, u < 0 ? 1 + u * 5 : 1 - u * 2); }
        for (const m of A.ev || []) { const u = T - m.t0; if (u > -.5 && u < 1.2) ch = Math.max(ch, u < 0 ? 1 + u * 2 : 1 - u / 1.2); }
        const pu = .3 + .12 * Math.sin(t * .004) + .7 * ch, r = m0 * (.03 + .05 * ch); ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = clamp(pu, 0, 1); ctx.drawImage(glowSprite("rgba(200,230,255,1)"), ex - r, ey - r, r * 2, r * 2); ctx.globalAlpha = clamp(pu * .9, 0, 1); ctx.drawImage(glowSprite("rgba(255,255,255,1)"), ex - r * .35, ey - r * .35, r * .7, r * .7);
          if (ch > .3) { ctx.globalAlpha = (ch - .3) * .9; ctx.strokeStyle = "rgba(220,240,255,1)"; ctx.lineWidth = 1.5 * d; for (let j = 0; j < 10; j++) { const g = j / 10 * TAU + t * .002, r1 = r * (1.6 + (1 - ch) * 2), r2 = r * .6; ctx.beginPath(); ctx.moveTo(ex + Math.cos(g) * r1, ey + Math.sin(g) * r1); ctx.lineTo(ex + Math.cos(g) * r2, ey + Math.sin(g) * r2); ctx.stroke(); } } ctx.restore(); } }
    /* the scream itself: rings tearing out of the maw, the field splitting red and blue, the scream's breath */
    if (!up && M.scr >= 0 && M.scr < 1 && A.eye) { const u = M.scr, ex = A.eye.x, ey = A.eye.y, a = Math.min(1, u / .06, (1 - u) / .3);
      if (!A.scrS || T - A.scrS > 4) { A.scrS = T; anScreamSfx(); b.shake = Math.max(b.shake || 0, 30 * d); b.flash = Math.max(b.flash || 0, .5); b.slowUntil = Math.max(b.slowUntil || 0, t + 2600); }
      b.shake = Math.max(b.shake || 0, 14 * d * a * M.opn); ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let j = 0; j < 6; j++) { const k = (u * 2.6 + j / 6) % 1, r = Math.hypot(W, H) * k; ctx.globalAlpha = a * (1 - k) * .55; ctx.strokeStyle = j % 2 ? "rgba(255,90,42,1)" : "rgba(255,220,190,1)"; ctx.lineWidth = (10 * (1 - k) + 2) * d; ctx.beginPath(); ctx.ellipse(ex, ey, r, r * .62, 0, 0, TAU); ctx.stroke(); }
      if (!lo) { const Pf = (A.pl || []).find(e => e[1] && e[2] > .5), P3 = Pf && Pf[1], img = P3 && anBImgF(Pf[0]); if (img) { const o2 = (6 + 10 * M.opn) * d * a; ctx.globalAlpha = .18 * a; ctx.save(); ctx.translate(o2, 0); ctx.drawImage(glowSprite("rgba(255,40,40,1)"), ex - m0 * .9, ey - m0 * .7, m0 * 1.8, m0 * 1.4); ctx.restore(); ctx.save(); ctx.translate(-o2, 0); ctx.drawImage(glowSprite("rgba(60,90,255,1)"), ex - m0 * .9, ey - m0 * .7, m0 * 1.8, m0 * 1.4); ctx.restore(); }
        for (let j = 0; j < 28; j++) { const g = j / 28 * TAU + (j % 3) * .07, k = (u * 3.1 + (j * 7 % 11) / 11) % 1, r1 = m0 * (.12 + 1.1 * k), r2 = r1 + m0 * (.1 + .12 * (1 - k)); ctx.globalAlpha = a * (1 - k) * .7; ctx.strokeStyle = j % 4 ? "rgba(255,150,90,1)" : "rgba(255,255,255,1)"; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.moveTo(ex + Math.cos(g) * r1, ey + Math.sin(g) * r1 * .7); ctx.lineTo(ex + Math.cos(g) * r2, ey + Math.sin(g) * r2 * .7); ctx.stroke(); } }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = a * .22 * (1 - u); const vg = ctx.createRadialGradient(W / 2, H / 2, m0 * .25, W / 2, H / 2, Math.max(W, H) * .75); vg.addColorStop(0, "rgba(120,0,0,0)"); vg.addColorStop(1, "rgba(150,0,0,1)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); ctx.restore(); } }; }
