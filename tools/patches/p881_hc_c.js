/* v881 the Spire, its anchors and the Void Lancer in battle */
Object.assign(CPROF, { hclanc: ["frigate", "laser", .1, .12, 4.5, 1], hcspire: ["station", "ion", .3, 0, 0, 2], hcanc: ["station", "laser", .3, 0, 0, 2] });
Object.assign(BOSSK, { hclanc: 1.7, hcspire: 2.3, hcanc: 1.9 }); Object.assign(MIM_HULL, { hclanc: 1.15, hcspire: 1.9, hcanc: 1.4 }); MIM_STA.hcspire = .5; MIM_STA.hcanc = .44;
Object.assign(MON_ATK, { hclanc: [["laser", 2, "#fff6dc", .3, { hv: 1 }], ["ion", 2, "#e8d49a", .16, {}]], hcspire: [["ion", 5, "#e8d49a", .2, { flank: 1 }], ["laser", 3, "#b89aff", .26, { hv: 1 }]], hcanc: [["laser", 3, "#cdbdff", .16, {}], ["ion", 3, "#e8d49a", .16, {}]] });
Object.assign(MON_EL, { hcspire: "spirit", hcanc: "spirit" });
