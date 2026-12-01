"""v920: the Commander Chamber, complete (p920_cmd.js, content p920_cfg.json merged into CM_CFG): all 48 outfits painted, crafting,
energy colours, finishes, the alliance uniform, collection titles, recently unlocked."""
import sys, os, json
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 919;", "const GAME_V = 920;")
cfg = json.loads(R("p920_cfg.json")); cfg.pop("_", None)
A = 'setInterval(cmEvoTitles, 90e3); setTimeout(cmEvoTitles, 12e3);'
rep(A, A + "\nObject.assign(CM_CFG, " + json.dumps(cfg, ensure_ascii=False, separators=(",", ":")) + ");\n" + R("p920_cmd.js").rstrip("\n"))
# two v916 helpers become rebindable so v920 can wrap them
rep("const cmPub = () => {", "let cmPub = () => {")
rep('const cmItem = (kind, id) => kind === "ev"', 'let cmItem = (kind, id) => kind === "ev"')
rep('al: e.al || "", banner: C.eq.banner || null,', 'al: e.al || "", pal: e.pal || "", fin: e.fin || "", banner: C.eq.banner || null,')
# the alliance keeps its uniform through the cleaner
rep("open: d.open !== false,", "open: d.open !== false, uni: cmUniClean(d.uni),")
open(p, "w", encoding="utf-8").write(s); print("ok")
