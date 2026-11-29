"""v879: the story in chapters. Owner: "shouldn't choir take us to season 11 or chapter 2 of our story?", "Couldn't we move out the
aetherion further", then "Build it ALL". Chapter 1 (The Ten Seals) = the prologue + the ten-season year, ending with the Eclipse.
Chapter 2 opens with the Hollow Choir (season index PRO+10, 8 Nov 2027, cosmetics set 19 "Dead Stars"), then the year-two cycle, then
the Aetherion saga (moved a year: PRO+21..PRO+24, Sep-Dec 2028; the gateway opens 31 Dec 2028). Chapter 3 follows. The Ten Seals
finales follow the new year starts (seaY0). The Choir now hears the galaxy through the Signal and the cracked seals; its first
transmission is the ancient gate network's handshake, a year before the Aetherion saga explains it."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 878;", "const GAME_V = 879;")
# the calendar
rep("const seaCyc = si => si < PRO ? -1 : si < PRO + 10 ? si - PRO : si < PRO + 14 ? si - PRO : (si - PRO - 4) % 10,",
    "const seaCyc = si => { if (si < PRO) return -1; const d = si - PRO; return d < 10 ? d : d === 10 ? 14 : d < 21 ? d - 11 : d < 25 ? d - 11 : (d - 25) % 10; }, /* v879 chapters: year 1, the Choir (cycle 14), year 2, the Aetherion saga (10-13), then the year repeats */\n  seaY0 = n => n <= 0 ? 0 : n === 1 ? 11 : 25 + 10 * (n - 2), /* where the n-th ten-season year starts, counted from PRO */\n  chapOf = si => si < PRO + 10 ? 1 : si < PRO + 25 ? 2 : 3,")
rep("const AET_T0 = () => VP_BASE + (PRO + 10) * VP_LEN;", "const AET_T0 = () => VP_BASE + (PRO + 21) * VP_LEN; /* v879 the saga closes Chapter 2 */")
rep("cx >= 15 && cx <= 18 ? PRO + 10 + cx - 15 + 1 : cx >= 10 ? cx - 9 : cx + 1 + PRO, cosLive = (cx, cur) => PRO_COS.includes(cx) ? cur >= PRO_COS.indexOf(cx) : cx >= 15 && cx <= 18 ? cur >= PRO + 10 + cx - 15 :",
    "cx === 19 ? PRO + 11 : cx >= 15 && cx <= 18 ? PRO + 21 + cx - 15 + 1 : cx >= 10 ? cx - 9 : cx + 1 + PRO, cosLive = (cx, cur) => PRO_COS.includes(cx) ? cur >= PRO_COS.indexOf(cx) : cx === 19 ? cur >= PRO + 10 : cx >= 15 && cx <= 18 ? cur >= PRO + 21 + cx - 15 :")
rep("const has = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 16, 17, 18].includes(c)", "const has = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 16, 17, 18, 19].includes(c)")
# the Ten Seals finales follow the year starts
rep("PRO + D.ch - 1 + 10 * n", "PRO + D.ch - 1 + seaY0(n)", 2)
rep("4 * (PRO + 9 + 10 * n)", "4 * (PRO + 9 + seaY0(n))")
rep("Math.floor((T - ROT0) / FIN_YEAR)", "finN(T)", 4)
rep("function finCur(k, T) {", "function finN(T) { const d = Math.floor((T - VP_BASE) / VP_LEN) - PRO; return d < 10 ? 0 : d < 25 ? 1 : 2 + Math.floor((d - 25) / 10); } /* v879 which ten-season year T falls in */\nfunction finCur(k, T) {")
# the season itself: name, colour, the Dead Star skin, the title; and its cosmetics set 19
rep('["The First Aperture", "#9ff6ea", "aperture", "Aperture Keeper"]];', '["The First Aperture", "#9ff6ea", "aperture", "Aperture Keeper"], ["Season of the Dead Stars", "#e8d49a", "deadstar", "Nullbreaker"]];')
rep('"Contamination", "Living Station", "Awakening", "Aperture"], COS_C2 = [', '"Contamination", "Living Station", "Awakening", "Aperture", "Dead Stars"], COS_C2 = [')
rep('"#c8fff4", "#e6fffb", "#b6f4ea", "#ffffff"];', '"#c8fff4", "#e6fffb", "#b6f4ea", "#ffffff", "#b89aff"];')
rep('banner12: "art/carcinid/cos-banner.webp",', 'banner12: "art/carcinid/cos-banner.webp", adv19: "art/season/s20-adv.webp", banner19: "art/hc/cos-banner.webp", frame19: "art/season/s20-frame.webp",')
rep('for (const [k, n, cost, glow, d, a, p, e, src] of PX_EVW)', 'PX_EVW.push(["deadstar", "Dead Star", 2400, "#e8d49a", "A dead black world cracked through with pale gold, eclipse rings and drifting wreckage round it. The Season of the Dead Stars.", "void", ["#030304", "#2a2030", "#e8d49a"], [232, 212, 154], ""]); /* v879 */\nfor (const [k, n, cost, glow, d, a, p, e, src] of PX_EVW)')
# the chapter on the Void Pass banner
rep('<span class="vlive on">SEASON ${si + 1}</span>', '<span class="vlive on">CHAPTER ${chapOf(si)} · SEASON ${si + 1}</span>')
# the Choir opens Chapter 2
rep("const HC_RUN = k => k >= PRO + 14 && seaCyc(k) === 9;", "const HC_RUN = k => seaCyc(k) === 14; /* v879 Chapter 2 opens with it */")
rep("return VP_BASE + (PRO + 23) * VP_LEN; }", "return VP_BASE + (PRO + 10) * VP_LEN; }")
# the Choir hears us through the Signal and the cracked seals, not the gateway (which now comes a year later)
rep('["A carrier wave with no source", "It repeats one pattern, over and over. Our engineers recognised it at once: it is the Aetherion gateway\'s own handshake. Someone out there is answering our door."],',
    '["A carrier wave with no source", "It repeats one pattern, over and over, in a protocol older than the Architects: a handshake, the kind gates use to greet each other. There is a network of gates out there that nobody has heard of, and someone is using it to answer us."],')
rep('"Something answered the Aetherion gateway when we opened it. I think it has found us."', '"The Signal we\'ve been hearing since the first year was never one way. Something answered it. I think it has found us."')
rep("When we reopened the Aetherion gateway, we did more than open a door. We sent a signal through the old network, and something on the far side of it heard.",
    "For a year the Signal has been sounding through the galaxy, and every seal that cracked made us louder. Something very far away has been listening, and now it is answering.")
rep("in each silence a transmission repeats, using the Aetherion gateway's own handshake. Something beyond the gateway network heard it open, and is answering.",
    "in each silence a transmission repeats, in a gate protocol older than the Architects. Something out beyond the edge of everything heard the Signal and the cracking seals, and it is answering.")
rep('civ: "Unknown, from beyond the Aetherion network"', 'civ: "Unknown, from beyond every known gate"')
rep('ARCH_CAT.push(["choir", "The Dead Stars", "The Hollow Choir, the stars it takes, and the door that let it hear us."]);', 'ARCH_CAT.push(["choir", "Chapter 2: The Dead Stars", "The Hollow Choir, the stars it takes, and what let it hear us."]);')
rep('<div class="chapter" style="color:${HC_COL}">Invasion IV · Season of the Dead Stars</div>', '<div class="chapter" style="color:${HC_COL}">Chapter 2 · Invasion IV · Season of the Dead Stars</div>')
# the opening scene carries the chapter title card
rep('el.innerHTML = `<img src="art/hc/key.webp" alt=""><div class="cap"></div>`;', 'el.innerHTML = `<img src="art/hc/key.webp" alt=""><div class="hcchap"><small>Chapter 2</small><b>The Dead Stars</b></div><div class="cap"></div>`;')
rep("#hccine.on{opacity:1}", "#hccine.on{opacity:1}#hccine .hcchap{position:absolute;z-index:2;top:calc(10% + env(safe-area-inset-top,0px));left:0;right:0;padding:22px 16px;text-align:center;opacity:0;background:radial-gradient(ellipse 60% 70% at 50% 50%,rgba(0,0,0,.78),rgba(0,0,0,0));animation:hcChap 9s ease 1.2s forwards;pointer-events:none}#hccine .hcchap small{display:block;font:600 13px/1 Oxanium,sans-serif;letter-spacing:.5em;color:#e8d49a;text-transform:uppercase}#hccine .hcchap b{display:block;margin-top:8px;font:700 clamp(28px,7vw,54px)/1.1 Oxanium,sans-serif;letter-spacing:.08em;color:#fff6e0;text-shadow:0 0 24px rgba(232,212,154,.7)}@keyframes hcChap{0%{opacity:0;transform:translateY(8px)}15%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}")
open(p, "w", encoding="utf-8").write(s); print("ok")
