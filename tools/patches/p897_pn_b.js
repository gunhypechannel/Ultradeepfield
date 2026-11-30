/* v897 the Firstborn Pantheon in battle: every Titan a vast station on the far side of the field, its own fire and its own colours; the
   components and the spawn smaller, in the Titan's colours */
(() => { const W = (c1, c2, a, b, big) => [[a, big ? 8 : 5, c1, big ? .28 : .2, { flank: 1 }], [b, big ? 6 : 3, c2, big ? .3 : .18, { hv: 1 }]];
  const T = { pn_sol: ["#ffb04a", "#fff2c0", "plasma", "laser"], pn_ves: ["#b88cff", "#e8d8ff", "ion", "beam"], pn_nex: ["#6aff8a", "#d8ffb0", "acid", "ion"], pn_xer: ["#d58cff", "#ffd8ff", "beam", "ion"],
    pn_aur: ["#9fd4ff", "#e8d49a", "laser", "missile"], pn_aurs: ["#9fd4ff", "#fff2c8", "beam", "plasma"], pn_shv: ["#cfe6ff", "#ffe8a0", "beam", "ion"], pn_shvf: ["#ff5a8a", "#b46aff", "plasma", "ion"],
    pn_qtz: ["#6ae8ff", "#ffffff", "ion", "laser"], pn_qtzf: ["#ff5ad0", "#ff3a3a", "ion", "plasma"], pn_tha: ["#7ad8ff", "#e0f8ff", "beam", "ion"], pn_ifx: ["#ffe08a", "#ffffff", "plasma", "beam"], pn_ifxf: ["#ff3a2a", "#ffb04a", "plasma", "missile"] };
  for (const k in T) { const [c1, c2, a, b] = T[k]; CPROF[k] = ["station", a, .34, 0, 0, 3]; BOSSK[k] = 3.4; MIM_HULL[k] = 3; MIM_STA[k] = .6; MON_ATK[k] = W(c1, c2, a, b, 1); MON_EL[k] = PN_BY[PN_M[k]].el; }
  PN_DEF.forEach(D => D.forms.forEach(F => { const C = F.comp; if (!C || CPROF[C.m]) return; const c1 = F.col || D.col; CPROF[C.m] = ["station", "ion", .28, 0, 0, 2]; BOSSK[C.m] = 2.2; MIM_HULL[C.m] = 1.8; MIM_STA[C.m] = .5; MON_ATK[C.m] = W(c1, "#ffffff", "ion", "laser"); MON_EL[C.m] = D.el; }));
  for (const k in PN_ESC) { const c = PN_ESC[k][2]; CPROF[k] = ["cruiser", "plasma", .16, .1, 4.5, 1]; BOSSK[k] = 1.5; MIM_HULL[k] = 1.05; MON_ATK[k] = [["plasma", 3, c, .16, {}], ["laser", 2, "#ffffff", .12, {}]]; MON_EL[k] = PN_ESC[k][6]; } })();
