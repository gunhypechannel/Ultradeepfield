"""v922: six more Chamber companions drawn in code (SVG): the Continuum surveillance drone, a holographic AI, a Carcinid scout,
a miniature Leviathan, a miniature Aexion construct and an ancient alien artifact. Four are earned at stage III of an evolving set."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 921;", "const GAME_V = 922;")
W = '["wisp","Energy Familiar","#ff6ad5","wisp","legendary",{"sea":[4]}]]'
rep(W, W[:-1] + ',["cdrone","Continuum Surveillance Drone","#ff3346","cdrone","epic",{"evo":["rwar",3]}],["holo","Holographic AI Companion","#6ad8ff","holo","legendary",{"lv":25}],'
    '["crab","Carcinid Scout","#3fe8f0","crab","epic",{"evo":["carcinid",3]}],["levm","Miniature Leviathan","#ff8a3a","levm","legendary",{"evo":["lev",3]}],'
    '["aexm","Miniature Aexion Construct","#9fe4ff","aexm","legendary",{"evo":["aexion",3]}],["relic","Ancient Alien Artifact","#ffcf6a","relic","epic",{"vt":45}]]')
rep('if (it.st === "drone" || it.st === "station" || it.st === "wisp")', 'if (CM_CPX[it.st]) return `<div class="cmcp cx ${it.st}" style="${st}">${cmCpSvg(it.st)}</div>`; if (it.st === "drone" || it.st === "station" || it.st === "wisp")')
# the card shows the short form: "Abyssal Tide · stage III"
rep('.replace(/ season$/, " season"))', '.replace(/ season$/, " season").replace(/^Reach stage (\\w+) of (.+?) \\(.*\\)$/, "$2 · stage $1"))')
# the Evolving tab says what each set also earns
rep('${esc(e.title)}</b>` : ""}</small>', '${esc(e.title)}</b>` : ""}</small>${cmEvoGifts(e)}')
A = "@keyframes cmfinmerc{0%,100%{background-position:0 0}50%{background-position:0 100%}}`; document.head.appendChild(el); }"
rep(A, A + "\n" + R("p922_cmd.js").rstrip("\n"))
open(p, "w", encoding="utf-8").write(s); print("ok")
