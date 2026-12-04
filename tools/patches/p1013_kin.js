/* ---------- v1013 the Five Gifts: the Pentarch's Elementals are the Firstborn's own power (owner: "Are we able to lore link the pentarchs 5
   elementals and to match 5 titan bosses with same elemental attributes? Like ifryx fire element, Quetzalcoatl to thunder element etc? Build it all") ----------
   THE LORE: when the Architects could not hold the Pentarch with walls, five of the Firstborn each gave a part of themselves, and the five
   parts were set round it as the five seals of the Convergence ring. Over the ages the sealed powers woke and grew minds of their own: the
   Elementals. They are not the Pentarch's servants; they are its locks, and every lock remembers the hand that made it.
     Fire   · Ignaroth (seal of the horn)     <- Ifryx, the First Flame
     Storm  · Voltaris (seal of the crescent) <- Quetzalcoatl, the Celestial Tempest (the first seal, the one that holds the others)
     Light  · Auricor  (seal of the ring)     <- Aurelion, the Eternal Bastion
     Void   · Gravemorn (seal of the orb)     <- Vespera, the Veil Empress
     Nature · Viridrax (seal of the thorn)    <- Nexaris, the Worldroot
   IN THE GAME: a new Archives chapter, "The Five Gifts" (an opening record and one per pair: its fragment opens when you meet either half,
   its interpretation when you have fought both); each Elemental's intel names its Titan; the Pantheon page shows the five pairs with what
   you've fought; and a commander who has fought all ten earns the title Kinbreaker. */
const KIN = [
  { el: "fire", ek: "efi", e: "Ignaroth", tk: "ifx", seal: "horn", col: "#ff6a2a", ic: "🔥" },
  { el: "storm", ek: "est", e: "Voltaris", tk: "qtz", seal: "crescent", col: "#a874ff", ic: "⚡" },
  { el: "light", ek: "eli", e: "Auricor", tk: "aur", seal: "ring", col: "#ffcf4a", ic: "✦" },
  { el: "void", ek: "eic", e: "Gravemorn", tk: "ves", seal: "orb", col: "#9a5cff", ic: "◉" },
  { el: "nature", ek: "ena", e: "Viridrax", tk: "nex", seal: "thorn", col: "#5fe08a", ic: "❦" }];
