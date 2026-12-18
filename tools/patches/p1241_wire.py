"""v1241 GALAXY FIRST OPEN, PART 5: a cold map coloured every world at once in its first frame (plSweep over all of them: the largest
piece left, ~76-116 ms in the harness, several times that on a phone). It now colours one regular slice (PERF.plSlice: 4,000 worlds on
phones) in the first frame, and the per-frame sweep that already runs every frame finishes the rest in full slices too (about 7 frames for 30,000 worlds), then goes back to its usual third."""
import re, sys
p = sys.argv[1]; s = open(p).read()
def rep(a, b, n=1):
    global s; c = s.count(a); assert c == n, (c, a[:80]); s = s.replace(a, b)
s, k = re.subn(r"const GAME_V = 1\d\d\d;", "const GAME_V = 1241;", s); assert k == 1
rep('if (first) { P.cur = 0; do plSweep(W, T, pxK, 1e9); while (P.cur !== 0); } // first time: colour everything at once',
    'if (first) { P.cur = 0; P.fs = 1; plSweep(W, T, pxK, PERF.plSlice); } // v1241 first time: one regular slice now, the per-frame sweep finishes the rest within a few frames (was everything at once)')
rep('if (W.PL && W.PL.ref) plSweep(W, T, pxK, Math.ceil(PERF.plSlice / 3 * clamp(W.dtk || 1, .5, 2)));',
    'if (W.PL && W.PL.ref) { plSweep(W, T, pxK, W.PL.fs ? PERF.plSlice : Math.ceil(PERF.plSlice / 3 * clamp(W.dtk || 1, .5, 2))); if (W.PL.cur === 0) W.PL.fs = 0; } /* v1241 the first pass goes in full slices */')
open(p, "w").write(s); print("p1241 ok")
