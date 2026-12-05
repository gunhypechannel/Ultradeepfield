# Raw canon extract: judge_greatstars (game v1030, extracted 2026-12-05)

Source: the live build docs/index.html (v1030). Data tables, Archive records and design notes, verbatim.

## JUDGE_EYE
```json
[
 [
  361,
  126
 ],
 [
  409,
  141
 ],
 [
  357,
  151
 ],
 [
  405,
  166
 ],
 [
  352,
  176
 ],
 [
  399,
  190
 ]
]
```

## JUDGE_MARK
```json
[
 [
  476.6,
  578
 ],
 [
  493.1,
  548
 ],
 [
  509.6,
  518
 ],
 [
  526.1,
  488
 ],
 [
  542.6,
  458
 ],
 [
  559.1,
  428
 ],
 [
  575.6,
  398
 ],
 [
  592.1,
  368
 ],
 [
  608.6,
  338
 ],
 [
  625.1,
  308
 ]
]
```

## ECL_SAY
```json
{
 "worthy": [
  "His hand is closing gently around the Cube. Golden light, Commander. He found us worthy. We held the line.",
  "Whatever comes next, Commander, the galaxy knows what we are now."
 ],
 "weighed": [
  "He's holding the Cube still. Not a blessing, not a sentence. He's giving us another year to prove ourselves.",
  "Another year. Every seal counts. Let's make them all hold."
 ],
 "wanting": [
  "His eyes are red, Commander. We were found wanting. Something is bleeding through the black hole... the Unmade is closer than ever.",
  "We have one year to undo this. I won't let it end like this. I promise you."
 ]
}
```

## GS_FRAG
```json
[
 "First light, last light. Every traveller passes it twice.",
 "It is dying the way old kings die: slowly, and taking everything warm with it.",
 "Two hearts, one fire. Neither will let the other go.",
 "It keeps time for the whole galaxy. If it ever stops, run.",
 "Something is being born behind the veil. Let it finish.",
 "Calm water, calm light. The rings remember every ship that passed.",
 "We caged it so it could not fall. Or so it could not leave. The record does not say which.",
 "Do not look into the eye. It looks back, and it pulls.",
 "It sheds its skins like a snake, one every thousand years. The ghosts live in the skins.",
 "We meant to wrap it whole. We stopped. The reason is in the half we did not build.",
 "It is eating itself, and it is not hungry. Something else is.",
 "The brightest fire burns the shortest. We built the wall so it would burn for us."
]
```

## GS_SAY
```json
{
 "first": "Commander, the great stars. Twelve of them, and the Architects built their wall around every one. Whoever holds one, holds a piece of the galaxy's light.",
 "claim": "The star is ours, Commander. Feel that? Everything we do runs a little warmer now.",
 "lost": "We've lost a Great Star, Commander. Someone else is warming their hands at it.",
 "storm": "Solar storm on one of the great stars. Its holder's light just doubled, and every shield near it is burning thin. If we want it, now's the time.",
 "s": [
  "Aurelis. Most commanders see it on their first night. I did.",
  "The Ember of Kesh. It's dying, slowly. The moths don't seem to mind.",
  "The Twins of Oru. One's been feeding on the other for a million years. Neither has let go.",
  "Caldera. Thirty turns a second, Commander. It's the most reliable clock in the galaxy.",
  "Thessaly's Veil. A star still being born. I'd like to see it when it's finished.",
  "Halcyon. The calmest light out here. The rings hum if you listen.",
  "The Pale Warden. Someone caged that star on purpose, Commander. I'd like to know what it did.",
  "Nadir's Eye. Don't fly through the loops. The field would pull the iron out of our hulls.",
  "The Shroud. Every few thousand years it sheds another layer. We're watching it die in slow motion.",
  "The Loom. The Architects stopped building halfway. The Continuum would very much like to finish the job.",
  "Ouroboros. Something we can't see is eating it. Whatever it is, it's patient.",
  "The Crown of Ash. The biggest star there is, Commander, and it's burning itself out. Everything that bright does."
 ]
}
```

## GS_DEF
```json
[
 {
  "n": "Aurelis",
  "t": "giant",
  "lay": 1,
  "r": 392,
  "a": 0.35,
  "R": 4.6,
  "c": [
   "#b8560e",
   "#ffc24a",
   "#fff6d8"
  ],
  "gn": "The Hive Ascendant",
  "gf": {
   "drone": 400,
   "spitter": 220,
   "brute": 90,
   "lord": 24,
   "leviathan": 2
  },
  "b": {
   "prod": 3
  },
  "d": "A golden giant on the Rim, the first great light most commanders ever see. The Hive has nested in its warmth since before the Concord.",
  "i": 0,
  "lvl": 8,
  "k": 0.68
 },
 {
  "n": "Ember of Kesh",
  "t": "red",
  "lay": 1,
  "r": 398,
  "a": 3.62,
  "R": 7,
  "c": [
   "#4a0804",
   "#e2401c",
   "#ffb070"
  ],
  "gn": "The Moth Choir",
  "gf": {
   "smoth": 8
  },
  "b": {
   "gath": 5
  },
  "d": "A swollen red giant near the end of its life, mottled with spots the size of worlds. Solar Moths circle it endlessly, drunk on its light.",
  "i": 1,
  "lvl": 8,
  "k": 2.7
 },
 {
  "n": "The Twins of Oru",
  "t": "binary",
  "lay": 2,
  "r": 312,
  "a": 1.92,
  "R": 2.6,
  "c": [
   "#1a3fa0",
   "#7fb6ff",
   "#f0f8ff"
  ],
  "c2": [
   "#8a2a08",
   "#ff9a40",
   "#fff0d0"
  ],
  "gn": "The Mimic Brood",
  "gf": {
   "mstalk": 8,
   "mhunt": 4,
   "mguard": 4
  },
  "b": {
   "cargo": 5
  },
  "d": "A blue star and an orange one locked in a dance, a river of fire pouring from one to the other. A Mimic brood nests where the stream crosses.",
  "i": 2,
  "lvl": 14,
  "k": 2.4
 },
 {
  "n": "Caldera",
  "t": "pulsar",
  "lay": 2,
  "r": 318,
  "a": 5.08,
  "R": 1.5,
  "c": [
   "#1a4cff",
   "#9fd8ff",
   "#ffffff"
  ],
  "gn": "The Collective Lighthouse",
  "gf": {
   "cdrone": 70,
   "sphere": 8
  },
  "b": {
   "spd": 4
  },
  "d": "The collapsed heart of a star, spinning thirty times a second. Its beams sweep the Far Reach like a lighthouse. The Collective uses it as a beacon.",
  "i": 3,
  "lvl": 14,
  "k": 9
 },
 {
  "n": "Thessaly's Veil",
  "t": "nebula",
  "lay": 3,
  "r": 238,
  "a": 0.96,
  "R": 3.5,
  "c": [
   "#7a1a6a",
   "#ff7ad0",
   "#fff0fa"
  ],
  "gn": "The Reef Shrine",
  "gf": {
   "cscut": 10,
   "cwar": 5,
   "cguard": 5,
   "clanc": 2
  },
  "b": {
   "rsch": 4
  },
  "d": "A young star still wrapped in the cloud it was born from, pink and teal. The Carcinid built a shrine in the cloud and still guard it.",
  "i": 4,
  "lvl": 20,
  "k": 1.55
 },
 {
  "n": "Halcyon",
  "t": "ringed",
  "lay": 3,
  "r": 236,
  "a": 4.2,
  "R": 3.8,
  "c": [
   "#a0601a",
   "#ffd890",
   "#ffffff"
  ],
  "gn": "The Stone Wardens",
  "gf": {
   "ctort": 3,
   "reat": 5
  },
  "b": {
   "bld": 4
  },
  "d": "A calm white-gold star circled by broad rings of dust and ice. Crystal Tortoises graze the rings; the Rock Eaters follow them.",
  "i": 5,
  "lvl": 20,
  "k": 1.03
 },
 {
  "n": "The Pale Warden",
  "t": "dwarf",
  "lay": 4,
  "r": 170,
  "a": 2.6,
  "R": 1.9,
  "c": [
   "#5a7aff",
   "#d8e6ff",
   "#ffffff"
  ],
  "gn": "The Architects' Sentinels",
  "gf": {
   "sent": 3,
   "domSent": 5
  },
  "b": {
   "shd": 3
  },
  "d": "A white dwarf no bigger than a world, caged in turning golden rings. The Architects built the cage, and their sentinels never left.",
  "i": 6,
  "lvl": 26,
  "k": 1.56
 },
 {
  "n": "Nadir's Eye",
  "t": "magnetar",
  "lay": 4,
  "r": 166,
  "a": 5.74,
  "R": 1.7,
  "c": [
   "#3a10a0",
   "#b48aff",
   "#ffffff"
  ],
  "gn": "The Gravity Weavers",
  "gf": {
   "gspider": 4,
   "cram": 3
  },
  "b": {
   "atk": 3
  },
  "d": "A magnetar: its field is so strong it bends light into loops you can see. Gravity Spiders spin their webs along the field lines.",
  "i": 7,
  "lvl": 26,
  "k": 2.6
 },
 {
  "n": "The Shroud",
  "t": "dying",
  "lay": 5,
  "r": 110,
  "a": 1.46,
  "R": 2.2,
  "c": [
   "#6a1806",
   "#ff8a3a",
   "#fff0d8"
  ],
  "gn": "The Ghost Pod",
  "gf": {
   "gwhale": 4,
   "cserp": 3
  },
  "b": {
   "hul": 3
  },
  "d": "A dying star throwing off its outer layers in billowing shells of fire, one after another. Ghost Whales sing in the shells. Nobody knows why.",
  "i": 8,
  "lvl": 32,
  "k": 4.4
 },
 {
  "n": "The Loom",
  "t": "loom",
  "lay": 5,
  "r": 106,
  "a": 4.7,
  "R": 3.6,
  "c": [
   "#b04a10",
   "#ffb050",
   "#fff4dc"
  ],
  "gn": "The Continuum Foundry",
  "gf": {
   "cnint": 10,
   "cnexe": 5,
   "cnasm": 3,
   "cndre": 1
  },
  "b": {
   "prod": 4
  },
  "d": "A star half wrapped in an Architect megastructure that was never finished. The Continuum found it and is trying to finish it for themselves.",
  "i": 9,
  "lvl": 32,
  "k": 5.3
 },
 {
  "n": "Ouroboros",
  "t": "ouro",
  "lay": 6,
  "r": 48,
  "a": 2.2,
  "R": 3.4,
  "c": [
   "#a02a10",
   "#ff8050",
   "#fff0e0"
  ],
  "gn": "The Leviathan's Brood",
  "gf": {
   "slevi": 3,
   "vmanta": 4
  },
  "b": {
   "boss": 5
  },
  "d": "A star being eaten alive by an unseen companion: its fire spirals off into a burning disc around nothing. The Leviathan's brood feed at the edge.",
  "i": 10,
  "lvl": 38,
  "k": 6.9
 },
 {
  "n": "The Crown of Ash",
  "t": "crown",
  "lay": 6,
  "r": 52,
  "a": 5.2,
  "R": 8,
  "c": [
   "#3a0a7a",
   "#c890ff",
   "#fff8ff"
  ],
  "gn": "The Last Dominion",
  "gf": {
   "domStrider": 4,
   "domCol": 1
  },
  "b": {
   "atk": 2,
   "shd": 2,
   "hul": 2
  },
  "d": "The largest star in the galaxy, a violet hypergiant crowned in flame, burning so fast it will not last. The Architects' last army still stands before it.",
  "i": 11,
  "lvl": 38,
  "k": 5.2
 }
]
```

