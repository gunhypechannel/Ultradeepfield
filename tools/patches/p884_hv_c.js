/* v884 the harvest in battle */
Object.assign(CPROF, { hcweave: ["frigate", "ion", .1, .1, 3.5, 1], hcharv: ["station", "laser", .3, 0, 0, 2], hccantor: ["station", "ion", .3, 0, 0, 2], hceater: ["station", "ion", .3, 0, 0, 2] });
Object.assign(BOSSK, { hcweave: 1.5, hcharv: 2.1, hccantor: 2.6, hceater: 2.9 }); Object.assign(MIM_HULL, { hcweave: 1.2, hcharv: 1.7, hccantor: 2.2, hceater: 2.4 }); MIM_STA.hcharv = .5; MIM_STA.hccantor = .52; MIM_STA.hceater = .55;
Object.assign(MON_ATK, { hcweave: [["ion", 2, "#cdbdff", .16, {}], ["laser", 1, "#e8d49a", .2, {}]], hcharv: [["laser", 3, "#ffcf6a", .22, { hv: 1 }], ["ion", 2, "#e8d49a", .16, {}]],
  hccantor: [["laser", 6, "#fff6dc", .22, { flank: 1 }], ["ion", 4, "#cdbdff", .2, {}]], hceater: [["ion", 6, "#ffd27a", .24, { flank: 1 }], ["laser", 4, "#fff2c8", .28, { hv: 1 }]] });
Object.assign(MON_EL, { hcharv: "spirit", hccantor: "spirit", hceater: "spirit" });
