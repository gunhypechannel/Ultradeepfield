"""v1302 BOUNTIES, LOOT KEYS AND COLLECTOR RANK (the approved loot plan: "Daily and weekly bounties", "Collector rank"). Three bounties
a day and one a week from real fight records, each paying Loot Keys that open the chest at your homeworld (Rare or better, server rolled);
Collector rank from everything you own, a badge on the profile and a weekly top ten in the Hall of Deeds. Code in bk1_bounty.js,
server in tools/sql/bk_v1.sql, docs/udf-supabase.js gains window.udfBk (tools/patches/bk_supa.py)."""
import re, sys, os
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1302;", s); assert k == 1
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bk1_bounty.js")).read()
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + JS + mk)
open(p, "w").write(s); print("p1302 ok")