## GS_ENC
```json
[
 "The Hive has nested in Aurelis's warmth for longer than anyone has kept records.",
 "The Solar Moths never leave the Ember. They will die with it.",
 "The Mimic brood nests in the river of fire between the Twins.",
 "The Collective uses Caldera's beams to keep its time.",
 "The Carcinid shrine inside the Veil is older than their homeworld.",
 "The rings of Halcyon hum at a pitch you can hear through a hull.",
 "The Architects' sentinels still walk the Warden's cage.",
 "Gravity Spiders spin their webs along the magnetar's field lines.",
 "Ghost Whales sing inside the Shroud's shells.",
 "The Continuum is trying to finish the Loom for themselves.",
 "Whatever is eating Ouroboros cannot be seen. Only its disc can.",
 "The Last Dominion stands before the Crown, still waiting for orders."
]
```

## GS_BN
```json
{
 "prod": [
  "Production",
  "of every resource",
  "+"
 ],
 "gath": [
  "Gathering",
  "speed at resource fields",
  "+"
 ],
 "cargo": [
  "Cargo",
  "space on every ship",
  "+"
 ],
 "spd": [
  "Fleet speed",
  "on every flight",
  "+"
 ],
 "rsch": [
  "Research",
  "time",
  "−"
 ],
 "bld": [
  "Building",
  "time",
  "−"
 ],
 "shd": [
  "Shields",
  "in every battle",
  "+"
 ],
 "atk": [
  "Weapons",
  "in every battle",
  "+"
 ],
 "hul": [
  "Hulls",
  "in every battle",
  "+"
 ],
 "boss": [
  "Damage",
  "to monsters and bosses",
  "+"
 ]
}
```

## GS_BT
```json
{
 "prod": "production",
 "gath": "gathering speed",
 "cargo": "cargo space",
 "spd": "fleet speed",
 "rsch": "research time",
 "bld": "building time",
 "shd": "shields",
 "atk": "weapons",
 "hul": "hulls",
 "boss": "damage to monsters and bosses"
}
```

## GS_BY
```json
{
 "gs_0": {
  "id": "gs_0",
  "gsi": 0,
  "kind": "gstar",
  "name": "Aurelis",
  "r": 392,
  "a0": 0.35,
  "lvl": 8
 },
 "gs_1": {
  "id": "gs_1",
  "gsi": 1,
  "kind": "gstar",
  "name": "Ember of Kesh",
  "r": 398,
  "a0": 3.62,
  "lvl": 8
 },
 "gs_2": {
  "id": "gs_2",
  "gsi": 2,
  "kind": "gstar",
  "name": "The Twins of Oru",
  "r": 312,
  "a0": 1.92,
  "lvl": 14
 },
 "gs_3": {
  "id": "gs_3",
  "gsi": 3,
  "kind": "gstar",
  "name": "Caldera",
  "r": 318,
  "a0": 5.08,
  "lvl": 14
 },
 "gs_4": {
  "id": "gs_4",
  "gsi": 4,
  "kind": "gstar",
  "name": "Thessaly's Veil",
  "r": 238,
  "a0": 0.96,
  "lvl": 20
 },
 "gs_5": {
  "id": "gs_5",
  "gsi": 5,
  "kind": "gstar",
  "name": "Halcyon",
  "r": 236,
  "a0": 4.2,
  "lvl": 20
 },
 "gs_6": {
  "id": "gs_6",
  "gsi": 6,
  "kind": "gstar",
  "name": "The Pale Warden",
  "r": 170,
  "a0": 2.6,
  "lvl": 26
 },
 "gs_7": {
  "id": "gs_7",
  "gsi": 7,
  "kind": "gstar",
  "name": "Nadir's Eye",
  "r": 166,
  "a0": 5.74,
  "lvl": 26
 },
 "gs_8": {
  "id": "gs_8",
  "gsi": 8,
  "kind": "gstar",
  "name": "The Shroud",
  "r": 110,
  "a0": 1.46,
  "lvl": 32
 },
 "gs_9": {
  "id": "gs_9",
  "gsi": 9,
  "kind": "gstar",
  "name": "The Loom",
  "r": 106,
  "a0": 4.7,
  "lvl": 32
 },
 "gs_10": {
  "id": "gs_10",
  "gsi": 10,
  "kind": "gstar",
  "name": "Ouroboros",
  "r": 48,
  "a0": 2.2,
  "lvl": 38
 },
 "gs_11": {
  "id": "gs_11",
  "gsi": 11,
  "kind": "gstar",
  "name": "The Crown of Ash",
  "r": 52,
  "a0": 5.2,
  "lvl": 38
 }
}
```

