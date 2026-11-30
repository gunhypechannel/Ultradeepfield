/* ---------- v897 THE FIRSTBORN PANTHEON, phase 1: nine Titans in play (switched off for players until version.json carries "pn": 1) ----------
   The owner's brief ("FIRSTBORN PANTHEON" master prompt, twelve paintings in tools/art_src/pn). Chapter 3 of the story opens with it, the
   year after the Aetherion saga: from its first day a Titan awakens every 9 days (Solarion, Vespera, Nexaris, Xerathis, Aurelion, Shivara,
   Quetzalcoatl, Thalassor, Ifryx), each in its own zone of the galaxy, and stays until the galaxy brings it down; it rests 3 days and wakes
   again. Every Titan fights its own way: components to break (anchors, rifts, roots, petals, spires, relics, conductors, collectors,
   furnaces), attacks it telegraphs on a clock, phases as it weakens, and three of them (Shivara, Quetzalcoatl, Ifryx) change form halfway,
   with a new set of components and new rules. Aurelion stands up for its last stand.
   Shared record event/pn {k, t: {<titan>: {r, hp, f, fT, rt, heat, dead, c: {i: {hp, dead, ch}}, hit: {uid: n}}}} under lock + compare-
   and-set, like the Choir's. The owner previews any chapter (S.pnPrev, the Battle Lab; this device only, its own record event/pn_prev).
   All lore, names and Advisor lines are drafts awaiting the owner's approval; none are voiced. */
const PN_H = 3600e3, PN_D = 864e5, PN_LEN = 84 * PN_D, PN_STEP = 9 * PN_D, PN_REST = 3 * PN_D, PN_RG = 2 * PN_H;
const pnT0 = () => VP_BASE + (PRO + 25) * VP_LEN; /* the first season of chapter 3 */
const pnPrevOn = () => !!(S && S.pnPrev && S.pnPrev.on && ownerFree());
const pnFlag = () => !!(G.flags && G.flags.pn);
function pnClock(T) { T = T || now(); if (pnPrevOn()) { const p = S.pnPrev; return { e: (p.d || 0) * PN_D + Math.max(0, T - p.at), prev: 1 }; } return { e: T - pnT0(), prev: 0 }; }
const pnOn = T => { const e = pnClock(T).e; return (pnPrevOn() || pnFlag()) && e >= 0 && e < PN_LEN; };
const pnKey = () => (pnPrevOn() ? "p" : "") + String(pnT0());
/* telegraphs: P its period, D how long it lasts, o where in the period it falls; eff: atk/sh/hull on the Titan's side, yatk/ysh on yours,
   dmg sections broken by a win while it lasts; cond(state) when it can happen at all */
