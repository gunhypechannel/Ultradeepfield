"""v903: the Pantheon split, as the owner chose ("5 rotate, 4 get seasons", "after their story season").
  Season 41      Chapter 4 opens: The Firstborn Wake. The five one-form Titans (Solarion, Vespera, Nexaris, Xerathis, Thalassor) wake in the story.
  Seasons 42-45  one season each for the four two-form Titans, each with its own live event where it changes form in front of everyone:
                 Aurelion, Shivara, Quetzalcoatl, and Ifryx (Judgment of the Firstborn).
  Season 46 on   year four of the classic seasons; from season 42 the five one-form Titans take turns in a weekly Titan Hunt.
Cycles 22-26 are those five seasons (sets 22-26); the planet skins solarion, aurelion, shivara, quetzal, ifryx are their final rewards and
Thalassor's Deep (made in v902) stays as a world to earn from the Titan Hunt."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 902;", "const GAME_V = 903;")
rep("d < 37 ? d - 27 : d < 40 ? d - 15 : (d - 40) % 10; }, /* v902 the calendar: year 1, the Choir (14), year 2, the Aetherion (10-13), Anima (20, 21), year 3, the Pantheon (22-24), then the year repeats */",
    "d < 37 ? d - 27 : d < 42 ? d - 15 : (d - 42) % 10; }, /* v903 the calendar: year 1, the Choir (14), year 2, the Aetherion (10-13), Anima (20, 21), year 3, the Pantheon (22 the Firstborn Wake, 23-26 one season for each two-form Titan), then the year repeats */")
rep("seaY0 = n => n <= 0 ? 0 : n === 1 ? 11 : n === 2 ? 27 : 40 + 10 * (n - 3), /* v902 */", "seaY0 = n => n <= 0 ? 0 : n === 1 ? 11 : n === 2 ? 27 : 42 + 10 * (n - 3), /* v903 */")
rep("return d < 10 ? 0 : d < 25 ? 1 : d < 40 ? 2 : 3 + Math.floor((d - 40) / 10); } /* v902 */", "return d < 10 ? 0 : d < 25 ? 1 : d < 42 ? 2 : 3 + Math.floor((d - 42) / 10); } /* v903 */")
rep('["The Firstborn Wake", "#ffb04a", "solarion", "Titanwaker"], ["The Pantheon Ascendant", "#7ad8ff", "thalassor", "Pantheon Seeker"], ["Judgment of the Firstborn", "#ff3a2a", "ifryx", "Firstborn Judge"]] /* v902 the event seasons */',
    '["The Firstborn Wake", "#ffb04a", "solarion", "Titanwaker"], ["Season of Aurelion", "#9fd4ff", "aurelion", "Bastionbreaker"], ["Season of Shivara", "#cfe6ff", "shivara", "Arbiter\'s Equal"], ["Season of Quetzalcoatl", "#6ae8ff", "quetzal", "Stormrider"], ["Judgment of the Firstborn", "#ff3a2a", "ifryx", "Firstborn Judge"]] /* v902, v903 the event seasons */')
rep('"Chains", "Eternity", "Firstborn", "Ascendant", "Judgment"]', '"Chains", "Eternity", "Firstborn", "Aurelion", "Shivara", "Quetzalcoatl", "Judgment"]')
rep('"#fff2c8", "#ffd47a", "#fff2c0", "#e0f8ff", "#ffb04a"];', '"#fff2c8", "#ffd47a", "#fff2c0", "#e8f6ff", "#ffe8a0", "#ffffff", "#ffb04a"];')
rep("...Object.fromEntries([20, 21, 22, 23, 24].flatMap(", "...Object.fromEntries([20, 21, 22, 23, 24, 25, 26].flatMap(")
rep('["thalassor", "Thalassor\'s Deep", 2400, "#7ad8ff", "A storm-ocean world under a Titan\'s shadow. The Pantheon Ascendant.", "ocean",', '["thalassor", "Thalassor\'s Deep", 2400, "#7ad8ff", "A storm-ocean world under a Titan\'s shadow. Earned from the Titan Hunt.", "ocean",')
rep('["ifryx", "Ifryx\'s Furnace",', '["aurelion", "Aurelion\'s Bastion", 2400, "#9fd4ff", "Spires of pale crystal round a fortress ring, under a cold blue sky. The Season of Aurelion.", "ice", ["#06101c", "#2a4a6a", "#9fd4ff"], [159, 212, 255], ""], ["shivara", "Shivara\'s Ivory", 2400, "#cfe6ff", "Carved ivory and gold armour, two great eyes of light. The Season of Shivara.", "rock", ["#0e0c10", "#5a5048", "#e8e0d0"], [207, 230, 255], ""], ["quetzal", "Quetzalcoatl\'s Storm", 2400, "#6ae8ff", "Scaled clouds and blue lightning, the serpent\'s spine across the sky. The Season of Quetzalcoatl.", "void", ["#060418", "#2a2a6a", "#6ae8ff"], [106, 232, 255], ""], ["ifryx", "Ifryx\'s Furnace",')
open(p, "w", encoding="utf-8").write(s); print("ok")
