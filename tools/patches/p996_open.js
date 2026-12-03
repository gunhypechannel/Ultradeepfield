/* ---------- v996 every Anima fight: chained first, then he breaks free and the fight begins (owner: "All of his fights should be the
   same way, links connected and then broken free to start attacking") ----------
   After the VS card, every fight against Anima or any of his parts holds the battle clock for 2.6 seconds: the four forged chains lie
   whole across him edge to edge, strain and heat, and snap (v995's binding, now on real time and in every one of his fights, not only the
   two halves); only when the halves have whipped away does the clock start, so nobody fires a shot, his ships included, until he is free.
   The title card then shows his name over the broken chains. */
const AN_HOLD = 2600;
const anFightOf = b => { const m = b && b.r && b.r.mon; return !!(m && typeof AN_M !== "undefined" && AN_M[m]); };
function anOpenBind(ctx, b, W, H, d, lo, t) { if (!anFightOf(b)) return; if (b.anHold == null) b.anHold = AN_HOLD; if (b.intro > 0) return; if (!b.anBS) b.anBS = t; const u = (t - b.anBS) / AN_HOLD; if (u > 1.15) return;
  const E = b.epic || (b.epic = { ph: 0 }), a = clamp(u * 6, 0, 1) * clamp((1.15 - u) / .15, 0, 1);
  /* v995's binding, on this clock: snap at 75%, the halves gone by 100% */ const q = clamp(u / .75, 0, 1); AN_CH.sag = u < .75 ? .15 - .1 * q * q : .07; /* hanging heavy across him, pulled tighter as he strains (owner: "make the links hang a little to look more convincingly on him") */
  try { anTitleBind0(ctx, b, 0, W, H, d, clamp(u * .6 / .75, 0, 1.2), a, t, lo); } finally { AN_CH.sag = null; } }
{ const d2 = bmvDraw; bmvDraw = (ctx, b, scr, T, W, H, d, lo, t) => { const r = d2(ctx, b, scr, T, W, H, d, lo, t); try { anOpenBind(ctx, b, W, H, d, lo, t); } catch (e) {} return r; }; }
/* the title card no longer binds him itself: that happened before the clock started */
const anTitleBind0 = anTitleBind; anTitleBind = function () {};
