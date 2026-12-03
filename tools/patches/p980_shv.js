/* ---------- v980 Shivara's second form remastered after the painting (owner: "shivara second form has 4 arms, make sure their are using pose
   and elements faithfully in his remaster, make him look amazing", "Build it all") ----------
   The Eclipse Arbiter stands as painted: the great flaming trident raised in his right upper fist, a violet singularity held up in a ring of
   gold on his left upper hand, his right lower hand thrust at you with fire in its palm, the burning scimitar low across his body in his left
   lower fist. Every arm moves at shoulder, elbow and wrist, every finger at the knuckle and the middle joint (tools/sculpt/shv_arm.py), and
   each attack is thrown by the arm that holds its weapon:
     Eclipse Judgment: he lifts the trident high and drives it down at the fleet; red-violet lightning falls on the ships one after another.
     Gravitational Collapse: he draws the singularity back and hurls it; it grows over the fleet, drags the ships in and collapses.
     Dark Celestial Nova: he pulls the fire to his chest and thrusts the open palm at you; a wave of fire pours over the fleet.
     Reality Suppression: all four arms rise as he roars; the scimitar sweeps across the whole field and tears reality open along the cut.
   Between strikes he is never still: a slow breath, the cape and sash moving, the trunk swaying, ears fanning, the open fingers flexing round
   the fire and the orb, the trident and the blade shifting in his fists; heavy hits make him stagger. */
Object.assign(BMV_DUR, { shjudg: 2.8, shcoll: 3.2, shnova: 2.8, shsupp: 3.8 });
BMV.pn_shvf.seq = ["shjudg", "shcoll", "shnova"]; BMV.pn_shvf.sig = "shsupp";
BMV_NM.pn_shvf = { shjudg: "Eclipse Judgment", shcoll: "Gravitational Collapse", shnova: "Dark Celestial Nova", shsupp: "Reality Suppression" };
const MV980 = new Set(["shjudg", "shcoll", "shnova", "shsupp"]);
/* each attack: [strike time, wind-up pose, strike pose]. An arm is [shoulder x, y, z, elbow, wrist]: x raises an arm out to its side
   (- for the trident and fire arms on your left, + for the singularity and scimitar arms; the puppet is drawn mirrored), z swings it (- forward and down at the fleet), y turns it across him */
const SHV_POSE = {
  shjudg: [.42, { ur: [-.04, 0, .32, .25, .2], ul: [.1, 0, .1, 0, 0], ll: [0, 0, .15, 0, 0], tor: [0, .2, .14], hd: [0, .1, .25], tk: .35 },
    { ur: [.02, -.05, -.62, -.2, -.2], ul: [.15, 0, -.15, 0, 0], lr: [0, 0, .2, 0, 0], tor: [0, -.15, -.24], hd: [0, -.05, -.15], dy: -.06, kn: -.3, tk: -.2 }],
  shcoll: [.45, { ul: [.05, 0, .6, .55, .4], ur: [-.1, 0, .05, 0, 0], tor: [0, -.25, .14], hd: [0, -.15, .2], tk: .3 },
    { ul: [-.15, .25, -1.1, -.4, -.4], ur: [-.1, 0, .1, 0, 0], lr: [0, 0, .1, 0, 0], tor: [0, .2, -.22], hd: [0, .1, -.12], dy: -.05, kn: -.25 }, 1],
  shnova: [.4, { lr: [0, 0, -.55, .75, .45], ll: [0, 0, -.15, 0, 0], tor: [0, .18, .1], hd: [0, 0, .15], tk: .25, cl: .7 },
    { lr: [.05, -.15, .55, -.4, -.35], ur: [0, 0, .12, 0, 0], ul: [0, 0, .12, 0, 0], tor: [0, -.18, -.24], hd: [0, 0, -.18], dy: -.05, kn: -.3, cl: -.35 }],
  shsupp: [.6, { ur: [-.3, 0, .35, .25, 0], ul: [.3, 0, .35, .25, 0], lr: [.75, 0, .55, .4, 0], ll: [-.85, -.35, .55, .35, .2], tor: [0, -.35, .2], hd: [0, 0, .5], tk: .7, jaw: 1, cl: -.4 },
    { ur: [0, 0, -.45, 0, 0], ul: [0, 0, -.45, 0, 0], lr: [0, 0, .25, 0, 0], ll: [.2, 1.15, -.2, -.3, -.45], tor: [0, .45, -.3], hd: [0, .15, -.15], dy: -.1, kn: -.45, tk: -.2 }, 1]
};
const SHV_SD = { ur: [.811, -.573, .122], ul: [-.034, -.145, -.989], lr: [.005, .049, -.999], ll: [.064, .89, -.451] };   /* each hand's finger-curl axis (shv_arm.py) */
const SHV_ARMS = ["ur", "ul", "lr", "ll"];
const shvEz = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), shvEzo = x => 1 - (1 - clamp(x, 0, 1)) ** 3;
function shvPoseAt(kind, u) { const P = SHV_POSE[kind]; if (!P || u < 0 || u > 1) return null; const [sU, Wp, Sp, slow] = P, o = {};
  let w, s; if (u < sU) { w = shvEz(u / sU); s = 0; } else if (u < .82) { const v = slow ? shvEz((u - sU) / (.82 - sU) * 1.6) : shvEzo((u - sU) / .12); w = 1 - v; s = v; } else { w = 0; s = 1 - shvEz((u - .82) / .18); }
  for (const k of new Set(Object.keys(Wp).concat(Object.keys(Sp)))) { const a = Wp[k], b = Sp[k]; if (Array.isArray(a) || Array.isArray(b)) { const A = a || [0, 0, 0, 0, 0], B = b || [0, 0, 0, 0, 0]; o[k] = A.map((x, i) => x * w + (B[i] || 0) * s); } else o[k] = (a || 0) * w + (b || 0) * s; }
  o.wu = w; o.st = s; return o; }
