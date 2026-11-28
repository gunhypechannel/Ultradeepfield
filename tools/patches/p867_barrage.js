/* v867 the Annihilation Barrage rebuilt (owner: "why is eternal commander annihilation missiles not working ?"). They flew, but as thin
   red streaks with small blasts, and the whole volley vanished if the ship it was aimed at died in mid-flight. Now: each missile is a real
   missile (a white-hot body, a red flame, a long grey smoke trail), every missile keeps the spot it was fired at even when its target dies,
   the blasts are larger, and the last, great one plays out in full. */
function cntEterBarrage(ctx, b, m, u, S0, E0, Lg, d, T, t, scr, hit, rs, W, H) { const arms = [[.42, -.3], [.42, .3], [-.35, -.28], [-.35, .28]].map(([x, y]) => ({ x: S0.x + x * Lg, y: S0.y + y * Lg * .5 }));
  const fo = m.fo || (m.fo = kFoes(b, m.s).filter(j => scr[j])), lp = m.lp || (m.lp = {}); /* lp: where each missile lands, fixed when it is fired */
  if (u < .2) for (const P of arms) { const p = .55 + .45 * Math.sin(T * 9); ctx.globalAlpha = p; ctx.drawImage(rs, P.x - 16 * d, P.y - 16 * d, 32 * d, 32 * d); } /* the bays open, pulsing red */
  const N = 40, ws = glowSprite("#ffffff");
  for (let j = 0; j < N; j++) { const wave = j % 3, t0 = .18 + wave * .07 + (j / N) * .05, k = clamp((u - t0) / .42, 0, 1); if (u < t0) continue; const P = arms[j % 4];
    if (!lp[j]) { const tg = scr[fo[(j * 7) % Math.max(1, fo.length)]] || E0; lp[j] = { x: tg.x + Math.sin(j * 12.9) * 26 * d, y: tg.y + Math.cos(j * 7.3) * 14 * d }; }
    const TX = lp[j].x, TY = lp[j].y, apex = Math.max(H * .07, Math.min(P.y, TY) - H * (.14 + .06 * (j % 4))), at = q => ({ x: P.x + (TX - P.x) * q, y: (1 - q) * (1 - q) * P.y + 2 * (1 - q) * q * apex + q * q * TY });
    if (k < 1) { const h = at(k); ctx.lineCap = "round";
      for (let s = 0; s < 6; s++) { const q0 = Math.max(0, k - .05 * (s + 1)), q1 = Math.max(0, k - .05 * s), A = at(q0), B = at(q1); ctx.globalAlpha = .3 * (1 - s / 6); ctx.strokeStyle = "rgba(200,185,185,1)"; ctx.lineWidth = (3 + s * 1.3) * d; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); } /* smoke, widening as it drifts */
      const pv = at(Math.max(0, k - .02)), dx = h.x - pv.x, dy = h.y - pv.y, dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl, fl = .7 + .3 * Math.sin(T * 40 + j);
      ctx.globalAlpha = 1; ctx.drawImage(rs, h.x - ux * 8 * d - 13 * d * fl, h.y - uy * 8 * d - 13 * d * fl, 26 * d * fl, 26 * d * fl); /* the flame */
      ctx.strokeStyle = "rgba(255,235,225,1)"; ctx.lineWidth = 3.2 * d; ctx.beginPath(); ctx.moveTo(h.x - ux * 9 * d, h.y - uy * 9 * d); ctx.lineTo(h.x + ux * 3 * d, h.y + uy * 3 * d); ctx.stroke(); /* the body */
      ctx.globalAlpha = .9; ctx.drawImage(ws, h.x - 5 * d, h.y - 5 * d, 10 * d, 10 * d); }
    else { const last = j === N - 1, kv = (u - (t0 + .42)) / (last ? .4 : .24); if (kv >= 0 && kv < 1) { cntVac(ctx, TX, TY, (last ? 150 : 44) * d, kv, d, rs, j); hit(m, TX, TY, true); if (last && !m.big) { m.big = 1; b.slowUntil = Math.max(b.slowUntil || 0, t + 900); b.shake = Math.max(b.shake || 0, 24 * d); } if (last && kv < .55) b.kDark = Math.max(b.kDark || 0, .4 * Math.sin(Math.PI * kv / .55)); } } } }
