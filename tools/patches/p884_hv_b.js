/* v884 the harvest's records (drafts) */
Object.assign(ARCH, {
  h_harvest: { cat: "choir", t: "The Harvest", era: "This season", civ: "The Hollow Choir", loc: "Beside every Great Star", img: "art/hc/s_harvest.webp", th: "Catastrophic",
    frag: "They do not burn the stars. They drink them, and carry the light away in jars.",
    interp: "The Star Harvesters are siphons the length of cities. Each one parks beside a Great Star and drinks: the light runs out of the star in a visible river and into the Harvester's tanks, and canisters of it leave for the dark between galaxies every few hours. A star drunk dry does not die. It goes out, the way the Silent Stars went out.",
    adv: "We always asked where the Silent Stars' light went, Commander. Now we know. Somebody out there is collecting it.",
    enc: ["Commander, every convoy we stop gives a little light back. Not much. But a star remembers."], def: ["The Harvester broke, and the star came back to itself.", "Whatever they were collecting it for, they'll have to do with less."] },
  h_cantor: { cat: "choir", t: "The Pale Cantor", era: "This season", civ: "The Hollow Choir", loc: "High over the third layer", img: "art/hc/b_cantor.webp", th: "Catastrophic",
    frag: "One note, held forever. Everything the Choir does is in time with it.",
    interp: "The Pale Cantor is the Choir's conductor. It does not fight so much as keep time: while it sings, every Harvester in the galaxy drinks half again as fast, in rhythm with its one held note. Silence it and the harvest stumbles.",
    adv: "I've been trying to work out what key it's singing in, Commander. I think it's the key the Signal was in.",
    enc: ["The note is holding. The Harvesters are drinking in time."], def: ["The note stopped.", "For a moment the whole galaxy was quiet, and then the stars were louder."] },
  h_eater: { cat: "choir", t: "The Star Eater", era: "This season", civ: "The Hollow Choir", loc: "Beside the star it came for", img: "art/hc/b_stareater.webp", th: "Catastrophic",
    frag: "A Harvester drinks. The Eater does not wait.",
    interp: "The Star Eater is a cage of rings large enough to close round a star. It comes for one Great Star a season, opens, and starts to close. Sixty hours later the star is inside it, and then the Eater is gone, and so is the star.",
    adv: "I keep looking at the scans of the star inside its rings, Commander. It's still burning in there. I don't know if that's better or worse.",
    enc: ["It's closing round the star. We have hours, not days."], def: ["It broke open and the star spilled back out.", "It went away hungry."] } });
ARCH_ORD.push("h_harvest", "h_cantor", "h_eater");
function hcArch3() { const M = hcS(), T = now(), st = hvSt(T);
  if (!archLv("h_harvest") && ((M.conv || 0) >= 1 || Object.keys(M.hvHit || {}).length)) archUnlock("h_harvest", 1);
  if (archLv("h_harvest") === 1 && Object.keys(M.hvHit || {}).some(i => hvOf(st, +i).dead && !hvDark(+i, T))) archUnlock("h_harvest", 2);
  for (const [k, b] of [["h_cantor", hvBo(st, "c")], ["h_eater", hvBo(st, "e")]]) { if (!archLv(k) && b.hit && b.hit[G.me]) archUnlock(k, 1); if (archLv(k) === 1 && b.dead && b.hit && b.hit[G.me]) archUnlock(k, 2); } }
