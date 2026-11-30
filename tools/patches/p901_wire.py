"""v901: The Neverending Punishment's season page remastered: Siege / Orders / Codex tabs, Anima as the page's hero with the objectives on
his body, a "your next move" card, his attacks as a timeline with a personal covered/exposed badge, your share of the effort, a live pulse
of what other commanders did, the season reward track, a full painting at the head of each half's sheet. Still behind the "an" flag."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__)); R = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 900;", "const GAME_V = 901;")
rep("const PIRATES = PIRATES_ALL.filter", R("p901_an.js").rstrip("\n") + "\nconst PIRATES = PIRATES_ALL.filter")
rep("hc: shHc, an: shAn,", "hc: shHc, an: shAn2,")
rep("const lprev = lootPreview(", "const lprev = AN_M[x.mon] ? \"\" /* v901 the season's own loot is shown instead */ : lootPreview(")
rep("function anHeadArt(x) {", "function anHeadArt(x) { if (x.mon === \"anupx\" || x.mon === \"aninfx\") return anHalfArt(x); /* v901 */")
# the pulse
rep("cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; return o.k; })", "cur.hit[G.me] = (cur.hit[G.me] || 0) + 1; anLog(cur, o.k === \"up\" || o.k === \"inf\" ? `struck ${o.k === \"up\" ? \"the judge\" : \"the beast\"}` : o.k === \"chains\" ? \"held the Containment Chains\" : o.need && (+cur.obj[o.k] || 0) >= o.need ? `broke ${o.n}` : `struck ${o.n} (${cur.obj[o.k]}/${o.need})`); return o.k; })")
rep("cur.def = Math.min(10, (+cur.def || 0) + 1);", "cur.def = Math.min(10, (+cur.def || 0) + 1); anLog(cur, `built Celestial Defense Station ${cur.def}`);")
rep("cur.free = T2; cur.freeBy = G.me; return 1;", "cur.free = T2; cur.freeBy = G.me; anLog(cur, \"was there when the beast screamed: its chains are broken\"); return 1;")
rep("cur.port[x.hj] = T2; const i = x.hj >> 1;", "cur.port[x.hj] = T2; anLog(cur, `closed ${x.name}`); const i = x.hj >> 1;")
rep("cur.anc[x.hj] = Math.min(AN_STAB, (cur.anc[x.hj] || 0) + 6);", "cur.anc[x.hj] = Math.min(AN_STAB, (cur.anc[x.hj] || 0) + 6); anLog(cur, `drove the Sentinels off ${x.name}`);")
rep("cur.anc[i] = Math.min(AN_STAB, (cur.anc[i] || 0) + 4);", "cur.anc[i] = Math.min(AN_STAB, (cur.anc[i] || 0) + 4); anLog(cur, `steadied ${AN_ANCN[i]}`);")
open(p, "w", encoding="utf-8").write(s); print("ok")