/* what he is doing this frame (the puppet's own call carries the battle) */
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k === "pn_shvf") { let best = null;
      for (const m of (b && b.bmA) || []) { if (!SHV_POSE[m.a]) continue; const u = (T - m.t0) / (BMV_DUR[m.a] || 2.5); if (u >= 0 && u <= 1 && (!best || m.t0 > best.t0)) best = { a: m.a, u, t0: m.t0 }; }
      PNR.shvMv = best; let hit = 0; try { const n2 = performance.now(); for (const h of batImpacts(b || {})) if (n2 - h.t < 260 && h.r > 15) hit++; } catch (e) {} PNR.shvHitK = Math.min(1, (PNR.shvHitK || 0) * .9 + hit * .12); }
    return l0(k, t, T, b); }; }
PN_ANIM.shv_f = (J, s, a, k) => { const mv = PNR.shvMv, P = mv ? shvPoseAt(mv.a, mv.u) || {} : {}, hk = PNR.shvHitK || 0, em = a.em == null ? 1 : a.em, ce = 1 - em;
  const wu = mv ? 0 : (a.wu || 0), st = mv ? 0 : (a.st || 0), g = (k2, i) => { const v = P[k2]; return v == null ? 0 : i == null ? v : v[i]; };
  const br = Math.sin(s * .9), sw = Math.sin(s * .37), stg = hk * (.6 + .4 * Math.sin(s * 8));
  /* the body: breathing, leaning over the fleet, turning slowly to watch it; rocked back by heavy hits; crouched while he rises from the flames */
  if (J.torso) { ppP(J.torso, 0, .05 * br + g("dy") - .05 * stg - ce * 1.2, 0); ppR(J.torso, .03 * sw + g("tor", 0), .07 * Math.sin(s * .29) + g("tor", 1) - .12 * wu + .1 * st, -.04 + .025 * br + g("tor", 2) + .1 * wu - .12 * st + .14 * stg - ce * .45); }
  for (const [n, sg] of [["R", 1], ["L", -1]]) { ppR(J["th" + n], 0, 0, .1 + .04 * sg * sw - g("kn") * .55 + ce * .9); ppR(J["sn" + n], 0, 0, -.14 - .04 * sg * sw + g("kn") - ce * 1.3); }
  /* the arms: each drifts on its own slow rhythm at rest, and follows the attack's choreography */
  SHV_ARMS.forEach((A, i) => { const o = i * 1.7, v = P[A] || [0, 0, 0, 0, 0], rest = mv ? .35 : 1, side = A[1] === "r" ? -1 : 1;
    const dr = [.06 * Math.sin(s * .41 + o) * side, .05 * Math.sin(s * .33 + o + 1), .09 * Math.sin(s * .52 + o) + (A === "ur" ? .05 * Math.sin(s * 1.1) : 0)];
    ppR(J["u" + A], dr[0] * rest + v[0] + side * .12 * stg * (A[0] === "u" ? 1 : -1), dr[1] * rest + v[1], dr[2] * rest + v[2] + .25 * stg + .15 * wu * (A === "ll" ? 1 : 0) - .2 * st * (A === "ll" ? 1 : 0));
    ppR(J["f" + A], 0, 0, .08 * Math.sin(s * .6 + o - .7) * rest + v[3] - .1 * stg);
    ppR(J["w" + A], .06 * Math.sin(s * .47 + o) * rest, .05 * Math.sin(s * .39 + o + 2) * rest, .06 * Math.sin(s * .71 + o) * rest + v[4]);
    /* the fingers: the open hands flex round the fire and the orb; the fists keep their grip and only tighten */
    const open = A === "ul" || A === "lr", cl = open ? .12 * Math.sin(s * .9 + o) + (A === "lr" ? g("cl") : 0) + (A === "ul" ? .3 * (P.shcoll ? 0 : 0) : 0) + .25 * hk : .04 * Math.sin(s * 1.3 + o) - .08 * st;
    for (let j = 0; j < 4; j++) { const f = cl + (open ? .07 * Math.sin(s * 1.6 + j * .8 + o) : 0); pnAx(J["c" + A + j], SHV_SD[A], f * .8); pnAx(J["d" + A + j], SHV_SD[A], f); } });
  /* the head: watching the fleet, thrown back to roar, snapping back when struck; the trunk sways and curls, the ears fan */
  ppR(J.head, .04 * Math.sin(s * .5) + g("hd", 0), .18 * Math.sin(s * .23) + .07 * Math.sin(s * .61) + g("hd", 1), -.03 + .03 * br + g("hd", 2) + .2 * stg - ce * .4);
  const tk = g("tk"); for (let j = 0; j < 4; j++) ppR(J["k" + j], .05 * Math.sin(s * .8 - j * .7), .03 * Math.sin(s * .5 - j * .6), .08 * Math.sin(s * .7 - j * .65) + tk * (j === 0 ? .15 : .35) + .1 * stg);
  ppR(J.earR, 0, -.12 - .1 * Math.sin(s * .55) - .15 * g("jaw") - .1 * stg, .04 * Math.sin(s * .4)); ppR(J.earL, 0, .12 + .1 * Math.sin(s * .55 + .4) + .15 * g("jaw") + .1 * stg, .04 * Math.sin(s * .4 + 1));
  /* the cape and sash move behind and between his legs; the skirt plates sway; the ring of thorns turns slowly behind him */
  for (let i = 0; i < 4; i++) ppR(J["cape" + i], .06 * Math.sin(s * .8 - i * .55) + .03 * Math.sin(s * 2.1 - i), 0, .05 * Math.sin(s * 1.1 - i * .6) - (g("tor", 2) < 0 ? -g("tor", 2) * .3 : 0) * (i + 1) / 2 - ce * .25);
  ppR(J.sa0, .05 * Math.sin(s * .9), 0, .06 * Math.sin(s * 1.2) + .08 * st); ppR(J.sa1, .07 * Math.sin(s * .9 - .7), 0, .1 * Math.sin(s * 1.2 - .8) + .12 * st);
  for (let i = 0; i < 13; i++) { const an = pnPX(k, "sk" + i) || 0; pnAx(J["sk" + i], [-Math.sin(an), 0, Math.cos(an)], .04 * Math.sin(s * 1.0 - i * .4) + .1 * stg); }
  if (J.halo) ppR(J.halo, s * .08, 0, 0);
  PNU.value = 1 + .4 * Math.pow(Math.sin(s * 1.9), 2) + .35 * (P.st || 0) + .2 * (P.wu || 0) + .6 * stg + ce * 1.5; };
