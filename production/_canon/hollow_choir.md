# Raw canon extract: hollow_choir (game v1030, extracted 2026-12-05)

Source: the live build docs/index.html (v1030). Data tables, Archive records and design notes, verbatim.

## HC_WEEKS
```json
[
 [
  "The Silent Stars",
  "Stars are going out across the galaxy, one at a time. Navigation arrays fail near them, and something is answering a signal nobody sent on purpose."
 ],
 [
  "The Spires Descend",
  "Null Spires have come down out of the dark. Each one holds a zone of silence around it, and each is shielded by three anchors that must fall together."
 ],
 [
  "The Harvest Begins",
  "Star Harvesters have come for the Great Stars. Each one drinks its star's light; a star drained dry goes dark. Break the Harvesters, stop their convoys, and silence the Pale Cantor before the Star Eater arrives."
 ],
 [
  "The Choir Awakens",
  "An Eclipse Gate has opened beyond the Rim. Oblivion Arks are sailing for the Core, the First Silence holds the Gate, and behind it the Choir Sovereign is coming. Break them, and bring back the light."
 ]
]
```

## HC_SAY
```json
{
 "intro": [
  "Commander, stars are going out. Not dying. Going out, as if someone switched them off.",
  "Our navigation arrays fail near every one of them, and there's a signal in the dark where they used to be.",
  "The Signal we've been hearing since the first year was never one way. Something answered it. I think it has found us."
 ],
 "inv": "There's nothing left of that star, Commander. Not even a corpse. Just a hole the shape of its light.",
 "frag": "These fragments aren't debris. They were made. And they're still warm.",
 "pat": "Their scouts don't fight like soldiers, Commander. They fight like they're taking measurements.",
 "dec": "I've decoded it. I don't like what it says, and I like even less that it was meant to be heard.",
 "spire": "Commander, something just came down out of the dark. A spire. Space around it has gone quiet.",
 "anc": "One anchor is down. Its shield is still holding on the other two. We need all three at once.",
 "open": "The shield is down! Every fleet we have, hit the Spire now, before the anchors rebuild!",
 "fall": "The Spire is falling, Commander. Listen. The silence around it is lifting.",
 "song": "The Harbinger is singing back to them, Commander. I don't know how it knows the words.",
 "learn": "They're learning us, Commander. Whatever we send most, they're ready for.",
 "harv": [
  "Commander, something has latched onto a Great Star. It's drinking the light straight out of it.",
  "Every Harvester sends its stolen light home in convoys. Stop them and some of it comes back."
 ],
 "conv": "Convoy down. Some of that light is finding its way home.",
 "hvbreak": "The Harvester's broken, Commander. The star is breathing again.",
 "dark": "A Great Star just went out, Commander. I watched it happen. There's nothing where it was but a ring of gold.",
 "cantor": "Do you hear that? One note, held forever. The Harvesters are drinking in time to it.",
 "cfall": "The note has stopped. The Harvesters have lost their rhythm.",
 "eater": "Commander, a ship just arrived that is bigger than the star it's sailing toward. It's opening.",
 "efall": "It's breaking apart, and the star is still burning. Whatever that thing was, it went hungry today.",
 "gate": [
  "Commander, something has torn open beyond the Rim. A ring, and through it... no stars. None at all.",
  "Ships are coming through it. Big ones. They're heading for the Core."
 ],
 "ark": "An Ark made it to the Core, Commander. I can feel the whole Choir get a little louder.",
 "fs": "The First Silence is through the Gate. It's holding it open. Nothing else gets closed while that thing stands.",
 "fsfall": "The First Silence is breaking up. The Gate is exposed. We can close it.",
 "gfall": "The Gate is closing. No more Arks, Commander. Whatever's on the other side stays there.",
 "sov": "Commander... it's here. The Sovereign. Everything the Choir has ever sung, it sings at once. Its shields are drinking the dark. The more light we bring back, the weaker they get.",
 "sovfall": "It's falling. Commander, look at the stars."
}
```

