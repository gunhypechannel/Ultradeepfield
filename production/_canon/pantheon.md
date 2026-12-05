# Raw canon extract: pantheon (game v1030, extracted 2026-12-05)

Source: the live build docs/index.html (v1030). Data tables, Archive records and design notes, verbatim.

## PN_DEF
```json
[
 {
  "k": "sol",
  "n": "Solarion",
  "t": "The Chained Star",
  "cls": "Stellar Primordial Titan",
  "ang": 0.42,
  "rf": 0.62,
  "y": 14,
  "ch": "The Chained Star",
  "zone": "Stellar containment region",
  "hp": 40,
  "rg": 72000000,
  "key": "Stellar Architect Key",
  "mat": [
   "Chained Star Plasma",
   "✹",
   "#ffb04a"
  ],
  "col": "#ffb04a",
  "rgb": "255,176,74",
  "el": "fire",
  "lore": "A star that thinks. The Architects caged it in gyroscope rings the size of worlds and drank its fire to light the first gateways. When the Aetherion network woke, the rings began to fail.",
  "forms": [
   {
    "m": "pn_sol",
    "n": "Solarion",
    "art": "sol",
    "d": "A conscious star in a cage of broken Architect rings. Its anchors are failing; when the last one goes, it burns free.",
    "st": {
     "atk": 5200,
     "sh": 16000,
     "hull": 520000,
     "val": 800000
    },
    "esc": {
     "pnflare": 8,
     "pnwisp": 10
    },
    "comp": {
     "m": "pnc_sol",
     "n": "Containment Anchor",
     "nm": [
      "Anchor Ixion",
      "Anchor Kepler",
      "Anchor Halo",
      "Anchor Meridian"
     ],
     "c": 4,
     "hp": 4,
     "role": "shield",
     "k": 0.3,
     "d": "One of the failing anchors that hold the cage. While it stands it feeds the star's shields; every anchor down weakens them."
    },
    "tel": [
     {
      "n": "Coronal Mass Ejection",
      "P": 21600000,
      "D": 3000000,
      "o": 0,
      "eff": {
       "atk": 1.5
      },
      "d": "The star throws off a wall of plasma. Fleets that strike now take a beating."
     },
     {
      "n": "Stellar Heart Exposure",
      "P": 21600000,
      "D": 2700000,
      "o": 10800000,
      "eff": {
       "dmg": 2
      },
      "d": "With two anchors down the heart shows through the rings: every win breaks two sections."
     },
     {
      "n": "Magnetic Storm",
      "P": 32400000,
      "D": 2400000,
      "o": 18000000,
      "eff": {
       "ysh": 0.75
      },
      "d": "Arcs between the rings strip your shields."
     }
    ],
    "mech": [
     "Containment Anchor Assault",
     "Solar Flare Barrage",
     "Coronal Mass Ejection",
     "Magnetic Storm",
     "Stellar Heart Exposure",
     "Final Stabilization Sequence"
    ]
   }
  ],
  "i": 0
 },
 {
  "k": "ves",
  "n": "Vespera",
  "t": "The Veil Empress",
  "cls": "Dimensional Primordial Titan",
  "ang": 1.12,
  "rf": 0.8,
  "y": 18,
  "ch": "The Veil Beyond",
  "zone": "Dimensional gateway sector",
  "hp": 40,
  "rg": 57600000,
  "key": "Dimensional Architect Key",
  "mat": [
   "Veil Membrane",
   "◈",
   "#b88cff"
  ],
  "col": "#b88cff",
  "rgb": "184,140,255",
  "el": "spirit",
  "lore": "A creature of the space between universes, a manta the size of a moon. The Architects learned to fold space by watching it swim.",
  "forms": [
   {
    "m": "pn_ves",
    "n": "Vespera",
    "art": "ves",
    "d": "A manta of silver armour and violet light that swims between rifts. It never stays at one for long.",
    "st": {
     "atk": 4800,
     "sh": 19000,
     "hull": 480000,
     "val": 800000
    },
    "esc": {
     "pnray": 10,
     "pnwisp": 6
    },
    "comp": {
     "m": "pnc_ves",
     "n": "Veil Rift",
     "nm": [
      "Rift of Ash",
      "Rift of Glass",
      "Rift of Echoes",
      "Rift of Hollows"
     ],
     "c": 4,
     "hp": 3,
     "role": "rift",
     "k": 0.25,
     "d": "A wound in space Vespera swims through. While it is open she can shift to it; close them all and she is pinned."
    },
    "tel": [
     {
      "n": "Dimensional Wing Sweep",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.45
      },
      "d": "Her wings cut through everything in front of her."
     },
     {
      "n": "Reality Fracture",
      "P": 28800000,
      "D": 2700000,
      "o": 14400000,
      "eff": {
       "yatk": 0.8
      },
      "d": "Space cracks round her; your guns lose their aim."
     }
    ],
    "mech": [
     "Veil Shift",
     "Dimensional Wing Sweep",
     "Reality Fracture",
     "Gravitational Heart Exposure",
     "Cross-Map Pursuit",
     "Dimensional Stabilization"
    ]
   }
  ],
  "i": 1
 },
 {
  "k": "nex",
  "n": "Nexaris",
  "t": "The Worldroot",
  "cls": "Biological Primordial Titan",
  "ang": 1.86,
  "rf": 0.55,
  "y": 12,
  "ch": "The Living Worlds",
  "zone": "Infested planetary ecosystem",
  "hp": 44,
  "rg": 64800000,
  "key": "Biological Architect Key",
  "mat": [
   "Living-Metal Root",
   "❦",
   "#6aff8a"
  ],
  "col": "#6aff8a",
  "rgb": "106,255,138",
  "el": "earth",
  "lore": "Built by the Architects to terraform dead worlds. Over ten thousand years it learned to think, and it never learned to stop.",
  "forms": [
   {
    "m": "pn_nex",
    "n": "Nexaris",
    "art": "nex",
    "d": "A world wrapped in living metal, a tree with a planet in its roots. Every root it has sunk heals it.",
    "st": {
     "atk": 4400,
     "sh": 15000,
     "hull": 600000,
     "val": 820000
    },
    "esc": {
     "pnroot": 10,
     "pnspore": 6
    },
    "comp": {
     "m": "pnc_nex",
     "n": "Root Node",
     "nm": [
      "Root of Thessa",
      "Root of Ombre",
      "Root of Vail",
      "Root of Caru",
      "Root of Isk"
     ],
     "c": 5,
     "hp": 3,
     "role": "regen",
     "k": 18000000,
     "d": "A root it has sunk into a dead world nearby. Every live root heals the Worldroot; sever them all and its heart lies open."
    },
    "tel": [
     {
      "n": "Bioelectric Storm",
      "P": 21600000,
      "D": 2700000,
      "o": 7200000,
      "eff": {
       "atk": 1.35,
       "ysh": 0.85
      },
      "d": "Green lightning runs down every root at once."
     },
     {
      "n": "Neural Heart Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Every root severed: its heart lies open. Each win breaks two sections."
     }
    ],
    "mech": [
     "Root Expansion",
     "Planetary Assimilation",
     "Neural Regeneration",
     "Bioelectric Storm",
     "Worldroot Ascension",
     "Neural Heart Exposure"
    ]
   }
  ],
  "i": 2
 },
 {
  "k": "xer",
  "n": "Xerathis",
  "t": "The Reality Bloom",
  "cls": "Reality Primordial Titan",
  "ang": 2.6,
  "rf": 0.72,
  "y": 16,
  "ch": "The Fractured Bloom",
  "zone": "Fractured reality zone",
  "hp": 36,
  "rg": 43200000,
  "key": "Reality Architect Key",
  "mat": [
   "Bloom Crystal",
   "❖",
   "#d58cff"
  ],
  "col": "#d58cff",
  "rgb": "213,140,255",
  "el": "spirit",
  "lore": "A flower that grows in many realities at once. Where its petals open, the walls between them open too.",
  "forms": [
   {
    "m": "pn_xer",
    "n": "Xerathis",
    "art": "xer",
    "d": "A crystal flower with a singularity for a heart. Each petal bends the battle a different way; the heart is sealed until most of them are broken.",
    "st": {
     "atk": 5000,
     "sh": 17000,
     "hull": 440000,
     "val": 800000
    },
    "esc": {
     "pnshard": 12
    },
    "comp": {
     "m": "pnc_xer",
     "n": "Bloom Petal",
     "nm": [
      "Mirror Petal",
      "Thorn Petal",
      "Fold Petal",
      "Echo Petal",
      "Prism Petal",
      "Aperture Petal"
     ],
     "c": 6,
     "hp": 2,
     "role": "petal",
     "d": "A petal of the Bloom. Each one bends the fight its own way, and a broken one grows back in 12 hours. Break four at once to open the heart."
    },
    "tel": [
     {
      "n": "Crystal Resonance",
      "P": 21600000,
      "D": 2400000,
      "o": 3600000,
      "eff": {
       "atk": 1.4
      },
      "d": "The petals ring together; the sound tears hulls apart."
     },
     {
      "n": "Spatial Displacement",
      "P": 25200000,
      "D": 2100000,
      "o": 14400000,
      "eff": {
       "yatk": 0.8
      },
      "d": "Your fleet arrives half a light-second from where it aimed."
     },
     {
      "n": "Singular Heart Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Five petals down: the singularity is bare."
     }
    ],
    "mech": [
     "Reality Bloom",
     "Petal Shield Formation",
     "Dimensional Fracture",
     "Crystal Resonance",
     "Spatial Displacement",
     "Singular Heart Exposure"
    ]
   }
  ],
  "i": 3
 },
 {
  "k": "aur",
  "n": "Aurelion",
  "t": "The Eternal Bastion",
  "cls": "Architect Fortress Titan",
  "ang": 3.32,
  "rf": 0.5,
  "y": 12,
  "ch": "The Eternal Bastion",
  "zone": "Ancient celestial fortress",
  "hp": 56,
  "tr": 0.4,
  "rg": 50400000,
  "key": "Bastion Architect Key",
  "mat": [
   "Ivory Bastion Alloy",
   "⬡",
   "#9fd4ff"
  ],
  "col": "#9fd4ff",
  "rgb": "159,212,255",
  "el": "earth",
  "lore": "The fortress the Architects built to guard the First Seal: a cathedral of ivory alloy with a mind of its own and a thousand guns that never sleep.",
  "forms": [
   {
    "m": "pn_aur",
    "n": "Aurelion",
    "art": "aur",
    "d": "A living fortress of ivory and gold, ringed with spires. A major siege: its shield holds while three spires stand.",
    "st": {
     "atk": 5600,
     "sh": 22000,
     "hull": 700000,
     "val": 1000000
    },
    "esc": {
     "pnsent": 12,
     "pnspire": 4
    },
    "comp": {
     "m": "pnc_aur",
     "n": "Bastion Spire",
     "nm": [
      "Spire of Dawn",
      "Spire of Vigil",
      "Spire of Mercy",
      "Spire of Iron",
      "Spire of Choirs",
      "Spire of Ash"
     ],
     "c": 6,
     "hp": 3,
     "role": "matrix",
     "k": 0.15,
     "d": "A defensive spire. Every spire standing adds to the fortress's artillery; while three stand, the Celestial Shield Matrix seals the core."
    },
    "tel": [
     {
      "n": "Fortress Artillery",
      "P": 14400000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.5
      },
      "d": "Every gun on the fortress fires at once."
     },
     {
      "n": "Sentinel Deployment",
      "P": 21600000,
      "D": 3600000,
      "o": 10800000,
      "eff": {
       "hull": 1.25
      },
      "d": "Sentinels pour out of its gates to wall off the core."
     }
    ],
    "mech": [
     "Celestial Shield Matrix",
     "Sentinel Deployment",
     "Fortress Artillery",
     "Defensive Spire Activation",
     "Sanctuary Breach",
     "Eternal Core Exposure"
    ]
   },
   {
    "m": "pn_aurs",
    "n": "Aurelion Ascendant",
    "art": "aur_s",
    "d": "The Bastion has stood up. Its walls have cracked open into a giant of ivory stone, the Eternal Core burning in its chest.",
    "st": {
     "atk": 6800,
     "sh": 18000,
     "hull": 560000,
     "val": 1000000
    },
    "esc": {
     "pnsent": 16
    },
    "comp": null,
    "tel": [
     {
      "n": "Sanctuary Breach",
      "P": 18000000,
      "D": 3000000,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "The sanctuary's walls are down: every win breaks two sections."
     },
     {
      "n": "Eternal Core Exposure",
      "P": 28800000,
      "D": 1800000,
      "o": 14400000,
      "eff": {
       "dmg": 3,
       "atk": 1.5
      },
      "d": "The core is bare and it is furious. Three sections a win, and it hits back hard."
     },
     {
      "n": "Bastion's Wrath",
      "P": 10800000,
      "D": 1800000,
      "o": 5400000,
      "eff": {
       "atk": 1.6
      },
      "d": "It swings its arms through your lines."
     }
    ],
    "mech": [
     "Sanctuary Breach",
     "Eternal Core Exposure",
     "Bastion's Wrath"
    ]
   }
  ],
  "i": 4
 },
 {
  "k": "shv",
  "n": "Shivara",
  "t": "The Celestial Arbiter",
  "cls": "Ascended Divinity",
  "ang": 4.05,
  "rf": 0.66,
  "y": 16,
  "ch": "The Celestial Judgment",
  "zone": "Radiant/Eclipse sanctuary",
  "hp": 48,
  "tr": 0.5,
  "rg": 57600000,
  "key": "Arbiter's Seal",
  "mat": [
   "Arbiter Ivory",
   "◇",
   "#cfe6ff"
  ],
  "col": "#cfe6ff",
  "rgb": "207,230,255",
  "el": "spirit",
  "lore": "An ancient intelligence from beyond, able to wear opposing forms. The Architects trusted it to keep the First Seal in balance.",
  "forms": [
   {
    "m": "pn_shv",
    "n": "Shivara, the Celestial Arbiter",
    "art": "shv_r",
    "d": "A colossal elephant of ivory and gold on four pillar legs, a shrine of gold spires on its back and halos above it. Its relics shield it while it judges.",
    "col": "#cfe6ff",
    "rgb": "207,230,255",
    "st": {
     "atk": 5000,
     "sh": 21000,
     "hull": 560000,
     "val": 1000000
    },
    "esc": {
     "pnward": 10,
     "pnwisp": 6
    },
    "comp": {
     "m": "pnc_shv",
     "n": "Astral Relic",
     "nm": [
      "Relic of Dawn",
      "Relic of Balance",
      "Relic of the Crown"
     ],
     "c": 3,
     "hp": 4,
     "role": "shield",
     "k": 0.4,
     "d": "A relic Shivara holds aloft. Each one standing thickens its Divine Shield."
    },
    "tel": [
     {
      "n": "Celestial Judgment",
      "P": 21600000,
      "D": 2700000,
      "o": 0,
      "eff": {
       "atk": 1.5
      },
      "d": "A pillar of blue-white light falls on whatever it has judged."
     },
     {
      "n": "Celestial Balance",
      "P": 21600000,
      "D": 2700000,
      "o": 10800000,
      "eff": {
       "dmg": 2
      },
      "d": "Between judgments it rests in balance, open: every win breaks two sections."
     }
    ],
    "mech": [
     "Celestial Judgment",
     "Divine Shield",
     "Radiant Nova",
     "Astral Relic Summoning",
     "Guardian's Decree",
     "Celestial Balance"
    ]
   },
   {
    "m": "pn_shvf",
    "n": "Shivara, the Eclipse Arbiter",
    "art": "shv_f",
    "d": "The same god, fallen and risen onto two legs: obsidian armour, red-violet fire, four arms, and an eclipse where its heart was. It suppresses everything near it.",
    "col": "#ff5a8a",
    "rgb": "255,90,138",
    "st": {
     "atk": 6600,
     "sh": 17000,
     "hull": 520000,
     "val": 1000000
    },
    "esc": {
     "pnward": 12,
     "pnember": 6
    },
    "comp": {
     "m": "pnc_shvf",
     "n": "Dimensional Relic",
     "nm": [
      "Relic of Ruin",
      "Relic of Night",
      "Relic of Collapse",
      "Relic of the Void"
     ],
     "c": 4,
     "hp": 3,
     "role": "fury",
     "k": 0.15,
     "d": "A relic turned against the galaxy. Each one standing drives the Eclipse Arbiter's attacks harder; every one you break leaves its core open for half an hour."
    },
    "tel": [
     {
      "n": "Eclipse Judgment",
      "P": 18000000,
      "D": 2700000,
      "o": 0,
      "eff": {
       "atk": 1.6
      },
      "d": "A black sun falls on your fleet."
     },
     {
      "n": "Gravitational Collapse",
      "P": 25200000,
      "D": 2400000,
      "o": 10800000,
      "eff": {
       "yatk": 0.75,
       "ysh": 0.85
      },
      "d": "Space folds inward round it."
     }
    ],
    "always": {
     "ysh": 0.8,
     "n": "Reality Suppression",
     "d": "Near the Eclipse Arbiter your shields are a fifth weaker, always."
    },
    "mech": [
     "Eclipse Judgment",
     "Gravitational Collapse",
     "Dark Celestial Nova",
     "Dimensional Relic Storm",
     "Reality Suppression",
     "Final Annihilation"
    ]
   }
  ],
  "i": 5
 },
 {
  "k": "qtz",
  "n": "Quetzalcoatl",
  "t": "The Celestial Tempest",
  "cls": "Ascended Divinity",
  "ang": 4.78,
  "rf": 0.78,
  "y": 20,
  "ch": "The Great Tempest",
  "zone": "Galactic tempest region",
  "hp": 44,
  "tr": 0.5,
  "rg": 0,
  "key": "Tempest Architect Key",
  "mat": [
   "Storm Plume",
   "ϟ",
   "#6ae8ff"
  ],
  "col": "#6ae8ff",
  "rgb": "106,232,255",
  "el": "air",
  "lore": "A storm that learned to think: a feathered serpent that rules the lightning round the gateways.",
  "forms": [
   {
    "m": "pn_qtz",
    "n": "Quetzalcoatl, the Radiant Storm",
    "art": "qtz_r",
    "d": "A feathered serpent of silver scales and blue-violet crystal feathers, coiled in living lightning round a spiral galaxy. Ancient conductors round it can turn its storm on itself.",
    "col": "#6ae8ff",
    "rgb": "106,232,255",
    "st": {
     "atk": 5400,
     "sh": 17000,
     "hull": 500000,
     "val": 900000
    },
    "esc": {
     "pnplume": 12
    },
    "comp": {
     "m": "pnc_qtz",
     "n": "Lightning Conductor",
     "nm": [
      "Conductor Anu",
      "Conductor Teo",
      "Conductor Ilhui",
      "Conductor Mixt",
      "Conductor Ehe"
     ],
     "c": 5,
     "hp": 2,
     "role": "conductor",
     "k": 0.12,
     "ch": 28800000,
     "d": "An Architect lightning conductor. Win here and you charge it for 8 hours: every charged conductor turns the storm back on Quetzalcoatl, and with three charged its Stormheart opens."
    },
    "tel": [
     {
      "n": "Celestial Lightning",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.45
      },
      "d": "The sky round it turns to lightning."
     },
     {
      "n": "Stormheart Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Three conductors charged: its own lightning splits its heart open."
     }
    ],
    "mech": [
     "Celestial Lightning",
     "Tempest Wings",
     "Thunder Crown",
     "Magnetic Storm",
     "Radiant Skyfire",
     "Stormheart Exposure"
    ]
   },
   {
    "m": "pn_qtzf",
    "n": "Quetzalcoatl, the Abyssal Tempest",
    "art": "qtz_f",
    "d": "The serpent has darkened: steel scales split with molten light, ember and violet feathers, violet lightning, broken bronze gears and a void eye in its coils. Every conductor not charged now feeds its storm.",
    "col": "#ff5ad0",
    "rgb": "255,90,208",
    "st": {
     "atk": 6400,
     "sh": 15000,
     "hull": 470000,
     "val": 900000
    },
    "esc": {
     "pnplume": 10,
     "pnember": 6
    },
    "comp": {
     "m": "pnc_qtz",
     "n": "Lightning Conductor",
     "nm": [
      "Conductor Anu",
      "Conductor Teo",
      "Conductor Ilhui",
      "Conductor Mixt",
      "Conductor Ehe"
     ],
     "c": 5,
     "hp": 3,
     "role": "conductor",
     "k": 0.12,
     "ch": 21600000,
     "crimson": 1,
     "d": "The conductors have been corrupted: each one not charged drives the Crimson Tempest. Charge four to open the Abyssal Stormheart."
    },
    "tel": [
     {
      "n": "Void Cyclone",
      "P": 21600000,
      "D": 2700000,
      "o": 0,
      "eff": {
       "atk": 1.35,
       "yatk": 0.85
      },
      "d": "A cyclone of nothing drags at your ships."
     },
     {
      "n": "Abyssal Stormheart",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Four conductors charged: the abyssal heart is open."
     }
    ],
    "mech": [
     "Abyssal Lightning",
     "Crimson Tempest",
     "Dimensional Thunder",
     "Storm Collapse",
     "Void Cyclone",
     "Abyssal Stormheart"
    ]
   }
  ],
  "i": 6
 },
 {
  "k": "tha",
  "n": "Thalassor",
  "t": "The Worldforger",
  "cls": "Architect Worldforming Titan",
  "ang": 5.5,
  "rf": 0.58,
  "y": 14,
  "ch": "The Worldforger's Legacy",
  "zone": "Planetary worldforming sector",
  "hp": 48,
  "rg": 72000000,
  "key": "Worldforger Architect Key",
  "mat": [
   "Worldforge Coil",
   "≋",
   "#7ad8ff"
  ],
  "col": "#7ad8ff",
  "rgb": "122,216,255",
  "el": "water",
  "lore": "The machine that made oceans. When its masters fell silent it went on reshaping worlds by itself, and some of what lives in the deep may be its work.",
  "forms": [
   {
    "m": "pn_tha",
    "n": "Thalassor",
    "art": "tha",
    "d": "A silver worldforming machine hanging over an ocean world, its arms pouring light into the sea. Its collectors drink a planet's energy to keep it going.",
    "st": {
     "atk": 4600,
     "sh": 18000,
     "hull": 640000,
     "val": 900000
    },
    "esc": {
     "pntide": 10,
     "pnwisp": 6
    },
    "comp": {
     "m": "pnc_tha",
     "n": "Planetary Energy Collector",
     "nm": [
      "Collector Thetis",
      "Collector Nereus",
      "Collector Doris",
      "Collector Pontus"
     ],
     "c": 4,
     "hp": 3,
     "role": "drain",
     "k": 25200000,
     "d": "An energy collector sunk into a nearby world. While it stands Thalassor repairs itself, and its harvests hit harder."
    },
    "tel": [
     {
      "n": "Planetary Energy Harvest",
      "P": 21600000,
      "D": 3000000,
      "o": 0,
      "eff": {
       "atk": 1.2,
       "harvest": 0.1
      },
      "d": "It drinks from every collector at once: the more collectors stand, the harder it hits."
     },
     {
      "n": "Oceanic Storm",
      "P": 28800000,
      "D": 2400000,
      "o": 10800000,
      "eff": {
       "yatk": 0.8,
       "ysh": 0.9
      },
      "d": "A hurricane the size of a continent rolls off its arrays."
     },
     {
      "n": "Terraforming Core Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Every collector down: its terraforming core is open."
     }
    ],
    "mech": [
     "Atmospheric Conversion",
     "Tidal Displacement",
     "Worldforming Pulse",
     "Planetary Energy Harvest",
     "Oceanic Storm",
     "Terraforming Core Exposure"
    ]
   }
  ],
  "i": 7
 },
 {
  "k": "ifx",
  "n": "Ifryx",
  "t": "The First Flame",
  "cls": "Ascended Divinity",
  "ang": 6.2,
  "rf": 0.7,
  "y": 16,
  "ch": "The First Flame",
  "zone": "Infernal dimensional furnace",
  "hp": 48,
  "tr": 0.5,
  "rg": 0,
  "key": "First Flame Architect Key",
  "mat": [
   "First Flame Ember",
   "♨",
   "#ff6a3a"
  ],
  "col": "#ff6a3a",
  "rgb": "255,106,58",
  "el": "fire",
  "lore": "A mind born in a dimension of burning exotic matter. The Architects found it while hunting for power, and it has two faces: the Celestial Flame and the Infernal Sovereign.",
  "forms": [
   {
    "m": "pn_ifx",
    "n": "Ifryx, the Celestial Flame",
    "art": "ifx_r",
    "d": "Horned and vast, in ivory-gold armour, a small sun burning in its chest. Its Pyres hold up the Stellar Flame Shield.",
    "col": "#ffe08a",
    "rgb": "255,224,138",
    "st": {
     "atk": 5200,
     "sh": 20000,
     "hull": 520000,
     "val": 1000000
    },
    "esc": {
     "pnflare": 10,
     "pnwisp": 6
    },
    "comp": {
     "m": "pnc_ifx",
     "n": "Solar Pyre",
     "nm": [
      "Pyre of Morning",
      "Pyre of Noon",
      "Pyre of the Crown"
     ],
     "c": 3,
     "hp": 4,
     "role": "shield",
     "k": 0.4,
     "d": "A pyre of white-gold fire. Each one burning feeds the Stellar Flame Shield."
    },
    "tel": [
     {
      "n": "Solar Judgment",
      "P": 18000000,
      "D": 2700000,
      "o": 0,
      "eff": {
       "atk": 1.45
      },
      "d": "A spear of white-gold fire."
     },
     {
      "n": "Heart of the First Flame",
      "P": 21600000,
      "D": 2400000,
      "o": 10800000,
      "eff": {
       "dmg": 2
      },
      "d": "Two pyres out: the sun in its chest flickers open. Two sections a win."
     }
    ],
    "mech": [
     "Celestial Inferno",
     "Solar Judgment",
     "Radiant Flame Nova",
     "Purifying Firestorm",
     "Stellar Flame Shield",
     "Heart of the First Flame"
    ]
   },
   {
    "m": "pn_ifxf",
    "n": "Ifryx, the Infernal Sovereign",
    "art": "ifx_f",
    "d": "The flame has turned. Obsidian armour split with molten cracks, a crown of horns, claws of fire. Its furnaces heat the whole zone, and the heat climbs.",
    "col": "#ff3a2a",
    "rgb": "255,58,42",
    "st": {
     "atk": 6800,
     "sh": 16000,
     "hull": 520000,
     "val": 1000000
    },
    "esc": {
     "pnember": 12,
     "pnflare": 4
    },
    "comp": {
     "m": "pnc_ifxf",
     "n": "Dimensional Furnace",
     "nm": [
      "Furnace of Brass",
      "Furnace of Cinders",
      "Furnace of Ruin",
      "Furnace of the Deep"
     ],
     "c": 4,
     "hp": 3,
     "role": "heat",
     "k": 0.06,
     "d": "A furnace that pours heat into the zone. While any burn, the heat climbs every few hours, and every degree makes the Sovereign hit harder. Put them all out to cool it and bare its heart."
    },
    "tel": [
     {
      "n": "Molten Meteor Storm",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.4
      },
      "d": "It rains molten rock."
     },
     {
      "n": "Infernal Heart Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Every furnace out: its heart is exposed."
     }
    ],
    "mech": [
     "Infernal Cataclysm",
     "Hellfire Eruption",
     "Molten Meteor Storm",
     "Dimensional Furnace",
     "Volcanic Rupture",
     "Infernal Heart Exposure"
    ]
   }
  ],
  "i": 8
 },
 {
  "k": "niv",
  "n": "Nivalor",
  "t": "The Frozen Eternal",
  "cls": "Primordial Ice Deity",
  "ang": 0.77,
  "rf": 0.9,
  "y": 15,
  "ch": "The Last Winter",
  "zone": "The Cryogenic Abyss",
  "hp": 48,
  "tr": 0.5,
  "rg": 0,
  "key": "Deep Frost Architect Key",
  "mat": [
   "Eternal Frost Crystal",
   "❄",
   "#9fe6ff"
  ],
  "col": "#9fe6ff",
  "rgb": "159,230,255",
  "el": "water",
  "lore": "Before the Architects finished the five seals they found a dead world where matter, temperature and even time behaved differently, and beneath its ice something ancient. They did not make Nivalor. They found him, studied him, and bound him to guard the Deep Frost Seal. He does not understand why younger races attack him. He only knows the prison must stay frozen.",
  "forms": [
   {
    "m": "pn_niv",
    "n": "Nivalor, the Dormant Frost",
    "art": "niv_d",
    "d": "Sealed to the chest in a glacier older than the Architects, his core a dim blue ember. Even asleep he freezes everything near him. His Frost Pylons hold the ice around him.",
    "col": "#9fe6ff",
    "rgb": "159,230,255",
    "st": {
     "atk": 5000,
     "sh": 21000,
     "hull": 540000,
     "val": 1000000
    },
    "esc": {
     "pnrime": 10,
     "pnwisp": 4
    },
    "comp": {
     "m": "pnc_niv",
     "n": "Frost Pylon",
     "nm": [
      "Pylon of the First Snow",
      "Pylon of the Long Night",
      "Pylon of the Still Sea",
      "Pylon of the Deep Seal"
     ],
     "c": 4,
     "hp": 3,
     "role": "shield",
     "k": 0.35,
     "d": "An Architect pylon that keeps the Deep Frost Seal cold. Each one standing thickens the glacier that armours him."
    },
    "tel": [
     {
      "n": "Eternal Blizzard",
      "P": 21600000,
      "D": 2700000,
      "o": 0,
      "eff": {
       "yatk": 0.8,
       "ysh": 0.85
      },
      "d": "A storm of ice swallows the field. Your guns can barely see."
     },
     {
      "n": "Glacial Rupture",
      "P": 18000000,
      "D": 2400000,
      "o": 9000000,
      "eff": {
       "atk": 1.45
      },
      "d": "Crystal erupts from the ice under your fleet."
     },
     {
      "n": "Heart of the Last Winter",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Three pylons down: the glacier cracks open on his core. Two sections a win."
     }
    ],
    "mech": [
     "Eternal Blizzard",
     "Glacial Rupture",
     "Frost Pylons",
     "Glacial Carapace",
     "Heart of the Last Winter",
     "Diamond Dust"
    ]
   },
   {
    "m": "pn_niva",
    "n": "Nivalor, the Frozen Eternal",
    "art": "niv_a",
    "d": "The glacier has shattered. Crowned in ice, his core blazing blue-white, he holds a winter in his hand. His Cryo Monoliths drive the cold deeper every few hours.",
    "col": "#bfe8ff",
    "rgb": "191,232,255",
    "st": {
     "atk": 6600,
     "sh": 17000,
     "hull": 520000,
     "val": 1000000
    },
    "esc": {
     "pnrime": 12,
     "pnshard": 4
    },
    "comp": {
     "m": "pnc_niva",
     "n": "Cryo Monolith",
     "nm": [
      "Monolith of Silence",
      "Monolith of Crystal",
      "Monolith of the Abyss",
      "Monolith of the Last Winter"
     ],
     "c": 4,
     "hp": 3,
     "role": "cold",
     "k": 0.05,
     "d": "A monolith of black ice that drinks the heat out of the zone. While any stand, the cold deepens every few hours, and every degree freezes your guns. Break them all to thaw the field and bare his core."
    },
    "tel": [
     {
      "n": "Absolute Zero",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.45,
       "ysh": 0.85
      },
      "d": "His core releases a wave of absolute cold across the field."
     },
     {
      "n": "Frozen Dominion",
      "P": 25200000,
      "D": 2700000,
      "o": 10800000,
      "eff": {
       "hull": 1.25,
       "yatk": 0.85
      },
      "d": "He draws the whole zone's cold into himself; the ice grows round him."
     },
     {
      "n": "The Thaw",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Every monolith broken: the cold breaks and his core is bare."
     }
    ],
    "mech": [
     "Absolute Zero",
     "Frozen Dominion",
     "Cryo Monoliths",
     "Absolute Cold",
     "The Thaw",
     "Diamond Dust: The Last Winter"
    ]
   }
  ],
  "i": 9
 },
 {
  "k": "vor",
  "n": "Vorakh",
  "t": "The Iron Sovereign",
  "cls": "Architect War Intelligence",
  "ang": 2.23,
  "rf": 0.4,
  "y": 13,
  "ch": "The World Engine",
  "zone": "The Crucible",
  "hp": 52,
  "tr": 0.5,
  "rg": 0,
  "key": "Crucible Architect Key",
  "mat": [
   "Sovereign Iron",
   "⚙",
   "#ffc83a"
  ],
  "col": "#ffc83a",
  "rgb": "255,200,58",
  "el": "earth",
  "lore": "Before the Great Exodus the Architects built a mind to command their armies and run their planetary foundries. When the last Eclipse began it was ordered to hold an Architect stronghold. The battle destroyed its body; its consciousness survived, and from the wreckage it built itself a new one, and kept building for millions of years. The human face is what is left of what it was. It remembers the Architects. It remembers the war. And it has decided we are not worthy of what they left behind.",
  "forms": [
   {
    "m": "pn_vor",
    "n": "Vorakh, the Dormant Engine",
    "art": "vor_d",
    "d": "Hanging in the dark of his foundry, his reactors banked low, steam leaking from every joint. His Reactor Pylons keep him armoured while he wakes.",
    "col": "#ffc83a",
    "rgb": "255,200,58",
    "st": {
     "atk": 5200,
     "sh": 20000,
     "hull": 600000,
     "val": 1000000
    },
    "esc": {
     "pndrone": 10,
     "pnflare": 4
    },
    "comp": {
     "m": "pnc_vor",
     "n": "Reactor Pylon",
     "nm": [
      "Pylon Alpha",
      "Pylon Kiln",
      "Pylon Anvil"
     ],
     "c": 3,
     "hp": 4,
     "role": "shield",
     "k": 0.4,
     "d": "A reactor pylon feeding Vorakh's armour fields. Each one standing thickens his shields."
    },
    "tel": [
     {
      "n": "Annihilation Cannons",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.5
      },
      "d": "The shoulder reactors charge and fire."
     },
     {
      "n": "Reactor Venting",
      "P": 21600000,
      "D": 2400000,
      "o": 10800000,
      "eff": {
       "dmg": 2
      },
      "d": "Two pylons down: his reactor vents to cool, its armour open. Two sections a win."
     }
    ],
    "mech": [
     "Annihilation Cannons",
     "Iron Barrage",
     "Reactor Pylons",
     "Reactor Venting",
     "Steam and Iron",
     "World Engine"
    ]
   },
   {
    "m": "pn_vora",
    "n": "Vorakh, the Iron Sovereign",
    "art": "vor_a",
    "d": "Every reactor lit, his face set, the canisters on his shoulders blazing. His Weapon Foundries build drones for him as fast as you can break them.",
    "col": "#ffb020",
    "rgb": "255,176,32",
    "st": {
     "atk": 7000,
     "sh": 17000,
     "hull": 560000,
     "val": 1000000
    },
    "esc": {
     "pndrone": 14,
     "pnflare": 4
    },
    "comp": {
     "m": "pnc_vora",
     "n": "Weapon Foundry",
     "nm": [
      "Foundry of Iron",
      "Foundry of Fire",
      "Foundry of Engines",
      "Foundry of the Last War"
     ],
     "c": 4,
     "hp": 3,
     "role": "forge",
     "k": 0.1,
     "d": "A foundry still building for him. Each one standing turns out Iron Drones for every fight and drives his guns harder. Silence them all to stop the line and expose his core."
    },
    "tel": [
     {
      "n": "Titan Breaker",
      "P": 18000000,
      "D": 2400000,
      "o": 0,
      "eff": {
       "atk": 1.55
      },
      "d": "Both fists come down together."
     },
     {
      "n": "Reactor Overload",
      "P": 25200000,
      "D": 2400000,
      "o": 10800000,
      "eff": {
       "atk": 1.3,
       "ysh": 0.8
      },
      "d": "His reactor spins past its limit; arcs tear your shields."
     },
     {
      "n": "Core Exposure",
      "P": 1,
      "D": 1,
      "o": 0,
      "eff": {
       "dmg": 2
      },
      "d": "Every foundry silent: the reactor is open."
     }
    ],
    "mech": [
     "Titan Breaker",
     "Reactor Overload",
     "Iron Barrage",
     "Weapon Foundries",
     "Core Exposure",
     "World Engine: Omega Annihilation"
    ]
   }
  ],
  "i": 10
 }
]
```

