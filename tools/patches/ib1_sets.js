/* v1315 EVERY INVASION BOSS HAS ITS OWN SET (owner: "Need to have sets for all the invasions and their bosses like eternal commander set,
   carnicid red claw marshal set etc, these are all bosses and themes we need to have highly dynamic and unique highly visually addicting
   loot", then "build it all").
   The Red Claw Marshal, the Eternal Commander and the other season bosses with a MON entry of their own already had a set (v1284). These
   bosses shared one set with others or had none, and now each has its own 8-piece set, named after the boss as the game names it (no
   leading "The", as the older sets):
   - the Mimic Protocol: Alpha Sovereign I, II, III and IV (they shared the Alpha Sovereign set), the Central Neural Nexus;
   - the Resurrection War: the four Arks (Meridian, Solace, Requiem, Threnody; they shared Resurrection Ark) and the eight named
     commanders (Executor Sarn ... Marshal Ixion; they shared Continuum Commander);
   - the Neverending Punishment: Anima's two Manifestations, the Conduit of Punishment, the Fractured Beast, the Celestial Sentinel and
     the Condemned Dreadnought (they shared Anima or Condemned);
   - the Aetherion: the Central Nexus;
   - the super bosses Vaelthar, Aexion, Khezaroth and Medusara (no set before);
   - the five Elementals Gravemorn, Ignaroth, Auricor, Voltaris and Viridrax (they shared the Pentarch's Five Seals).
   The boss's own set is found ON TOP of the set it shared (that set keeps every source it had): a boss kill 25%, damage only 5%, the
   season-boss rate and the v1305 rarity of a monster boss (Rare and Epic; Legendary and Mythic only Depth-forged); the same daily cap.
   The server rolls it (inv_mset rows "m:*<boss>", tools/sql/ib_v1.sql). Each set has the boss's colours, a hull element and a signature
   motif of its own (ib2_look.js), a signature weapon colour (cos_sig) and Nemesis against its boss (6 / 8 worn).
   Colours: the boss's own (MON, SBW, WB); the Arks and commanders have none of their own in the game, so theirs are the Continuum's
   red leaning toward an accent per region (the commanders of one Ark share its accent).
   Sources: "m:*<id>" where id is the boss's MON key (alpha1..4, anupx, aninfx, anultc, anfrac, ansent, ancdrea, aetNex), its boss id
   (mxo, ka0..ka3, kc0..kc7), its super boss key (vae, aex, khz, med) or its world-boss key (eic, efi, eli, est, ena). */
/* [key, set name, boss as the game names it, source id, colour, second colour, primary, secondary, third, signature weapon] */
const IB_DEF = [
  ["mal1", "Alpha Sovereign I", "Alpha Sovereign I", "alpha1", "#5fd8ff", "#e6fcff", "boss", "atk", "spd", "lance"],
  ["mal2", "Alpha Sovereign II", "Alpha Sovereign II", "alpha2", "#b48cff", "#5fd8ff", "atk", "shd", "boss", "pulse"],
  ["mal3", "Alpha Sovereign III", "Alpha Sovereign III", "alpha3", "#a8d8ff", "#e4f4ff", "shd", "boss", "hul", "lance"],
  ["mal4", "Alpha Sovereign IV", "Alpha Sovereign IV", "alpha4", "#5fffc8", "#e4f4ff", "hul", "atk", "boss", "missiles"],
  ["mcnx", "Central Neural Nexus", "The Central Neural Nexus", "mxo", "#7ff0ff", "#4fd0ff", "rsch", "boss", "shd", "pulse"],
  ["nkmer", "Ark Meridian", "Ark Meridian", "ka0", "#ff3a2a", "#ffb347", "hul", "boss", "bld", "missiles"],
  ["nksol", "Ark Solace", "Ark Solace", "ka1", "#ff5a7a", "#cfe6ff", "shd", "hul", "boss", "pulse"],
  ["nkreq", "Ark Requiem", "Ark Requiem", "ka2", "#d02a6a", "#b46aff", "boss", "hul", "atk", "missiles"],
  ["nkthr", "Ark Threnody", "Ark Threnody", "ka3", "#ff1830", "#ff8a5a", "hul", "atk", "shd", "lance"],
  ["nsarn", "Executor Sarn", "Executor Sarn", "kc0", "#ff7a4a", "#ffb347", "atk", "boss", "spd", "lance"],
  ["nkade", "Sentinel Kade-7", "Sentinel Kade-7", "kc1", "#ffb04a", "#ff6a7a", "shd", "atk", "hul", "pulse"],
  ["nmirex", "Overseer Mirex", "Overseer Mirex", "kc2", "#ff9ab0", "#cfe6ff", "rsch", "atk", "boss", "pulse"],
  ["ncalyx", "Arbiter Calyx", "Arbiter Calyx", "kc3", "#bfe0ff", "#ff6a7a", "boss", "shd", "atk", "lance"],
  ["nhollow", "Archivist Hollow", "Archivist Hollow", "kc4", "#c070ff", "#ff6a7a", "rsch", "shd", "bld", "pulse"],
  ["nnull", "Herald Null", "Herald Null", "kc5", "#ff4ad0", "#b46aff", "atk", "spd", "boss", "missiles"],
  ["nvire", "Custodian Vire", "Custodian Vire", "kc6", "#ff5a5a", "#ffd2a0", "hul", "shd", "boss", "pulse"],
  ["nixion", "Marshal Ixion", "Marshal Ixion", "kc7", "#ff3a20", "#ff8a5a", "atk", "hul", "boss", "missiles"],
  ["aupx", "Anima, the Upper Manifestation", "Anima, the Upper Manifestation", "anupx", "#ffd47a", "#9fd4ff", "boss", "shd", "atk", "lance"],
  ["ainfx", "Anima, the Infernal Manifestation", "Anima, the Infernal Manifestation", "aninfx", "#ff7a3a", "#ffd47a", "atk", "boss", "hul", "missiles"],
  ["aultc", "Conduit of Punishment", "the Conduit of Punishment", "anultc", "#ff5a2a", "#ffc860", "atk", "boss", "prod", "lance"],
  ["afrac", "Fractured Beast", "the Fractured Beast", "anfrac", "#9fb8ff", "#5a8aff", "atk", "spd", "hul", "pulse"],
  ["asent", "Celestial Sentinel", "the Celestial Sentinel", "ansent", "#ffd47a", "#fff2c8", "shd", "hul", "boss", "pulse"],
  ["andrea", "Condemned Dreadnought", "the Condemned Dreadnought", "ancdrea", "#e8c26a", "#b8c8ff", "hul", "atk", "boss", "missiles"],
  ["ecnex", "Central Nexus", "the Central Nexus", "aetNex", "#bffff4", "#5fe8d0", "boss", "rsch", "shd", "pulse"],
  ["uvae", "Vaelthar", "Vaelthar", "vae", "#c890ff", "#ffd27a", "boss", "atk", "shd", "pulse"],
  ["uaex", "Aexion", "Aexion", "aex", "#7ac8ff", "#e8f6ff", "atk", "boss", "hul", "lance"],
  ["ukhz", "Khezaroth", "Khezaroth", "khz", "#a860ff", "#ffcf6a", "boss", "shd", "atk", "pulse"],
  ["umed", "Medusara", "Medusara", "med", "#ff5a4a", "#ffd050", "atk", "boss", "shd", "lance"],
  ["wgrav", "Gravemorn", "Gravemorn", "eic", "#9a5cff", "#d8c8ff", "shd", "boss", "hul", "pulse"],
  ["wign", "Ignaroth", "Ignaroth", "efi", "#ff7a2a", "#ffd27a", "atk", "boss", "prod", "missiles"],
  ["wauri", "Auricor", "Auricor", "eli", "#ffd050", "#fff4d0", "boss", "shd", "gath", "lance"],
  ["wvolt", "Voltaris", "Voltaris", "est", "#4ac8ff", "#b48cff", "atk", "spd", "boss", "lance"],
  ["wvir", "Viridrax", "Viridrax", "ena", "#80ff34", "#e8ffb0", "gath", "hul", "boss", "pulse"]];
/* which invasion (or event) each new set belongs to, for the gallery and the Set Book card */
const IB_GRP = { m: "The Mimic Protocol", n: "The Resurrection War", a: "The Neverending Punishment", e: "The Aetherion", u: "Super bosses", w: "The Elemental Convergence" };
const IB_SRCN = {};
for (const [k, n, who, id, col, col2, p, q, r, sig] of IB_DEF) { MS_KIND[k] = "s"; IB_SRCN[id] = who;
  BSET[k] = { n, src: ["m:*" + id], col, col2, sig, b: ssBon(p, q, r), ib: id }; }