## HC_FRAGS
```json
[
 {
  "id": "hf0",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 0,
  "lvl": 27,
  "r": 72.41,
  "a0": 4.2,
  "name": "Null Drift Ae-200"
 },
 {
  "id": "hf1",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 1,
  "lvl": 25,
  "r": 100.56,
  "a0": 1.0368,
  "name": "Null Drift Ou-207"
 },
 {
  "id": "hf2",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 2,
  "lvl": 24,
  "r": 122.4,
  "a0": 4.1567,
  "name": "Null Drift Ix-214"
 },
 {
  "id": "hf3",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 3,
  "lvl": 18,
  "r": 140.89,
  "a0": 0.9935,
  "name": "Null Drift Ul-221"
 },
 {
  "id": "hf4",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 4,
  "lvl": 17,
  "r": 157.22,
  "a0": 4.1134,
  "name": "Null Drift Eo-228"
 },
 {
  "id": "hf5",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 5,
  "lvl": 20,
  "r": 172.01,
  "a0": 0.9502,
  "name": "Null Drift Ya-235"
 },
 {
  "id": "hf6",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 6,
  "lvl": 19,
  "r": 185.62,
  "a0": 4.0702,
  "name": "Null Drift Ae-242"
 },
 {
  "id": "hf7",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 7,
  "lvl": 18,
  "r": 198.3,
  "a0": 0.9069,
  "name": "Null Drift Ou-249"
 },
 {
  "id": "hf8",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 8,
  "lvl": 12,
  "r": 210.22,
  "a0": 4.0269,
  "name": "Null Drift Ix-256"
 },
 {
  "id": "hf9",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 9,
  "lvl": 15,
  "r": 221.5,
  "a0": 0.8636,
  "name": "Null Drift Ul-263"
 },
 {
  "id": "hf10",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 10,
  "lvl": 14,
  "r": 232.23,
  "a0": 3.9836,
  "name": "Null Drift Eo-270"
 },
 {
  "id": "hf11",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 11,
  "lvl": 13,
  "r": 242.49,
  "a0": 0.8204,
  "name": "Null Drift Ya-277"
 },
 {
  "id": "hf12",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 12,
  "lvl": 12,
  "r": 252.33,
  "a0": 3.9403,
  "name": "Null Drift Ae-284"
 },
 {
  "id": "hf13",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 13,
  "lvl": 15,
  "r": 261.8,
  "a0": 0.7771,
  "name": "Null Drift Ou-291"
 },
 {
  "id": "hf14",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 14,
  "lvl": 14,
  "r": 270.94,
  "a0": 3.897,
  "name": "Null Drift Ix-298"
 },
 {
  "id": "hf15",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 15,
  "lvl": 8,
  "r": 279.78,
  "a0": 0.7338,
  "name": "Null Drift Ul-305"
 },
 {
  "id": "hf16",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 16,
  "lvl": 7,
  "r": 288.35,
  "a0": 3.8538,
  "name": "Null Drift Eo-312"
 },
 {
  "id": "hf17",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 17,
  "lvl": 10,
  "r": 296.67,
  "a0": 0.6905,
  "name": "Null Drift Ya-319"
 },
 {
  "id": "hf18",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 18,
  "lvl": 9,
  "r": 304.76,
  "a0": 3.8105,
  "name": "Null Drift Ae-326"
 },
 {
  "id": "hf19",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 19,
  "lvl": 8,
  "r": 312.65,
  "a0": 0.6472,
  "name": "Null Drift Ou-333"
 },
 {
  "id": "hf20",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 20,
  "lvl": 7,
  "r": 320.34,
  "a0": 3.7672,
  "name": "Null Drift Ix-340"
 },
 {
  "id": "hf21",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 21,
  "lvl": 10,
  "r": 327.85,
  "a0": 0.604,
  "name": "Null Drift Ul-347"
 },
 {
  "id": "hf22",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 22,
  "lvl": 9,
  "r": 335.2,
  "a0": 3.7239,
  "name": "Null Drift Eo-354"
 },
 {
  "id": "hf23",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 23,
  "lvl": 8,
  "r": 342.38,
  "a0": 0.5607,
  "name": "Null Drift Ya-361"
 },
 {
  "id": "hf24",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 24,
  "lvl": 7,
  "r": 349.42,
  "a0": 3.6806,
  "name": "Null Drift Ae-368"
 },
 {
  "id": "hf25",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 25,
  "lvl": 5,
  "r": 356.32,
  "a0": 0.5174,
  "name": "Null Drift Ou-375"
 },
 {
  "id": "hf26",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 26,
  "lvl": 4,
  "r": 363.09,
  "a0": 3.6373,
  "name": "Null Drift Ix-382"
 },
 {
  "id": "hf27",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 27,
  "lvl": 3,
  "r": 369.73,
  "a0": 0.4741,
  "name": "Null Drift Ul-389"
 },
 {
  "id": "hf28",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 28,
  "lvl": 2,
  "r": 376.26,
  "a0": 3.5941,
  "name": "Null Drift Eo-396"
 },
 {
  "id": "hf29",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 29,
  "lvl": 5,
  "r": 382.67,
  "a0": 0.4308,
  "name": "Null Drift Ya-403"
 },
 {
  "id": "hf30",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 30,
  "lvl": 4,
  "r": 388.98,
  "a0": 3.5508,
  "name": "Null Drift Ae-410"
 },
 {
  "id": "hf31",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 31,
  "lvl": 3,
  "r": 395.19,
  "a0": 0.3876,
  "name": "Null Drift Ou-417"
 },
 {
  "id": "hf32",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 32,
  "lvl": 2,
  "r": 401.3,
  "a0": 3.5075,
  "name": "Null Drift Ix-424"
 },
 {
  "id": "hf33",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 33,
  "lvl": 5,
  "r": 407.32,
  "a0": 0.3443,
  "name": "Null Drift Ul-431"
 },
 {
  "id": "hf34",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 34,
  "lvl": 4,
  "r": 413.26,
  "a0": 3.4642,
  "name": "Null Drift Eo-438"
 },
 {
  "id": "hf35",
  "kind": "pirate",
  "mon": "hcfrag",
  "hj": 35,
  "lvl": 3,
  "r": 419.11,
  "a0": 0.301,
  "name": "Null Drift Ya-445"
 }
]
```