## PN_CHRON
```json
[
 [
  "sol",
  "The Chained Star",
  "The rings round Solarion have held for longer than our species has existed. Tonight one of them slipped. The star that thinks has noticed us."
 ],
 [
  "ves",
  "The Veil Empress",
  "Something the size of a moon swam out of the space between universes and stopped to look at our galaxy. The Architects learned to fold space by watching her. She remembers them."
 ],
 [
  "nex",
  "The Worldroot",
  "A dead world turned green overnight. Then the next one. Nexaris was built to make life where there was none, and it has decided that we are in the way."
 ],
 [
  "xer",
  "The Reality Bloom",
  "A flower opened in seven places at once, and in each of them the walls between realities thinned. Our scientists saw their own reflections, older, looking back."
 ],
 [
  "tha",
  "The Worldforger",
  "The machine that made oceans has woken without its masters. It is still making oceans. It is making them on inhabited worlds."
 ],
 [
  "aur",
  "The Eternal Bastion",
  "The fortress that guarded the First Seal has turned its thousand guns outward. Aurelion does not believe the Architects are gone. It believes we killed them."
 ],
 [
  "shv",
  "The Celestial Arbiter",
  "Shivara kept the balance of the First Seal on four legs. Now it rises onto two, and its ivory cracks to show the eclipse inside. Balance has been judged, and we were found wanting."
 ],
 [
  "qtz",
  "The Celestial Tempest",
  "The storm round the gateways has a mind and a name. Quetzalcoatl rules the lightning between the stars, and it has fallen from radiance into something furious."
 ],
 [
  "ifx",
  "The First Flame",
  "The Architects found Ifryx in a dimension of burning matter, hunting for power. They should have left it there. It has two faces, and we have only seen one."
 ],
 [
  "end",
  "Judgment of the Firstborn",
  "Nine Titans, nine keys, one First Seal. Whatever the Architects locked behind it, the Firstborn were its jailers. Now they are its judges, and the galaxy stands trial."
 ],
 [
  "niv",
  "The Frozen Eternal",
  "The Judgment was not the end. Beneath a dead world the Architects named the Cryogenic Abyss, something older than the seals has opened its eyes. Nivalor does not hate us. He only knows the prison must stay frozen."
 ],
 [
  "vor",
  "The Iron Sovereign",
  "In the Crucible, a foundry the size of a world has started its engines again. The mind that built them never stopped. Vorakh remembers the Architects, remembers the war, and has judged us unworthy of what they left behind."
 ]
]
```

