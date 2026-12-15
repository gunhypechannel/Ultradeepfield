"""v1204 as released (owner: "yes build all and release", feedback triage 2026-12-15). Named 1203b because p1204/p1205 were already
taken by unreleased work on wip-v884-harvest. Runs the seven feedback patches: iPhone memory (bootbase, titanfree, hdfree),
cleaner crash reports (hidcrumb, hidboot, updcrash) and no save attempt before the empire is loaded (flushpre). GAME_V 1204."""
import sys, re, os, subprocess
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"; d = os.path.dirname(os.path.abspath(__file__))
for n in ("20261202_hidcrumb", "20261204_hdfree", "20261205_hidboot", "20261206_flushpre", "20261208_updcrash", "20261209_titanfree", "20261215_bootbase"):
    subprocess.run([sys.executable, os.path.join(d, f"p_fb{n}.py"), p], check=True, stdout=subprocess.DEVNULL)
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1204;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s); print("p1203b ok")
