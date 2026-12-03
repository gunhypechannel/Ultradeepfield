/* ---------- v982 Anima, devastating (owner: "cant we remaster anima chains and align his attacks better with his eyes and make way more
   unique attacks... he looks kinda grainy and wavy and weird... I want him to be convincing and devastatingly impressive") ----------
   No more wave: his paintings are drawn whole and clean (the strip haze of v973 made them ripple); the paintings and close-ups are
   de-grained. The chains are real forged links now, rendered in 3D once (polished gold, lit, with depth) and laid along every chain.
   Every one of his eleven attacks has its own spectacle, thrown from his eyes, crown, halo, heart, chains or maw: */
const AN_DUR = { seals: 2.6, halo: 2.4, rain: 2.6, lances: 2.6, throw: 2.6, wheel: 3.6, crush: 2.4, serpents: 2.6, shards: 2.4, wave: 2.4, nova: 3.6 };
const AN_WU = { seals: .35, halo: .38, rain: .35, lances: .32, throw: .35, wheel: .5, crush: .3, serpents: .3, shards: .3, wave: .35, nova: .48 };
const anDur = a => AN_DUR[a] || BMV_DUR[a] || 2.5;
/* 1. the chain link, rendered once in 3D: a long oval of polished gold, face-on and edge-on, cold and red-hot */
let AN_L3 = undefined;
function anLinks3D() { if (AN_L3 !== undefined) return AN_L3; AN_L3 = null; if (!TH) return null;
  try { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const r = new TH.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setClearColor(0, 0); r.outputEncoding = TH.sRGBEncoding; r.toneMapping = TH.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    const sc = new TH.Scene(); const l1 = new TH.DirectionalLight(0xffe2a8, 1.5); l1.position.set(-2, 4, 5); sc.add(l1); const l2 = new TH.DirectionalLight(0xff9a40, .7); l2.position.set(3, -3, 2); sc.add(l2); const l3 = new TH.PointLight(0xfff4d0, 1.4, 6); l3.position.set(-.6, .8, 1.6); sc.add(l3); sc.add(new TH.AmbientLight(0x2a1404, .35));
    const a = .62, ro = .4, P = 4 * a + 2 * Math.PI * ro;
    class Stad extends TH.Curve { getPoint(t, tg = new TH.Vector3()) { let s = t * P; if (s < 2 * a) return tg.set(-a + s, ro, 0); s -= 2 * a; if (s < Math.PI * ro) { const q = s / ro; return tg.set(a + Math.sin(q) * ro, Math.cos(q) * ro, 0); } s -= Math.PI * ro; if (s < 2 * a) return tg.set(a - s, -ro, 0); s -= 2 * a; const q = s / ro; return tg.set(-a - Math.sin(q) * ro, -Math.cos(q) * ro, 0); } }
    const geo = new TH.TubeGeometry(new Stad(), 96, .15, 14, true), cam = new TH.OrthographicCamera(-1.25, 1.25, .625, -.625, .1, 20); cam.position.set(0, 0, 6); cam.lookAt(0, 0, 0);
    const out = {}; for (const hot of [0, 1]) { const m = new TH.MeshStandardMaterial(hot ? { color: 0xc04010, emissive: 0xd02a04, emissiveIntensity: .9, metalness: .5, roughness: .4 } : { color: 0xa8701c, metalness: .7, roughness: .3 }), me = new TH.Mesh(geo, m); sc.add(me);
      for (const edge of [0, 1]) { me.rotation.set(edge ? Math.PI / 2 - .25 : .38, 0, 0); r.render(sc, cam); const c = document.createElement("canvas"); c.width = 256; c.height = 128; c.getContext("2d").drawImage(cv, 0, 0); out[(edge ? "e" : "f") + (hot ? "h" : "")] = c; }
      sc.remove(me); m.dispose(); }
    geo.dispose(); r.dispose(); try { r.forceContextLoss(); } catch (e) {} AN_L3 = out; } catch (e) { AN_L3 = null; } return AN_L3; }
{ const ld0 = anLinkDraw; anLinkDraw = function (ctx, s, edge, hot) { const L = anLinks3D(); if (!L) return ld0(ctx, s, edge, hot); const c = L[(edge ? "e" : "f") + (hot ? "h" : "")], w = s * 1.8; ctx.drawImage(c, -w / 2, -w / 4, w, w / 2); }; }
/* his eyes, measured again on the full-size paintings (the owner: "the glow in animal eyes are not lined up correctly") */
AN_LM.sl.eyes = [[.386, .262], [.441, .266]]; AN_LM.sl.mouth = [.42, .35]; AN_LM.inf.eyes = [[.356, .412], [.422, .414]];
/* 2. the spectacle of each attack */
function anMvDraw(ctx, b, scr, T, W, H, d, lo, t) { const R = anMain(b); if (!R) return false; const L = AN_LM[R.k], m0 = Math.min(W, H), judge = R.k === "su" || R.k === "up" || R.k === "se" || R.k === "aw";
  const P = p => anPt(b, ctx, R.k, p), E = L.eyes.map(P).filter(Boolean); if (!E.length) return false; const Ec = { x: E.reduce((s, p) => s + p.x, 0) / E.length, y: E.reduce((s, p) => s + p.y, 0) / E.length };
  const M = P(L.mouth) || Ec, C = P(L.crown) || Ec, Ht = P(L.heart) || Ec, Hl = P(L.halo) || Ec, Hr = (() => { const q = P([L.halo[0] + L.halo[2], L.halo[1]]); return q ? Math.hypot(q.x - Hl.x, q.y - Hl.y) : m0 * .3; })();
  const foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== b.superSide && b.n[i] > 0 && scr[i]) { foes.push(i); fx.push(scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const G1 = judge ? "rgba(255,214,120,1)" : "rgba(255,110,40,1)", G2 = judge ? "rgba(200,235,255,1)" : "rgba(255,210,120,1)", HOT = "rgba(255,250,235,1)", VIO = "rgba(170,90,255,1)";
  const gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 40); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 14); };
  const rnd = (s, j) => { const v = Math.sin(s * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const pick = (m, j) => fx.length ? fx[Math.floor(rnd(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * rnd(m.seed, j)), y: H * .8 };
  const line = (pts, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], j) => ctx[j ? "lineTo" : "moveTo"](x, y)); ctx.stroke(); };
  const beam = (x0, y0, x1, y1, w, a) => { for (const [k, c] of [[2.6, G1], [1.3, G2], [.45, HOT]]) line([[x0, y0], [x1, y1]], w * k, c, a * (k > 2 ? .45 : 1)); };
  const bolt = (x0, y0, x1, y1, sd, w, c, a) => { const n = 10, pts = []; for (let q = 0; q <= n; q++) { const f = q / n, j = q && q < n ? (rnd(sd, q) - .5) * Math.hypot(x1 - x0, y1 - y0) * .14 : 0; pts.push([x0 + (x1 - x0) * f + j, y0 + (y1 - y0) * f + j * .4]); } line(pts, w * 2.6, c, a * .4); line(pts, w, HOT, a); };
  const RUNE = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const m of b.bmA || []) { if (!AN_DUR[m.a]) continue; const D = anDur(m.a), u = (T - m.t0) / D, wu = AN_WU[m.a]; if (u < 0 || u > 1.05) continue;
    const once = (k, f) => { if (!m[k]) { m[k] = 1; f(); } }, fade = Math.min(1, u / .06, (1.05 - u) / .18), v = clamp((u - wu) / (1 - wu), 0, 1), up = clamp(u / wu, 0, 1);
    once("snd", () => { try { if (m.sig) { SFX.charge(0); setTimeout(() => { try { SFX.megaBeam(0); } catch (e) {} }, D * wu * 1000); } else mimSfx(/serpents|crush/.test(m.a) ? "whip" : "hum", 0); } catch (e) {} if (m.sig) bVoice(b, "sig"); bossAct(b, m.a, t); });
    const hitIf = (test, size) => { const hit = m.h982 || (m.h982 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 90, size, Object.keys(hit).length % 3 === 1); }); };
    const strike = (s, f) => { if (u >= wu) once("strk", () => { big(s); try { SFX.blast(Math.min(2.8, 1.4 + s / 14), 0); } catch (e) {} if (b.alive) b.alive.rec = Math.max(b.alive.rec || 0, .9); if (f) f(); }); };
    switch (m.a) {
      case "seals": { /* Glyph Prison: rings of runes spin out of his eyes, fly to the fleet and fall as cages that close */
        const n = Math.min(3, Math.max(1, fx.length)); for (let j = 0; j < n; j++) { const Tg = pick(m, j), fl = clamp((u - wu) / .2, 0, 1), x = Ec.x + (Tg.x - Ec.x) * fl, y = Ec.y + (Tg.y - Ec.y) * fl, cl = clamp((u - wu - .2) / .3, 0, 1), rr = m0 * (.11 - .05 * cl) * (fl < 1 ? .5 + .5 * fl : 1);
          ctx.save(); ctx.font = `${Math.round(m0 * .03)}px serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "rgba(255,230,160,1)"; ctx.shadowColor = G1; ctx.shadowBlur = 10 * d;
          const rows = fl < 1 ? 1 : 4; for (let k = 0; k < rows; k++) { const yy = y - k * m0 * .045 * cl, a0 = t * .003 * (k % 2 ? -1 : 1) + j; ctx.globalAlpha = fade * (.9 - k * .15); ctx.strokeStyle = G1; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.ellipse(x, yy, rr, rr * .32, 0, 0, TAU); ctx.stroke();
            for (let q = 0; q < 10; q++) { const a = a0 + q / 10 * TAU; ctx.fillText(RUNE[(q + k * 3 + j) % RUNE.length], x + Math.cos(a) * rr, yy + Math.sin(a) * rr * .32); } }
          if (cl > 0) for (let q = 0; q < 6; q++) { const a = t * .002 + q / 6 * TAU; line([[x + Math.cos(a) * rr, y + Math.sin(a) * rr * .32], [x + Math.cos(a) * rr, y - 3 * m0 * .045 * cl + Math.sin(a) * rr * .32]], 1.5 * d, G2, fade * .8); }
          ctx.restore(); ctx.globalCompositeOperation = "lighter"; if (u < wu) { for (const e of E) gl(G2, e.x, e.y, m0 * .05 * up, up); }
          if (cl >= 1) { gl(HOT, x, y, m0 * .12 * (1.3 - (u - wu - .5)), fade); if (!m["s" + j]) { m["s" + j] = 1; big(9); hitIf(p => Math.hypot(p.x - x, p.y - y) < m0 * .14, 1.5); } } }
        break; }
      case "halo": { /* Halo Lance: the halo ignites, a lance gathers between his eyes, then the beam sweeps the field and leaves it burning */
        const k = Math.min(1, up * 1.2); ctx.globalAlpha = fade * k; ctx.strokeStyle = G1; ctx.lineWidth = 5 * d * k; ctx.beginPath(); ctx.ellipse(Hl.x, Hl.y, Hr, Hr * .9, 0, -Math.PI * k, Math.PI * k); ctx.stroke(); gl(G1, Hl.x, Hl.y - Hr, m0 * .06 * k, fade);
        if (u < wu) { const L2 = m0 * .18 * up; beam(Ec.x - L2, Ec.y, Ec.x + L2, Ec.y, 3 * d * up, fade); gl(HOT, Ec.x, Ec.y, m0 * .06 * up, up); break; }
        strike(14); const xs = W * (-.1 + 1.2 * shvEz(v / .75)), P2 = { x: xs, y: my + Math.sin(v * 5) * H * .03 }; beam(Ec.x, Ec.y, P2.x, P2.y, 9 * d * (1 - v * .4), fade); gl(HOT, Ec.x, Ec.y, m0 * .07, fade); gl(G1, P2.x, P2.y, m0 * .1, fade);
        m.trail = m.trail || []; m.trail.push([P2.x, P2.y]); if (m.trail.length > 60) m.trail.shift(); line(m.trail, 10 * d, G1, fade * .35); line(m.trail, 3 * d, HOT, fade * .5); hitIf(p => p.x < P2.x + W * .05, 1.7); break; }
      case "rain": { /* Judgment Rain: his eyes lift, the sky splits along its whole width and spears of light fall on every ship */
        for (const e of E) gl(G2, e.x, e.y - m0 * .01 * up, m0 * .05 * (up + .3), fade);
        const sp = clamp(u / wu, 0, 1), fy = H * .04; line([[W / 2 - W * .6 * sp, fy], ...[...Array(9)].map((_, q) => [W / 2 + (q - 4) / 4 * W * .6 * sp, fy + (rnd(m.seed, q) - .5) * H * .03]), [W / 2 + W * .6 * sp, fy]], 7 * d, G1, fade * .8); gl(HOT, W / 2, fy, W * .3 * sp, fade * .5);
        if (u < wu) break; strike(9); const n = lo ? 12 : 30;
        for (let j = 0; j < n; j++) { const Tg = pick(m, j), dl = rnd(m.seed + 5, j) * .45, q = (v - dl) / .25; if (q < 0) continue; const x0 = Tg.x - H * .25, y0 = fy;
          if (q < 1) { const x = x0 + (Tg.x - x0) * q, y = y0 + (Tg.y - y0) * q, ux = (Tg.x - x0), uy = (Tg.y - y0), ul = Math.hypot(ux, uy); line([[x - ux / ul * 40 * d, y - uy / ul * 40 * d], [x, y]], 3 * d, G1, fade); gl(HOT, x, y, 6 * d, 1); }
          else if (q < 1.8) { const e = (q - 1) / .8; gl(G1, Tg.x, Tg.y, m0 * .05 * (.5 + e), 1 - e); if (!m["r" + j]) { m["r" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.2, j % 3 === 0); } } }
        break; }
      case "lances": { /* Crown Lances: the crown's spires blaze, tear free, arc into the sky and dive on the ships */
        const n = 7; for (let j = 0; j < n; j++) { const sx = C.x + (j - 3) * m0 * .03, sy = C.y - m0 * .02; gl(G1, sx, sy, m0 * .025 * up, fade * up);
          if (u < wu) continue; const Tg = pick(m, j), q = clamp((v - j * .04) / .55, 0, 1), cx2 = sx + (j - 3) * W * .1, cy2 = -H * .15; if (q <= 0) continue; strike(10);
          const at = f => [(1 - f) * (1 - f) * sx + 2 * (1 - f) * f * cx2 + f * f * Tg.x, (1 - f) * (1 - f) * sy + 2 * (1 - f) * f * cy2 + f * f * Tg.y];
          if (q < 1) { const tr = []; for (let s = 0; s < 8; s++) tr.push(at(Math.max(0, q - s * .03))); line(tr, 4 * d, G1, fade); line(tr.slice(0, 3), 2 * d, HOT, fade); gl(HOT, tr[0][0], tr[0][1], 8 * d, 1); }
          else { const e = clamp((v - j * .04 - .55) / .3, 0, 1); gl(G1, Tg.x, Tg.y, m0 * .07 * (.4 + e), 1 - e); if (!m["l" + j]) { m["l" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.4, 1); } } }
        break; }
      case "throw": { /* Ring of Ages: a ring of hours forms over his heart, and is hurled spinning across the fleet */
        const fl = clamp(v / .6, 0, 1), x = Ht.x + (mx - Ht.x) * shvEzo(fl), y = Ht.y + (my - Ht.y) * shvEzo(fl), rr = m0 * (.04 + .08 * up + .4 * fl), sp = t * .006;
        ctx.globalAlpha = fade; ctx.strokeStyle = G1; ctx.lineWidth = 4 * d; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * .34, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = HOT; ctx.lineWidth = 1.5 * d; ctx.stroke();
        for (let q = 0; q < 12; q++) { const a = sp + q / 12 * TAU, c = Math.cos(a), s = Math.sin(a); line([[x + c * rr * .85, y + s * rr * .34 * .85], [x + c * rr * 1.08, y + s * rr * .34 * 1.08]], 3 * d, G1, fade); }
        gl(G1, x, y, rr * .5, fade * .4); if (u >= wu) { strike(11); hitIf(p => Math.hypot((p.x - x) / rr, (p.y - y) / (rr * .34)) < 1.15, 1.6); } break; }
      case "wheel": { /* The Wheel of Eternity: the sky dims; a vast wheel of runes turns behind him; his eyes fire, the spokes become beams */
        ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .5 * Math.min(1, u / .2) * fade; ctx.fillStyle = "rgba(6,4,14,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.globalCompositeOperation = "lighter";
        const RR = Math.hypot(W, H) * .5 * shvEz(Math.min(1, u / .4)), rot = t * .0009 + u * 2; for (const [f, w2] of [[1, 4], [.72, 3], [.45, 2]]) { ctx.globalAlpha = fade * .8; ctx.strokeStyle = G1; ctx.lineWidth = w2 * d; ctx.beginPath(); ctx.arc(Hl.x, Hl.y, RR * f, 0, TAU); ctx.stroke(); }
        ctx.save(); ctx.font = `${Math.round(m0 * .035)}px serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "rgba(255,226,150,1)"; for (let q = 0; q < 24; q++) { const a = rot + q / 24 * TAU; ctx.globalAlpha = fade * .85; ctx.fillText(RUNE[q], Hl.x + Math.cos(a) * RR * .86, Hl.y + Math.sin(a) * RR * .86); } ctx.restore(); ctx.globalCompositeOperation = "lighter";
        const fire = u >= wu; for (let q = 0; q < 12; q++) { const a = rot + q / 12 * TAU; if (fire && q % 2 === 0) beam(Hl.x + Math.cos(a) * RR * .2, Hl.y + Math.sin(a) * RR * .2, Hl.x + Math.cos(a) * RR * 1.4, Hl.y + Math.sin(a) * RR * 1.4, 4 * d, fade * .8); else line([[Hl.x + Math.cos(a) * RR * .45, Hl.y + Math.sin(a) * RR * .45], [Hl.x + Math.cos(a) * RR, Hl.y + Math.sin(a) * RR]], 2 * d, G1, fade * .6); }
        for (const e of E) gl(HOT, e.x, e.y, m0 * (.04 + .06 * up), fade);
        if (fire) { strike(26, () => { try { SFX.megaBeam && SFX.megaBeam(0); } catch (e) {} }); E.forEach((e, j) => { const sw = (j ? -1 : 1) * (v * 1.6 - .8), tx = mx + sw * W * .6; beam(e.x, e.y, tx, my, 7 * d, fade); }); if (v > .3) hitIf(() => true, 2.4); if (v > .25 && v < .4) gl(HOT, W / 2, H / 2, Math.hypot(W, H) * .6, (1 - (v - .25) / .15) * .6); }
        break; }
      case "crush": { /* Chain Crush: his chains lash out of the painting, coil round the ships and smash them together */
        const anc = L.chains.map(c => P(c[c.length - 1]) || P(c[0])).filter(Boolean); if (!anc.length) anc.push({ x: 0, y: H * .2 }); const n = Math.min(3, Math.max(1, fx.length));
        for (let j = 0; j < n; j++) { const A0 = anc[j % anc.length], Tg = pick(m, j), ext = clamp(v / .45, 0, 1), tx = A0.x + (Tg.x - A0.x) * shvEzo(ext), ty = A0.y + (Tg.y - A0.y) * shvEzo(ext);
          if (u < wu) { gl(G1, A0.x, A0.y, m0 * .05 * up, up); continue; } ctx.globalCompositeOperation = "source-over"; anLinks(ctx, A0.x, A0.y, tx, ty, Math.max(5 * d, m0 * .022), fade, t * .001);
          if (ext >= 1) { const wr = clamp((v - .45) / .25, 0, 1), rr = m0 * .07 * (1 - .4 * wr); for (let q = 0; q < 8; q++) { const a = q / 8 * TAU + t * .004, a2 = a + TAU / 8; anLinks(ctx, Tg.x + Math.cos(a) * rr, Tg.y + Math.sin(a) * rr * .5, Tg.x + Math.cos(a2) * rr, Tg.y + Math.sin(a2) * rr * .5, Math.max(4 * d, m0 * .016), fade, 0); }
            ctx.globalCompositeOperation = "lighter"; if (wr >= 1 && !m["c" + j]) { m["c" + j] = 1; big(13); aexBoom(b, Tg.x, Tg.y, t, 1.8, 1); hitIf(p => Math.hypot(p.x - Tg.x, p.y - Tg.y) < m0 * .15, 1.6); } }
          ctx.globalCompositeOperation = "lighter"; }
        if (u >= wu) once("whip2", () => { try { mimSfx("whip", 0); } catch (e) {} }); break; }
      case "serpents": { /* Chained Fury: serpents of fire pour out of his maw and hunt the ships down */
        gl(G1, M.x, M.y, m0 * .06 * (up + .4), fade); if (u < wu) break; strike(8); const n = Math.min(5, Math.max(2, fx.length));
        for (let j = 0; j < n; j++) { const Tg = pick(m, j + 2), q = clamp((v - j * .06) / .6, 0, 1), sd = m.seed + j; if (q <= 0) continue; const at = f => { const x = M.x + (Tg.x - M.x) * f, y = M.y + (Tg.y - M.y) * f, nx = -(Tg.y - M.y), ny = Tg.x - M.x, nl = Math.hypot(nx, ny) || 1, w = Math.sin(f * 9 + t * .008 + sd) * m0 * .05 * Math.sin(f * Math.PI); return [x + nx / nl * w, y + ny / nl * w]; };
          const seg = 16; for (let s = seg; s >= 0; s--) { const f = Math.max(0, q - s * .022), [x, y] = at(f); gl(s ? G1 : HOT, x, y, (s ? (12 - s * .55) : 14) * d, fade * (1 - s / seg * .7)); } const [hx, hy] = at(q); gl("rgba(255,255,200,1)", hx - 3 * d, hy - 2 * d, 3 * d, 1); gl("rgba(255,255,200,1)", hx + 3 * d, hy - 2 * d, 3 * d, 1);
          if (q >= 1 && !m["v" + j]) { m["v" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.5, 1); hitIf(p => Math.hypot(p.x - Tg.x, p.y - Tg.y) < m0 * .1, 1.4); } }
        break; }
      case "shards": { /* Shattered Bonds: his chains burst; the broken links fly into the fleet like shrapnel */
        const pts = []; for (const c of L.chains) for (let j = 0; j < 6; j++) { const i = Math.min(c.length - 2, Math.floor(j / 6 * (c.length - 1))), f = (j / 6 * (c.length - 1)) % 1, p = P([c[i][0] + (c[i + 1][0] - c[i][0]) * f, c[i][1] + (c[i + 1][1] - c[i][1]) * f]); if (p) pts.push(p); }
        if (u < wu) { for (const p of pts) gl(G1, p.x + (rnd(t * .01, p.x) - .5) * 4 * d, p.y, m0 * .025 * up, up); break; } strike(12);
        pts.forEach((p, j) => { const Tg = pick(m, j), q = clamp((v - (j % 5) * .03) / .5, 0, 1); if (q <= 0) return; const x = p.x + (Tg.x - p.x) * q, y = p.y + (Tg.y - p.y) * q - Math.sin(q * Math.PI) * H * .08;
          if (q < 1) { line([[x, y], [x - (Tg.x - p.x) * .06, y - (Tg.y - p.y) * .06]], 3 * d, G1, fade * .7); ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.translate(x, y); ctx.rotate(t * .01 + j); anLinkDraw(ctx, Math.max(5 * d, m0 * .018), j % 2, 1); ctx.restore(); }
          else if (!m["h" + j]) { m["h" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.1, j % 4 === 0); hitIf(q2 => Math.hypot(q2.x - Tg.x, q2.y - Tg.y) < m0 * .08, 1.2); } }); break; }
      case "wave": { /* Dimensional Roar: his maw opens, space buckles in rings that roll out over the fleet */
        gl(G1, M.x, M.y, m0 * .08 * (up + .3), fade); gl(HOT, M.x, M.y, m0 * .03 * up, fade); if (u < wu) break; strike(12, () => { try { levRoar(); } catch (e) {} });
        for (let k = 0; k < 4; k++) { const q = clamp((v - k * .1) / .6, 0, 1); if (q <= 0 || q >= 1) continue; const rr = Math.hypot(W, H) * q; ctx.globalAlpha = fade * (1 - q); ctx.strokeStyle = k % 2 ? VIO : G1; ctx.lineWidth = (18 - k * 3) * d * (1 - q); ctx.beginPath(); ctx.arc(M.x, M.y, rr, 0, TAU); ctx.stroke(); ctx.strokeStyle = HOT; ctx.lineWidth = 2 * d; ctx.stroke(); if (k === 0) hitIf(p => Math.hypot(p.x - M.x, p.y - M.y) < rr, 1.5); if (!m["w" + k] && q > .05) { m["w" + k] = 1; big(7); } }
        break; }
      case "nova": { /* The Dimensional Scream: his eyes and maw blaze, reality cracks out from his mouth, and a beam the width of the sky falls on the fleet */
        for (const e of E) gl(HOT, e.x, e.y, m0 * (.03 + .05 * up), fade); gl(G1, M.x, M.y, m0 * (.06 + .14 * up), fade);
        ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .45 * Math.min(1, u / .3) * fade; ctx.fillStyle = "rgba(40,0,0,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.globalCompositeOperation = "lighter";
        const cr = Math.min(1, u / wu); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + .3, pts = [[M.x, M.y]]; let x = M.x, y = M.y, aa = a; for (let q = 0; q < 8 * cr; q++) { aa += (rnd(m.seed + k, q) - .5) * .9; x += Math.cos(aa) * m0 * .07; y += Math.sin(aa) * m0 * .07; pts.push([x, y]); } line(pts, 4 * d, VIO, fade * .6); line(pts, 1.5 * d, HOT, fade); }
        if (u < wu) { if (u > wu * .5) once("roar", () => { try { levRoar(); } catch (e) {} }); break; } strike(30); const bw = W * (.06 + .2 * Math.min(1, v / .3)) * (v > .8 ? (1 - v) / .2 : 1);
        ctx.globalAlpha = fade * .9; for (const [k, c] of [[1, G1], [.55, G2], [.25, HOT]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(M.x - bw * k * .2, M.y); ctx.lineTo(M.x + bw * k * .2, M.y); ctx.lineTo(mx + bw * k, my + H * .1); ctx.lineTo(mx - bw * k, my + H * .1); ctx.closePath(); ctx.fill(); }
        gl(HOT, mx, my, W * .4 * Math.min(1, v / .4), fade * .8); hitIf(() => true, 2.6); break; }
    } }
  ctx.restore(); return true; }
