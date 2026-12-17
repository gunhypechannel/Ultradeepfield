"""v1237 The Count Breaks' silence line said "Season three, Commander. The Ten Seals begin." (written when the prologue had two seasons);
the Ten Seals now begin in Season 4. Reworded to "Season four", with its new clip (voice batch 24b)."""
import re, sys
p = sys.argv[1]; s = open(p).read()
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1237;", s); assert k == 1
a = "Silence. Every signal stopped at once. Season three, Commander. The Ten Seals begin."; assert s.count(a) >= 1
s = s.replace(a, "Silence. Every signal stopped at once. Season four, Commander. The Ten Seals begin.")
open(p, "w").write(s); print("p1237 ok")
