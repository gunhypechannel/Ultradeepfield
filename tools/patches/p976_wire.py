"""v976: Nexaris and Aurelion fight with their own attacks; the Titans' move names fly at you (p976_moves.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 975;", "const GAME_V = 976;")
# the move's name starts small at the top, grows toward you and fades out past the edges of the screen
rep('const nm = BMV_NM[k]; if (nm) for (const m of b.bmA || []) { const e = T - m.t0; if (e < 0 || e > 1.6 || !(m.nm || nm[m.a])) continue; const a = Math.min(1, e / .15, (1.6 - e) / .4); txt((m.sig ? "✦ " : "⚠ ") + (m.nm || nm[m.a]).toUpperCase(), H * .17, m.sig ? 19 : 15, a, C(1)); }',
    'const nm = BMV_NM[k]; if (nm) for (const m of b.bmA || []) { const e = T - m.t0, D = m.sig ? 2.6 : 2.1; if (e < 0 || e > D || !(m.nm || nm[m.a])) continue; const u = e / D, sc = .4 + .9 * u + 3.2 * u * u * u, a = Math.min(1, e / .12) * (u < .4 ? 1 : Math.max(0, 1 - (u - .4) / .6)), y = H * (.07 + .1 * u); /* v976 small at the top, swelling toward you, gone past the screen */ ctx.save(); ctx.translate(W / 2, y); ctx.scale(sc, sc); ctx.translate(-W / 2, -y); txt((m.sig ? "✦ " : "⚠ ") + (m.nm || nm[m.a]).toUpperCase(), y, m.sig ? 19 : 15, a, C(1)); ctx.restore(); }')
# v976 a super boss recovers too: an hour after its last hit, 2% an hour (o.rg marks what is already credited)
rep("o.dead = +o.dead || 0; o.last = o.last || null; return o; }\nfunction sbState(",
    "o.dead = +o.dead || 0; o.last = o.last || null; if (o.hp > 0 && o.hp < 100 && o.log.length && !o.dead) { const st = Math.max(+o.log[o.log.length - 1][0] + 36e5, +o.rg || 0), n = Math.floor((now() - st) / 36e5); if (n > 0) { o.hp = Math.min(100, o.hp + 2 * n); o.rg = st + n * 36e5; } } /* v976 it recovers when left alone */ return o; }\nfunction sbState(")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p976_moves.js"), encoding="utf-8").read()
rep("function bShDraw(", js + "function bShDraw(")
open(p, "w", encoding="utf-8").write(s); print("ok")
