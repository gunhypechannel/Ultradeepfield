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
  const up = vert && /^pn_qtzf?$/.test(q.k) ? Math.min(V.hb, V.wb * .96) * .2 : 0; /* his coils hang below the middle of his picture */
  return vert ? { x: W / 2, y: V.y - up, rx: V.wb * .5, ry: V.hb * .5 } : { x: lowS ? W * .03 + V.wb * .5 : W * .97 - V.wb * .5, y: V.y, rx: V.wb * .5, ry: V.hb * .5 }; };
function bt28K(b, q, k, F0, ctx) { const P = b.l25, V = bt28Box(b, P.vert, P.W, P.H, P.top, P.bot, q.side === P.low); let u = 1; try { const m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1; u = (ctx.canvas.width / sx) / Math.max(1, P.W); } catch (e) {} /* the Titan may be drawn on a sharper layer: its units into the field's */ const L = PNR.fitLr * MBF_Z / Math.max(.2, u) / Math.max(.05, k) /* its size at k = 1: the fit scales in proportion to k */, vw = 2 * L * Math.max(.05, F0.fx), vh = L * Math.max(.05, F0.fy);
  return clamp(Math.min(V.wb / Math.max(1, vw), V.hb / Math.max(1, vh)), .15, 1); } /* exact, the same from every layer it is drawn on */
/* Quetzalcoatl and the Cube Queen are drawn by their own code, which never measures how much of the picture they fill, so they kept the
   small v1325b box (half size, and a third). Their share of the picture, from the drawn pixels; the others' is what their fit settles on, used
   only until it has measured (while the model loads), so a Titan doesn't start small and jump: [of the half width, of the half height] */
const BT28_FILL = { pn_sol: [0.65, 0.76], pn_ves: [0.34, 0.85], pn_nex: [0.33, 0.68], pn_xer: [0.35, 0.69], pn_aur: [0.29, 0.62], pn_aurs: [0.27, 0.65], pn_shv: [0.27, 0.7], pn_shvf: [0.27, 0.7], pn_vor: [0.2, 0.64], pn_vora: [0.2, 0.64], pn_niv: [0.21, 0.66], pn_niva: [0.2, 0.67], pn_tha: [0.29, 0.7], pn_ifx: [0.24, 0.67], pn_ifxf: [0.23, 0.66], pn_qtz: [.56, 1.02, .34, .63], pn_qtzf: [.56, 1.02, .34, .63], pn_cq: [.37, .51, .3, .51], pn_cqf: [.38, .51, .3, .51] }; /* the last two: on a wide screen, where they are framed differently (her outer cubes may drift past her half) */
{ const k0 = bt26StaK; bt26StaK = function (b, q, W, H, fh, zs) { const F = q && q.role === "station" ? BT28_FILL[q.k] : null; if (!F || !b || b.anb) return k0.apply(this, arguments);
    try { const vert = bt26Vert(W, H), P = b.l25, V = P && !P.bad && P.W === W && P.H === H ? bt28Box(b, vert, W, H, P.top, P.bot, q.side === P.low) : bt28V(vert, W, fh), raw = W * (MIM_STA[q.k] || .24 * clamp(zs || 1, .6, 1.25)) * MBF_Z;
      return clamp(Math.min(V.wb / (2 * (!vert && F[2] || F[0])), V.hb / (!vert && F[3] || F[1])) / Math.max(1, raw), .2, 1); } catch (e) { return k0.apply(this, arguments); } }; }
/* a Titan's escorts: v1325's formations blew them up to twice their size in the middle of the Titan. Back to about their old size, and to
   the sides of the Titan (portrait) or in front of it (wide screens), so its face is clear */
{ const p0 = bt25Plan; bt25Plan = function (b, scr, Q, W, H, top, bot) { const P = p0.apply(this, arguments);
    try { const ti = bt26Ti(b, Q); if (ti >= 0 && P && P.u) { const E = []; for (const i in P.u) if (PN_M[Q[i].k] === "esc" && !E.includes(P.u[i])) E.push(P.u[i]); const fh = Math.max(1, bot - top), lowS = Q[ti].side === P.low;
        E.forEach((e, n) => { const sd = n % 2 ? 1 : -1, row = n >> 1; e.s *= .5; e.w *= .5; if (P.vert) { e.x = W * (.5 + sd * .37); e.y = lowS ? top + fh * (.1 + .12 * row) : bot - fh * (.1 + .12 * row); } else { e.x = W * (lowS ? .47 - .05 * row : .53 + .05 * row); e.y = (top + bot) / 2 + (E.length > 1 ? sd * fh * .24 : -fh * .24); } }); } } catch (e) {}
    return P; }; }