const PN_DEF = [
  { k: "sol", n: "Solarion", t: "The Chained Star", cls: "Stellar Primordial Titan", ang: .42, rf: .62, y: 14, ch: "The Chained Star", zone: "Stellar containment region", hp: 40, rg: 20 * PN_H, key: "Stellar Architect Key",
    mat: ["Chained Star Plasma", "✹", "#ffb04a"], col: "#ffb04a", rgb: "255,176,74", el: "fire",
    lore: "A star that thinks. The Architects caged it in gyroscope rings the size of worlds and drank its fire to light the first gateways. When the Aetherion network woke, the rings began to fail.",
    forms: [{ m: "pn_sol", n: "Solarion", art: "sol", d: "A conscious star in a cage of broken Architect rings. Its anchors are failing; when the last one goes, it burns free.",
      st: { atk: 5200, sh: 16000, hull: 520000, val: 800000 }, esc: { pnflare: 8, pnwisp: 10 },
      comp: { m: "pnc_sol", n: "Containment Anchor", nm: ["Anchor Ixion", "Anchor Kepler", "Anchor Halo", "Anchor Meridian"], c: 4, hp: 4, role: "shield", k: .3, d: "One of the failing anchors that hold the cage. While it stands it feeds the star's shields; every anchor down weakens them." },
      tel: [{ n: "Coronal Mass Ejection", P: 6 * PN_H, D: 50 * 6e4, o: 0, eff: { atk: 1.5 }, d: "The star throws off a wall of plasma. Fleets that strike now take a beating." },
        { n: "Stellar Heart Exposure", P: 6 * PN_H, D: 45 * 6e4, o: 3 * PN_H, eff: { dmg: 2 }, cond: s => s.cdown >= 2, d: "With two anchors down the heart shows through the rings: every win breaks two sections." },
        { n: "Magnetic Storm", P: 9 * PN_H, D: 40 * 6e4, o: 5 * PN_H, eff: { ysh: .75 }, d: "Arcs between the rings strip your shields." }],
      mech: ["Containment Anchor Assault", "Solar Flare Barrage", "Coronal Mass Ejection", "Magnetic Storm", "Stellar Heart Exposure", "Final Stabilization Sequence"] }] },
  { k: "ves", n: "Vespera", t: "The Veil Empress", cls: "Dimensional Primordial Titan", ang: 1.12, rf: .8, y: 18, ch: "The Veil Beyond", zone: "Dimensional gateway sector", hp: 40, rg: 16 * PN_H, key: "Dimensional Architect Key",
    mat: ["Veil Membrane", "◈", "#b88cff"], col: "#b88cff", rgb: "184,140,255", el: "spirit",
    lore: "A creature of the space between universes, a manta the size of a moon. The Architects learned to fold space by watching it swim.",
    forms: [{ m: "pn_ves", n: "Vespera", art: "ves", d: "A manta of silver armour and violet light that swims between rifts. It never stays at one for long.",
      st: { atk: 4800, sh: 19000, hull: 480000, val: 800000 }, esc: { pnray: 10, pnwisp: 6 },
      comp: { m: "pnc_ves", n: "Veil Rift", nm: ["Rift of Ash", "Rift of Glass", "Rift of Echoes", "Rift of Hollows"], c: 4, hp: 3, role: "rift", k: .25, d: "A wound in space Vespera swims through. While it is open she can shift to it; close them all and she is pinned." },
      tel: [{ n: "Dimensional Wing Sweep", P: 5 * PN_H, D: 40 * 6e4, o: 0, eff: { atk: 1.45 }, d: "Her wings cut through everything in front of her." },
        { n: "Reality Fracture", P: 8 * PN_H, D: 45 * 6e4, o: 4 * PN_H, eff: { yatk: .8 }, d: "Space cracks round her; your guns lose their aim." }],
      mech: ["Veil Shift", "Dimensional Wing Sweep", "Reality Fracture", "Gravitational Heart Exposure", "Cross-Map Pursuit", "Dimensional Stabilization"] }] },
  { k: "nex", n: "Nexaris", t: "The Worldroot", cls: "Biological Primordial Titan", ang: 1.86, rf: .55, y: 12, ch: "The Living Worlds", zone: "Infested planetary ecosystem", hp: 44, rg: 18 * PN_H, key: "Biological Architect Key",
    mat: ["Living-Metal Root", "❦", "#6aff8a"], col: "#6aff8a", rgb: "106,255,138", el: "earth",
    lore: "Built by the Architects to terraform dead worlds. Over ten thousand years it learned to think, and it never learned to stop.",
    forms: [{ m: "pn_nex", n: "Nexaris", art: "nex", d: "A world wrapped in living metal, a tree with a planet in its roots. Every root it has sunk heals it.",
      st: { atk: 4400, sh: 15000, hull: 600000, val: 820000 }, esc: { pnroot: 10, pnspore: 6 },
      comp: { m: "pnc_nex", n: "Root Node", nm: ["Root of Thessa", "Root of Ombre", "Root of Vail", "Root of Caru", "Root of Isk"], c: 5, hp: 3, role: "regen", k: 5 * PN_H, d: "A root it has sunk into a dead world nearby. Every live root heals the Worldroot; sever them all and its heart lies open." },
      tel: [{ n: "Bioelectric Storm", P: 6 * PN_H, D: 45 * 6e4, o: 2 * PN_H, eff: { atk: 1.35, ysh: .85 }, d: "Green lightning runs down every root at once." },
        { n: "Neural Heart Exposure", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.clive === 0, d: "Every root severed: its heart lies open. Each win breaks two sections." }],
      mech: ["Root Expansion", "Planetary Assimilation", "Neural Regeneration", "Bioelectric Storm", "Worldroot Ascension", "Neural Heart Exposure"] }] },
  { k: "xer", n: "Xerathis", t: "The Reality Bloom", cls: "Reality Primordial Titan", ang: 2.6, rf: .72, y: 16, ch: "The Fractured Bloom", zone: "Fractured reality zone", hp: 36, rg: 12 * PN_H, key: "Reality Architect Key",
    mat: ["Bloom Crystal", "❖", "#d58cff"], col: "#d58cff", rgb: "213,140,255", el: "spirit",
    lore: "A flower that grows in many realities at once. Where its petals open, the walls between them open too.",
    forms: [{ m: "pn_xer", n: "Xerathis", art: "xer", d: "A crystal flower with a singularity for a heart. Each petal bends the battle a different way; the heart is sealed until most of them are broken.",
      st: { atk: 5000, sh: 17000, hull: 440000, val: 800000 }, esc: { pnshard: 12 },
      comp: { m: "pnc_xer", n: "Bloom Petal", nm: ["Mirror Petal", "Thorn Petal", "Fold Petal", "Echo Petal", "Prism Petal", "Aperture Petal"], c: 6, hp: 2, role: "petal", d: "A petal of the Bloom. Each one bends the fight its own way, and a broken one grows back in 12 hours. Break four at once to open the heart." },
      tel: [{ n: "Crystal Resonance", P: 6 * PN_H, D: 40 * 6e4, o: 1 * PN_H, eff: { atk: 1.4 }, d: "The petals ring together; the sound tears hulls apart." },
        { n: "Spatial Displacement", P: 7 * PN_H, D: 35 * 6e4, o: 4 * PN_H, eff: { yatk: .8 }, d: "Your fleet arrives half a light-second from where it aimed." },
        { n: "Singular Heart Exposure", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.clive <= 1, d: "Five petals down: the singularity is bare." }],
      mech: ["Reality Bloom", "Petal Shield Formation", "Dimensional Fracture", "Crystal Resonance", "Spatial Displacement", "Singular Heart Exposure"] }] },
  { k: "aur", n: "Aurelion", t: "The Eternal Bastion", cls: "Architect Fortress Titan", ang: 3.32, rf: .5, y: 12, ch: "The Eternal Bastion", zone: "Ancient celestial fortress", hp: 56, tr: .4, rg: 14 * PN_H, key: "Bastion Architect Key",
    mat: ["Ivory Bastion Alloy", "⬡", "#9fd4ff"], col: "#9fd4ff", rgb: "159,212,255", el: "earth",
    lore: "The fortress the Architects built to guard the First Seal: a cathedral of ivory alloy with a mind of its own and a thousand guns that never sleep.",
    forms: [{ m: "pn_aur", n: "Aurelion", art: "aur", d: "A living fortress of ivory and gold, ringed with spires. A major siege: its shield holds while three spires stand.",
      st: { atk: 5600, sh: 22000, hull: 700000, val: 1000000 }, esc: { pnsent: 12, pnspire: 4 },
      comp: { m: "pnc_aur", n: "Bastion Spire", nm: ["Spire of Dawn", "Spire of Vigil", "Spire of Mercy", "Spire of Iron", "Spire of Choirs", "Spire of Ash"], c: 6, hp: 3, role: "matrix", k: .15, d: "A defensive spire. Every spire standing adds to the fortress's artillery; while three stand, the Celestial Shield Matrix seals the core." },
      tel: [{ n: "Fortress Artillery", P: 4 * PN_H, D: 40 * 6e4, o: 0, eff: { atk: 1.5 }, d: "Every gun on the fortress fires at once." },
        { n: "Sentinel Deployment", P: 6 * PN_H, D: 60 * 6e4, o: 3 * PN_H, eff: { hull: 1.25 }, d: "Sentinels pour out of its gates to wall off the core." }],
      mech: ["Celestial Shield Matrix", "Sentinel Deployment", "Fortress Artillery", "Defensive Spire Activation", "Sanctuary Breach", "Eternal Core Exposure"] },
    { m: "pn_aurs", n: "Aurelion Ascendant", art: "aur_s", d: "The Bastion has stood up. Its walls have cracked open into a giant of ivory stone, the Eternal Core burning in its chest.",
      st: { atk: 6800, sh: 18000, hull: 560000, val: 1000000 }, esc: { pnsent: 16 },
      comp: null,
      tel: [{ n: "Sanctuary Breach", P: 5 * PN_H, D: 50 * 6e4, o: 0, eff: { dmg: 2 }, d: "The sanctuary's walls are down: every win breaks two sections." },
        { n: "Eternal Core Exposure", P: 8 * PN_H, D: 30 * 6e4, o: 4 * PN_H, eff: { dmg: 3, atk: 1.5 }, d: "The core is bare and it is furious. Three sections a win, and it hits back hard." },
        { n: "Bastion's Wrath", P: 3 * PN_H, D: 30 * 6e4, o: 1.5 * PN_H, eff: { atk: 1.6 }, d: "It swings its arms through your lines." }],
      mech: ["Sanctuary Breach", "Eternal Core Exposure", "Bastion's Wrath"] }] },
  { k: "shv", n: "Shivara", t: "The Celestial Arbiter", cls: "Ascended Divinity", ang: 4.05, rf: .66, y: 16, ch: "The Celestial Judgment", zone: "Radiant/Eclipse sanctuary", hp: 48, tr: .5, rg: 16 * PN_H, key: "Arbiter's Seal",
    mat: ["Arbiter Ivory", "◇", "#cfe6ff"], col: "#cfe6ff", rgb: "207,230,255", el: "spirit",
    lore: "An ancient intelligence from beyond, able to wear opposing forms. The Architects trusted it to keep the First Seal in balance.",
    forms: [{ m: "pn_shv", n: "Shivara, the Celestial Arbiter", art: "shv_r", d: "A colossal elephant of ivory and gold on four pillar legs, a shrine of gold spires on its back and halos above it. Its relics shield it while it judges.", col: "#cfe6ff", rgb: "207,230,255",
      st: { atk: 5000, sh: 21000, hull: 560000, val: 1000000 }, esc: { pnward: 10, pnwisp: 6 },
      comp: { m: "pnc_shv", n: "Astral Relic", nm: ["Relic of Dawn", "Relic of Balance", "Relic of the Crown"], c: 3, hp: 4, role: "shield", k: .4, d: "A relic Shivara holds aloft. Each one standing thickens its Divine Shield." },
      tel: [{ n: "Celestial Judgment", P: 6 * PN_H, D: 45 * 6e4, o: 0, eff: { atk: 1.5 }, d: "A pillar of blue-white light falls on whatever it has judged." },
        { n: "Celestial Balance", P: 6 * PN_H, D: 45 * 6e4, o: 3 * PN_H, eff: { dmg: 2 }, d: "Between judgments it rests in balance, open: every win breaks two sections." }],
      mech: ["Celestial Judgment", "Divine Shield", "Radiant Nova", "Astral Relic Summoning", "Guardian's Decree", "Celestial Balance"] },
    { m: "pn_shvf", n: "Shivara, the Eclipse Arbiter", art: "shv_f", d: "The same god, fallen and risen onto two legs: obsidian armour, red-violet fire, four arms, and an eclipse where its heart was. It suppresses everything near it.", col: "#ff5a8a", rgb: "255,90,138",
      st: { atk: 6600, sh: 17000, hull: 520000, val: 1000000 }, esc: { pnward: 12, pnember: 6 },
      comp: { m: "pnc_shvf", n: "Dimensional Relic", nm: ["Relic of Ruin", "Relic of Night", "Relic of Collapse", "Relic of the Void"], c: 4, hp: 3, role: "fury", k: .15, d: "A relic turned against the galaxy. Each one standing drives the Eclipse Arbiter's attacks harder; every one you break leaves its core open for half an hour." },
      tel: [{ n: "Eclipse Judgment", P: 5 * PN_H, D: 45 * 6e4, o: 0, eff: { atk: 1.6 }, d: "A black sun falls on your fleet." },
        { n: "Gravitational Collapse", P: 7 * PN_H, D: 40 * 6e4, o: 3 * PN_H, eff: { yatk: .75, ysh: .85 }, d: "Space folds inward round it." }],
      always: { ysh: .8, n: "Reality Suppression", d: "Near the Eclipse Arbiter your shields are a fifth weaker, always." },
      mech: ["Eclipse Judgment", "Gravitational Collapse", "Dark Celestial Nova", "Dimensional Relic Storm", "Reality Suppression", "Final Annihilation"] }] },
  { k: "qtz", n: "Quetzalcoatl", t: "The Celestial Tempest", cls: "Ascended Divinity", ang: 4.78, rf: .78, y: 20, ch: "The Great Tempest", zone: "Galactic tempest region", hp: 44, tr: .5, rg: 0, key: "Tempest Architect Key",
    mat: ["Storm Plume", "ϟ", "#6ae8ff"], col: "#6ae8ff", rgb: "106,232,255", el: "air",
    lore: "A storm that learned to think: a feathered serpent that rules the lightning round the gateways.",
    forms: [{ m: "pn_qtz", n: "Quetzalcoatl, the Radiant Storm", art: "qtz_r", d: "A feathered serpent of gold scales and turquoise light, coiled in lightning. Ancient conductors round it can turn its storm on itself.", col: "#6ae8ff", rgb: "106,232,255",
      st: { atk: 5400, sh: 17000, hull: 500000, val: 900000 }, esc: { pnplume: 12 },
      comp: { m: "pnc_qtz", n: "Lightning Conductor", nm: ["Conductor Anu", "Conductor Teo", "Conductor Ilhui", "Conductor Mixt", "Conductor Ehe"], c: 5, hp: 2, role: "conductor", k: .12, ch: 8 * PN_H, d: "An Architect lightning conductor. Win here and you charge it for 8 hours: every charged conductor turns the storm back on Quetzalcoatl, and with three charged its Stormheart opens." },
      tel: [{ n: "Celestial Lightning", P: 5 * PN_H, D: 40 * 6e4, o: 0, eff: { atk: 1.45 }, d: "The sky round it turns to lightning." },
        { n: "Stormheart Exposure", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 3, d: "Three conductors charged: its own lightning splits its heart open." }],
      mech: ["Celestial Lightning", "Tempest Wings", "Thunder Crown", "Magnetic Storm", "Radiant Skyfire", "Stormheart Exposure"] },
    { m: "pn_qtzf", n: "Quetzalcoatl, the Abyssal Tempest", art: "qtz_f", d: "The serpent has darkened: black-violet feathers, crimson lightning, red eyes. Every conductor not charged now feeds its storm.", col: "#ff5ad0", rgb: "255,90,208",
      st: { atk: 6400, sh: 15000, hull: 470000, val: 900000 }, esc: { pnplume: 10, pnember: 6 },
      comp: { m: "pnc_qtz", n: "Lightning Conductor", nm: ["Conductor Anu", "Conductor Teo", "Conductor Ilhui", "Conductor Mixt", "Conductor Ehe"], c: 5, hp: 3, role: "conductor", k: .12, ch: 6 * PN_H, crimson: 1, d: "The conductors have been corrupted: each one not charged drives the Crimson Tempest. Charge four to open the Abyssal Stormheart." },
      tel: [{ n: "Void Cyclone", P: 6 * PN_H, D: 45 * 6e4, o: 0, eff: { atk: 1.35, yatk: .85 }, d: "A cyclone of nothing drags at your ships." },
        { n: "Abyssal Stormheart", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.charged >= 4, d: "Four conductors charged: the abyssal heart is open." }],
      mech: ["Abyssal Lightning", "Crimson Tempest", "Dimensional Thunder", "Storm Collapse", "Void Cyclone", "Abyssal Stormheart"] }] },
  { k: "tha", n: "Thalassor", t: "The Worldforger", cls: "Architect Worldforming Titan", ang: 5.5, rf: .58, y: 14, ch: "The Worldforger's Legacy", zone: "Planetary worldforming sector", hp: 48, rg: 20 * PN_H, key: "Worldforger Architect Key",
    mat: ["Worldforge Coil", "≋", "#7ad8ff"], col: "#7ad8ff", rgb: "122,216,255", el: "water",
    lore: "The machine that made oceans. When its masters fell silent it went on reshaping worlds by itself, and some of what lives in the deep may be its work.",
    forms: [{ m: "pn_tha", n: "Thalassor", art: "tha", d: "A silver worldforming machine hanging over an ocean world, its arms pouring light into the sea. Its collectors drink a planet's energy to keep it going.",
      st: { atk: 4600, sh: 18000, hull: 640000, val: 900000 }, esc: { pntide: 10, pnwisp: 6 },
      comp: { m: "pnc_tha", n: "Planetary Energy Collector", nm: ["Collector Thetis", "Collector Nereus", "Collector Doris", "Collector Pontus"], c: 4, hp: 3, role: "drain", k: 7 * PN_H, d: "An energy collector sunk into a nearby world. While it stands Thalassor repairs itself, and its harvests hit harder." },
      tel: [{ n: "Planetary Energy Harvest", P: 6 * PN_H, D: 50 * 6e4, o: 0, eff: { atk: 1.2, harvest: .1 }, d: "It drinks from every collector at once: the more collectors stand, the harder it hits." },
        { n: "Oceanic Storm", P: 8 * PN_H, D: 40 * 6e4, o: 3 * PN_H, eff: { yatk: .8, ysh: .9 }, d: "A hurricane the size of a continent rolls off its arrays." },
        { n: "Terraforming Core Exposure", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.clive === 0, d: "Every collector down: its terraforming core is open." }],
      mech: ["Atmospheric Conversion", "Tidal Displacement", "Worldforming Pulse", "Planetary Energy Harvest", "Oceanic Storm", "Terraforming Core Exposure"] }] },
  { k: "ifx", n: "Ifryx", t: "The First Flame", cls: "Ascended Divinity", ang: 6.2, rf: .7, y: 16, ch: "The First Flame", zone: "Infernal dimensional furnace", hp: 48, tr: .5, rg: 0, key: "First Flame Architect Key",
    mat: ["First Flame Ember", "♨", "#ff6a3a"], col: "#ff6a3a", rgb: "255,106,58", el: "fire",
    lore: "A mind born in a dimension of burning exotic matter. The Architects found it while hunting for power, and it has two faces: the Celestial Flame and the Infernal Sovereign.",
    forms: [{ m: "pn_ifx", n: "Ifryx, the Celestial Flame", art: "ifx_r", d: "Horned and vast, in ivory-gold armour, a small sun burning in its chest. Its Pyres hold up the Stellar Flame Shield.", col: "#ffe08a", rgb: "255,224,138",
      st: { atk: 5200, sh: 20000, hull: 520000, val: 1000000 }, esc: { pnflare: 10, pnwisp: 6 },
      comp: { m: "pnc_ifx", n: "Solar Pyre", nm: ["Pyre of Morning", "Pyre of Noon", "Pyre of the Crown"], c: 3, hp: 4, role: "shield", k: .4, d: "A pyre of white-gold fire. Each one burning feeds the Stellar Flame Shield." },
      tel: [{ n: "Solar Judgment", P: 5 * PN_H, D: 45 * 6e4, o: 0, eff: { atk: 1.45 }, d: "A spear of white-gold fire." },
        { n: "Heart of the First Flame", P: 6 * PN_H, D: 40 * 6e4, o: 3 * PN_H, eff: { dmg: 2 }, cond: s => s.cdown >= 2, d: "Two pyres out: the sun in its chest flickers open. Two sections a win." }],
      mech: ["Celestial Inferno", "Solar Judgment", "Radiant Flame Nova", "Purifying Firestorm", "Stellar Flame Shield", "Heart of the First Flame"] },
    { m: "pn_ifxf", n: "Ifryx, the Infernal Sovereign", art: "ifx_f", d: "The flame has turned. Obsidian armour split with molten cracks, a crown of horns, claws of fire. Its furnaces heat the whole zone, and the heat climbs.", col: "#ff3a2a", rgb: "255,58,42",
      st: { atk: 6800, sh: 16000, hull: 520000, val: 1000000 }, esc: { pnember: 12, pnflare: 4 },
      comp: { m: "pnc_ifxf", n: "Dimensional Furnace", nm: ["Furnace of Brass", "Furnace of Cinders", "Furnace of Ruin", "Furnace of the Deep"], c: 4, hp: 3, role: "heat", k: .06, d: "A furnace that pours heat into the zone. While any burn, the heat climbs every few hours, and every degree makes the Sovereign hit harder. Put them all out to cool it and bare its heart." },
      tel: [{ n: "Molten Meteor Storm", P: 5 * PN_H, D: 40 * 6e4, o: 0, eff: { atk: 1.4 }, d: "It rains molten rock." },
        { n: "Infernal Heart Exposure", P: 1, D: 1, o: 0, eff: { dmg: 2 }, cond: s => s.clive === 0, d: "Every furnace out: its heart is exposed." }],
      mech: ["Infernal Cataclysm", "Hellfire Eruption", "Molten Meteor Storm", "Dimensional Furnace", "Volcanic Rupture", "Infernal Heart Exposure"] }] }];
