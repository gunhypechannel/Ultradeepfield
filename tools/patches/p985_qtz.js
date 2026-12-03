/* ---------- v985 Quetzalcoatl strikes like a serpent (owner: "would be better if quetzalcoatl uncoiled, attacked and then coiled attack and
   then uncoiled again, i want his movement to be more dynamic and cinematic and special") ----------
   Every attack is a full serpent's cycle: he UNCOILS (rises out of his coil, the body unspooling, crest flaring, the rattle shaking), STRIKES
   (the whole length whips forward and the head lunges at the fleet), RECOILS (pulls back into a tight, trembling spiral), STRIKES AGAIN from
   the coil, and uncoils once more. His attacks fire on the two strikes, from his jaws and crest, and the view lunges with him. */
Object.assign(BMV_DUR, { qzlight: 3.4, qzwings: 3.4, qzcrown: 3.4, qzcyc: 3.4, qzsky: 4, qzthun: 4 });
BMV.pn_qtz.seq = ["qzlight", "qzwings", "qzcrown"]; BMV.pn_qtz.sig = "qzsky"; BMV_NM.pn_qtz = { qzlight: "Celestial Lightning", qzwings: "Tempest Wings", qzcrown: "Thunder Crown", qzsky: "Radiant Skyfire" };
BMV.pn_qtzf.seq = ["qzlight", "qzwings", "qzcyc"]; BMV.pn_qtzf.sig = "qzthun"; BMV_NM.pn_qtzf = { qzlight: "Abyssal Lightning", qzwings: "Crimson Tempest", qzcyc: "Void Cyclone", qzthun: "Dimensional Thunder" };
const MV985 = new Set(["qzlight", "qzwings", "qzcrown", "qzcyc", "qzsky", "qzthun"]);
/* the cycle: [uncoil 0-.22] [strike .22-.36] [recoil .36-.55] [strike .55-.68] [uncoil .68-1] */
const QZ_S1 = .25, QZ_S2 = .58;
function qzPhase(u) { const E = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), b = (a, c) => E((u - a) / (c - a));
  const rise = u < .22 ? b(0, .22) : u < .36 ? 1 : u < .55 ? 1 - b(.36, .5) : u < .68 ? .3 : 1 - b(.8, 1) * .7 - .3 * 0;   /* how far he has risen out of the coil */
  const coil = u < .36 ? -.6 * b(0, .22) : u < .55 ? -.6 + 1.7 * b(.36, .52) : u < .68 ? 1.1 - 1.4 * b(.56, .62) : -.3 + .3 * b(.7, 1);   /* + tight coil, - stretched out */
  const k1 = Math.max(0, 1 - Math.abs(u - (QZ_S1 + .02)) / .07), k2 = Math.max(0, 1 - Math.abs(u - (QZ_S2 + .02)) / .07), st = Math.max(k1, k2);   /* the lunge */
  const tens = u > .42 && u < .57 ? Math.sin((u - .42) / .15 * Math.PI) : 0;   /* trembling in the coil before the second strike */
  return { rise, coil, st, tens, wu: Math.max(u < QZ_S1 ? b(.1, QZ_S1) : 0, u > .45 && u < QZ_S2 ? b(.45, QZ_S2) : 0) }; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k === "pn_qtz" || k === "pn_qtzf") { let best = null; for (const m of (b && b.bmA) || []) { if (!MV985.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u >= 0 && u <= 1 && (!best || m.t0 > best.t0)) best = { a: m.a, u, t0: m.t0 }; } PNR.qzMv = best; } return l0(k, t, T, b); }; }
{ const q0 = PN_ANIM.qtz; PN_ANIM.qtz = (J, s, a, k) => { const mv = PNR.qzMv; if (!mv) return q0(J, s, a, k); const P = qzPhase(mv.u), calm = .35;
    q0(J, s, { wu: P.wu * .6, st: P.st }, k);   /* his breathing, wings and crest, then the cycle over it */
    for (let i = 0; i <= 30; i++) { const j = J["s" + i]; if (!j) continue; const w = i < 4 ? 0 : i <= 17 ? 1 : i <= 27 ? -1.25 : 0, hd = i >= 20 ? (i - 20) / 10 : 0, low = i <= 10 ? (10 - i) / 10 : 0;
      j.rotation.z += P.coil * .16 * w - P.rise * .05 * low + P.st * (-.16 * hd + .05 * (1 - hd)) + P.tens * .025 * Math.sin(s * 55 + i);
      j.rotation.y += P.coil * .06 * w * Math.sin(i * .5) + P.st * .04 * Math.sin(i * .6); j.rotation.x += P.coil * .03 * w; }
    const H = J.head; if (H && P.st > 0) H.translateX(P.st * .6);
    if (J.jaw) J.jaw.rotation.z -= .5 * P.st + .25 * P.wu; if (J.crR) J.crR.rotation.x -= .4 * (P.wu + P.tens); if (J.crL) J.crL.rotation.x += .4 * (P.wu + P.tens); }; }
