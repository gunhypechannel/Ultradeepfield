"""v1071 (owner: "Release", feedback triage 2026-12-10):
* The Fleets tab lists your ships stationed at Great Stars (a "Stationed at Great Stars" card per star, with a button that
  opens the star to recall them). A player's ~6,000 ships guarding his alliance's star were invisible there; he thought
  they were lost. Runs tools/patches/p_fb20261210_gsfleets.py (branch fb-20261210-0330).
* GAME_V 1071."""
import sys, re, os, subprocess
p = sys.argv[1] if len(sys.argv) > 1 else "docs/index.html"
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "p_fb20261210_gsfleets.py"), p], check=True, stdout=subprocess.DEVNULL)
s = open(p, encoding="utf-8").read()
s, k = re.subn(r"const GAME_V = 10\d\d;", "const GAME_V = 1071;", s); assert k == 1
open(p, "w", encoding="utf-8").write(s)
print("ok")
