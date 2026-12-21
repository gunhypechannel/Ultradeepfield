
/* ---------- v1258 THE CUBE QUEEN, RELEASED (owner-approved): she wakes after the Eclipse, as the owner chose. The first time a commander
   opens the game after the first Eclipse has ended (eclDone() >= 1), "The Witness" plays once, full screen, before anything else. Until
   then nothing of her shows to players. The owner sees and plays all of it now from the Battle Lab: the reveal, Unbound and the Fall, and
   her two fights (stress tests "Titan · The Cube Queen"). ---------- */
const qwAwake = T => { try { return eclDone(T || now()) >= 1; } catch (e) { return false; } };
setInterval(() => { try {
  if (!S || S.qwSeen || !G.ready || !qwAwake()) return;
  if (sheet || battle || G.chr || G.opn || G.cineOn || tutOn() || advFilming() || document.hidden) return;
  S.qwSeen = now(); dirty(); qwPlay();
} catch (e) {} }, 5000);
setTimeout(() => { try {
  const lab0 = pnLabHTML; pnLabHTML = function (row, b) { const h = lab0.apply(this, arguments); try {
    return h + row("👑", "The Cube Queen", `Wakes for players after the first Eclipse (${qwAwake() ? "awake now" : "asleep"}). Her films play here for you only; her two fights are in the stress tests; "On map" shows her at her station on the preview record.`,
      b("qwLab", "1", "Reveal") + b("qwLab", "2", "Unbound") + b("qwLab", "3", "The Fall") + b("qwLab", "4", "Light") + b("qwLab", "6", "Ending") + b("qwLab", "5", S.pnPrev && S.pnPrev.cq ? "Map off" : "On map")); } catch (e) { return h; } };
  ACT.qwLab = d => { if (!ownerFree() && !duelOwner()) return; const v = +(d.v != null ? d.v : d.k); closeSheet();
    setTimeout(() => { if (v === 1) qwPlay(); else if (v === 2) qwUbPlay(); else if (v === 3) qwFallPlay(); else if (v === 5) { S.pnPrev = S.pnPrev && S.pnPrev.cq ? null : { on: 1, d: .5, at: now(), cq: 1 }; PNL = {}; dirty(); toast(S.pnPrev ? "The Cube Queen on your map (preview record, this device only)." : "Queen preview off."); render(); } else qwCutIn(); }, 300); };
} catch (e) {} }, 0);
