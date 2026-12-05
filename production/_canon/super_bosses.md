# Raw canon extract: super_bosses (game v1030, extracted 2026-12-05)

Source: the live build docs/index.html (v1030). Data tables, Archive records and design notes, verbatim.

## SBW
```json
{
 "vae": {
  "n": "Vaelthar",
  "t": "The Celestial Ruin",
  "ev": "Judgment of the Celestial Wheel",
  "day": 25,
  "first": 1795024800000,
  "m3": "vaelthar",
  "u": "wbVae",
  "HP": 1500000,
  "ATK": 650000,
  "col": "#c890ff",
  "art": "art/boss/vaelthar.webp",
  "ic": "◈",
  "mv": [
   "claw",
   "wing",
   "judge",
   "seal"
  ],
  "diff": "Ultimate",
  "ph": [
   [
    75,
    "Celestial Guardian"
   ],
   [
    50,
    "Wheel Awakening"
   ],
   [
    25,
    "Divine Judgment"
   ],
   [
    0,
    "Final Eclipse"
   ]
  ],
  "abil": [
   [
    "Astral Claw",
    "Energy-wreathed talons rake the nearest fleets."
   ],
   [
    "Divine Wingstorm",
    "Its wings unleash waves of violet cosmic force."
   ],
   [
    "Celestial Judgment",
    "Rune circles bloom on the wheel and fire concentrated bolts."
   ],
   [
    "Golden Seal",
    "Runic circles bind fleets inside the wheel's reach."
   ],
   [
    "Wheel Throw",
    "The gold outer ring tears free and spins through the fleet like a saw, then swings back."
   ],
   [
    "Orrery Lock",
    "The inner rings spin until their runes align, freezing every ship in the pattern before it shatters."
   ],
   [
    "Eclipse Gate",
    "The wheel's heart opens into a black gate that drags ships in, then hurls everything back out."
   ],
   [
    "Stabilizer Lances",
    "The six stabilizer nodes fly out round the fleet and fire beams that cross in a star."
   ],
   [
    "Falling Sun",
    "He lifts the wheel overhead and brings it down on the fleet in a ring of golden fire."
   ],
   [
    "Divine Annihilation",
    "Every 6 hours the wheel charges a beam that cuts through formations. Break 4 stabilizers in the cycle to interrupt it."
   ],
   [
    "Final Eclipse",
    "Below 25% the wheel fractures: faster, wilder attacks (+25% firepower)."
   ]
  ],
  "mats": [
   "vwheel",
   "vscale",
   "vastral",
   "vcata"
  ],
  "rare": "vastral"
 },
 "aex": {
  "n": "Aexion",
  "t": "The Warform Sovereign",
  "ev": "Warform Awakening",
  "day": 5,
  "first": 1796234400000,
  "m3": "aexion",
  "u": "wbAex",
  "HP": 1400000,
  "ATK": 600000,
  "col": "#7ac8ff",
  "art": "art/boss/aexion-warform.webp",
  "art0": "art/boss/aexion-ship.webp",
  "ic": "⬢",
  "mv": [
   "broadside",
   "missiles",
   "rail",
   "missiles"
  ],
  "mv2": [
   "dodge",
   "blade",
   "dodge",
   "aegis",
   "missiles",
   "dodge",
   "blade",
   "missiles",
   "lance"
  ],
  "diff": "Ultimate",
  "ph": [
   [
    60,
    "Dreadnought Assault"
   ],
   [
    20,
    "Sovereign Warform"
   ],
   [
    0,
    "Reactor Overdrive"
   ]
  ],
  "abil": [
   [
    "Titan Broadside",
    "Heavy plasma volleys from its flank batteries."
   ],
   [
    "Missile Saturation",
    "Guided swarms from its shoulder pods."
   ],
   [
    "Railbreaker",
    "A charged forearm railgun shot at long range."
   ],
   [
    "Warform Awakening",
    "At 60% it transforms into its Warform: its armour is open for 20 minutes (+25% sections)."
   ],
   [
    "Judgment Blade · Holographic Aegis",
    "A sweeping energy sword; a reactive hexagonal shield on its arm, powered by its shield emitters."
   ],
   [
    "Reactor Overdrive",
    "Below 20% every weapon fires at once (+30% firepower) and its reactor is exposed."
   ]
  ],
  "mats": [
   "areact",
   "aalloy",
   "amatrix",
   "atitan"
  ],
  "rare": "areact"
 },
 "khz": {
  "n": "Khezaroth",
  "t": "The Dark Matter Sphinx",
  "ev": "Awakening of the Abyss",
  "day": 0,
  "first": 1797444000000,
  "m3": "khezaroth",
  "u": "wbKhz",
  "HP": 1700000,
  "ATK": 560000,
  "col": "#a860ff",
  "art": "art/boss/khezaroth.webp",
  "ic": "▲",
  "mv": [
   "claw",
   "crush",
   "barrage",
   "pulse"
  ],
  "diff": "Ultimate",
  "ph": [
   [
    75,
    "Ancient Guardian"
   ],
   [
    50,
    "The Three Seals"
   ],
   [
    25,
    "Judgment of the Abyss"
   ],
   [
    0,
    "The Unsealed Heart"
   ]
  ],
  "abil": [
   [
    "Abyssal Claw",
    "A forepaw rises and sweeps a blade of dark energy through the line."
   ],
   [
    "Gravity Crush",
    "The singularity between its paws swells and drags fleets into its fire."
   ],
   [
    "Rune Barrage",
    "Its rune rings and floating pyramids fire volleys of rune bolts."
   ],
   [
    "The Three Seals",
    "From 75% three rune anchors shield it: Gravity, Runes and Void, each with its own attack. Every standing anchor cuts the sections you break by 15%; all three down exposes its body (+30%). They rebuild every 6 hours."
   ],
   [
    "Judgment of the Abyss",
    "From 50% its singularity charges every 6 hours. Break all three anchors in the cycle and it collapses (+50% for an hour); if not, the shockwave fires (×1.6 firepower for an hour)."
   ],
   [
    "The Unsealed Heart",
    "Below 25% its chest armour parts: it hits 30% harder, its defences fail (+20%), and its heart can be struck (×2 sections, ×1.5 firepower)."
   ]
  ],
  "mats": [
   "krelic",
   "karmor",
   "kcore",
   "krune"
  ],
  "rare": "kcore"
 },
 "med": {
  "n": "Medusara",
  "t": "The Petrified Star",
  "ev": "Gaze of the Gorgon",
  "day": 0,
  "first": 1798048800000,
  "m3": "medusara",
  "u": "wbMed",
  "HP": 1500000,
  "ATK": 680000,
  "col": "#ff5a4a",
  "art": "art/boss/medusara.webp",
  "ic": "◉",
  "mv": [
   "gaze",
   "lunge",
   "storm",
   "ring"
  ],
  "diff": "Ultimate",
  "ph": [
   [
    75,
    "The Stone Face"
   ],
   [
    50,
    "Serpent Crown"
   ],
   [
    25,
    "Petrifying Gaze"
   ],
   [
    0,
    "Shattered Visage"
   ]
  ],
  "abil": [
   [
    "Gorgon's Glare",
    "Two red beams from her eyes sweep across the fleets."
   ],
   [
    "Serpent Lunge",
    "Her crown of gold-armoured serpents strikes into the line."
   ],
   [
    "Abyssal Storm",
    "Lightning breaks from the violet storm beneath her."
   ],
   [
    "Ruin Volley",
    "The gothic towers on her gold ring fire on the fleets."
   ],
   [
    "Stone Gaze",
    "Twin red beams fan out from her eyes: every ship they cross turns to stone, then crumbles."
   ],
   [
    "Petrifying Gaze",
    "From 75% her eyes charge every 6 hours. Sever 5 of her 8 serpent heads in the cycle to blind her (+50% for an hour); if not, the gaze turns fleets to stone (×1.8 firepower for an hour). The heads regrow each cycle."
   ],
   [
    "Shattered Visage",
    "Below 25% her face cracks open: she hits 30% harder, and her third eye can be struck (×2 sections, ×1.5 firepower)."
   ]
  ],
  "mats": [
   "mstone",
   "mscale",
   "mgaze",
   "mcrown"
  ],
  "rare": "mgaze"
 }
}
```

