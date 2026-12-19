"""v1248 THE COMPLETE STORY (p1248_story.js) and the new Battle Lab: Story / Calendar / Battles / Everything tabs; every film of the game in
story order (the Omens prologue and its finales, the Proto-Molecule, the ten chapters each as opening, weeks, link film, super boss, finale and
ending, the Carcinid tide and the Resurrection War where they fall, the Eclipse, the Hollow Choir, the Aetherion, Anima, the Pantheon), played
back to back with a title card between films; an ending switch (held / cracked); watched, notes and voice on every film; notes typed while
watching are kept and sent to feedback/labnote-*.
Also: the Watch films (the season finales filmed live: the Omens, seven seals and the Eclipse) showed the Advisor's lines as subtitles but
never spoke them - the line went to her panel, which stays quiet while a film plays. During a Watch film the line is now spoken by the film."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1248;", s); assert k == 1
rep('function sbSay(line) { /* v464 she finishes each line before the next; nothing is cut off or lost */',
    'function sbSay(line) { if (G.chr && G.chr.mode === "watch" && line) { try { chrSub(line); speak(line); } catch (e) {} return; } /* v1248 in a Watch film the film speaks her line (her panel is quiet during films) */ /* v464 she finishes each line before the next; nothing is cut off or lost */')
rep('function pnFight(x, f) {', open(D + "/p1248_story.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1248 ok")