PN_ANIM.qtz_r = PN_ANIM.qtz_f = PN_ANIM.qtz;
/* where his jaws and crest are on screen this frame (taken from the posed puppet, through the picture as it is drawn) */
function qzPts(b, D, k) { try { const o = PNR.o, cam = PNR.cam; if (!o || PNR.k !== k || !D) return; const J = pnPupJ(o), M = D.M, out = {}; o.updateMatrixWorld(true);
    for (const [n, jn, off] of [["mouth", "head", [.55, -.08, 0]], ["crest", "head", [.05, .35, 0]], ["body", "s15", [0, 0, 0]]]) { const j = J[jn]; if (!j) continue; const v = j.localToWorld(new TH.Vector3(off[0], off[1], off[2])).project(cam), x = D.x + D.w * (v.x + 1) / 2, y = D.y + D.h * (1 - v.y) / 2; out[n] = { x: M.a * x + M.c * y + M.e, y: M.b * x + M.d * y + M.f }; }
    b.qzP = out; } catch (e) {} }
function qzAt(b, n, ctx) { const p = b.qzP && b.qzP[n]; if (!p) return { x: b.scC.x, y: b.scC.y }; try { const M = ctx.getTransform().invertSelf(); return { x: M.a * p.x + M.c * p.y + M.e, y: M.b * p.x + M.d * p.y + M.f }; } catch (e) { return p; } }
/* the view lunges with him: forward and closer on each strike, drawn in as he coils */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || (q.k !== "pn_qtz" && q.k !== "pn_qtzf")) return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    let dy = 0, dx = 0, sc = 1; for (const m of b.bmA || []) { if (!MV985.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u < 0 || u > 1) continue; const P = qzPhase(u); sc *= 1 + .09 * P.st + .03 * P.rise - .04 * Math.max(0, P.coil); dy += Lr * (.07 * P.st - .03 * P.rise); dx += Lr * .02 * P.tens * Math.sin(T * 60); }
    ctx.save(); ctx.translate(cx + dx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
    const di = ctx.drawImage; let D = null; ctx.drawImage = function (im, x, y, w, h) { if (PNR.r && im === PNR.r.domElement && arguments.length === 5) D = { x, y, w, h, M: ctx.getTransform() }; return di.apply(this, arguments); };
    try { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); qzPts(b, D, q.k); return r; } finally { delete ctx.drawImage; if (ctx.drawImage !== di) ctx.drawImage = di; ctx.restore(); } }; }
