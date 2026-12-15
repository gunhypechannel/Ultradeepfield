"""v1204 A STEADY BATTLE CAMERA (owner video, Energy Conduit fight: "Why does everything keep resizing and moving"). Since v60 the
battle camera re-framed itself every frame around wherever the live squadrons were, so as ships flew in, fired and died the whole
scene kept zooming and sliding: the boss shrank, slid down and grew back. The framing is now worked out once for the whole battle
(the same 5th to 95th percentile box, taken over every moment of the fight) and held still. The layout, sizes and spacing rules
are unchanged; only the drifting zoom is gone. GAME_V 1204."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1204;", s); assert k == 1
rep("  { const F0 = b.R.frames, fs = F0[Math.min(F0.length - 1, Math.max(0, Math.floor(T / b.R.dt)))].s, xs = [], ys = [];\n    fs.forEach((s, i) => { if (b.n[i] > 0 && !(s[4] & 6)) { xs.push(s[0]); ys.push(s[1]); } });",
    "  if (!b.camFix) { const F0 = b.R.frames, xs = [], ys = [], st = Math.max(1, Math.floor(F0.length / 60)); /* v1204 one framing for the whole fight */\n    for (let fi = 0; fi < F0.length; fi += st) (F0[fi].s || []).forEach(s => { if (s && !(s[4] & 6)) { xs.push(s[0]); ys.push(s[1]); } });")
rep("c0.x0 += (tx0 - c0.x0) * f; c0.x1 += (tx1 - c0.x1) * f; c0.y0 += (ty0 - c0.y0) * f; c0.y1 += (ty1 - c0.y1) * f; }",
    "c0.x0 = tx0; c0.x1 = tx1; c0.y0 = ty0; c0.y1 = ty1; b.camFix = 1; }")
open(p, "w").write(s); print("p1204 ok")
