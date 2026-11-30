/* v899 the Neverending Punishment in battle: the season's beasts, sentinels, ghost fleets, Executioners and the Wyrm */
(() => { const W = (c1, c2, a, b, n1, n2) => [[a, n1, c1, .2, { flank: 1 }], [b, n2, c2, .16, { hv: 1 }]];
  const T = { anfrac: ["cruiser", "#9fb8ff", "#d8e8ff", "ion", "beam", 1.6, 1.2], ansent: ["station", "#ffd47a", "#fff2c8", "laser", "beam", 1.8, 1.4], anport: ["station", "#b46aff", "#e8d8ff", "ion", "plasma", 2.2, 1.6],
    ancfrig: ["frigate", "#b8c8ff", "#ffffff", "laser", "ion", 1, 1], ancdest: ["destroyer", "#b8c8ff", "#ffffff", "laser", "missile", 1.1, 1.05], anccrui: ["cruiser", "#c8b8ff", "#ffffff", "ion", "beam", 1.25, 1.1],
    anccarr: ["carrier", "#c8b8ff", "#e8c26a", "missile", "laser", 1.4, 1.2], ancdrea: ["dreadnought", "#e8c26a", "#fff2c8", "beam", "plasma", 2, 1.5],
    anexec: ["station", "#e8c26a", "#ffffff", "beam", "plasma", 3, 2.4], anwyrm: ["station", "#9fd4ff", "#ffd47a", "plasma", "ion", 3.2, 2.6] };
  for (const k in T) { const [sh, c1, c2, a, b, bk, hl] = T[k], big = bk >= 3; CPROF[k] = [sh === "station" ? "station" : "cruiser", a, big ? .34 : .16, sh === "station" ? 0 : .1, sh === "station" ? 0 : 4.5, big ? 3 : 1];
    BOSSK[k] = bk; MIM_HULL[k] = hl; if (big) MIM_STA[k] = .6; MON_ATK[k] = W(c1, c2, a, b, big ? 8 : 3, big ? 6 : 2); MON_EL[k] = AN_UNITS[k][7]; } })();
