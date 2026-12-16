"""v1223 NIVALOR AND VORAKH GET THEIR OWN WORLDS (owner: "All approved. Build it all").
v1221 gave the Season of Nivalor and the Season of Vorakh stand-in reward skins (Shattered Glacier, War Sphere). Now each season's top
reward is a painted world from its own lore (production/_canon/pantheon.md): The Cryogenic Abyss, the dead ice world Nivalor was found
beneath, and The Crucible, Vorakh's foundry the size of a world. Paintings: ElevenLabs gpt-image-2.5-sunburst (owner-approved art round),
cut and unwrapped like the other painted skins (skins/nivalor|vorakh.webp + -map.webp). Both also join the Pantheon Forge for Nivalor's
and Vorakh's Essence, like the other Firstborn worlds. Advisor voice batch 23 (195 lines: Ten Seals years 2 and 3, the Eclipse memories)
is installed with this build. GAME_V 1223."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1223;", s); assert k == 1
rep('/* v879 */\nfor (const [k, n, cost, glow, d, a, p, e, src] of PX_EVW)',
    '/* v1223 */ PX_EVW.push(["nivalor", "The Cryogenic Abyss", 2600, "#9fe6ff", "A dead world entombed in glacier ice, something ancient glowing far beneath it. The Season of Nivalor.", "ice", ["#04101a", "#2a5a7a", "#9fe6ff"], [159, 230, 255], ""], '
    '["vorakh", "The Crucible", 2600, "#ffc83a", "A foundry the size of a world, its iron armour split by rivers of molten gold. The Season of Vorakh.", "rock", ["#0a0602", "#4a3008", "#ffc83a"], [255, 200, 58], ""]);\n'
    '/* v879 */\nfor (const [k, n, cost, glow, d, a, p, e, src] of PX_EVW)')
rep('["Season of Nivalor", "#9fe6ff", "shglacier", "Frostbreaker"], ["Season of Vorakh", "#ffc83a", "warsphere", "Ironbreaker"]]',
    '["Season of Nivalor", "#9fe6ff", "nivalor", "Frostbreaker"], ["Season of Vorakh", "#ffc83a", "vorakh", "Ironbreaker"]]')
rep('PN_DEF.filter(D => D.k !== "niv" && D.k !== "vor").map(D => ["px_" + D.k, `${{ sol: "Solarion\'s Forge",',
    'PN_DEF.map(D => ["px_" + D.k, `${{ niv: "The Cryogenic Abyss", vor: "The Crucible", sol: "Solarion\'s Forge",')
rep('"px", { sol: "solarion", ves: "vespera",', '"px", { niv: "nivalor", vor: "vorakh", sol: "solarion", ves: "vespera",')
open(p, "w").write(s); print("p1223 ok")