## HC_ANCS
```json
[
 {
  "id": "hs0a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 0,
  "ai": 0,
  "lvl": 24,
  "r": 134.12,
  "a0": 2.7,
  "name": "Null Spire Aletheia · Anchor A"
 },
 {
  "id": "hs0a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 0,
  "ai": 1,
  "lvl": 24,
  "r": 134.12,
  "a0": 2.7,
  "name": "Null Spire Aletheia · Anchor B"
 },
 {
  "id": "hs0a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 0,
  "ai": 2,
  "lvl": 24,
  "r": 134.12,
  "a0": 2.7,
  "name": "Null Spire Aletheia · Anchor C"
 },
 {
  "id": "hs1a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 1,
  "ai": 0,
  "lvl": 17,
  "r": 212.09,
  "a0": 5.82,
  "name": "Null Spire Cantus · Anchor A"
 },
 {
  "id": "hs1a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 1,
  "ai": 1,
  "lvl": 17,
  "r": 212.09,
  "a0": 5.82,
  "name": "Null Spire Cantus · Anchor B"
 },
 {
  "id": "hs1a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 1,
  "ai": 2,
  "lvl": 17,
  "r": 212.09,
  "a0": 5.82,
  "name": "Null Spire Cantus · Anchor C"
 },
 {
  "id": "hs2a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 2,
  "ai": 0,
  "lvl": 16,
  "r": 268.29,
  "a0": 2.6567,
  "name": "Null Spire Vesper · Anchor A"
 },
 {
  "id": "hs2a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 2,
  "ai": 1,
  "lvl": 16,
  "r": 268.29,
  "a0": 2.6567,
  "name": "Null Spire Vesper · Anchor B"
 },
 {
  "id": "hs2a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 2,
  "ai": 2,
  "lvl": 16,
  "r": 268.29,
  "a0": 2.6567,
  "name": "Null Spire Vesper · Anchor C"
 },
 {
  "id": "hs3a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 3,
  "ai": 0,
  "lvl": 10,
  "r": 314.6,
  "a0": 5.7767,
  "name": "Null Spire Tacet · Anchor A"
 },
 {
  "id": "hs3a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 3,
  "ai": 1,
  "lvl": 10,
  "r": 314.6,
  "a0": 5.7767,
  "name": "Null Spire Tacet · Anchor B"
 },
 {
  "id": "hs3a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 3,
  "ai": 2,
  "lvl": 10,
  "r": 314.6,
  "a0": 5.7767,
  "name": "Null Spire Tacet · Anchor C"
 },
 {
  "id": "hs4a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 4,
  "ai": 0,
  "lvl": 4,
  "r": 354.92,
  "a0": 2.6134,
  "name": "Null Spire Requiem · Anchor A"
 },
 {
  "id": "hs4a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 4,
  "ai": 1,
  "lvl": 4,
  "r": 354.92,
  "a0": 2.6134,
  "name": "Null Spire Requiem · Anchor B"
 },
 {
  "id": "hs4a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 4,
  "ai": 2,
  "lvl": 4,
  "r": 354.92,
  "a0": 2.6134,
  "name": "Null Spire Requiem · Anchor C"
 },
 {
  "id": "hs5a0",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 5,
  "ai": 0,
  "lvl": 7,
  "r": 391.11,
  "a0": 5.7334,
  "name": "Null Spire Nadir · Anchor A"
 },
 {
  "id": "hs5a1",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 5,
  "ai": 1,
  "lvl": 7,
  "r": 391.11,
  "a0": 5.7334,
  "name": "Null Spire Nadir · Anchor B"
 },
 {
  "id": "hs5a2",
  "kind": "pirate",
  "mon": "hcanc",
  "hj": 5,
  "ai": 2,
  "lvl": 7,
  "r": 391.11,
  "a0": 5.7334,
  "name": "Null Spire Nadir · Anchor C"
 }
]
```