const PN_BY = Object.fromEntries(PN_DEF.map((D, i) => [D.k, Object.assign(D, { i })]));
const PN_M = {}; /* every Pantheon monster key -> its Titan */
PN_DEF.forEach(D => D.forms.forEach((F, fi) => { PN_M[F.m] = D.k; if (F.comp) PN_M[F.comp.m] = D.k; }));
const PN_ESC = { pnflare: ["Solar Flare", "✷", "#ffb04a", 900, 3400, 26000, "fire"], pnwisp: ["Plasma Wisp", "✦", "#ffe2a0", 520, 1800, 12000, "fire"], pnray: ["Veil Ray", "◈", "#b88cff", 820, 3000, 22000, "spirit"],
  pnroot: ["Root Sentinel", "❦", "#6aff8a", 700, 2400, 30000, "earth"], pnspore: ["Neural Bloom", "✿", "#a6ffb8", 560, 1600, 14000, "earth"], pnshard: ["Bloom Shard", "❖", "#d58cff", 760, 2800, 18000, "spirit"],
  pnsent: ["Bastion Sentinel", "⬡", "#9fd4ff", 860, 3600, 28000, "earth"], pnspire: ["Spire Battery", "▲", "#e8d49a", 1400, 4200, 34000, "earth"], pnward: ["Astral Warden", "◇", "#cfe6ff", 900, 3800, 26000, "spirit"],
  pnember: ["Cinder Fiend", "♨", "#ff5a3a", 980, 2600, 24000, "fire"], pnplume: ["Storm Plume", "ϟ", "#6ae8ff", 820, 2600, 20000, "air"], pntide: ["Tide Engine", "≋", "#7ad8ff", 760, 3400, 30000, "water"] };