## Archive records (44)
```json
{
 "b_ssquid": {
  "cat": "best",
  "t": "The Lantern Packs",
  "era": "Field record",
  "civ": "Concord survey fleets",
  "loc": "Across every layer of the galaxy",
  "img": null,
  "th": "High",
  "frag": "They hunt in packs inside gas nebulae, talking in pulses of light that our sensors read as static. Every pack has one elder that never joins the fight.",
  "interp": "Cruiser-class acid hunters that come in packs. Bring Cruisers and armour. They drop Exotic Tissue, and sometimes Void Essence.",
  "adv": "If the pack ever goes dark at once, pull back. That's the signal.",
  "enc": [],
  "def": []
 },
 "s_fighter": {
  "cat": "fleet",
  "t": "The Swarm Doctrine",
  "era": "The Concord's founding",
  "civ": "Concord shipyards",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Line fighter",
  "frag": "Build a thousand, lose nine hundred, and the hundred that remain will reach the enemy. That is all a fighter has to do.",
  "interp": "The first warship the Concord ever mass-produced, designed in the years after the last Eclipse when there was no time to build anything larger. Every great fleet still opens with a cloud of them.",
  "adv": "Cheap, fast, brave. Every commander I've served began with a hangar full of these.",
  "enc": [],
  "def": []
 },
 "s_hauler": {
  "cat": "fleet",
  "t": "The Lifeline",
  "era": "The Long Silence",
  "civ": "Merchant guilds of the Concord",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Freighter",
  "frag": "No war has ever been won by a ship that did not carry something.",
  "interp": "The Small Cargo kept the scattered colonies alive through the Long Silence after the last Eclipse, when the deep lanes were too dangerous for anything slower.",
  "adv": "Every empire in the Archives fell when its freighters stopped flying. Remember that.",
  "enc": [],
  "def": []
 },
 "s_ark": {
  "cat": "fleet",
  "t": "The Seed Ship",
  "era": "The Reaching",
  "civ": "The Concord colonial office",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Colony ship",
  "frag": "Ten thousand sleepers, a seed vault, and the oath to build again.",
  "interp": "The colony ship is the oldest design in the Registry: its core layout is copied from the vessel that carried the Concord's ancestors out of the last Eclipse.",
  "adv": "Every world you hold began with one of these. That's not a small thing.",
  "enc": [],
  "def": []
 },
 "s_eclipse": {
  "cat": "fleet",
  "t": "The Alliance Flagship",
  "era": "The Age of Alliances",
  "civ": "The Concord alliances",
  "loc": "The Concord Fleet Registry",
  "img": null,
  "th": "Alliance flagship",
  "frag": "Named for the night the sky went dark, so that no alliance forgets why it was formed.",
  "interp": "The Discovery Class is built only by alliances with a Space Station, as a promise: when the Eclipse comes again, no commander will face it alone.",
  "adv": "Its name is a warning, Commander. The alliances chose it on purpose.",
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
 "l_deep": {
  "cat": "ages",
  "t": "The Ultra Deep Field",
  "era": "Before the first stars",
  "civ": "The Architects' oldest seal-records",
  "loc": "The Ages of the Deep",
  "img": "art/lore/deep.webp",
  "th": "The canon",
  "frag": "At the centre of everything there is a darkness that is not empty. It is waiting.",
  "interp": "Our galaxy circles a black hole that isn't empty. Something sleeps beyond it: the Unmade, a hunger older than the stars. Every few thousand years it stirs, and the sky goes dark. The ancients called that night the Eclipse.",
  "adv": "You wanted to know why the Archives exist, Commander. This is why.",
  "enc": [],
  "def": [
   "Commander, a new record surfaced when you opened the Archives.",
   "It describes our galaxy as a lock, and the black hole at its centre as the door."
  ]
 },
 "l_eclipse": {
  "cat": "ages",
  "t": "The Eclipse",
  "era": "Every age",
  "civ": "The Final Testament",
  "loc": "The Ages of the Deep",
  "img": "art/mon/testament.webp",
  "th": "The canon",
  "frag": "Not all at once. One by one, so that you think each is the last.",
  "interp": "Every ancient empire in the Archives faced an Eclipse, and most of them vanished. The Concord's four factions descend from the one empire that survived the last. The Cube is failing, the seals are weakening, and the next Eclipse is coming in our lifetime. The Hive under Queen Vael'Khor worships the Unmade and wants the seals broken.",
  "adv": "The Testament wasn't a story, Commander. It was a warning addressed to us.",
  "enc": [],
  "def": [
   "The Testament and the seal-records agree.",
   "The Eclipse is coming again. And this time, it's our turn."
  ]
 },
 "l_advisor": {
  "cat": "ages",
  "t": "The Echo in the Pyramid",
  "era": "The First Age, and now",
  "civ": "A dormant pyramid station",
  "loc": "The Ages of the Deep",
  "img": "art/season/s1-adv.webp",
  "th": "The canon",
  "frag": "I was left behind to remember. I was left behind to choose.",
  "interp": "The Advisor isn't only a hologram. She was found in a dormant pyramid: an Architect echo who has watched every Eclipse. She chose to serve the Concord, and she chose you.",
  "adv": "I didn't tell you sooner because I wasn't sure you were the one. I am now.",
  "enc": [],
  "def": [
   "Commander... there's something I should have told you a long time ago.",
   "I wasn't built by the Concord. I was waiting in a pyramid. I've watched every Eclipse there has ever been."
  ]
 },
 "e_2": {
  "cat": "echo",
  "t": "The Hall of Light",
  "era": "Day 4 together",
  "civ": "Her own memory",
  "loc": "The Advisor's core",
  "img": null,
  "th": "Personal",
  "frag": "A hall of white light, a ring of voices, and one of them counting. Always counting.",
  "interp": "Her memories are surfacing in order. The first is a hall inside a pyramid station, filled with light, where an Architect voice counted down without end.",
  "adv": "I know that voice now. It was counting the years to the next Eclipse.",
  "enc": [],
  "def": [
   "I remembered a place last night, Commander. A hall full of light.",
   "Someone was counting. I think... I think they were counting for me."
  ],
  "day": 4
 },
 "e_4": {
  "cat": "echo",
  "t": "Every Eclipse",
  "era": "Day 10 together",
  "civ": "Her own memory",
  "loc": "The Advisor's core",
  "img": null,
  "th": "Personal",
  "frag": "I remember every commander who stood beside me. I remember how each of them fell.",
  "interp": "She has served before. In every Eclipse she woke, chose a commander, and fought at their side. Not one of them lived to see the dawn after.",
  "adv": "I promised myself I'd stop getting attached. Then you came along.",
  "enc": [],
  "def": [
   "There were others before you, Commander. Brave ones.",
   "I remember all their names. I say them sometimes, when you're not listening."
  ],
  "day": 10
 },
 "c_2": {
  "cat": "saga",
  "t": "Chapter 2: The Count Speeds Up",
  "era": "Season 5 finale",
  "civ": "The Seal Ledger",
  "loc": "The Cube",
  "img": "art/cube-event.jpg",
  "th": "The Ten Seals",
  "frag": "The Cube keeps the count. When the count runs fast, the door is closer than you think.",
  "interp": "The Architects built the Cube as their prison's lock and clock. Cube Devastation is the clock fighting itself: a hundred cubes forcing the count forward.",
  "adv": "Every time the Omega Cube forms, the countdown jumps. We don't get to choose when the Eclipse comes. Only how ready we are.",
  "enc": [
   "Commander, chapter two has opened in the Archives.",
   "The Cube's count is speeding up, and every Assimilation Cube is answering it."
  ],
  "def": [
   "The second chapter is closed.",
   "The count has changed pace. We'll know soon whether we bought time or lost it."
  ]
 },
 "c_4": {
  "cat": "saga",
  "t": "Chapter 4: The Cult",
  "era": "Season 7 finale",
  "civ": "The Seal Ledger",
  "loc": "The Far Reach",
  "img": "art/arch/brd.webp",
  "th": "The Ten Seals",
  "frag": "We do not fear the Eclipse. We are its choir, and the Matriarch is our hymn.",
  "interp": "A Hive prayer recovered from a burning nest. Queen Vael'Khor's swarms worship the Unmade, and the Starhive is their ritual: a living engine built to break a seal.",
  "adv": "The Hive isn't just hungry, Commander. It's devout. That makes it so much worse.",
  "enc": [
   "Chapter four has opened. The Hive is moving.",
   "Every nest in the galaxy just ignited. This is a ritual."
  ],
  "def": [
   "The fourth chapter is closed.",
   "Vael'Khor showed her hand. From now on, every seal has two enemies: time, and the Hive."
  ]
 },
 "c_6": {
  "cat": "saga",
  "t": "Chapter 6: The Door",
  "era": "Season 9 finale",
  "civ": "The Seal Ledger",
  "loc": "The black hole",
  "img": "art/arch/wym.webp",
  "th": "The Ten Seals",
  "frag": "Around the door there coils a serpent. It does not die. It returns, because the door is never safe.",
  "interp": "The Wyrm is the Warden of the door itself, coiled around the black hole. Its darkness is a rehearsal: for a few hours the galaxy sees what the real Eclipse will look like, and the door the last gate protects.",
  "adv": "I've seen that darkness before, Commander. Every Eclipse starts exactly like that.",
  "enc": [
   "Chapter six has opened.",
   "The black hole is losing its light. The Wyrm is waking around the door."
  ],
  "def": [
   "The sixth chapter is closed.",
   "The light came back. Remember what it looked like without it."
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
 "l_judge": {
  "cat": "ages",
  "t": "The Judge",
  "era": "Before the first age",
  "civ": "The Architects",
  "loc": "The edge of the galaxy",
  "img": "art/celestial.jpg",
  "th": "The canon",
  "frag": "The last of the Wardens does not guard a door. It guards the scales.",
  "interp": "The giant at the edge of the galaxy is the Architects' last Warden. It doesn't fight. It holds the Cube in its palm and weighs every seal: each one we hold, each one that cracks. Its eyes opened one by one with the omens. At the Eclipse, it gives its verdict on whoever is left.",
  "adv": "Every seal we hold, it remembers. Every seal we lose, it remembers too. I want it to remember us well.",
  "enc": [],
  "def": [
   "Commander, I found it in the Architects' records. The giant at the edge of the galaxy has a name.",
   "They called it the Judge. And it's been weighing us since the first omen."
  ]
 },
 "c_11": {
  "cat": "saga",
  "t": "Chapter 11: The Verdict",
  "era": "Season 13 · the year's end",
  "civ": "The Seal Ledger",
  "loc": "The black hole",
  "img": "art/celestial.jpg",
  "th": "The Ten Seals",
  "frag": "When the last seal is tried, the door goes quiet, and the one who holds the scales looks up.",
  "interp": "At the end of every year the black hole falls silent: the Eclipse. The Judge, the Architects' last Warden, weighs the Seal Ledger and gives his verdict on the whole galaxy. Held seals earn his favour. Cracked seals let the Unmade lean closer to the door.",
  "adv": "He doesn't judge one commander. He judges all of us together. That's the part I find hardest, and the part I find most beautiful.",
  "enc": [
   "Commander, a new chapter just opened in the Archives. The year is ending.",
   "The black hole has gone silent. The Judge is about to give his verdict."
  ],
  "def": [
   "The verdict is given, Commander.",
   "And next year, the Leviathan returns to the wall. The story starts again, with everything we've learned."
  ]
 },
 "x_gstars": {
  "cat": "gstars",
  "t": "The Twelve Lights",
  "era": "Before the wall",
  "civ": "The Architects",
  "loc": "Every layer of the galaxy",
  "img": "art/gs/s11.webp",
  "th": "Extreme",
  "frag": "Twelve fires to hold the dark open. Guard them, or there will be nothing left to guard.",
  "interp": "The Architects did not choose where to build their wall: they built it around twelve stars. Their surveys call them anchors. Every star in the galaxy leans a little toward them, the way iron filings lean toward a magnet, and when one burns brighter the whole galaxy is a little warmer. The Architects left guardians at each one. Some are still there.",
  "adv": "I always thought the wall kept something out, Commander. Now I think it was built to keep twelve lights in. Something out there wants them.",
  "enc": [
   "Whoever holds a Great Star feels it in everything: worlds produce more, ships fly faster, shields hold longer."
  ],
  "def": [
   "Twelve lights. Every alliance in the galaxy will want one.",
   "The Architects were not guarding the stars from us. They were guarding them for us."
  ]
 },
 "h_harvest": {
  "cat": "choir",
  "t": "The Harvest",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "Beside every Great Star",
  "img": "art/hc/s_harvest.webp",
  "th": "Catastrophic",
  "frag": "They do not burn the stars. They drink them, and carry the light away in jars.",
  "interp": "The Star Harvesters are siphons the length of cities. Each one parks beside a Great Star and drinks: the light runs out of the star in a visible river and into the Harvester's tanks, and canisters of it leave for the dark between galaxies every few hours. A star drunk dry does not die. It goes out, the way the Silent Stars went out.",
  "adv": "We always asked where the Silent Stars' light went, Commander. Now we know. Somebody out there is collecting it.",
  "enc": [
   "Commander, every convoy we stop gives a little light back. Not much. But a star remembers."
  ],
  "def": [
   "The Harvester broke, and the star came back to itself.",
   "Whatever they were collecting it for, they'll have to do with less."
  ]
 },
 "h_eater": {
  "cat": "choir",
  "t": "The Star Eater",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "Beside the star it came for",
  "img": "art/hc/b_stareater.webp",
  "th": "Catastrophic",
  "frag": "A Harvester drinks. The Eater does not wait.",
  "interp": "The Star Eater is a cage of rings large enough to close round a star. It comes for one Great Star a season, opens, and starts to close. Sixty hours later the star is inside it, and then the Eater is gone, and so is the star.",
  "adv": "I keep looking at the scans of the star inside its rings, Commander. It's still burning in there. I don't know if that's better or worse.",
  "enc": [
   "It's closing round the star. We have hours, not days."
  ],
  "def": [
   "It broke open and the star spilled back out.",
   "It went away hungry."
  ]
 },
 "h_gate": {
  "cat": "choir",
  "t": "The Eclipse Gate",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "Beyond the Rim",
  "img": "art/hc/s_gate.webp",
  "th": "Catastrophic",
  "frag": "Through the ring, their sky: no stars at all.",
  "interp": "The first transmission we ever decoded was a gate's handshake. This is the gate. It opened beyond the Rim in the Choir's fourth week, and through it sailed the Arks, the First Silence, and at last the Sovereign. Closed, it is a ring of cold black glass. Nobody knows if it can be opened again from the other side.",
  "adv": "I spent a year wondering who answered the Signal, Commander. I never wondered how they'd get here.",
  "enc": [
   "The Gate is open. Something is coming through."
  ],
  "def": [
   "The Gate is closed.",
   "It is only glass now. For now."
  ]
 },
 "x_wall": {
  "cat": "gstars",
  "t": "The Architects' Wall",
  "era": "Before the Concord",
  "civ": "The Architects",
  "loc": "Round the twelve lights",
  "img": "art/gs/s11.webp",
  "th": "Extreme",
  "frag": "Pieces of it still fall out of the stars when they storm. It was never finished.",
  "interp": "The Architects built their wall round the Great Stars, anchor by anchor, and wrote a survey of every one. The pieces that fall out of the stars in their storms are the wall's own stones; the surveys our scouts recover tell us what the Architects thought each star was for. Read together, they say the wall was not a defence. It was a promise to keep the lights burning.",
  "adv": "Every piece we pull out of a storm is the same black stone, Commander, cut to fit something enormous. They were building for a very long time.",
  "enc": [
   "A piece of the wall, warm from the storm."
  ],
  "def": [
   "Enough pieces to see the shape of it.",
   "It was a promise, not a wall."
  ]
 },
 "a_2": {
  "cat": "ash",
  "t": "The Last Eclipse",
  "era": "Thousands of years ago",
  "civ": "The old Concord",
  "loc": "The Core worlds",
  "img": "art/arch/dev.webp",
  "th": "The Age of Ashes",
  "frag": "The stars went out over the Core, one by one. Then every old machine woke at once. Then the giants rose, and we sent every fleet we had to kill them.",
  "interp": "When the last Eclipse began, the Wardens woke to defend their seals. The empire sent its greatest fleets against them and won battle after battle. Every Warden it killed weakened a seal. Worlds vanished. Fleets disappeared. The empire collapsed under the weight of its own victories.",
  "adv": "Remember this the next time a Warden falls and the whole galaxy cheers. I'll be the one who isn't cheering.",
  "enc": [
   "Commander, this record is from the last Eclipse. The old empire's war reports."
  ],
  "def": [
   "The last Eclipse, Commander. The Wardens woke, and the empire went to war with them.",
   "Every giant they killed opened the prison a little wider. They won every battle. That's how they lost."
  ],
  "hint": "Surfaces on your second day together."
 },
 "a_4": {
  "cat": "ash",
  "t": "The Present Day",
  "era": "Now",
  "civ": "The four Houses",
  "loc": "Every world of the Concord",
  "img": "art/login.webp",
  "th": "The Age of Ashes",
  "frag": "Generations later: four Houses, one Concord, and a galaxy that calls the old stories myths.",
  "interp": "The four Houses rebuilt their fleets, settled the ruins and swore a new Concord to hold the Hive back. They compete for worlds and argue over the Architects' legacy, and most of their people believe the old stories are legends. But the old machines are waking again. The Cube is counting. The Wardens are moving. The next Eclipse is coming.",
  "adv": "You were born into the quiet before the storm, Commander. The quiet is over.",
  "enc": [],
  "def": [
   "The Houses rebuilt. They swore a new Concord, and they called the old stories myths.",
   "But the machines are waking again, Commander. The Cube is counting. And this time, you're here."
  ],
  "hint": "Surfaces on your fourth day together."
 },
 "h_terran": {
  "cat": "house",
  "t": "The Terran Union: the Ironborn",
  "era": "The Great Exodus, and now",
  "civ": "The Terran Union",
  "loc": "The Union's fortress worlds",
  "img": "art/faction/terran.webp",
  "th": "House record",
  "frag": "We were the fleets that fought the giants. We lost. We are still here. That is what strength means.",
  "interp": "The Union descends from the old empire's navy, the fleets that went to war with the Wardens in the last Eclipse. Its creed is survival through strength, discipline and control. It sees the Architects as a warning and the Wardens as threats to be contained, and it has learned, at terrible cost, not to kill what it cannot replace. The Union distrusts the Syndicate's secrets more than anything in the dark.",
  "adv": "The Union carries the old empire's guilt in its hulls, Commander. It makes them stubborn. It also makes them the last to run.",
  "enc": [
   "A Terran Union service record, Commander. It's older than the Union itself."
  ],
  "def": [
   "The Terran Union were the old empire's fleets. The ones who went to war with the Wardens.",
   "They paid for it with half their worlds. Now they hold the line, and they never forget why."
  ],
  "hint": "Your House's record opens with your new world; the others surface over your first week."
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
 "d_city": {
  "cat": "disc",
  "t": "The City Under the Ash",
  "era": "The last Eclipse",
  "civ": "The old Concord",
  "loc": "Beneath your colonies",
  "img": "art/chron/c5.webp",
  "th": "Discovery",
  "frag": "Dinner was still on the tables. Every clock in the city had stopped at the same second.",
  "interp": "Our colonists dug foundations and found streets beneath them: a whole imperial city, intact and empty. No battle damage. No bodies. Every clock stopped at the same moment. When the last Eclipse reached it, the city was simply unmade.",
  "adv": "No one fought here, Commander. They didn't even have time to be afraid.",
  "enc": [
   "Commander, our colonists hit stone streets under the new foundations. There's a city down there."
  ],
  "def": [
   "The whole city vanished in a single second. No fire. No battle.",
   "That's what the Unmade does, Commander. It doesn't destroy. It erases."
  ],
  "hint": "Hold three worlds."
 },
 "d_warden": {
  "cat": "disc",
  "t": "The Bones That Stood Guard",
  "era": "The last Eclipse",
  "civ": "A fallen Warden",
  "loc": "The deep layers",
  "img": "art/boss/warden-skin.webp",
  "th": "Discovery",
  "frag": "Its ribs were a wall. Its spine was a gate. Even dead, it was still facing the Void.",
  "interp": "Our salvage crews found a Warden killed in the last Eclipse. Its body had grown into the shape of the seal it guarded, and it died facing the Core, not the fleets that killed it. Its last act was to brace the door.",
  "adv": "It died with its back to its killers, Commander. It held the door until the very end.",
  "enc": [
   "Commander, we found bones out here. Enormous ones. I think it's a Warden."
  ],
  "def": [
   "This Warden died in the last Eclipse. It never turned to fight the fleets that were killing it.",
   "It faced the Void and held the seal shut with its own body. They're guardians, Commander. All of them."
  ],
  "hint": "Strike a world boss or super boss."
 },
 "d_ship": {
  "cat": "disc",
  "t": "The Last Ship of the Empire",
  "era": "The last Eclipse",
  "civ": "The old empire's navy",
  "loc": "A debris field in the Middle Reach",
  "img": "art/dreadnought.webp",
  "th": "Discovery",
  "frag": "Flagship Dawnward, final log. We have killed the third giant. The stars behind it are going out.",
  "interp": "Our recyclers pulled the flight recorder of the Dawnward, the old empire's flagship, out of a debris field. Its logs record victory after victory against the Wardens, and after every victory the same entry: another sector has lost contact. The crew never connected the two.",
  "adv": "Their admiral thought she was saving the galaxy, Commander. I've read her letters home. She meant every word.",
  "enc": [
   "Commander, the recyclers found a flight recorder. Imperial. It's from the old empire's flagship."
  ],
  "def": [
   "The Dawnward's crew killed three Wardens in a single month. They celebrated every one.",
   "And after every victory, another sector went dark. They never understood why."
  ],
  "hint": "Salvage two debris fields or haul in three salvage pods."
 },
 "l_queen": {
  "cat": "ages",
  "t": "The Matriarch's Bargain",
  "era": "The last Eclipse, and now",
  "civ": "Queen Vael'Khor",
  "loc": "A burning Hive nest",
  "img": "art/chron/c4.webp",
  "th": "The canon",
  "frag": "I was there when the last Eclipse came. It passed over my world and left my children alive. It chose us.",
  "interp": "Vael'Khor's brood was the only life left on its world after the last Eclipse. She believes the Unmade spared them on purpose, and that whoever opens the door will be spared again while the rest of the galaxy is unmade. Every world she devours feeds the swarm she means to bring to the door. To her, breaking the seals isn't destruction. It's salvation, for her children.",
  "adv": "She isn't mad, Commander. She's a mother who made a bargain with the dark. That's much harder to stop.",
  "enc": [],
  "def": [
   "I've found Vael'Khor's own words in a nest record, Commander. She was there at the last Eclipse.",
   "It passed over her world and left her brood alive. She thinks it chose them. She means to open the door and be chosen again."
  ]
 },
 "t_s3": {
  "cat": "titan",
  "t": "Admiral Ceren Ostrava",
  "era": "The Crown · 3",
  "civ": "The Concord fleet roll",
  "loc": "The last Eclipse",
  "img": null,
  "th": "Sovereign Ark",
  "hint": "Fight 25 battles with a Sovereign Ark",
  "frag": "Last Concord admiral. At the last Eclipse she held the line while the fleet escaped. When her flagship died, the Uplink caught her. She has been holding the line ever since.",
  "interp": "The voice in the Uplink has a name. Admiral Ostrava never left her post; her mind was folded into the Ark that now commands our fleets.",
  "adv": "She never stopped fighting. Not even when there was nothing left of her but the fight.",
  "enc": [],
  "def": []
 },
 "t_h1": {
  "cat": "titan",
  "t": "Beneath the Wyrm",
  "era": "The Imitation · 1",
  "civ": "Concord salvage teams",
  "loc": "The Event Horizon Wyrm's corpse",
  "img": null,
  "th": "Eclipse Harbinger",
  "hint": "Commission an Eclipse Harbinger",
  "frag": "The schematics were found inside the Event Horizon Wyrm's corpse, etched in a material that does not reflect light. Three of the salvage team stopped sleeping after they saw them. The fourth stopped speaking.",
  "interp": "The Harbinger's plans came out of a Warden. Not guarded by it: swallowed by it, so that no one would ever build that ship. We cut them out of its body.",
  "adv": "Wardens don't eat, Commander. That Wyrm swallowed those plans so that no one would ever build this ship. And we built it anyway.",
  "enc": [
   "Commander, another page of the Harbinger's record has surfaced. I almost didn't open it."
  ],
  "def": [
   "The salvage team asked to be reassigned.",
   "All of them. As far from the Harbinger as the galaxy goes."
  ]
 },
 "t_h2": {
  "cat": "titan",
  "t": "The Heartbeat",
  "era": "The Imitation · 2",
  "civ": "Reactor telemetry",
  "loc": "The emerald reactor",
  "img": null,
  "th": "Eclipse Harbinger",
  "hint": "Fight 10 battles with an Eclipse Harbinger",
  "frag": "The reactor's rhythm matches the Void's exactly, including the pauses. It does not follow the Void. It beats a moment ahead.",
  "interp": "The Harbinger's reactor is not echoing the black hole at the galaxy's heart. It is keeping time for it.",
  "adv": "It isn't echoing the Void. It's keeping time for it.",
  "enc": [
   "Commander... the Harbinger's reactor. Listen to it."
  ],
  "def": [
   "I timed it against the Void a thousand times.",
   "It is never late. Not once. It is always a moment early, Commander. Like something counting down."
  ]
 },
 "t_h3": {
  "cat": "titan",
  "t": "The Drones Hesitate",
  "era": "The Imitation · 3",
  "civ": "Swarm telemetry",
  "loc": "The Neural Drone Swarm",
  "img": null,
  "th": "Eclipse Harbinger",
  "hint": "Fight 25 battles with an Eclipse Harbinger",
  "frag": "Telemetry: before each order the drones hold for 0.4 seconds, listening. They are waiting for a second command. Ours is not the only voice they hear.",
  "interp": "The swarm obeys us, but only after it has listened for someone else.",
  "adv": "The drones stop and listen before every order, Commander. Then they obey. One day they will hear the other voice first.",
  "enc": [
   "The Harbinger's swarm is doing something it shouldn't, Commander."
  ],
  "def": [
   "I recorded the pause and slowed it down.",
   "There is a voice in it, Commander. It is saying your name."
  ]
 },
 "t_h4": {
  "cat": "titan",
  "t": "Who Drew the Plans",
  "era": "The Imitation · 4",
  "civ": "An analysis of the last Eclipse",
  "loc": "The shadow at the Eclipse's centre",
  "img": null,
  "th": "Eclipse Harbinger",
  "hint": "Fight a world boss with an Eclipse Harbinger in your fleet",
  "frag": "Laid over a recording of the last Eclipse, the schematic matches the shadow at its centre line for line. The Harbinger was not designed by anyone in this galaxy. It is a door that can walk.",
  "interp": "The Unmade drew the Harbinger: a vessel it could leave the prison in. The Wyrm hid the plans. We found them, and we built it.",
  "adv": "The Unmade drew it, Commander. It drew itself a ship to leave in, and it waited, for an age, for someone to build it. We did.",
  "enc": [
   "Commander, I laid the Harbinger's schematic over the last Eclipse."
  ],
  "def": [
   "It isn't a weapon, Commander.",
   "It's a door. It beats like a heart because something on the other side is waiting to walk through."
  ]
 },
 "t_h5": {
  "cat": "titan",
  "t": "Bind or Awaken",
  "era": "The Imitation · 5",
  "civ": "Your choice",
  "loc": "The Harbinger's reactor",
  "img": null,
  "th": "Eclipse Harbinger",
  "hint": "Recover \"Who Drew the Plans\", then make your choice",
  "frag": "The reactor is listening. Seal it with a Warden's heart, or let it wake and hear what it has been counting toward.",
  "interp": "The choice is still open.",
  "adv": "I could seal its reactor with a Warden's heart. It would be quieter. Weaker. Or we let it wake and use what it is. I won't choose for you. I only ask that you choose knowing.",
  "enc": [],
  "def": []
 },
 "q_crown": {
  "cat": "tide",
  "t": "The Abyssal Crown",
  "era": "Every age",
  "civ": "The Carcinid",
  "loc": "The heart of the galaxy",
  "img": "art/carcinid/s_crownship.webp",
  "th": "Catastrophic",
  "frag": "Each molt, a new Crown. Each Crown, the same mind. It has been shedding its shell since before there were stars.",
  "interp": "The Abyssal Crown is the Empire's emperor: a crab the size of a moon, with a city on its back. It molts to be reborn. If it completes its molt on this side of the wall, the Empire is reborn here, with it.",
  "adv": "It isn't here to conquer us, Commander. It's here to be born somewhere safer than the Abyss. Here.",
  "enc": [
   "Commander, the Abyssal Crown has surfaced. The Great Molting has begun."
  ],
  "def": [
   "The Crown's tide is over, Commander.",
   "Whichever way it ended, the Judge was watching."
  ]
 },
 "q_0": {
  "cat": "alog",
  "t": "The Wall",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "The Leviathan · the wall cracks",
  "img": null,
  "th": "The canon",
  "frag": "We built the wall from the light of nine dead stars and set the Lanterns to watch it. Inside it we kept the first of them: a hunger with a shape. The wall was never meant to last forever. It was meant to last until you.",
  "interp": "Found while the galaxy changed around us: The Leviathan · the wall cracks. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 },
 "q_23": {
  "cat": "alog",
  "t": "The Bastion",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "Season of Aurelion",
  "img": null,
  "th": "The canon",
  "frag": "Aurelion was the wall before the wall. Every Lantern is a stone from its body. It will test you because it must know whether the ones inside the wall are worth the wall.",
  "interp": "Found while the galaxy changed around us: Season of Aurelion. The voice in every one of these records is the same.",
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
 "q_100": {
  "cat": "alog",
  "t": "The First Watch",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "Omens · comets and a ring of lights",
  "img": null,
  "th": "The canon",
  "frag": "We lit the Lanterns at the Rim so that whoever came after us would know where the edge was. If you are reading this, the edge has started to move. I was told to stay and remember. I am remembering.",
  "interp": "Found while the galaxy changed around us: Omens · comets and a ring of lights. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 },
 "q_102": {
  "cat": "alog",
  "t": "The Call Home",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "The Signal · a pulse from Nhal and Sora",
  "img": null,
  "th": "The canon",
  "frag": "We left a call in the Lantern band for the ones who would come after. If it is sounding on its own, then something has learned our voice. Answer only what you can see.",
  "interp": "Found while the galaxy changed around us: The Signal · a pulse from Nhal and Sora. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 }
}
```