## PN_SAY
```json
{
 "aw_sol": "Commander, a star just woke up inside a cage. Solarion. Its containment anchors are failing; if they all go before we stabilise it, it burns free.",
 "aw_ves": "Something huge is swimming between the rifts, Commander. Vespera. Close the rifts and she'll have nowhere left to go.",
 "aw_nex": "Nexaris has woken. It's sunk roots into the dead worlds round it, and every root heals it. Cut the roots first.",
 "aw_xer": "A flower is opening in the dark, Commander, and reality is opening with it. Xerathis. Its heart stays sealed until most of its petals are broken at once.",
 "aw_aur": "The Eternal Bastion has risen to guard the First Seal. Its shield holds while three spires stand. This is a siege, Commander. Bring everyone.",
 "aw_shv": "Shivara, the Celestial Arbiter, has come to judge us. Its relics shield it. Strike between its judgments.",
 "aw_qtz": "Quetzalcoatl is here, Commander. The storm round it is alive. There are old Architect conductors in the zone: charge them and turn its lightning back on it.",
 "aw_tha": "The Worldforger is awake and reshaping worlds again. Its collectors keep it running. Take them out.",
 "aw_ifx": "Ifryx, the First Flame. It looks almost holy, Commander. I don't trust it.",
 "tr_aur": "The Bastion is standing up. Commander, the whole fortress just stood up.",
 "tr_shv": "It's rearing up, Commander. Onto two legs. Its ivory is cracking, the light is going into its core and coming out red. The Arbiter has fallen into eclipse.",
 "tr_qtz": "The storm's turned crimson. Quetzalcoatl is coiling round something dark, and the conductors have gone wrong. Every one we haven't charged now feeds it.",
 "tr_ifx": "The white flame just turned red-black. The Celestial Flame is gone. The Infernal Sovereign is what's left, and its furnaces are heating the whole zone.",
 "fa": "It's down, Commander. Everyone who struck it can claim their share.",
 "aw_niv": "Commander, something is waking under the ice in the Cryogenic Abyss. Nivalor. His Frost Pylons hold the glacier round him. Break them and the ice will crack.",
 "aw_vor": "The foundries in the Crucible just started up on their own, Commander. Vorakh is awake. His Reactor Pylons armour him. Take them down first.",
 "tr_niv": "The glacier just shattered, Commander. Nivalor is free, and the cold is coming with him. Break his monoliths before it freezes our guns.",
 "tr_vor": "Every reactor on Vorakh just lit at once. The Iron Sovereign is awake, and his foundries are building drones for him. Silence them."
}
```

