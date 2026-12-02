"""v962: Shivara's second form, the Eclipse Arbiter, bigger and more menacing (owner: "Shivers second form should be bigger and more
menacing"): it towers higher over the fleet in its fights, and its sculpt gains burning slanted eyes, swept-back horns, great shoulder
spikes and a halo of long fire spikes (pn_shv.py f, rig shv_f)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 961;", "const GAME_V = 962;")
# the Eclipse Arbiter is drawn a third larger than the other Titans and a little lower, so it looms over the fleet's battle line
rep("Lh = Hd * .38 / F.fy; /* v959 */", "Lh = Hd * (q.k === \"pn_shvf\" ? .52 : .38) / F.fy; /* v959; v962 the Eclipse Arbiter looms larger */")
rep("if (scr[ti]) scr[ti] = Object.assign({}, scr[ti], { x: W * .5, y: H * .35 +", "if (scr[ti]) scr[ti] = Object.assign({}, scr[ti], { x: W * .5, y: H * (Q[ti].k === \"pn_shvf\" ? .39 : .35) +")
# a tall, narrow Titan (the Eclipse Arbiter is barely a fifth as wide as its picture) slipped under the "has it been measured" test,
# which looked only at its width, and fell back to the old small size: the test now takes its height too
rep("if (!F || !(F.fx > .2)) return s0", "if (!F || !(Math.max(F.fx, F.fy) > .2)) return s0")
open(p, "w", encoding="utf-8").write(s); print("ok")
