/* ---------- v973 Anima's paintings come alive, and the Titans' shields answer (owner: "none of the anima fights sway or anything, i thought
   you said we could apply some convincing effects to his painting to make him a tad more reactive, none of the titans have any reactive
   shields what can we do about all of that?") ----------
   1. Every painted body in a fight (Anima's sealed body behind his objectives, his judge and his beast, the painted bosses) now lives: it
      breathes slowly and sways, a faint heat haze runs through it, its burning parts (eyes, cracks, glyphs) pulse like a heartbeat, and it
      answers your fleet: every volley that lands jolts it, and the heavy ones send a ripple running through the picture from where they hit.
   2. The Titans fight inside a shield: a bubble of light in their own colour that flares where your shots land, hex cells lighting up in a
      patch and a ripple running round the bubble from the hit. As the fight turns it cracks; at the last stand it shatters, and what is
      left flickers, weak and redder. */
const PAINT = new WeakSet();
{ const f0 = pnImg; pnImg = function () { const c = f0.apply(this, arguments); if (c) PAINT.add(c); return c; }; }
if (typeof anBImgF === "function") { const f0 = anBImgF; anBImgF = function () { const c = f0.apply(this, arguments); if (c) PAINT.add(c); return c; }; }
if (typeof anBImg === "function") { const f0 = anBImg; anBImg = function () { const c = f0.apply(this, arguments); if (c) PAINT.add(c); return c; }; }
/* the fleet's hits on the painted side since the last frame */
/* every impact the battle draws (hull hits and shield splashes); the heavy ones send a ripple */
function batImpacts(b) { return (b.hits || []).concat(b.hexes || []); }
function aliveHits(b, S, t) { let mx = S.last; for (const h of batImpacts(b)) { if (h.t <= S.last) continue; mx = Math.max(mx, h.t); const big = h.r > 18 * (b.d || 1);
    S.rec = Math.min(1, S.rec + (big ? .25 : .05)); if (big && S.rip.length < 6) S.rip.push({ y: h.y, x: h.x, t: h.t, a: 1 }); else if (!big && S.rip.length < 3 && Math.random() < .15) S.rip.push({ y: h.y, x: h.x, t: h.t, a: .45 }); }
  S.last = mx; S.rip = S.rip.filter(r => t - r.t < 1100); }
function aliveDraw(ctx, D0, im, x, y, w, h, b, t, lo) { const S = b.alive || (b.alive = { rec: 0, last: 0, rip: [], f: 0 });
  if (S.f !== t) { S.f = t; aliveHits(b, S, t); S.rec *= .94; }
  /* slow and heavy: a long breath (about 6 s), a slower sway from the base, and a jolt up and back when the fleet hits it */
  const br = 1 + .016 * Math.sin(t * .00105) - .02 * S.rec, rot = .008 * Math.sin(t * .00052) + .004 * Math.sin(t * .00031 + 1.7), bx = x + w / 2, by = y + h;
  ctx.save(); ctx.translate(bx + w * .006 * Math.sin(t * .00041), by - h * .008 * S.rec); ctx.rotate(rot); ctx.scale(br, br); ctx.translate(-bx, -by);
  const iw = im.width, ih = im.height;
  if (lo) D0.call(ctx, im, x, y, w, h);
  else { const N = 64, sh = ih / N, dh = h / N;
    for (let j = 0; j < N; j++) { const yc = y + (j + .5) * dh; let dx = w * .0016 * Math.sin(j * .3 + t * .0016) * (.4 + .6 * (j / N));   /* the haze, strongest low where it burns */
      for (const r of S.rip) { const u = (t - r.t) / 1100, D = u * h * .9, z = (Math.abs(yc - r.y) - D) / (h * .045); dx += r.a * w * .007 * (1 - u) * Math.exp(-z * z) * Math.sin(j * .45 + u * 14); }
      D0.call(ctx, im, 0, j * sh, iw, sh + 1, x + dx, y + j * dh, w, dh + 1); } }
  /* the burning parts pulse: a heartbeat, brighter when it is struck */
  if (!lo) { const hb = Math.pow(Math.max(0, Math.sin(t * .0021)), 6) + .6 * Math.pow(Math.max(0, Math.sin(t * .0021 - .5)), 8), a0 = ctx.globalAlpha;
    ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a0 * clamp(.05 + .1 * hb + .3 * S.rec, 0, .5); D0.call(ctx, im, x, y, w, h); ctx.globalAlpha = a0; ctx.globalCompositeOperation = "source-over"; }
  ctx.restore(); }
function aliveWrap(ctx, b, t, lo, fn) { const D0 = CanvasRenderingContext2D.prototype.drawImage;
  ctx.drawImage = function (im, x, y, w, h) { if (arguments.length === 5 && PAINT.has(im)) { try { return aliveDraw(this, D0, im, x, y, w, h, b, t, lo); } catch (e) { return D0.call(this, im, x, y, w, h); } } return D0.apply(this, arguments); };
  try { return fn(); } finally { delete ctx.drawImage; } }
{ const p0 = pnBack; pnBack = function (ctx, b, W, H, t, T, d, lo) { return aliveWrap(ctx, b, t, lo, () => p0(ctx, b, W, H, t, T, d, lo)); }; }
{ const a0 = anBack; anBack = function (ctx, b, W, H, t, T, d, lo) { return aliveWrap(ctx, b, t, lo, () => a0(ctx, b, W, H, t, T, d, lo)); }; }

