"""v1320 clean set effects (cl1_clean.js). Owner, looking at the First Silence set worn by three factions in the Locker: "Cant we clean
these up? I cant even tell whats going on with them they dont look right though. How can we remaster to be clean sharp masterfully clean
special EFFECTS". One full-resolution clean pass (rim light, short glow, lit seams, the element as fine anti-aliased detail, the
signature's hull layer, Depth-forged gold, mastery) replaces the stretched low-resolution element and hull-layer shaders and the CPU
hull read-back; the hull keeps its own light (capped hue shift, no additive wash); one motif per set in thin device-pixel lines with
small cores; Locker motifs follow the turning model; faction tint only as a rim/seam accent; sharp Ascension rings; thin fleet edges;
a thin rim skin on the map instead of the noise shell and aura sphere. Every capability kept."""
import re, sys, os
p = sys.argv[1]; s = open(p).read(); D = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1320;", s); assert k == 1
mk = "\nsetTimeout(() => boot((window.claude && window.claude.hot"
rep(mk, "\n" + open(D + "/cl1_clean.js").read() + mk)
open(p, "w").write(s); print("p1320 ok")