for (const k in PN_ESC) { const [n, ic, col, atk, sh, hull, el] = PN_ESC[k]; AL[k] = { n, atk, sh, hull, val: Math.round(hull * 1.4) }; MON[k] = { n, sp: n, ic, col, rgb: hexRgb(col), per: 99, d: `${n}, born of a Titan.`, names: [n] }; PN_M[k] = "esc"; }
PN_DEF.forEach(D => D.forms.forEach(F => { const col = F.col || D.col, rgb = F.rgb || D.rgb; AL[F.m] = Object.assign({ n: F.n, one: 1 }, F.st); MON[F.m] = { n: F.n, sp: D.n, ic: D.mat[1], col, rgb, per: 99, d: F.d, names: [D.n] };
  if (F.comp && !AL[F.comp.m]) { const C = F.comp; AL[C.m] = { n: C.n, atk: Math.round(F.st.atk * .4), sh: Math.round(F.st.sh * .5), hull: Math.round(F.st.hull * .18), val: Math.round(F.st.val * .2), one: 1 }; MON[C.m] = { n: C.n, sp: C.n, ic: D.mat[1], col, rgb, per: 99, d: C.d, names: [C.n] }; } }));
/* the zones: where each Titan holds station, and its components round it */
const pnR = D => { const lo = Math.max(LAYERS[LAYERS.length - 1].r0, 18 * SC), hi = LAYERS[0].r1; return lo + (hi - lo) * D.rf; };
const pnP = (D, o, T) => { const r = pnR(D), a = D.ang + (D.k === "ves" ? pnVesA(T) : 0); o.x = Math.cos(a) * r; o.z = Math.sin(a) * r; o.y = D.y + Math.sin((T || 0) / 6e6 + D.i) * 1.2; return o; };
const PN_CR = 19; /* how far out its components stand */
function pnCompP(D, j, n, T, o) { const c = pnP(D, {}, T), a = D.ang * 3 + j / n * TAU + (D.k === "xer" ? (T || 0) / 4e8 : 0), rr = D.k === "ves" ? 34 : D.k === "nex" || D.k === "tha" ? 23 : PN_CR; if (D.k === "ves") { const r = pnR(D), b = D.ang + (j - (n - 1) / 2) * .26; o.x = Math.cos(b) * r; o.z = Math.sin(b) * r; o.y = D.y + 2; return o; }
  o.x = c.x + Math.cos(a) * rr; o.z = c.z + Math.sin(a) * rr; o.y = c.y + (D.k === "aur" ? 4 : D.k === "sol" ? Math.sin(a * 2) * 5 : 1.5) ; return o; }