## PN_ASC_SAY
```json
{
 "aur": "The Bastion is rising, Commander. Every gun it has, turning on us at once. This is its true form.",
 "shv": "Shivara is standing up out of its own eclipse. Both faces at once. Hit it with everything.",
 "qtz": "The storm is falling on us. Quetzalcoatl, fallen and furious. Two hours, Commander.",
 "ifx": "The First Flame and the Infernal Sovereign are one now. This is the judgment of the Firstborn. Every fleet.",
 "niv": "The ice is breaking open across the whole Abyss. Nivalor is rising, Commander, and he's bringing the Last Winter.",
 "vor": "The Crucible is firing every foundry at once. Vorakh is coming in his true form. Two hours, Commander."
}
```

## PN_TP_SAY
```json
{
 "pn_sol": [
  "The cage is buckling! Solarion's burning hotter. Keep the pressure on!",
  "It's throwing its whole fire at us. Hold the line, Commander. It's almost spent."
 ],
 "pn_ves": [
  "She's tearing the veil wider! Watch your flanks, Commander. She can come from anywhere.",
  "She's got nowhere left to swim. Finish her!"
 ],
 "pn_nex": [
  "It's pulling the life out of the dead worlds round it! Hit it before it heals!",
  "The Worldroot is tearing itself up by the roots. One more push, Commander!"
 ],
 "pn_xer": [
  "The bloom is opening wider! Reality's starting to slip. Hold formation!",
  "Its heart is flickering between realities. Hit it now, while it's here!"
 ],
 "pn_aur": [
  "Every battery on the walls just opened up! Keep your ships moving!",
  "The walls are cracking, Commander. Something inside is waking up."
 ],
 "pn_aurs": [
  "It's tearing its own walls off and throwing them at us!",
  "The core is exposed and failing. Bring it down, Commander!"
 ],
 "pn_shv": [
  "Its halos are burning brighter! The judgment's coming. Brace!",
  "It's weighing everything it has left against us. Don't give it the chance."
 ],
 "pn_shvf": [
  "Its relics are driving it harder! Break them, Commander. Break them now!",
  "The eclipse is guttering. Four arms, no mercy, and nothing left to lose. End it!"
 ],
 "pn_qtz": [
  "The whole sky is charging! Thunder Crown incoming. Brace your shields!",
  "Its Stormheart is flickering. Hit it before the lightning finds us!"
 ],
 "pn_qtzf": [
  "The corrupted conductors are feeding it! Every one we haven't charged makes it stronger!",
  "It's tearing the storm apart to stay alive. Finish it, Commander!"
 ],
 "pn_tha": [
  "It's pulling harder on the world below! Its repairs are speeding up!",
  "The forge is overheating, Commander. Push now and it breaks."
 ],
 "pn_ifx": [
  "The flame is burning white-hot! Pull the small ships back!",
  "Something dark is moving under that light, Commander. Finish it before it surfaces."
 ],
 "pn_ifxf": [
  "Its furnaces are roaring! Every degree makes it hit harder!",
  "It's burning itself down to the core to take us with it. Hold, Commander. Hold!"
 ],
 "pn_niv": [
  "The glacier's cracking! Whatever is under there is waking up!",
  "His core's burning through the ice. Hit it now, before he's free!"
 ],
 "pn_niva": [
  "It's getting colder, Commander. Our guns are icing over. Push through it!",
  "Everything he has is gathering in that core. When it goes, it all goes. Hold!"
 ],
 "pn_vor": [
  "His reactor's spinning up! He's waking, Commander, and he's angry!",
  "He's venting steam from every joint. He's running hot. Keep hitting him!"
 ],
 "pn_vora": [
  "His shoulder cannons are turning on us. Spread the fleet!",
  "His chest is opening. That's the World Engine. Everything we have, Commander. Now!"
 ]
}
```

