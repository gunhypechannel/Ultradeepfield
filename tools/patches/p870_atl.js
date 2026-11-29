/* v870 Atlantis in the Archives (owner: "can we make the crabs tie to Atlantis story and lore" ... Atlantis is the Carcinid's lost homeland;
   the records and lines approved: "Approved build it all"). Two records join the Tide of the Carcinid: The Drowned City (opens when a Deep
   Guardian falls, whole when the Crown dies) and The Last General (opens when Korvax takes the field, whole at the finale); and the Advisor
   answers Korvax's kneeling. */
Object.assign(ARCH, {
  q_atlantis: { cat: "tide", t: "The Drowned City", era: "Before the Architects", civ: "The Carcinid", loc: "Atlantis, beneath the Abyss", img: "art/carcinid/s_reefcity.webp", th: "Extreme",
    frag: "Before the wall, before the Wardens, we had a city with a name. The sea took it. We kept the name.",
    interp: "Atlantis was the Carcinid's first city and their homeland, raised on the shell of the first Crown in a sea above the Abyss. When the Unmade stirred, that sea drained into the deep and Atlantis drowned with it. Every city on a guardian's back is built in its memory.",
    adv: "Every empire we've met has lost somewhere, Commander. Theirs has a name. Atlantis.",
    enc: ["Commander, the guardian's city had a name carved over every gate. The same name, in every city. Atlantis."], def: ["I've found Atlantis on the Crown's star charts, Commander.", "It isn't a destination. It's a grave. They've been running from it ever since."] },
  q_lastgen: { cat: "tide", t: "The Last General", era: "This tide", civ: "The Carcinid", loc: "The heart of the Breach", img: "art/carcinid/korvax.webp", th: "Catastrophic",
    frag: "I swore my claw to a city. The city drowned. The oath did not.",
    interp: "Korvax was Atlantis's last general, the only one of its commanders to survive the drowning. He has served every Crown since, not out of loyalty to them, but to the city they promise to raise again. When the Crown falls, his army can be taken. His oath cannot.",
    adv: "He gave us his army and kept his heart, Commander. I'd rather have the army. But I'd keep an eye on him.",
    enc: ["Commander, Korvax's flagship flies a banner older than the Empire. It's the crest of Atlantis."], def: ["The Abyssal Legion is flying with us, Commander.", "They follow our orders. They still salute Atlantis."] } });
CRC_SAY.cine_kor = "His army is ours, Commander. His heart went down with Atlantis.";
