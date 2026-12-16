"""v1221 NIVALOR AND VORAKH GET THEIR SEASONS (owner: "Build it all").
After the Judgment of the Firstborn the calendar went straight back to the Ten Seals, while the Pantheon's own clock (pnClock) named those
two seasons for Nivalor and Vorakh, the two Firstborn who came after the Judgment (canon R1). The season pass and the Pantheon page
disagreed. Now seasons 46 and 47 (2033-10-03 to 2034-01-22 on this server) are the Season of Nivalor and the Season of Vorakh: cycles
27 and 28 (their STORY text already exists), cosmetics sets 27 and 28, and the Ten Seals resume at season 48. seaY0 moves the later years
by the same two seasons so the Eclipse still closes each year.
Their top reward skins are stand-ins until dedicated art is approved: Shattered Glacier (Nivalor) and War Sphere (Vorakh), both existing
planet skins. GAME_V 1221."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1221;", s); assert k == 1
rep('["Judgment of the Firstborn", "#ff3a2a", "ifryx", "Firstborn Judge"]]', '["Judgment of the Firstborn", "#ff3a2a", "ifryx", "Firstborn Judge"], ["Season of Nivalor", "#9fe6ff", "shglacier", "Frostbreaker"], ["Season of Vorakh", "#ffc83a", "warsphere", "Ironbreaker"]]')
rep('"Shivara", "Quetzalcoatl", "Judgment"], COS_C2 = [', '"Shivara", "Quetzalcoatl", "Judgment", "Nivalor", "Vorakh"], COS_C2 = [')
rep('"#e8f6ff", "#ffe8a0", "#ffffff", "#ffb04a"];\nconst COS_K', '"#e8f6ff", "#ffe8a0", "#ffffff", "#ffb04a", "#cfefff", "#ffd97a"];\nconst COS_K')
rep('"Judgment: every season before it was weighed."];', '"Judgment: every season before it was weighed.", "Nivalor woke under the ice of a dead world, and the cold came with him.", "Vorakh, the Architects\' war mind, woke to command a war that had already ended."];')
rep("d < 42 ? d - 15 : (d - 42) % 10; }", "d < 42 ? d - 15 : d === 42 ? 27 : d === 43 ? 28 : (d - 44) % 10; } /* v1221 Nivalor and Vorakh after the Judgment */")
rep("n === 2 ? 27 : 42 + 10 * (n - 3),", "n === 2 ? 27 : 44 + 10 * (n - 3), /* v1221 */")
open(p, "w").write(s); print("p1221 ok")