/* his body on the battlefield: a slow heave, leaning in with every strike, swelling as all four arms rise */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || q.k !== "pn_shvf") return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    const tt = performance.now(); let dy = Math.sin(tt * .0008) * Lr * .02, sc = 1 + .015 * Math.sin(tt * .001);
    for (const m of b.bmA || []) { if (!MV980.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u < 0 || u > 1) continue; const p = Math.sin(clamp(u / .6, 0, 1) * Math.PI); sc *= 1 + (m.a === "shsupp" ? .06 : .035) * p; dy += Lr * .02 * p; }
    ctx.save(); ctx.translate(cx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); const di = ctx.drawImage; let D = null; ctx.drawImage = function (im, x, y, w, h) { if (PNR.r && im === PNR.r.domElement && arguments.length === 5) D = { x, y, w, h, M: ctx.getTransform() }; return di.apply(this, arguments); };   /* where the puppet's picture lands */
    try { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); shvPts(b, D); return r; } finally { delete ctx.drawImage; if (ctx.drawImage !== di) ctx.drawImage = di; ctx.restore(); } }; }
/* where each weapon is on screen this frame: the point is taken from his posed puppet as it is drawn, so every attack leaves the hand that
   throws it (the trident's head, the singularity, the fire in his palm, the scimitar's edge) */
