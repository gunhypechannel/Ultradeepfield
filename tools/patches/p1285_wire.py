"""v1285 signature weapon colours for every gear set (rolled by cos_sig) and the Void / Astral Cache sets (cos_cache); code in
cs1_sig.js, server in tools/sql/cs_v1.sql, docs/udf-supabase.js gains udfXc.cosSig."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1285;", s); assert k == 1
rep('function pnFight(x, f) {', open(D + "/cs1_sig.js").read() + '\nfunction pnFight(x, f) {')
open(p, "w").write(s); print("p1285 ok")
