/* ---------- v1341 world bosses, super bosses and the Omega Cube get the fleet plan of v1339/v1340 (owner: "bring the bigger fleets to world boss and
   Omega Cube fights"): the boss on one fixed place, the fleet's formations and joint strike wings large in front of it. Drawing only. ---------- */
function bt41Bs(b) { return !!(b && b.superSide && b.r && (b.r.wb || b.r.sbk || b.r.omega) && !b.anb); }
function bt41At(b, W, H, mx) { if (!bt41Bs(b)) return bt40CuAt(b, W, H, mx); const f = bt25Fr(b), fh = H * (f.b - f.t), P = b.l25; if (H > W * 1.05) return [W / 2, H * f.t + fh * (b.r.omega ? .3 : .27)]; const left = P && !P.bad && P.low ? P.low === b.superSide : mx < W / 2; return [W * (left ? .28 : .72), H * f.t + fh * .5]; }