const SHV_PT = { tip: ["wur", [.256, 4.227, .301]], orb: ["wul", [.25, 1.5, .1]], palm: ["wlr", [.525, .552, .03]], hilt: ["wll", [.923, -.987, -1.913]] };
function shvPts(b, D) { try { const o = PNR.o, cam = PNR.cam; if (!o || PNR.k !== "pn_shvf" || !D) return; const J = pnPupJ(o), M = D.M, out = {}; o.updateMatrixWorld(true);
    for (const n in SHV_PT) { const [jn, off] = SHV_PT[n], j = J[jn]; if (!j) continue; const v = j.localToWorld(new TH.Vector3(off[0], off[1], off[2])).project(cam), x = D.x + D.w * (v.x + 1) / 2, y = D.y + D.h * (1 - v.y) / 2;
      out[n] = { x: M.a * x + M.c * y + M.e, y: M.b * x + M.d * y + M.f }; }
    b.shvP = out; } catch (e) {} }
function shvAt(b, n, ctx) { const p = b.shvP && b.shvP[n]; if (!p) return { x: b.scC.x, y: b.scC.y }; try { const M = ctx.getTransform().invertSelf(); return { x: M.a * p.x + M.c * p.y + M.e, y: M.b * p.x + M.d * p.y + M.f }; } catch (e) { return p; } }
function mv980(ctx, b, T, W, H, d, lo, t) { if (epicKey(b) !== "pn_shvf" || !b.scC) return; const A = (b.bmA || []).filter(m => MV980.has(m.a)); if (!A.length) return;
  const foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== "d" && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; }
  const gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 45); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 12); };
  const pick = (m, j) => fx.length ? fx[Math.floor(h976(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * h976(m.seed, j)), y: H * .78 };
  const snd = f => { try { f(); } catch (e) {} }, VIO = "rgba(176,90,255,1)", RED = "rgba(255,70,60,1)", FIRE = "rgba(255,140,40,1)", HOT = "rgba(255,235,200,1)";
  const bolt = (x0, y0, x1, y1, seed, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); const n = 9; for (let q = 1; q <= n; q++) { const f = q / n, j = q < n ? (h976(seed, q) - .5) * Math.hypot(x1 - x0, y1 - y0) * .12 : 0; ctx.lineTo(x0 + (x1 - x0) * f + j, y0 + (y1 - y0) * f + j * .3); } ctx.stroke(); };
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const m of A) { const D = BMV_DUR[m.a], u = (T - m.t0) / D; if (u < 0 || u > 1.05) continue; const once = (key, f) => { if (!m[key]) { m[key] = 1; f(); } }, fade = Math.min(1, u / .08, (1.05 - u) / .2);
    const hitIf = (test, size) => { const hit = m.h980 || (m.h980 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 100, size, Object.keys(hit).length % 3 === 1); }); };
    switch (m.a) {
      case "shjudg": { const tip = shvAt(b, "tip", ctx); gl(VIO, tip.x, tip.y, W * (.05 + .05 * shvEz(u / .42)), fade * .9); gl(RED, tip.x, tip.y, W * .03, fade);   /* the trident gathers the storm, then calls it down */
        if (u < .42) { for (let j = 0; j < 3; j++) bolt(tip.x, tip.y, tip.x + (h976(m.seed + j, 1) - .5) * W * .3, tip.y - H * .12, m.seed * 9 + j + Math.floor(t / 90), 1.5 * d, VIO, .5 * fade); once("b0", () => snd(() => mimSfx("hum", 0))); break; }
        const n = lo ? 5 : 9; for (let j = 0; j < n; j++) { const P = pick(m, j), t0 = .42 + j * .045, v = (u - t0) / .3; if (v < 0 || v > 1.3) continue; const a = (1 - clamp((v - .15) / 1.1, 0, 1)) * fade;
          bolt(P.x + (h976(m.seed, j + 30) - .5) * W * .2, -H * .02, P.x, P.y, m.seed * 31 + j * 7 + Math.floor(t / 70), 6 * d, VIO, a * .7); bolt(P.x + (h976(m.seed, j + 30) - .5) * W * .2, -H * .02, P.x, P.y, m.seed * 31 + j * 7 + Math.floor(t / 70), 2 * d, HOT, a);
          gl(RED, P.x, P.y, W * .06 * (.6 + v), a); ctx.globalAlpha = a * .8; ctx.strokeStyle = VIO; ctx.lineWidth = 3 * d; ctx.beginPath(); ctx.arc(P.x, P.y, W * .05 * v, 0, TAU); ctx.stroke(); if (!m["j" + j]) { m["j" + j] = 1; aexBoom(b, P.x, P.y, t, 1.5, j % 2 === 0); } }
        once("b1", () => { big(12); snd(() => SFX.blast(2.2, 0)); }); break; }
      case "shcoll": { const o = shvAt(b, "orb", ctx), sU = .45, R0 = W * .035;   /* the singularity: drawn back, hurled, swelling over the fleet, dragging it in, collapsing */
        if (u < sU) { const r = R0 * (1 + .5 * shvEz(u / sU)); gl(VIO, o.x, o.y, r * 3, fade); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; ctx.fillStyle = "rgba(6,0,14,1)"; ctx.beginPath(); ctx.arc(o.x, o.y, r * .7, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter";
          for (let j = 0; j < (lo ? 8 : 18); j++) { const a = j / 18 * TAU + t * .003, L2 = r * (3 - 2 * ((t * .001 + j * .13) % 1)); gl(VIO, o.x + Math.cos(a) * L2, o.y + Math.sin(a) * L2, 3 * d, fade * .8); } once("b0", () => snd(() => mimSfx("hum", 0))); break; }
        const f2 = clamp((u - sU) / .15, 0, 1), x = o.x + (mx - o.x) * shvEzo(f2), y = o.y + (my - o.y) * shvEzo(f2), grow = clamp((u - sU - .12) / .25, 0, 1), col = clamp((u - .82) / .12, 0, 1), R = R0 * (1.4 + 3.6 * grow) * (1 - col * .9);
        gl(VIO, x, y, R * 3.2, fade); ctx.globalAlpha = fade * .9; ctx.strokeStyle = VIO; ctx.lineWidth = 4 * d; ctx.beginPath(); ctx.ellipse(x, y, R * 1.6, R * .55, -.25, 0, TAU); ctx.stroke(); ctx.strokeStyle = HOT; ctx.lineWidth = 1.5 * d; ctx.stroke();
        ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; ctx.fillStyle = "rgba(4,0,10,1)"; ctx.beginPath(); ctx.arc(x, y, R * .75, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = "lighter";
        if (grow > 0) { for (const p of fx) { const dx = x - p.x, dy = y - p.y, L2 = Math.hypot(dx, dy); if (L2 < 4) continue; const k2 = .25 * grow; ctx.globalAlpha = .55 * fade * grow; ctx.strokeStyle = VIO; ctx.lineWidth = 1.5 * d; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + dx * k2, p.y + dy * k2); ctx.stroke(); }
          once("b1", () => { big(8); snd(() => SFX.blast(1.6, 0)); }); hitIf(p => Math.hypot(p.x - x, p.y - y) < W * .45 * grow, 1.3); }
        if (col > 0) { const e = col; gl(HOT, x, y, W * .25 * e, (1 - e) * 1.2); ctx.globalAlpha = 1 - e; ctx.strokeStyle = VIO; ctx.lineWidth = 10 * d * (1 - e) + 2 * d; ctx.beginPath(); ctx.arc(x, y, Math.hypot(W, H) * .5 * e, 0, TAU); ctx.stroke(); once("b2", () => { big(16); snd(() => SFX.blast(2.6, 0)); }); hitIf(() => true, 1.8); } break; }
      case "shnova": { const p0 = shvAt(b, "palm", ctx), sU = .4;   /* the fire drawn into the palm, then thrown at you in a widening wave */
        if (u < sU) { const k2 = shvEz(u / sU); gl(FIRE, p0.x, p0.y, W * (.03 + .05 * k2), fade); gl(HOT, p0.x, p0.y, W * .02 * (1 + k2), fade); for (let j = 0; j < (lo ? 8 : 16); j++) { const a = j / 16 * TAU - t * .004, L2 = W * .14 * (1 - ((t * .0012 + j * .11) % 1)); gl(FIRE, p0.x + Math.cos(a) * L2, p0.y + Math.sin(a) * L2, 4 * d, fade * .8); } break; }
        const e = clamp((u - sU) / .55, 0, 1), RR = Math.hypot(W, H) * .8 * shvEz(e) + W * .04, a0 = Math.atan2(my - p0.y, mx - p0.x), spr = .5 + .45 * e, n = lo ? 14 : 34;
        ctx.globalAlpha = fade * (1 - e * .6); for (const [w, c] of [[26, RED], [12, FIRE], [4, HOT]]) { ctx.strokeStyle = c; ctx.lineWidth = w * d * (1 - e * .5); ctx.beginPath(); ctx.arc(p0.x, p0.y, RR * .95, a0 - spr, a0 + spr); ctx.stroke(); }
        for (let j = 0; j < n; j++) { const f = j / (n - 1), a = a0 + (f - .5) * 2 * spr, r = RR * (.85 + .15 * h976(m.seed, j)); for (let q = 0; q < 3; q++) gl(q ? FIRE : HOT, p0.x + Math.cos(a) * r * (1 - q * .08), p0.y + Math.sin(a) * r * (1 - q * .08), (22 - q * 5) * d * (1 - e * .4), fade * (1 - e * .7)); }
        gl(HOT, p0.x, p0.y, W * .1 * (1 - e), fade); once("b1", () => { big(14); snd(() => { SFX.blast(2.4, 0); SFX.megaBeam && SFX.megaBeam(0); }); }); hitIf(p => Math.hypot(p.x - p0.x, p.y - p0.y) < RR && Math.abs(((Math.atan2(p.y - p0.y, p.x - p0.x) - a0 + Math.PI * 3) % TAU) - Math.PI) < spr + .2, 1.6); break; }
      case "shsupp": { const h0 = shvAt(b, "hilt", ctx), sU = .6;   /* all four arms rise: the sky goes dark; then one cut across everything, and reality tears along it */
        const dk = clamp(u / .25, 0, 1) * fade; ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .45 * dk; ctx.fillStyle = "rgba(14,0,24,1)"; ctx.fillRect(0, 0, W, H); ctx.restore();
        if (u < sU) { const k2 = shvEz(u / sU); for (const P of ["tip", "orb", "palm", "hilt"]) { const q = shvAt(b, P, ctx); gl(P === "palm" ? FIRE : VIO, q.x, q.y, W * (.03 + .05 * k2), fade); } once("b0", () => snd(() => levRoar())); break; }
        const e = clamp((u - sU) / .14, 0, 1), y0 = my - H * .14, y1 = my + H * .1, xA = W * 1.05, xB = -W * .05, cxx = xA + (xB - xA) * e;   /* the cut sweeps from your right to your left, a long arc */
        const at = f => ({ x: xA + (xB - xA) * f, y: y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * H * .06 });
        ctx.globalAlpha = fade; for (const [w, c] of [[18, VIO], [8, FIRE], [2.5, HOT]]) { ctx.strokeStyle = c; ctx.lineWidth = w * d; ctx.beginPath(); for (let q = 0; q <= 30; q++) { const P = at(q / 30 * e); ctx[q ? "lineTo" : "moveTo"](P.x, P.y); } ctx.stroke(); }
        gl(HOT, cxx, at(e).y, W * .08, fade * (e < 1 ? 1 : 0));
        if (e >= 1) { const r = clamp((u - sU - .14) / .26, 0, 1); once("b1", () => { big(26); snd(() => { SFX.blast(2.8, 0); SFX.megaBeam && SFX.megaBeam(0); }); });   /* the tear opens: black void, violet and fire at its lips */
          ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = fade; ctx.fillStyle = "rgba(2,0,6,1)"; ctx.beginPath(); for (let q = 0; q <= 30; q++) { const P = at(q / 30); ctx[q ? "lineTo" : "moveTo"](P.x, P.y - H * .025 * r * Math.sin(q / 30 * Math.PI)); } for (let q = 30; q >= 0; q--) { const P = at(q / 30); ctx.lineTo(P.x, P.y + H * .025 * r * Math.sin(q / 30 * Math.PI)); } ctx.fill(); ctx.restore();
          for (let q = 0; q < (lo ? 10 : 24); q++) { const P = at(q / 23); gl(q % 2 ? VIO : FIRE, P.x, P.y + (h976(m.seed, q) - .5) * H * .05 * r, (10 + 8 * h976(m.seed + 1, q)) * d, fade * (1 - r * .5)); }
          hitIf(p => true, 2.4); } break; }
    } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv980(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }
