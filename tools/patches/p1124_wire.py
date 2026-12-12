"""v1124 BOSSES BEHIND THE FLEET, AND BIGGER; NO SHRINKING MID-FIGHT (owner: "in the orbital devourer fight the fleet should be drawn
over him and he should be larger", "same with brood matriarch, iron tyrant", "why does cube destroyer shrink in vaelthar fight").
* A world boss or super boss (its whole side, drawn as one) is always drawn first, so every fleet flies over it, in FX lo as well as
  FX hi (in FX lo its squads were mixed into the drawing order, so it could cover ships).
* The Orbital Devourer and the Iron Tyrant are drawn 30% larger (45% on a tall phone screen), the Brood Matriarch 35% (50%).
* Ship sizes are settled before the fleets appear and then held for the whole fight: the step that shrank a side whenever its
  formations overlapped kept running during the battle, so ships (the Cube Destroyer most visibly) slowly shrank mid-fight.
GAME_V 1124."""
import sys, re
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1124;", s); assert k == 1
rep('const bk = i => { const q = Q[i]; return BOSSK[q.k] ||', 'const bk = i => { const q = Q[i]; return (b.superSide && q.side === b.superSide) /* v1124 the boss side first */ || BOSSK[q.k] ||')
rep('if (b.fitS && Z.f0 && b.fitLk) for (const sd of ["a", "d"])', 'if (b.fitS && Z.f0 && b.fitLk && !b.setl) /* v1124 sizes held once the fleets show */ for (const sd of ["a", "d"])')
rep(': wbk === "brd" ? (tl ? 1.3 : 1.15) : 1,', ': wbk === "brd" ? (tl ? 1.5 : 1.35) : wbk === "dev" || wbk === "tyr" ? (tl ? 1.45 : 1.3) /* v1124 */ : 1,')
open(p, "w", encoding="utf-8").write(s); print("ok v1124")
