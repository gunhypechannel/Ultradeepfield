/* ---------- v995 every Anima fight opens with him in chains, and he breaks them (owner: "The battle should start with him chained and the
   links connected and him breaking through or out") ----------
   The title card's four chains are there from the first frame, whole and connected edge to edge across him. They strain (trembling
   harder, the links heating from gold to red, his eyes burning through), then at 60% of the card they snap where he pushes through:
   each chain parts near the middle and its two halves whip back to the edges, links flying loose with sparks, a flash, a shake, a
   moment of slow time and a ringing metal crack. His title comes up over the broken chains. */
function anBindSnd() { try { if (!SFX.ok()) return; const c = AU.ctx, t = c.currentTime, o = efxOut(t, 0, .5, 2); if (!o) return;
    for (const [f, a] of [[523, .12], [1187, .09], [1764, .07], [2489, .05], [3310, .04]]) efxOsc(o, t, "triangle", f, f * .985, a, .002, 1.6);   /* struck metal, inharmonic */
    efxNz(o, t, "highpass", 6000, 2500, .8, .3, .001, .18); efxOsc(o, t, "sine", 70, 30, .45, .005, .9); efxNz(o, t + .02, "lowpass", 1600, 120, .7, .3, .01, .8);
    for (let i = 0; i < 8; i++) { const f = 1800 + Math.random() * 3000; efxOsc(o, t + .1 + Math.random() * .6, "triangle", f, f, .03, .002, .2); } } catch (e) {} }
function anTitleBind(ctx, b, T, W, H, d, u, a, t, lo) { const E = b.epic || (b.epic = { ph: 0 }), SN = .6, s = Math.max(7 * d, W * .024), cx = W / 2, cy = H * .4;
  const R = E.bind || (E.bind = [0, 1, 2, 3].map(i => ({ y: H * (.22 + i * .12), bx: cx + (Math.random() - .5) * W * .16, sag: (i % 2 ? 1 : -1) }))), st0 = AN_CH.strain, hot0 = AN_CH.hot, tt0 = AN_CH.t;
  const pre = clamp(u / SN, 0, 1), strain = pre * pre, post = clamp((u - SN) / .3, 0, 1);
  if (u >= SN && !E.bound) { E.bound = 1; b.shake = Math.max(b.shake || 0, 18 * d); b.flash = Math.max(b.flash || 0, .45); b.slowUntil = Math.max(b.slowUntil || 0, t + 700); anBindSnd();
    for (const r of R) for (let j = 0; j < (lo ? 5 : 12); j++) { const an = Math.random() * TAU, v = (80 + Math.random() * 260) * d; try { efxP(b, { k: j % 3 ? "shard" : "spark", x: r.bx, y: r.y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 60 * d, g: 420 * d, life: .7 + Math.random() * .6, s: (j % 3 ? 4 + Math.random() * 4 : 8) * d, r: an, vr: (Math.random() - .5) * 14, c: j % 3 ? "255,200,96" : "255,240,200" }); } catch (e) {} } }
  ctx.save(); ctx.globalCompositeOperation = "source-over"; AN_CH.strain = .3 + .7 * strain; AN_CH.hot = u < SN ? clamp((pre - .45) / .5, 0, 1) : 0; AN_CH.t = t;
  for (let i = 0; i < R.length; i++) { const r = R[i], y = r.y;
    if (u < SN) { /* whole, edge to edge, straining */ const sh = strain * 3 * d * Math.sin(t * .09 + i * 2); try { anLinks(ctx, -s * 2, y + sh, W + s * 2, y - sh, s, .95 * a, i * .37); } catch (e) {} }
    else { /* snapped: each half whips back to its edge */ const k = 1 - Math.pow(1 - post, 3), lx = r.bx + (-s * 2 - r.bx) * k, rx = r.bx + (W + s * 2 - r.bx) * k, dy = r.sag * 40 * d * Math.sin(post * Math.PI), fa = a * (1 - post * .6);
      if (post < 1) { try { anLinks(ctx, -s * 2, y, lx, y + dy, s, .95 * fa, i * .37); anLinks(ctx, W + s * 2, y, rx, y - dy, s, .95 * fa, i * .61); } catch (e) {} } } }
  AN_CH.strain = st0; AN_CH.hot = hot0; AN_CH.t = tt0;
  /* the glow of him pushing through: building behind the chains, then bursting where they part */
  ctx.globalCompositeOperation = "lighter"; const gl = (x, y, rr, c, al) => { if (al <= 0) return; ctx.globalAlpha = Math.min(1, al); ctx.drawImage(glowSprite(c), x - rr, y - rr, rr * 2, rr * 2); };
  if (u < SN) gl(cx, cy, W * (.2 + .35 * strain), "rgba(255,150,60,1)", .35 * strain * a); else { const e = post; gl(cx, cy, W * (.3 + .9 * e), "rgba(255,200,120,1)", (1 - e) * .9 * a); gl(cx, cy, W * .2 * (1 - e), "#ffffff", (1 - e) * .7 * a); for (const r of R) gl(r.bx, r.y, W * .12 * (1 - e) + 10 * d, "rgba(255,230,170,1)", (1 - e) * a); }
  ctx.restore(); }
