"""v1336 Solar, Nyx and Verdant commanders see their own flagship in the victory film on tall screens (wide screens keep the shared wide film)."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1336;", s); assert k == 1
rep('const CINE_HAVE = ["set", "win-v", "win-h",', 'const CINE_HAVE = ["set", "win-v", "win-v-solar", "win-v-nyx", "win-v-verdant", "win-h",')
rep('const k = kind === "set" ? "set" : kind + (tall ? "-v" : "-h"); return CINE_HAVE.includes(k) ?', 'let k = kind === "set" ? "set" : kind + (tall ? "-v" : "-h"); if (CINE_HAVE.includes(k + "-" + S.faction)) k += "-" + S.faction; return CINE_HAVE.includes(k) ?')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1336 ok")
