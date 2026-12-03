/* ---------- v986 Thalassor, the ocean made a weapon (owner: "Thalassor needs more water or aqua elemental attacks, use energy and hydrogen
   build up and Cannon with water bubbles and ice shards", then "Yes build it all") ----------
   Eight attacks of water, ice and hydrogen, each with its own movement of his six arms:
     Hydrogen Cannon: his arms draw water up out of the sea into his core; it fizzes with hydrogen, swells, and fires a superheated beam
       that bursts into steam, bubbles and ice shards.
     Bubble Barrage: every arm pumps out wobbling pressure bubbles that swell and burst into shockwaves; some freeze and shatter.
     Tidal Displacement: his arms rake down and a towering wave rises and crashes across the fleet.
     Cryo Shardstorm: a cloud condenses over the fleet, freezes white, and falls as a hail of ice shards.
     Oceanic Storm: waterspouts twist up under the ships, lightning in the rain.
     Worldforming Pulse: geysers burst up from the ocean world one after another, rings of water rolling out.
     Planetary Energy Harvest: the ships' energy drains up into him as glowing droplets; his core blazes.
     Abyssal Maelstrom (signature): a whirlpool opens under the fleet and drags it in; the cannon fires down into its eye and the hydrogen
       detonates: a white flash, steam over everything, ice falling. */
Object.assign(BMV_DUR, { thcan: 3.4, thbub: 3.2, thtide: 3.2, thcryo: 3.2, thstorm: 3.2, thpulse: 3.2, thharv: 3.2, thmael: 4.4 });
BMV.pn_tha.seq = ["thcan", "thbub", "thtide", "thcryo", "thstorm", "thpulse", "thharv"]; BMV.pn_tha.sig = "thmael";
BMV_NM.pn_tha = { thcan: "Hydrogen Cannon", thbub: "Bubble Barrage", thtide: "Tidal Displacement", thcryo: "Cryo Shardstorm", thstorm: "Oceanic Storm", thpulse: "Worldforming Pulse", thharv: "Planetary Energy Harvest", thmael: "Abyssal Maelstrom" };
const MV986 = new Set(Object.keys(BMV_NM.pn_tha));
const TH_FIRE = { thcan: .45, thbub: .3, thtide: .32, thcryo: .5, thstorm: .3, thpulse: .35, thharv: .3, thmael: .6 };
/* his arms for each attack: how hard they gather (wu) and thrust (st) at moment u */
function thArms(a, u) { const E = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), f = TH_FIRE[a] || .4; let wu = 0, st = 0;
  if (a === "thbub") { wu = E(u / f) * (u < f ? 1 : .3); st = u > f && u < .85 ? .7 * Math.max(0, Math.sin((u - f) * 38)) : 0; }
  else if (a === "thstorm") { wu = E(u / f) * (u < f ? 1 : .4); st = u > f && u < .9 ? .4 + .3 * Math.sin(u * 22) : 0; }
  else if (a === "thpulse") { wu = u < f ? E(u / f) : 0; st = [.35, .5, .65].reduce((m, p) => Math.max(m, 1 - Math.abs(u - p) / .07), 0); }
  else if (a === "thharv") { wu = u < .9 ? E(u / f) : 1 - E((u - .9) / .1); st = 0; }
  else { wu = u < f ? E(u / f) : Math.max(0, 1 - (u - f) / .06); st = u >= f ? Math.max(0, 1 - (u - f) / .25) : 0; }
  return { wu, st }; }
{ const l0 = pnPupLive; pnPupLive = function (k, t, T, b) { if (k === "pn_tha") { let best = null; for (const m of (b && b.bmA) || []) { if (!MV986.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u >= 0 && u <= 1 && (!best || m.t0 > best.t0)) best = { a: m.a, u }; } PNR.thMv = best; } return l0(k, t, T, b); }; }
{ const t0 = PN_ANIM.tha; PN_ANIM.tha = (J, s, a, k) => { const mv = PNR.thMv; if (!mv) return t0(J, s, a, k); const A = thArms(mv.a, mv.u); t0(J, s, A, k);
    if (J.body) { if (mv.a === "thcan" || mv.a === "thmael") J.body.position.x -= .5 * A.st; if (mv.a === "thtide") J.body.rotation.z -= .25 * A.st; }
    if (J.halo) J.halo.rotation.y += (mv.a === "thmael" ? 6 : 1.5) * A.wu * mv.u; }; }
