"""v1335 the four Alpha Sovereign sets (keys mal1..mal4 end in a digit) were unreadable as a look code, so they showed no glow, aura or weapon."""
import re, sys
p = sys.argv[1]; s = open(p, encoding="utf-8", newline="").read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1335;", s); assert k == 1
rep('const m = /^([a-z]+)([123])([mxc]{0,3})$/.exec(String(c || ""));', 'const m = /^([a-z]+\\d*?)([123])([mxc]{0,3})$/.exec(String(c || ""));')
open(p, "w", encoding="utf-8", newline="").write(s); print("p1335 ok")
