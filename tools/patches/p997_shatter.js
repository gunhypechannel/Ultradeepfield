/* ---------- v997 the opening chains shatter and fade (owner: "He breaks through? I want like shatter and then fade") ----------
   When he breaks free the four chains no longer part in two and whip away: every link of every chain bursts loose at once, flung out
   from where he pushes through, spinning and tumbling down, glowing hot for a moment, then fading out over about a second and a half,
   with sparks and shards among them. The fight starts while the last links are still falling. */
function anShatterBuild(b, W, H, d) { const E = b.epic || (b.epic = { ph: 0 }), R = E.bind; if (!R || E.shards2) return; const s = Math.max(7 * d, W * .024), P = [], cx = W / 2, cy = H * .4;
  for (const r of R) { const x0 = -s * 2, x1 = W + s * 2, L = x1 - x0, n = Math.max(2, Math.floor(L / (s * 1.25))), sag = L * .05;
    for (let j = 0; j < n; j++) { const u = (j + .5) / n, x = x0 + L * u, y = r.y + 4 * u * (1 - u) * sag, dx = x - r.bx, dy = y - cy, dl = Math.hypot(dx, dy) || 1, kick = (110 + 180 * Math.exp(-Math.abs(dx) / (W * .25))) * d * (.6 + Math.random() * .8);
      P.push({ x, y, a: Math.atan2(sag * 4 * (1 - 2 * u), L), e: j % 2, vx: dx / dl * kick + (Math.random() - .5) * 60 * d, vy: dy / dl * kick * .6 - (60 + Math.random() * 100) * d, vr: (Math.random() - .5) * 7, s, del: Math.abs(dx) / W * .12 }); } }
  E.shards2 = P; }
function anShatterDraw(ctx, b, t, d, H) { const E = b.epic, P = E && E.shards2; if (!P || !E.snapT) return; const e = (t - E.snapT) / 1000; if (e > 2.0) return; ctx.save(); ctx.globalCompositeOperation = "source-over";
  for (const p of P) { const k = Math.max(0, e - p.del), al = clamp(1 - (k - .3) / 1.4, 0, 1); if (al <= 0) continue; const x = p.x + p.vx * k, y = p.y + p.vy * k + 230 * d * k * k, sc = 1 - .25 * clamp(k / 1.4, 0, 1);
    ctx.globalAlpha = al; ctx.save(); ctx.translate(x, y); ctx.rotate(p.a + p.vr * k); ctx.scale(sc, sc); anLinkDraw(ctx, p.s, p.e, k < .4); ctx.restore(); }
  ctx.globalCompositeOperation = "lighter"; for (const p of P) { const k = Math.max(0, e - p.del); if (k > .5) continue; const x = p.x + p.vx * k, y = p.y + p.vy * k + 230 * d * k * k; ctx.globalAlpha = (1 - k / .5) * .5; ctx.drawImage(glowSprite("rgba(255,170,80,1)"), x - p.s, y - p.s, p.s * 2, p.s * 2); }
  ctx.restore(); ctx.globalAlpha = 1; }
anOpenBind = function (ctx, b, W, H, d, lo, t) { if (!anFightOf(b)) return; if (b.anHold == null) b.anHold = AN_HOLD; if (b.intro > 0) return; if (!b.anBS) b.anBS = t; const u = b.anHold > 0 ? 1 - b.anHold / AN_HOLD : 1 + (t - (b.anEnd || (b.anEnd = t))) / AN_HOLD; if (u > 1.9) return; /* on the battle's own clock, so the snap and the start of the fight always line up */
  const E = b.epic || (b.epic = { ph: 0 }), a = clamp(u * 6, 0, 1);
  if (u < .75) { const q = clamp(u / .75, 0, 1); AN_CH.sag = .15 - .1 * q * q; try { anTitleBind0(ctx, b, 0, W, H, d, clamp(u * .6 / .75, 0, .5999), a, t, lo); } finally { AN_CH.sag = null; } }
  else { if (!E.snapT) { E.snapT = t; anShatterBuild(b, W, H, d); try { anTitleBind0(ctx, b, 0, W, H, d, .6, 0, t, lo); } catch (e) {} /* its one-time crack: flash, shake, slow time, sparks, sound; drawn invisible */ }
    anShatterDraw(ctx, b, t, d, H);
    /* the light of him breaking through, fading */ const e = clamp((t - E.snapT) / 900, 0, 1); if (e < 1) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = (1 - e) * .8; const r = W * (.3 + .8 * e); ctx.drawImage(glowSprite("rgba(255,200,120,1)"), W / 2 - r, H * .4 - r, r * 2, r * 2); ctx.restore(); ctx.globalAlpha = 1; } } };