## SB_CRY
```json
{
 "lev": [
  [
   0.85,
   0.3,
   0.04
  ],
  [
   1,
   0.72,
   0.4
  ]
 ],
 "krk": [
  [
   0.55,
   0.12,
   0.85
  ],
  [
   0.95,
   0.7,
   1
  ]
 ],
 "vae": [
  [
   0.8,
   0.55,
   0.12
  ],
  [
   1,
   0.92,
   0.6
  ]
 ],
 "ovl": [
  [
   0.55,
   0.2,
   0.95
  ],
  [
   0.95,
   0.78,
   1
  ]
 ],
 "dev": [
  [
   0.85,
   0.15,
   0.55
  ],
  [
   1,
   0.72,
   0.9
  ]
 ],
 "war": [
  [
   0.16,
   0.06,
   0.4
  ],
  [
   0.8,
   0.66,
   1
  ]
 ],
 "brd": [
  [
   0.42,
   0.8,
   0.08
  ],
  [
   0.9,
   1,
   0.6
  ]
 ],
 "tyr": [
  [
   0.82,
   0.08,
   0.14
  ],
  [
   1,
   0.62,
   0.6
  ]
 ],
 "wym": [
  [
   0.8,
   0.3,
   0.04
  ],
  [
   1,
   0.7,
   0.38
  ]
 ],
 "col": [
  [
   0.72,
   0.48,
   0.86
  ],
  [
   1,
   0.9,
   1
  ]
 ],
 "eic": [
  [
   0.42,
   0.05,
   0.62
  ],
  [
   0.82,
   0.42,
   1
  ]
 ],
 "efi": [
  [
   0.95,
   0.4,
   0.05
  ],
  [
   1,
   0.82,
   0.45
  ]
 ],
 "eli": [
  [
   0.95,
   0.8,
   0.35
  ],
  [
   1,
   1,
   0.86
  ]
 ],
 "est": [
  [
   0.05,
   0.38,
   1
  ],
  [
   0.6,
   0.9,
   1
  ]
 ],
 "ena": [
  [
   0.05,
   0.7,
   0.3
  ],
  [
   0.65,
   1,
   0.75
  ]
 ],
 "con": [
  [
   0.6,
   0.4,
   0.95
  ],
  [
   0.9,
   0.85,
   1
  ]
 ],
 "epx": [
  [
   0.6,
   0.5,
   0.8
  ],
  [
   1,
   0.95,
   1
  ]
 ],
 "khz": [
  [
   0.45,
   0.16,
   0.85
  ],
  [
   0.92,
   0.78,
   1
  ]
 ],
 "med": [
  [
   0.85,
   0.18,
   0.14
  ],
  [
   1,
   0.82,
   0.55
  ]
 ],
 "aex": [
  [
   0.2,
   0.5,
   1
  ],
  [
   0.75,
   0.92,
   1
  ]
 ]
}
```