/* his beak, his core and the six nozzles on screen this frame */
const TH_TIP = [[.46, -2.14, .66], [0, -2.14, .88], [-.46, -2.14, .66], [.46, -2.14, -.66], [0, -2.14, -.88], [-.46, -2.14, -.66]];
function thPts(b, D) { try { const o = PNR.o, cam = PNR.cam; if (!o || PNR.k !== "pn_tha" || !D) return; const J = pnPupJ(o), M = D.M, out = { tips: [] }; o.updateMatrixWorld(true);
    const pr = (j, off) => { const v = j.localToWorld(new TH.Vector3(off[0], off[1], off[2])).project(cam), x = D.x + D.w * (v.x + 1) / 2, y = D.y + D.h * (1 - v.y) / 2; return { x: M.a * x + M.c * y + M.e, y: M.b * x + M.d * y + M.f }; };
    if (J.head) { out.beak = pr(J.head, [1.35, -.9, 0]); out.core = pr(J.head, [.05, -.05, 0]); } for (let i = 0; i < 6; i++) { const j = J["a" + i + "c"]; if (j) out.tips.push(pr(j, TH_TIP[i])); } b.thP = out; } catch (e) {} }
function thAt(b, p, ctx) { if (!p) return { x: b.scC.x, y: b.scC.y }; try { const M = ctx.getTransform().invertSelf(); return { x: M.a * p.x + M.c * p.y + M.e, y: M.b * p.x + M.d * p.y + M.f }; } catch (e) { return p; } }
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { if (!b || !q || q.k !== "pn_tha") return s0(ctx, b, q, i, cx, cy, Lr, T, real);
    let sc = 1, dy = Math.sin(performance.now() * .0007) * Lr * .015; for (const m of b.bmA || []) { if (!MV986.has(m.a)) continue; const u = (T - m.t0) / BMV_DUR[m.a]; if (u < 0 || u > 1) continue; const A = thArms(m.a, u); sc *= 1 + .05 * A.st + .02 * A.wu; dy -= Lr * .03 * A.wu; }
    ctx.save(); ctx.translate(cx, cy + dy); ctx.scale(sc, sc); ctx.translate(-cx, -cy); const di = ctx.drawImage; let D = null; ctx.drawImage = function (im, x, y, w, h) { if (PNR.r && im === PNR.r.domElement && arguments.length === 5) D = { x, y, w, h, M: ctx.getTransform() }; return di.apply(this, arguments); };
    try { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real); thPts(b, D); return r; } finally { delete ctx.drawImage; if (ctx.drawImage !== di) ctx.drawImage = di; ctx.restore(); } }; }
