"""v974: the great bosses scale to the server: world bosses, super bosses and Titans (p974_srv.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 973;", "const GAME_V = 974;")
# a Titan recovers a section an hour once an hour has passed since its last hit (t.rt is reset by every write)
rep('let hp = t.hp; if (aw && !t.dead && C && (C.role === "regen"',
    'let hp = t.hp; if (aw && !t.dead && t.rt && T - t.rt > 36e5) hp = Math.min(D.hp, hp + Math.floor((T - t.rt - 36e5) / 36e5)); /* v974 it recovers when left alone */ if (aw && !t.dead && C && (C.role === "regen"')
# a world boss the same; o.rg[k] marks the regen already credited so a write-back never counts it twice
rep("for (const k in WB) { o.hp[k] = o.hp[k] == null ? WB_SEG : clamp(Math.round(+o.hp[k] || 0), 0, WB_SEG); } return o; }",
    "for (const k in WB) { o.hp[k] = o.hp[k] == null ? WB_SEG : clamp(Math.round(+o.hp[k] || 0), 0, WB_SEG); } o.rg = o.rg && typeof o.rg === \"object\" ? o.rg : {}; /* v974 it recovers when left alone */ for (const k in WB) { const h = +o.hit[k] || 0; if (!h || !(o.hp[k] > 0) || o.hp[k] >= WB_SEG) continue; const st = Math.max(h + 36e5, +o.rg[k] || 0), n = Math.floor((T - st) / 36e5); if (n > 0) { o.hp[k] = Math.min(WB_SEG, o.hp[k] + n); o.rg[k] = st + n * 36e5; } } return o; }")
rep("t.hp = Math.max(0, t.hp - dmg); t.hit[G.me] = (t.hit[G.me] || 0) + dmg;", "const dd = pnSrvDmg(t, dmg, D.k); t.hp = Math.max(0, t.hp - dd); t.hit[G.me] = (t.hit[G.me] || 0) + dmg; /* v974 */")
rep('if (r === "hit") note(`${nm}: ${dmg > 1 ? dmg + " sections" : "a section"} broken. ${s.hp}/${s.max} left.`, "win");',
    'if (r === "hit") note(PN_DD < 1 ? `${nm}: its armour holds, ${Math.round(PN_PART * 100)}% of the way through a section. ${s.hp}/${s.max} left.` : `${nm}: ${PN_DD > 1 ? PN_DD + " sections" : "a section"} broken. ${s.hp}/${s.max} left.`, "win");')
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p974_srv.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
