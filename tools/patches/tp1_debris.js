/* v1272 a teleporting world brings its debris field (owner: "if a player gets wiped they can teleport their planet and all the debris
   comes with them so they can rebuild; if they relocate players can still take debris if they don't recover it all in time"). The field
   already belongs to the planet, so it moves with it and any commander can still send Recyclers to it at the new orbit: say so. */
setTimeout(() => { const t0 = ACT.teleport; if (!t0) return; ACT.teleport = function (d) { const p = d && G.byId[d.id], tid0 = p && p.tid, r = t0.apply(this, arguments);
  try { if (p && p.tid !== tid0 && p.debris && (p.debris.m || 0) + (p.debris.c || 0) > 0) setTimeout(() => toast(`Its debris field came with it: ${fmt(p.debris.m || 0)} metal and ${fmt(p.debris.c || 0)} crystal. Send Recyclers before other commanders find it.`, "info"), 1200); } catch (e) {} return r; }; }, 0);