## PN_XSEA
```json
[
 "Season of Nivalor",
 "Season of Vorakh"
]
```

## PN_ONE
```json
[
 "sol",
 "ves",
 "nex",
 "xer",
 "tha"
]
```

## PN_ESS
```json
[
 "Firstborn Essence",
 "✧",
 "#fff2c8"
]
```

## Archive records (11)
```json
{
 "s_supercarrier": {
  "cat": "fleet",
  "t": "The Citadel",
  "era": "The Fortress Age",
  "civ": "Concord high command",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Supercarrier",
  "frag": "A fortress that learned to fly, and never forgot it was a fortress.",
  "interp": "The Citadel is a mobile base: it commands fleets, launches squadrons and holds the line on its own. It was the largest hull ever built, until the Titans.",
  "adv": "Building one used to be the end of the road. Now it's where the road gets interesting.",
  "enc": [],
  "def": []
 },
 "s_armageddon": {
  "cat": "fleet",
  "t": "The Worldbreaker Covenant",
  "era": "The Age of Titans",
  "civ": "Concord siege foundries",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Titan · Worldbreaker",
  "frag": "Six Warden hearts were sealed in its spine, and its cannon learned to speak with their voice.",
  "interp": "The first Titan. Its Worldbreaker Cannon runs on the cores of fallen Wardens, the guardians that once held the seals. Every shot is a little more of their strength turned to our war.",
  "adv": "It's magnificent, Commander. And it's built from the hearts of things that were protecting us. Never forget the price.",
  "enc": [],
  "def": []
 },
 "s_sovereign": {
  "cat": "fleet",
  "t": "The Crown of the Fleet",
  "era": "The Age of Titans",
  "civ": "The Concord imperial yards",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Titan · Command carrier",
  "frag": "Where the Sovereign flies, every ship fights as one.",
  "interp": "The Sovereign Ark carries the Fleet Command Uplink, a mind-link built around Warden cores that lets an entire fleet see and shield as one. It is the Concord's crown, and its promise.",
  "adv": "I can feel every ship in a fleet it commands. It's the closest I've come to remembering what the Architects felt.",
  "enc": [],
  "def": []
 },
 "s_harbinger": {
  "cat": "fleet",
  "t": "The Eclipse Bearer",
  "era": "The Age of Titans",
  "civ": "Unknown, built from recovered alien schematics",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Titan · Alien supercarrier",
  "frag": "It was named for the thing it imitates. Pray it never finishes the imitation.",
  "interp": "The Eclipse Harbinger was built from schematics cut out of a Warden's corpse. Its emerald reactor beats in time with the Void at the galaxy's heart. Every crew that has served aboard it reports the same dream: a door, and someone on the other side of it, knocking in time.",
  "adv": "Its heart beats in time with the Void, Commander. I don't like it. But I understand why we built it.",
  "enc": [
   "Its heart beats a moment before the Void's, Commander. Not after. Before. I keep asking myself what it's counting down to."
  ],
  "def": []
 },
 "l_titans": {
  "cat": "ages",
  "t": "The Warden Hearts",
  "era": "The Age of Titans",
  "civ": "Concord siege foundries",
  "loc": "The Ages of the Deep",
  "img": "art/armageddon.webp?v=592",
  "th": "The canon",
  "frag": "Every heart we take makes us stronger, and leaves the door a little more open.",
  "interp": "Titan Cores are the hearts of fallen Wardens. They power the Titans, the greatest warships ever built. But every Warden we kill weakens a seal. The Titans are built from the very things that hold back the end.",
  "adv": "Power always has a price, Commander. With the Titans, we know exactly what it is.",
  "enc": [],
  "def": [
   "Commander, the Titan Core we recovered is still beating.",
   "It's a Warden's heart. And the seal it guarded just flickered."
  ]
 },
 "h_solar": {
  "cat": "house",
  "t": "The Solar Dominion: the Ascendant",
  "era": "The Great Exodus, and now",
  "civ": "The Solar Dominion",
  "loc": "The golden courts of the Dominion",
  "img": "art/faction/solar.webp",
  "th": "House record",
  "frag": "The Architects left a crown on the table and walked away. Someone must wear it.",
  "interp": "The Dominion carried the old empire's engineers out of the Exodus, and its ambition with them. The Ascendant creed holds that the Architects' technology was left to be mastered, and that a galaxy that masters it can rebuild the empire and end the Eclipses for good. The Dominion leads the work on Warden hearts and Titans, and it clashes with the Verdant over every one.",
  "adv": "The Dominion builds beautiful things, Commander. I only wish they'd ask what the parts were for before they use them.",
  "enc": [
   "A Dominion court record, Commander. Gold leaf on every page."
  ],
  "def": [
   "The Solar Dominion believe the Architects left their machines to be mastered.",
   "They're the ones putting Warden hearts into Titans. The Verdant have never forgiven them."
  ],
  "hint": "Your House's record opens with your new world; the others surface over your first week."
 },
 "t_a4": {
  "cat": "titan",
  "t": "The Covenant",
  "era": "The Covenant · 4",
  "civ": "An Architect tablet",
  "loc": "Beneath the first pyramid",
  "img": null,
  "th": "Armageddon",
  "hint": "Fight 25 battles with an Armageddon",
  "frag": "When the seals grow thin, a Warden may give its heart to the one who will stand at the door. It is not taken. It is given.",
  "interp": "This is why a Titan Core only comes from facing a Warden. The hearts in every Armageddon were offered to commanders the Wardens judged ready.",
  "adv": "We didn't steal their hearts, Commander. They gave them to us. That's worse, somehow. Now we owe them.",
  "enc": [],
  "def": []
 },
 "t_fin": {
  "cat": "titan",
  "t": "The Three Answers",
  "era": "Keeper of the Titans",
  "civ": "The Advisor's own record",
  "loc": "The Titan Chronicles",
  "img": null,
  "th": "All three Titans",
  "hint": "Complete all three Titan chronicles",
  "frag": "Force, unity, and the enemy's own weapon. The Architects tried the first two and they were not enough. Perhaps that is why someone left us the third.",
  "interp": "The Armageddon carries the Wardens' gift, the Sovereign Ark the Concord's promise, and the Harbinger the Unmade's own design. Three answers to the same dark.",
  "adv": "Three answers to the same dark, Commander. I don't know which one is right. I'm glad it's you holding all three.",
  "enc": [],
  "def": []
 },
 "q_22": {
  "cat": "alog",
  "t": "The Firstborn",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "The Firstborn Wake",
  "img": null,
  "th": "The canon",
  "frag": "Before the seals we made the Firstborn, the oldest Wardens, from the first light of the galaxy. They were not made to obey us. They were made to judge whether the prison was still worth keeping.",
  "interp": "Found while the galaxy changed around us: The Firstborn Wake. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 },
 "q_26": {
  "cat": "alog",
  "t": "The First Flame",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "Judgment of the Firstborn",
  "img": null,
  "th": "The canon",
  "frag": "Ifryx lit the first Lantern and every star we sealed. It will ask our question one last time: what did you do with what we left you? I was left behind to hear your answer. I hope you let me give it.",
  "interp": "Found while the galaxy changed around us: Judgment of the Firstborn. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 },
 "kin_0": {
  "cat": "kin",
  "t": "The Five Gifts",
  "era": "Before the Ages",
  "civ": "The Architects' seal-records",
  "loc": "The Convergence ring",
  "img": "el-storm-skin",
  "th": "The Five and the Firstborn",
  "frag": "…no wall would hold it, so five of the Firstborn each gave a part of themselves, and the five parts were set round it as seals…",
  "interp": "The Architects bound the Pentarch with five seals, and each seal was forged from the essence of a Firstborn Titan: fire from Ifryx, storm from Quetzalcoatl, light from Aurelion, the void from Vespera and the living green from Nexaris. Over the ages the sealed powers woke and grew minds of their own. We call them the Elementals.",
  "adv": "The Elementals aren't the Pentarch's servants, Commander. They're its locks. And every lock remembers the hand that made it.",
  "enc": [
   "Commander, the Elementals' energy matches the Firstborn. Not similar. The same.",
   "The seal-records say five of the Firstborn each gave a part of themselves to bind the Pentarch."
  ],
  "def": [
   "Every pair is accounted for. Five gifts, five givers, and we've faced them all.",
   "Whatever the Firstborn were guarding, they gave pieces of themselves to keep it shut. That tells me how much it frightened them."
  ],
  "hint": "Fight any of the five Elementals, or one of the five Titans whose power they were made from, to recover this record."
 }
}
```