## HC_ANOMS
```json
[
 {
  "id": "ha0",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 0,
  "lvl": 22,
  "r": 90.21,
  "a0": 5.9,
  "name": "Silent Star Merak I"
 },
 {
  "id": "ha1",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 1,
  "lvl": 20,
  "r": 138.6,
  "a0": 2.7368,
  "name": "Silent Star Tureis I"
 },
 {
  "id": "ha2",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 2,
  "lvl": 19,
  "r": 174.02,
  "a0": 5.8567,
  "name": "Silent Star Alhena I"
 },
 {
  "id": "ha3",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 3,
  "lvl": 13,
  "r": 203.37,
  "a0": 2.6935,
  "name": "Silent Star Sadal I"
 },
 {
  "id": "ha4",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 4,
  "lvl": 12,
  "r": 228.98,
  "a0": 5.8134,
  "name": "Silent Star Kaus I"
 },
 {
  "id": "ha5",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 5,
  "lvl": 15,
  "r": 252,
  "a0": 2.6502,
  "name": "Silent Star Nunki I"
 },
 {
  "id": "ha6",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 6,
  "lvl": 14,
  "r": 273.09,
  "a0": 5.7702,
  "name": "Silent Star Zaniah I"
 },
 {
  "id": "ha7",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 7,
  "lvl": 8,
  "r": 292.66,
  "a0": 2.6069,
  "name": "Silent Star Aludra I"
 },
 {
  "id": "ha8",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 8,
  "lvl": 7,
  "r": 311.01,
  "a0": 5.7269,
  "name": "Silent Star Merak II"
 },
 {
  "id": "ha9",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 9,
  "lvl": 10,
  "r": 328.33,
  "a0": 2.5636,
  "name": "Silent Star Tureis II"
 },
 {
  "id": "ha10",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 10,
  "lvl": 9,
  "r": 344.78,
  "a0": 5.6836,
  "name": "Silent Star Alhena II"
 },
 {
  "id": "ha11",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 11,
  "lvl": 3,
  "r": 360.48,
  "a0": 2.5204,
  "name": "Silent Star Sadal II"
 },
 {
  "id": "ha12",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 12,
  "lvl": 2,
  "r": 375.52,
  "a0": 5.6403,
  "name": "Silent Star Kaus II"
 },
 {
  "id": "ha13",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 13,
  "lvl": 5,
  "r": 389.99,
  "a0": 2.4771,
  "name": "Silent Star Nunki II"
 },
 {
  "id": "ha14",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 14,
  "lvl": 4,
  "r": 403.94,
  "a0": 5.597,
  "name": "Silent Star Zaniah II"
 },
 {
  "id": "ha15",
  "kind": "pirate",
  "mon": "hcanom",
  "hj": 15,
  "lvl": 3,
  "r": 417.42,
  "a0": 2.4338,
  "name": "Silent Star Aludra II"
 }
]
```