/* the water itself */
function mv986(ctx, b, T, W, H, d, lo, t) { if (epicKey(b) !== "pn_tha" || !b.scC) return; const A = (b.bmA || []).filter(m => MV986.has(m.a)); if (!A.length) return;
  const foes = [], fx = []; b.Q.forEach((q, i) => { if (q && q.side !== "d" && b.n[i] > 0 && b.scr && b.scr[i]) { foes.push(i); fx.push(b.scr[i]); } });
  let mx = W / 2, my = H * .75; if (fx.length) { mx = fx.reduce((s, p) => s + p.x, 0) / fx.length; my = fx.reduce((s, p) => s + p.y, 0) / fx.length; } const m0 = Math.min(W, H);
  const AQ = "rgba(80,200,255,1)", DEEP = "rgba(30,110,255,1)", FOAM = "rgba(225,248,255,1)", ICE = "rgba(200,240,255,1)", PLAS = "rgba(190,170,255,1)", STEAM = "rgba(200,215,230,1)";
  const gl = (c, x, y, r, a) => { if (a <= 0 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); };
  const big = s => { b.shake = Math.max(b.shake || 0, s * d); b.flash = Math.max(b.flash || 0, s / 45); b.slowUntil = Math.max(b.slowUntil || 0, t + s * 12); };
  const rnd = (s, j) => { const v = Math.sin(s * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }, pick = (m, j) => fx.length ? fx[Math.floor(rnd(m.seed + 3, j) * fx.length) % fx.length] : { x: W * (.2 + .6 * rnd(m.seed, j)), y: H * .8 };
  const line = (pts, w, c, a) => { ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], j) => ctx[j ? "lineTo" : "moveTo"](x, y)); ctx.stroke(); };
  const bubble = (x, y, r, a, ice) => { ctx.globalAlpha = a; ctx.strokeStyle = ice ? ICE : AQ; ctx.lineWidth = Math.max(1, r * .14); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); if (ice) { ctx.fillStyle = "rgba(200,240,255,.35)"; ctx.fill(); } gl(FOAM, x - r * .35, y - r * .4, r * .3, a); };
  const shard = (x, y, s, rot, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a; ctx.fillStyle = ICE; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * .35, s * .5); ctx.lineTo(-s * .35, s * .5); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const steam = (x, y, r, a) => { ctx.save(); ctx.globalCompositeOperation = "screen"; gl(STEAM, x, y, r, a * .6); ctx.restore(); };
  const P = b.thP || {}, tips = (P.tips || []).map(p => thAt(b, p, ctx)), core = thAt(b, P.core, ctx), beak = thAt(b, P.beak, ctx);
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const m of A) { const D = BMV_DUR[m.a], u = (T - m.t0) / D, f = TH_FIRE[m.a]; if (u < 0 || u > 1.02) continue; const fade = Math.min(1, u / .05, (1.02 - u) / .15), up = clamp(u / f, 0, 1), v = clamp((u - f) / (1 - f), 0, 1);
    const once = (key, fn) => { if (!m[key]) { m[key] = 1; fn(); } }, hitIf = (test, size) => { const hit = m.h986 || (m.h986 = {}); fx.forEach((p, j) => { const i = foes[j]; if (hit[i] || !test(p)) return; hit[i] = t; aexBoom(b, p.x, p.y, t + 80, size, Object.keys(hit).length % 3 === 1); }); };
    if (u >= f) once("fire", () => { big(m.a === "thmael" ? 24 : m.a === "thcan" ? 16 : 10); try { SFX.blast(m.a === "thmael" ? 2.8 : 2.2, 0); } catch (e) {} if (b.alive) b.alive.rec = 1; });
    switch (m.a) {
      case "thcan": { /* the draw: water rising from every nozzle into his core, hydrogen fizzing round it */
        if (u < f + .05) { tips.forEach((p, j) => { for (let q = 0; q < (lo ? 5 : 10); q++) { const g = ((t * .0009 + q / 10 + j * .17) % 1), x = p.x + (core.x - p.x) * g, y = p.y + (core.y - p.y) * g - Math.sin(g * Math.PI) * m0 * .06; gl(q % 3 ? AQ : FOAM, x, y, (3 + 3 * g) * d, fade * up); } });
          const R = m0 * (.03 + .06 * up); gl(AQ, core.x, core.y, R * 2.2, fade * up); gl(FOAM, core.x, core.y, R, fade * up); for (let q = 0; q < (lo ? 6 : 16); q++) { const a = q * 2.4 + t * .004 * (1 + q % 3), r = R * (1.3 + .5 * Math.sin(t * .01 + q)); bubble(core.x + Math.cos(a) * r, core.y + Math.sin(a) * r * .8, (2 + 2 * rnd(q, 1)) * d * (1 + up), fade * up * .9); }
          if (up > .5 && !lo) for (let q = 0; q < 3; q++) line([[core.x, core.y], [core.x + (rnd(Math.floor(t / 50), q) - .5) * R * 4, core.y + (rnd(Math.floor(t / 50), q + 5) - .5) * R * 4]], 1.5 * d, PLAS, up); break; }
        const w = m0 * .05 * (1 - v * .6), wob = Math.sin(t * .03) * 4 * d; for (const [k2, c, al] of [[2.4, DEEP, .5], [1.4, AQ, .9], [.5, FOAM, 1]]) line([[beak.x, beak.y], [mx + wob, my]], w * k2, c, fade * al * (1 - v * .5));
        for (let q = 0; q < (lo ? 10 : 26); q++) { const g = rnd(m.seed, q), e = (v * 3 + g) % 1, a = g * TAU; steam(mx + Math.cos(a) * m0 * .2 * e, my + Math.sin(a) * m0 * .08 * e - e * m0 * .1, m0 * .06 * (.5 + e), (1 - e) * fade); shard(mx + Math.cos(a) * m0 * .3 * e, my + Math.sin(a) * m0 * .2 * e, 6 * d, a + t * .01, (1 - e) * fade); bubble(mx + Math.cos(a + 1) * m0 * .25 * e, my - e * m0 * .15, 4 * d * (1 + e), (1 - e) * fade, 0); }
        hitIf(p => Math.hypot(p.x - mx, p.y - my) < m0 * .3, 1.8); break; }
      case "thbub": { /* pressure bubbles pumped from each nozzle; they drift, swell, burst; some freeze and shatter */
        const n = lo ? 9 : 18; for (let j = 0; j < n; j++) { const src = tips[j % Math.max(1, tips.length)] || core, Tg = pick(m, j), t0 = f + j * .025, q = (u - t0) / .4; if (q < 0) continue; const ice = j % 3 === 0;
          if (q < 1) { const x = src.x + (Tg.x - src.x) * q + Math.sin(q * 9 + j) * 8 * d, y = src.y + (Tg.y - src.y) * q, r = (6 + 10 * q) * d * (1 + .1 * Math.sin(t * .02 + j)); bubble(x, y, r, fade, ice && q > .7); }
          else if (q < 1.5) { const e = (q - 1) / .5; if (ice) for (let s = 0; s < 6; s++) shard(Tg.x + Math.cos(s) * e * m0 * .08, Tg.y + Math.sin(s) * e * m0 * .08, 5 * d, s + e * 4, 1 - e); else { ctx.globalAlpha = 1 - e; ctx.strokeStyle = AQ; ctx.lineWidth = 3 * d * (1 - e); ctx.beginPath(); ctx.arc(Tg.x, Tg.y, m0 * .1 * e, 0, TAU); ctx.stroke(); }
            if (!m["b" + j]) { m["b" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.1, j % 4 === 0); } } }
        if (u < f) tips.forEach(p => gl(AQ, p.x, p.y, m0 * .03 * up, up)); break; }
      case "thtide": { /* a towering wave rises at the edge and crashes across */
        if (u < f) { tips.forEach(p => gl(AQ, p.x, p.y, m0 * .025 * up, up)); break; } const x = -W * .3 + W * 1.6 * shvEz(v), hgt = H * .55 * Math.sin(Math.min(1, v * 1.3) * Math.PI * .9 + .2), base = H * .93;
        ctx.save(); ctx.globalCompositeOperation = "source-over"; const g = ctx.createLinearGradient(0, base - hgt, 0, base); g.addColorStop(0, "rgba(150,230,255,.85)"); g.addColorStop(.3, "rgba(40,130,230,.75)"); g.addColorStop(1, "rgba(5,30,90,.85)"); ctx.globalAlpha = fade; ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - W * 1.4, base); for (let q = 0; q <= 40; q++) { const g = q / 40, xx = x - W * 1.4 + g * W * 1.4, pr = (.3 + .7 * Math.pow(g, 1.4)) * (1 + .06 * Math.sin(g * 11 + t * .004)); ctx.lineTo(xx, base - hgt * pr); } ctx.quadraticCurveTo(x + W * .08, base - hgt * 1.08, x + W * .1, base - hgt * .72); ctx.quadraticCurveTo(x + W * .02, base - hgt * .82, x + W * .04, base - hgt * .5); ctx.lineTo(x + W * .06, base); ctx.closePath(); ctx.fill(); ctx.restore();
        for (let q = 0; q < (lo ? 10 : 30); q++) { const a = rnd(m.seed, q), xx = x - W * .12 + a * W * .2, yy = base - hgt * (.9 + .25 * rnd(q, 2)) - rnd(t * .01, q) * 10; gl(FOAM, xx, yy, (3 + 4 * a) * d, fade); }
        hitIf(p => p.x < x + W * .05 && p.y > base - hgt * 1.1, 1.6); break; }
      case "thcryo": { /* the cloud gathers, freezes, falls */
        const cy = my - H * .3, fr = clamp((u - f * .6) / (f * .4), 0, 1); for (let q = 0; q < (lo ? 8 : 18); q++) { const x = mx + (rnd(m.seed, q) - .5) * W * .8, y = cy + (rnd(m.seed, q + 30) - .5) * H * .08; ctx.save(); ctx.globalCompositeOperation = "screen"; gl(fr > .5 ? ICE : STEAM, x, y, m0 * (.06 + .05 * rnd(q, 3)) * up, fade * up * .7); ctx.restore(); }
        if (fr > 0) gl(ICE, mx, cy, W * .45, fr * .25 * fade);
        if (u >= f) { const n = lo ? 18 : 44; for (let j = 0; j < n; j++) { const Tg = pick(m, j), dl = rnd(m.seed + 2, j) * .5, q = (v - dl) / .25; if (q < 0) continue; const x0 = Tg.x + (rnd(m.seed, j) - .5) * W * .2;
            if (q < 1) shard(x0 + (Tg.x - x0) * q, cy + (Tg.y - cy) * q, 7 * d, Math.atan2(Tg.y - cy, Tg.x - x0) + Math.PI / 2, fade); else if (q < 1.6) { const e = (q - 1) / .6; for (let s = 0; s < 4; s++) shard(Tg.x + Math.cos(s * 1.6) * e * 30 * d, Tg.y - Math.abs(Math.sin(s * 1.6)) * e * 30 * d, 3 * d, s * 2 + e * 5, 1 - e); gl(ICE, Tg.x, Tg.y, 14 * d, 1 - e); if (!m["c" + j]) { m["c" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1, j % 5 === 0); } } } }
        break; }
      case "thstorm": { /* waterspouts twisting up under the ships, lightning in the rain */
        if (!lo) for (let q = 0; q < 40; q++) { const x = (rnd(q, 1) * W + t * .3) % W, y = ((rnd(q, 2) * H + t * .9) % H); line([[x, y], [x - 4 * d, y + 18 * d]], 1 * d, AQ, .35 * fade); }
        const n = Math.min(3, Math.max(1, fx.length)); for (let j = 0; j < n; j++) { const Tg = pick(m, j), h2 = H * .45 * clamp((u - f * .5) / .3, 0, 1); for (let s = 0; s < 14; s++) { const g = s / 13, y = Tg.y + H * .05 - g * h2, r = (10 + 40 * g) * d, a = t * .01 + s * .6; ctx.globalAlpha = fade * .7; ctx.strokeStyle = s % 2 ? AQ : FOAM; ctx.lineWidth = 2 * d; ctx.beginPath(); ctx.ellipse(Tg.x + Math.sin(a) * 6 * d * g, y, r, r * .25, 0, 0, TAU); ctx.stroke(); }
          if (u > f && Math.floor(t / 130) % 3 === j) line([[Tg.x + 20 * d, Tg.y - h2], [Tg.x - 10 * d, Tg.y - h2 * .6], [Tg.x + 8 * d, Tg.y - h2 * .3], [Tg.x, Tg.y]], 2.5 * d, FOAM, fade); if (u > f) hitIf(p => Math.hypot(p.x - Tg.x, p.y - Tg.y) < m0 * .12, 1.3); } break; }
      case "thpulse": { /* geysers from the world below, one after another */
        for (let j = 0; j < 5; j++) { const Tg = pick(m, j), q = (u - f - j * .06) / .35; if (q < 0 || q > 1) continue; const top = H * 1.02 - (H * 1.02 - Tg.y + H * .1) * Math.sin(Math.min(1, q * 1.4) * Math.PI / 2), a = 1 - q;
          ctx.globalAlpha = a * fade; for (const [w2, c] of [[22, DEEP], [12, AQ], [4, FOAM]]) { ctx.strokeStyle = c; ctx.lineWidth = w2 * d; ctx.beginPath(); ctx.moveTo(Tg.x, H * 1.02); ctx.lineTo(Tg.x, top); ctx.stroke(); } for (let s = 0; s < 8; s++) gl(FOAM, Tg.x + (rnd(j, s) - .5) * 40 * d, top - rnd(j, s + 9) * 20 * d, 5 * d, a);
          ctx.strokeStyle = AQ; ctx.lineWidth = 3 * d * a; ctx.beginPath(); ctx.ellipse(Tg.x, Tg.y, m0 * .2 * q, m0 * .07 * q, 0, 0, TAU); ctx.stroke(); if (!m["g" + j]) { m["g" + j] = 1; aexBoom(b, Tg.x, Tg.y, t, 1.4, 1); hitIf(p => Math.hypot(p.x - Tg.x, p.y - Tg.y) < m0 * .14, 1.3); } } break; }
      case "thharv": { /* the ships' energy rising into him as droplets */
        const n = Math.min(lo ? 6 : 12, fx.length); for (let j = 0; j < n; j++) { const p = fx[j]; for (let q = 0; q < 6; q++) { const g = ((u - f) * 2 + q / 6 + j * .07) % 1; if (u < f) continue; const x = p.x + (core.x - p.x) * g, y = p.y + (core.y - p.y) * g + Math.sin(g * Math.PI) * m0 * .05; gl(q % 2 ? AQ : FOAM, x, y, (3 + 2 * (1 - g)) * d, fade); } }
        gl(AQ, core.x, core.y, m0 * (.05 + .12 * up), fade); gl(FOAM, core.x, core.y, m0 * .04 * (1 + up), fade); if (u > f + .1) hitIf(() => true, .9); break; }
      case "thmael": { /* the whirlpool, then the cannon into its eye */
        const op = clamp(u / .35, 0, 1), R = m0 * .45 * op, rot = t * .004; ctx.save(); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = .4 * op * fade; ctx.fillStyle = "rgba(2,10,40,1)"; ctx.beginPath(); ctx.ellipse(mx, my, R, R * .42, 0, 0, TAU); ctx.fill(); ctx.restore();
        for (let j = 0; j < 5; j++) { const pts = []; for (let q = 0; q < 36; q++) { const g = q / 35, a = rot + j / 5 * TAU + g * 6; pts.push([mx + Math.cos(a) * R * (1 - g * .9), my + Math.sin(a) * R * .42 * (1 - g * .9)]); } line(pts, 4 * d, j % 2 ? AQ : FOAM, fade * op * .8); }
        for (const p of fx) line([[p.x, p.y], [p.x + (mx - p.x) * .25 * op, p.y + (my - p.y) * .25 * op]], 1.5 * d, AQ, .5 * op * fade);
        if (u < f) { gl(AQ, core.x, core.y, m0 * .08 * up, up); for (let q = 0; q < 8; q++) bubble(core.x + Math.cos(q + t * .005) * m0 * .08, core.y + Math.sin(q + t * .005) * m0 * .06, 4 * d, up, 0); hitIf(p => Math.hypot(p.x - mx, (p.y - my) / .42) < R * .8, 1); break; }
        const bw = m0 * .07 * (1 - v); for (const [k2, c] of [[2.5, DEEP], [1.3, AQ], [.5, FOAM]]) line([[beak.x, beak.y], [mx, my]], bw * k2, c, fade * (v < .3 ? 1 : 1 - (v - .3) / .7));
        if (v > .12) { const e = clamp((v - .12) / .5, 0, 1); once("det", () => { big(30); try { SFX.megaBeam && SFX.megaBeam(0); } catch (x) {} }); gl("rgba(255,255,255,1)", mx, my, Math.hypot(W, H) * .7 * e, (1 - e) * 1.2); for (let q = 0; q < (lo ? 10 : 30); q++) { const a = rnd(q, 7) * TAU, r = Math.hypot(W, H) * .5 * e * rnd(q, 8); steam(mx + Math.cos(a) * r, my + Math.sin(a) * r * .6, m0 * .12, (1 - e)); shard(mx + Math.cos(a) * r * 1.2, my + Math.sin(a) * r * .8 + e * H * .1, 7 * d, a, 1 - e); } hitIf(() => true, 2.6); }
        break; }
    } }
  ctx.restore(); }
{ const d0 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d0(ctx, b, scr, T, W, H, d, lo, t); try { b.scr = scr; mv986(ctx, b, T, W, H, d, lo, t); } catch (e) {} return r; }; }