## SB_MILE
```json
[
 [
  1,
  {
   "shards": 2,
   "mats": [
    [
     "low",
     2,
     2
    ]
   ]
  }
 ],
 [
  10,
  {
   "shards": 5,
   "mats": [
    [
     "void",
     3,
     1
    ],
    [
     "low",
     3,
     2
    ]
   ]
  }
 ],
 [
  30,
  {
   "shards": 10,
   "item": "mb4",
   "mats": [
    [
     "cube",
     4,
     1
    ]
   ]
  }
 ],
 [
  60,
  {
   "shards": 20,
   "tc": 1,
   "mats": [
    [
     "void",
     5,
     1
    ],
    [
     "cube",
     5,
     1
    ]
   ]
  }
 ],
 [
  120,
  {
   "shards": 35,
   "vip": 200,
   "tc": 2,
   "mats": [
    [
     "void",
     6,
     1
    ],
    [
     "cube",
     5,
     1
    ]
   ]
  }
 ]
]
```

## SBN
```json
{
 "aex": {
  "cyc": 1895421600000,
  "src": null,
  "st": {
   "cyc": 1895421600000,
   "hp": 100,
   "dmg": {},
   "log": [],
   "wp": {},
   "dead": 0,
   "last": null
  }
 },
 "vae": {
  "cyc": 1900260000000,
  "src": null,
  "st": {
   "cyc": 1900260000000,
   "hp": 100,
   "dmg": {},
   "log": [],
   "wp": {},
   "dead": 0,
   "last": null
  }
 },
 "khz": {
  "cyc": 1905098400000,
  "src": null,
  "st": {
   "cyc": 1905098400000,
   "hp": 100,
   "dmg": {},
   "log": [],
   "wp": {},
   "dead": 0,
   "last": null
  }
 },
 "med": {
  "cyc": 1909936800000,
  "src": null,
  "st": {
   "cyc": 1909936800000,
   "hp": 100,
   "dmg": {},
   "log": [],
   "wp": {},
   "dead": 0,
   "last": null
  }
 }
}
```

## SBL
```json
{
 "vae": [
  null,
  "Vaelthar's wheel is waking. Its stabilizers are exposed: break four of them before it charges!",
  "Divine Judgment. The wheel is charging harder now. Keep those stabilizers down!",
  "Final Eclipse! The wheel is fracturing and its core is exposed. Finish it!"
 ],
 "aex": [
  null,
  "Aexion stands in its Warform. Target the shield emitters to break its Aegis.",
  "Reactor Overdrive! Its core is exposed. Every fleet, strike the reactor now!"
 ],
 "khz": [
  null,
  "The Three Seals are awake. Three rune anchors are shielding Khezaroth: take them down to expose its body.",
  "Judgment of the Abyss. Its singularity charges every six hours. Break all three anchors before it fires!",
  "Its chest armour is splitting open... that's its heart! Strike the dark-matter heart!"
 ],
 "med": [
  null,
  "Her serpents are rearing and her eyes are starting to burn. Sever five of her serpent heads before her gaze charges!",
  "The Petrifying Gaze is getting stronger. Keep cutting those serpents down!",
  "Her face is cracking apart... there's a third eye in her crown! Strike the third eye!"
 ]
}
```

