/* ---------- v1328 the Titans at full size again (owner: "Also now the titans are tiny, vorkah should be the rest") ----------
   v1325b capped each Titan's picture box (2L x L) to the field. A Titan only fills part of its box (Vorakh about a fifth of its width,
   Solarion two thirds), so the cap left them small, and the tall, narrow ones (Vorakh, Nivalor, Vespera) tiny: about 80 x 115 px on a
   phone, against 394 x 616 before v1325. Now the cap is on what is actually drawn: each Titan's visible width and height (its box times the
   share of it the model fills) may use most of its own half: in portrait the full width and 45% of the field's height, on a wide screen
   40% of the width and 88% of the height. So every Titan is about the same, large size again (a tall one as tall as that allows, a wide
   one as wide), and it still stands in its own half with the fleet's rows kept clear of it. */
function bt28V(vert, W, fh) { return vert ? { wb: W * .94, hb: fh * .45 } : { wb: W * .4, hb: fh * .88 }; }
bt26TiL = function (vert, W, fh) { const V = bt28V(vert, W, fh); return Math.min(V.hb, V.wb / 2); }; /* a Titan without a fill measure: its box is what shows */
bt26TiAt = function (b, q, W, H, top, bot, vert, lowS) { const fh = Math.max(1, bot - top), V = bt28V(vert, W, fh);
  return vert ? { x: W / 2, y: lowS ? top + V.hb * .5 + fh * .01 : bot - V.hb * .5 - fh * .01, rx: V.wb * .5, ry: V.hb * .5 } : { x: lowS ? W * .03 + V.wb * .5 : W * .97 - V.wb * .5, y: (top + bot) / 2, rx: V.wb * .5, ry: V.hb * .5 }; };
function bt28K(b, q, k, F0) { const P = b.l25, fh = Math.max(1, P.bot - P.top), V = bt28V(P.vert, P.W, fh), L = PNR.fitLr * MBF_Z, vw = 2 * L * Math.max(.05, F0.fx), vh = L * Math.max(.05, F0.fy);
  return clamp(k * Math.min(V.wb / Math.max(1, vw), V.hb / Math.max(1, vh)), .15, 1); }