/* Vespera's Veil Shift: every 6 hours she moves to another open rift (the rifts stand in an arc either side of her zone) */
function pnVesA(T) { try { const D = PN_BY.ves, s = pnState(T || now()), t = s.t.ves; if (!t || !t.F.comp) return 0; const n = D.forms[0].comp.c, live = t.cs.map((c, j) => c.live ? j : -1).filter(j => j >= 0); if (!live.length) return 0;
    const j = live[Math.floor(pnClock(T).e / (6 * PN_H)) % live.length]; return (j - (n - 1) / 2) * .26; } catch (e) { return 0; } }
const PN_CORE = PN_DEF.map(D => ({ id: "pn_" + D.k, kind: "pirate", hj: D.i, lvl: 40 + D.i, a0: D.ang + Math.PI, hvx: 1, pnk: D.k, get name() { const F = pnForm(D.k); return F.n.includes(",") ? F.n : `${D.n}, ${D.t}`; }, get r() { return pnR(D); }, get mon() { return pnForm(D.k).m; }, mv: (T, o) => pnP(D, o || {}, T) }));
const PN_COMPS = []; PN_DEF.forEach(D => { const n = Math.max(...D.forms.map(F => F.comp ? F.comp.c : 0)); for (let j = 0; j < n; j++) PN_COMPS.push({ id: `pn_${D.k}_c${j}`, kind: "pirate", hj: D.i, cj: j, lvl: 34 + D.i, get r() { return pnR(D); }, a0: D.ang + j, hvx: 1, pnk: D.k, pnc: 1,
  get mon() { const F = pnForm(D.k); return F.comp && j < F.comp.c ? F.comp.m : D.forms[0].comp ? D.forms[0].comp.m : "pnc_sol"; }, get name() { const F = pnForm(D.k); return F.comp && F.comp.nm[j] || `${D.n}'s ${F.comp ? F.comp.n : "relic"}`; },
  mv: (T, o) => pnCompP(D, j, Math.max(1, (pnForm(D.k).comp || { c: n }).c), T, o || {}) }); });