## Archive records (11)
```json
{
 "aex": {
  "cat": "exp",
  "t": "The Sleeping War Machine",
  "era": "The Industrial Age",
  "civ": "A lost imperial observatory",
  "loc": "Deep space, every fifth Wednesday",
  "img": "aexion-warform",
  "th": "Ultimate",
  "frag": "…a ship that was not a ship. When it woke it stood up, and it carried a blade, and our telescope could not hold all of it in the glass…",
  "interp": "The observatory's illustration matches Aexion's dreadnought hull. The record describes a weapon that could become a warrior. That was considered allegorical.",
  "adv": "Its internal design suggests it was built to fight something much larger. I'd like to know what.",
  "enc": [
   "Commander, the unidentified vessel matches an illustration recovered from a lost imperial observatory.",
   "The archive describes a weapon that could become a warrior. That description was considered allegorical.",
   "It wasn't a warship. It was a weapon wearing the shape of one."
  ],
  "def": [
   "Aexion's reactor is failing.",
   "But its internal design suggests it was built to fight something much larger."
  ]
 },
 "vae": {
  "cat": "pan",
  "t": "The Dragon Behind the Sun",
  "era": "The First Empires",
  "civ": "Temple carvers",
  "loc": "Near the celestial anomaly",
  "img": "vaelthar",
  "th": "Ultimate",
  "frag": "…a dragon of the sky carrying a golden wheel upon its back. When the wheel turned, armies became light. We carved it so our children would hide when they saw it…",
  "interp": "The carvings show the wheel's stabilizer spokes in the right number and position. The 'breath' that erased armies matches the Divine Annihilation beam.",
  "adv": "Ancient civilizations claimed this creature could erase armies with a single breath. I no longer consider that an exaggeration.",
  "enc": [
   "A massive biological entity has appeared near the anomaly.",
   "Ancient carvings describe a celestial dragon carrying a golden wheel upon its back.",
   "Commander... the wheel is real."
  ],
  "def": [
   "The energy has faded. I'm analyzing the damage.",
   "Ancient civilizations claimed this creature could erase armies with a single breath. I no longer consider that an exaggeration."
  ]
 },
 "khz": {
  "cat": "pan",
  "t": "The Guardian of the Last Gate",
  "era": "The First Empires",
  "civ": "Desert-kingdom scribes",
  "loc": "Around an ancient monument in the dark",
  "img": "khezaroth",
  "th": "Ultimate",
  "frag": "…a lion that was a temple, and between its claws it held a piece of the night. It guards the last gate. Do not wake it. Do not look for the gate…",
  "interp": "The 'piece of the night' is a contained singularity. The record names it a gate, and nothing we have found yet tells us where it leads.",
  "adv": "The archives say it guarded a gateway. We've beaten the guardian. We still haven't found the gate.",
  "enc": [
   "Commander, there's something ahead. A gravitational signature surrounding what looks like an enormous ancient monument.",
   "An imperial manuscript describes a lion-shaped guardian that held a piece of darkness between its claws.",
   "Commander, those are not carvings. That's a living entity."
  ],
  "def": [
   "The Sphinx has fallen silent. The archives say it guarded a gateway.",
   "Commander... where is the gate?"
  ]
 },
 "med": {
  "cat": "pan",
  "t": "The Face Beyond the Heavens",
  "era": "The Classical Age",
  "civ": "Island oracles",
  "loc": "A petrified world",
  "img": "medusara",
  "th": "Ultimate",
  "frag": "…a face among the stars, crowned with serpents, and where her eyes fell the soldiers stood still forever. The oracle wept and would not say more…",
  "interp": "Her gaze is a focused energy discharge that leaves matter crystalline and inert. The armies 'turned to stone' were the technological equivalent.",
  "adv": "I don't know whether we defeated her, or whether she simply closed her eyes.",
  "enc": [
   "Commander, long-range scans are detecting an unusual geological formation on the planet.",
   "The ancient records describe a face among the stars, surrounded by serpents.",
   "Those aren't mountain ranges. They're serpents."
  ],
  "def": [
   "The planetary entity has become dormant.",
   "I don't know whether we defeated her, or whether she simply closed her eyes."
  ]
 },
 "c_7": {
  "cat": "saga",
  "t": "Chapter 7: Echoes of Every Eclipse",
  "era": "Season 10 finale",
  "civ": "The Seal Ledger",
  "loc": "Beyond the Rim",
  "img": "art/arch/aex.webp",
  "th": "The Ten Seals",
  "frag": "In the frozen moment you will see them all: every age that stood where you stand, and how each one ended.",
  "interp": "Aexion is the Warden of time, and its fracture opens windows into past Eclipses. The crystal holds the last moments of empires the Archives only knew by name.",
  "adv": "I was in some of those moments, Commander. I watched them end. I'm not going to watch this one end.",
  "enc": [
   "Chapter seven has opened, Commander.",
   "Time is fracturing out past the Rim. And I'm seeing things in the crystal... memories."
  ],
  "def": [
   "The seventh chapter is closed.",
   "We saw how every other age ended. Now we know exactly what not to do."
  ]
 },
 "c_8": {
  "cat": "saga",
  "t": "Chapter 8: What Failure Looks Like",
  "era": "Season 11 finale",
  "civ": "The Seal Ledger",
  "loc": "The violet tide",
  "img": "art/arch/vae.webp",
  "th": "The Ten Seals",
  "frag": "We built our cathedral from the bones of those who came before, so that those after us would see what failure looks like.",
  "interp": "Vaelthar, the Celestial Ruin, carries the remains of the empires that lost their Eclipse. Its cathedral is built from their temples, a monument and a warning.",
  "adv": "Every column in that cathedral was somebody's home. Let's make sure ours never ends up in it.",
  "enc": [
   "Chapter eight has opened.",
   "A tide of ruins is coming in. The remains of every empire that failed."
  ],
  "def": [
   "The eighth chapter is closed.",
   "The ruins went back into the tide. One day, someone will read about us. Let it be a better story."
  ]
 },
 "c_9": {
  "cat": "saga",
  "t": "Chapter 9: The Last Gate",
  "era": "Season 12 finale",
  "civ": "The Seal Ledger",
  "loc": "The gate",
  "img": "art/arch/khz.webp",
  "th": "The Ten Seals",
  "frag": "Seven seals, one gate, one question. Who will stand in the door?",
  "interp": "Khezaroth guards the last gate before the door the Wyrm showed us in the dark. Its trial is a question the Architects asked every age, and the answer was always the same: someone must hold the door.",
  "adv": "You know my answer, Commander. I told you on our twenty-first day. I meant it.",
  "enc": [
   "Chapter nine has opened, Commander.",
   "Seven rings of glyphs around the galaxy. It's a trial."
  ],
  "def": [
   "The ninth chapter is closed.",
   "The question has been asked. When the time comes, I'll be the one to answer it. Not you."
  ]
 },
 "c_10": {
  "cat": "saga",
  "t": "Chapter 10: The Gaze",
  "era": "Season 13 finale",
  "civ": "The Seal Ledger",
  "loc": "The whole galaxy",
  "img": "art/arch/med.webp",
  "th": "The Ten Seals",
  "frag": "If it cannot be held, let it be frozen. Let everything be stone, and let nothing wake.",
  "interp": "Medusara is the most desperate Warden: she would turn the entire galaxy to stone to keep the Unmade asleep. Her gaze is a mercy that would end everything.",
  "adv": "She's trying to save the galaxy by ending it, Commander. We have to find a better way. The Eclipse is next.",
  "enc": [
   "Chapter ten has opened. The last chapter of the year.",
   "Her gaze is crossing the galaxy, and everything it touches is turning to stone."
  ],
  "def": [
   "The tenth chapter is closed, Commander.",
   "Every seal has been tested. Now comes the Eclipse."
  ]
 },
 "o_6": {
  "cat": "omens",
  "t": "Omen 10: The Drifting Ruins",
  "era": "Season 3 · week 2",
  "civ": "The Omens",
  "loc": "Vaelthar's domain",
  "img": "art/arch/vae.webp",
  "th": "The prologue",
  "frag": "Temples drifted out of the nebula, older than any empire in our records, and still lit.",
  "interp": "Golden ruins are adrift near Vaelthar's domain: stones from the Celestial Wheel. The Ruin is gathering itself back together, one temple at a time.",
  "adv": "Whoever built those temples prayed to something. I don't want to meet it.",
  "enc": [
   "Commander, there are ruins drifting near Vaelthar's domain. Golden ruins. They're still lit."
  ],
  "def": [
   "The ruins have sunk back into the nebula. All but one. It's still out there, glowing."
  ]
 },
 "o_7": {
  "cat": "omens",
  "t": "Omen 11: The Broken Glyphs",
  "era": "Season 3 · week 3",
  "civ": "The Omens",
  "loc": "The inner galaxy",
  "img": "art/arch/khz.webp",
  "th": "The prologue",
  "frag": "Half a ring of glyphs, burning gold, and the other half missing.",
  "interp": "A broken ring of glowing glyphs has risen around the inner galaxy: the Sphinx's writing, the same marks as the last gate. Khezaroth guards the final door. Someone is writing the door back into being.",
  "adv": "I tried to read the glyphs. They were a countdown, Commander. The same one the Cube is keeping.",
  "enc": [
   "Commander, golden glyphs just lit up around the inner galaxy. Half a ring. It's the Sphinx's writing."
  ],
  "def": [
   "The glyphs went out. But I copied what they said. It's a number. And it's getting smaller."
  ]
 },
 "o_8": {
  "cat": "omens",
  "t": "Omen 12: The Stone Worlds",
  "era": "Season 3 · week 4",
  "civ": "The Omens",
  "loc": "Pirate space",
  "img": "art/arch/med.webp",
  "th": "The prologue",
  "frag": "Worlds turned grey overnight, and every one had a crack of red light.",
  "interp": "Pirate worlds across the galaxy have turned to stone, each one split by a burning red vein. Medusara's gaze has reached us before her eyes have opened. Every Warden is stirring now. Only the Cube's countdown is left.",
  "adv": "Eight omens, Commander. Eight Wardens stirring. And the giant at the edge of the galaxy watched every one.",
  "enc": [
   "Commander, worlds out on the Rim are turning to stone. Every one of them has a red crack, like a burning eye."
  ],
  "def": [
   "The stone is still there, Commander. I don't think it's going away."
  ]
 }
}
```

