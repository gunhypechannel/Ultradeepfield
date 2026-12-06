"""v1036: Vorakh remastered - the resculpted body (pn_vor.py, docs/art/pn/m/vor_*.bin, p/vor_*.pup), his aura, heat and venting stacks in battle,
and Doomsday Barrage in place of Iron Barrage (p1036_vor.js)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
D = os.path.dirname(os.path.abspath(__file__))
rep("const GAME_V = 1035;", "const GAME_V = 1036;")
rep('"Annihilation Cannons", "Iron Barrage", "Reactor Pylons"', '"Annihilation Cannons", "Doomsday Barrage", "Reactor Pylons"')
rep('"Reactor Overload", "Iron Barrage", "Weapon Foundries"', '"Reactor Overload", "Doomsday Barrage", "Weapon Foundries"')
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
rep(a, open(os.path.join(D, "p1036_vor.js"), encoding="utf-8").read() + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
