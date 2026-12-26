"""v1334 the films are in: our own Cube clip (new file name, so no phone keeps the old one), the set film, the victory films and the fallen-boss films,
which show the Pyramid Overlord and the Orbital Devourer: they play for every Titan win and for wins over those two bosses."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1334;", s); assert k == 1
rep("art/cube-event.jpg", "art/cube-film.jpg", 2); rep("art/cube-event.mp4", "art/cube-film.mp4", 2)
rep("const CINE_HAVE = [],", 'const CINE_HAVE = ["set", "win-v", "win-h", "titan-v", "titan-h"],')
rep('if (/^pn_/.test(r.mon || "") && r.winner === "a" && me) return "titan";', 'if ((/^pn_/.test(r.mon || "") || r.wb === "ovl" || r.wb === "dev") && r.winner === "a" && me) return "titan";')
rep('const T = b.r, col = kind === "titan" && PN_DEF', 'const T = b.r, col = kind === "titan" && T.wb && WB[T.wb] ? WB[T.wb].col : kind === "titan" && PN_DEF')
rep('${kind === "titan" ? "Titan defeated" : "Victory"}', '${kind === "titan" ? T.wb ? "World Boss defeated" : "Titan defeated" : "Victory"}')
rep(".cine-full{z-index:60;background:#02040a}", ".cine-full{z-index:60;background:#02040a}.cine-full .cinev{background:linear-gradient(0deg,rgba(2,4,10,.9) 0,rgba(2,4,10,.62) 24%,transparent 46%)}/* the Advisor waits while a film plays */body:has(#battle.cining) #adv{opacity:0!important;pointer-events:none!important}.cine-set .cinev{background:linear-gradient(0deg,rgba(2,4,10,.55),rgba(2,4,10,.72) 30%,rgba(2,4,10,.3) 58%,transparent 76%)}")
open(p, "w", encoding="utf-8", newline="").write(s); print("p1334 ok")