## HC_SPIRES
```json
[
 {
  "id": "hs0",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 0,
  "lvl": 26,
  "r": 134.12,
  "a0": 2.7,
  "name": "Null Spire Aletheia"
 },
 {
  "id": "hs1",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 1,
  "lvl": 19,
  "r": 212.09,
  "a0": 5.82,
  "name": "Null Spire Cantus"
 },
 {
  "id": "hs2",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 2,
  "lvl": 18,
  "r": 268.29,
  "a0": 2.6567,
  "name": "Null Spire Vesper"
 },
 {
  "id": "hs3",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 3,
  "lvl": 12,
  "r": 314.6,
  "a0": 5.7767,
  "name": "Null Spire Tacet"
 },
 {
  "id": "hs4",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 4,
  "lvl": 6,
  "r": 354.92,
  "a0": 2.6134,
  "name": "Null Spire Requiem"
 },
 {
  "id": "hs5",
  "kind": "pirate",
  "mon": "hcspire",
  "hj": 5,
  "lvl": 9,
  "r": 391.11,
  "a0": 5.7334,
  "name": "Null Spire Nadir"
 }
]
```

## HC_OBJ
```json
[
 [
  "anom",
  "Investigate 3 Silent Stars",
  3,
  6,
  {
   "nullf": 4
  }
 ],
 [
  "frag",
  "Salvage 3 Null Fragment drifts",
  3,
  10,
  {
   "nullf": 10
  }
 ],
 [
  "pat",
  "Destroy 2 Choir scout patrols",
  2,
  8,
  {
   "resid": 4
  }
 ],
 [
  "sig",
  "Decode 2 intercepted transmissions",
  2,
  8,
  {
   "resid": 3
  }
 ]
]
```

## HC_OBJ2
```json
[
 [
  "anc",
  "Break 3 resonance anchors",
  3,
  10,
  {
   "resid": 6
  }
 ],
 [
  "spire",
  "Strike a Null Spire while its shield is down",
  1,
  15,
  {
   "reson": 4
  }
 ],
 [
  "pat",
  "Destroy 2 Choir scout patrols",
  2,
  8,
  {
   "resid": 4
  }
 ],
 [
  "anom",
  "Investigate 2 Silent Stars",
  2,
  6,
  {
   "nullf": 4
  }
 ]
]
```

## HC_OBJ3
```json
[
 [
  "conv",
  "Intercept 3 extraction convoys",
  3,
  10,
  {
   "deadcore": 4
  }
 ],
 [
  "harv",
  "Strike a Star Harvester twice",
  2,
  12,
  {
   "alloy": 4
  }
 ],
 [
  "boss",
  "Strike the Pale Cantor or the Star Eater",
  1,
  15,
  {
   "reson": 4
  }
 ],
 [
  "anc",
  "Break 2 resonance anchors",
  2,
  8,
  {
   "resid": 4
  }
 ]
]
```

## HC_OBJ4
```json
[
 [
  "ark",
  "Strike 3 Oblivion Arks",
  3,
  12,
  {
   "circuit": 4
  }
 ],
 [
  "fs",
  "Strike the First Silence or the Gate",
  2,
  15,
  {
   "reactor": 3
  }
 ],
 [
  "sov",
  "Strike the Choir Sovereign",
  1,
  20,
  {
   "reson": 6
  }
 ],
 [
  "conv",
  "Intercept 2 extraction convoys",
  2,
  10,
  {
   "deadcore": 4
  }
 ]
]
```

## HCB_BOSS
```json
{
 "hcsov": "The Sovereign opens the eclipse",
 "hcfs": "The First Silence turns its black sun on you",
 "hccantor": "The Pale Cantor begins to sing",
 "hceater": "The Star Eater opens its maw",
 "hcgate": "The Eclipse Gate sings",
 "hcspire": "The Null Spire begins its hymn"
}
```

