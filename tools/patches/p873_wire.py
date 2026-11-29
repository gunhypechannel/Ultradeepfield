"""v873: the Harbinger's Shipyard line carries its heartbeat (owner picked "Combine")."""
import sys
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:140]); s = s.replace(a, b)
rep("const GAME_V = 872;", "const GAME_V = 873;")
rep('harbinger: "The Eclipse Harbinger was built from schematics we don\'t fully understand. Four pylons, one cage of light, and I still don\'t know what it was made to fight."',
    'harbinger: "The Eclipse Harbinger was built from schematics we don\'t fully understand. Its heart beats in time with the Void, Commander. I don\'t like it. But I understand why we built it."')
open(p, "w", encoding="utf-8").write(s); print("ok")
