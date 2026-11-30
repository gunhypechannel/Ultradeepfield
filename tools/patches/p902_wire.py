"""v902: the calendar, fixed: every story event has its own seasons and nothing else runs beside it.
  Seasons 1-3   the prologue (Omens, the Countdown, the Signal)
  Seasons 4-13  Chapter 1, The Ten Seals: the ten classic seasons with the Carcinid, the Mimic and the Continuum, ending with the Eclipse
  Season 14     Chapter 2, The Dead Stars: the Hollow Choir; seasons 15-24 year two; seasons 25-28 the Aetherion saga and the Gateway
  Seasons 29-30 Chapter 3, The Neverending Punishment: Anima's eight weeks (cycles 20, 21), alone; seasons 31-40 year three
  Seasons 41-43 Chapter 4, The Firstborn Pantheon: twelve weeks (cycles 22-24), alone; season 44 on, year four, until the next chapter
Each new season has its own Void Pass set (20-24): banner, frame, token, Advisor outfit (a placeholder tint until the owner's art) and
its final-reward planet skin. No classic map arc, invasion or Ten Seals finale falls in an event's seasons (seaPlan has no finale for
cycles >= 10, MARC has none for 20-24)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 901;", "const GAME_V = 902;")
rep("const seaCyc = si => { if (si < PRO) return -1; const d = si - PRO; return d < 10 ? d : d === 10 ? 14 : d < 21 ? d - 11 : d < 25 ? d - 11 : (d - 25) % 10; },",
    "const seaCyc = si => { if (si < PRO) return -1; const d = si - PRO; return d < 10 ? d : d === 10 ? 14 : d < 25 ? d - 11 : d < 27 ? d - 5 : d < 37 ? d - 27 : d < 40 ? d - 15 : (d - 40) % 10; }, /* v902 the calendar: year 1, the Choir (14), year 2, the Aetherion (10-13), Anima (20, 21), year 3, the Pantheon (22-24), then the year repeats */")
rep("seaY0 = n => n <= 0 ? 0 : n === 1 ? 11 : 25 + 10 * (n - 2),", "seaY0 = n => n <= 0 ? 0 : n === 1 ? 11 : n === 2 ? 27 : 40 + 10 * (n - 3), /* v902 */")
rep("chapOf = si => si < PRO + 10 ? 1 : si < PRO + 25 ? 2 : 3, seaCos = si => si < PRO ? PRO_COS[Math.max(0, si)] : seaCyc(si) >= 10 ? seaCyc(si) + 5 : seaCyc(si);",
    "chapOf = si => si < PRO + 10 ? 1 : si < PRO + 25 ? 2 : si < PRO + 37 ? 3 : 4, seaCos = si => si < PRO ? PRO_COS[Math.max(0, si)] : seaCyc(si) >= 20 ? seaCyc(si) : seaCyc(si) >= 10 ? seaCyc(si) + 5 : seaCyc(si); /* v902 sets 20-24: Anima, the Pantheon */")
rep("function finN(T) { const d = Math.floor((T - VP_BASE) / VP_LEN) - PRO; return d < 10 ? 0 : d < 25 ? 1 : 2 + Math.floor((d - 25) / 10); }",
    "function finN(T) { const d = Math.floor((T - VP_BASE) / VP_LEN) - PRO; return d < 10 ? 0 : d < 25 ? 1 : d < 40 ? 2 : 3 + Math.floor((d - 40) / 10); } /* v902 */")
rep("const anT0 = () => VP_BASE + (PRO + 17) * VP_LEN; /* the latter half of Chapter II */", "const anT0 = () => VP_BASE + (PRO + 25) * VP_LEN; /* v902 Chapter 3 opens with it: two seasons of its own */")
rep("const pnT0 = () => VP_BASE + (PRO + 25) * VP_LEN; /* the first season of chapter 3 */", "const pnT0 = () => VP_BASE + (PRO + 37) * VP_LEN; /* v902 Chapter 4 opens with it: three seasons of its own */")
rep('["Season of the Dead Stars", "#e8d49a", "deadstar", "Nullbreaker"]]', '["Season of the Dead Stars", "#e8d49a", "deadstar", "Nullbreaker"], ["Season of the Chains", "#e8c26a", "chainworld", "Chainwarden"], ["The Neverending Punishment", "#ff7a3a", "eternity", "Breaker of Eternity"], ["The Firstborn Wake", "#ffb04a", "solarion", "Titanwaker"], ["The Pantheon Ascendant", "#7ad8ff", "thalassor", "Pantheon Seeker"], ["Judgment of the Firstborn", "#ff3a2a", "ifryx", "Firstborn Judge"]] /* v902 the event seasons */')
rep('"Aperture", "Dead Stars"], COS_C2 = [', '"Aperture", "Dead Stars", "Chains", "Eternity", "Firstborn", "Ascendant", "Judgment"], COS_C2 = [')
rep('"#ffffff", "#b89aff"];', '"#ffffff", "#b89aff", "#fff2c8", "#ffd47a", "#fff2c0", "#e0f8ff", "#ffb04a"];')
rep('frame19: "art/season/s20-frame.webp",', 'frame19: "art/season/s20-frame.webp", ...Object.fromEntries([20, 21, 22, 23, 24].flatMap(i => [["adv" + i, `art/season/s${i + 1}-adv.webp`], ["banner" + i, `art/season/s${i + 1}-banner.webp`], ["frame" + i, `art/season/s${i + 1}-frame.webp`]])), /* v902 */')
rep('PX_EVW.push(["deadstar", "Dead Star", 2400,', '''PX_EVW.push(["chainworld", "Chainbound World", 2400, "#e8c26a", "A dark world bound in golden chains, the prison's light running through them. The Season of the Chains.", "void", ["#05040a", "#2a1d40", "#e8c26a"], [232, 194, 106], ""], ["eternity", "World of Eternity", 2600, "#ff7a3a", "A world that burns like the beast below Anima: white fire, gold horns of light, a spiral of stars. The Neverending Punishment.", "lava", ["#0a0306", "#5a1406", "#ff7a3a"], [255, 122, 58], ""], ["solarion", "Solarion's Forge", 2400, "#ffb04a", "A chained star's surface, caged in a gold armillary. The Firstborn Wake.", "lava", ["#120600", "#7a2a00", "#ffb04a"], [255, 176, 74], ""], ["thalassor", "Thalassor's Deep", 2400, "#7ad8ff", "A storm-ocean world under a Titan's shadow. The Pantheon Ascendant.", "ocean", ["#020a14", "#0a3a5a", "#7ad8ff"], [122, 216, 255], ""], ["ifryx", "Ifryx's Furnace", 2600, "#ff3a2a", "Molten armour and black stone, burning from the inside. Judgment of the Firstborn.", "lava", ["#0a0200", "#5a0a00", "#ff3a2a"], [255, 58, 42], ""]); /* v902 the event seasons' worlds */ PX_EVW.push(["deadstar", "Dead Star", 2400,''')
# the chapter labels
rep('<div class="chapter">Chapter II · ${on ?', '<div class="chapter">Chapter III · ${on ?')
rep('<div class="chapter" style="color:${AN_COL}">Chapter 2 · Celestial Deity · Astronomical Extinction Event</div>', '<div class="chapter" style="color:${AN_COL}">Chapter 3 · Celestial Deity · Astronomical Extinction Event</div>')
rep("Chapter 3 of the story opens with it, the", "Chapter 4 of the story opens with it (v902), the")
open(p, "w", encoding="utf-8").write(s); print("ok")
