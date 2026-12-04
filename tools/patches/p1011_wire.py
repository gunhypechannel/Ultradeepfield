"""v1011: alliance gifts from purchases: server-made gifts per member, Gift Level, Gifts tab with chest opening, thanks, name setting (p1011_gifts.js; server: supabase/migrations/v1011_ally_gifts.sql)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 1010;", "const GAME_V = 1011;")
js = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "p1011_gifts.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, js + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
