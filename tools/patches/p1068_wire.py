"""v1068 (owner: "in battle lab why are omens videos out of order? 3 before 2?"): the Prologue's season films on the Boss Lab's
Films tab were listed by their internal season numbers (100, 101, 102), which put Part 3 (The Countdown, 101) before Part 2
(The Signal, 102). Now in story order: Part 1 · Omens, Part 2 · The Signal, Part 3 · The Countdown.
(Their "unvoiced" lines: the copy that played was v1066, still asking the game site for voice clips that v1067 had just moved
to the media site; on v1067 all three films speak, checked clip by clip.)
* GAME_V 1068."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1068;", s); assert k == 1
rep('sec("The Prologue", [100, 101, 102])', 'sec("The Prologue", [100, 102, 101])')
open(p, "w", encoding="utf-8").write(s)
print("ok")