## Archive records (9)
```json
{
 "h_choir": {
  "cat": "choir",
  "t": "A Song With No Singer",
  "era": "This season",
  "civ": "Unknown, from beyond every known gate",
  "loc": "Around the silent stars",
  "img": null,
  "th": "Catastrophic",
  "frag": "Their ships make no sound and leave no wake. Our sensors hear them anyway, as a chord just below hearing.",
  "interp": "The first Hollow Choir vessels are scouts: crescent hulls of black glass and bone-white ceramic that move without engines, hung in gravity like ornaments. They gather around dying stars and take measurements, then move on to the next. They do not answer hails. Our sensors render their signals as a low, unbroken chord, and the crews who listen too long have started calling them a choir.",
  "adv": "They're not here to take our worlds, Commander. Not yet. They're here to take the light we live by.",
  "enc": [
   "Commander, our sensors are picking up a sound from their ships. Like singing, far away."
  ],
  "def": [
   "We've destroyed enough of their scouts to see the pattern, Commander.",
   "They're not scouting us. They're surveying the stars. Like a harvest crew walking the field."
  ]
 },
 "h_spires": {
  "cat": "choir",
  "t": "The Spires",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "Wherever the stars went out",
  "img": null,
  "th": "Catastrophic",
  "frag": "Every Spire stands where a star used to be. Every one is listening to the others.",
  "interp": "The Null Spires are not weapons. They are instruments: each one hums at a pitch that silences the space around it, and together they are tuned to one another across the galaxy. Break the three anchors that hold a Spire in tune and it falls silent, and so does the zone around it.",
  "adv": "Three anchors, one Spire, fifteen minutes. They built something that can only be broken by people who trust each other, Commander. I hope that was a mistake on their part.",
  "enc": [
   "Commander, an anchor broke and the Spire's pitch dropped. It's tuned to the others. They're all one instrument."
  ],
  "def": [
   "The Spire fell, and the silence round it lifted.",
   "Somewhere far away, the others went off key."
  ]
 },
 "x_gs1": {
  "cat": "gstars",
  "t": "Ember of Kesh",
  "era": "Older than the Concord",
  "civ": "Guarded by The Moth Choir",
  "loc": "Layer 1 · The Rim",
  "img": "art/gs/p_ember.webp",
  "th": "Low",
  "frag": "It is dying the way old kings die: slowly, and taking everything warm with it.",
  "interp": "A swollen red giant near the end of its life, mottled with spots the size of worlds. Solar Moths circle it endlessly, drunk on its light. Its light gives the alliance that holds it +5% gathering speed.",
  "adv": "The Ember of Kesh. It's dying, slowly. The moths don't seem to mind.",
  "enc": [
   "The Solar Moths never leave the Ember. They will die with it."
  ],
  "def": [
   "Claimed for your alliance.",
   "Its light is yours while you hold it."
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
 "h_cantor": {
  "cat": "choir",
  "t": "The Pale Cantor",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "High over the third layer",
  "img": "art/hc/b_cantor.webp",
  "th": "Catastrophic",
  "frag": "One note, held forever. Everything the Choir does is in time with it.",
  "interp": "The Pale Cantor is the Choir's conductor. It does not fight so much as keep time: while it sings, every Harvester in the galaxy drinks half again as fast, in rhythm with its one held note. Silence it and the harvest stumbles.",
  "adv": "I've been trying to work out what key it's singing in, Commander. I think it's the key the Signal was in.",
  "enc": [
   "The note is holding. The Harvesters are drinking in time."
  ],
  "def": [
   "The note stopped.",
   "For a moment the whole galaxy was quiet, and then the stars were louder."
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
 "h_sovereign": {
  "cat": "choir",
  "t": "The Choir Sovereign",
  "era": "This season",
  "civ": "The Hollow Choir",
  "loc": "Before the Gate",
  "img": "art/hc/b_sovereign_tall.webp",
  "th": "Catastrophic",
  "frag": "Every voice the Choir has, singing at once, through one throat.",
  "interp": "The Sovereign is what the Choir sounds like when it decides. Its shields drank the dark the Harvesters had made, and grew weaker as the galaxy relit its stars. When it fell, its song broke on the last note, and every star the Choir had taken came back at once.",
  "adv": "Its last note didn't sound like anger, Commander. It sounded like surprise. I don't think anything has ever told it no.",
  "enc": [
   "Its shields are drinking the dark. Bring the light back."
  ],
  "def": [
   "The Sovereign has fallen.",
   "The Last Light: every star is burning again."
  ]
 },
 "q_14": {
  "cat": "alog",
  "t": "The Choir",
  "era": "The First Age",
  "civ": "An Architect record",
  "loc": "The Hollow Choir · the stars go out",
  "img": null,
  "th": "The canon",
  "frag": "There are things that sing light into silence. We sealed the first Choir in a dying star. If stars are going out, it has found its voice again. Sing louder.",
  "interp": "Found while the galaxy changed around us: The Hollow Choir · the stars go out. The voice in every one of these records is the same.",
  "adv": "I know this voice, Commander. I think I always have.",
  "enc": [],
  "def": []
 }
}
```

