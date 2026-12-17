"""v1233 THE OMENS, PHASE B: the Omen Investigation Board (p1233_board.js) in the Archives (id om:board, one page per omen om:board:<j>):
progress line with the next action, the three seasons with their question and finale, twelve omen tiles with five pieces of evidence each
(the record's own encounter line, fragment, Advisor's reading, meaning and fade line, each unlocked by something the player does),
the connections drawn round the Cube, and the timeline. Linked from the top of the Omens shelf and the omen page.
The Omens shelf's description said "eight signs" (written before the prologue grew to twelve). Voice batch 24 (six clips) is in index.json."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1233;", s); assert k == 1
rep('setInterval(omRecapTick, 20000);', 'setInterval(omRecapTick, 20000);\n' + open(D + "/p1233_board.js").read() +
    '{ const b = shOmen2; shOmen2 = function () { const h = b.apply(this, arguments); return h ? h + ombLink() : h; }; } /* v1233 */\n')
rep('<p class="note">${esc(d)}</p>${done && !got ?', '<p class="note">${esc(d)}</p>${c === "omens" ? ombLink() : ""}${done && !got ?')
rep('"The prologue: eight signs before the Ten Seals, and the giant who watched every one."', '"The prologue: twelve signs before the Ten Seals, and the giant who watched every one."')
open(p, "w").write(s); print("p1233 ok")
