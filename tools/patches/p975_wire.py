"""v975: the Kraken's arms curl away from its body instead of sweeping through it (owner: "the kraken bosses arms move through his body
when he moves in battle simulation, can we clean him up?")."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:160]); s = s.replace(a, b)
rep("const GAME_V = 974;", "const GAME_V = 975;")
# each arm's bending plane was given a random twist, so many curled in across its mantle and face; the Kraken's now bend in the plane that
# runs out from its body, curling outward like a skirt (the twist's random draw is kept so everything else built after it is unchanged)
rep("root.quaternion.setFromUnitVectors(V(0, 1, 0), d); root.rotateY(rnd() * TAU);",
    "root.quaternion.setFromUnitVectors(V(0, 1, 0), d); { const tw = rnd(); if (KR) { const xw = V(1, 0, 0).applyQuaternion(root.quaternion), rp = V(0, dir.y, dir.z).normalize(); rp.addScaledVector(d, -rp.dot(d)).normalize(); const th = Math.atan2(d.dot(xw.clone().cross(rp)), xw.dot(rp)); root.quaternion.premultiply(new TH.Quaternion().setFromAxisAngle(d, th)); } else root.rotateY(tw * TAU); } /* v975 */")
rep("(rnd() < .5 ? 1 : -1) * (KR ? .17 + rnd() * .08 : .1 + rnd() * .09), false);",
    "(KR ? (rnd(), -1) : (rnd() < .5 ? 1 : -1)) * (KR ? .17 + rnd() * .08 : .1 + rnd() * .09), false);")
open(p, "w", encoding="utf-8").write(s); print("ok")