> /* ---------- v878 INVASION IV: THE HOLLOW CHOIR, phase I: The Silent Stars (the owner's master prompt, built in phases) ---------- Owner: master prompt "Invasion Season IV — The Hollow Choir, Season of the Dead Stars", then "In phases", "You'll send paintings", "Fit into 4 weeks", "Next free slot". An extradimensional intelligence from beyond the Aetherion network that harvests stars. It heard the reopened gateway. Runs in seaCyc 9 from the first year after the Aetherion saga (the gateway opens Feb 2028), so the first run is the season of 6 Nov 2028; never next to another invasion. Players see nothing until docs/version.json carries "f": {"hc": 1}; the owner previews any week (S.hcPrev, the hub or the Battle Lab). Phase I builds week 1: Silent Stars to investigate (no combat: each yields an intercepted transmission), Null Fragment drifts guarded by Null Seekers, Choir scout patrols (Seekers and an Eclipse Reaver), the week's investigation orders, Null Fragments and Dimensional Residue, two Archive records and the first Advisor lines. The ships are built in code (obsidian, bone-white ceramic, weathered silver, pale white-gold light, a little ultraviolet) until the owner's paintings arrive. All Choir lore and lines here are drafts for the owner's approval; none are voiced yet. */

> /* ---------- v882 the Hollow Choir's hub, built like the other invasions' (owner: "all of its menus should mirror the other invasions menu elements style to be as entertaining and addictive"): the Spires as a command list with their art and anchor lights, the Choir's tactics with pictures, a Choir Forge and a reward track for the season materials, the Spirebreaker medal ---------- */

> /* ---------- v880 SEASON MAP ARCS: the galaxy changes week by week toward each season's finale (owner: "Every season should have some sort of progressive map changing throughout the season to complement the live event build up and to boost the lore of the game, taking elements from Fortnite", then "Build it ALL"). One shared engine: each season cycle registers an arc with a build and a per-frame tick that is told the stage (0 = the teaser in the last 30 hours of the season before, 1-4 = the weeks) and how far through it we are; the Advisor points out each week's change once. The owner previews any arc and week (S.arcPrev, Battle Lab). Nothing here changes a fight; the Hollow Choir's light (below) is the one arc with a capped economic effect, and it says so. ---------- */

> /* ---------- the Hollow Choir's arc: the stars go out. Every Silent Star is a black hole in the starfield with a thin gold ring round it; the whole galaxy dims week by week; the server's Light of the Galaxy meter relights them (stars come back in order as it fills) ---------- */

> /* ---------- v889 the Nullbreaker (owner: "Build it all"): the Concord's answer to the Hollow Choir, a Titan forged round a Sovereign Heart Fragment. Its blueprint is the Heart itself, from bringing down the Choir Sovereign; it can't be bought. In battle it hits the Choir 60% harder. Its hull is sculpted (tools/sculpt/hc_nb.py -> art/hc/m/nullbreaker.bin). ---------- */

> /* ---------- v892 the Rim Lanterns (owner: the five binary suns off the edge of the map should be part of the map and the story, and as beautiful as the twelve Great Stars). Each sun is now a full Great-Star body: a churning surface, coronas, rays, prominence loops with matter running along them, and eruptions. They have names and a story, a card when tapped, a place in the Finder, and they are the first lights the Hollow Choir puts out; they come back at the Last Light. ---------- */