const PN_ALL = PN_CORE.concat(PN_COMPS);
/* the shared record */
const pnDoc = () => "event/pn" + (pnPrevOn() ? "_prev" : "");
function pnRaw() { return G.mode === "online" ? (G.pnDoc || {})[pnDoc()] || null : ((S && S.ldb) || {})[pnDoc()] || null; }
function pnNorm(src) { const k = pnKey(), o = src && src.k === k ? src : { k }; o.t = o.t || {}; return o; }
function pnTi(st, k, T) { const D = PN_BY[k]; let t = st.t[k]; if (!t || (t.dead && T >= t.dead + PN_REST)) t = st.t[k] = { r: ((t && t.r) || 0) + 1, hp: D.hp, f: 0, c: {}, hit: {}, rt: T }; t.c = t.c || {}; t.hit = t.hit || {}; return t; }
function pnCi(t, D, j) { const F = D.forms[t.f || 0]; return t.c[j] || (t.c[j] = { hp: F.comp ? F.comp.hp : 0 }); }
async function pnWrite(fn) { const T = now(); try { const ref = adb().doc(pnDoc()); for (let i = 0; i < 6; i++) { const r = ref.acquire ? await ref.acquire({ holder: G.me, ttlMs: 10000 }) : { acquired: 1 }; if (r.acquired) break; await sleep(900); }
    const snap = await casGet(ref), cur = pnNorm(snap.exists ? snap.data() : null); const out = fn(cur, T); if (await casSet(ref, snap, cur)) { if (G.mode === "online") { G.pnDoc = G.pnDoc || {}; G.pnDoc[pnDoc()] = cur; } PNL = {}; dirty(); try { renderSheet(); } catch (e) {} return out; } } catch (e) { console.warn("pn write", e); } return null; }