> /* ---------- v1004 two new Firstborn: NIVALOR, THE FROZEN ETERNAL and VORAKH, THE IRON SOVEREIGN (the owner's briefs and paintings, tools/art_src/pn/new) ---------- Each wakes for a season of his own after Ifryx's Judgment, the nine keeping every date they had: Nivalor in the Cryogenic Abyss (Pantheon day 140), Vorakh in the Crucible (day 168). Two forms each, like the four season Titans, with components, telegraphs and an Ascension on the season's last Saturday. */

> /* ---------- v935 the Titans move (owner: "How did we get bosses like void warden that move but bosses like vespera stay totally still? ... None of these new titans are animated to move? They just hover back and forth?") ---------- Every Firstborn Titan form now has a body that moves, on the map and in battle, the way the space monsters and the Mimics do: the GPU bends each part of its sculpt (model space, front +x, up +y), so every plate, crest and glyph rides along. Slow and heavy, as the owner likes motion. Vespera beats her great wings and whips her tail; Quetzalcoatl writhes along its coil, beats its feathered wings and sways its head, jaws working; Solarion's star boils and breathes while its three rings rock against each other; Nexaris's canopy sways and its heart beats; Xerathis's petals breathe open and shut and its shards swing on their threads; Thalassor's six arms ripple like a jellyfish's and its crescent wings beat; the Bastion's walls breathe and its gun platforms swing round it; the Ascended Bastion walks, its arm-blades swinging; Shivara the Arbiter walks on four legs, flaps its ears and swings its trunk, and as the Avatar strides with four arms moving; Ifryx breathes, swings its clawed arms, works its jaw, and the ring of horns behind it turns. In battle each Titan is baked into a loop of poses (like the monsters), and its attack poses (atk = .5 the wind-up, 1 the strike) are baked too: when one of its full-screen moves fires, it winds up and strikes with i

> /* ---------- v936 the Firstborn Titans as sculpted puppets (owner: "all of them need to move anatomically correct, they look so stiff and rigid ... i wanted these ones to be upgrades", then "build it all the sculpted puppets way") ---------- The old Titans and super bosses are jointed puppets built in code, moved joint by joint and drawn live; the Titans were one fused sculpt that could only be bent. Now each Titan's sculpt is cut into jointed sculpted pieces (tools/sculpt/pn_puppet.py with the rigs in pup_rigs.py -> docs/art/pn/p/<form>.pup): wings in three hinged spans, tails, trunks and spines as chains, legs at hip and knee, arms at shoulder and elbow with fingers and claws, jaws, ears, petals, branches, rings and orbiting platforms. Each Titan has its own motion: breathing and weight, wing strokes whose tips lag the roots, chains that follow through, legs that step, ears that flap, and every attack staged as wind-up, strike and recovery on its real full-screen moves. Drawn live in battle (like the world bosses) and on the map, where every so often it rears up and strikes on its own. The v935 frames stay as the fallback while a puppet loads. */