> /* ---------- v703/v704 TIDE OF THE CARCINID (the owner's master prompt) ---------- v706 the story, tied into the year: beyond the Architects' outer wall lies the Abyss, a sea that runs down to the prison's floor. The Carcinid Abyssal Empire ruled it and bred the deep beasts as war mounts; the Architects took the greatest of them, the Leviathan, and made it the Warden of their wall. In Chapter 1 (the season before the tide) the Leviathan turns inward: it hears its old masters. The Empire is not conquering; something beneath the Abyss (the Unmade) is stirring, and the whole Empire is rising to flee it through the cracks. v709 the tide follows the wall breaking: last season's Leviathan hunt (Chapter 1) decides what Korvax rides in week 4: its corpse (slain) or the beast itself in chains (escaped). The Crown's tide ends one of two ways: slain (the finale, and the Abyss answers) or reborn (it escapes: the Judge counts one seal fewer held, the Seal Strain rises, and next year the Crown and Korvax return with harder shells). The run (v709): every Season of the Cube (the second season of the ten-season year), from season index 3 (1 February 2027). - Week 1, First Tides: 40 Breach Zones open (Stages 1-2), scout patrols chart our worlds. - Week 2, The Claw Admirals: 40 more; Stage 3 (Reef Fortress); the Red Claw Marshal and the Pearl Matron take the field. - Week 3, The Deep Guardians: the last 40; the Reef Tyrant and the Trench Oracle; the Trench Behemoth, the Krakenbreaker and the P

> /* ---------- v575 The Omens: every server starts at Season 1, and the first two seasons are a prologue. No super bosses yet: each week one Warden's omen shows on the map (the same marks a cracked seal leaves), the Archives keep them, and the two prologue finales are short teasers (the Leviathan's shadow passing the wall; every omen at once, the Cube's count racing, then silence). Behind the galaxy, the Judge (the Architects' last Warden) opens one more eye with every omen, and once the Ten Seals begin his hands carry the Seal Ledger: gold for a seal held, red for a seal cracked. ---------- */

