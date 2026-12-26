"""v1337 event cutscenes: ten films (nine world bosses and the Battle for the Cube) play once when a live event is first opened; Replay on the event page (ev2_film.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1337;", s); assert k == 1
rep('${hero}<i class="evx-sweep"></i></div>${ng ?', '${hero}<i class="evx-sweep"></i></div>${evfHero(k, T)}${ng ?')
rep('<p class="note">${D.d}</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>\n    <div class="wbhp"><div class="wbbar"><i style="width:${pc}%;background:${D.col}">', '<p class="note">${D.d}</p></div><button class="x" data-act="close" aria-label="Close">✕</button></div>${evfBtn(key)}\n    <div class="wbhp"><div class="wbbar"><i style="width:${pc}%;background:${D.col}">')
rep('''<button class="btn wide" data-act="events" data-ev="cube">📅 Events page</button>${ph ?''', '''<button class="btn wide" data-act="events" data-ev="cube">📅 Events page</button>${evfBtn("cube")}${ph ?''')
a = "/* ---------- v1333 the films:"; assert s.count(a) == 1
i = s.index(a); s = s[:i] + open(os.path.join(D, "ev2_film.js"), encoding="utf-8").read() + s[i:]
open(p, "w", encoding="utf-8", newline="").write(s); print("p1337 ok")