/* his attacks, fired on the two strikes */
function mv985(ctx, b, T, W, H, d, lo, t) { const k = epicKey(b); if (k !== "pn_qtz" && k !== "pn_qtzf") return; if (!b.scC) return; const A = (b.bmA || []).filter(m => MV985.has(m.a)); if (!A.length) return; const ab = k === "pn_qtzf";
  const foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== "d" && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; } const m0 = Math.min(W, H);
  const C1 = ab ? "rgba(255,70,130,1)" : "rgba(110,225,255,1)", C2 = ab ? "rgba(190,90,255,1)" : "rgba(200,245,255,1)", HOT = "rgba(255,255,255,1)", FIRE = "rgba(255,170,60,1)";
  const gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 45); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 12); };
  const rnd = (s, j) => { const v = Math.sin(s * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }, pick = (m, j) => fx.length ? fx[Math.floor(rnd(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * rnd(m.seed, j)), y: H * .8 };
  const line = (pts, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], j) => ctx[j ? "lineTo" : "moveTo"](x, y)); ctx.stroke(); };
  const bolt = (x0, y0, x1, y1, sd, w, a) => { const n = 11, pts = []; for (let q = 0; q <= n; q++) { const f = q / n, j = q && q < n ? (rnd(sd, q) - .5) * Math.hypot(x1 - x0, y1 - y0) * .16 : 0; pts.push([x0 + (x1 - x0) * f + j, y0 + (y1 - y0) * f + j * .35]); } line(pts, w * 3, C1, a * .45); line(pts, w, HOT, a); if (rnd(sd, 50) > .4) { const q = 3 + Math.floor(rnd(sd, 51) * 6), [bx, by] = pts[q]; line([[bx, by], [bx + (rnd(sd, 52) - .5) * m0 * .15, by + rnd(sd, 53) * m0 * .1]], w * .6, C2, a * .7); } };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const m of A) { const D = BMV_DUR[m.a], u = (T - m.t0) / D; if (u < 0 || u > 1.02) continue; const P = qzPhase(u), Mo = qzAt(b, "mouth", ctx), Cr = qzAt(b, "crest", ctx), once = (key, f) => { if (!m[key]) { m[key] = 1; f(); } };
    const hitIf = (test, size) => { const hit = m.h985 || (m.h985 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 80, size, Object.keys(hit).length % 3 === 1); }); }, reset = () => { m.h985 = {}; };
    const e1 = (u - QZ_S1) / .12, e2 = (u - QZ_S2) / .12, a1 = e1 >= 0 && e1 <= 1 ? 1 - e1 : 0, a2 = e2 >= 0 && e2 <= 1 ? 1 - e2 : 0;
    /* the wind-ups: his jaws and crest charge as he rises, then again in the coil; the rattle crackles */
    gl(C1, Mo.x, Mo.y, m0 * .05 * P.wu, P.wu); gl(C2, Cr.x, Cr.y, m0 * .06 * (P.wu + P.tens * .5), P.wu * .8 + P.tens * .4);
    if (P.tens > 0 && !lo) for (let j = 0; j < 4; j++) bolt(Cr.x, Cr.y, Cr.x + (rnd(t * .02, j) - .5) * m0 * .2, Cr.y + (rnd(t * .02, j + 9) - .5) * m0 * .2, j + Math.floor(t / 60), 1.2 * d, P.tens * .7);
    if (e1 >= 0) once("s1", () => { big(11); try { SFX.blast(2.2, 0); } catch (e) {} if (b.alive) b.alive.rec = 1; }); if (e2 >= 0) once("s2", () => { reset(); big(m.a === "qzsky" || m.a === "qzthun" ? 22 : 13); try { SFX.blast(2.6, 0); } catch (e) {} });
    switch (m.a) {
      case "qzlight": { if (a1) for (let j = 0; j < 3; j++) { const p = pick(m, j); bolt(Mo.x, Mo.y, p.x, p.y, m.seed * 7 + j + Math.floor(t / 70), 3 * d, a1); gl(C1, p.x, p.y, m0 * .06, a1); } if (a1) hitIf(p => [0, 1, 2].some(j => pick(m, j) === p), 1.4);
        if (a2) { const ch = fx.slice(0, lo ? 4 : 7); let px = Mo.x, py = Mo.y; ch.forEach((p, j) => { bolt(px, py, p.x, p.y, m.seed * 13 + j + Math.floor(t / 60), 2.5 * d, a2); gl(HOT, p.x, p.y, m0 * .04, a2); px = p.x; py = p.y; }); hitIf(p => ch.includes(p), 1.5); } break; }
      case "qzwings": { for (const [ee, aa, dir] of [[e1, a1, 1], [e2, a2, -1]]) { if (!aa) continue; const x = dir > 0 ? -W * .1 + W * 1.2 * ee : W * 1.1 - W * 1.2 * ee; for (let j = 0; j < 7; j++) { const yy = my - H * .18 + j * H * .06, bend = Math.sin(j / 6 * Math.PI) * W * .08 * dir; line([[x - dir * W * .1 + bend, yy - H * .03], [x + bend, yy], [x - dir * W * .1 + bend, yy + H * .03]], (6 - Math.abs(j - 3)) * 2 * d, j % 2 ? C2 : C1, aa); }
          gl(C1, x, my, m0 * .2, aa * .4); hitIf(p => dir > 0 ? p.x < x : p.x > x, 1.4); } break; }
      case "qzcrown": { if (a1) { for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2 + m.seed, R = m0 * .22, x = mx + Math.cos(a) * R, y = my + Math.sin(a) * R * .45; bolt(x + (rnd(m.seed, j) - .5) * 40, -H * .02, x, y, j + m.seed + Math.floor(t / 70), 2.5 * d, a1); gl(C1, x, y, m0 * .05, a1); } hitIf(p => Math.hypot(p.x - mx, (p.y - my) / .45) < m0 * .28, 1.3); }
        if (a2) { bolt(mx, -H * .05, mx, my, m.seed + 99 + Math.floor(t / 50), 9 * d, a2); gl(HOT, mx, my, m0 * .18, a2); ctx.globalAlpha = a2; ctx.strokeStyle = C1; ctx.lineWidth = 6 * d * a2; ctx.beginPath(); ctx.ellipse(mx, my, m0 * .5 * (1 - a2 + .2), m0 * .2 * (1 - a2 + .2), 0, 0, TAU); ctx.stroke(); hitIf(() => true, 2); } break; }
      case "qzcyc": { const op = clamp((u - QZ_S1) / .25, 0, 1) * (u < QZ_S2 + .05 ? 1 : 0), R = m0 * .3 * op; if (op > 0) { for (let j = 0; j < 4; j++) { const pts = []; for (let q = 0; q < 30; q++) { const f = q / 29, a = j / 4 * TAU + f * 5 - t * .006; pts.push([mx + Math.cos(a) * R * (1 - f), my + Math.sin(a) * R * (1 - f) * .45]); } line(pts, 4 * d, j % 2 ? C1 : C2, op * .8); }
          ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = op * .85; ctx.fillStyle = "rgba(10,0,20,1)"; ctx.beginPath(); ctx.ellipse(mx, my, R * .2, R * .09, 0, 0, TAU); ctx.fill(); ctx.restore(); for (const p of fx) line([[p.x, p.y], [p.x + (mx - p.x) * .2, p.y + (my - p.y) * .2]], 1.5 * d, C2, op * .5); if (op > .3) hitIf(p => Math.hypot(p.x - mx, (p.y - my) / .45) < R, 1.2); }
        if (a2) { gl(HOT, mx, my, m0 * .3 * (1.2 - a2), a2); ctx.globalAlpha = a2; ctx.strokeStyle = C2; ctx.lineWidth = 10 * d * a2; ctx.beginPath(); ctx.arc(mx, my, Math.hypot(W, H) * .5 * (1 - a2), 0, TAU); ctx.stroke(); hitIf(() => true, 1.8); } break; }
      case "qzsky": { if (u > QZ_S1 && u < QZ_S2 - .05) { const v = (u - QZ_S1) / (QZ_S2 - .05 - QZ_S1), x = W * (-.05 + 1.1 * v); for (const [w, c, al] of [[26, FIRE, .45], [12, C2, .8], [4, HOT, 1]]) line([[Mo.x, Mo.y], [x, my]], w * d, c, al); gl(FIRE, x, my, m0 * .12, 1); m.tr = m.tr || []; m.tr.push([x, my + (rnd(t, 1) - .5) * 6]); if (m.tr.length > 50) m.tr.shift(); line(m.tr, 10 * d, FIRE, .4); hitIf(p => p.x < x + W * .05, 1.6); }
        if (a2) { for (const p of fx.slice(0, lo ? 6 : 14)) { const y0 = -H * .05; ctx.globalAlpha = a2 * .9; for (const [w, c] of [[22, FIRE], [8, HOT]]) { ctx.strokeStyle = c; ctx.lineWidth = w * d * a2; ctx.beginPath(); ctx.moveTo(p.x, y0); ctx.lineTo(p.x, p.y); ctx.stroke(); } gl(FIRE, p.x, p.y, m0 * .09, a2); } hitIf(() => true, 2.2); } break; }
      case "qzthun": { const dk = clamp((u - .05) / .2, 0, 1) * clamp((1 - u) / .15, 0, 1); ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .4 * dk; ctx.fillStyle = "rgba(40,0,20,1)"; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.globalCompositeOperation = "lighter";
        if (dk > .3 && !lo && Math.floor(t / 110) % 2 === 0) { const x = W * rnd(Math.floor(t / 110), 1); bolt(x, -H * .02, x + (rnd(Math.floor(t / 110), 2) - .5) * W * .3, H * (.3 + .5 * rnd(Math.floor(t / 110), 3)), Math.floor(t / 110), 2 * d, .6 * dk); }
        if (a1) { for (let j = 0; j < (lo ? 5 : 10); j++) { const p = pick(m, j); bolt(p.x + (rnd(m.seed, j) - .5) * W * .2, -H * .02, p.x, p.y, j * 7 + Math.floor(t / 60), 2.6 * d, a1); } hitIf(() => true, 1.4); }
        if (a2) { bolt(Mo.x, Mo.y, mx, my, Math.floor(t / 45), 12 * d, a2); gl(HOT, mx, my, m0 * .25, a2); for (let j = 0; j < 3; j++) { ctx.globalAlpha = a2 * (1 - j * .25); ctx.strokeStyle = j % 2 ? C2 : C1; ctx.lineWidth = 8 * d * a2; ctx.beginPath(); ctx.arc(mx, my, Math.hypot(W, H) * .6 * (1 - a2) * (1 + j * .25), 0, TAU); ctx.stroke(); } hitIf(() => true, 2.4); } break; }
    } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv985(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }
