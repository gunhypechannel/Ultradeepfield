/* ---------- v970 the Titans' fights given a voice (owner: "All of the titans lore is built in? All voiced?", then "Build it all and make it
   fit logically") ----------
   The Advisor opens every Titan fight with a line of its own (two for each form, from its lore and how it is beaten), and she reacts to the
   fight's two turning points, "It grows enraged" and "The last stand", in that Titan's terms. The two fights that open with a
   transformation (the Eclipse Arbiter's, the Abyssal Tempest's) open on her watching it happen. */
Object.assign(AWE, {
  pn_sol: ["There it is, Commander. A thinking star in a broken cage. Don't look straight at it.", "Every anchor still standing feeds its shields. Hit it hard while the cage still holds."],
  pn_ves: ["Vespera. The Architects learned to fold space by watching her swim. Now she's watching us.", "She'll slip into a rift the moment she's hurt. Keep firing. Don't let her breathe."],
  pn_nex: ["Nexaris. Ten thousand years of growing, and it never learned to stop.", "Every root it's sunk is healing it. We have to burn faster than it can grow."],
  pn_xer: ["Xerathis. Look at it too long and the walls between worlds start to thin.", "Every petal bends this fight a different way. Trust your instruments, Commander, not your eyes."],
  pn_aur: ["The Eternal Bastion. A thousand guns, and not one of them has ever slept.", "Its shield holds while the spires stand. This is a siege, Commander. Grind it down."],
  pn_aurs: ["The Bastion is on its feet, Commander, and the Eternal Core is burning in its chest.", "A fortress that walks. Aim for the core. It's the one thing it can't wall off."],
  pn_shv: ["Shivara is judging us, Commander. Let's give it a verdict it won't forget.", "Its relics are shielding it. Strike between its judgments, not during them."],
  pn_shvf: ["It's rearing up, Commander. The ivory's cracking. Here comes the eclipse.", "The Arbiter has fallen. Whatever comes out of that fire, it isn't judging anymore."],
  pn_qtz: ["Quetzalcoatl. The storm round it is alive, Commander, and it knows we're here.", "Lightning is arcing off every scale. Keep the fleet spread out."],
  pn_qtzf: ["Something's wrong with the storm, Commander. The lightning is turning violet.", "It's corrupting right in front of us. The Radiant Storm is gone."],
  pn_tha: ["The Worldforger. It made oceans, Commander. It can unmake a fleet.", "Its collectors are drinking a whole planet to keep it running. Starve it."],
  pn_ifx: ["The Celestial Flame. It looks holy, Commander. Don't let it fool you.", "Its pyres hold up that shield. Put them out, and the light goes with them."],
  pn_ifxf: ["The Infernal Sovereign. The heat in this zone climbs every hour, Commander.", "Look at those claws. Keep the fleet out of its reach."] });
/* her reactions to the turning points: [it grows enraged, the last stand] */
const PN_TP_SAY = {
  pn_sol: ["The cage is buckling! Solarion's burning hotter. Keep the pressure on!", "It's throwing its whole fire at us. Hold the line, Commander. It's almost spent."],
  pn_ves: ["She's tearing the veil wider! Watch your flanks, Commander. She can come from anywhere.", "She's got nowhere left to swim. Finish her!"],
  pn_nex: ["It's pulling the life out of the dead worlds round it! Hit it before it heals!", "The Worldroot is tearing itself up by the roots. One more push, Commander!"],
  pn_xer: ["The bloom is opening wider! Reality's starting to slip. Hold formation!", "Its heart is flickering between realities. Hit it now, while it's here!"],
  pn_aur: ["Every battery on the walls just opened up! Keep your ships moving!", "The walls are cracking, Commander. Something inside is waking up."],
  pn_aurs: ["It's tearing its own walls off and throwing them at us!", "The core is exposed and failing. Bring it down, Commander!"],
  pn_shv: ["Its halos are burning brighter! The judgment's coming. Brace!", "It's weighing everything it has left against us. Don't give it the chance."],
  pn_shvf: ["Its relics are driving it harder! Break them, Commander. Break them now!", "The eclipse is guttering. Four arms, no mercy, and nothing left to lose. End it!"],
  pn_qtz: ["The whole sky is charging! Thunder Crown incoming. Brace your shields!", "Its Stormheart is flickering. Hit it before the lightning finds us!"],
  pn_qtzf: ["The corrupted conductors are feeding it! Every one we haven't charged makes it stronger!", "It's tearing the storm apart to stay alive. Finish it, Commander!"],
  pn_tha: ["It's pulling harder on the world below! Its repairs are speeding up!", "The forge is overheating, Commander. Push now and it breaks."],
  pn_ifx: ["The flame is burning white-hot! Pull the small ships back!", "Something dark is moving under that light, Commander. Finish it before it surfaces."],
  pn_ifxf: ["Its furnaces are roaring! Every degree makes it hit harder!", "It's burning itself down to the core to take us with it. Hold, Commander. Hold!"] };
function pnTitanK(b) { const q = b && b.Q && b.Q.find(q => q && q.side === "d" && q.role === "station" && PN_M[q.k] && PN_M[q.k] !== "esc"); return q ? q.k : null; }
function pnTpSay(b, j) { const k = pnTitanK(b); if (!k || !PN_TP_SAY[k]) return; const f = "pnTp" + j; if (b[f]) return; b[f] = 1; setTimeout(() => { try { sbSay(PN_TP_SAY[k][j]); } catch (e) {} }, 600); }
/* a Titan's opener is always its own (the shared openers are written for any boss), alternating between its two */
{ const a0 = awePick; awePick = k => { if (!/^pn_/.test(k) || !AWE[k] || !AWE[k].length) return a0(k); let i = 0; try { i = (+localStorage.getItem("udf_awe_" + k) || 0) % AWE[k].length; localStorage.setItem("udf_awe_" + k, String(i + 1)); } catch (e) {} return AWE[k][i]; }; }
{ const k0 = bVoiceKey; bVoiceKey = b => { const k = pnTitanK(b); return k && AWE[k] ? k : k0(b); }; }
/* the remastered Quetzalcoatl, described as he now looks */
try { const D = PN_BY.qtz; D.forms[0].d = "A feathered serpent of silver scales and blue-violet crystal feathers, coiled in living lightning round a spiral galaxy. Ancient conductors round it can turn its storm on itself.";
  D.forms[1].d = "The serpent has darkened: steel scales split with molten light, ember and violet feathers, violet lightning, broken bronze gears and a void eye in its coils. Every conductor not charged now feeds its storm."; } catch (e) {}