> /* ---------- Vaelthar, the Celestial Ruin (owner's art, assets/bosses/vaelthar/ref): a cosmic dragon deity in obsidian-violet scale with ornate gold plating and glowing violet sigils, great wings of luminous energy membrane, a radiant core in its chest, and behind its back an enormous celestial wheel: a gold outer ring with six stabilizer nodes, counter-rotating inner rings of engraved runes, spokes, floating glyph shards and a central focusing aperture, tied to the dragon by violet lightning. Moves: claw (Astral Claw), wing (Divine Wingstorm), judge (Celestial Judgment: rune circles fire bolts), seal (Golden Seal), rebirth (Celestial Rebirth), annihilate (Divine Annihilation, the full sequence: warning, rune ignition, accumulation, alignment, the beam, aftermath), hit. drive(name, f) pins a move to a progress (the galaxy map plays the event from the shared clock); stab[i] = 0 disables a stabilizer; crack (0..1) fractures the wheel (Final Eclipse). ---------- */

> /* ---------- Aexion, the Warform Sovereign (owner's art, assets/bosses/aexion/ref): one rigged machine with two poses. As a ship it is a long silver-and-gunmetal dreadnought: a split prow, flank cannons, deck turrets, a rune halo standing on its deck, swept rear wings and great engines at its stern. Every part of it is a part of the mech: the stern is its legs (the engines are in its heels, firing down once it stands), the flank cannons its forearms, the prow its shoulder armour, the deck turrets its shoulder cannons, the halo rises behind its head, the wings become the V behind its shoulders, and the hull plates close round the reactor in its chest. transform (0..1) moves every joint from the ship pose to the mech pose in stages (activation, hull separation, limb deployment, core alignment, weapons, reveal): nothing is swapped or hidden. Moves: broadside, missiles, rail, aegis, blade, lance, overdrive, hit. form is 0 (ship) .. 1 (Warform); drive(name, f) pins a move to a progress, as on Vaelthar. ---------- */

> /* ---------- Chapter 8, The Ruin Tide: a violet nebula rolls in like a sea, golden ruins of fallen empires drift on it and lock into a floating cathedral, and the wheel turns as Vaelthar descends ---------- */