const KIN_TITLE = "Kinbreaker";
const kinT = K => (PN_BY[K.tk] || {}).n || K.tk;
ARCH_CAT.push(["kin", "The Five Gifts", "The Pentarch's five Elementals, and the five Firstborn whose power they were made from."]);
Object.assign(ARCH, {
  kin_0: { cat: "kin", t: "The Five Gifts", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The Convergence ring", img: "el-storm-skin", th: "The Five and the Firstborn",
    frag: "…no wall would hold it, so five of the Firstborn each gave a part of themselves, and the five parts were set round it as seals…",
    interp: "The Architects bound the Pentarch with five seals, and each seal was forged from the essence of a Firstborn Titan: fire from Ifryx, storm from Quetzalcoatl, light from Aurelion, the void from Vespera and the living green from Nexaris. Over the ages the sealed powers woke and grew minds of their own. We call them the Elementals.",
    adv: "The Elementals aren't the Pentarch's servants, Commander. They're its locks. And every lock remembers the hand that made it.",
    enc: ["Commander, the Elementals' energy matches the Firstborn. Not similar. The same.", "The seal-records say five of the Firstborn each gave a part of themselves to bind the Pentarch."],
    def: ["Every pair is accounted for. Five gifts, five givers, and we've faced them all.", "Whatever the Firstborn were guarding, they gave pieces of themselves to keep it shut. That tells me how much it frightened them."] },
  kin_fire: { cat: "kin", t: "The Ember Given", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The seal of the horn", img: "el-fire-skin", th: "Ifryx and Ignaroth",
    frag: "…the First Flame tore a coal from its own heart and set it in the horn of the seal, and the coal learned hunger…",
    interp: "Ignaroth burns at exactly the temperature signature of Ifryx's furnace. It is the piece of the First Flame that was set in the seal of the horn, grown wild in the ages since.",
    adv: "Ifryx gave away part of its own fire to hold the Pentarch, Commander. Ignaroth is what that fire became on its own.",
    enc: ["Ignaroth's heat signature matches Ifryx's furnace exactly, Commander.", "The seal of the horn was lit from the First Flame."],
    def: ["We've faced the First Flame and the fire it gave away.", "When Ifryx judged us, I wonder if it knew we'd already met its ember."] },
  kin_storm: { cat: "kin", t: "The Storm Lent", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The seal of the crescent", img: "el-storm-skin", th: "Quetzalcoatl and Voltaris",
    frag: "…the serpent of the tempest lent its storm first, and the crescent held, and the other four were set against it…",
    interp: "The Storm Tablets said the first seal holds the others. Voltaris's discharge pattern is Quetzalcoatl's lightning, note for note: the storm he lent was the first lock set, the one the rest were built around.",
    adv: "Quetzalcoatl's lightning and Voltaris's storm are the same storm, Commander. He gave it first. That's why he guards the aperture: part of him is still in the lock.",
    enc: ["Voltaris's discharge matches Quetzalcoatl's lightning, Commander. Note for note.", "The first seal, the one that holds the others, was the storm he lent."],
    def: ["The serpent and his storm, both faced.", "If the first lock was his, then he's been holding the door longer than anyone."] },
  kin_light: { cat: "kin", t: "The Light Kept", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The seal of the ring", img: "el-light-skin", th: "Aurelion and Auricor",
    frag: "…the Bastion gave its gold to the ring, and the ring shone over the sacred cities, and the cities sang to it…",
    interp: "Auricor's organised light is the signal Aurelion's spires still hum. The sacred cities weren't singing to a god: they were answering the Bastion's light, kept in the seal of the ring.",
    adv: "Those cities were answering Aurelion, Commander, through the light it left in the seal. It's been talking to us longer than we've been listening.",
    enc: ["Auricor's light pattern is the same signal Aurelion's spires hum.", "The seal of the ring was lit with the Bastion's gold."],
    def: ["The Bastion and its light, both faced.", "Aurelion built the wall and gave the light. It gave everything it had to keep that door shut."] },
  kin_void: { cat: "kin", t: "The Veil Torn", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The seal of the orb", img: "el-ice-skin", th: "Vespera and Gravemorn",
    frag: "…the Veil Empress tore a fold from her veil and wrapped it round the orb, and the stars near it went dark…",
    interp: "Gravemorn bends space the way Vespera's veil does. The purple darkness the monks saw swallow the stars was a fold of her veil, set in the seal of the orb and left to grow.",
    adv: "Gravemorn is a piece of Vespera's veil, Commander. That's why the stars near it vanish: they're just behind the fold.",
    enc: ["Gravemorn's distortion matches Vespera's veil, Commander.", "The seal of the orb was wrapped in a fold of it."],
    def: ["The Empress and the fold she tore away, both faced.", "The stars it hid are still there. So, I think, is whatever the veil was hiding."] },
  kin_nature: { cat: "kin", t: "The Seed Sown", era: "Before the Ages", civ: "The Architects' seal-records", loc: "The seal of the thorn", img: "el-nature-skin", th: "Nexaris and Viridrax",
    frag: "…the Worldroot gave a seed to the thorn, and the seed took root in the seal, and where it passed the forests grew…",
    interp: "Viridrax's overgrowth carries Nexaris's living pattern. The green star the cartographers saw was a seed of the Worldroot, sown in the seal of the thorn.",
    adv: "Viridrax grew from a seed Nexaris gave, Commander. Every world it greens is a little piece of the Worldroot.",
    enc: ["Viridrax's growth pattern matches the Worldroot, Commander.", "The seal of the thorn was sown with a seed of Nexaris."],
    def: ["The Worldroot and its seed, both faced.", "The cartographers' maps of the green star are maps of where Nexaris reached."] } });
