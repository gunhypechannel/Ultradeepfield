/* the two Archive records of phase I (drafts for the owner's approval) */
ARCH_CAT.push(["choir", "The Dead Stars", "The Hollow Choir, the stars it takes, and the door that let it hear us."]);
Object.assign(ARCH, {
  h_silent: { cat: "choir", t: "The Silent Stars", era: "This season", civ: "Concord navigation corps", loc: "Every layer of the galaxy", img: null, th: "Extreme",
    frag: "The star did not die. Dying leaves something. This left a silence the shape of a star.",
    interp: "All through the galaxy, stars are going out one at a time: no collapse, no explosion, just an absence where their light was. Navigation arrays fail near every one, and in each silence a transmission repeats, using the Aetherion gateway's own handshake. Something beyond the gateway network heard it open, and is answering.",
    adv: "Every civilisation we've found was afraid of the dark, Commander. None of them ever said the dark could reach in and take the stars.",
    enc: ["Commander, a star just went out. Not collapsed. Out."], def: ["We've decoded enough to know it's not a message, Commander.", "It's a reply. Someone out there heard the gateway open, and they're answering."] },
  h_choir: { cat: "choir", t: "A Song With No Singer", era: "This season", civ: "Unknown, from beyond the Aetherion network", loc: "Around the silent stars", img: null, th: "Catastrophic",
    frag: "Their ships make no sound and leave no wake. Our sensors hear them anyway, as a chord just below hearing.",
    interp: "The first Hollow Choir vessels are scouts: crescent hulls of black glass and bone-white ceramic that move without engines, hung in gravity like ornaments. They gather around dying stars and take measurements, then move on to the next. They do not answer hails. Our sensors render their signals as a low, unbroken chord, and the crews who listen too long have started calling them a choir.",
    adv: "They're not here to take our worlds, Commander. Not yet. They're here to take the light we live by.",
    enc: ["Commander, our sensors are picking up a sound from their ships. Like singing, far away."], def: ["We've destroyed enough of their scouts to see the pattern, Commander.", "They're not scouting us. They're surveying the stars. Like a harvest crew walking the field."] } });
ARCH_ORD.push("h_silent", "h_choir");
function hcArch() { const M = hcS(); if (!archLv("h_silent") && Object.keys(M.inv).length) archUnlock("h_silent", 1); if (archLv("h_silent") === 1 && Object.keys(M.dec).length >= 3) archUnlock("h_silent", 2);
  if (!archLv("h_choir") && (M.pat || 0) >= 1) archUnlock("h_choir", 1); if (archLv("h_choir") === 1 && (M.pat || 0) >= 5) archUnlock("h_choir", 2); }
