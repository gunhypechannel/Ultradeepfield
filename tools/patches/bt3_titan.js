/* ---------- v1328 the Titans at full size again (owner: "Also now the titans are tiny, vorkah should be the rest") ----------
   v1325b capped each Titan's picture box (2L x L) to the field. A Titan only fills part of its box (Vorakh about a fifth of its width,
   Solarion two thirds), so the cap left them small, and the tall, narrow ones (Vorakh, Nivalor, Vespera) tiny: about 80 x 115 px on a
   phone, against 394 x 616 before v1325. Now the cap is on what is actually drawn: each Titan's visible width and height (its box times the
   share of it the model fills) may use most of its own half: in portrait the full width and 72% of the field's height, on a wide screen
   46% of the width and 92% of the height; the fleet's half gives way (its rows take the rest of the field). So every Titan is about the same, large size again (a tall one as tall as that allows, a wide
   one as wide), and it still stands in its own half with the fleet's rows kept clear of it. */
function bt28V(vert, W, fh) { return vert ? { wb: W * .98, hb: fh * .72 } : { wb: W * .46, hb: fh * .92 }; }
bt26TiL = function (vert, W, fh) { const V = bt28V(vert, W, fh); return Math.min(V.hb, V.wb / 2); }; /* a Titan without a fill measure: its box is what shows */
/* the Titan's room: in portrait from the top of the screen's field (the band kept for flagships is empty on the Titan's side) down to a
   clear gap above the fleet's rows, at most 72% of that field; on a wide screen its own half */
function bt28Box(b, vert, W, H, top, bot, lowS) { const f = b.f25 || { t: .14, b: .79 }, T0 = Math.min(top, H * f.t), B0 = Math.max(bot, H * f.b), fhF = Math.max(1, B0 - T0), V = bt28V(vert, W, fhF);
  if (vert) { const fhP = Math.max(1, bot - top), sh = fhP * (.22 - .012); if (lowS) { V.hb = Math.min(V.hb, bot - sh - T0 - fhF * .015); V.y = T0 + V.hb * .5 + fhF * .01; } else { V.hb = Math.min(V.hb, B0 - (top + sh) - fhF * .015); V.y = B0 - V.hb * .5 - fhF * .01; } }
  else V.y = (top + bot) / 2;
  V.hb = Math.max(V.hb, (bot - top) * .3); return V; }
bt26TiAt = function (b, q, W, H, top, bot, vert, lowS) { const V = bt28Box(b, vert, W, H, top, bot, lowS);
  return vert ? { x: W / 2, y: V.y, rx: V.wb * .5, ry: V.hb * .5 } : { x: lowS ? W * .03 + V.wb * .5 : W * .97 - V.wb * .5, y: V.y, rx: V.wb * .5, ry: V.hb * .5 }; };
function bt28K(b, q, k, F0, ctx) { const P = b.l25, V = bt28Box(b, P.vert, P.W, P.H, P.top, P.bot, q.side === P.low); let u = 1; try { const m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1; u = (ctx.canvas.width / sx) / Math.max(1, P.W); } catch (e) {} /* the Titan may be drawn on a sharper layer: its units into the field's */ const L = PNR.fitLr * MBF_Z / Math.max(.2, u) / Math.max(.05, k) /* its size at k = 1: the fit scales in proportion to k */, vw = 2 * L * Math.max(.05, F0.fx), vh = L * Math.max(.05, F0.fy);
  return clamp(Math.min(V.wb / Math.max(1, vw), V.hb / Math.max(1, vh)), .15, 1); } /* exact, the same from every layer it is drawn on */