/* his attacks are his own now: drawn from his body, not the shared moves */
{ const d0 = bmvDraw; bmvDraw = function (ctx, b, scr, T, W, H, d, lo, t) { const k = epicKey(b); if ((k === "anU" || k === "anI") && b.anPics && b.anPics.length && anMain(b)) { b.scr = scr; let ok = false; try { ok = anMvDraw(ctx, b, scr, T, W, H, d, lo, t); } catch (e) {} if (ok) return; } return d0(ctx, b, scr, T, W, H, d, lo, t); }; }
/* ---------- v982 the Advisor never talks over herself (owner: "Advisor lines getting cut off by others, when I got on it said commander
   free spin on the glyph wheel, welcome and then got cut off and another line start playing. I thought we fixed that") ----------
   v464 queued only the lines that came through sbSay; every other caller of her hologram (with force) went straight to speak(), which
   stops whatever she is saying. Now every hologram line waits: while a line is playing, the next ones queue in order (the same line is
   never queued twice, a line older than 25 s is dropped) and each starts a beat after the last one ends, its text shown with its voice. */
{ const h0 = advHolo, busy = () => { const a = VOICE.au; return !!(a && !a.paused && !a.ended && a.currentTime < (a.duration || 1e9) - .05); };
  const pump = () => { const Q = G.vq = (G.vq || []).filter(n => Date.now() - n.at < 25000); if (!Q.length) { G.vqOn = 0; return; } if (busy()) { setTimeout(pump, 350); return; }
    const n = Q.shift(); setTimeout(() => { try { h0(n.line, n.force); } catch (e) {} finally { setTimeout(pump, 600); } }, 450); };
  advHolo = function (line, force) { try { if (busy() && line && G.holoCur && G.holoCur !== line && force !== "arch" && VOICE.on && !(typeof AU !== "undefined" && AU.muted)) {
        const Q = G.vq || (G.vq = []); if (!Q.some(n => n.line === line)) Q.push({ line, force, at: Date.now() }); if (Q.length > 5) Q.shift(); if (!G.vqOn) { G.vqOn = 1; setTimeout(pump, 350); } return; } } catch (e) {}
    return h0.apply(this, arguments); }; }