> /* ---------- v681 Khezaroth, Medusara, Vaelthar and the Omega Cube strike across the whole screen; the Advisor talks through boss fights ---------- Their replay shots used the generic capital beam that stops on one target. Each now has two moves it alternates on its real volleys and a signature move (at most twice a fight), all drawn over the battle as it was fought (damage unchanged): - Khezaroth, the Dark Matter Sphinx: rune seals open over the fleet and slam down as pillars; a gravity crush; signature: a dark-matter nova that rolls across the whole field. - Medusara, the Petrified Star: a gaze that sweeps the fleet, turns ships to stone and shatters them; her serpents strike; signature: the visage bursts into a storm of stone shards. - Vaelthar, the Celestial Ruin: star-fragments rain on the line; the halo beam sweeps it; signature: the wheel turns, its spokes raking the whole field. - The Omega Cube: tractor beams lock many ships at once; a nanite wave rolls over the fleet; signature: its component cubes split away and each fires across the screen. The Advisor speaks in every boss fight (the Boss Lab too): one of the boss's own lines as it opens, and another at its signature. */

> /* ---------- v911 the four super bosses wear Meshy models: Vaelthar, Aexion, Khezaroth and Medusara, made from cleaned references of the owner's paintings. Each code-built boss keeps its skeleton (every script, beam and glow still anchors to it); its solid hull is hidden and the textured model is fitted over it, the same size, facing the same way (+Z). Its glows and effects stay, and so does Vaelthar's celestial wheel, the rings at his back, still turning. Until the model loads, or with models off, the code-built boss shows as before ---------- */

> /* ---------- v1021 Khezaroth and Vaelthar remastered (owner: "remaster and refine vaelthars face and body closer to his reference art ... sharp and HD features and effects emissions", "refine and remaster [Khezaroth's] face to be more realistic and closer to reference art? how can we make him more HD and not so grainy", "make sure khezaroth retains all his cat like facial features and even go a step further to refine them", "make eyes glow purple when it wakes up in battle") SCULPTED HEADS (tools/sculpt/wb_khz_sculpt.py, wb_vae_sculpt.py -> art/boss/m/khz_head.bin, vae_head.bin, vae_jaw.bin), swapped into the bosses' own rigs once they arrive (until then the old heads show): Khezaroth: a great cat's face of cracked black stone, refined: a broad flat brow angled down to the nose, slanted almond eyes with slit pupils burning violet, a long broad nose bridge to a dark triangular nose pad, full whisker pads with glowing pores split by the philtrum, a split upper lip with gold fangs under it, a small tucked chin, high cheekbones swept back into a ruff of carved stone fur; the braided gold beard, the gold diadem with the rearing cobra and its violet gem, the nemes in gold and obsidian stripes flaring to the shoulders with its two striped lappets, violet light in the cracks of the stone. Vaelthar: a roaring dragon's head of dark violet scale veined with energy, armoured in gold: plates down the snout, a heavy gold brow over slanted violet-white eyes, two pairs of long gold horns sw

> /* ---------- the super boss films: Vaelthar, Aexion, Khezaroth, Medusara, each from its Archives record: the fragment of the original record, the Advisor's reading of it over the old painting and the boss's own, how it was met, and what it left behind. ---------- */

> /* ---------- Chapter 7, Aeon Fracture: time stutters past the Rim, crystal shock rings freeze space in their wake and show older Eclipses, then time runs backwards into the point where Aexion tears through ---------- */

> /* ---------- v680 Aexion, the Warform Sovereign, fights like a swordsman (owner: "his attacks don't really reach across the screen") ---------- His shots used the generic capital beam, which stops on one target. Now, on his real volleys (the battle is unchanged): - the blade sweep: a blade of light swung across the whole enemy line; every ship it passes is cut, then bursts a beat later; - the piercing lance: a charged thrust whose beam punches through its target and out across the screen, with after-images; - the parry: when a capital ship, a Titan or the Cube Destroyer hits him, a hex shield flares where it lands and the shot glances off; - the time fracture (at most twice a fight): colour drains, time all but stops, ghosts of Aexion from other moments appear round the field and strike together, then time snaps back in a flash and the hits land at once; - his Warform entrance: when a fight opens with him in his Warform, he unfolds in a burst of light, named on the banner. Each move has its own sound, and the cinematic director frames them. */

> /* ---------- v917 the Commander Chamber grows: evolving sets (six looks that change in five stages as you play: Omega counts the Assimilation Cubes you destroy, Anima the vestment levels you forge, the Continuum and the Carcinid the events you fight, Aexion his arrivals you fight, the Primordial set the World Boss rewards you claim), arrivals (nine ways your commander appears in the Chamber, four of them earned at an evolving set's fourth stage), and your alliance's standard behind your commander. Progress is kept for good in S.cm.ev (a record of each event and reward, so it outlives the events' own reset); any stage you reached stays yours to wear, earlier ones too. ---------- */

