/* v882 the Great Stars' Archive cards (drafts): the Twelve Lights, and one card for every star (its picture is its own 3D render) */
ARCH_CAT.push(["gstars", "The Great Stars", "Twelve stars the Architects built their wall around, and the alliances who hold them."]);
Object.assign(ARCH, { x_gstars: { cat: "gstars", t: "The Twelve Lights", era: "Before the wall", civ: "The Architects", loc: "Every layer of the galaxy", img: "art/gs/s11.webp", th: "Extreme",
  frag: "Twelve fires to hold the dark open. Guard them, or there will be nothing left to guard.",
  interp: "The Architects did not choose where to build their wall: they built it around twelve stars. Their surveys call them anchors. Every star in the galaxy leans a little toward them, the way iron filings lean toward a magnet, and when one burns brighter the whole galaxy is a little warmer. The Architects left guardians at each one. Some are still there.",
  adv: "I always thought the wall kept something out, Commander. Now I think it was built to keep twelve lights in. Something out there wants them.",
  enc: ["Whoever holds a Great Star feels it in everything: worlds produce more, ships fly faster, shields hold longer."], def: ["Twelve lights. Every alliance in the galaxy will want one.", "The Architects were not guarding the stars from us. They were guarding them for us."] } });
ARCH_ORD.push("x_gstars");
GS_DEF.forEach((D, i) => { const k = "x_gs" + i, L = LAYERS[D.lay - 1];
  ARCH[k] = { cat: "gstars", t: D.n, era: "Older than the Concord", civ: "Guarded by " + D.gn, loc: `Layer ${D.lay} · ${L.name}`, img: `art/gs/s${i}.webp`, th: ["Low", "Low", "Moderate", "Moderate", "High", "High", "Severe", "Severe", "Extreme", "Extreme", "Catastrophic", "Catastrophic"][i],
    frag: GS_FRAG[i], interp: D.d + " Its light gives the alliance that holds it " + gsBonusTxt(D.b) + ".", adv: GS_SAY.s[i], enc: [GS_ENC[i]], def: ["Claimed for your alliance.", "Its light is yours while you hold it."] }; ARCH_ORD.push(k); });