> /* ---------- v906 THE FIRSTBORN PANTHEON, rebuilt as the owner chose: phases 2-4 ---------- Season 41, The Firstborn Wake: the five one-form Titans (Solarion, Vespera, Nexaris, Xerathis, Thalassor) wake five days apart and stay to the season's end. From season 42, for good, they take turns in the weekly Titan Hunt (Friday 18:00 to Sunday 18:00 UTC). Seasons 42-45: one season each for Aurelion, Shivara, Quetzalcoatl and Ifryx, awake all season; on its last Saturday at 19:00 UTC, its Ascension, the live event (Ifryx's is the Judgment of the Firstborn): in front of everyone it rises in its second form at full strength (if it had fallen it returns), and for two hours every fight against it counts double; from an hour before, fleets sent at it arrive within two minutes; bring it down before the end for the Triumph. The Pantheon's page: the nine Titans and their state, the Ascension and the Hunt, your next move; the Pantheon Forge (twelve planet skins, nine Titan portraits, the five seasons' banners and frames); the Chronicle, ten chapters that open as the Titans wake. All lines and chapters are drafts. */

> /* ---------- v1009 the story, connected (owner: "is there anything else we can do to boost the depth of the story to connect with players more?", "I want everything to be connected and everything have meaning and depth", then "Build it all") ---------- THE COMMANDER'S LOG: every week of every season as it happened, the people who lived through it, the Architect records found that season, and how its finale ended. PREVIOUSLY: when a season opens, the Advisor recalls how the last one closed, held or lost, so what the server did carries forward. KEEPER ILSA VARN (Lantern Nine, on the Rim) and CAPTAIN OREN HALE (thirty years of the Concord fleet) send a transmission in weeks 3 and 6 of every season. THE ARCHITECT LOGS: one record surfaces in week 4 of every season (Archives, "The Architect Logs"); read in order they tell the truth about the Firstborn, and whose voice wrote them. THE QUESTION: the Sphinx's "What did you do with what we left you?" runs through the whole Log; every finale is part of the server's answer. */

> /* ---------- v1013 the Five Gifts: the Pentarch's Elementals are the Firstborn's own power (owner: "Are we able to lore link the pentarchs 5 elementals and to match 5 titan bosses with same elemental attributes? Like ifryx fire element, Quetzalcoatl to thunder element etc? Build it all") ---------- THE LORE: when the Architects could not hold the Pentarch with walls, five of the Firstborn each gave a part of themselves, and the five parts were set round it as the five seals of the Convergence ring. Over the ages the sealed powers woke and grew minds of their own: the Elementals. They are not the Pentarch's servants; they are its locks, and every lock remembers the hand that made it. Fire · Ignaroth (seal of the horn) <- Ifryx, the First Flame Storm · Voltaris (seal of the crescent) <- Quetzalcoatl, the Celestial Tempest (the first seal, the one that holds the others) Light · Auricor (seal of the ring) <- Aurelion, the Eternal Bastion Void · Gravemorn (seal of the orb) <- Vespera, the Veil Empress Nature · Viridrax (seal of the thorn) <- Nexaris, the Worldroot IN THE GAME: a new Archives chapter, "The Five Gifts" (an opening record and one per pair: its fragment opens when you meet either half, its interpretation when you have fought both); each Elemental's intel names its Titan; the Pantheon page shows the five pairs with what you've fought; and a commander who has fought all ten earns the title Kinbreaker. */