/* 2. the Titans' shields */
const TSH_HIT = 650;
function tshTP(b) { const end = b.end || 20; return [end * .36, Math.max(end * .68, end * .36 + 2.8)]; } /* the fight's two turning points, as the banners have them */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    if (!r || !q || !b || !real || !PN_FX[q.k] || !BMV[q.k] || b.lowFx) return r;
    try { const t = performance.now(), L = Lr * (typeof MBF_Z !== "undefined" ? MBF_Z : 1), rx = L * .6, ry = L * .78, X = cx, Y = cy - L * .04, C = PN_FX[q.k][2], [tp1, tp2] = tshTP(b);
      const sh = T < tp2 ? 1 : clamp((T - tp2 - 1.2) / 2, 0, 1) * .55; /* after the last stand: what is left of it, weak */
      const hot = T >= tp2, col = a => hot ? `rgba(255,${Math.round(90 + 60 * (1 - sh))},70,${a})` : `rgba(${C},${a})`, S = b.tsh || (b.tsh = {});
      const hits = batImpacts(b).filter(h => t - h.t < TSH_HIT && ((h.x - X) / rx) ** 2 + ((h.y - Y) / ry) ** 2 < 1.7), heat = Math.min(1, hits.length / 6), flick = hot ? (.55 + .45 * Math.sin(t * .031) * Math.sin(t * .017)) : 1;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      /* the bubble itself: barely there until it is struck */
      if (sh > 0) { const g = ctx.createRadialGradient(X, Y, Math.min(rx, ry) * .55, X, Y, Math.max(rx, ry)); g.addColorStop(0, col(0)); g.addColorStop(.85, col(.05 + .12 * heat)); g.addColorStop(1, col(0));
        ctx.globalAlpha = sh * flick; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, TAU); ctx.fill();
        ctx.globalAlpha = sh * flick * (.1 + .22 * heat); ctx.strokeStyle = col(1); ctx.lineWidth = Math.max(1, L * .006); ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, TAU); ctx.stroke(); }
      /* where each shot lands: a patch of hex cells flares on the bubble, and a ripple runs round it */
      if (sh > 0) for (const h of hits) { const u = (t - h.t) / TSH_HIT, a = Math.atan2((h.y - Y) / ry, (h.x - X) / rx), px = X + Math.cos(a) * rx, py = Y + Math.sin(a) * ry, al = (1 - u) * sh * flick, s = L * (h.big ? .05 : .034);
        ctx.globalAlpha = al * .9; ctx.drawImage(glowSprite(col(1)), px - s * 3, py - s * 3, s * 6, s * 6);
        ctx.strokeStyle = col(1); ctx.lineWidth = Math.max(1, L * .004); ctx.globalAlpha = al * .85;
        for (let k = 0; k < 7; k++) { const hx = px + (k ? Math.cos(k * TAU / 6) * s * 1.75 : 0), hy = py + (k ? Math.sin(k * TAU / 6) * s * 1.75 : 0); ctx.beginPath(); for (let m = 0; m <= 6; m++) { const g = m * TAU / 6 + Math.PI / 6; ctx[m ? "lineTo" : "moveTo"](hx + Math.cos(g) * s, hy + Math.sin(g) * s); } ctx.stroke(); }
        const sp = .15 + u * 1.3; ctx.globalAlpha = al * .55; ctx.lineWidth = Math.max(1, L * .01 * (1 - u)); ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, a - sp, a + sp); ctx.stroke(); }
      /* as the fight turns, the bubble cracks */
      if (T >= tp1 && sh > 0) { if (!S.cr) { S.cr = []; for (let k = 0; k < 6; k++) { const a = k * 1.05 + .4, P = [[a, 1]]; let aa = a, rr = 1; for (let m = 0; m < 4; m++) { aa += (Math.sin(k * 7 + m * 3) * .5) * .25; rr -= .07; P.push([aa, rr]); } S.cr.push(P); } }
        ctx.globalAlpha = sh * flick * (.3 + .4 * heat) * clamp((T - tp1) / .6, 0, 1); ctx.strokeStyle = "rgba(255,255,255,1)"; ctx.lineWidth = Math.max(1, L * .004);
        for (const P of S.cr) { ctx.beginPath(); P.forEach(([a, rr], m) => ctx[m ? "lineTo" : "moveTo"](X + Math.cos(a) * rx * rr, Y + Math.sin(a) * ry * rr)); ctx.stroke(); } }
      /* the last stand: it shatters */
      const e = T - tp2; if (e > 0 && e < 1.6) { const u = e / 1.6; ctx.globalAlpha = (1 - u); ctx.drawImage(glowSprite(`rgba(${C},1)`), X - rx * 1.2, Y - ry * 1.2, rx * 2.4, ry * 2.4);
        ctx.fillStyle = `rgba(${C},1)`; for (let k = 0; k < 18; k++) { const a = k / 18 * TAU + Math.sin(k * 5.1) * .2, R = 1 + u * (.5 + .4 * Math.abs(Math.sin(k * 2.3))), sx = X + Math.cos(a) * rx * R, sy = Y + Math.sin(a) * ry * R + u * u * L * .3, z = L * .03 * (1 - u * .5);
          ctx.globalAlpha = (1 - u) * .9; ctx.beginPath(); ctx.moveTo(sx, sy - z); ctx.lineTo(sx + z * .7, sy + z * .4); ctx.lineTo(sx - z * .6, sy + z * .6); ctx.closePath(); ctx.fill(); }
        if (!S.br) { S.br = 1; b.shake = Math.max(b.shake || 0, 16); try { SFX.shield && SFX.shield(0); SFX.blast && SFX.blast(1.4, 0); } catch (x) {} } }
      ctx.restore(); } catch (e) {}
    return r; }; }
