"""v1031: the new Chronicle season films on the Boss Lab's Films & videos tab for the owner's audit (p1031_lab.js; files docs/films/chN.mp4 + index.json)."""
import sys, os
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
s = open(p, encoding="utf-8").read()
D = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(D, "p1031_lab.js"), encoding="utf-8").read()
a = "/* ---------- v1004 Nivalor and Vorakh in every table the Firstborn use"
assert s.count(a) == 1 and "fmNewPlay" not in s
s = s.replace(a, js + "\n" + a)
open(p, "w", encoding="utf-8").write(s); print("ok")