ARCH.kin_0.hint = "Fight any of the five Elementals, or one of the five Titans whose power they were made from, to recover this record.";
for (const K of KIN) ARCH["kin_" + K.el].hint = `Fight ${(PN_BY[K.tk] || {}).n || "its Titan"} or ${K.e} to recover this record; fight both to read what it means.`;
ARCH_ORD.push("kin_0", "kin_fire", "kin_storm", "kin_light", "kin_void", "kin_nature");
/* which Titans you have fought: every Titan battle you fly (not test replays) */
{ const m0 = mkRep; mkRep = function (o) { const r = m0.apply(this, arguments);
    try { if (o && !o.test && typeof o.mon === "string" && /^pn_/.test(o.mon) && (o.aUids || []).includes(G.me)) { const tk = PN_M[o.mon] || o.mon.slice(3).replace(/f$/, ""); S.kinT = S.kinT || {}; if (!S.kinT[tk]) { S.kinT[tk] = Date.now(); dirty(); } } } catch (e) {}
    return r; }; }
const kinFoughtT = K => !!(S && S.kinT && S.kinT[K.tk]), kinFoughtE = K => archLv(K.ek) >= 1;
/* the records open one at a time, like the others: the fragment when you meet either half, the interpretation when you've fought both */
function kinArchTick() { if (!S || !G.ready || battle || G.cineOn) return; let all = true;
  for (const K of KIN) { const a = kinFoughtT(K) || kinFoughtE(K), b = kinFoughtT(K) && kinFoughtE(K), k = "kin_" + K.el, lv = archLv(k); if (!b) all = false;
    if (a && !archLv("kin_0")) { archUnlock("kin_0", 1); return; } if (b && lv < 2) { archUnlock(k, 2); return; } if (a && lv < 1) { archUnlock(k, 1); return; } }
  if (all && archLv("kin_0") < 2) { archUnlock("kin_0", 2); return; }
  if (all) { S.vpTitles = S.vpTitles || []; if (!S.vpTitles.includes(KIN_TITLE)) { S.vpTitles.push(KIN_TITLE); dirty(); toast(`Title earned: ${KIN_TITLE}. You've faced all five Firstborn and the five gifts they gave.`, "win"); } } }
setInterval(() => { try { kinArchTick(); } catch (e) {} }, 15000);
/* each Elemental's intel names the Titan it came from */
for (const K of KIN) if (WB_INTEL[K.ek]) WB_INTEL[K.ek][0] = `Elemental · ${K.el} · ${PN_BY[K.tk] ? "the gift of " + PN_BY[K.tk].n : ""}`;
/* the Pantheon page: the five pairs */
function kinCards() { return `<section class="kinsec"><h3>The Five Gifts</h3><p class="note">Five of the Firstborn each gave a part of themselves to seal the Pentarch. Those parts became the Elementals. Fight both halves of a pair to read their record; all ten earns the title ${KIN_TITLE}.</p><div class="kingrid">${KIN.map(K => { const t = kinFoughtT(K), e = kinFoughtE(K);
    return `<button class="kinc${t && e ? " done" : ""}" style="--kc:${K.col}" data-act="kinArch" data-k="kin_${K.el}"><span class="kini">${K.ic}</span><b>${esc(kinT(K))}</b><em>${K.el} · seal of the ${K.seal}</em><b>${esc(K.e)}</b><small>${t ? "✓" : "○"} Titan · ${e ? "✓" : "○"} Elemental</small></button>`; }).join("")}</div></section>`; }
{ const s0 = shPn; shPn = function () { const h = s0.apply(this, arguments); try { if (typeof PN_TAB !== "undefined" && PN_TAB !== "titans") return h; const i = h.lastIndexOf("</div>"); return i < 0 ? h : h.slice(0, i) + kinCards() + h.slice(i); } catch (e) { return h; } }; }
setTimeout(() => Object.assign(ACT, { kinArch: d => { if (!archLv(d.k)) { toast("Fight the Titan or its Elemental to recover this record.", "info"); return; } openSheet({ type: "archives", id: d.k }); } }), 0);
{ const st = document.createElement("style"); st.textContent = `.kinsec{margin-top:14px}.kingrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.kinc{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 8px;border-radius:12px;border:1px solid color-mix(in srgb,var(--kc) 45%,transparent);background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--kc) 26%,transparent),transparent 70%);color:inherit;text-align:center;min-width:0}
.kinc .kini{font-size:1.4rem;filter:drop-shadow(0 0 8px var(--kc))}.kinc em{font-style:normal;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--kc)}.kinc small{opacity:.75;font-size:.72rem}
.kinc.done{box-shadow:0 0 16px color-mix(in srgb,var(--kc) 45%,transparent) inset}`; document.head.appendChild(st); }
