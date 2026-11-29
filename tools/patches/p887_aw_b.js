/* v887 the awakening's records (drafts) */
Object.assign(ARCH, {
  h_gate: { cat: "choir", t: "The Eclipse Gate", era: "This season", civ: "The Hollow Choir", loc: "Beyond the Rim", img: "art/hc/s_gate.webp", th: "Catastrophic",
    frag: "Through the ring, their sky: no stars at all.",
    interp: "The first transmission we ever decoded was a gate's handshake. This is the gate. It opened beyond the Rim in the Choir's fourth week, and through it sailed the Arks, the First Silence, and at last the Sovereign. Closed, it is a ring of cold black glass. Nobody knows if it can be opened again from the other side.",
    adv: "I spent a year wondering who answered the Signal, Commander. I never wondered how they'd get here.", enc: ["The Gate is open. Something is coming through."], def: ["The Gate is closed.", "It is only glass now. For now."] },
  h_sovereign: { cat: "choir", t: "The Choir Sovereign", era: "This season", civ: "The Hollow Choir", loc: "Before the Gate", img: "art/hc/b_sovereign_tall.webp", th: "Catastrophic",
    frag: "Every voice the Choir has, singing at once, through one throat.",
    interp: "The Sovereign is what the Choir sounds like when it decides. Its shields drank the dark the Harvesters had made, and grew weaker as the galaxy relit its stars. When it fell, its song broke on the last note, and every star the Choir had taken came back at once.",
    adv: "Its last note didn't sound like anger, Commander. It sounded like surprise. I don't think anything has ever told it no.", enc: ["Its shields are drinking the dark. Bring the light back."], def: ["The Sovereign has fallen.", "The Last Light: every star is burning again."] } });
ARCH_ORD.push("h_gate", "h_sovereign");
function hcArch4() { const M = hcS(), T = now(), s = awState(T);
  if (!archLv("h_gate") && Object.keys(M.arkHit || {}).length) archUnlock("h_gate", 1); if (archLv("h_gate") === 1 && s.gate.dead) archUnlock("h_gate", 2);
  const sv = awBo(s.st, "sov"); if (!archLv("h_sovereign") && sv.hit && sv.hit[G.me]) archUnlock("h_sovereign", 1); if (archLv("h_sovereign") === 1 && s.lit) archUnlock("h_sovereign", 2); }