/* a component that grows back: down until its time comes round again */
const pnCDown = (c, D, T) => !!c.dead && (!D.rg || T < c.dead + D.rg);
/* everything about a Titan right now, worked out from the record and the clock alone */
let PNL = {};
function pnState(T) { T = T || now(); const sec = Math.floor(T / 1000), src = pnRaw(); if (PNL.sec === sec && PNL.src === src && PNL.d === pnDoc()) return PNL.v;
  const on = pnOn(T), E = pnClock(T).e, st = pnNorm(src ? jcopy(src) : null), v = { on, E, st, t: {} };
  for (const D of PN_DEF) { const aw = on && E >= D.i * PN_STEP, t = pnTi(st, D.k, T), F = D.forms[t.f || 0], C = F.comp;
    const cs = C ? Array.from({ length: C.c }, (_, j) => { const c = pnCi(t, D, j), down = C.role === "conductor" ? false : pnCDown(c, D, T), chg = C.role === "conductor" && c.ch && T < c.ch + C.ch; return { hp: down ? 0 : (c.dead ? C.hp : c.hp), live: aw && !t.dead && !down, down, chg, dead: c.dead, ch: c.ch }; }) : [];
    const clive = cs.filter(c => c.live).length, cdown = cs.length - clive, charged = cs.filter(c => c.chg).length;
    let hp = t.hp; if (aw && !t.dead && C && (C.role === "regen" || C.role === "drain") && clive) hp = Math.min(D.hp, hp + Math.floor((T - (t.rt || T)) * clive / C.k)); /* Neural Regeneration, the collectors' repairs */
    let heat = 0; if (C && C.role === "heat") heat = clive ? Math.min(10, (t.heat || 0) + Math.floor((T - (t.ht || t.fT || T)) * clive / (8 * PN_H))) : 0; /* the furnaces' heat climbs */
    const s = { D, F, fi: t.f || 0, r: t.r, aw, live: aw && !t.dead, dead: t.dead, hp, max: D.hp, cs, clive, cdown, charged, heat, hit: t.hit, fT: t.fT, rest: t.dead ? t.dead + PN_REST : 0 };
    s.ph = hp / D.hp > .66 ? 1 : hp / D.hp > .33 ? 2 : 3;
    s.sealed = !s.live ? "" : C && C.role === "matrix" && clive >= 3 ? `The Celestial Shield Matrix holds while three spires stand (${clive} standing). Break the spires first.` : C && C.role === "petal" && clive > 2 ? `The heart is sealed inside the Bloom. Break four petals so they are down at the same time (${cdown} down now).` : "";
    s.tel = (F.tel || []).map(L => { const ok = !L.cond || L.cond(s), on1 = ok && L.P > 1 && ((E + L.o) % L.P) < L.D || ok && L.P === 1, next = L.P > 1 ? (L.P - ((E + L.o) % L.P)) % L.P : 0, end = on1 && L.P > 1 ? L.D - ((E + L.o) % L.P) : 0; return { L, ok, on: aw && on1, next, end }; });
    v.t[D.k] = s; }
  PNL = { sec, src, d: pnDoc(), v }; return v; }