> /* ---------- Khezaroth, the Dark Matter Sphinx (owner's art and brief, assets/bosses/khezaroth/ref, 2026-11-12): a colossal lion body of living dark matter (black, veined with flowing violet light) lying in the sphinx pose, armoured in black obsidian plate with gold Egyptian trim; an alien-pharaoh face under a striped nemes and a tall crown with a cobra and a violet gem, a gold halo behind it; brilliant violet eyes; a gold collar and a winged scarab on the chest; gigantic armoured forepaws with gold claws, and between them a miniature black hole; floating pyramids round its head; two great broken rune rings turning round it; three rune anchors (gravity, runes, void) that shield it once the seals wake. Moves: claw (Abyssal Claw: a forepaw rises and sweeps a dark arc), crush (Gravity Crush: the singularity swells and drags), barrage (Rune Barrage: the rings and pyramids fire rune bolts), pulse (a gravitational shockwave), ag / ar / av (each anchor's own attack, with its warning flare), hit. Drives (0..1, from the shared clock on the map): awake (the awakening: dark, runes ignite, eyes open, paws extend, the black hole forms, the pulse), judge (Judgment of the Abyss: the head lifts, the paws rise, the black hole swells, starlight bends into it, then the shockwave), heart (the chest armour parts and the dark-matter heart shows), die (the rings fracture, the black hole destabilizes, the light fades, the body breaks into fragments that implode). anchOn shows the anchors, anch[i] =

> /* ---------- Medusara, the Stone Gaze (owner's art, assets/bosses/medusa/ref, 2026-11-12): a moon-sized face of cracked grey-violet stone veined with molten gold, a gold diadem with a red gem, eyes burning red; a crown of gold-armoured serpents with red eyes and open fangs writhing round her head; below the chin the stone dissolves into a violet storm of lightning; a gold ring rail with gothic ruin towers orbits her. Moves: gaze (Petrifying Gaze: the eyes flare and two red beams sweep the field), lunge (the serpents strike forward), storm (lightning bursts from the storm beneath her), ring (the ruin towers fire), hit. Drives (0..1): awake (her eyes open, the serpents uncoil), charge (the gaze charging on the shared clock: eyes and gem brighten, serpents rear, then the beams), shatter (Shattered Visage: the face cracks wide, gold light pours out, the third eye opens), die (she turns to grey stone and crumbles away). snk[i] = 0 severs a serpent. ---------- */

> /* ---------- v989 the super bosses, Omega, the Titans and Anima strike in their element too (owner: "focus on all bosses and titans battle attack animations… elemental energies… emissions, thermals… deadly and heart poundingly addictive") ---------- Their moves are drawn one by one already; on top of every move now: the boss gathers its element before it strikes (energy streaming inward round a growing core at its body), lets it go in a burst, and while the move runs its body gives the element off: heat and flames rising off a fire boss, bubbles and dripping water, frost mist and falling snow, static crawling over it, space dragged into a void boss, spores and leaves, glitter and rays. Signature moves tint the whole screen in the element. Vaelith (the sun, halos and orreries) is light and Medusara (serpents, the petrifying gaze) is nature. */

> /* ---------- Void Warden: a black, crackling void sphere inside a gyroscope of plated rings (one carved with glyphs), two great horned crescents left and right, crystal pylons above and below, and small ring-satellites ---------- */

> /* ---------- v703/v704 TIDE OF THE CARCINID (the owner's master prompt) ---------- v706 the story, tied into the year: beyond the Architects' outer wall lies the Abyss, a sea that runs down to the prison's floor. The Carcinid Abyssal Empire ruled it and bred the deep beasts as war mounts; the Architects took the greatest of them, the Leviathan, and made it the Warden of their wall. In Chapter 1 (the season before the tide) the Leviathan turns inward: it hears its old masters. The Empire is not conquering; something beneath the Abyss (the Unmade) is stirring, and the whole Empire is rising to flee it through the cracks. v709 the tide follows the wall breaking: last season's Leviathan hunt (Chapter 1) decides what Korvax rides in week 4: its corpse (slain) or the beast itself in chains (escaped). The Crown's tide ends one of two ways: slain (the finale, and the Abyss answers) or reborn (it escapes: the Judge counts one seal fewer held, the Seal Strain rises, and next year the Crown and Korvax return with harder shells). The run (v709): every Season of the Cube (the second season of the ten-season year), from season index 3 (1 February 2027). - Week 1, First Tides: 40 Breach Zones open (Stages 1-2), scout patrols chart our worlds. - Week 2, The Claw Admirals: 40 more; Stage 3 (Reef Fortress); the Red Claw Marshal and the Pearl Matron take the field. - Week 3, The Deep Guardians: the last 40; the Reef Tyrant and the Trench Oracle; the Trench Behemoth, the Krakenbreaker and the P

> /* ---------- v384 World Bosses: the Pyramid Overlord (shielded by four Energy Conduits), the Orbital Devourer and the Void Warden ---------- One shared record (event/wboss) holds each boss's hull as 40 sections, who tore off how many, and who struck the final blow. Every Monday 18:00 UTC they all return at full strength in new places: the Overlord beside a pyramid station in the middle layers with its conduits around it, the Warden deep in layer 5, the Devourer roaming its own path. Any fleet can attack: win or lose, every section it destroys pays a bounty, and when a boss falls everyone who hurt it that week claims a share of the spoils. The models are built in code (BOSS3D, from the owner's reference art); the map uses the light build, the battle report the full one. */

> /* ---------- v575 The Omens: every server starts at Season 1, and the first two seasons are a prologue. No super bosses yet: each week one Warden's omen shows on the map (the same marks a cracked seal leaves), the Archives keep them, and the two prologue finales are short teasers (the Leviathan's shadow passing the wall; every omen at once, the Cube's count racing, then silence). Behind the galaxy, the Judge (the Architects' last Warden) opens one more eye with every omen, and once the Ten Seals begin his hands carry the Seal Ledger: gold for a seal held, red for a seal cracked. ---------- */

> /* ---------- v700 the Titan Chronicles (owner: "make all titans especially the eclipse harbinger a deep part of the story" ... "Do it all") ---------- Three five-chapter stories in the Archives, one per Titan, unlocked by flying them, plus a finale. Armageddon: the six Warden hearts were given, not taken. The Sovereign Ark: the last Concord admiral lives on in its Uplink, woven the same way as the Advisor. The Eclipse Harbinger: the Unmade drew its plans, a ship it could leave the prison in; the Wyrm swallowed them to hide them. Its last chapter is a choice: Bind it (1 Titan Core: its damage -10%, the Seal Strain eases) or Awaken it (its damage +15%, the Seal Strain rises, the Judge names you at the Eclipse). Chapters open in order; each is ◆ like any record, and the shelf completes a collection. */

