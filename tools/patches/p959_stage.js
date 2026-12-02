/* ---------- v959 a Titan fight staged as a cinematic scene (owner: "whats so hard about putting the bosses big in the background and our
   fleet in the foreground? I told you to scale the ships for those kinds of fights? Build a cinematic scene that scales the ships against
   the bosses") ----------
   Two depth layers: the Titan big in the background, centred high in the sky and drawn first, behind everything; the fleet in the
   foreground, held in a battle line across the lower third and drawn over it, every ship smaller so the Titan towers over them (the
   planet-sized C. Destroyers smallest of all, so they no longer rival it). A haze in the Titan's own colour lies between the two layers,
   so it reads colossal and far away. */
const PN_GIANT = k => k === "worldbreaker" || (typeof TITAN_LEN !== "undefined" && !!TITAN_LEN[k]);
function pnStage(b, scr, W, H) { if (!b.pnTF || !b.Q) return; const Q = b.Q, ti = Q.findIndex(q => q && q.role === "station" && PN_M[q.k]); if (ti < 0) return;
  if (!b.pnOrd && b.ord) { b.pnOrd = 1; b.ord = [ti].concat(b.ord.filter(i => i !== ti)); }                       /* the Titan drawn first: the background */
  if (scr[ti]) scr[ti] = Object.assign({}, scr[ti], { x: W * .5, y: H * .35 + Math.sin(performance.now() * .00035) * H * .006 });
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const A = [];
  Q.forEach((q, i) => { if (!q || q.side !== "a" || !scr[i]) return; A.push(i); x0 = Math.min(x0, scr[i].x); x1 = Math.max(x1, scr[i].x); y0 = Math.min(y0, scr[i].y); y1 = Math.max(y1, scr[i].y); });
  if (!A.length) return; const S = b.pnBox || (b.pnBox = { x0, x1, y0, y1 }); S.x0 += (x0 - S.x0) * .05; S.x1 += (x1 - S.x1) * .05; S.y0 += (y0 - S.y0) * .05; S.y1 += (y1 - S.y1) * .05;   /* the fleet's spread, eased so the line holds steady */
  for (const i of A) { const p = scr[i], u = (p.x - S.x0) / Math.max(1, S.x1 - S.x0), v = (p.y - S.y0) / Math.max(1, S.y1 - S.y0), g = PN_GIANT(Q[i].k);
    scr[i] = Object.assign({}, p, { x: g ? W * (.5 + .3 * (clamp(u, 0, 1) - .5)) : W * (.08 + .84 * clamp(u, -.05, 1.05)), y: H * (g ? .79 : .6 + .17 * clamp(v, -.05, 1.05)), s: (p.s || 1) * (g ? .3 : .58) }); } }
/* the haze between the layers, in the Titan's colour, drawn just after the Titan (before the fleet) */
{ const s0 = pnStaDraw; pnStaDraw = (ctx, b, q, i, cx, cy, Lr, T, real) => { const r = s0(ctx, b, q, i, cx, cy, Lr, T, real);
    try { if (b && b.pnTF && q && TT[q.k] && !b.lowFx) { const c = TT[q.k].ac, m = ctx.getTransform(), sx = Math.hypot(m.a, m.b) || 1, W = ctx.canvas.width / sx, H = ctx.canvas.height / sx, col = `${Math.round(c[0] * 120)},${Math.round(c[1] * 120)},${Math.round(c[2] * 160)}`;
        const g = ctx.createLinearGradient(0, H * .44, 0, H * .72); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.55, `rgba(${col},.2)`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.fillStyle = g; ctx.fillRect(-W, H * .44, W * 3, H * .28); ctx.restore(); } } catch (e) {}
    return r; }; }
