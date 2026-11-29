/* v881 the Spires' record (draft) */
Object.assign(ARCH, { h_spires: { cat: "choir", t: "The Spires", era: "This season", civ: "The Hollow Choir", loc: "Wherever the stars went out", img: null, th: "Catastrophic",
  frag: "Every Spire stands where a star used to be. Every one is listening to the others.",
  interp: "The Null Spires are not weapons. They are instruments: each one hums at a pitch that silences the space around it, and together they are tuned to one another across the galaxy. Break the three anchors that hold a Spire in tune and it falls silent, and so does the zone around it.",
  adv: "Three anchors, one Spire, fifteen minutes. They built something that can only be broken by people who trust each other, Commander. I hope that was a mistake on their part.",
  enc: ["Commander, an anchor broke and the Spire's pitch dropped. It's tuned to the others. They're all one instrument."], def: ["The Spire fell, and the silence round it lifted.", "Somewhere far away, the others went off key."] } });
ARCH_ORD.push("h_spires");
function hcArch2() { const M = hcS(); if (!archLv("h_spires") && (M.anc || 0) >= 1) archUnlock("h_spires", 1); if (archLv("h_spires") === 1 && Object.keys(M.spHit || {}).some(j => hcSpOf(hcSpSt(now()), +j).dead)) archUnlock("h_spires", 2); }