> /* ---------- v718 the Harbinger's heartbeat (owner: "Build all": a heartbeat sound, its name pulsing, other ships reacting, the awakened heart speeding up toward the Eclipse) ---------- - harbPeriod(): one beat every 1.15 s (52 a minute). Bound with a Warden's heart: slower (1.45 s). Awakened: it quickens across the year as the Eclipse approaches, down to .68 s (88 a minute) in its last days. - harbBeat(): a low double thump (lub-dub), synthesised, on the sound-effects bus. - In any battle with a Harbinger on the field its heart beats under the fight; when it is ours the enemy hesitates, and she says so. - Wherever the words "Eclipse Harbinger" appear, they pulse emerald in time with that heart, and the first time the name shows on a screen (at most every 8 s, never in a battle) the heart beats once, softly. */

> /* ---------- v710 the dots joined (owner: "Build it all") ---------- 1. Why the Leviathan turned inward: the Architects' records say it felt the Unmade stir; the Carcinid say it heard its old masters. "The Warden's Two Songs" (q_warden): it heard both, because its masters were screaming as they fled the thing beneath the Abyss. 2. The Crown surfaces the same Wednesday Cube Devastation (Chapter 2) begins: the Advisor names it (crown_dv), and again when the Omega Cube erupts while the Crown lives (crown_erupt). 3. The first omen's "something vast outside the wall" is paid off: it was the Abyssal Crown, testing the wall a year early (q_shadow). 4. The tide opens with a "Previously" (on its screen and in her voice), and the Leviathan's fate is told as week 2 opens. 5. February links to May: Omega's vault speaks with the voice that answered the Crown (q_vault, the Cube Codex). 6. A year on: when the Leviathan returns she remembers how last year's hunt ended, and an escaped Crown is announced as the tide opens. */

> /* ---------- v941 the Titans drawn sharp (owner: "how can we make him not pixelated, i want him sharp and crisp like void warden, what did we do differently to refine it?") ---------- Void Warden is drawn live at the size it appears on screen. The Titans were drawn into a fixed small picture (760 px wide on a phone, the Titan filling only part of it) and then stretched three or four times over to fill the screen (more again when the battle camera leans in). Now each frame the picture is drawn at the size it will really be shown, in real screen pixels (the battle camera's zoom and the phone's pixel density included), up to 1600 px wide on an iPhone, 1800 on other phones and 2600 on a computer; it only changes size when the need moves by a fifth, so it never resizes every frame. */

> /* ---------- v958 every Titan crisp like the Void Warden (owner: "How do we make them all look like sharper cleaner finished texture like void warden? I want to address all the grainy and pixelated models", "How do we remaster and refine them to be sharper and even more visually finished?") ---------- The Void Warden is built from swept hard-surface profiles whose every face keeps its own normal, so its edges stay razor sharp and catch the light. The Titans are sculpted as smooth fields and meshed, and their shading blended across every corner: plates, blades and horns read melted, not machined. Now each Titan's shading is rebuilt when it loads with creases: where two faces meet at more than about 34 degrees each keeps its own normal (a sharp, light-catching edge), while gently curved surfaces stay smooth. And the engine's generated shimmer and veins of light (v950), which read as grain on the surfaces, are calmed to a faint living glow; the last stand's cracks stay as an event. */

> /* ---------- v991 a signature for the world bosses (owner: "Build it all": each world boss one attack nobody else has) ---------- Kept to the moves they already have, so no new names: The Leviathan's Sweep drags a wall of fire across the field that keeps burning behind it. The Kraken's Grab reaches out with real tentacles that coil round ships, a whirlpool opening under each, and drags them toward its maw. Gravemorn's Absolute Zero freezes every ship into a block of ice, then shatters the lot. The Void Warden's Well opens a black hole in the middle of the fleet: a lensing ring, a burning accretion disc, everything spiralling in. Voltaris's Clap: the sky goes white and lightning falls on every ship at once. Viridrax's Growth: thorned vines burst up from below and wrap the fleet. Ignaroth's Inferno: pillars of fire roar up under the ships. Auricor's Judgement: columns of light come down on each ship, with a halo ringing as they land. */

> /* ---------- v1024 the opening, played live in the engine (owner: "Build it akk all", approving the plan doc "UDF Opening Cinematic: Story Audit & Plan": the storyline and storyboard, the Lance battle out of the first launch with the pods choice kept as a beat in the film, and the opening music made in code). A brand-new commander's first launch is one continuous camera journey through the galaxy map's own renderer: its starfield, nebulae, binary suns, the Gargantua black hole and the Cube, with the film's set pieces added for the length of the film: the spiral of the galaxy, the Architects' pyramids lighting up, the five seals, glimpses of the Wardens (the Pyramid Overlord, the Orbital Devourer, the Void Warden), ruins and the Concord's fleets (where you choose your House), the Rim pyramid where she wakes as a hologram, the Hive's ambush and the pods, and your world; then a dive through its clouds onto your base, where the camera settles into the base's own view and the interface fades in. Every line is one she already speaks, all voiced. The music and effects are synthesized. It plays once; Skip is there from the first second; Briefing > Watch the opening replays it. No WebGL, or a map that won't build, falls back to the old film. ---------- */