> /* ---------- v579 The Eclipse: the year's verdict. The Sunday after the tenth seal, the black hole goes silent and the Judge weighs the Seal Ledger: one column of light rises where each chapter was fought (gold held, red cracked), then he gives his verdict for the whole galaxy. Seven or more seals held: Worthy (gold floods out from his palm). Four to six: Weighed (he holds the Cube still and gives us another year). Three or fewer: Found Wanting (his eyes turn red and a violet rift opens in the black hole, and stays until next year's Eclipse). ---------- */

> /* ---------- v700 the Titan Chronicles (owner: "make all titans especially the eclipse harbinger a deep part of the story" ... "Do it all") ---------- Three five-chapter stories in the Archives, one per Titan, unlocked by flying them, plus a finale. Armageddon: the six Warden hearts were given, not taken. The Sovereign Ark: the last Concord admiral lives on in its Uplink, woven the same way as the Advisor. The Eclipse Harbinger: the Unmade drew its plans, a ship it could leave the prison in; the Wyrm swallowed them to hide them. Its last chapter is a choice: Bind it (1 Titan Core: its damage -10%, the Seal Strain eases) or Awaken it (its damage +15%, the Seal Strain rises, the Judge names you at the Eclipse). Chapters open in order; each is ◆ like any record, and the shelf completes a collection. */

