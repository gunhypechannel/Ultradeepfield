"""v963: each Titan named for what it is, not for the event (owner: "Why do all the titans say firstborn titan?"); Quetzalcoatl's head
re-sculpted closer to its paintings and its wings set behind its body (owner: "fix quetzalcoatls face to look more finished and closer to
references", "his wings are phasing through its body")."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 962;", "const GAME_V = 963;")
# the target card's heading opened with the event's name ("Firstborn Pantheon") for every Titan and then repeated the Titan's full name,
# which is the card's title just below it: it now gives that Titan's own kind (Stellar Primordial Titan, Ascended Divinity, ...) and level
rep('${PN_M[x.mon] ? "Firstborn Pantheon" : AN_M[x.mon] ? "The Neverending Punishment" : "Space monster"} · ${MON[x.mon].n} · Lv.${x.lvl}',
    '${PN_M[x.mon] && PN_BY[PN_M[x.mon]] ? `${esc(PN_BY[PN_M[x.mon]].cls)} · Lv.${x.lvl}` : `${PN_M[x.mon] ? "Firstborn Pantheon" : AN_M[x.mon] ? "The Neverending Punishment" : "Space monster"} · ${MON[x.mon].n} · Lv.${x.lvl}`}')
# and in battle a Titan's side was tagged "Space monster" like any Void Shark: it is tagged with its own kind
rep('side === "d" && b.r.mon && MON[b.r.mon] ? "Space monster" :',
    'side === "d" && b.r.mon && typeof PN_M !== "undefined" && PN_M[b.r.mon] && PN_BY[PN_M[b.r.mon]] ? PN_BY[PN_M[b.r.mon]].cls : side === "d" && b.r.mon && MON[b.r.mon] ? "Space monster" :')
open(p, "w", encoding="utf-8").write(s); print("ok")
