"""v1293 Transfer and Deploy on Your planets: every world row gets ⇄ Transfer and ⬇ Deploy, each opening one clean screen (mode,
From, resources and ships each with MAX, speed, pinned Send) on the Fleet orders planner (tr3_mx.js)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1293;", s); assert k == 1
rep('''const btns = hm ? `<span class="tqhm">⌂ Homeworld</span>` : `<button class="tqb" data-act="trHomeOpen" data-id="${p.id}" aria-label="Send ${esc(p.name)}'s resources and ships home">➜ Home</button><button class="tqb sup" data-act="trSupOpen" data-id="${p.id}" aria-label="Supply ${esc(p.name)}">📦 Supply</button>`;''',
    '''const btns = `<button class="tqb xf" data-act="trXfer" data-id="${id}" aria-label="Transfer to ${esc(p.name)}: ships deliver and fly back">⇄ Transfer</button><button class="tqb sup dp" data-act="trDep" data-id="${id}" aria-label="Deploy to ${esc(p.name)}: ships stay">⬇ Deploy</button>`; /* v1293 */''')
rep('function pnFight(x, f) {', open(D + "/tr3_mx.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1293 ok")
