"""v918: your commander on the results card of a battle you win (p918_cmd.js); stage V titles join your titles; the Chamber's
Collections tab gets the victory-moment switch."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 917;", "const GAME_V = 918;")
A = 'setTimeout(cmTrack, 8e3);'
rep(A, A + "\n" + R("p918_cmd.js").rstrip("\n"))
rep('<h2 style="font-size:30px;color:${col};text-align:center;letter-spacing:.12em">${win ? "VICTORY" : r.winner === "draw" ? "DRAW" : "DEFEAT"}</h2>', '${win ? cmVictory() : ""}<h2 style="font-size:30px;color:${col};text-align:center;letter-spacing:.12em">${win ? "VICTORY" : r.winner === "draw" ? "DRAW" : "DEFEAT"}</h2>')
rep('<h2 class="sec">Profile portrait</h2>', '<h2 class="sec">Victory moment</h2><button class="toggle${cmOf().vic === 0 ? "" : " on"}" data-act="cmVic" aria-pressed="${cmOf().vic !== 0}"><span>Your commander appears when you win a battle</span><i></i></button><p class="note">On the results card of every battle you watch and win, in your Chamber look.</p><h2 class="sec">Profile portrait</h2>')
open(p, "w", encoding="utf-8").write(s); print("ok")