> /* ---------- v893 fighting the Hollow Choir (owner: Choir battles should be scary, menacing and visually addictive). 1 The Hush: the battle's stars go dark under a black eclipse, the battle's own sounds drop back and a low choir chord swells. 2 Every Choir ship has a signature, slow and deliberate: Seekers' gold needles, Reavers' scythe sweep (it leaves a gold slash hanging in space), Lancers' black anti-light beam, Weavers' gravity pull, the Hymn of the Spires, Anchors, the Cantor and the Gate, the Harvesters' and the Eater's drinking of your ships' light, and the Sovereign's eclipse. 3 Nothing left in their wake: your ships killed by the Choir don't explode, they are unmade into gold ash that drifts to their killer; Choir ships shatter like black glass with gold light pouring out. 4 Sound: every Choir kill rings a glass chime that climbs as you break their line; the chord falters as they lose. 5 Boss moments: the first signature of each Choir boss, and the Sovereign's second eclipse at half strength, slow the fight and pull the camera in under a title. 6 Winning brings the light back: the dark lifts as their strength falls; when the last of them breaks, the light sweeps back in. ---------- */

> /* ---------- v898 THE NEVERENDING PUNISHMENT, phase 1: the season of Anima (switched off for players until version.json carries "an": 1) ---------- The owner's brief ("U.D.F. — CHAPTER II: THE NEVERENDING PUNISHMENT", two paintings in tools/art_src/an). An eight-week season in the latter half of Chapter II on its own clock, like the Hollow Choir: golden chains appear across the galaxy (week 1), gravity bends round them (2), the seven anchors stand (3), the Condemned come through (4), the prisoner is revealed (5), the stars die (6), six chains have failed and the last one shines (7), and in week 8 eternity breaks. Phase 1 builds the clock, the owner's preview of every week, the galaxy changing week by week, Anima's sealed form in the sky above the Core, the season page and its band. The fights, the siege, the live finale and the rewards come in the phases after. Anima's lore and every line are drafts for the owner's approval. */

> /* ---------- v910 the event pages glow: the Mimic Protocol, the Carcinid Tide, the Hollow Choir, the Continuum and Aetherion get the treatment Anima's page has: a living painting (it breathes), a ring of light running round the hero in the season's colour, the next move pulsing, a dot on every section chip with something to collect, and a flare across the screen on a big claim and on the first look at a new week ---------- */

> /* ---------- the season films: every season arc the Ten Seals films don't cover (the Omens prologue, the Hollow Choir, the Firstborn Pantheon), told from its own record. The Architect log that opens it, the galaxy week by week with the Advisor's voiced line, the Lantern and fleet transmissions in their own voices, how it ended, and the next season. Canon only: every word is already in the game. ---------- */

## Season arc 14
```json
{
 "weeks": {
  "0": "Commander... a star at the edge of our charts just went out. No collapse. No flash. It's simply gone.",
  "1": "Another star went dark overnight, Commander. The map is a little dimmer than it was yesterday.",
  "2": "The stars aren't collapsing, Commander. Their light is being taken. Something on the far side of the aperture is drinking it.",
  "3": "More stars gone. Our long-range charts are starting to look like a city at night with the power failing.",
  "4": "The colonies are singing old songs about the Lanterns. People need the light to mean something right now.",
  "5": "Half the outer stars are dark now. Some of our colonies are farming by lamplight.",
  "6": "The dark is spreading in rings, like the Architects' rings. Whatever is doing this knows their work.",
  "7": "We found a star going out on purpose, Commander. Its own light is folding inward. The Choir is in it.",
  "8": "If this keeps up, the only light left in the galaxy will be theirs."
 },
 "story": {
  "chr": [
   [
    "Ilsa Varn",
    "Keeper Varn. Lantern Nine is the only light left on my stretch of the Rim. People are flying out to it just to sit by the glow."
   ],
   [
    "Oren Hale",
    "Hale. Rationing running lights across the fleet. We fly dark to save the stars' light for the colonies. Nobody complained."
   ]
  ],
  "close": [
   "The Choir went quiet, Commander, and the stars came back one by one. Keeper Varn says the Rim has never looked so beautiful.",
   "The Choir took more stars than we could save. The map is darker for good. We'll learn to fly by what's left."
  ],
  "alog": [
   "The Choir",
   "There are things that sing light into silence. We sealed the first Choir in a dying star. If stars are going out, it has found its voice again. Sing louder."
  ]
 }
}
```