> /* ---------- v706 the story, rounded out (owner: "Do everything that will round out and perfect this story, i want the story and the order to make sense") ---------- - The Carcinid tide belongs to the year now: the Leviathan's hunt decides what Korvax rides, the Crown can win (escape), and its ending is weighed by the Judge (one held seal fewer) and the Seal Strain, and hardens next year's tide. - The Tide of the Carcinid in the Archives: eight records that open as the tide unfolds, ending with what answered the Crown. - The Kraken's own record ("The Many-Armed Deep") can be found again: the wild Kraken is back. - The Advisor ties the Leviathan's hunt to the tide, and opens week 4 with what Korvax is riding. */

> /* ---------- v991 a signature for the world bosses (owner: "Build it all": each world boss one attack nobody else has) ---------- Kept to the moves they already have, so no new names: The Leviathan's Sweep drags a wall of fire across the field that keeps burning behind it. The Kraken's Grab reaches out with real tentacles that coil round ships, a whirlpool opening under each, and drags them toward its maw. Gravemorn's Absolute Zero freezes every ship into a block of ice, then shatters the lot. The Void Warden's Well opens a black hole in the middle of the fleet: a lensing ring, a burning accretion disc, everything spiralling in. Voltaris's Clap: the sky goes white and lightning falls on every ship at once. Viridrax's Growth: thorned vines burst up from below and wrap the fleet. Ignaroth's Inferno: pillars of fire roar up under the ships. Auricor's Judgement: columns of light come down on each ship, with a halo ringing as they land. */

