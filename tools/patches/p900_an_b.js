/* v900 the Celestial Siege in battle: the two halves of Anima as giants on the far side; the objectives' guardians */
(() => { const T = { anup: ["#ffd47a", "#9fd4ff", "beam", "laser", 3.6, 4], aninfc: ["#ff7a3a", "#ffc860", "plasma", "missile", 3.6, 4], aninfb: ["#ff5a2a", "#ffb04a", "plasma", "beam", 3.6, 4], aninf: ["#ff5a2a", "#ffb04a", "plasma", "beam", 3.6, 4],
    aneye: ["#9fd4ff", "#ffffff", "beam", "ion", 1.8, 1.4], anarm: ["#ffd47a", "#ffffff", "laser", "missile", 1.6, 1.3], anctd: ["#b46aff", "#e8d8ff", "ion", "beam", 1.5, 1.2], angrv: ["#7a8aff", "#d8e0ff", "ion", "laser", 1.5, 1.2],
    andcor: ["#b46aff", "#ffffff", "beam", "plasma", 2.2, 1.6], ancrwn: ["#fff2c8", "#ffd47a", "beam", "laser", 2.2, 1.6] };
  for (const k in T) { const [c1, c2, a, b, bk, hl] = T[k], big = bk >= 3; CPROF[k] = ["station", a, big ? .34 : .2, 0, 0, big ? 3 : 2]; BOSSK[k] = bk; MIM_HULL[k] = hl; MIM_STA[k] = big ? .6 : .5;
    MON_ATK[k] = [[a, big ? 8 : 4, c1, big ? .28 : .18, { flank: 1 }], [b, big ? 6 : 3, c2, big ? .3 : .16, { hv: 1 }]]; MON_EL[k] = AN_SGU[k][5]; } })();