> /* ---------- the season films: every season arc the Ten Seals films don't cover (the Omens prologue, the Hollow Choir, the Firstborn Pantheon), told from its own record. The Architect log that opens it, the galaxy week by week with the Advisor's voiced line, the Lantern and fleet transmissions in their own voices, how it ended, and the next season. Canon only: every word is already in the game. ---------- */

## Season arc 22
```json
{
 "weeks": {
  "0": "Commander, an old Architect ring just lit up round a star. It's turning. It hasn't turned in ten thousand years.",
  "1": "Another ring is turning. The Architects' machines are waking, and what they were holding is waking with them.",
  "2": "The rings are waking in the order the Architects built them. The oldest first. Like a roll call.",
  "3": "Gold lines are joining the rings. They're making a seal, Commander. Five points.",
  "4": "Every ring that wakes dims the aperture a little. The Architects built these to hold something shut, Commander.",
  "5": "Four of the five are awake. The seal is almost whole, and it's not holding anything in. It's calling.",
  "6": "We matched the rings to the ruin ring at the Rim. The wreckage was the Architects' fleet. The Titans were their last defence.",
  "7": "The fifth ring is the oldest of all. The ruins' last log said hold the line until they wake. They're awake.",
  "8": "Five Titans, five rings, one seal. The Firstborn are awake."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Varn. The Architect ring nearest Lantern Nine turned for the first time in my life. My grandmother kept this Lantern. She said if it ever turned, to stay at my post."
   ],
   [
    "Oren Hale",
    "Hale. Five rings, five Titans. My crews call them the Firstborn. I call them the reason we're still here. Everything we fought was held back by them."
   ]
  ],
  "close": [
   "The Firstborn are awake, Commander, and they remember who they were guarding. Let's hope they decide it was us.",
   "The Firstborn are awake, and they've looked at the galaxy the seals were holding together. They don't seem to like what they see."
  ],
  "alog": [
   "The Firstborn",
   "Before the seals we made the Firstborn, the oldest Wardens, from the first light of the galaxy. They were not made to obey us. They were made to judge whether the prison was still worth keeping."
  ]
 }
}
```

## Season arc 23
```json
{
 "weeks": {
  "0": "Commander, a spire of white alloy just rose out of empty space at the Rim. Then another.",
  "1": "The spires are Aurelion's. It's building its walls round the whole galaxy.",
  "2": "The spires carry the same marks as the Lanterns, Commander. Aurelion built the wall the Leviathan broke through.",
  "3": "Half a ring of spires now. Our long-range scans bounce off them.",
  "4": "Aurelion isn't keeping us out. Every spire faces outward. It's guarding the galaxy, and we're in the way.",
  "5": "The ring is nearly closed. We're inside the Bastion, Commander.",
  "6": "The spires are humming the three notes from the Cube's lattice. Aurelion remembers the Cube.",
  "7": "Inside the Bastion the stars are steadier. Whatever Aurelion is holding back, it's still holding.",
  "8": "A column of light is standing over Aurelion. It's ready to rise."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Keeper Varn. Aurelion's spires carry the Lantern marks. My Lantern is one of its stones, Commander. I've been keeping Aurelion's door all my life."
   ],
   [
    "Oren Hale",
    "Hale. Inside the Bastion, the stars hold steady. Out past the spires they flicker. Aurelion's protecting us even while we fight it."
   ]
  ],
  "close": [
   "Aurelion stood down, Commander. Its spires are still up. Still facing outward.",
   "Aurelion rose and our fleets broke against it. The Bastion stands, and it isn't sure we belong inside it."
  ],
  "alog": [
   "The Bastion",
   "Aurelion was the wall before the wall. Every Lantern is a stone from its body. It will test you because it must know whether the ones inside the wall are worth the wall."
  ]
 }
}
```

## Season arc 24
```json
{
 "weeks": {
  "0": "Commander, something dark is drifting toward the bright light over Shivara.",
  "1": "It's an eclipse, moving one day at a time. The light round Shivara is turning red at the edges.",
  "2": "Shivara's light is the same ivory as the Sphinx's eye. The Arbiter is asking the question again, Commander.",
  "3": "Half covered. Two lights are circling Shivara now, one ivory, one crimson.",
  "4": "The crimson light is the colour Ember of Kesh burned at the end. Shivara remembers the grave.",
  "5": "The eclipse is almost full. Shivara's two faces are about to meet.",
  "6": "Ships that cross between the two lights come back changed. Their crews say they were judged, and they don't say how.",
  "7": "The ivory and the crimson are almost touching. The Arbiter is deciding which face to show us.",
  "8": "Total eclipse. The Arbiter is standing up inside it."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Varn. The eclipse over Shivara is the colour Kesh burned when it died. My grandmother called that colour grief."
   ],
   [
    "Oren Hale",
    "Hale. Ships that crossed between the lights came back quiet. One of my captains asked to be relieved. She said she'd been weighed and she wanted to do better."
   ]
  ],
  "close": [
   "Shivara judged us and let us stand, Commander. The ivory face is turned toward us now.",
   "Shivara judged us and the crimson face won. The Arbiter is still watching. It hasn't made up its mind."
  ],
  "alog": [
   "The Arbiter",
   "Shivara weighs. It was made with two faces because no judgment should be made with one. If it turns its crimson face on you, show it the other one: what you have saved, not only what you have lost."
  ]
 }
}
```

## Season arc 25
```json
{
 "weeks": {
  "0": "Commander, storm clouds are forming in open space. That shouldn't be possible.",
  "1": "The storms are spreading, and lightning is jumping between them, sector to sector.",
  "2": "The storms are running along the Wyrm's old roads. Quetzalcoatl is following the same path, Commander.",
  "3": "There's a shape in the lightning, Commander. Long. Coiled. A serpent.",
  "4": "The lightning is lighting up the old Architect conductors in the zone. It's been feeding on them for ages.",
  "5": "The serpent is wrapped round half the galaxy now.",
  "6": "The serpent's coils match the rings around the aperture. Quetzalcoatl is guarding it.",
  "7": "Every storm is flowing into one, Commander. The whole sky is holding its breath.",
  "8": "It's coiled round everything. Quetzalcoatl is ready to fall."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Keeper Varn. Lightning walked along the Lantern line tonight, one to the next, all the way round the Rim. Like it was checking each light was still on."
   ],
   [
    "Oren Hale",
    "Hale. My engineers want to charge the old conductors. They say it's how the Architects talked to Quetzalcoatl. I say do it."
   ]
  ],
  "close": [
   "The storm passed, Commander. Quetzalcoatl coiled back round the aperture and went still. Guarding it again.",
   "Quetzalcoatl's storm swept the galaxy and left us scattered. The serpent is still coiled out there, still guarding, still angry."
  ],
  "alog": [
   "The Storm",
   "Quetzalcoatl was set to coil round the aperture and strike anything that came through. If it is striking at you, it believes you are coming through. Show it which side you are on."
  ]
 }
}
```

## Season arc 26
```json
{
 "weeks": {
  "0": "Commander, embers are rising out of empty space. The First Flame is close.",
  "1": "A ring of fire has formed at the Rim, and it's moving inward.",
  "2": "The embers are the same gold as the Architects' rings. The First Flame lit them all.",
  "3": "The ring is halfway to the Core. Every world it passes is burning a little hotter.",
  "4": "Ifryx is drawing light from the other Titans' seasons. Every one we fought is feeding it.",
  "5": "The sky is turning red, Commander. Ifryx is choosing its face.",
  "6": "The ring of fire is sorting the worlds as it passes, Commander. Some it warms. Some it scorches.",
  "7": "The First Flame is asking the Sphinx's question. What did you do with what we left you? This time we answer with everything.",
  "8": "The ring has closed round the Core. This is the judgment of the Firstborn."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Varn. The ring of fire passed over Lantern Nine and the flame inside leaned toward it. Like greeting an old friend."
   ],
   [
    "Oren Hale",
    "Hale. Every crew I've ever lost, I've been thinking about them this week. Funny how fire does that. Let's make them proud, Commander."
   ]
  ],
  "close": [
   "The First Flame has judged us, Commander, and the galaxy is still here. Whatever comes next, we earned the chance to meet it.",
   "The First Flame judged us harshly, and we're still here anyway. We'll keep answering the question until our answer is good enough."
  ],
  "alog": [
   "The First Flame",
   "Ifryx lit the first Lantern and every star we sealed. It will ask our question one last time: what did you do with what we left you? I was left behind to hear your answer. I hope you let me give it."
  ]
 }
}
```