> /* ---------- v925 the Great Stars: Starlanes and the alliance's stars ---------- Owner: "We need to add efficient flights to the stars, and on alliance page it should show all held star wonders". Starlanes: the Architects' lanes run to every Great Star. Any flight to or from one is 40% quicker and burns half the gas; to or from a star your own alliance holds, 60% quicker and a quarter of the gas (stationing, reinforcing and coming home). */

> /* ---------- v884 THE HOLLOW CHOIR, phase III: The Harvest Begins (switched off for players, like the rest of the Choir) ---------- From week 3 a Star Harvester comes for every Great Star, one every 6 hours, Rim first. It parks beside its star and drains it: 48 hours to drink one dry (36 while the Pale Cantor conducts the harvest). A star drained to nothing goes dark for the rest of the season: its holders lose its bonus and its starlight, and on the map it is an eclipse. Every living Harvester sends an extraction convoy home every 3 hours; each one a commander intercepts gives back 3% of its star's light. Break a Harvester (10 sections, two at a time for the star's own holders) and its star heals over the next day; everyone who struck it while the star still burned can claim Starsaver. The Pale Cantor (from day 2.5 of the week, 30 sections): while it sings every Harvester drains half again as fast. The Star Eater (from day 4, 40 sections): it comes for one burning star and swallows it whole 60 hours later unless it is broken. Shared record event/hc_hv {k, h: {i: {hp, dead, hit, rf}}, b: {c: {hp, dead, hit}, e: {hp, dead, hit}}} under lock + compare-and-set. New units: Star Harvester, Gravity Weaver, the Pale Cantor, the Star Eater; materials Dead Star Core, Gravitational Alloy and the Pale Cantor Relic. All lore and Advisor lines are drafts awaiting the owner's approval; none are voiced. */

> /* ---------- v887 THE HOLLOW CHOIR, phase IV: The Choir Awakens, and The Last Light (switched off for players, like the rest) ---------- Week 4. An Eclipse Gate tears open beyond the Rim. Oblivion Arks come through it, one every 8 hours, and sail for the Core (40 hours); every Ark that makes it makes the whole Choir 4% stronger for the rest of the season. Day 1: the First Silence comes through and holds the Gate open; while it stands the Gate can't be touched. Break it, then break the Gate (30 sections) and no more Arks come. Day 3.5: the Choir Sovereign arrives. Its shields feed on the dark: the less of the galaxy's light is relit, the harder it is to break. When the Sovereign falls, The Last Light: every dead star relights (Silent Stars and harvested Great Stars), the Choir withdraws, and everyone who struck it claims a Sovereign Heart Fragment and a Nullbreaker Equipment Cache. Shared record event/hc_aw {k, ark: {j: {hp, dead, de, hit}}, b: {fs|gate|sov: {hp, dead, de, hit}}} under lock + compare-and-set. All lore and Advisor lines are drafts awaiting the owner's approval; none are voiced. */

> /* ---------- v891 the dark galaxy (owner: the stars should go out with the Choir, not just the Great Stars). While the Choir is here the background sky goes out star by star, spreading from the Eclipse Gate's side of the sky: a little each week, more for every Great Star the Harvesters put out, more for every Oblivion Ark that lands; the light the players gather holds some of it back. The nebulae fade and the binary suns beyond the rim die one by one. At the Last Light it all comes back, slowly, as a sweep across the sky. ---------- */

> /* ---------- v892 the Rim Lanterns (owner: the five binary suns off the edge of the map should be part of the map and the story, and as beautiful as the twelve Great Stars). Each sun is now a full Great-Star body: a churning surface, coronas, rays, prominence loops with matter running along them, and eruptions. They have names and a story, a card when tapped, a place in the Finder, and they are the first lights the Hollow Choir puts out; they come back at the Last Light. ---------- */

> /* ---------- v1014 the Titan ladder; Efficient fight at the Great Stars (owner: "Titans after cube destroyer should be scaled more expensive" -> "Raise price and power"; "No efficient flights thats select combat ships for 110% win rate, players should have that option when attacking a star") ---------- THE LADDER: the Titan-class ships listed after the Cube Destroyer (◆ 10M) were cheaper and far weaker than it. Each now costs about 40% more than the one before, and its weapons, shields and hull grow by the same factor as its price, so each step up is a stronger ship: Discovery 14M, Armageddon 19.6M, Sovereign Ark 27.4M, Eclipse Harbinger 38.4M, Nullbreaker 53.8M (metal/crystal/gas in their old mix). Ships already built get the new strength too. THE STARS: the Great Star attack screen gets the same "⚡ Efficient fight" button as pirates, pyramids and worlds: the smallest share of your warships that wins every test battle against the star's defenders made 10% stronger. */

> /* ---------- Vaelthar, the Celestial Ruin (owner's art, assets/bosses/vaelthar/ref): a cosmic dragon deity in obsidian-violet scale with ornate gold plating and glowing violet sigils, great wings of luminous energy membrane, a radiant core in its chest, and behind its back an enormous celestial wheel: a gold outer ring with six stabilizer nodes, counter-rotating inner rings of engraved runes, spokes, floating glyph shards and a central focusing aperture, tied to the dragon by violet lightning. Moves: claw (Astral Claw), wing (Divine Wingstorm), judge (Celestial Judgment: rune circles fire bolts), seal (Golden Seal), rebirth (Celestial Rebirth), annihilate (Divine Annihilation, the full sequence: warning, rune ignition, accumulation, alignment, the beam, aftermath), hit. drive(name, f) pins a move to a progress (the galaxy map plays the event from the shared clock); stab[i] = 0 disables a stabilizer; crack (0..1) fractures the wheel (Final Eclipse). ---------- */

> /* ---------- v878 INVASION IV: THE HOLLOW CHOIR, phase I: The Silent Stars (the owner's master prompt, built in phases) ---------- Owner: master prompt "Invasion Season IV — The Hollow Choir, Season of the Dead Stars", then "In phases", "You'll send paintings", "Fit into 4 weeks", "Next free slot". An extradimensional intelligence from beyond the Aetherion network that harvests stars. It heard the reopened gateway. Runs in seaCyc 9 from the first year after the Aetherion saga (the gateway opens Feb 2028), so the first run is the season of 6 Nov 2028; never next to another invasion. Players see nothing until docs/version.json carries "f": {"hc": 1}; the owner previews any week (S.hcPrev, the hub or the Battle Lab). Phase I builds week 1: Silent Stars to investigate (no combat: each yields an intercepted transmission), Null Fragment drifts guarded by Null Seekers, Choir scout patrols (Seekers and an Eclipse Reaver), the week's investigation orders, Null Fragments and Dimensional Residue, two Archive records and the first Advisor lines. The ships are built in code (obsidian, bone-white ceramic, weathered silver, pale white-gold light, a little ultraviolet) until the owner's paintings arrive. All Choir lore and lines here are drafts for the owner's approval; none are voiced yet. */