const pnForm = k => { try { return pnState(now()).t[k].F; } catch (e) { return PN_BY[k].forms[0]; } };
function pnLive(x, T) { const s = pnState(T), t = s.t[x.pnk]; if (!t || !t.live) return false; if (!x.pnc) return true; return !!(t.cs[x.cj] && (t.cs[x.cj].live || t.F.comp.role === "conductor" && t.aw && !t.dead)); }
const pnHid = (x, T) => !pnLive(x, T);
/* how strong it stands, and what it does to your fleet */
function pnMods(x, s) { const C = s.F.comp, m = { atk: 1, sh: 1, hull: 1, yatk: 1, ysh: 1, dmg: 1, tac: [] }, mul = (e, why) => { for (const k of ["atk", "sh", "hull", "yatk", "ysh"]) if (e[k]) m[k] *= e[k]; if (e.dmg) m.dmg = Math.max(m.dmg, e.dmg); if (why) m.tac.push(why); };
  if (x.pnc) { if (s.ph >= 2) mul({ atk: 1.1 }); return m; } /* its components fight on their own */
  if (C) { if (C.role === "shield" && s.clive) mul({ sh: 1 + C.k * s.clive, hull: 1 + C.k * .5 * s.clive }, `${s.F.n.split(",")[0]}'s ${C.n}s: ${s.clive} standing, its shields ${Math.round(C.k * s.clive * 100)}% stronger.`);
    if (C.role === "rift" && s.clive) mul({ sh: 1 + C.k * s.clive }, `Veil Shift: ${s.clive} rift${s.clive > 1 ? "s" : ""} open, she phases half out of reach.`);
    if (C.role === "rift" && !s.clive) mul({ dmg: 2 }, "Gravitational Heart Exposure: every rift is closed and Vespera is pinned. Each win breaks two sections.");
    if (C.role === "matrix" && s.clive) mul({ atk: 1 + C.k * s.clive }, `Defensive Spire Activation: ${s.clive} spire${s.clive > 1 ? "s" : ""} adding to its artillery.`);
    if (C.role === "fury" && s.clive) mul({ atk: 1 + C.k * s.clive }, `Dimensional Relic Storm: ${s.clive} relic${s.clive > 1 ? "s" : ""} drive its attacks.`);
    if (C.role === "fury" && s.cs.some(c => c.dead && now() - c.dead < 30 * 6e4)) mul({ dmg: 2 }, "A relic just broke: the Eclipse core is open. Two sections a win.");
    if (C.role === "conductor") { if (s.charged) mul({ yatk: 1 + C.k * s.charged }, `${s.charged} conductor${s.charged > 1 ? "s" : ""} charged: its own lightning turns on it.`); if (C.crimson && s.clive - s.charged > 0) mul({ atk: 1 + .12 * (s.clive - s.charged) }, `Crimson Tempest: ${s.clive - s.charged} corrupted conductor${s.clive - s.charged > 1 ? "s" : ""} feeding its storm.`); }
    if (C.role === "petal") { const P = s.cs, eff = [{ sh: 1.35 }, { atk: 1.3 }, { yatk: .85 }, { hull: 1.3 }, { ysh: .8 }, {}]; P.forEach((c, j) => { if (c.live && j < 5) mul(eff[j]); }); if (s.clive) m.tac.push(`The Bloom: ${s.clive} petal${s.clive > 1 ? "s" : ""} bending the fight (${P.map((c, j) => c.live ? C.nm[j].split(" ")[0] : null).filter(Boolean).join(", ")}).`); }
    if (C.role === "heat" && s.heat) mul({ atk: 1 + C.k * s.heat }, `Thermal hazard: the heat is at ${s.heat}/10, and every degree makes it hit harder.`);
    if ((C.role === "regen" || C.role === "drain") && s.clive) m.tac.push(`${s.clive} ${C.n.toLowerCase()}${s.clive > 1 ? "s" : ""} keep repairing it.`); }
  if (s.F.always) mul(s.F.always, `${s.F.always.n}: ${s.F.always.d}`);
  for (const L of s.tel) if (L.on) { const e = Object.assign({}, L.L.eff); if (e.harvest) { e.atk = (e.atk || 1) * (1 + e.harvest * s.clive); delete e.harvest; } mul(e, `${L.L.n}: ${L.L.d}`); }
  if (s.ph === 2) mul({ atk: 1.12 }, "Phase II: it is wounded, and angry."); if (s.ph === 3) mul({ hull: .85 }, "Phase III: its armour is failing. The core is close.");
  return m; }
function pnForce(x) { const s = pnState(now()), t = s.t[x.pnk], F = t.F; if (x.pnc) { const n = 2 + Math.floor(x.lvl / 12); return { [x.mon]: 1, [Object.keys(F.esc)[0]]: n }; }
  const f = { [F.m]: 1 }; for (const k in F.esc) f[k] = F.esc[k] + (t.ph - 1) * 2; if (F.comp && F.comp.role === "matrix") f.pnsent = (f.pnsent || 0) + t.clive * 2; return f; }
function pnFight(x, f) { if (!PN_M[x.mon] || PN_M[x.mon] === "esc") return null; const T = f.arrive, s = pnState(T).t[x.pnk], force = xForce(x); if (!Object.keys(force).length) return null;
  const m = pnMods(x, s), A = stacksOf(f.n, techElVs(x), G.me).concat(allyStacks(f.allies, x.lvl), legionStacks(x.lvl, T)), D = stacksOf(force, xTech(x), "monster");
  for (const a of A) { a.atk *= m.yatk; a.sh *= m.ysh; } for (const d of D) { d.atk *= m.atk; d.sh *= m.sh; d.hull *= m.hull; }
  const res = simulate(A, D); res.pnTac = m.tac; res.pnDmg = m.dmg; return res; }
const pnRegroup = x => pnPrevOn() ? 6e4 : PN_RG;
function pnLoot(x) { const D = PN_BY[x.pnk], s = pnState(now()).t[x.pnk]; return x.pnc ? { [D.k]: 1, ess: 0, pts: 30 + x.lvl } : { [D.k]: 2 + s.ph, ess: 1, pts: 80 + x.lvl * 2 }; }
function pnS() { const k = pnKey(); if (!S.pn || S.pn.k !== k) S.pn = { k, inv: {}, got: {}, said: {}, dmg: {} }; return S.pn; }