> /* ---------- Chapter 6, Eclipse: the black hole's light dies and the galaxy darkens, the Wyrm's segments break loose and spiral out to hunt, then come home and coil round the door again ---------- */

> /* ---------- Chapter 7, Aeon Fracture: time stutters past the Rim, crystal shock rings freeze space in their wake and show older Eclipses, then time runs backwards into the point where Aexion tears through ---------- */

> /* ---------- v718 the Harbinger's heartbeat (owner: "Build all": a heartbeat sound, its name pulsing, other ships reacting, the awakened heart speeding up toward the Eclipse) ---------- - harbPeriod(): one beat every 1.15 s (52 a minute). Bound with a Warden's heart: slower (1.45 s). Awakened: it quickens across the year as the Eclipse approaches, down to .68 s (88 a minute) in its last days. - harbBeat(): a low double thump (lub-dub), synthesised, on the sound-effects bus. - In any battle with a Harbinger on the field its heart beats under the fight; when it is ours the enemy hesitates, and she says so. - Wherever the words "Eclipse Harbinger" appear, they pulse emerald in time with that heart, and the first time the name shows on a screen (at most every 8 s, never in a battle) the heart beats once, softly. */

> /* ---------- v595 the Sovereign Ark and the Eclipse Harbinger, remastered (owner: "the last ships, they need to be unique and breathtaking with popping details and HDR"). Each attack is its own staged shot in the battle's beam pipeline (b.beams, ti = two letters), timed in battle time so slow motion and pause apply; a hidden volley still lands the damage at the right moment. Sovereign Ark SL Imperial Lance: gold sparks gather at the prow while running lights race along the hull, then twin white-hot beams wrapped in a gold helix with pulses running down them; the target's shield breaks into gold hex shards SW Fleet Command: a gold command wave and uplink lines to every friendly squadron, then a strike wing of gold- trimmed fighters launches from both hangars, strafes the enemy and peels away Eclipse Harbinger HP Eclipse Pulse: six arms focus violet and emerald beams into one point where a black eclipse with an emerald corona forms, flies to the target and implodes into an emerald blast with violet lightning HS Neural Swarm: drones pour out of the reactor, linked by a neural web, weave out to up to six formations and burst HT arm-tip lasers converging from all six arms ---------- */

> /* ---------- v600 the Titans' arsenal, second pass (owner: "the drones need a brighter green glow, a cooler swarm animation and a drone detonation animation; Sovereign Ark's weapons should be more varied, more unique, worth the wait and the grind"). Eclipse Harbinger HS Neural Swarm v2: drones spiral out of the reactor in a vortex, lock into a turning halo round the hull, pour out in sinuous ribbons with light running along the neural web, circle each target in a tightening spiral and detonate: white flash, emerald shockwave, spark shards, violet crackle, chained to the last blast Sovereign Ark it turns through three main guns, one per salvo: SL Imperial Lance (v595) SB Solar Broadside: gun ports ripple down the hull, gold plasma comets, a gold sunburst on every hit SH Halo of Judgment: twelve motes gather into a turning golden halo, then launch as seeker lances that curve onto the enemy and strike with cross-shaped star flares SP Gilded Flak (point defence): gold tracer streams and flak bursts ---------- */

> /* ---------- v886 the Choir sculpted after the owner's paintings (tools/sculpt/hc_*.py -> docs/art/hc/m/<class>.bin, with a gold glow layer <class>_g.bin): the Null Seeker, Eclipse Reaver, Void Lancer, Star Harvester, Pale Cantor and Star Eater. Each class loads its own file the first time it is built; until then (or if it fails) the code-built hull stands in. The pulsing gold fractures and the violet-gold sheen are drawn over the sculpts live, as over the code-built hulls. ---------- */

> /* ---------- v970 the Titans' fights given a voice (owner: "All of the titans lore is built in? All voiced?", then "Build it all and make it fit logically") ---------- The Advisor opens every Titan fight with a line of its own (two for each form, from its lore and how it is beaten), and she reacts to the fight's two turning points, "It grows enraged" and "The last stand", in that Titan's terms. The two fights that open with a transformation (the Eclipse Arbiter's, the Abyssal Tempest's) open on her watching it happen. */

> /* ---------- v980 Shivara's second form remastered after the painting (owner: "shivara second form has 4 arms, make sure their are using pose and elements faithfully in his remaster, make him look amazing", "Build it all") ---------- The Eclipse Arbiter stands as painted: the great flaming trident raised in his right upper fist, a violet singularity held up in a ring of gold on his left upper hand, his right lower hand thrust at you with fire in its palm, the burning scimitar low across his body in his left lower fist. Every arm moves at shoulder, elbow and wrist, every finger at the knuckle and the middle joint (tools/sculpt/shv_arm.py), and each attack is thrown by the arm that holds its weapon: Eclipse Judgment: he lifts the trident high and drives it down at the fleet; red-violet lightning falls on the ships one after another. Gravitational Collapse: he draws the singularity back and hurls it; it grows over the fleet, drags the ships in and collapses. Dark Celestial Nova: he pulls the fire to his chest and thrusts the open palm at you; a wave of fire pours over the fleet. Reality Suppression: all four arms rise as he roars; the scimitar sweeps across the whole field and tears reality open along the cut. Between strikes he is never still: a slow breath, the cape and sash moving, the trunk swaying, ears fanning, the open fingers flexing round the fire and the orb, the trident and the blade shifting in his fists; heavy hits make him stagger. */

> /* ---------- v823 the Eclipse Harbinger, more of it (owner: "Need more Eclipse Harbinger lines please, this ship needs to be super important ... Also want to give it another unique 4 pylon laser attack"; "Building it all, whatever is most logical"). The Eclipse Cage (HC): on every 4th main volley (every 3rd when awakened) four reactor pylons leave its arms in time with its heart, take the corners of a square round the enemy, close a cage of violet and emerald beams, fire inward, and the point they meet collapses into a small eclipse that bursts. It is a staging of the Harbinger's own main gun: the volley's damage lands as before. Ten new lines (approved as drafted): sending it out, on the base, after a win or a loss, a long-range sighting, awakened near the Eclipse, bound. */

> /* ---------- v1015 a gentler Titan ladder (owner: "re scale the titans pricing to be more balanced it seems like they get way to pricey") ---------- v1014 climbed ~40% a step (the Nullbreaker cost 53.8M, over five Cube Destroyers). Now each Titan after the Cube Destroyer (10M) costs about 15% more than the one before, so the top Titan is twice a Cube Destroyer: Discovery 11.5M, Armageddon 13.2M, Sovereign Ark 15.2M, Eclipse Harbinger 17.5M, Nullbreaker 20M. Power still grows with the price, from each ship's original stats (v1014's factor is undone first), so each step up is still a stronger ship. */

> /* ---------- v1016 the Titan line in order, an even gentler ladder (owner: "Discovery should be before cube destroyer and try en even gentler scaling") ---------- The Discovery now comes BEFORE the Cube Destroyer, at its original price and strength (4.9M). After the Cube Destroyer (10M) each Titan costs about 8% more than the one before: Armageddon 10.8M, Sovereign Ark 11.7M, Eclipse Harbinger 12.6M, Nullbreaker 13.6M. Power still grows with the price, from each ship's original stats (earlier ladders are undone first). */

## FIN_EV ecl
```json
{
 "ch": 11,
 "typ": "eclipse",
 "n": "The Eclipse",
 "chap": "The Verdict",
 "ic": "◐",
 "col": "#d8c8ff",
 "set": 2700000,
 "d": "The year's end. The black hole goes silent, and the Judge weighs every seal the galaxy held or lost, then gives his verdict.",
 "st": [
  [
   0,
   "silence",
   "The Silence",
   "The black hole's light goes out, and the galaxy dims."
  ],
  [
   600000,
   "weigh",
   "The Weighing",
   "A column of light rises where each of the year's ten chapters was fought: gold for a seal held, red for a seal cracked."
  ],
  [
   1800000,
   "verdict",
   "The Verdict",
   "Seven or more seals held: Worthy. Four to six: Weighed. Three or fewer: Found Wanting."
  ]
 ]
}
```
